# Manual Test Checklist

## Pre-Testing Setup

- [ ] Chrome version: _____________ (run `chrome://version/`)
- [ ] Extension loaded successfully
- [ ] Instagram account logged in
- [ ] Debug mode enabled (for troubleshooting)
- [ ] DevTools console open (F12)

---

## 1. Installation & Setup

### Extension Loading
- [ ] Extension loads without errors in `chrome://extensions/`
- [ ] Extension icon appears in toolbar
- [ ] No errors in background console

### Settings Popup
- [ ] Popup opens when clicking extension icon
- [ ] Status indicator shows "Active on Instagram"
- [ ] All toggles respond to clicks
- [ ] Select dropdowns work
- [ ] Reset button prompts confirmation
- [ ] Version number displayed in footer

---

## 2. Video Detection

### Basic Detection
- [ ] Timeline appears on Instagram Reels
- [ ] Timeline does NOT appear on Instagram Stories
- [ ] Timeline does NOT appear on feed video posts
- [ ] Timeline appears only on the currently visible reel

### Multiple Reels
- [ ] Scrolling down removes old timeline
- [ ] Scrolling down adds timeline to new reel
- [ ] No duplicate timelines appear
- [ ] Rapid scrolling doesn't cause errors

### Different Contexts
- [ ] Works on `/reels/` feed page
- [ ] Works on direct reel links (`/reel/[id]`)
- [ ] Works on profile pages with reels
- [ ] Works on tagged reels

---

## 3. Timeline UI

### Visual Appearance
- [ ] Timeline bar visible at bottom of video
- [ ] Current time and duration displayed
- [ ] Speed button visible and labeled correctly
- [ ] UI doesn't block Instagram controls
- [ ] UI looks clean and polished

### Responsive Design
- [ ] Works on full-screen view
- [ ] Works on smaller browser windows
- [ ] Works on different zoom levels (90%, 110%, 150%)
- [ ] UI scales appropriately

### Hover States
- [ ] Timeline bar expands on hover
- [ ] Thumb appears on hover
- [ ] Tooltip appears on hover
- [ ] Tooltip shows correct time
- [ ] Hover effects smooth and responsive

---

## 4. Seeking & Scrubbing

### Click Seeking
- [ ] Click on timeline seeks to position
- [ ] Click at start (0%) goes to beginning
- [ ] Click at end (100%) goes to near-end
- [ ] Click in middle seeks accurately
- [ ] Seeking updates progress bar immediately

### Drag Scrubbing
- [ ] Can drag timeline left and right
- [ ] Video updates while dragging
- [ ] Thumb follows cursor during drag
- [ ] Drag outside bounds clamps to 0-100%
- [ ] Releasing stops scrubbing

### Pause While Scrubbing
- [ ] **With setting ON:**
  - Video pauses when starting drag
  - Video resumes when releasing (if was playing)
  - Video stays paused if was paused before drag
- [ ] **With setting OFF:**
  - Video continues playing while dragging
  - Playback state unchanged

### Edge Cases
- [ ] Seeking before metadata loaded (very start)
- [ ] Seeking on very short reels (< 5 seconds)
- [ ] Seeking on very long reels (> 5 minutes)
- [ ] Rapid repeated seeking doesn't break

---

## 5. Progress Bar

### Display
- [ ] Progress bar fills from left to right
- [ ] Progress color distinct from background
- [ ] Progress smooth (no stuttering)
- [ ] Progress updates at ~60fps when playing

### Accuracy
- [ ] Progress position matches video time
- [ ] Progress reaches 100% at video end
- [ ] Progress resets when video loops
- [ ] Time displays match video time

### Buffered Bar
- [ ] **With setting ON:**
  - Buffered bar visible (lighter color)
  - Buffered bar ahead of progress
  - Buffered bar updates as video loads
- [ ] **With setting OFF:**
  - Buffered bar hidden/not visible

---

## 6. Playback Speed

### Speed Menu
- [ ] Clicking speed button opens menu
- [ ] Menu displays all speed options (0.25x to 2x)
- [ ] Current speed highlighted in menu
- [ ] Clicking outside closes menu
- [ ] Clicking option closes menu

### Speed Changes
- [ ] Selecting 0.25x slows video significantly
- [ ] Selecting 0.5x plays at half speed
- [ ] Selecting 1x returns to normal
- [ ] Selecting 1.5x plays faster
- [ ] Selecting 2x plays very fast
- [ ] Speed button updates immediately
- [ ] Audio pitch preserved (if Chrome supports)

### Speed Persistence
- [ ] **With "Remember Speed" ON:**
  - Speed carries to next reel
  - Speed persists after refresh
  - Speed saved in session storage
- [ ] **With "Remember Speed" OFF:**
  - Speed resets to default on new reel
  - Default speed applied

### Edge Cases
- [ ] Speed applies to reels loaded after change
- [ ] Speed survives Instagram navigation
- [ ] Multiple tabs respect individual speeds

---

## 7. Keyboard Shortcuts

### Play/Pause
- [ ] **K** key toggles play/pause
- [ ] **Space** bar toggles play/pause
- [ ] Space doesn't scroll page (prevented)
- [ ] Visual feedback when pausing/playing

### Seeking
- [ ] **J** key rewinds configured seconds (default 10s)
- [ ] **L** key forwards configured seconds (default 10s)
- [ ] **←** (left arrow) rewinds 5 seconds
- [ ] **→** (right arrow) forwards 5 seconds
- [ ] **Shift + ←** rewinds 10 seconds
- [ ] **Shift + →** forwards 10 seconds
- [ ] Seeking doesn't go below 0
- [ ] Seeking doesn't exceed duration

### Frame Stepping
- [ ] **,** (comma) steps back one frame (when paused)
- [ ] **.** (period) steps forward one frame (when paused)
- [ ] Frame step only works when video paused
- [ ] Frame step provides smooth feedback

### Volume (Optional)
- [ ] **↑** (up arrow) increases volume 5%
- [ ] **↓** (down arrow) decreases volume 5%
- [ ] Volume doesn't exceed 100%
- [ ] Volume doesn't go below 0%

### Context Awareness
- [ ] Shortcuts DON'T work when typing in comments
- [ ] Shortcuts DON'T work in search bar
- [ ] Shortcuts DON'T work in caption input
- [ ] Shortcuts work when focused on video area
- [ ] Shortcuts disabled when extension disabled

### Settings Toggle
- [ ] **With shortcuts OFF:**
  - All shortcuts disabled
  - Instagram's native shortcuts work (if any)
- [ ] **With shortcuts ON:**
  - All shortcuts work as expected

---

## 8. Settings & Preferences

### Toggle Settings
- [ ] Enable Extension toggle works
- [ ] Disabling removes all timelines
- [ ] Enabling re-initializes extension
- [ ] Pause While Scrubbing affects behavior
- [ ] Keyboard Shortcuts can be disabled
- [ ] Show Buffered Progress affects display
- [ ] Remember Speed affects persistence

### Select Settings
- [ ] Seek Step changes J/L behavior
- [ ] Testing all options: 5s, 10s, 15s, 30s
- [ ] Default Speed sets initial playback rate
- [ ] Testing all speeds: 0.25x through 2x

### Settings Persistence
- [ ] Settings saved after closing popup
- [ ] Settings persist after browser restart
- [ ] Settings sync across Chrome (if signed in)
- [ ] Settings apply immediately (no refresh needed)

### Reset to Defaults
- [ ] Reset button shows confirmation
- [ ] Confirming resets all settings
- [ ] Canceling keeps current settings
- [ ] Reset applies immediately
- [ ] Notification shown (if implemented)

---

## 9. Navigation & SPA Behavior

### Instagram Navigation
- [ ] Works after: Home → Reels
- [ ] Works after: Profile → Reels
- [ ] Works after: Search → Reel result
- [ ] Works after: Notification → Reel
- [ ] Works with browser back button
- [ ] Works with browser forward button

### URL Changes
- [ ] Direct URL navigation (`/reels/[id]`)
- [ ] pushState navigation (Instagram's SPA)
- [ ] Hash changes (if any)
- [ ] Query parameter changes

### Page Refresh
- [ ] Extension reloads after F5 refresh
- [ ] Extension reloads after Ctrl+R / Cmd+R
- [ ] Extension reloads after hard refresh (Ctrl+Shift+R)
- [ ] Settings preserved after refresh

---

## 10. Performance & Stability

### CPU & Memory
- [ ] No significant CPU spike when idle
- [ ] No memory leaks after scrolling many reels
- [ ] No memory leaks after opening/closing tabs
- [ ] RequestAnimationFrame stops when not needed

### Console Logs
- [ ] **With debug OFF:** No console spam
- [ ] **With debug ON:** Logs are helpful
- [ ] No error messages in normal usage
- [ ] No unhandled promise rejections
- [ ] No failed network requests

### Responsiveness
- [ ] Instagram scrolling smooth (not laggy)
- [ ] Clicking Instagram controls works
- [ ] No interference with likes/comments
- [ ] No delay when switching reels

---

## 11. Edge Cases & Stress Tests

### Video States
- [ ] Works with videos loading metadata
- [ ] Works with videos without audio
- [ ] Works with very short videos (< 3 seconds)
- [ ] Works with very long videos (> 10 minutes)
- [ ] Handles NaN duration gracefully
- [ ] Handles Infinity duration gracefully

### Multiple Tabs
- [ ] Open 5 Instagram tabs simultaneously
- [ ] Each tab has independent timeline
- [ ] Settings changes affect all tabs
- [ ] No cross-tab interference

### Rapid Actions
- [ ] Rapid scrolling (10+ reels in 5 seconds)
- [ ] Rapid seeking (click timeline 20 times fast)
- [ ] Rapid speed changes (10 changes in 5 seconds)
- [ ] Rapid play/pause (K key 20 times fast)
- [ ] Rapid tab switching
- [ ] No crashes or errors

### Instagram Changes
- [ ] Still works after Instagram layout change
- [ ] Gracefully handles missing DOM elements
- [ ] Doesn't crash if video element removed
- [ ] Recovers from Instagram errors

### Browser Scenarios
- [ ] Works with DevTools open
- [ ] Works in Chrome incognito mode
- [ ] Works after Chrome restart
- [ ] Works after system restart
- [ ] Works with other extensions enabled
- [ ] Works with extensions disabled

---

## 12. Accessibility & UX

### Keyboard Navigation
- [ ] Tab key focuses timeline controls
- [ ] Focus visible (outline/highlight)
- [ ] Enter/Space activates focused buttons
- [ ] Escape closes speed menu

### Visual Feedback
- [ ] Hover states clear and responsive
- [ ] Active states visible (button pressed)
- [ ] Disabled states grayed out
- [ ] Loading states shown (if applicable)

### Error Handling
- [ ] No uncaught exceptions
- [ ] Graceful degradation if features unavailable
- [ ] User-friendly error messages (if any)
- [ ] Extension doesn't break Instagram

---

## 13. Cross-Browser Compatibility (Optional)

### Chrome Variants
- [ ] Google Chrome (stable)
- [ ] Chrome Beta
- [ ] Chrome Dev
- [ ] Chrome Canary
- [ ] Chromium

### Other Browsers (if compatible)
- [ ] Microsoft Edge (Chromium)
- [ ] Brave
- [ ] Opera / Opera GX
- [ ] Vivaldi

---

## 14. Security & Privacy

### Data Handling
- [ ] No data sent to external servers
- [ ] No analytics or tracking
- [ ] No localStorage abuse
- [ ] Settings encrypted by Chrome

### Permissions
- [ ] Only requests necessary permissions
- [ ] No excessive host permissions
- [ ] No remote code execution

### Isolation
- [ ] Shadow DOM properly isolates CSS
- [ ] No global variable pollution
- [ ] No conflicts with Instagram scripts

---

## Final Checklist

### Before Release
- [ ] All critical tests passing
- [ ] No console errors in normal usage
- [ ] README.md complete and accurate
- [ ] INSTALL.md clear and tested
- [ ] Icons present and correct sizes
- [ ] Version number updated in manifest
- [ ] Changelog updated (if versioning)

### Documentation
- [ ] README has all features documented
- [ ] Known issues listed
- [ ] Troubleshooting section complete
- [ ] Code comments comprehensive

### User Experience
- [ ] Extension feels polished
- [ ] UI matches Instagram aesthetic
- [ ] No jarring transitions
- [ ] Performance acceptable
- [ ] Features intuitive to use

---

## Test Summary

**Date:** _______________
**Tester:** _______________
**Chrome Version:** _______________
**Extension Version:** _______________

**Tests Passed:** _____ / _____
**Tests Failed:** _____ / _____
**Bugs Found:** _____

**Critical Issues:**
-
-

**Minor Issues:**
-
-

**Notes:**
-
-

**Overall Assessment:**
- [ ] ✅ Ready for release
- [ ] ⚠️ Needs minor fixes
- [ ] ❌ Needs major work

---

**Testing Tips:**

1. Test on a fresh Chrome profile to simulate new user
2. Test with various Instagram content (different creators, lengths)
3. Test during different times (low/high network speed)
4. Test with different system resources (CPU usage from other apps)
5. Report any unexpected behavior, even if not breaking

**Happy Testing! 🧪**
