# Instagram Reels Timeline Extension

A production-ready Chrome extension that adds YouTube-like timeline controls to Instagram Reels, including a scrubber, playback speed controls, and keyboard shortcuts.

## Features

### ⏯️ YouTube-Style Timeline
- **Draggable scrubber** - Click or drag to seek anywhere in the video
- **Progress bar** - Visual playback progress with smooth animation
- **Buffered indicator** - Shows loaded/buffered portions
- **Hover tooltip** - Preview time at cursor position
- **Current/duration display** - Clear time indicators

### 🎚️ Playback Speed Control
- **Speed options** - 0.25x, 0.5x, 0.75x, 1x, 1.25x, 1.5x, 1.75x, 2x
- **Quick access menu** - Click speed button for instant speed change
- **Persistent speed** - Optionally remember speed across reels
- **Visual feedback** - Current speed always displayed

### ⌨️ Keyboard Shortcuts
- **K** or **Space** - Play/Pause
- **J** - Rewind (configurable: 5-30 seconds)
- **L** - Fast forward (configurable: 5-30 seconds)
- **←/→** - Seek 5 seconds backward/forward
- **Shift + ←/→** - Seek 10 seconds backward/forward
- **,/.** - Frame step backward/forward (when paused)
- **↑/↓** - Volume up/down (5% increments)

### 🎨 Premium UI Design
- **Shadow DOM** - No CSS conflicts with Instagram
- **Glass morphism** - Modern blur effects and transparency
- **Smooth animations** - Polished transitions and hover states
- **Native feel** - Designed to blend with Instagram's aesthetic
- **Responsive** - Works with all screen sizes and reel formats

### ⚙️ Customizable Settings
- Enable/disable extension
- Pause while scrubbing toggle
- Keyboard shortcuts on/off
- Show/hide buffered progress
- Remember last playback speed
- Configurable seek step (5, 10, 15, or 30 seconds)
- Default playback speed
- Debug mode for troubleshooting

### 🔍 Smart Video Detection
- **IntersectionObserver** - Tracks video visibility in viewport
- **MutationObserver** - Detects dynamically loaded videos
- **SPA navigation** - Handles Instagram's pushState navigation
- **Context-aware** - Only attaches to actual Reels (not stories/posts)
- **Automatic cleanup** - Prevents memory leaks

## Installation

### For Users

1. **Download the extension**
   - Clone or download this repository
   ```bash
   git clone https://github.com/yourusername/reels-timeline.git
   cd reels-timeline
   ```

2. **Open Chrome Extensions**
   - Navigate to `chrome://extensions/`
   - Or: Menu → More Tools → Extensions

3. **Enable Developer Mode**
   - Toggle "Developer mode" in the top right corner

4. **Load the extension**
   - Click "Load unpacked"
   - Select the `reels_timeline` folder
   - Extension icon should appear in toolbar

5. **Visit Instagram**
   - Go to [instagram.com/reels](https://www.instagram.com/reels/)
   - Timeline controls should appear on reels automatically

### For Developers

```bash
# Clone repository
git clone https://github.com/yourusername/reels-timeline.git
cd reels-timeline

# No build step needed - pure vanilla JS!
# Just load unpacked in Chrome as described above
```

## File Structure

```
reels_timeline/
├── manifest.json                    # Manifest V3 configuration
├── src/
│   ├── contentScript.js            # Main entry point
│   └── modules/
│       ├── utils.js                # Utility functions
│       ├── Storage.js              # Settings management
│       ├── VideoTracker.js         # Video detection & tracking
│       ├── PlayerController.js     # Video playback control
│       └── OverlayUI.js            # Shadow DOM UI components
├── popup/
│   ├── popup.html                  # Settings popup UI
│   ├── popup.css                   # Popup styles
│   └── popup.js                    # Popup logic
├── assets/
│   ├── icon16.png                  # Extension icons
│   ├── icon48.png
│   └── icon128.png
└── README.md                        # This file
```

## Architecture

### Modular Design

The extension is built with a clean, modular architecture:

1. **Storage Module** - Manages chrome.storage.sync for settings persistence
2. **Utils Module** - Shared utilities (time formatting, debounce, DOM helpers)
3. **VideoTracker** - Detects active reel using IntersectionObserver + MutationObserver
4. **PlayerController** - Controls video playback (seek, speed, play/pause)
5. **OverlayUI** - Creates Shadow DOM overlay with timeline and controls
6. **ContentScript** - Orchestrates everything and handles keyboard shortcuts

### Key Technologies

- **Manifest V3** - Latest Chrome extension standard
- **Shadow DOM** - CSS isolation and encapsulation
- **IntersectionObserver** - Efficient visibility tracking
- **MutationObserver** - Dynamic DOM change detection
- **Pointer Events** - Universal pointer interaction support
- **RequestAnimationFrame** - Smooth 60fps UI updates
- **Chrome Storage API** - Synced settings across devices

## Usage

### Basic Controls

1. **Open Instagram Reels** - Navigate to any reel
2. **Timeline appears** - Controls overlay at bottom of video
3. **Click to seek** - Click anywhere on timeline bar
4. **Drag to scrub** - Click and drag the timeline
5. **Change speed** - Click speed button (e.g., "1x") and select speed
6. **Use keyboard** - Press K to pause, J/L to skip

### Settings

1. **Click extension icon** in Chrome toolbar
2. **Adjust preferences**:
   - Toggle extension on/off
   - Configure behavior options
   - Set default speed and seek steps
   - Enable/disable keyboard shortcuts
3. **Settings sync** automatically across devices
4. **Reset to defaults** if needed

## Manual Test Plan

### Basic Functionality
- [ ] Extension loads without errors
- [ ] Timeline appears on Instagram Reels
- [ ] Timeline does NOT appear on Stories or feed posts
- [ ] Current time and duration display correctly
- [ ] Progress bar updates smoothly during playback

### Seeking
- [ ] Click on timeline seeks to correct position
- [ ] Drag timeline scrubber works smoothly
- [ ] Hover tooltip shows correct time
- [ ] Video pauses while scrubbing (if enabled)
- [ ] Video resumes after scrubbing (if was playing)

### Speed Control
- [ ] Speed button shows current speed
- [ ] Speed menu opens on click
- [ ] Changing speed applies immediately
- [ ] Speed persists across reels (if enabled)
- [ ] Active speed highlighted in menu

### Keyboard Shortcuts
- [ ] K and Space toggle play/pause
- [ ] J rewinds configured seconds
- [ ] L forwards configured seconds
- [ ] Arrow keys seek 5 seconds
- [ ] Shift+arrows seek 10 seconds
- [ ] Shortcuts don't trigger when typing in comments

### Navigation
- [ ] Scrolling to next reel detaches old overlay
- [ ] New overlay attaches to new reel
- [ ] No duplicate overlays
- [ ] Works after browser back/forward
- [ ] Works after Instagram navigation (Reels → Profile → Reels)

### Settings
- [ ] All toggles save correctly
- [ ] Select inputs update settings
- [ ] Settings persist after browser restart
- [ ] Reset to defaults works
- [ ] Changes apply immediately to active reels

### Edge Cases
- [ ] Very short reels (< 5 seconds)
- [ ] Very long reels (> 5 minutes)
- [ ] Reels with no audio
- [ ] Multiple Instagram tabs
- [ ] Extension disabled then re-enabled
- [ ] Chrome DevTools open

## Troubleshooting

### Timeline doesn't appear

**Possible causes:**
1. Extension disabled in settings
   - Solution: Click extension icon, toggle "Enable Extension"

2. Not on a Reels page
   - Solution: Navigate to instagram.com/reels/[reel-id]

3. Instagram DOM changed
   - Solution: Enable debug mode in settings, check console for errors

4. Extension not loaded
   - Solution: Go to chrome://extensions/, verify extension is enabled

### Keyboard shortcuts not working

**Possible causes:**
1. Shortcuts disabled in settings
   - Solution: Enable "Keyboard Shortcuts" in popup

2. Typing in comment/search field
   - Solution: Click away from input fields

3. Another extension capturing keys
   - Solution: Temporarily disable other extensions

### Video controls interfere with Instagram

**Possible causes:**
1. Z-index conflict
   - Solution: The overlay uses z-index: 9999, should be on top

2. Pointer events blocking clicks
   - Solution: Report as bug if Instagram controls aren't clickable

### Speed doesn't persist

**Check:**
1. "Remember Playback Speed" enabled in settings
2. Session storage available (private browsing may limit this)

### Performance issues

**Solutions:**
1. Disable "Show Buffered Progress" in settings
2. Enable debug mode to check for errors
3. Check if other extensions are conflicting
4. Try refreshing the page

## Development

### Debugging

1. **Enable Debug Mode**
   - Open extension popup
   - Toggle "Debug Mode" on
   - Open Chrome DevTools console
   - Logs prefixed with `[Reels Timeline]` will appear

2. **Common Debug Commands**
   ```javascript
   // In console, access extension state
   ReelsTimeline.videoTracker.getActiveVideo()
   ReelsTimeline.activeController.getState()
   ReelsTimelineStorage.settings
   ```

3. **Check Extension Status**
   ```javascript
   // See if extension is running
   console.log(window.ReelsTimeline)
   ```

### Code Style

- ES6+ JavaScript (no transpilation needed)
- Modular architecture with clear separation of concerns
- Comprehensive error handling
- Memory leak prevention (proper cleanup)
- Extensive inline documentation

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly with manual test plan
5. Submit a pull request

## Known Limitations

1. **Frame stepping** (,/.) may not work perfectly on all videos due to browser limitations
2. **Volume control** (↑/↓) may conflict with Instagram's native controls
3. **Buffered ranges** display depends on video.buffered API support
4. **SPA detection** uses history API patching (generally reliable but not perfect)
5. **Instagram changes** may break detection heuristics (video container finding)

## Future Enhancements

- [ ] Preview thumbnail on hover (requires canvas/video frame extraction)
- [ ] Chapters/markers support
- [ ] Pip (Picture-in-Picture) mode
- [ ] Download button
- [ ] Loop segment
- [ ] Custom themes (light mode, custom colors)
- [ ] Statistics (watch time, etc.)
- [ ] Sync watch position across devices

## Privacy

This extension:
- ✅ Runs entirely locally (no data sent to external servers)
- ✅ Only accesses Instagram pages you visit
- ✅ Stores settings in chrome.storage.sync (encrypted by Chrome)
- ✅ No analytics or tracking
- ✅ Open source (audit the code yourself)

## License

MIT License - See LICENSE file for details

## Support

Having issues? Found a bug?
1. Check the Troubleshooting section above
2. Enable debug mode and check console
3. Open an issue on GitHub with:
   - Chrome version
   - Extension version
   - Steps to reproduce
   - Console logs (with debug mode enabled)

## Credits

Developed with ❤️ for the Instagram Reels community

Inspired by YouTube's excellent video controls

---

**Enjoy better Reels browsing! 🎬✨**
