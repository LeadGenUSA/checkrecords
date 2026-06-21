#!/usr/bin/env python3
"""
Better Lister AI - Web GUI
Simple web interface that opens in your browser
"""

import http.server
import socketserver
import webbrowser
import threading
import os
import subprocess
import sys

def create_html_page():
    """Create the HTML interface"""
    return """<!DOCTYPE html>
<html>
<head>
    <title>Better Lister AI - Mode Selection</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; background: #f0f2f5; }
        .container { background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        h1 { text-align: center; color: #1877f2; margin-bottom: 30px; }
        .mode-selection { margin: 30px 0; }
        .mode-card { background: #f8f9fa; padding: 20px; margin: 15px 0; border-radius: 8px; cursor: pointer; border: 2px solid transparent; }
        .mode-card:hover { background: #e3f2fd; border-color: #1877f2; }
        .mode-card.selected { background: #e3f2fd; border-color: #1877f2; }
        .mode-title { font-size: 18px; font-weight: bold; margin-bottom: 10px; }
        .mode-desc { color: #666; font-size: 14px; }
        .input-group { margin: 20px 0; }
        .input-group label { display: block; margin-bottom: 5px; font-weight: bold; }
        .input-group input { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; font-size: 16px; }
        .button-group { text-align: center; margin-top: 30px; }
        .btn { padding: 12px 30px; margin: 0 10px; border: none; border-radius: 5px; font-size: 16px; cursor: pointer; }
        .btn-primary { background: #1877f2; color: white; }
        .btn-primary:hover { background: #166fe5; }
        .btn-secondary { background: #42b883; color: white; }
        .btn-secondary:hover { background: #369870; }
        .status { text-align: center; margin-top: 20px; padding: 15px; border-radius: 5px; display: none; }
        .sku-input { display: none; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 Better Lister AI</h1>

        <div class="mode-selection">
            <div class="mode-card" onclick="selectMode(1)" id="mode1">
                <div class="mode-title">1️⃣ AUTOMATIC SMART GROUPING</div>
                <div class="mode-desc">AI groups similar photos automatically • Best for large collections • Fastest processing</div>
            </div>

            <div class="mode-card" onclick="selectMode(2)" id="mode2">
                <div class="mode-title">2️⃣ MANUAL SKU ASSIGNMENT</div>
                <div class="mode-desc">You select photo groups manually • Assign sequential SKUs • Replicates BetterLister video</div>
            </div>
        </div>

        <div class="input-group">
            <label>📁 Image Folder Path:</label>
            <input type="text" id="folderPath" placeholder="Enter path to your image folder">
        </div>

        <div class="input-group sku-input" id="skuInput">
            <label>🏷️ Starting SKU:</label>
            <input type="number" id="startingSku" value="1001">
        </div>

        <div class="button-group">
            <button class="btn btn-primary" onclick="startProcessing()">🚀 Start Processing</button>
            <button class="btn btn-secondary" onclick="openCmdVersion()">💻 Command Line Version</button>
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

            const skuInput = document.getElementById('skuInput');
            skuInput.style.display = mode === 2 ? 'block' : 'none';
        }

        function showStatus(message, color = '#d4edda') {
            const status = document.getElementById('status');
            status.textContent = message;
            status.style.display = 'block';
            status.style.background = color;
        }

        function startProcessing() {
            const folderPath = document.getElementById('folderPath').value.trim();

            if (!folderPath) {
                showStatus('❌ Please enter a folder path', '#f8d7da');
                return;
            }

            showStatus('🚀 Starting processor... Check your terminal!');

            fetch('/start', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    mode: selectedMode,
                    folder: folderPath,
                    sku: document.getElementById('startingSku').value
                })
            });
        }

        function openCmdVersion() {
            showStatus('💻 Starting command line version...');
            fetch('/cmd');
        }

        selectMode(1);
    </script>
</body>
</html>"""

class WebGUIHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/' or self.path == '/index.html':
            self.send_response(200)
            self.send_header('Content-type', 'text/html')
            self.end_headers()
            self.wfile.write(create_html_page().encode())
        elif self.path == '/cmd':
            # Launch command line version
            script_path = os.path.join(os.path.dirname(__file__), "smart-batch-processor-imgbb.py")
            if os.path.exists(script_path):
                if sys.platform.startswith('win'):
                    subprocess.Popen(["python", script_path], creationflags=subprocess.CREATE_NEW_CONSOLE)
                else:
                    subprocess.Popen(["python3", script_path])
            self.send_response(200)
            self.end_headers()
        else:
            self.send_response(404)
            self.end_headers()

    def do_POST(self):
        if self.path == '/start':
            # Start processing
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)

            # Launch the processor
            script_path = os.path.join(os.path.dirname(__file__), "smart-batch-processor-imgbb.py")
            if os.path.exists(script_path):
                if sys.platform.startswith('win'):
                    subprocess.Popen(["python", script_path], creationflags=subprocess.CREATE_NEW_CONSOLE)
                else:
                    subprocess.Popen(["python3", script_path])

            self.send_response(200)
            self.end_headers()

def main():
    port = 8080

    print("🌐 Better Lister AI - Web GUI")
    print("=" * 40)
    print(f"Starting web server on port {port}...")
    print("Opening your web browser...")
    print("Press Ctrl+C to stop")
    print("=" * 40)

    # Start server
    with socketserver.TCPServer(("", port), WebGUIHandler) as httpd:
        # Open browser
        threading.Timer(1.0, lambda: webbrowser.open(f'http://localhost:{port}')).start()

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\\n👋 Stopping web server...")

if __name__ == "__main__":
    main()
