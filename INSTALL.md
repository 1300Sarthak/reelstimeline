# Quick Install Guide

## Prerequisites
- Google Chrome (version 88 or later)
- Active Instagram account
- Basic knowledge of Chrome extensions

## Installation Steps

### Step 1: Download the Extension

```bash
# Option A: Clone from GitHub (if published)
git clone https://github.com/yourusername/reels-timeline.git
cd reels-timeline

# Option B: Download ZIP
# Download the repository as ZIP, then extract it
```

### Step 2: Open Chrome Extensions Page

**Method 1:**
- Open Chrome
- Type `chrome://extensions/` in the address bar
- Press Enter

**Method 2:**
- Click the three dots (⋮) in the top right
- Go to: **More tools** → **Extensions**

### Step 3: Enable Developer Mode

- Look for **"Developer mode"** toggle in the top right corner
- Click to enable it (should turn blue/green)

### Step 4: Load the Extension

1. Click **"Load unpacked"** button (appears after enabling Developer Mode)
2. Navigate to the `reels_timeline` folder you downloaded/cloned
3. Select the folder and click **"Select"** or **"Open"**

### Step 5: Verify Installation

You should see:
- ✅ Extension card appears in the extensions list
- ✅ Extension name: "Instagram Reels Timeline"
- ✅ Status: "On" (enabled)
- ✅ Extension icon in Chrome toolbar (may need to pin it)

### Step 6: Visit Instagram

1. Open a new tab
2. Go to [instagram.com](https://www.instagram.com)
3. Navigate to Reels:
   - Click Reels icon in sidebar, OR
   - Visit a direct reel link, OR
   - Scroll feed until you find a reel

### Step 7: Verify It's Working

When a reel is playing, you should see:
- 🎬 Timeline bar at the bottom of the video
- ⏱️ Current time and duration display
- 🎚️ Speed control button (e.g., "1x")
- 🖱️ Hover over timeline to see tooltip

## First-Time Setup

### Configure Settings

1. Click the extension icon in Chrome toolbar
2. Settings popup opens
3. Recommended settings for first-time users:
   - ✅ Enable Extension (ON)
   - ✅ Pause While Scrubbing (ON)
   - ✅ Keyboard Shortcuts (ON)
   - ✅ Show Buffered Progress (ON)
   - ✅ Remember Playback Speed (ON)
   - Seek Step: **10 seconds**
   - Default Speed: **1x (Normal)**

### Test Basic Features

Try these actions:

1. **Seeking:**
   - Click anywhere on the timeline
   - Drag the timeline left/right

2. **Keyboard Controls:**
   - Press **K** to pause/play
   - Press **J** to rewind
   - Press **L** to fast forward

3. **Speed Control:**
   - Click the speed button (e.g., "1x")
   - Select a different speed (try 1.5x)
   - Video should play faster

## Troubleshooting

### Extension Doesn't Appear

**Problem:** Timeline doesn't show on reels

**Solutions:**
1. Refresh the Instagram page (Ctrl+R / Cmd+R)
2. Check if extension is enabled:
   - Go to `chrome://extensions/`
   - Verify "Instagram Reels Timeline" is **ON**
3. Check settings:
   - Click extension icon
   - Ensure "Enable Extension" toggle is **ON**
4. Make sure you're on a Reels page:
   - URL should contain `/reels/` or `/reel/`
   - Stories and feed posts are not supported

### Console Errors

**Enable debug mode to see what's happening:**

1. Click extension icon
2. Scroll to bottom
3. Enable "Debug Mode"
4. Open Chrome DevTools:
   - Press **F12** or **Cmd+Option+I**
   - Go to **Console** tab
5. Look for logs prefixed with `[Reels Timeline]`
6. Refresh Instagram page

### Keyboard Shortcuts Not Working

1. Make sure you're not typing in a text field
   - Click on the video area first
2. Check settings:
   - Click extension icon
   - Ensure "Keyboard Shortcuts" is **ON**
3. Try a different key:
   - If **K** doesn't work, try **Space**
   - If **J** doesn't work, try **←** arrow

### Timeline Looks Broken

1. Try refreshing the page
2. Clear Instagram cache:
   - Go to `chrome://settings/clearBrowserData`
   - Select "Cached images and files"
   - Clear data
3. Reinstall extension:
   - Go to `chrome://extensions/`
   - Click "Remove" on Instagram Reels Timeline
   - Follow installation steps again

## Updating the Extension

When a new version is available:

1. Download the latest version (ZIP or git pull)
2. Go to `chrome://extensions/`
3. Find "Instagram Reels Timeline"
4. Click the reload icon (🔄) on the extension card

OR

1. Remove the old extension
2. Follow installation steps again with new files

## Uninstalling

To remove the extension:

1. Go to `chrome://extensions/`
2. Find "Instagram Reels Timeline"
3. Click **"Remove"** button
4. Confirm removal
5. Refresh any open Instagram tabs

## Tips for Best Experience

### Performance
- Close unused Instagram tabs
- If sluggish, disable "Show Buffered Progress"
- Keep Chrome updated to latest version

### Keyboard Shortcuts
- Memorize common shortcuts:
  - **K** = Play/Pause (most important!)
  - **J/L** = Rewind/Forward
  - **←/→** = Quick seek
- Practice makes perfect!

### Speed Control
- Try 1.25x or 1.5x for faster consumption
- Use 0.5x or 0.75x for detailed viewing
- Enable "Remember Playback Speed" to keep preference

### Settings Sync
- Settings sync across Chrome if you're signed in
- Changes apply immediately (no restart needed)

## Getting Help

Still having issues?

1. **Check README.md** - Comprehensive documentation
2. **Enable Debug Mode** - See what's happening
3. **Check Console** - Look for error messages
4. **Report Bug** - Open GitHub issue with:
   - Chrome version (`chrome://version/`)
   - Extension version (see popup footer)
   - Steps to reproduce
   - Console logs (from debug mode)

## Next Steps

Now that it's installed:

1. ✅ Explore all keyboard shortcuts
2. ✅ Customize settings to your preference
3. ✅ Try different playback speeds
4. ✅ Enjoy better Reels browsing!

---

**Happy viewing! 🎬✨**

Need more help? See [README.md](README.md) for detailed documentation.
