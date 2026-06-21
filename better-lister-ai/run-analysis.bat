@echo off
echo.
echo ========================================
echo  Better Lister AI - Easy Launcher
echo ========================================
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
echo Starting Better Lister AI...
echo.

python python-version-fixed.py

pause
