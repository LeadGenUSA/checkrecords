#!/usr/bin/env python3
"""
Demo Workflow for Better Lister AI Batch Processing
Shows exactly how to use the new features
"""

import os

def demo_workflow():
    """Show the complete workflow"""
    print("🎯 BETTER LISTER AI - COMPLETE WORKFLOW DEMO")
    print("=" * 60)

    print("\n📸 STEP 1: Prepare Your Photos")
    print("• Take photos of your products")
    print("• Multiple products per photo = OK!")
    print("• Make sure SKU stickers/labels are visible")
    print("• Save all photos in one folder")

    print("\n🚀 STEP 2: Run Batch Processor")
    print("Windows: Double-click 'run-batch.bat'")
    print("Manual: python batch-processor.py")

    print("\n🔑 STEP 3: Enter API Key")
    print("• Paste your OpenAI API key")
    print("• Must start with 'sk-'")

    print("\n📁 STEP 4: Select Photos Folder")
    print("• Enter path to folder with your photos")
    print("• Example: C:\\Users\\YourName\\Pictures\\products")

    print("\n🤖 STEP 5: AI Processing")
    print("The AI will automatically:")
    print("• 🔍 Detect each product in every image")
    print("• 🏷️ Extract SKUs from stickers/labels")
    print("• 📝 Generate professional eBay titles/descriptions")
    print("• 💰 Suggest competitive prices")
    print("• 🎯 Assign appropriate categories")

    print("\n📊 STEP 6: Get eBay CSV File")
    print("• Complete eBay File Exchange format")
    print("• One row per product")
    print("• All required fields populated")
    print("• SKUs automatically included")

    print("\n🎯 STEP 7: Upload to eBay")
    print("1. Go to eBay Seller Hub")
    print("2. Navigate to 'Create listings' > 'File Exchange'")
    print("3. Upload your generated CSV file")
    print("4. Review and activate your listings")

    print("\n✨ EXAMPLE OUTPUT:")
    print("From 1 photo with 3 products → 3 eBay listings!")
    print("• Nike Shoes (SKU: AB123) → $75.99")
    print("• Apple iPhone (SKU: CDXYZ) → $299.99")
    print("• Vintage Watch (No SKU) → $45.00")

    print("\n💡 PRO TIPS:")
    print("• Clean, well-lit photos work best")
    print("• Include SKU stickers in photos")
    print("• Use folders to organize by batch")
    print("• Review CSV before uploading to eBay")

    print("\n🔄 MODIFY EXISTING CSV:")
    print("To add products to an existing CSV:")
    print("python csv-editor.py")

    print("\n" + "=" * 60)
    print("🎉 Ready to turn your photos into eBay listings!")
    print("=" * 60)

def show_file_structure():
    """Show what files are available"""
    print("\n📁 Available Tools:")

    files = [
        ("run-analysis.bat", "Single image analysis (Windows)"),
        ("run-batch.bat", "Batch processing (Windows)"),
        ("python-version-fixed.py", "Single image analysis (Manual)"),
        ("batch-processor.py", "Batch processing (Manual)"),
        ("csv-editor.py", "Add products to existing CSV"),
        ("add-api-key.py", "Add API key to web app"),
        ("demo-workflow.py", "This demo file")
    ]

    for filename, description in files:
        status = "✅" if os.path.exists(filename) else "❌"
        print(f"{status} {filename:<25} - {description}")

if __name__ == "__main__":
    demo_workflow()
    show_file_structure()

    print("\n🚀 Which tool would you like to use?")
    print("1. Single image analysis")
    print("2. Batch processing")
    print("3. CSV editor")

    choice = input("\nEnter choice (1-3): ").strip()

    if choice == "1":
        print("\nStarting single image analysis...")
        os.system("python python-version-fixed.py")
    elif choice == "2":
        print("\nStarting batch processor...")
        os.system("python batch-processor.py")
    elif choice == "3":
        print("\nStarting CSV editor...")
        os.system("python csv-editor.py")
    else:
        print("Invalid choice. Run the script again to try.")
