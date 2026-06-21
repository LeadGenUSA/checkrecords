# 📋 Quick Guide - CSV Files & API Keys

## 📁 **Where Are My CSV Files?**

Your CSV files are saved in the **same folder** as the tool:

### **Example Output:**
```
🎉 SUCCESS! Manual SKU Assignment Complete!
📊 Created 25 eBay listings
📄 CSV file: manual_sku_listings_1736118234.csv
📂 Full path: C:\Users\YourName\better-lister-ai\manual_sku_listings_1736118234.csv
🏷️ SKU range: 1001-1025
```

### **File Names:**
- **Automatic Mode**: `auto_grouped_listings_[timestamp].csv`
- **Manual Mode**: `manual_sku_listings_[timestamp].csv`

### **Location:**
```
better-lister-ai/
├── smart-batch-processor-imgbb.py
├── manual_sku_listings_1736118234.csv  ← YOUR FILES HERE
├── auto_grouped_listings_1736118456.csv ← YOUR FILES HERE
└── .env
```

## 🔑 **API Key Memory - How It Works**

### **First Time Using Tool:**
```
📋 Step 1: Enter your OpenAI API key
OpenAI API Key: sk-proj-abc123...
✅ OpenAI API key received!

📋 Step 2: Enter your ImgBB API key
ImgBB API Key: 1234567890abcdef...
✅ ImgBB API key received!

✅ API keys saved to .env file for future use
```

### **Next Time Using Tool:**
```
✅ Found saved OpenAI API key: sk-proj-abc123...
Use saved OpenAI API key? (y/n): y

✅ Found saved ImgBB API key: 1234567890...
Use saved ImgBB API key? (y/n): y
```

**Just press `y` and you're ready to go!**

### **Your Keys Are Stored In:**
```
better-lister-ai/.env
```

**Contents look like:**
```
# API Keys for Better Lister AI
OPENAI_API_KEY=sk-proj-abc123...
IMGBB_API_KEY=1234567890abcdef...

# Generated on 2025-07-06 15:30:45
```

## 🎯 **Quick Tips**

### **Find Your Latest CSV:**
- Files are timestamped (newest = highest number)
- Tool shows **full path** when complete
- Look in same folder as the Python script

### **API Key Management:**
- Keys saved automatically after first use
- Press `y` to use saved keys
- Press `n` to enter new keys
- Keys stored securely in `.env` file

### **Import to eBay:**
1. Go to eBay File Exchange
2. Upload your CSV file
3. Images already hosted - no separate upload needed!

---

**That's it! Your CSV files are in the tool folder and your API keys are remembered automatically.** 🎉
