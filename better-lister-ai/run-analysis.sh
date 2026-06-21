#!/bin/bash

echo "========================================"
echo " Better Lister AI - Easy Launcher"
echo "========================================"
echo

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    if ! command -v python &> /dev/null; then
        echo "ERROR: Python is not installed"
        echo "Please install Python from https://python.org"
        read -p "Press Enter to exit..."
        exit 1
    else
        PYTHON_CMD="python"
    fi
else
    PYTHON_CMD="python3"
fi

echo "Installing required packages..."
$PYTHON_CMD -m pip install requests Pillow

echo
echo "Starting Better Lister AI..."
echo

$PYTHON_CMD python-version-fixed.py

read -p "Press Enter to exit..."
