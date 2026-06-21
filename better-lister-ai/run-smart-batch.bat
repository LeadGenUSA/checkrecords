@echo off
echo.
echo ========================================
echo  Better Lister AI - SMART PROCESSOR
echo ========================================
echo.
echo This SMART version will:
echo • Group multiple photos of same products
echo • Create ONE listing per product
echo • Handle 1000+ images efficiently
echo • Extract SKUs from visible labels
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
echo Starting SMART Batch Processor...
echo.

python smart-batch-processor.py

pause
