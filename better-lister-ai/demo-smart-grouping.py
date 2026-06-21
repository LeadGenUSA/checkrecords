#!/usr/bin/env python3
"""
Demo: Smart Image Grouping
Shows how the system will group your 1214 images
"""

import os
import glob
import re
from collections import defaultdict

def extract_file_sequence(filename):
    """Extract numeric sequence from filename"""
    numbers = re.findall(r'\d+', filename)
    if numbers:
        return int(numbers[-1])
    return 0

def demo_grouping(folder_path):
    """Demo the grouping process"""
    print("🔍 SMART GROUPING DEMO")
    print("=" * 50)

    # Find image files
    image_extensions = ['*.jpg', '*.jpeg', '*.png', '*.bmp', '*.gif', '*.webp']
    image_files = []

    for ext in image_extensions:
        image_files.extend(glob.glob(os.path.join(folder_path, ext.upper())))
        image_files.extend(glob.glob(os.path.join(folder_path, ext)))

    if not image_files:
        print("❌ No images found!")
        return

    print(f"📸 Found {len(image_files)} total images")

    # Group by sequence
    files_with_seq = [(f, extract_file_sequence(os.path.basename(f))) for f in image_files]
    files_with_seq.sort(key=lambda x: x[1])

    # Demo grouping
    groups = []
    current_group = []
    last_seq = None
    gap_threshold = 5

    for filepath, seq in files_with_seq:
        filename = os.path.basename(filepath)

        if last_seq is None or seq - last_seq <= gap_threshold:
            current_group.append((filename, seq))
        else:
            if current_group:
                groups.append(current_group)
            current_group = [(filename, seq)]

        last_seq = seq

    if current_group:
        groups.append(current_group)

    print(f"\n🧠 SMART GROUPING RESULTS:")
    print(f"📦 {len(groups)} product groups detected")
    print(f"⚡ Reduced from {len(image_files)} images to {len(groups)} listings!")

    print(f"\n📋 First 10 groups preview:")

    for i, group in enumerate(groups[:10]):
        print(f"\n📦 Product Group {i+1}:")
        print(f"   📷 {len(group)} images")

        # Show first, middle, and last files
        if len(group) == 1:
            print(f"   🏷️  {group[0][0]}")
        elif len(group) <= 3:
            for filename, seq in group:
                print(f"   🏷️  {filename}")
        else:
            print(f"   🏷️  {group[0][0]} (first)")
            print(f"   🏷️  {group[len(group)//2][0]} (main)")
            print(f"   🏷️  {group[-1][0]} (last)")
            if len(group) > 3:
                print(f"   📷 ... +{len(group)-3} more images")

    if len(groups) > 10:
        print(f"\n📊 ... and {len(groups)-10} more product groups")

    print(f"\n💡 BENEFITS:")
    print(f"✅ ONE eBay listing per product (not per image)")
    print(f"✅ All related photos grouped together")
    print(f"✅ {len(image_files)} images → {len(groups)} products")
    print(f"✅ Estimated processing time: ~{len(groups)*2} minutes")
    print(f"✅ Cost savings: ~{len(image_files) - len(groups)} fewer API calls")

def main():
    print("🎯 SMART GROUPING DEMO FOR YOUR COLLECTION")
    print("=" * 60)

    while True:
        print("\n📁 Enter your image folder path:")
        print("   (Example: C:\\Users\\chris\\Pictures\\ebayimagewupload)")
        folder_path = input("Folder path: ").strip().replace('"', '').replace("'", "")

        if not folder_path:
            print("❌ Path cannot be empty!")
            continue

        if not os.path.exists(folder_path):
            print(f"❌ Folder not found: {folder_path}")
            continue

        break

    demo_grouping(folder_path)

    print(f"\n🚀 Ready to run the smart processor?")
    print("   Double-click: run-smart-batch.bat")
    print("   Or run: python smart-batch-processor.py")

    input("\nPress Enter to exit...")

if __name__ == "__main__":
    main()
