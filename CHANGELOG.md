# Changelog

All notable changes to the Video Timeline & Speed Controls extension.

## [1.0.1] - 2026-02-04

### Changed
- **Rebranded** extension to "Video Timeline & Speed Controls" for Chrome Web Store approval
- **Updated color scheme** from pink/purple (#ff0050, #833AB4) to blue/white (#4287f5, #ffffff)
- **Improved positioning** - Timeline now floats above description area on reels feed (80px bottom offset)
- **Better video detection** - Now works on:
  - Instagram home timeline (instagram.com)
  - Individual post pages (/p/[id])
  - Reels feed (/reels/)
  - Reel permalinks (/reel/[id])

### Added
- **Play/Pause button** - Direct control button on timeline (toggle in settings)
- **Picture-in-Picture button** - Quick PiP mode activation (toggle in settings)
- **Credits section** in popup footer
  - Link to sarthak.lol
  - Link to GitHub (1300Sarthak)
- **Control buttons section** in settings with toggles for new buttons
- **Section titles** in settings for better organization

### Fixed
- Timeline no longer covers video descriptions on reels feed
- Video detection now works on Instagram home timeline feed
- Videos with reasonable size (>200x200px) are now properly detected
- Excluded stories from detection (stories have their own URL pattern)

### Technical
- Updated `isReelVideo()` function to be more permissive on home timeline
- Added video dimension checks (minimum 200x200px)
- Enhanced parent container detection with more indicators
- Improved positioning logic based on current URL path
- New settings: `showPiPButton`, `showPlayPauseButton`

## [1.0.0] - 2026-02-04

### Initial Release
- YouTube-style timeline scrubber with draggable thumb
- Playback speed controls (0.25x - 2x)
- Comprehensive keyboard shortcuts (J/K/L, arrows, etc.)
- Hover tooltip showing preview time
- Buffered/loaded progress indicator
- Current time and duration display
- Configurable settings via popup
- Shadow DOM for CSS isolation
- IntersectionObserver for smart video detection
- MutationObserver for dynamic content handling
- SPA navigation support
- Settings sync across devices

---

**Made by [Sarthak](https://sarthak.lol) | [GitHub](https://github.com/1300Sarthak)**
