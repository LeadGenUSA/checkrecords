#!/usr/bin/env python3
"""
Simple Python version of Better Lister AI
Analyzes product images using OpenAI GPT-4 Vision API
"""

import os
import base64
import json
from pathlib import Path
import requests
from PIL import Image
import io

def encode_image(image_path):
    """Encode image to base64"""
    with open(image_path, "rb") as image_file:
        return base64.b64encode(image_file.read()).decode('utf-8')

def compress_image(image_path, max_size_mb=5):
    """Compress image if it's too large"""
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

def analyze_image(image_path, api_key):
    """Analyze image using OpenAI GPT-4 Vision"""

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

    try:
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
        if os.path.exists(compressed_path) and compressed_path != image_path:
            os.remove(compressed_path)

def main():
    """Main function"""
    print("🤖 Better Lister AI - Python Version")
    print("=" * 50)

    # Get API key
    api_key = input("Enter your OpenAI API key: ").strip()
    if not api_key:
        print("❌ API key is required!")
        return

    # Get image path
    image_path = input("Enter path to product image: ").strip()
    if not os.path.exists(image_path):
        print(f"❌ Image not found: {image_path}")
        return

    print(f"\n🔍 Analyzing image: {image_path}")
    print("⏳ This may take 10-30 seconds...")

    # Analyze image
    result = analyze_image(image_path, api_key)

    if "error" in result:
        print(f"❌ Error: {result['error']}")
        if "details" in result:
            print(f"Details: {result['details']}")
        return

    # Display results
    print("\n✅ Analysis Complete!")
    print("=" * 50)

    print(f"📝 Title: {result.get('title', 'N/A')}")
    print(f"🏷️  Category: {result.get('category', 'N/A')}")
    print(f"🏭 Brand: {result.get('brand', 'N/A')}")
    print(f"💰 Suggested Price: ${result.get('suggestedPrice', 'N/A')}")
    print(f"🔧 Condition: {result.get('condition', 'N/A')}")

    if result.get('features'):
        print(f"⭐ Features: {', '.join(result['features'])}")

    if result.get('keywords'):
        print(f"🔍 Keywords: {', '.join(result['keywords'])}")

    print(f"\n📄 Description:\n{result.get('description', 'N/A')}")

    # Save to file
    output_file = f"{Path(image_path).stem}_analysis.json"
    with open(output_file, 'w') as f:
        json.dump(result, f, indent=2)

    print(f"\n💾 Full results saved to: {output_file}")

if __name__ == "__main__":
    main()
