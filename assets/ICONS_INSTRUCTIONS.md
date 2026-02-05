# Icon Creation Instructions

This extension requires three icon files:
- `icon16.png` (16x16 pixels)
- `icon48.png` (48x48 pixels)
- `icon128.png` (128x128 pixels)

## Quick Option: Use an Icon Generator

### Online Tools:
1. **Favicon.io** - https://favicon.io/
   - Use "Text" option
   - Enter emoji: ⏯️ or 🎬
   - Download and rename files

2. **Real Favicon Generator** - https://realfavicongenerator.net/
   - Upload a square logo/icon
   - Generate all sizes

3. **Canva** - https://www.canva.com/
   - Create 512x512 design
   - Add play button or timeline icon
   - Download as PNG
   - Resize to needed dimensions

## Design Guidelines

### Concept Ideas:
1. **Play button with timeline** - Triangle play icon with a horizontal line below
2. **Film reel** - Classic movie reel icon
3. **Video player controls** - Simplified control interface
4. **Instagram + YouTube mashup** - Instagram colors with YouTube play button

### Color Scheme:
- **Primary:** Instagram pink/purple gradient (#E1306C, #C13584, #833AB4)
- **Accent:** White or light gray for contrast
- **Background:** Transparent or solid color

### Icon Requirements:
- Square aspect ratio (1:1)
- Clear at small sizes (16x16)
- Simple, recognizable design
- Good contrast for both light and dark backgrounds

## Manual Creation with Image Editor

### Using GIMP (Free):
1. Create new image: 512x512px with transparency
2. Design your icon (use shapes, text, or import graphics)
3. Export as PNG
4. Use "Scale Image" to create:
   - 128x128px → save as `icon128.png`
   - 48x48px → save as `icon48.png`
   - 16x16px → save as `icon16.png`

### Using Photoshop/Illustrator:
1. Create 512x512px artboard
2. Design vector icon for scalability
3. Export at multiple sizes:
   - 128x128px
   - 48x48px
   - 16x16px

## Temporary Placeholder

Until you create proper icons, you can use emojis or simple colored squares.

### SVG to PNG Conversion:
Save this SVG code to a file and convert to PNG using:
- https://cloudconvert.com/svg-to-png
- Or any SVG to PNG converter

```svg
<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#E1306C;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#C13584;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#833AB4;stop-opacity:1" />
    </linearGradient>
  </defs>

  <!-- Background circle -->
  <circle cx="256" cy="256" r="240" fill="url(#grad)"/>

  <!-- Play button -->
  <path d="M 200 150 L 370 256 L 200 362 Z" fill="white"/>

  <!-- Timeline bar -->
  <rect x="150" y="380" width="212" height="24" rx="12" fill="white" opacity="0.8"/>
  <rect x="150" y="380" width="140" height="24" rx="12" fill="white"/>
</svg>
```

## Quick Command-Line Solution (macOS/Linux)

If you have ImageMagick installed:

```bash
# Create a simple gradient icon
convert -size 512x512 gradient:#E1306C-#833AB4 \
  -gravity center \
  -pointsize 300 -fill white -annotate +0+0 "▶" \
  temp_icon.png

# Resize to needed dimensions
convert temp_icon.png -resize 128x128 assets/icon128.png
convert temp_icon.png -resize 48x48 assets/icon48.png
convert temp_icon.png -resize 16x16 assets/icon16.png

# Clean up
rm temp_icon.png
```

## Using Existing Icons (Attribution Required)

If using icons from these sources, check license:
- **Material Icons** - https://fonts.google.com/icons
- **Font Awesome** - https://fontawesome.com/
- **Feather Icons** - https://feathericons.com/
- **Heroicons** - https://heroicons.com/

## Testing Your Icons

1. Place all three PNG files in `assets/` folder
2. Reload extension in `chrome://extensions/`
3. Check:
   - Toolbar icon (16x16)
   - Extensions page (48x48)
   - Chrome Web Store listing (128x128)

## Notes

- Icons should be **square** and **centered**
- Use **PNG format** with transparency
- **Test on both** light and dark backgrounds
- Keep design **simple** for small sizes
- Ensure icons are **recognizable** at 16x16px

---

Once you have created the icons, delete this file and add the actual PNG files.
