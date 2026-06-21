#!/usr/bin/env python3
"""
Unified Smart Batch Processor for Better Lister AI
- Mode 1: Automatic smart grouping with AI
- Mode 2: Manual SKU assignment (replicates BetterLister video)
- Uploads images to ImgBB first for URLs
- Uses ImgBB URLs directly with OpenAI (no base64 needed)
- Creates one listing per product/SKU with hosted URLs
- Saves API keys to environment file for convenience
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

def save_api_keys_to_env(openai_key, imgbb_key):
    """Save API keys to environment file for future use"""
    env_content = f"""# API Keys for Better Lister AI
OPENAI_API_KEY={openai_key}
IMGBB_API_KEY={imgbb_key}

# Generated on {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
"""

    try:
        with open('.env', 'w') as f:
            f.write(env_content)
        print("✅ API keys saved to .env file for future use")
        return True
    except Exception as e:
        print(f"⚠️  Warning: Could not save .env file: {e}")
        return False

def load_api_keys_from_env():
    """Load API keys from environment file if it exists"""
    if not os.path.exists('.env'):
        return None, None

    try:
        with open('.env', 'r') as f:
            content = f.read()

        openai_key = None
        imgbb_key = None

        for line in content.split('\n'):
            if line.startswith('OPENAI_API_KEY='):
                openai_key = line.split('=', 1)[1].strip()
            elif line.startswith('IMGBB_API_KEY='):
                imgbb_key = line.split('=', 1)[1].strip()

        return openai_key, imgbb_key
    except Exception as e:
        print(f"⚠️  Warning: Could not read .env file: {e}")
        return None, None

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

def upload_image_to_imgbb(image_path, api_key):
    """Upload image to ImgBB and return public URL"""
    try:
        compressed_path = compress_image(image_path)

        with open(compressed_path, 'rb') as f:
            image_data = base64.b64encode(f.read()).decode('utf-8')

        url = "https://api.imgbb.com/1/upload"
        payload = {
            'key': api_key,
            'image': image_data,
            'name': os.path.basename(image_path).split('.')[0]
        }

        response = requests.post(url, data=payload, timeout=30)

        if response.status_code == 200:
            result = response.json()
            if result.get('success'):
                return result['data']['url']
            else:
                print(f"   ❌ ImgBB error: {result.get('error', {}).get('message', 'Unknown error')}")
                return None
        else:
            print(f"   ❌ Upload failed: HTTP {response.status_code}")
            return None

    except Exception as e:
        print(f"   ❌ Upload error: {e}")
        return None

    finally:
        try:
            if 'compressed_path' in locals() and os.path.exists(compressed_path) and compressed_path != image_path:
                os.remove(compressed_path)
        except:
            pass

def upload_image_group_to_imgbb(image_group, imgbb_api_key):
    """Upload all images in a group to ImgBB and return URLs"""
    print(f"   📤 Uploading {len(image_group)} images to ImgBB...")

    uploaded_data = []  # Store both URLs and filenames
    failed_uploads = []

    for i, image_path in enumerate(image_group, 1):
        filename = os.path.basename(image_path)
        print(f"   📤 Uploading {i}/{len(image_group)}: {filename}")

        url = upload_image_to_imgbb(image_path, imgbb_api_key)
        if url:
            uploaded_data.append({
                'url': url,
                'filename': filename,
                'path': image_path
            })
            print(f"   ✅ Uploaded: {filename}")
        else:
            failed_uploads.append(image_path)

    if failed_uploads:
        print(f"   ⚠️  Failed to upload {len(failed_uploads)} images")

    return uploaded_data, failed_uploads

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

def analyze_product_similarity_with_urls(url1, url2, api_key):
    """Use AI to compare if two images show the same product using ImgBB URLs"""

    try:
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
                            "image_url": {"url": url1}
                        },
                        {
                            "type": "image_url",
                            "image_url": {"url": url2}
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

def smart_group_images_with_urls(image_files, openai_api_key, imgbb_api_key, max_group_size=10):
    """Intelligently group images using ImgBB URLs and AI similarity detection"""

    print(f"🧠 Smart grouping {len(image_files)} images...")

    # First pass: Group by sequence numbers (much faster)
    sequence_groups = group_images_by_sequence(image_files, gap_threshold=3)

    print(f"📊 Initial sequence grouping: {len(sequence_groups)} groups")

    # Upload representative images for similarity checking
    verified_groups = []

    for i, group in enumerate(sequence_groups):
        print(f"🔍 Verifying group {i+1}/{len(sequence_groups)} ({len(group)} images)")

        if len(group) == 1:
            # Single image = definite group
            verified_groups.append(group)
            continue

        if len(group) <= max_group_size:
            # Small group - upload first and last images for comparison
            first_img = group[0]
            last_img = group[-1]

            print(f"   📤 Uploading sample images for comparison...")
            first_url = upload_image_to_imgbb(first_img, imgbb_api_key)
            last_url = upload_image_to_imgbb(last_img, imgbb_api_key)

            if first_url and last_url:
                is_same, confidence = analyze_product_similarity_with_urls(first_url, last_url, openai_api_key)

                if is_same and confidence > 0.6:
                    verified_groups.append(group)
                    print(f"   ✅ Confirmed as same product (confidence: {confidence:.2f})")
                else:
                    # Split the group
                    print(f"   ⚠️  Different products detected, splitting group")
                    mid = len(group) // 2
                    verified_groups.append(group[:mid])
                    verified_groups.append(group[mid:])
            else:
                # Upload failed, assume it's one group
                verified_groups.append(group)
        else:
            # Large group - split into smaller chunks
            print(f"   📦 Large group detected, splitting into chunks")
            chunk_size = max_group_size
            for j in range(0, len(group), chunk_size):
                chunk = group[j:j + chunk_size]
                verified_groups.append(chunk)

    print(f"✅ Final grouping: {len(verified_groups)} product groups")
    return verified_groups

def analyze_product_group_with_urls(uploaded_data, api_key, sku=None):
    """Analyze the best representative image from a group using ImgBB URL"""

    # Choose the best image (middle of sequence, usually good lighting)
    best_image_data = uploaded_data[len(uploaded_data) // 2]
    best_url = best_image_data['url']

    sku_text = f" with SKU: {sku}" if sku else ""

    try:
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
                            "text": f"""Analyze this product image{sku_text}. This represents a product with {len(uploaded_data)} total photos available.

Create a comprehensive eBay listing in JSON format:

{{
  "title": "SEO-optimized eBay title (80 chars max)",
  "description": "Detailed product description (400+ words)",
  "category": "eBay category",
  "condition": "New/Used/Refurbished",
  "brand": "Brand name",
  "model": "Model number if visible",
  "sku": "{sku if sku else 'SKU from any visible labels/stickers'}",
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
  "imageCount": {len(uploaded_data)},
  "primaryImage": "{best_image_data['filename']}"
}}

Focus on creating compelling descriptions that will sell well on eBay."""
                        },
                        {
                            "type": "image_url",
                            "image_url": {"url": best_url}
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

                # Add group metadata with ImgBB URLs
                product_data['allImages'] = [data['filename'] for data in uploaded_data]
                product_data['imageFiles'] = [data['path'] for data in uploaded_data]
                product_data['imageUrls'] = [data['url'] for data in uploaded_data]
                product_data['primaryImageUrl'] = best_url
                if sku:
                    product_data['assignedSku'] = sku

                return product_data
            except Exception as e:
                return {"error": f"JSON parsing failed: {e}", "raw_response": content}
        else:
            return {"error": f"API Error: {response.status_code}", "details": response.text}

    except Exception as e:
        return {"error": f"Analysis failed: {str(e)}"}

def create_ebay_csv_from_groups(product_groups, output_csv, mode="auto"):
    """Create eBay CSV from grouped product data with ImgBB URLs"""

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
        'ImageFiles', 'ImageCount', 'ImageUrls', 'PrimaryImageUrl'
    ]

    with open(output_csv, 'w', newline='', encoding='utf-8') as csvfile:
        mode_text = "manual SKU assignment" if mode == "manual" else "automatic smart grouping"
        csvfile.write(f'#INFO,Version=1.0.0,Template= eBay-unified-listings-{mode}_US\n')
        csvfile.write(f'#INFO Processing mode: {mode_text}\n')
        csvfile.write('#INFO Action and Category ID are required fields. Set Action to Add/Draft\n')
        csvfile.write('#INFO Images uploaded to ImgBB and URLs included in PicURL column\n')
        csvfile.write('#INFO OpenAI analysis using ImgBB URLs (no base64 needed)\n')
        csvfile.write('#INFO Complete your drafts at: https://www.ebay.com/sh/lst/drafts\n')
        csvfile.write('\n')

        writer = csv.DictWriter(csvfile, fieldnames=headers)
        writer.writeheader()

        for i, product in enumerate(product_groups, 1):
            # Create CSV row with ImgBB URLs
            image_urls = product.get('imageUrls', [])
            primary_url = image_urls[0] if image_urls else ""

            # Use assigned SKU if available, otherwise use detected SKU
            sku_value = product.get('assignedSku') or product.get('sku', '')
            custom_label = f"SKU_{sku_value}" if sku_value else f"Product_{i}"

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
                'PicURL': primary_url,  # Primary image URL from ImgBB
                'Quantity': '1',
                'StartPrice': str(product.get('suggestedPrice', 9.99)),
                'Title': product.get('title', ''),
                'ShippingType': 'Calculated',
                'ShippingService-1:Option': 'UPSGround',
                'ShippingService-1:Cost': '0.00',
                'Brand': product.get('brand', ''),
                'Model': product.get('model', ''),
                'CustomLabel': custom_label,
                'SKU': sku_value,
                'ImageFiles': '; '.join(product.get('allImages', [])),
                'ImageCount': str(product.get('imageCount', 1)),
                'ImageUrls': '; '.join(image_urls),
                'PrimaryImageUrl': primary_url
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

    return '11450'  # Default to Clothing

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

# MODE 1: AUTOMATIC SMART GROUPING
def ai_group_images_by_similarity(uploaded_images, openai_api_key, max_group_size=8):
    """Group images using AI visual similarity after all are uploaded to ImgBB"""

    print(f"🤖 AI grouping {len(uploaded_images)} uploaded images by visual similarity...")

    if len(uploaded_images) <= 1:
        return [uploaded_images]

    # Start with all images ungrouped
    ungrouped = uploaded_images.copy()
    groups = []

    while ungrouped:
        # Start new group with first ungrouped image
        current_group = [ungrouped.pop(0)]

        print(f"   🔍 Starting new group with: {current_group[0]['filename']}")

        # Try to add similar images to this group
        remaining = ungrouped.copy()

        for candidate in remaining:
            if len(current_group) >= max_group_size:
                break

            # Compare candidate with representative image from current group
            representative_url = current_group[0]['url']
            candidate_url = candidate['url']

            print(f"   🔍 Comparing {candidate['filename']} with group...")

            is_same, confidence = analyze_product_similarity_with_urls(
                representative_url, candidate_url, openai_api_key
            )

            if is_same and confidence > 0.7:  # Higher threshold for auto grouping
                current_group.append(candidate)
                ungrouped.remove(candidate)
                print(f"   ✅ Added {candidate['filename']} to group (confidence: {confidence:.2f})")
            else:
                print(f"   ❌ {candidate['filename']} not similar enough (confidence: {confidence:.2f})")

        groups.append(current_group)
        print(f"   📦 Group complete: {len(current_group)} images")

    print(f"✅ AI grouping complete: {len(groups)} product groups")
    return groups

def process_unified_batch(folder_path, openai_api_key, imgbb_api_key, output_csv=None, max_products=None):
    """Process images with TRUE AI grouping - upload all first, then AI groups visually"""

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

    # Sort files for consistent processing
    image_files.sort()
    print(f"📸 Found {len(image_files)} total images")

    # STEP 1: Upload ALL images to ImgBB first
    print(f"\n📤 STEP 1: Uploading all images to ImgBB...")
    all_uploaded_images = []
    failed_uploads = []

    for i, image_path in enumerate(image_files, 1):
        filename = os.path.basename(image_path)
        print(f"   📤 Uploading {i}/{len(image_files)}: {filename}")

        url = upload_image_to_imgbb(image_path, imgbb_api_key)
        if url:
            all_uploaded_images.append({
                'url': url,
                'filename': filename,
                'path': image_path
            })
            print(f"   ✅ Uploaded: {filename}")
        else:
            failed_uploads.append(image_path)
            print(f"   ❌ Failed: {filename}")

    if not all_uploaded_images:
        print("❌ No images uploaded successfully!")
        return False

    print(f"\n✅ Upload complete: {len(all_uploaded_images)} images hosted on ImgBB")

    if failed_uploads:
        print(f"⚠️  {len(failed_uploads)} images failed to upload")

    # STEP 2: AI groups images by visual similarity
    print(f"\n🤖 STEP 2: AI visual grouping...")
    if max_products:
        print(f"🎯 Will process first {max_products} groups only (demo mode)")

    image_groups = ai_group_images_by_similarity(all_uploaded_images, openai_api_key)

    if max_products:
        image_groups = image_groups[:max_products]
        print(f"🎯 Processing {len(image_groups)} groups (limited for demo)")

    # STEP 3: Analyze each group for eBay listings
    print(f"\n📊 STEP 3: Generating eBay listings for {len(image_groups)} groups...")

    # Prepare CSV output
    if not output_csv:
        timestamp = int(datetime.now().timestamp())
        output_csv = f"auto_grouped_listings_{timestamp}.csv"

    processed_products = []

    # Process each AI-grouped product group
    for i, uploaded_group in enumerate(image_groups, 1):
        group_name = f"Product {i}"
        print(f"\n📸 Processing {i}/{len(image_groups)}: {group_name}")
        print(f"   📷 Images: {len(uploaded_group)} photos")
        print(f"   🏷️  Files: {', '.join([img['filename'] for img in uploaded_group[:3]])}{'...' if len(uploaded_group) > 3 else ''}")

        print(f"   ✅ Images already uploaded to ImgBB")
        print(f"⏳ Analyzing with OpenAI using ImgBB URLs...")

        # Analyze using ImgBB URLs (images already uploaded)
        product_data = analyze_product_group_with_urls(uploaded_group, openai_api_key)

        if product_data.get('error'):
            print(f"❌ Error: {product_data['error']}")
            continue

        title = product_data.get('title', 'Unknown Product')[:50]
        sku = product_data.get('sku')

        if sku:
            print(f"✅ {title}... (SKU: {sku}) [{len(uploaded_group)} photos]")
        else:
            print(f"✅ {title}... (No SKU) [{len(uploaded_group)} photos]")

        processed_products.append(product_data)

    # Create CSV
    if processed_products:
        print(f"\n💾 Creating eBay CSV: {output_csv}")
        create_ebay_csv_from_groups(processed_products, output_csv, "auto")

        print(f"🎉 SUCCESS!")
        print(f"📊 Created {len(processed_products)} eBay listings from {len(image_files)} images")
        print(f"🤖 AI grouped {len(image_files)} images into {len(processed_products)} products")
        print(f"📄 CSV file: {output_csv}")
        print(f"📂 Full path: {os.path.abspath(output_csv)}")
        print(f"🌐 All images hosted on ImgBB with public URLs")
        return True
    else:
        print("❌ No products were successfully processed")
        return False

# MODE 2: MANUAL SKU ASSIGNMENT
def display_photos_grid(image_files):
    """Display numbered list of photos for selection"""
    print("\n📸 PHOTO SELECTION GRID")
    print("=" * 80)

    for i, image_path in enumerate(image_files, 1):
        filename = os.path.basename(image_path)
        print(f"{i:3d}. {filename}")

    print("=" * 80)
    print(f"Total: {len(image_files)} photos")
    print()

def parse_photo_selection(selection, max_photos):
    """Parse photo selection input (e.g., '1-6', '7,8,9', '10-15,20-25')"""
    selected_indices = []

    try:
        # Split by commas first
        parts = selection.split(',')

        for part in parts:
            part = part.strip()

            if '-' in part:
                # Range selection (e.g., '1-6')
                start, end = part.split('-')
                start_idx = int(start.strip()) - 1  # Convert to 0-based
                end_idx = int(end.strip()) - 1      # Convert to 0-based

                if start_idx < 0 or end_idx >= max_photos or start_idx > end_idx:
                    raise ValueError(f"Invalid range: {part}")

                selected_indices.extend(range(start_idx, end_idx + 1))
            else:
                # Single photo selection
                idx = int(part) - 1  # Convert to 0-based
                if idx < 0 or idx >= max_photos:
                    raise ValueError(f"Invalid photo number: {part}")
                selected_indices.append(idx)

        # Remove duplicates and sort
        selected_indices = sorted(list(set(selected_indices)))
        return selected_indices

    except Exception as e:
        print(f"❌ Error parsing selection: {e}")
        return None

def manual_sku_assignment_workflow(folder_path, openai_api_key, imgbb_api_key, starting_sku=1001):
    """Manual SKU assignment workflow that replicates the BetterLister video process"""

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

    # Sort files by name for consistent numbering
    image_files.sort()

    print(f"📸 Found {len(image_files)} total images")

    # Display photo grid
    display_photos_grid(image_files)

    # Manual SKU assignment process
    sku_groups = []
    current_sku = starting_sku
    assigned_photos = set()

    print("🏷️  MANUAL SKU ASSIGNMENT")
    print("=" * 60)
    print("Instructions:")
    print("• Select photo ranges: '1-6' or '7,8,9' or '10-15,20-25'")
    print("• Press Enter with no input when done")
    print("• Each selection gets assigned the next SKU")
    print("=" * 60)

    while len(assigned_photos) < len(image_files):
        remaining_count = len(image_files) - len(assigned_photos)
        print(f"\n📋 SKU {current_sku} - {remaining_count} photos remaining")

        # Show remaining photos
        remaining_photos = []
        for i, image_path in enumerate(image_files):
            if i not in assigned_photos:
                remaining_photos.append((i + 1, os.path.basename(image_path)))

        if len(remaining_photos) <= 20:  # Show all if few remaining
            print("Remaining photos:")
            for photo_num, filename in remaining_photos:
                print(f"  {photo_num}. {filename}")
        else:
            print(f"Next available photos: {remaining_photos[0][0]}-{remaining_photos[-1][0]}")

        selection = input(f"Select photos for SKU {current_sku} (e.g., '1-6' or '7,8,9'): ").strip()

        if not selection:
            if len(assigned_photos) == len(image_files):
                break
            else:
                print("❌ All photos must be assigned!")
                continue

        # Parse selection
        selected_indices = parse_photo_selection(selection, len(image_files))

        if selected_indices is None:
            continue

        # Check for already assigned photos
        conflicts = [i for i in selected_indices if i in assigned_photos]
        if conflicts:
            conflicted_numbers = [i + 1 for i in conflicts]
            print(f"❌ Photos already assigned: {conflicted_numbers}")
            continue

        # Create SKU group
        selected_files = [image_files[i] for i in selected_indices]
        selected_names = [os.path.basename(image_files[i]) for i in selected_indices]

        print(f"✅ Assigned {len(selected_files)} photos to SKU {current_sku}")
        print(f"   Photos: {', '.join(selected_names[:3])}{'...' if len(selected_names) > 3 else ''}")

        # Mark photos as assigned
        assigned_photos.update(selected_indices)

        # Store SKU group
        sku_groups.append({
            'sku': current_sku,
            'files': selected_files,
            'indices': selected_indices
        })

        current_sku += 1

    print(f"\n🎉 All photos assigned to {len(sku_groups)} SKU groups!")

    # Process each SKU group
    print(f"\n🚀 Processing SKU groups...")
    processed_groups = []

    for i, group in enumerate(sku_groups, 1):
        sku = group['sku']
        files = group['files']

        print(f"\n📦 Processing SKU {sku} ({i}/{len(sku_groups)})")
        print(f"   📷 Images: {len(files)} photos")

        # Upload to ImgBB
        uploaded_data, failed_uploads = upload_image_group_to_imgbb(files, imgbb_api_key)

        if not uploaded_data:
            print(f"   ❌ No images uploaded for SKU {sku}, skipping")
            continue

        print(f"   ✅ {len(uploaded_data)} images uploaded to ImgBB")
        print(f"⏳ Analyzing with OpenAI...")

        # Analyze with OpenAI
        product_data = analyze_product_group_with_urls(uploaded_data, openai_api_key, sku)

        if product_data.get('error'):
            print(f"❌ Error analyzing SKU {sku}: {product_data['error']}")
            continue

        title = product_data.get('title', 'Unknown Product')[:50]
        print(f"✅ SKU {sku}: {title}... [{len(uploaded_data)} photos]")

        processed_groups.append(product_data)

    # Generate CSV
    if processed_groups:
        timestamp = int(datetime.now().timestamp())
        output_csv = f"manual_sku_listings_{timestamp}.csv"

        print(f"\n💾 Creating eBay CSV: {output_csv}")
        create_ebay_csv_from_groups(processed_groups, output_csv, "manual")

        print(f"\n🎉 SUCCESS! Manual SKU Assignment Complete!")
        print(f"📊 Created {len(processed_groups)} eBay listings")
        print(f"📄 CSV file: {output_csv}")
        print(f"📂 Full path: {os.path.abspath(output_csv)}")
        print(f"🏷️  SKU range: {starting_sku}-{current_sku-1}")
        return True
    else:
        print("❌ No SKU groups were successfully processed")
        return False

def show_mode_menu():
    """Display mode selection menu"""
    print("\n🚀 Better Lister AI - UNIFIED PROCESSOR")
    print("=" * 60)
    print("Choose your processing mode:")
    print()
    print("1️⃣  AUTOMATIC SMART GROUPING")
    print("   • AI groups similar photos automatically")
    print("   • Best for large collections")
    print("   • Fastest processing")
    print()
    print("2️⃣  MANUAL SKU ASSIGNMENT")
    print("   • You select photo groups manually")
    print("   • Assign sequential SKUs (1001, 1002...)")
    print("   • Replicates BetterLister video workflow")
    print("   • Best for precise control")
    print()
    print("=" * 60)

    while True:
        choice = input("Select mode (1 or 2): ").strip()
        if choice in ['1', '2']:
            return int(choice)
        print("❌ Please enter 1 or 2")

def main():
    """Main unified processing function with mode selection"""

    try:
        # Mode selection
        mode = show_mode_menu()

        mode_names = {1: "Automatic Smart Grouping", 2: "Manual SKU Assignment"}
        print(f"\n✅ Selected: {mode_names[mode]}")

        # Check for existing API keys
        saved_openai_key, saved_imgbb_key = load_api_keys_from_env()

        # Get OpenAI API key
        if saved_openai_key and saved_openai_key.startswith('sk-'):
            print(f"\n✅ Found saved OpenAI API key: {saved_openai_key[:20]}...")
            use_saved = input("Use saved OpenAI API key? (y/n): ").strip().lower()
            if use_saved == 'y':
                openai_api_key = saved_openai_key
            else:
                openai_api_key = None
        else:
            openai_api_key = None

        if not openai_api_key:
            while True:
                print("\n📋 Step 1: Enter your OpenAI API key")
                openai_api_key = input("OpenAI API Key: ").strip()

                if not openai_api_key or not openai_api_key.startswith('sk-'):
                    print("❌ Invalid OpenAI API key!")
                    continue
                print("✅ OpenAI API key received!")
                break

        # Get ImgBB API key
        if saved_imgbb_key:
            print(f"\n✅ Found saved ImgBB API key: {saved_imgbb_key[:10]}...")
            use_saved = input("Use saved ImgBB API key? (y/n): ").strip().lower()
            if use_saved == 'y':
                imgbb_api_key = saved_imgbb_key
            else:
                imgbb_api_key = None
        else:
            imgbb_api_key = None

        if not imgbb_api_key:
            while True:
                print("\n📋 Step 2: Enter your ImgBB API key")
                print("   Get free API key at: https://api.imgbb.com/")
                imgbb_api_key = input("ImgBB API Key: ").strip()

                if not imgbb_api_key:
                    print("❌ ImgBB API key required!")
                    continue
                print("✅ ImgBB API key received!")
                break

        # Save API keys to .env file
        save_api_keys_to_env(openai_api_key, imgbb_api_key)

        # Get folder path
        while True:
            print("\n📋 Step 3: Enter folder path with your product images")
            folder_path = input("Folder path: ").strip().replace('"', '').replace("'", "")

            if not folder_path or not os.path.exists(folder_path):
                print(f"❌ Folder not found: {folder_path}")
                continue
            print(f"✅ Folder found: {folder_path}")
            break

        # Mode-specific options
        if mode == 1:
            # Automatic mode options
            print("\n📋 Step 4: Processing mode")
            print("   Enter number of products to process (or press Enter for all)")
            max_input = input("Max products (demo): ").strip()
            max_products = None

            if max_input and max_input.isdigit():
                max_products = int(max_input)
                print(f"🎯 Demo mode: Processing first {max_products} products")
            else:
                print("🚀 Full mode: Processing all products")

            # Custom CSV filename
            print("\n📋 Step 5: CSV filename (optional)")
            custom_csv = input("CSV filename: ").strip()
            if custom_csv and not custom_csv.endswith('.csv'):
                custom_csv += '.csv'

            # Process with automatic grouping
            print(f"\n🚀 Starting automatic smart grouping...")
            success = process_unified_batch(folder_path, openai_api_key, imgbb_api_key, custom_csv, max_products)

        else:
            # Manual mode options
            print("\n📋 Step 4: Starting SKU number")
            starting_sku_input = input("Starting SKU (default 1001): ").strip()
            try:
                starting_sku = int(starting_sku_input) if starting_sku_input else 1001
            except:
                starting_sku = 1001
            print(f"✅ Starting with SKU: {starting_sku}")

            # Process with manual SKU assignment
            print(f"\n🚀 Starting manual SKU assignment...")
            success = manual_sku_assignment_workflow(folder_path, openai_api_key, imgbb_api_key, starting_sku)

        if success:
            mode_text = "AUTOMATIC GROUPING" if mode == 1 else "MANUAL SKU ASSIGNMENT"
            print("\n" + "="*60)
            print(f"🎉 {mode_text} COMPLETE!")
            print("="*60)
            print("📋 What you got:")
            if mode == 1:
                print("• AI-powered automatic grouping")
                print("• Smart product detection")
            else:
                print("• Manual photo selection and grouping")
                print("• Sequential SKU assignment")
            print("• Professional image hosting on ImgBB")
            print("• AI-generated eBay listings")
            print("• Ready-to-import CSV file")
            print("\n📋 Next steps:")
            print("1. Import CSV via eBay File Exchange")
            print("2. Images already hosted - no upload needed!")

    except KeyboardInterrupt:
        print("\n\n❌ Operation cancelled")
    except Exception as e:
        print(f"\n❌ Error: {e}")

    finally:
        input("\nPress Enter to exit...")

if __name__ == "__main__":
    main()
