@echo off
title Better Lister AI - Unified Processor
color 0A

echo.
echo ===============================================
echo  Better Lister AI - Unified Processor
echo ===============================================
echo.
echo Starting unified workflow...
echo ImgBB Upload → OpenAI Analysis → eBay CSV
echo.

python smart-batch-processor-imgbb.py

echo.
echo ===============================================
echo Processing complete!
echo ===============================================
pause
