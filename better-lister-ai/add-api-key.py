#!/usr/bin/env python3
"""
Helper script to add your OpenAI API key to the Next.js app
"""

import os

def add_api_key():
    print("🔑 OpenAI API Key Setup for Better Lister AI")
    print("=" * 50)

    api_key = input("Paste your OpenAI API key here: ").strip()

    if not api_key:
        print("❌ No API key provided!")
        return

    if not api_key.startswith('sk-'):
        print("❌ Invalid API key format! Should start with 'sk-'")
        return

    # Read current .env.local
    env_path = '.env.local'
    if not os.path.exists(env_path):
        print(f"❌ {env_path} not found!")
        return

    with open(env_path, 'r') as f:
        content = f.read()

    # Replace the placeholder
    new_content = content.replace(
        'OPENAI_API_KEY=sk-proj-your_openai_api_key_here',
        f'OPENAI_API_KEY={api_key}'
    )

    # Write back
    with open(env_path, 'w') as f:
        f.write(new_content)

    print("✅ API key added successfully!")
    print("🚀 Now restart your Next.js server:")
    print("   1. Press Ctrl+C to stop the current server")
    print("   2. Run: bun run dev")
    print("   3. Go to http://localhost:3001/dashboard")
    print("   4. Upload an image and test the AI analysis!")

if __name__ == "__main__":
    add_api_key()
