#!/usr/bin/env python3
"""
Better Lister AI - GUI Version
Simple GUI for mode selection and launching the unified processor
"""

import tkinter as tk
from tkinter import ttk, filedialog, messagebox
import os
import subprocess
import sys
from pathlib import Path

class BetterListerGUI:
    def __init__(self, root):
        self.root = root
        self.root.title("Better Lister AI - Unified Processor")
        self.root.geometry("600x500")
        self.root.resizable(True, True)

        # Variables
        self.folder_path = tk.StringVar()
        self.mode = tk.IntVar(value=1)
        self.starting_sku = tk.StringVar(value="1001")

        self.setup_ui()

    def setup_ui(self):
        """Set up the GUI interface"""

        # Title
        title_frame = ttk.Frame(self.root, padding="20")
        title_frame.pack(fill=tk.X)

        title_label = ttk.Label(title_frame, text="🚀 Better Lister AI",
                               font=("Arial", 18, "bold"))
        title_label.pack()

        subtitle_label = ttk.Label(title_frame, text="Unified Processor with AI Grouping",
                                  font=("Arial", 12))
        subtitle_label.pack()

        # Mode Selection
        mode_frame = ttk.LabelFrame(self.root, text="Processing Mode", padding="20")
        mode_frame.pack(fill=tk.X, padx=20, pady=10)

        # Mode 1: Automatic
        auto_frame = ttk.Frame(mode_frame)
        auto_frame.pack(fill=tk.X, pady=5)

        ttk.Radiobutton(auto_frame, text="1️⃣ AUTOMATIC SMART GROUPING",
                       variable=self.mode, value=1,
                       command=self.on_mode_change).pack(anchor=tk.W)

        auto_desc = ttk.Label(auto_frame, text="• AI groups similar photos automatically\n• Best for large collections\n• Fastest processing",
                             font=("Arial", 9), foreground="gray")
        auto_desc.pack(anchor=tk.W, padx=20)

        # Mode 2: Manual
        manual_frame = ttk.Frame(mode_frame)
        manual_frame.pack(fill=tk.X, pady=10)

        ttk.Radiobutton(manual_frame, text="2️⃣ MANUAL SKU ASSIGNMENT",
                       variable=self.mode, value=2,
                       command=self.on_mode_change).pack(anchor=tk.W)

        manual_desc = ttk.Label(manual_frame, text="• You select photo groups manually\n• Assign sequential SKUs (1001, 1002...)\n• Replicates BetterLister video workflow",
                               font=("Arial", 9), foreground="gray")
        manual_desc.pack(anchor=tk.W, padx=20)

        # Folder Selection
        folder_frame = ttk.LabelFrame(self.root, text="Image Folder", padding="20")
        folder_frame.pack(fill=tk.X, padx=20, pady=10)

        folder_input_frame = ttk.Frame(folder_frame)
        folder_input_frame.pack(fill=tk.X)

        ttk.Entry(folder_input_frame, textvariable=self.folder_path,
                 font=("Arial", 10)).pack(side=tk.LEFT, fill=tk.X, expand=True)

        ttk.Button(folder_input_frame, text="Browse",
                  command=self.browse_folder).pack(side=tk.RIGHT, padx=(10, 0))

        # Options
        options_frame = ttk.LabelFrame(self.root, text="Options", padding="20")
        options_frame.pack(fill=tk.X, padx=20, pady=10)

        # Starting SKU (for manual mode)
        self.sku_frame = ttk.Frame(options_frame)
        self.sku_frame.pack(fill=tk.X, pady=5)

        ttk.Label(self.sku_frame, text="Starting SKU:").pack(side=tk.LEFT)
        ttk.Entry(self.sku_frame, textvariable=self.starting_sku,
                 width=10).pack(side=tk.LEFT, padx=(10, 0))

        # Status
        status_frame = ttk.Frame(self.root, padding="20")
        status_frame.pack(fill=tk.X)

        self.status_label = ttk.Label(status_frame, text="Ready to process images",
                                     font=("Arial", 10), foreground="green")
        self.status_label.pack()

        # Buttons
        button_frame = ttk.Frame(self.root, padding="20")
        button_frame.pack(fill=tk.X)

        ttk.Button(button_frame, text="🚀 Start Processing",
                  command=self.start_processing,
                  style="Accent.TButton").pack(side=tk.RIGHT, padx=(10, 0))

        ttk.Button(button_frame, text="❓ Help",
                  command=self.show_help).pack(side=tk.RIGHT)

        # Initialize mode display
        self.on_mode_change()

    def browse_folder(self):
        """Open folder selection dialog"""
        folder = filedialog.askdirectory(title="Select folder with product images")
        if folder:
            self.folder_path.set(folder)
            self.update_status(f"Selected: {folder}")

    def on_mode_change(self):
        """Handle mode selection change"""
        if self.mode.get() == 1:
            # Automatic mode - hide SKU options
            self.sku_frame.pack_forget()
            self.update_status("Automatic mode: AI will group similar photos")
        else:
            # Manual mode - show SKU options
            self.sku_frame.pack(fill=tk.X, pady=5)
            self.update_status("Manual mode: You'll select photo groups and assign SKUs")

    def update_status(self, message):
        """Update status label"""
        self.status_label.config(text=message)

    def validate_inputs(self):
        """Validate user inputs"""
        if not self.folder_path.get():
            messagebox.showerror("Error", "Please select a folder with images")
            return False

        if not os.path.exists(self.folder_path.get()):
            messagebox.showerror("Error", "Selected folder does not exist")
            return False

        if self.mode.get() == 2:  # Manual mode
            try:
                int(self.starting_sku.get())
            except ValueError:
                messagebox.showerror("Error", "Starting SKU must be a number")
                return False

        return True

    def start_processing(self):
        """Start the processing workflow"""
        if not self.validate_inputs():
            return

        # Prepare command
        script_path = Path(__file__).parent / "smart-batch-processor-imgbb.py"

        if not script_path.exists():
            messagebox.showerror("Error",
                               f"Processor script not found: {script_path}")
            return

        try:
            self.update_status("Starting processor...")

            # Hide window and launch terminal version
            self.root.withdraw()

            # Launch the processor with parameters
            if sys.platform.startswith('win'):
                # Windows
                subprocess.run([
                    "python", str(script_path)
                ], cwd=str(script_path.parent))
            else:
                # Mac/Linux
                subprocess.run([
                    "python3", str(script_path)
                ], cwd=str(script_path.parent))

        except Exception as e:
            messagebox.showerror("Error", f"Failed to start processor: {e}")
        finally:
            # Show window again
            self.root.deiconify()
            self.update_status("Processing complete")

    def show_help(self):
        """Show help dialog"""
        help_text = """🚀 Better Lister AI - Quick Guide

📋 SETUP:
1. Get OpenAI API key: https://platform.openai.com/api-keys
2. Get ImgBB API key: https://api.imgbb.com/ (free)

🎯 MODES:

1️⃣ AUTOMATIC SMART GROUPING:
• Upload all images to ImgBB first
• AI groups similar photos by visual similarity
• Best for large collections (your 1214 images!)
• Fastest processing

2️⃣ MANUAL SKU ASSIGNMENT:
• Replicates BetterLister video workflow
• You select photo ranges (1-6, 7-16, etc.)
• Assign sequential SKUs (1001, 1002, 1003...)
• Perfect control over grouping

📂 OUTPUT:
• CSV files saved in tool folder
• Images hosted on ImgBB permanently
• Ready to import to eBay File Exchange

🔑 API KEYS:
• Enter once, saved automatically
• Tool remembers for future use"""

        messagebox.showinfo("Help - Better Lister AI", help_text)

def main():
    """Main GUI application"""
    root = tk.Tk()

    # Set style
    style = ttk.Style()

    # Try to set a modern theme
    try:
        style.theme_use('clam')
    except:
        pass

    # Create app
    app = BetterListerGUI(root)

    # Start GUI loop
    root.mainloop()

if __name__ == "__main__":
    main()
