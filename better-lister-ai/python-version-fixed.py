#!/usr/bin/env python3
"""
Fixed Python version of Better Lister AI
Analyzes product images using OpenAI GPT-4 Vision API
"""

import os
import base64
import json
from pathlib import Path
import requests
from PIL import Image
import io
import sys

def encode_image(image_path):
    """Encode image to base64"""
    with open(image_path, "rb") as image_file:
        return base64.b64encode(image_file.read()).decode('utf-8')

def compress_image(image_path, max_size_mb=5):
    """Compress image if it's too large"""
    try:
        img = Image.open(image_path)

        # Convert to RGB if necessary
        if img.mode in ("RGBA", "P"):
            img = img.convert("RGB")

        # Resize if too large
        max_dimension = 2048
        if img.width > max_dimension or img.height > max_dimension:
            img.thumbnail((max_dimension, max_dimension), Image.Resampling.LANCZOS)

        # Save compressed version
        output = io.BytesIO()
        img.save(output, format="JPEG", quality=85, optimize=True)

        # Check size and compress more if needed
        if len(output.getvalue()) > max_size_mb * 1024 * 1024:
            output = io.BytesIO()
            img.save(output, format="JPEG", quality=70, optimize=True)

        # Save to temp file
        temp_path = str(Path(image_path).with_suffix('.compressed.jpg'))
        with open(temp_path, 'wb') as f:
            f.write(output.getvalue())

        return temp_path
    except Exception as e:
        print(f"❌ Error compressing image: {e}")
        return image_path

def analyze_image(image_path, api_key):
    """Analyze image using OpenAI GPT-4 Vision"""

    try:
        # Compress image if needed
        compressed_path = compress_image(image_path)

        # Encode image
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
                            "text": """Analyze this product image and provide detailed information in JSON format:

{
  "title": "SEO-optimized eBay title (80 chars max)",
  "description": "Detailed product description (500+ words)",
  "category": "eBay category",
  "condition": "New/Used/Refurbished",
  "brand": "Brand name",
  "model": "Model number",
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
  }
}

Focus on creating compelling, accurate descriptions that will sell well on eBay."""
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
            "max_tokens": 1500
        }

        print("📡 Sending request to OpenAI...")
        response = requests.post(
            "https://api.openai.com/v1/chat/completions",
            headers=headers,
            json=payload,
            timeout=60
        )

        if response.status_code == 200:
            result = response.json()
            content = result['choices'][0]['message']['content']

            # Try to extract JSON from the response
            try:
                # Find JSON in the response
                start = content.find('{')
                end = content.rfind('}') + 1
                json_str = content[start:end]
                return json.loads(json_str)
            except:
                return {"error": "Could not parse JSON response", "raw_response": content}
        else:
            return {"error": f"API Error: {response.status_code}", "details": response.text}

    except Exception as e:
        return {"error": f"Request failed: {str(e)}"}

    finally:
        # Clean up compressed file
        try:
            if 'compressed_path' in locals() and os.path.exists(compressed_path) and compressed_path != image_path:
                os.remove(compressed_path)
        except:
            pass

def main():
    """Main function"""
    print("🤖 Better Lister AI - Python Version (FIXED)")
    print("=" * 60)

    try:
        # Get API key with better validation
        while True:
            print("\n📋 Step 1: Enter your OpenAI API key")
            print("   (It should start with 'sk-' and be about 51 characters long)")
            api_key = input("API Key: ").strip()

            if not api_key:
                print("❌ API key cannot be empty!")
                continue

            if not api_key.startswith('sk-'):
                print("❌ Invalid API key format! Should start with 'sk-'")
                continue

            if len(api_key) < 20:
                print("❌ API key seems too short!")
                continue

            print("✅ API key looks valid!")
            break

        # Get image path with better validation
        while True:
            print("\n📋 Step 2: Enter the path to your product image")
            print("   Examples:")
            print("   - Windows: C:\\Users\\YourName\\Pictures\\product.jpg")
            print("   - Mac/Linux: /Users/YourName/Pictures/product.jpg")
            print("   - Or just drag and drop the file here!")

            image_path = input("\nImage path: ").strip()

            # Remove quotes if user dragged and dropped
            image_path = image_path.replace('"', '').replace("'", "")

            if not image_path:
                print("❌ Image path cannot be empty!")
                continue

            if not os.path.exists(image_path):
                print(f"❌ File not found: {image_path}")
                print("   Make sure the file exists and the path is correct.")
                continue

            # Check if it's an image file
            valid_extensions = ['.jpg', '.jpeg', '.png', '.bmp', '.gif', '.webp']
            if not any(image_path.lower().endswith(ext) for ext in valid_extensions):
                print(f"❌ File doesn't appear to be an image!")
                print(f"   Supported formats: {', '.join(valid_extensions)}")
                continue

            print(f"✅ Image found: {os.path.basename(image_path)}")
            break

        # Analyze the image
        print(f"\n🔍 Step 3: Analyzing image with AI...")
        print(f"📁 File: {os.path.basename(image_path)}")
        print("⏳ This may take 10-30 seconds...")
        print("   (The AI is examining your product image)")

        result = analyze_image(image_path, api_key)

        if "error" in result:
            print(f"\n❌ Error: {result['error']}")
            if "details" in result:
                print(f"Details: {result['details']}")
        else:
            # Display results
            print("\n" + "="*60)
            print("🎉 AI ANALYSIS COMPLETE!")
            print("="*60)

            print(f"\n📝 TITLE: {result.get('title', 'N/A')}")
            print(f"🏷️  CATEGORY: {result.get('category', 'N/A')}")
            print(f"🏭 BRAND: {result.get('brand', 'N/A')}")
            print(f"🔧 CONDITION: {result.get('condition', 'N/A')}")
            print(f"💰 SUGGESTED PRICE: ${result.get('suggestedPrice', 'N/A')}")

            if result.get('features'):
                print(f"⭐ FEATURES:")
                for feature in result['features'][:5]:  # Show first 5 features
                    print(f"   • {feature}")

            if result.get('keywords'):
                print(f"🔍 KEYWORDS: {', '.join(result['keywords'][:10])}")  # Show first 10 keywords

            print(f"\n📄 DESCRIPTION:")
            description = result.get('description', 'N/A')
            # Show first 300 chars of description
            if len(description) > 300:
                print(f"{description[:300]}...")
                print("   [Full description saved to file]")
            else:
                print(description)

            # Save to file
            output_file = f"{Path(image_path).stem}_analysis.json"
            with open(output_file, 'w') as f:
                json.dump(result, f, indent=2)

            print(f"\n💾 Full results saved to: {output_file}")
            print("🎯 You can now use this data for your eBay listing!")

    except KeyboardInterrupt:
        print("\n\n❌ Operation cancelled by user (Ctrl+C pressed)")
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")
        print("Please try again or check your inputs.")

    finally:
        print("\n" + "="*60)
        input("Press Enter to exit...")

if __name__ == "__main__":
    main()
