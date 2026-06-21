# 📦 eBay Lister Pro - Streamlit Application

A powerful Python-only tool that replicates efficient manual SKU assignment workflow with customizable AI rules and self-improving feedback system.

## 🚀 Quick Start

### Windows:
```bash
double-click: launch.bat
```

### Mac/Linux:
```bash
./launch.sh
```

The application will automatically:
1. Install required dependencies
2. Launch the Streamlit server
3. Open in your default browser

---

## ✨ Three Core Initiatives

### 1️⃣ **Manual SKU Assignment Workflow**
- **Drag & Drop Upload**: Multiple photo upload with preview
- **Visual Grid Display**: See all unassigned photos at once
- **Checkbox Selection**: Select multiple photos per product
- **Quick Assignment**: Enter SKU and assign to selected photos
- **Progress Tracking**: Real-time stats on assignment progress

### 2️⃣ **Customizable AI "Listing Persona"**
- **Title Formula Builder**: Define your exact title structure
  - Example: `[Brand] [Product_Type] Size [Size] [Color]`
- **Pricing Rules Engine**: Set conditional pricing
  - Example: "If Category is 'T-Shirt', set price to $19.99"
- **Persistent Settings**: All rules saved for future sessions

### 3️⃣ **AI Feedback & Learning Loop**
- **Editable Results Table**: Review and correct AI output
- **Automatic Learning**: Every correction trains the AI
- **Feedback Database**: Stores all your corrections
- **Improved Accuracy**: AI gets smarter with each use

---

## 📋 Workflow Overview

### Step 1: Upload Photos
1. Launch the app
2. Drag and drop all product photos
3. Click "Start SKU Assignment"

### Step 2: Assign SKUs
1. Select photos that belong together
2. Enter the SKU
3. Click "Assign SKU"
4. Repeat until all photos are assigned

### Step 3: AI Processing
1. Click "Process with AI"
2. AI analyzes each product group
3. Generates titles, descriptions, prices based on your rules

### Step 4: Review & Edit
1. Review results in editable table
2. Click any cell to make corrections
3. Changes are automatically saved for AI learning
4. Export to CSV or save to database

---

## ⚙️ Configuration

### Gemini AI Setup
1. Go to "AI Settings" page
2. Get free API key from: https://makersuite.google.com/app/apikey
3. Enter your API key and save

### Title Formula
Use these placeholders in your formula:
- `[Brand]` - Product brand
- `[Product_Type]` - Type of product
- `[Size]` - Product size
- `[Color]` - Primary color
- `[Material]` - Material type
- `[Condition]` - New/Used/Pre-owned

Example: `[Brand] [Product_Type] Size [Size] [Color] - [Condition]`

### Pricing Rules
Create conditional pricing based on:
- Category (T-Shirt, Jeans, Jacket, etc.)
- Brand (Nike, Adidas, etc.)
- Condition (New, Used)
- Material (Cotton, Polyester, etc.)

---

## 📁 Project Structure

```
streamlit-ebay-lister/
├── app.py              # Main Streamlit application
├── requirements.txt    # Python dependencies
├── launch.bat         # Windows launcher
├── launch.sh          # Mac/Linux launcher
├── README.md          # This file
└── data/              # Created on first run
    ├── config.json    # Your settings and rules
    ├── feedback.db    # Learning database
    └── listings/      # Saved listings
```

---

## 💾 Data Storage

### SQLite Database
- **feedback table**: Stores all your corrections for AI learning
- **listings table**: Saves completed listings for future reference

### Configuration File
- **config.json**: Stores your title formula, pricing rules, and API key

---

## 🎯 Key Features

### Smart Photo Management
- ✅ Bulk upload with drag & drop
- ✅ Thumbnail generation for fast display
- ✅ Hash-based photo identification
- ✅ Memory-efficient processing

### Flexible SKU Assignment
- ✅ Visual checkbox selection
- ✅ Select All / Clear Selection buttons
- ✅ Real-time progress tracking
- ✅ Unlimited photos per SKU

### AI Integration
- ✅ Google Gemini AI for image analysis
- ✅ Customizable prompts with your rules
- ✅ Multi-image processing per product
- ✅ JSON-structured output

### Learning System
- ✅ Automatic feedback capture
- ✅ Historical correction tracking
- ✅ Context-aware learning
- ✅ Improved accuracy over time

### Export Options
- ✅ CSV download for eBay import
- ✅ Database storage for records
- ✅ Timestamped exports
- ✅ Full data preservation

---

## 🔧 Troubleshooting

### App Won't Start
- Ensure Python 3.8+ is installed
- Run `pip install -r requirements.txt` manually
- Check for port conflicts (default: 8501)

### Photos Not Displaying
- Supported formats: JPG, JPEG, PNG, WebP
- Check file size (very large files may be slow)
- Ensure photos are not corrupted

### AI Not Working
- Verify Gemini API key is entered correctly
- Check internet connection
- Ensure API key has not exceeded quota

### Database Errors
- Delete `data/feedback.db` to reset
- Ensure write permissions in project folder

---

## 📊 Cost Estimation

### Gemini AI Pricing
- **Free Tier**: 60 requests per minute
- **Sufficient for**: ~1000 products per month
- **Cost**: $0 for most users

### Benefits Over GPT-4 Vision
- ✅ Free tier available
- ✅ Fast processing
- ✅ High-quality results
- ✅ No base64 encoding needed

---

## 🚀 Advanced Tips

### Batch Processing
1. Upload all photos at once (hundreds supported)
2. Use "Select All" for single-product batches
3. Process similar items together for better AI learning

### Title Optimization
1. Study successful eBay listings in your niche
2. Create formula that matches top sellers
3. Include key search terms in placeholders

### Pricing Strategy
1. Research market prices first
2. Create rules for each product category
3. Add premium for condition and brand

### AI Training
1. Always correct mistakes in the review stage
2. Be consistent with your corrections
3. The AI will adapt to your style over time

---

## 🎉 Ready to Start!

1. **Launch**: Run `launch.bat` (Windows) or `./launch.sh` (Mac/Linux)
2. **Configure**: Add your Gemini API key in settings
3. **Upload**: Drag your product photos
4. **Process**: Assign SKUs and let AI work
5. **Export**: Download CSV for eBay

**Transform your inventory into professional eBay listings in minutes!** 🚀
