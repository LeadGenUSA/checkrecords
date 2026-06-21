@echo off
echo.
echo ========================================
echo  Better Lister AI - BATCH PROCESSOR
echo ========================================
echo.
echo This will process ALL images in a folder and:
echo • Detect multiple products per image
echo • Extract SKUs from stickers/labels
echo • Generate eBay-ready CSV file
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python from https://python.org
    pause
    exit /b 1
)

echo Installing required packages...
pip install requests Pillow >nul 2>&1

echo.
echo Starting Batch Processor...
echo.

python batch-processor.py

pause
