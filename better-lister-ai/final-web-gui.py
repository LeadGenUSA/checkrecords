#!/usr/bin/env python3
"""
Better Lister AI - Final Web GUI
Complete web interface that properly connects to unified-lister-complete.py
"""

import http.server
import socketserver
import webbrowser
import threading
import os
import subprocess
import sys
import json
import time
from urllib.parse import parse_qs

def create_main_page():
    """Create the main interface page"""
    return """<!DOCTYPE html>
<html>
<head>
    <title>Better Lister AI - Complete Tool</title>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            color: white;
            padding: 20px;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 40px;
            backdrop-filter: blur(10px);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }
        .header {
            text-align: center;
            margin-bottom: 40px;
        }
        .header h1 {
            font-size: 2.5em;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        .header p {
            font-size: 1.2em;
            opacity: 0.9;
        }
        .mode-selection {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 30px;
        }
        .mode-card {
            background: rgba(255, 255, 255, 0.15);
            border-radius: 15px;
            padding: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            border: 2px solid transparent;
            text-align: center;
        }
        .mode-card:hover {
            background: rgba(255, 255, 255, 0.25);
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }
        .mode-card.selected {
            border-color: #4CAF50;
            background: rgba(76, 175, 80, 0.3);
        }
        .mode-icon {
            font-size: 3em;
            margin-bottom: 15px;
        }
        .mode-title {
            font-size: 1.4em;
            font-weight: bold;
            margin-bottom: 10px;
        }
        .mode-desc {
            font-size: 0.95em;
            opacity: 0.9;
            line-height: 1.4;
        }
        .input-section {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 15px;
            padding: 25px;
            margin-bottom: 25px;
        }
        .input-group {
            margin-bottom: 20px;
        }
        .input-group label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            font-size: 1.1em;
        }
        .input-group input {
            width: 100%;
            padding: 12px 15px;
            border: none;
            border-radius: 10px;
            font-size: 1em;
            background: rgba(255, 255, 255, 0.9);
            color: #333;
        }
        .input-group input:focus {
            outline: none;
            box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.3);
        }
        .button-section {
            text-align: center;
            margin-top: 30px;
        }
        .btn {
            padding: 15px 30px;
            margin: 0 10px;
            border: none;
            border-radius: 25px;
            font-size: 1.1em;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
        }
        .btn-primary {
            background: linear-gradient(45deg, #4CAF50, #45a049);
            color: white;
        }
        .btn-primary:hover {
            background: linear-gradient(45deg, #45a049, #4CAF50);
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        .btn-secondary {
            background: linear-gradient(45deg, #2196F3, #1976D2);
            color: white;
        }
        .btn-secondary:hover {
            background: linear-gradient(45deg, #1976D2, #2196F3);
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        .status {
            text-align: center;
            padding: 15px;
            border-radius: 10px;
            margin-top: 20px;
            display: none;
            animation: fadeIn 0.5s ease;
        }
        .status.success {
            background: rgba(76, 175, 80, 0.3);
            border: 1px solid #4CAF50;
        }
        .status.error {
            background: rgba(244, 67, 54, 0.3);
            border: 1px solid #f44336;
        }
        .status.info {
            background: rgba(33, 150, 243, 0.3);
            border: 1px solid #2196F3;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .feature-list {
            list-style: none;
            margin-top: 15px;
        }
        .feature-list li {
            margin-bottom: 8px;
            padding-left: 20px;
            position: relative;
        }
        .feature-list li:before {
            content: "✓";
            position: absolute;
            left: 0;
            color: #4CAF50;
            font-weight: bold;
        }
        @media (max-width: 768px) {
            .mode-selection {
                grid-template-columns: 1fr;
            }
            .container {
                padding: 20px;
            }
            .header h1 {
                font-size: 2em;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🚀 Better Lister AI</h1>
            <p>AI-Powered eBay Listing Generator</p>
        </div>

        <div class="mode-selection">
            <div class="mode-card" onclick="selectMode(1)" id="mode1">
                <div class="mode-icon">🤖</div>
                <div class="mode-title">Automatic AI Grouping</div>
                <div class="mode-desc">
                    AI analyzes images and groups similar products automatically
                    <ul class="feature-list">
                        <li>Upload all images to ImgBB</li>
                        <li>AI visual similarity detection</li>
                        <li>Smart product grouping</li>
                        <li>Fastest processing</li>
                    </ul>
                </div>
            </div>

            <div class="mode-card" onclick="selectMode(2)" id="mode2">
                <div class="mode-icon">👨‍💼</div>
                <div class="mode-title">Manual SKU Assignment</div>
                <div class="mode-desc">
                    You select photo groups manually like BetterLister workflow
                    <ul class="feature-list">
                        <li>Visual photo grid display</li>
                        <li>Manual range selection</li>
                        <li>Sequential SKU assignment</li>
                        <li>Full control over grouping</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="input-section">
            <div class="input-group">
                <label>📁 Image Folder Path:</label>
                <input type="text" id="folderPath" placeholder="C:\\path\\to\\your\\images or /path/to/your/images">
            </div>

            <div class="input-group" id="skuGroup" style="display: none;">
                <label>🏷️ Starting SKU Number:</label>
                <input type="number" id="startingSku" value="1001" min="1">
            </div>
        </div>

        <div class="button-section">
            <button class="btn btn-primary" onclick="startProcessing()">
                🚀 Launch Better Lister AI
            </button>
            <button class="btn btn-secondary" onclick="openCommandLine()">
                💻 Command Line Version
            </button>
        </div>

        <div class="status" id="status"></div>
    </div>

    <script>
        let selectedMode = 1;

        function selectMode(mode) {
            selectedMode = mode;

            // Update visual selection
            document.getElementById('mode1').classList.remove('selected');
            document.getElementById('mode2').classList.remove('selected');
            document.getElementById('mode' + mode).classList.add('selected');

            // Show/hide SKU input for manual mode
            const skuGroup = document.getElementById('skuGroup');
            skuGroup.style.display = mode === 2 ? 'block' : 'none';
        }

        function showStatus(message, type = 'info') {
            const status = document.getElementById('status');
            status.className = 'status ' + type;
            status.textContent = message;
            status.style.display = 'block';

            // Auto-hide after 5 seconds for info messages
            if (type === 'info') {
                setTimeout(() => {
                    status.style.display = 'none';
                }, 5000);
            }
        }

        function startProcessing() {
            const folderPath = document.getElementById('folderPath').value.trim();

            if (!folderPath) {
                showStatus('❌ Please enter the path to your image folder', 'error');
                return;
            }

            // Show processing message
            showStatus('🚀 Starting Better Lister AI... Check your terminal for progress!', 'success');

            // Send request to start processing
            const requestData = {
                mode: selectedMode,
                folder: folderPath,
                sku: selectedMode === 2 ? document.getElementById('startingSku').value : null
            };

            fetch('/start-processing', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestData)
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showStatus('✅ Processing started successfully! Monitor the terminal window.', 'success');
                } else {
                    showStatus('❌ Error: ' + data.message, 'error');
                }
            })
            .catch(error => {
                showStatus('❌ Failed to start processing. Check console for details.', 'error');
                console.error('Error:', error);
            });
        }

        function openCommandLine() {
            showStatus('💻 Opening command line version...', 'info');

            fetch('/start-cli', {
                method: 'POST'
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showStatus('✅ Command line version started in new window', 'success');
                } else {
                    showStatus('❌ Failed to start command line version', 'error');
                }
            });
        }

        // Initialize with auto mode selected
        selectMode(1);
    </script>
</body>
</html>"""

class BetterListerHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/' or self.path == '/index.html':
            self.send_response(200)
            self.send_header('Content-type', 'text/html')
            self.end_headers()
            self.wfile.write(create_main_page().encode())
        else:
            self.send_response(404)
            self.end_headers()

    def do_POST(self):
        if self.path == '/start-processing':
            try:
                content_length = int(self.headers['Content-Length'])
                post_data = self.rfile.read(content_length)
                data = json.loads(post_data.decode('utf-8'))

                # Path to unified tool
                script_path = os.path.join(os.path.dirname(__file__), "unified-lister-complete.py")

                if not os.path.exists(script_path):
                    self.send_json_response({'success': False, 'message': 'unified-lister-complete.py not found'})
                    return

                # Prepare command arguments
                cmd_args = [sys.executable, script_path]

                # Set environment variables for the script
                env = os.environ.copy()
                env['BETTER_LISTER_MODE'] = str(data['mode'])
                env['BETTER_LISTER_FOLDER'] = data['folder']
                if data.get('sku'):
                    env['BETTER_LISTER_SKU'] = str(data['sku'])

                # Start the unified tool
                if sys.platform.startswith('win'):
                    subprocess.Popen(cmd_args, env=env, creationflags=subprocess.CREATE_NEW_CONSOLE)
                else:
                    subprocess.Popen(cmd_args, env=env)

                self.send_json_response({'success': True, 'message': 'Processing started'})

            except Exception as e:
                self.send_json_response({'success': False, 'message': str(e)})

        elif self.path == '/start-cli':
            try:
                script_path = os.path.join(os.path.dirname(__file__), "unified-lister-complete.py")

                if os.path.exists(script_path):
                    if sys.platform.startswith('win'):
                        subprocess.Popen([sys.executable, script_path], creationflags=subprocess.CREATE_NEW_CONSOLE)
                    else:
                        subprocess.Popen([sys.executable, script_path])

                    self.send_json_response({'success': True})
                else:
                    self.send_json_response({'success': False, 'message': 'Script not found'})

            except Exception as e:
                self.send_json_response({'success': False, 'message': str(e)})

        else:
            self.send_response(404)
            self.end_headers()

    def send_json_response(self, data):
        self.send_response(200)
        self.send_header('Content-type', 'application/json')
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

def main():
    port = 8080

    print("🌐 Better Lister AI - Final Web GUI")
    print("=" * 50)
    print(f"🔗 Starting web server on http://localhost:{port}")
    print("🚀 Opening your web browser...")
    print("💡 Select mode and folder, then click 'Launch Better Lister AI'")
    print("🛑 Press Ctrl+C to stop the web server")
    print("=" * 50)

    # Start server
    with socketserver.TCPServer(("", port), BetterListerHandler) as httpd:
        # Open browser after a short delay
        threading.Timer(1.5, lambda: webbrowser.open(f'http://localhost:{port}')).start()

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n👋 Stopping web server...")
            print("✅ Better Lister AI Web GUI closed")

if __name__ == "__main__":
    main()
