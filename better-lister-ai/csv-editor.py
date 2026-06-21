#!/usr/bin/env python3
"""
CSV Editor for Better Lister AI
Modifies existing eBay CSV files by adding new analyzed products
"""

import csv
import os
import json
from datetime import datetime

def load_existing_csv(csv_path):
    """Load existing eBay CSV file"""
    products = []
    headers = []
    info_lines = []

    with open(csv_path, 'r', newline='', encoding='utf-8') as csvfile:
        # Read info lines
        for line in csvfile:
            if line.startswith('#INFO'):
                info_lines.append(line.strip())
            elif line.strip() == '':
                info_lines.append('')
            else:
                # Reset file pointer to start of actual CSV data
                csvfile.seek(0)
                # Skip info lines
                for _ in info_lines:
                    csvfile.readline()

                reader = csv.DictReader(csvfile)
                headers = reader.fieldnames
                products = list(reader)
                break

    return products, headers, info_lines

def save_csv_with_new_products(csv_path, existing_products, new_products, headers, info_lines):
    """Save CSV with both existing and new products"""

    with open(csv_path, 'w', newline='', encoding='utf-8') as csvfile:
        # Write info lines
        for line in info_lines:
            csvfile.write(line + '\n')

        writer = csv.DictWriter(csvfile, fieldnames=headers)
        writer.writeheader()

        # Write existing products
        for product in existing_products:
            writer.writerow(product)

        # Write new products
        for product in new_products:
            row = {header: product.get(header, '') for header in headers}
            writer.writerow(row)

def add_products_to_csv(csv_path, image_folder, api_key):
    """Add new products from image analysis to existing CSV"""

    print(f"📄 Loading existing CSV: {csv_path}")

    try:
        existing_products, headers, info_lines = load_existing_csv(csv_path)
        print(f"✅ Found {len(existing_products)} existing listings")
    except Exception as e:
        print(f"❌ Error loading CSV: {e}")
        return False

    # Import the batch processor functions
    import sys
    sys.path.append('.')

    try:
        from batch_processor import process_batch, write_ebay_csv
    except ImportError:
        print("❌ Error: batch_processor.py not found in current directory")
        return False

    print(f"🔍 Processing new images from: {image_folder}")

    # Process new images (this will create a temporary CSV)
    temp_csv = f"temp_new_products_{int(datetime.now().timestamp())}.csv"
    success = process_batch(image_folder, api_key, temp_csv)

    if not success:
        print("❌ Failed to process new images")
        return False

    # Load the new products
    try:
        new_products, _, _ = load_existing_csv(temp_csv)
        print(f"✅ Found {len(new_products)} new products to add")

        # Backup original CSV
        backup_path = f"{csv_path}.backup_{int(datetime.now().timestamp())}"
        with open(csv_path, 'r') as original, open(backup_path, 'w') as backup:
            backup.write(original.read())
        print(f"💾 Backup created: {backup_path}")

        # Save combined CSV
        save_csv_with_new_products(csv_path, existing_products, new_products, headers, info_lines)
        print(f"✅ Added {len(new_products)} new listings to {csv_path}")

        # Clean up temp file
        os.remove(temp_csv)

        return True

    except Exception as e:
        print(f"❌ Error combining CSV files: {e}")
        return False

def main():
    """Main CSV editor function"""
    print("📊 Better Lister AI - CSV EDITOR")
    print("=" * 50)
    print("Add new product listings to existing eBay CSV files")
    print("=" * 50)

    try:
        # Get API key
        while True:
            print("\n📋 Step 1: Enter your OpenAI API key")
            api_key = input("API Key: ").strip()

            if not api_key or not api_key.startswith('sk-'):
                print("❌ Invalid API key!")
                continue
            break

        # Get existing CSV file
        while True:
            print("\n📋 Step 2: Enter path to your existing eBay CSV file")
            csv_path = input("CSV file path: ").strip().replace('"', '').replace("'", "")

            if not csv_path:
                print("❌ CSV path cannot be empty!")
                continue

            if not os.path.exists(csv_path):
                print(f"❌ File not found: {csv_path}")
                continue

            if not csv_path.endswith('.csv'):
                print("❌ File must be a CSV file!")
                continue

            print(f"✅ CSV file found: {csv_path}")
            break

        # Get folder with new images
        while True:
            print("\n📋 Step 3: Enter folder path with NEW images to add")
            folder_path = input("Image folder path: ").strip().replace('"', '').replace("'", "")

            if not folder_path:
                print("❌ Folder path cannot be empty!")
                continue

            if not os.path.exists(folder_path):
                print(f"❌ Folder not found: {folder_path}")
                continue

            print(f"✅ Image folder found: {folder_path}")
            break

        # Process and add
        print(f"\n🚀 Adding new products to CSV...")
        success = add_products_to_csv(csv_path, folder_path, api_key)

        if success:
            print("\n✅ Successfully updated your eBay CSV file!")
            print("📋 Your updated file is ready for eBay upload!")
        else:
            print("\n❌ Failed to update CSV file")

    except KeyboardInterrupt:
        print("\n\n❌ Operation cancelled")
    except Exception as e:
        print(f"\n❌ Error: {e}")

    finally:
        input("\nPress Enter to exit...")

if __name__ == "__main__":
    main()
