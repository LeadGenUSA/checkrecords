#!/bin/bash

echo "==============================================="
echo " Better Lister AI - Unified Processor"
echo "==============================================="
echo ""
echo "🚀 Two Processing Modes:"
echo "1️⃣  AUTOMATIC: AI groups similar photos"
echo "2️⃣  MANUAL: You select groups + assign SKUs"
echo ""
echo "📤 Upload to ImgBB → 🤖 OpenAI → 📊 eBay CSV"
echo ""

python3 smart-batch-processor-imgbb.py

echo ""
echo "==============================================="
echo "Processing complete!"
echo "==============================================="
echo "Press Enter to continue..."
read
