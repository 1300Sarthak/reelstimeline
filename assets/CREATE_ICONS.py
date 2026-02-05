#!/usr/bin/env python3
"""
Simple script to create placeholder icons for the extension.
Requires: pip install Pillow
"""

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    print("Error: Pillow not installed")
    print("Install with: pip install Pillow")
    exit(1)

def create_icon(size, filename):
    """Create a simple icon with play button"""
    # Create image with blue background (#4287f5)
    img = Image.new('RGBA', (size, size), (66, 135, 245, 255))
    draw = ImageDraw.Draw(img)

    # Draw circle background (darker blue)
    margin = size // 8
    draw.ellipse([margin, margin, size-margin, size-margin],
                 fill=(37, 99, 235, 255))

    # Draw play button (triangle)
    triangle_margin = size // 3
    triangle = [
        (triangle_margin, triangle_margin),
        (size - triangle_margin, size // 2),
        (triangle_margin, size - triangle_margin)
    ]
    draw.polygon(triangle, fill=(255, 255, 255, 255))

    # Save
    img.save(filename, 'PNG')
    print(f"Created {filename} ({size}x{size})")

if __name__ == '__main__':
    import os

    # Get script directory
    script_dir = os.path.dirname(os.path.abspath(__file__))

    # Create icons
    create_icon(16, os.path.join(script_dir, 'icon16.png'))
    create_icon(48, os.path.join(script_dir, 'icon48.png'))
    create_icon(128, os.path.join(script_dir, 'icon128.png'))

    print("\n✅ All icons created successfully!")
    print("You can now load the extension in Chrome.")
