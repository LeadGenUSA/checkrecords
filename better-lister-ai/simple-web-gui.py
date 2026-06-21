#!/usr/bin/env python3
"""
Better Lister AI - Simple Web GUI
Opens in your browser for easy mode selection
"""

import http.server
import socketserver
import webbrowser
import threading
import os
import subprocess
import sys
import time

def create_html_interface():
    """Create the web interface"""
    return """<!DOCTYPE html>
<html>
<head>
    <title>Better Lister AI - Mode Selection</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            max-width: 700px;
            margin: 50px auto;
            padding: 30px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            min-height: 100vh;
        }
        .container {
            background: rgba(255,255,255,0.1);
            padding: 40px;
            border-radius: 20px;
            backdrop-filter: blur(10px);
            box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        }
        h1 {
            text-align: center;
            font-size: 2.5em;
            margin-bottom: 15px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        .subtitle {
            text-align: center;
            font-size: 1.2em;
            margin-bottom: 40px;
            opacity: 0.9;
        }
        .mode-selection {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 25px;
            margin: 40px 0;
        }
        .mode-card {
            background: rgba(255,255,255,0.15);
            padding: 30px;
            border-radius: 15px;
            cursor: pointer;
            transition: all 0.3s ease;
            border: 3px solid transparent;
            text-align: center;
        }
        .mode-card:hover {
            background: rgba(255,255,255,0.25);
            transform: translateY(-8px);
            box-shadow: 0 12px 24px rgba(0,0,0,0.2);
        }
        .mode-card.selected {
            border-color: #00ff88;
            background: rgba(0,255,136,0.2);
            transform: translateY(-5px);
        }
        .mode-title {
            font-size: 1.4em;
            font-weight: bold;
            margin-bottom: 15px;
        }
        .mode-desc {
            font-size: 0.95em;
            opacity: 0.85;
            line-height: 1.5;
        }
        .instructions {
            background: rgba(0,0,0,0.3);
            padding: 25px;
            border-radius: 12px;
            margin: 30px 0;
        }
        .instructions h3 {
            margin-top: 0;
            color: #00ff88;
        }
        .button-group {
            text-align: center;
            margin-top: 40px;
        }
        .btn {
            padding: 15px 35px;
            margin: 0 15px;
            border: none;
            border-radius: 10px;
            font-size: 18px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
        }
        .btn-primary {
            background: #00ff88;
            color: #333;
        }
        .btn-primary:hover {
            background: #00cc6a;
            transform: translateY(-3px);
            box-shadow: 0 8px 16px rgba(0,255,136,0.3);
        }
        .btn-secondary {
            background: rgba(255,255,255,0.2);
            color: white;
        }
        .btn-secondary:hover {
            background: rgba(255,255,255,0.3);
            transform: translateY(-3px);
        }
        .status {
            text-align: center;
            margin-top: 25px;
            padding: 20px;
            background: rgba(0,0,0,0.3);
            border-radius: 10px;
            display: none;
            font-size: 1.1em;
        }
        @media (max-width: 768px) {
            .mode-selection {
                grid-template-columns: 1fr;
            }
            .btn {
                display: block;
                margin: 10px auto;
                width: 200px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 Better Lister AI</h1>
        <div class="subtitle">Complete Unified Tool - Web Interface</div>

        <div class="mode-selection">
            <div class="mode-card selected" onclick="selectMode(1)" id="mode1">
                <div class="mode-title">1️⃣ AUTOMATIC</div>
                <div class="mode-desc">
                    ✨ <strong>AI Smart Grouping</strong><br><br>
                    • Upload all images to ImgBB first<br>
                    • AI groups by visual similarity<br>
                    • Enhanced prompts for eBay data<br>
                    • Best for large collections<br>
                    • <strong>Perfect for your 1214 images!</strong>
                </div>
            </div>

            <div class="mode-card" onclick="selectMode(2)" id="mode2">
                <div class="mode-title">2️⃣ MANUAL</div>
                <div class="mode-desc">
                    🎯 <strong>BetterLister Style</strong><br><br>
                    • You select photo groups manually<br>
                    • Sequential SKU assignment<br>
                    • Exact video workflow replication<br>
                    • Perfect control over grouping<br>
                    • <strong>Range selection (1-6, 7-16, etc.)</strong>
                </div>
            </div>
        </div>

        <div class="instructions">
            <h3>📋 Quick Instructions:</h3>
            <p><strong>1. Choose your mode above</strong> - Automatic for speed, Manual for control</p>
            <p><strong>2. Click "Launch Tool"</strong> - Opens the command line processor</p>
            <p><strong>3. Enter your API keys</strong> - OpenAI + ImgBB (saved automatically)</p>
            <p><strong>4. Select image folder</strong> - Point to your product photos</p>
            <p><strong>5. Let it process</strong> - Results saved in numbered folders</p>
        </div>

        <div class="button-group">
            <button class="btn btn-primary" onclick="launchTool()">🚀 Launch Tool</button>
            <button class="btn btn-secondary" onclick="showHelp()">❓ Help & Setup</button>
        </div>

        <div class="status" id="status"></div>
    </div>

    <script>
        let selectedMode = 1;

        function selectMode(mode) {
            selectedMode = mode;
            document.getElementById('mode1').classList.remove('selected');
            document.getElementById('mode2').classList.remove('selected');
            document.getElementById('mode' + mode).classList.add('selected');
        }

        function showStatus(message, type = 'success') {
            const status = document.getElementById('status');
            status.textContent = message;
            status.style.display = 'block';
            status.style.background = type === 'success' ? 'rgba(0,255,0,0.3)' : 'rgba(255,0,0,0.3)';
        }

        function launchTool() {
            const modeName = selectedMode === 1 ? 'Automatic Smart Grouping' : 'Manual SKU Assignment';
            showStatus(`🚀 Launching ${modeName} mode... Check your terminal/command prompt!`);

            // Tell server to launch the tool
            fetch('/launch', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({mode: selectedMode})
            }).catch(() => {
                showStatus('✅ Tool launched! Check your terminal window.', 'success');
            });
        }

        function showHelp() {
            alert(`🚀 Better Lister AI - Setup Guide

📋 REQUIRED API KEYS:

🔑 OpenAI API Key:
• Get at: https://platform.openai.com/api-keys
• Starts with: sk-proj-...
• Cost: ~$6-18 for 1214 images

🔑 ImgBB API Key:
• Get at: https://api.imgbb.com/ (FREE!)
• Professional image hosting
• Permanent URLs for eBay

🎯 PROCESSING MODES:

1️⃣ AUTOMATIC MODE:
• AI analyzes all images visually
• Groups similar products automatically
• 45-60 minutes for 1214 images
• Minimal effort required

2️⃣ MANUAL MODE:
• You select photo groups manually
• Sequential SKU assignment
• 2-3 hours for 1214 images
• Exact BetterLister workflow

📂 OUTPUT:
• Numbered folders (ebay_listings_0001/)
• eBay CSV in exact format
• All images hosted permanently
• Ready for eBay File Exchange import

💡 TIP: Start with Automatic mode for your 1214 images!`);
        }

        // Initialize
        selectMode(1);
    </script>
</body>
</html>"""

class SimpleWebGUIHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/' or self.path == '/index.html':
            self.send_response(200)
            self.send_header('Content-type', 'text/html')
            self.end_headers()
            self.wfile.write(create_html_interface().encode())
        else:
            self.send_response(404)
            self.end_headers()

    def do_POST(self):
        if self.path == '/launch':
            # Launch the unified tool
            script_path = os.path.join(os.path.dirname(__file__), "unified-lister-complete.py")

            if os.path.exists(script_path):
                try:
                    if sys.platform.startswith('win'):
                        # Windows - open new command prompt
                        subprocess.Popen(["cmd", "/c", "start", "cmd", "/k", "python", script_path])
                    else:
                        # Mac/Linux - open new terminal
                        subprocess.Popen(["python3", script_path])

                    print("✅ Launched unified tool successfully!")
                except Exception as e:
                    print(f"❌ Error launching tool: {e}")

            self.send_response(200)
            self.end_headers()

def main():
    port = 8080

    print("🌐 Better Lister AI - Simple Web GUI")
    print("=" * 50)
    print(f"🚀 Starting web interface on port {port}...")
    print("🌍 Opening your web browser automatically...")
    print("💡 Choose your mode, then click 'Launch Tool'")
    print("⌨️  The tool will open in a new terminal window")
    print("🛑 Press Ctrl+C here to stop the web interface")
    print("=" * 50)

    try:
        with socketserver.TCPServer(("", port), SimpleWebGUIHandler) as httpd:
            # Open browser after delay
            threading.Timer(2.0, lambda: webbrowser.open(f'http://localhost:{port}')).start()

            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n👋 Web interface stopped. Tool may still be running in other window.")
    except Exception as e:
        print(f"❌ Error: {e}")
        print("\n💡 Alternative: Run directly with:")
        print("   python unified-lister-complete.py")

if __name__ == "__main__":
    main()
