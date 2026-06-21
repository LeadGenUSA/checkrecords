#!/usr/bin/env python3
"""
Better Lister AI - Complete Unified Tool
- Exact eBay CSV format matching user requirements
- Numbered output folders
- GUI for SKU entry when needed
- Enhanced OpenAI prompts for complete eBay data
- Auto mode with proper AI visual grouping
- Manual mode with BetterLister workflow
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

# GUI imports (install if needed)
try:
    import tkinter as tk
    from tkinter import ttk, simpledialog, messagebox
    GUI_AVAILABLE = True
except ImportError:
    GUI_AVAILABLE = False
    print("⚠️  tkinter not available - SKU entry will use command line")

def install_tkinter_if_needed():
    """Install tkinter if not available"""
    if not GUI_AVAILABLE:
        try:
            print("📦 Installing tkinter...")
            import subprocess
            subprocess.check_call([sys.executable, "-m", "pip", "install", "tk"])
            print("✅ tkinter installed successfully")
            return True
        except:
            print("❌ Could not install tkinter - using command line input")
            return False
    return True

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

def prompt_sku_entry_gui(product_title, image_url):
    """GUI prompt for SKU entry when AI doesn't find one"""
    if not GUI_AVAILABLE:
        return prompt_sku_entry_cli(product_title)

    try:
        root = tk.Tk()
        root.withdraw()  # Hide main window

        sku = simpledialog.askstring(
            "SKU Required",
            f"No SKU found for product:\n'{product_title}'\n\nPlease enter SKU:",
            initialvalue="",
            parent=root
        )

        root.destroy()
        return sku.strip() if sku else ""

    except Exception as e:
        print(f"GUI error: {e}")
        return prompt_sku_entry_cli(product_title)

def prompt_sku_entry_cli(product_title):
    """Command line prompt for SKU entry"""
    print(f"\n🏷️  SKU REQUIRED")
    print(f"Product: {product_title}")
    print("No SKU found by AI. Please enter manually:")
    sku = input("SKU: ").strip()
    return sku

def create_output_folder():
    """Create numbered output folder"""
    base_name = "ebay_listings"
    counter = 1

    while True:
        folder_name = f"{base_name}_{counter:04d}"
        if not os.path.exists(folder_name):
            os.makedirs(folder_name)
            print(f"📁 Created output folder: {folder_name}")
            return folder_name
        counter += 1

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

    uploaded_data = []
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

def analyze_product_group_with_enhanced_prompts(uploaded_data, api_key, sku=None):
    """Analyze product group with enhanced prompts to get ALL eBay required data"""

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
                            "text": f"""Analyze this product image{sku_text}. This product has {len(uploaded_data)} total photos available.

Create a COMPLETE eBay listing with ALL required fields in JSON format. BE THOROUGH and include every detail visible:

{{
  "title": "SEO-optimized eBay title (80 chars max) - include brand, model, size, color",
  "description": "Detailed HTML description (400+ words) with features, condition, measurements, etc.",
  "category": "Specific eBay category (like 'Men's Casual Shirts' not just 'Clothing')",
  "condition": "New with tags/New without tags/New with defects/Used/For parts or not working",
  "brand": "Exact brand name visible on item",
  "model": "Model number/name if visible",
  "sku": "{sku if sku else 'Extract SKU from any visible labels/tags/stickers'}",
  "size": "Exact size (S/M/L/XL or measurements)",
  "color": "Primary color and any secondary colors",
  "material": "Fabric/material composition if visible",
  "features": ["feature1", "feature2", "feature3", "feature4"],
  "measurements": {{
    "chest": "measurement if clothing",
    "length": "measurement if applicable",
    "width": "measurement if applicable"
  }},
  "condition_description": "Detailed condition notes - any flaws, wear, etc.",
  "suggestedPrice": 25.99,
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"],
  "itemSpecifics": {{
    "Brand": "brand name",
    "Size": "size",
    "Color": "color",
    "Material": "material",
    "Style": "style if applicable",
    "Fit": "fit type if clothing",
    "Occasion": "casual/formal/etc if applicable",
    "Season": "season if applicable"
  }},
  "shipping": {{
    "weight": "estimated weight in lbs",
    "dimensions": "estimated package dimensions"
  }},
  "imageCount": {len(uploaded_data)},
  "primaryImage": "{best_image_data['filename']}"
}}

IMPORTANT:
- Extract SKU from ANY visible labels, tags, stickers, or printed text
- Be specific with categories (not just "Clothing" but "Men's Dress Shirts")
- Include ALL visible details in description
- Estimate realistic pricing based on brand/condition
- Fill in ALL itemSpecifics that apply to this product type"""
                        },
                        {
                            "type": "image_url",
                            "image_url": {"url": best_url}
                        }
                    ]
                }
            ],
            "max_tokens": 3000
        }

        response = requests.post(
            "https://api.openai.com/v1/chat/completions",
            headers=headers,
            json=payload,
            timeout=120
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

def create_exact_ebay_csv(product_groups, output_folder, mode="auto"):
    """Create eBay CSV in EXACT format matching user's requirements"""

    csv_filename = os.path.join(output_folder, "ebay_listings.csv")

    with open(csv_filename, 'w', newline='', encoding='utf-8') as csvfile:
        # Write exact header format from user's file
        csvfile.write('#INFO,Version=0.0.2,Template= eBay-draft-listings-template_US,,,,,,,,\n')
        csvfile.write('#INFO Action and Category ID are required fields. 1) Set Action to Draft 2) Please find the category ID for your listings here: https://pages.ebay.com/sellerinformation/news/categorychanges.html,,,,,,,,,,\n')
        csvfile.write('#INFO,,,,,,,,,,\n')
        csvfile.write('"#INFO After you\'ve successfully uploaded your draft from the Seller Hub Reports tab, complete your drafts to active listings here: https://www.ebay.com/sh/lst/drafts",,,,,,,,,,\n')
        csvfile.write(',,,,,,,,,,\n')

        # eBay required headers (exact format)
        headers = [
            'Action', 'Category', 'ConditionID', 'Country', 'Currency', 'Description',
            'Format', 'Location', 'PaymentMethods', 'PayPalEmailAddress', 'PicURL',
            'Quantity', 'StartPrice', 'Title', 'StoreCategory', 'StoreCategory2',
            'CustomLabel', 'Product:Brand', 'Product:MPN', 'Product:UPC', 'ShippingType',
            'ShippingService-1:Option', 'ShippingService-1:Cost', 'Photo'
        ]

        writer = csv.writer(csvfile)
        writer.writerow(headers)

        for i, product in enumerate(product_groups, 1):
            # Get product data
            image_urls = product.get('imageUrls', [])
            primary_url = image_urls[0] if image_urls else ""

            # Handle SKU - prompt user if not found by AI
            sku_value = product.get('assignedSku') or product.get('sku', '')

            if not sku_value or sku_value == "SKU from any visible labels/tags/stickers":
                print(f"\n🏷️  Product {i}: {product.get('title', 'Unknown Product')}")
                sku_value = prompt_sku_entry_gui(
                    product.get('title', 'Unknown Product'),
                    primary_url
                )
                if not sku_value:
                    sku_value = f"ITEM_{i:04d}"
                    print(f"   Using auto-generated SKU: {sku_value}")

            # Create row data in exact format
            row = [
                'Draft',  # Action
                get_ebay_category_id(product.get('category', '')),  # Category
                get_condition_id(product.get('condition', 'Used')),  # ConditionID
                'US',  # Country
                'USD',  # Currency
                product.get('description', ''),  # Description
                'FixedPrice',  # Format
                'United States',  # Location
                'PayPal',  # PaymentMethods
                '',  # PayPalEmailAddress (user fills)
                primary_url,  # PicURL
                '1',  # Quantity
                str(product.get('suggestedPrice', 9.99)),  # StartPrice
                product.get('title', ''),  # Title
                '',  # StoreCategory
                '',  # StoreCategory2
                sku_value,  # CustomLabel
                product.get('brand', ''),  # Product:Brand
                product.get('model', ''),  # Product:MPN
                '',  # Product:UPC
                'Calculated',  # ShippingType
                'UPSGround',  # ShippingService-1:Option
                '0.00',  # ShippingService-1:Cost
                '; '.join(image_urls)  # Photo (all image URLs)
            ]

            writer.writerow(row)

    # Also create a detailed JSON file for reference
    json_filename = os.path.join(output_folder, "product_details.json")
    with open(json_filename, 'w', encoding='utf-8') as jsonfile:
        json.dump(product_groups, jsonfile, indent=2, ensure_ascii=False)

    print(f"📄 Created eBay CSV: {csv_filename}")
    print(f"📄 Created details JSON: {json_filename}")

    return csv_filename

def get_ebay_category_id(category_name):
    """Map category names to eBay category IDs"""
    category_map = {
        'Electronics': '293',
        'Men\'s Clothing': '1059',
        'Women\'s Clothing': '15724',
        'Children\'s Clothing': '147197',
        'Shoes': '15709',
        'Accessories': '169291',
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
        'New with tags': '1000',
        'New without tags': '1500',
        'New with defects': '1750',
        'Used': '3000',
        'For parts or not working': '7000'
    }

    condition_lower = condition_name.lower()
    for condition, condition_id in condition_map.items():
        if condition_lower in condition.lower():
            return condition_id

    return '3000'  # Default to Used

# AUTO MODE - AI Visual Grouping
def process_auto_mode(folder_path, openai_api_key, imgbb_api_key, max_products=None):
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

    # Create output folder
    output_folder = create_output_folder()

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

    processed_products = []

    # Process each AI-grouped product group
    for i, uploaded_group in enumerate(image_groups, 1):
        group_name = f"Product {i}"
        print(f"\n📸 Processing {i}/{len(image_groups)}: {group_name}")
        print(f"   📷 Images: {len(uploaded_group)} photos")
        print(f"   🏷️  Files: {', '.join([img['filename'] for img in uploaded_group[:3]])}{'...' if len(uploaded_group) > 3 else ''}")

        print(f"   ✅ Images already uploaded to ImgBB")
        print(f"⏳ Analyzing with enhanced OpenAI prompts...")

        # Analyze using enhanced prompts
        product_data = analyze_product_group_with_enhanced_prompts(uploaded_group, openai_api_key)

        if product_data.get('error'):
            print(f"❌ Error: {product_data['error']}")
            continue

        title = product_data.get('title', 'Unknown Product')[:50]
        sku = product_data.get('sku')

        if sku:
            print(f"✅ {title}... (SKU: {sku}) [{len(uploaded_group)} photos]")
        else:
            print(f"✅ {title}... (No SKU found) [{len(uploaded_group)} photos]")

        processed_products.append(product_data)

    # Create CSV in exact format
    if processed_products:
        csv_file = create_exact_ebay_csv(processed_products, output_folder, "auto")

        print(f"\n🎉 SUCCESS!")
        print(f"📊 Created {len(processed_products)} eBay listings from {len(image_files)} images")
        print(f"🤖 AI grouped {len(image_files)} images into {len(processed_products)} products")
        print(f"📂 Output folder: {output_folder}")
        print(f"📄 eBay CSV: {csv_file}")
        print(f"🌐 All images hosted on ImgBB with public URLs")
        return True
    else:
        print("❌ No products were successfully processed")
        return False

# MANUAL MODE - BetterLister Style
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

def process_manual_mode(folder_path, openai_api_key, imgbb_api_key, starting_sku=1001):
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

    # Create output folder
    output_folder = create_output_folder()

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
        print(f"⏳ Analyzing with enhanced OpenAI prompts...")

        # Analyze with enhanced prompts
        product_data = analyze_product_group_with_enhanced_prompts(uploaded_data, openai_api_key, sku)

        if product_data.get('error'):
            print(f"❌ Error analyzing SKU {sku}: {product_data['error']}")
            continue

        title = product_data.get('title', 'Unknown Product')[:50]
        print(f"✅ SKU {sku}: {title}... [{len(uploaded_data)} photos]")

        processed_groups.append(product_data)

    # Generate CSV
    if processed_groups:
        csv_file = create_exact_ebay_csv(processed_groups, output_folder, "manual")

        print(f"\n🎉 SUCCESS! Manual SKU Assignment Complete!")
        print(f"📊 Created {len(processed_groups)} eBay listings")
        print(f"📂 Output folder: {output_folder}")
        print(f"📄 eBay CSV: {csv_file}")
        print(f"🏷️  SKU range: {starting_sku}-{current_sku-1}")
        return True
    else:
        print("❌ No SKU groups were successfully processed")
        return False

def show_mode_menu():
    """Display mode selection menu"""
    print("\n🚀 Better Lister AI - COMPLETE UNIFIED TOOL")
    print("=" * 70)
    print("Choose your processing mode:")
    print()
    print("1️⃣  AUTOMATIC SMART GROUPING")
    print("   • Upload all images to ImgBB first")
    print("   • AI groups similar photos by visual similarity")
    print("   • Enhanced prompts for complete eBay data")
    print("   • Best for large collections")
    print()
    print("2️⃣  MANUAL SKU ASSIGNMENT")
    print("   • You select photo groups manually")
    print("   • Assign sequential SKUs (1001, 1002...)")
    print("   • Replicates BetterLister video workflow")
    print("   • Perfect control over grouping")
    print()
    print("=" * 70)

    while True:
        choice = input("Select mode (1 or 2): ").strip()
        if choice in ['1', '2']:
            return int(choice)
        print("❌ Please enter 1 or 2")

def main():
    """Main unified processing function with all enhancements"""

    # Install tkinter if needed
    install_tkinter_if_needed()

    try:
        # Check if launched from web GUI
        web_mode = os.environ.get('BETTER_LISTER_MODE')
        web_folder = os.environ.get('BETTER_LISTER_FOLDER')
        web_sku = os.environ.get('BETTER_LISTER_SKU')

        if web_mode:
            print("🌐 Launched from Web GUI")
            mode = int(web_mode)
            folder_path = web_folder if web_folder else None
        else:
            # Mode selection
            mode = show_mode_menu()
            folder_path = None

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

        # Get folder path (use web GUI folder if available)
        if not folder_path:
            while True:
                print("\n📋 Step 3: Enter folder path with your product images")
                folder_path = input("Folder path: ").strip().replace('"', '').replace("'", "")

                if not folder_path or not os.path.exists(folder_path):
                    print(f"❌ Folder not found: {folder_path}")
                    continue
                print(f"✅ Folder found: {folder_path}")
                break
        else:
            print(f"\n📁 Using folder from Web GUI: {folder_path}")
            if not os.path.exists(folder_path):
                print(f"❌ Web GUI folder not found: {folder_path}")
                sys.exit(1)
            print(f"✅ Folder verified: {folder_path}")

        # Mode-specific options and processing
        if mode == 1:
            # Automatic mode options
            print("\n📋 Step 4: Processing options (optional)")
            print("   Enter number of products to process (or press Enter for all)")
            max_input = input("Max products (demo): ").strip()
            max_products = None

            if max_input and max_input.isdigit():
                max_products = int(max_input)
                print(f"🎯 Demo mode: Processing first {max_products} products")
            else:
                print("🚀 Full mode: Processing all products")

            # Process with automatic mode
            print(f"\n🚀 Starting automatic mode with enhanced AI...")
            success = process_auto_mode(folder_path, openai_api_key, imgbb_api_key, max_products)

        else:
            # Manual mode options
            print("\n📋 Step 4: Starting SKU number")
            starting_sku_input = input("Starting SKU (default 1001): ").strip()
            try:
                starting_sku = int(starting_sku_input) if starting_sku_input else 1001
            except:
                starting_sku = 1001
            print(f"✅ Starting with SKU: {starting_sku}")

            # Process with manual mode
            print(f"\n🚀 Starting manual mode with BetterLister workflow...")
            success = process_manual_mode(folder_path, openai_api_key, imgbb_api_key, starting_sku)

        if success:
            mode_text = "AUTOMATIC GROUPING" if mode == 1 else "MANUAL SKU ASSIGNMENT"
            print("\n" + "="*70)
            print(f"🎉 {mode_text} COMPLETE!")
            print("="*70)
            print("📋 What you got:")
            if mode == 1:
                print("• True AI visual grouping (not filename-based)")
                print("• Enhanced OpenAI prompts for complete eBay data")
            else:
                print("• Manual photo selection and grouping")
                print("• Sequential SKU assignment")
            print("• Exact eBay CSV format matching your requirements")
            print("• Numbered output folder for organization")
            print("• GUI SKU entry when AI doesn't find one")
            print("• Professional image hosting on ImgBB")
            print("• Complete eBay listing data")
            print("\n📋 Next steps:")
            print("1. Check your numbered output folder")
            print("2. Review the eBay CSV file")
            print("3. Import CSV via eBay File Exchange")
            print("4. Images already hosted - no upload needed!")

    except KeyboardInterrupt:
        print("\n\n❌ Operation cancelled")
    except Exception as e:
        print(f"\n❌ Error: {e}")

    finally:
        input("\nPress Enter to exit...")

if __name__ == "__main__":
    main()
