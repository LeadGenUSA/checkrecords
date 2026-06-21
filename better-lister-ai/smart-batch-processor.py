#!/usr/bin/env python3
"""
Smart Batch Processor for Better Lister AI
Groups multiple images of the same product together
Creates one listing per product, not per image
"""

import os
import base64
import json
import csv
import re
from pathlib import Path
import requests
from PIL import Image
import io
import sys
from datetime import datetime
import glob
import hashlib
from collections import defaultdict

def encode_image(image_path):
    """Encode image to base64"""
    with open(image_path, "rb") as image_file:
        return base64.b64encode(image_file.read()).decode('utf-8')

def compress_image(image_path, max_size_mb=5):
    """Compress image if it's too large"""
    try:
        img = Image.open(image_path)

        if img.mode in ("RGBA", "P"):
            img = img.convert("RGB")

        max_dimension = 2048
        if img.width > max_dimension or img.height > max_dimension:
            img.thumbnail((max_dimension, max_dimension), Image.Resampling.LANCZOS)

        output = io.BytesIO()
        img.save(output, format="JPEG", quality=85, optimize=True)

        if len(output.getvalue()) > max_size_mb * 1024 * 1024:
            output = io.BytesIO()
            img.save(output, format="JPEG", quality=70, optimize=True)

        temp_path = str(Path(image_path).with_suffix('.compressed.jpg'))
        with open(temp_path, 'wb') as f:
            f.write(output.getvalue())

        return temp_path
    except Exception as e:
        print(f"❌ Error compressing image: {e}")
        return image_path

def extract_file_sequence(filename):
    """Extract numeric sequence from filename for grouping"""
    # Extract numbers from filename (like DSC_0595 -> 595)
    numbers = re.findall(r'\d+', filename)
    if numbers:
        return int(numbers[-1])  # Use last number as sequence
    return 0

def group_images_by_sequence(image_files, gap_threshold=5):
    """Group images by sequential numbering with gap detection"""

    # Sort files by sequence number
    files_with_seq = [(f, extract_file_sequence(os.path.basename(f))) for f in image_files]
    files_with_seq.sort(key=lambda x: x[1])

    groups = []
    current_group = []
    last_seq = None

    for filepath, seq in files_with_seq:
        if last_seq is None or seq - last_seq <= gap_threshold:
            # Continue current group
            current_group.append(filepath)
        else:
            # Start new group (gap detected)
            if current_group:
                groups.append(current_group)
            current_group = [filepath]

        last_seq = seq

    # Add final group
    if current_group:
        groups.append(current_group)

    return groups

def analyze_product_similarity(image1_path, image2_path, api_key):
    """Use AI to compare if two images show the same product"""

    try:
        compressed1 = compress_image(image1_path)
        compressed2 = compress_image(image2_path)

        base64_image1 = encode_image(compressed1)
        base64_image2 = encode_image(compressed2)

        headers = {
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}"
        }

        payload = {
            "model": "gpt-4o",
            "messages": [
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "text",
                            "text": """Compare these two product images and determine if they show the SAME product or DIFFERENT products.

Consider:
- Same item photographed from different angles = SAME
- Same brand but different sizes/colors = DIFFERENT
- Same type of item but different specific products = DIFFERENT
- Different items entirely = DIFFERENT

Respond with JSON:
{
  "same_product": true/false,
  "confidence": 0.0-1.0,
  "reasoning": "brief explanation"
}"""
                        },
                        {
                            "type": "image_url",
                            "image_url": {"url": f"data:image/jpeg;base64,{base64_image1}"}
                        },
                        {
                            "type": "image_url",
                            "image_url": {"url": f"data:image/jpeg;base64,{base64_image2}"}
                        }
                    ]
                }
            ],
            "max_tokens": 300
        }

        response = requests.post(
            "https://api.openai.com/v1/chat/completions",
            headers=headers,
            json=payload,
            timeout=60
        )

        if response.status_code == 200:
            result = response.json()
            content = result['choices'][0]['message']['content']

            try:
                start = content.find('{')
                end = content.rfind('}') + 1
                json_str = content[start:end]
                comparison = json.loads(json_str)
                return comparison.get('same_product', False), comparison.get('confidence', 0.5)
            except:
                return False, 0.5

        return False, 0.5

    except Exception as e:
        print(f"⚠️  Similarity check error: {e}")
        return False, 0.5

    finally:
        # Cleanup
        try:
            for temp_file in [compressed1, compressed2]:
                if 'compressed' in locals() and os.path.exists(temp_file) and temp_file != image1_path and temp_file != image2_path:
                    os.remove(temp_file)
        except:
            pass

def smart_group_images(image_files, api_key, max_group_size=10):
    """Intelligently group images using AI similarity detection"""

    print(f"🧠 Smart grouping {len(image_files)} images...")

    # First pass: Group by sequence numbers (much faster)
    sequence_groups = group_images_by_sequence(image_files, gap_threshold=3)

    print(f"📊 Initial sequence grouping: {len(sequence_groups)} groups")

    # Second pass: Verify groups with AI (sample images to avoid too many API calls)
    verified_groups = []

    for i, group in enumerate(sequence_groups):
        print(f"🔍 Verifying group {i+1}/{len(sequence_groups)} ({len(group)} images)")

        if len(group) == 1:
            # Single image = definite group
            verified_groups.append(group)
            continue

        if len(group) <= max_group_size:
            # Small group - check first and last images
            first_img = group[0]
            last_img = group[-1]

            is_same, confidence = analyze_product_similarity(first_img, last_img, api_key)

            if is_same and confidence > 0.6:
                verified_groups.append(group)
                print(f"   ✅ Confirmed as same product (confidence: {confidence:.2f})")
            else:
                # Split the group
                print(f"   ⚠️  Different products detected, splitting group")
                # For now, just split in half - could be smarter
                mid = len(group) // 2
                verified_groups.append(group[:mid])
                verified_groups.append(group[mid:])
        else:
            # Large group - split into smaller chunks
            print(f"   📦 Large group detected, splitting into chunks")
            chunk_size = max_group_size
            for j in range(0, len(group), chunk_size):
                chunk = group[j:j + chunk_size]
                verified_groups.append(chunk)

    print(f"✅ Final grouping: {len(verified_groups)} product groups")
    return verified_groups

def analyze_product_group(image_group, api_key):
    """Analyze the best representative image from a group"""

    # Choose the best image (middle of sequence, usually good lighting)
    best_image = image_group[len(image_group) // 2]

    try:
        compressed_path = compress_image(best_image)
        base64_image = encode_image(compressed_path)

        headers = {
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}"
        }

        payload = {
            "model": "gpt-4o",
            "messages": [
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "text",
                            "text": f"""Analyze this product image. This represents a product with {len(image_group)} total photos available.

Create a comprehensive eBay listing in JSON format:

{{
  "title": "SEO-optimized eBay title (80 chars max)",
  "description": "Detailed product description (400+ words)",
  "category": "eBay category",
  "condition": "New/Used/Refurbished",
  "brand": "Brand name",
  "model": "Model number if visible",
  "sku": "SKU from any visible labels/stickers",
  "features": ["feature1", "feature2", "feature3"],
  "specifications": {{
    "Size": "size if visible",
    "Color": "primary color",
    "Material": "material type"
  }},
  "suggestedPrice": 25.99,
  "keywords": ["keyword1", "keyword2", "keyword3"],
  "itemSpecifics": {{
    "Color": "color",
    "Size": "size",
    "Brand": "brand",
    "Condition": "condition"
  }},
  "imageCount": {len(image_group)},
  "primaryImage": "{os.path.basename(best_image)}"
}}

Focus on creating compelling descriptions that will sell well on eBay."""
                        },
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": f"data:image/jpeg;base64,{base64_image}"
                            }
                        }
                    ]
                }
            ],
            "max_tokens": 2000
        }

        response = requests.post(
            "https://api.openai.com/v1/chat/completions",
            headers=headers,
            json=payload,
            timeout=90
        )

        if response.status_code == 200:
            result = response.json()
            content = result['choices'][0]['message']['content']

            try:
                start = content.find('{')
                end = content.rfind('}') + 1
                json_str = content[start:end]
                product_data = json.loads(json_str)

                # Add group metadata
                product_data['allImages'] = [os.path.basename(img) for img in image_group]
                product_data['imageFiles'] = image_group

                return product_data
            except Exception as e:
                return {"error": f"JSON parsing failed: {e}", "raw_response": content}
        else:
            return {"error": f"API Error: {response.status_code}", "details": response.text}

    except Exception as e:
        return {"error": f"Analysis failed: {str(e)}"}

    finally:
        try:
            if 'compressed_path' in locals() and os.path.exists(compressed_path) and compressed_path != best_image:
                os.remove(compressed_path)
        except:
            pass

def create_ebay_csv_from_groups(product_groups, output_csv):
    """Create eBay CSV from grouped product data"""

    # eBay File Exchange headers
    headers = [
        'Action', 'Category', 'ConditionID', 'Country', 'Currency', 'Description',
        'Format', 'Location', 'PaymentMethods', 'PayPalEmailAddress', 'PicURL',
        'Quantity', 'StartPrice', 'Title', 'ShippingType', 'ShippingService-1:Option',
        'ShippingService-1:Cost', 'Brand', 'Model', 'CustomLabel', 'SKU',
        'ItemSpecific-1:Name', 'ItemSpecific-1:Value',
        'ItemSpecific-2:Name', 'ItemSpecific-2:Value',
        'ItemSpecific-3:Name', 'ItemSpecific-3:Value',
        'ItemSpecific-4:Name', 'ItemSpecific-4:Value',
        'ItemSpecific-5:Name', 'ItemSpecific-5:Value',
        'ImageFiles', 'ImageCount'
    ]

    with open(output_csv, 'w', newline='', encoding='utf-8') as csvfile:
        # eBay File Exchange header comments
        csvfile.write('#INFO,Version=0.0.2,Template= eBay-draft-listings-template_US\n')
        csvfile.write('#INFO Action and Category ID are required fields. Set Action to Add/Draft\n')
        csvfile.write('#INFO Complete your drafts at: https://www.ebay.com/sh/lst/drafts\n')
        csvfile.write('#INFO Images listed in ImageFiles column (upload separately)\n')
        csvfile.write('\n')

        writer = csv.DictWriter(csvfile, fieldnames=headers)
        writer.writeheader()

        for i, product in enumerate(product_groups, 1):
            # Create CSV row
            row = {
                'Action': 'Add',
                'Category': get_ebay_category_id(product.get('category', '')),
                'ConditionID': get_condition_id(product.get('condition', 'Used')),
                'Country': 'US',
                'Currency': 'USD',
                'Description': product.get('description', ''),
                'Format': 'FixedPrice',
                'Location': 'United States',
                'PaymentMethods': 'PayPal',
                'PayPalEmailAddress': '',  # User fills this
                'PicURL': '',  # User uploads images
                'Quantity': '1',
                'StartPrice': str(product.get('suggestedPrice', 9.99)),
                'Title': product.get('title', ''),
                'ShippingType': 'Calculated',
                'ShippingService-1:Option': 'UPSGround',
                'ShippingService-1:Cost': '0.00',
                'Brand': product.get('brand', ''),
                'Model': product.get('model', ''),
                'CustomLabel': f"Product_{i}",
                'SKU': product.get('sku', ''),
                'ImageFiles': '; '.join(product.get('allImages', [])),
                'ImageCount': str(product.get('imageCount', 1))
            }

            # Add item specifics
            item_specifics = product.get('itemSpecifics', {})
            for j, (key, value) in enumerate(item_specifics.items(), 1):
                if j <= 5:
                    row[f'ItemSpecific-{j}:Name'] = key
                    row[f'ItemSpecific-{j}:Value'] = value

            writer.writerow(row)

def get_ebay_category_id(category_name):
    """Map category names to eBay category IDs"""
    category_map = {
        'Electronics': '293',
        'Clothing, Shoes & Accessories': '11450',
        'Collectibles': '1',
        'Home & Garden': '11700',
        'Toys & Hobbies': '220',
        'Sporting Goods': '888',
        'Health & Beauty': '26395',
        'Books': '267',
        'Music': '11233',
        'Movies & TV': '11232',
        'Video Games & Consoles': '1249',
        'Cell Phones & Accessories': '15032',
        'Computers/Tablets & Networking': '58058',
        'Cameras & Photo': '625',
        'Musical Instruments & Gear': '619',
        'Business & Industrial': '12576',
        'Automotive': '6000',
        'Jewelry & Watches': '281',
        'Art': '550',
        'Antiques': '20081'
    }

    for cat_name, cat_id in category_map.items():
        if category_name.lower() in cat_name.lower() or cat_name.lower() in category_name.lower():
            return cat_id

    return '293'  # Default

def get_condition_id(condition_name):
    """Map condition names to eBay condition IDs"""
    condition_map = {
        'New': '1000',
        'Used': '3000',
        'Refurbished': '2000'
    }

    condition_lower = condition_name.lower()
    for condition, condition_id in condition_map.items():
        if condition_lower in condition.lower():
            return condition_id

    return '3000'  # Default to Used

def process_smart_batch(folder_path, api_key, output_csv=None, max_products=None):
    """Process images with intelligent grouping"""

    print(f"🔍 Scanning folder: {folder_path}")

    # Find all image files
    image_extensions = ['*.jpg', '*.jpeg', '*.png', '*.bmp', '*.gif', '*.webp']
    image_files = []

    for ext in image_extensions:
        image_files.extend(glob.glob(os.path.join(folder_path, ext.upper())))
        image_files.extend(glob.glob(os.path.join(folder_path, ext)))

    if not image_files:
        print("❌ No image files found!")
        return False

    print(f"📸 Found {len(image_files)} total images")

    if max_products:
        print(f"🎯 Processing first {max_products} products only (demo mode)")

    # Smart grouping
    image_groups = smart_group_images(image_files, api_key)

    if max_products:
        image_groups = image_groups[:max_products]

    print(f"📦 Processing {len(image_groups)} product groups...")

    # Prepare CSV output
    if not output_csv:
        timestamp = int(datetime.now().timestamp())
        output_csv = f"smart_ebay_listings_{timestamp}.csv"

    processed_products = []

    # Process each product group
    for i, image_group in enumerate(image_groups, 1):
        group_name = f"Product {i}"
        print(f"\n📸 Processing {i}/{len(image_groups)}: {group_name}")
        print(f"   📷 Images: {len(image_group)} photos")
        print(f"   🏷️  Files: {', '.join([os.path.basename(img) for img in image_group[:3]])}{'...' if len(image_group) > 3 else ''}")
        print(f"⏳ Analyzing with AI...")

        product_data = analyze_product_group(image_group, api_key)

        if product_data.get('error'):
            print(f"❌ Error: {product_data['error']}")
            continue

        title = product_data.get('title', 'Unknown Product')[:50]
        sku = product_data.get('sku')

        if sku:
            print(f"✅ {title}... (SKU: {sku}) [{len(image_group)} photos]")
        else:
            print(f"✅ {title}... (No SKU) [{len(image_group)} photos]")

        processed_products.append(product_data)

    # Create CSV
    if processed_products:
        print(f"\n💾 Creating eBay CSV: {output_csv}")
        create_ebay_csv_from_groups(processed_products, output_csv)

        print(f"🎉 SUCCESS!")
        print(f"📊 Created {len(processed_products)} eBay listings from {len(image_files)} images")
        print(f"📄 CSV file: {output_csv}")
        return True
    else:
        print("❌ No products were successfully processed")
        return False

def main():
    """Main smart batch processing function"""
    print("🧠 Better Lister AI - SMART BATCH PROCESSOR")
    print("=" * 60)
    print("Features:")
    print("• 🤖 AI-powered image grouping")
    print("• 📦 One listing per product (not per image)")
    print("• 🏷️  SKU extraction from stickers/labels")
    print("• 📊 eBay-ready CSV with image references")
    print("• ⚡ Efficient processing of large collections")
    print("=" * 60)

    try:
        # Get API key
        while True:
            print("\n📋 Step 1: Enter your OpenAI API key")
            api_key = input("API Key: ").strip()

            if not api_key or not api_key.startswith('sk-'):
                print("❌ Invalid API key!")
                continue
            print("✅ API key received!")
            break

        # Get folder path
        while True:
            print("\n📋 Step 2: Enter folder path with your product images")
            folder_path = input("Folder path: ").strip().replace('"', '').replace("'", "")

            if not folder_path or not os.path.exists(folder_path):
                print(f"❌ Folder not found: {folder_path}")
                continue
            print(f"✅ Folder found: {folder_path}")
            break

        # Demo mode option
        print("\n📋 Step 3: Processing mode")
        print("   Enter number of products to process (or press Enter for all)")
        max_input = input("Max products (demo): ").strip()
        max_products = None

        if max_input and max_input.isdigit():
            max_products = int(max_input)
            print(f"🎯 Demo mode: Processing first {max_products} products")
        else:
            print("🚀 Full mode: Processing all products")

        # Custom CSV filename
        print("\n📋 Step 4: CSV filename (optional)")
        custom_csv = input("CSV filename: ").strip()
        if custom_csv and not custom_csv.endswith('.csv'):
            custom_csv += '.csv'

        # Process
        print(f"\n🚀 Starting smart batch processing...")
        success = process_smart_batch(folder_path, api_key, custom_csv, max_products)

        if success:
            print("\n" + "="*60)
            print("🎉 SMART BATCH PROCESSING COMPLETE!")
            print("="*60)
            print("📋 What you got:")
            print("• One eBay listing per unique product")
            print("• All related images grouped together")
            print("• Professional titles and descriptions")
            print("• SKUs extracted from visible labels")
            print("• Ready-to-upload CSV file")
            print("\n📋 Next steps:")
            print("1. Upload product images to eBay")
            print("2. Import the CSV via eBay File Exchange")
            print("3. Complete your draft listings")

    except KeyboardInterrupt:
        print("\n\n❌ Operation cancelled")
    except Exception as e:
        print(f"\n❌ Error: {e}")

    finally:
        input("\nPress Enter to exit...")

if __name__ == "__main__":
    main()
