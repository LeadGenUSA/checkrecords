@echo off
title Better Lister AI - Unified Processor
color 0A

echo.
echo ===============================================
echo  Better Lister AI - UNIFIED PROCESSOR
echo ===============================================
echo.
echo 🚀 Two Processing Modes:
echo 1️⃣  AUTOMATIC: AI groups similar photos
echo 2️⃣  MANUAL: You select groups + assign SKUs
echo.
echo 📤 Upload to ImgBB → 🤖 OpenAI → 📊 eBay CSV
echo.

python smart-batch-processor-imgbb.py

echo.
echo ===============================================
echo Processing complete!
echo CSV files saved in this folder!
echo ===============================================
pause
