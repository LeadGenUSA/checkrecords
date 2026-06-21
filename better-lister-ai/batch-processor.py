#!/usr/bin/env python3
"""
Batch Processor for Better Lister AI
- Processes multiple images in batches
- Separates multiple products per image
- Extracts SKUs from stickers/labels
- Generates eBay-ready CSV files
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

def extract_products_and_skus(image_path, api_key):
    """Analyze image to detect multiple products and extract SKUs"""

    try:
        compressed_path = compress_image(image_path)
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
                            "text": """Analyze this image and identify ALL separate products. For each product, extract any visible SKU/model numbers from stickers, labels, or packaging.

Return a JSON array with one object per product:

[
  {
    "product_number": 1,
    "title": "SEO-optimized eBay title (80 chars max)",
    "description": "Detailed product description (300+ words)",
    "category": "eBay category",
    "condition": "New/Used/Refurbished",
    "brand": "Brand name",
    "model": "Model number",
    "sku": "SKU from sticker/label (if visible, null if not)",
    "features": ["feature1", "feature2", "feature3"],
    "specifications": {
      "key": "value"
    },
    "suggestedPrice": 25.99,
    "keywords": ["keyword1", "keyword2"],
    "itemSpecifics": {
      "Color": "value",
      "Size": "value",
      "Material": "value"
    },
    "boundingBox": {
      "description": "Location of product in image",
      "confidence": 0.95
    }
  }
]

IMPORTANT:
- If multiple products are visible, create separate entries for each
- Look carefully for SKU stickers, barcodes, model labels
- Extract visible text from any stickers or labels
- If only one product, still return an array with one object
- Focus on creating compelling eBay listings that will sell well"""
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
                # Find JSON array in the response
                start = content.find('[')
                end = content.rfind(']') + 1
                json_str = content[start:end]
                products = json.loads(json_str)

                # Ensure it's a list
                if not isinstance(products, list):
                    products = [products]

                return products
            except Exception as e:
                print(f"⚠️  JSON parsing error: {e}")
                return [{"error": "Could not parse JSON response", "raw_response": content}]
        else:
            return [{"error": f"API Error: {response.status_code}", "details": response.text}]

    except Exception as e:
        return [{"error": f"Request failed: {str(e)}"}]

    finally:
        try:
            if 'compressed_path' in locals() and os.path.exists(compressed_path) and compressed_path != image_path:
                os.remove(compressed_path)
        except:
            pass

def create_ebay_csv_row(product_data, image_filename, product_num=1):
    """Create a CSV row in eBay File Exchange format"""

    # eBay File Exchange column structure
    row = {
        'Action': 'Add',
        'Category': get_ebay_category_id(product_data.get('category', '')),
        'ConditionID': get_condition_id(product_data.get('condition', 'Used')),
        'Country': 'US',
        'Currency': 'USD',
        'Description': product_data.get('description', ''),
        'Format': 'FixedPrice',
        'Location': 'United States',
        'PaymentMethods': 'PayPal',
        'PayPalEmailAddress': '',  # User will need to fill this
        'PicURL': '',  # User will need to upload images
        'Quantity': '1',
        'StartPrice': str(product_data.get('suggestedPrice', 9.99)),
        'Title': product_data.get('title', ''),
        'ShippingType': 'Calculated',
        'ShippingService-1:Option': 'UPSGround',
        'ShippingService-1:Cost': '0.00',
        'Brand': product_data.get('brand', ''),
        'Model': product_data.get('model', ''),
        'CustomLabel': f"{image_filename}_product_{product_num}",
        'SKU': product_data.get('sku', ''),
    }

    # Add item specifics
    item_specifics = product_data.get('itemSpecifics', {})
    for i, (key, value) in enumerate(item_specifics.items(), 1):
        if i <= 5:  # eBay allows up to 5 item specifics in CSV
            row[f'ItemSpecific-{i}:Name'] = key
            row[f'ItemSpecific-{i}:Value'] = value

    return row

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

    # Try exact match first
    if category_name in category_map:
        return category_map[category_name]

    # Try partial match
    for cat_name, cat_id in category_map.items():
        if category_name.lower() in cat_name.lower() or cat_name.lower() in category_name.lower():
            return cat_id

    # Default to Electronics
    return '293'

def get_condition_id(condition_name):
    """Map condition names to eBay condition IDs"""
    condition_map = {
        'New': '1000',
        'New with tags': '1500',
        'New without tags': '1750',
        'New with defects': '1499',
        'Used': '3000',
        'Very Good': '4000',
        'Good': '5000',
        'Acceptable': '6000',
        'For parts or not working': '7000',
        'Refurbished': '2000',
        'Seller refurbished': '2500',
        'Manufacturer refurbished': '2000'
    }

    condition_lower = condition_name.lower()
    for condition, condition_id in condition_map.items():
        if condition_lower in condition.lower():
            return condition_id

    return '3000'  # Default to Used

def process_batch(folder_path, api_key, output_csv=None):
    """Process all images in a folder"""

    print(f"🔍 Scanning folder: {folder_path}")

    # Find all image files
    image_extensions = ['*.jpg', '*.jpeg', '*.png', '*.bmp', '*.gif', '*.webp']
    image_files = []

    for ext in image_extensions:
        image_files.extend(glob.glob(os.path.join(folder_path, ext.upper())))
        image_files.extend(glob.glob(os.path.join(folder_path, ext)))

    if not image_files:
        print("❌ No image files found in folder!")
        return False

    print(f"📸 Found {len(image_files)} images to process")

    # Prepare CSV output
    if not output_csv:
        timestamp = int(datetime.now().timestamp())
        output_csv = f"ebay_batch_listings_{timestamp}.csv"

    all_products = []

    # Process each image
    for i, image_path in enumerate(image_files, 1):
        filename = os.path.basename(image_path)
        print(f"\n📸 Processing {i}/{len(image_files)}: {filename}")
        print(f"⏳ Analyzing with AI...")

        products = extract_products_and_skus(image_path, api_key)

        if products and not products[0].get('error'):
            print(f"✅ Found {len(products)} product(s)")

            for j, product in enumerate(products, 1):
                if product.get('sku'):
                    print(f"   📦 Product {j}: {product.get('title', 'Unknown')[:50]}... (SKU: {product['sku']})")
                else:
                    print(f"   📦 Product {j}: {product.get('title', 'Unknown')[:50]}... (No SKU)")

                # Create CSV row
                csv_row = create_ebay_csv_row(product, filename, j)
                all_products.append(csv_row)
        else:
            error_msg = products[0].get('error', 'Unknown error') if products else 'No products found'
            print(f"❌ Error: {error_msg}")

    # Write to CSV
    if all_products:
        print(f"\n💾 Creating eBay CSV file: {output_csv}")
        write_ebay_csv(all_products, output_csv)
        print(f"✅ Successfully created {len(all_products)} listings!")
        return True
    else:
        print("❌ No products were successfully processed")
        return False

def write_ebay_csv(products, filename):
    """Write products to eBay File Exchange CSV format"""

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
        'ItemSpecific-5:Name', 'ItemSpecific-5:Value'
    ]

    with open(filename, 'w', newline='', encoding='utf-8') as csvfile:
        # Write eBay File Exchange headers
        csvfile.write('#INFO,Version=0.0.2,Template= eBay-draft-listings-template_US\n')
        csvfile.write('#INFO Action and Category ID are required fields. Set Action to Add/Draft\n')
        csvfile.write('#INFO Complete your drafts at: https://www.ebay.com/sh/lst/drafts\n')
        csvfile.write('\n')

        writer = csv.DictWriter(csvfile, fieldnames=headers)
        writer.writeheader()

        for product in products:
            # Ensure all required fields are present
            row = {header: product.get(header, '') for header in headers}
            writer.writerow(row)

def main():
    """Main batch processing function"""
    print("🚀 Better Lister AI - BATCH PROCESSOR")
    print("=" * 60)
    print("Features:")
    print("• 📦 Processes multiple images at once")
    print("• 🔍 Detects multiple products per image")
    print("• 🏷️  Extracts SKUs from stickers/labels")
    print("• 📊 Generates eBay-ready CSV files")
    print("=" * 60)

    try:
        # Get API key
        while True:
            print("\n📋 Step 1: Enter your OpenAI API key")
            api_key = input("API Key: ").strip()

            if not api_key:
                print("❌ API key cannot be empty!")
                continue

            if not api_key.startswith('sk-'):
                print("❌ Invalid API key format! Should start with 'sk-'")
                continue

            print("✅ API key received!")
            break

        # Get folder path
        while True:
            print("\n📋 Step 2: Enter the folder path containing your product images")
            print("   Example: C:\\Users\\YourName\\Pictures\\products")
            folder_path = input("Folder path: ").strip().replace('"', '').replace("'", "")

            if not folder_path:
                print("❌ Folder path cannot be empty!")
                continue

            if not os.path.exists(folder_path):
                print(f"❌ Folder not found: {folder_path}")
                continue

            if not os.path.isdir(folder_path):
                print(f"❌ Path is not a folder: {folder_path}")
                continue

            print(f"✅ Folder found: {folder_path}")
            break

        # Optional: Custom CSV filename
        print("\n📋 Step 3: CSV filename (optional)")
        print("   Press Enter for auto-generated filename")
        custom_csv = input("CSV filename: ").strip()

        if custom_csv and not custom_csv.endswith('.csv'):
            custom_csv += '.csv'

        # Process the batch
        print(f"\n🚀 Starting batch processing...")
        print("⏳ This may take several minutes depending on the number of images...")

        success = process_batch(folder_path, api_key, custom_csv)

        if success:
            print("\n" + "="*60)
            print("🎉 BATCH PROCESSING COMPLETE!")
            print("="*60)
            print("📋 Next steps:")
            print("1. Review the generated CSV file")
            print("2. Add PayPal email and image URLs")
            print("3. Upload to eBay File Exchange")
            print("4. Complete your draft listings on eBay")
        else:
            print("\n❌ Batch processing failed. Please check your inputs and try again.")

    except KeyboardInterrupt:
        print("\n\n❌ Operation cancelled by user (Ctrl+C pressed)")
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")

    finally:
        print("\n" + "="*60)
        input("Press Enter to exit...")

if __name__ == "__main__":
    main()
