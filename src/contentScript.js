/**
 * Content Script - Main entry point for Instagram Reels Timeline Extension
 */

(function() {
  'use strict';

  // Namespaced to avoid conflicts
  const ReelsTimeline = {
    storage: window.ReelsTimelineStorage,
    utils: window.ReelsTimelineUtils,
    videoTracker: null,
    activeOverlay: null,
    activeController: null,
    initialized: false,
    currentPath: '',

    /**
     * Initialize extension
     */
    async init() {
      if (this.initialized) return;

      this.utils.log('ContentScript: Initializing extension');

      // Initialize storage
      await this.storage.init();

      // Check if enabled
      if (!this.storage.get('enabled')) {
        this.utils.log('ContentScript: Extension disabled');
        return;
      }

      // Setup video tracker
      this.setupVideoTracker();

      // Setup keyboard shortcuts
      this.setupKeyboardShortcuts();

      // Setup SPA navigation watcher
      this.setupNavigationWatcher();

      // Listen for settings changes
      this.storage.addListener(this.handleSettingsChange.bind(this));

      this.initialized = true;
      this.utils.log('ContentScript: Initialization complete');
    },

    /**
     * Setup video tracker
     */
    setupVideoTracker() {
      this.videoTracker = new window.VideoTracker();

      // Listen for active video changes
      this.videoTracker.addListener((event) => {
        if (event.type === 'activeVideoChanged') {
          this.handleActiveVideoChange(event.currentVideo, event.previousVideo);
        }
      });

      // Start tracking
      this.videoTracker.init();
    },

    /**
     * Handle active video change
     */
    handleActiveVideoChange(currentVideo, previousVideo) {
      this.utils.log('ContentScript: Active video changed', {
        previous: previousVideo,
        current: currentVideo
      });

      // Cleanup previous overlay
      if (this.activeOverlay) {
        this.activeOverlay.destroy();
        this.activeOverlay = null;
      }

      if (this.activeController) {
        this.activeController.destroy();
        this.activeController = null;
      }

      // Create new overlay for current video
      if (currentVideo) {
        this.attachToVideo(currentVideo);
      }
    },

    /**
     * Attach controls to video
     */
    attachToVideo(video) {
      this.utils.log('ContentScript: Attaching to video');

      try {
        // Create player controller
        this.activeController = new window.PlayerController(video);
        this.activeController.init();

        // Create overlay UI
        this.activeOverlay = new window.OverlayUI(video, this.activeController);
        const success = this.activeOverlay.init();

        if (!success) {
          this.utils.log('ContentScript: Failed to create overlay');
          this.activeOverlay = null;
          this.activeController.destroy();
          this.activeController = null;
        }
      } catch (e) {
        console.error('ContentScript: Error attaching to video', e);
        this.activeOverlay = null;
        this.activeController = null;
      }
    },

    /**
     * Setup keyboard shortcuts
     */
    setupKeyboardShortcuts() {
      document.addEventListener('keydown', (e) => {
        // Check if shortcuts enabled
        if (!this.storage.get('enableKeyboardShortcuts')) return;

        // Don't trigger if typing
        if (this.utils.isTyping()) return;

        // Don't trigger if no active controller
        if (!this.activeController) return;

        const seekStep = this.storage.get('seekStepSeconds') || 10;
        let handled = false;

        // Handle different key combinations
        switch (e.key.toLowerCase()) {
          case 'k':
            // Play/pause
            this.activeController.togglePlayPause();
            handled = true;
            break;

          case 'j':
            // Rewind 10s
            this.activeController.seekRelative(-seekStep);
            handled = true;
            break;

          case 'l':
            // Forward 10s
            this.activeController.seekRelative(seekStep);
            handled = true;
            break;

          case 'arrowleft':
            // Rewind (5s or 10s with shift)
            const leftStep = e.shiftKey ? -seekStep : -5;
            this.activeController.seekRelative(leftStep);
            handled = true;
            break;

          case 'arrowright':
            // Forward (5s or 10s with shift)
            const rightStep = e.shiftKey ? seekStep : 5;
            this.activeController.seekRelative(rightStep);
            handled = true;
            break;

          case ' ':
            // Space bar - play/pause (prevent page scroll)
            this.activeController.togglePlayPause();
            handled = true;
            break;

          case ',':
            // Frame back (when paused)
            if (!this.activeController.isPlaying) {
              this.activeController.seekRelative(-1/30); // ~1 frame at 30fps
              handled = true;
            }
            break;

          case '.':
            // Frame forward (when paused)
            if (!this.activeController.isPlaying) {
              this.activeController.seekRelative(1/30); // ~1 frame at 30fps
              handled = true;
            }
            break;

          case 'arrowup':
            // Volume up (optional - may not work due to Instagram controls)
            if (this.activeController.video) {
              this.activeController.video.volume = this.utils.clamp(
                this.activeController.video.volume + 0.05,
                0,
                1
              );
              handled = true;
            }
            break;

          case 'arrowdown':
            // Volume down
            if (this.activeController.video) {
              this.activeController.video.volume = this.utils.clamp(
                this.activeController.video.volume - 0.05,
                0,
                1
              );
              handled = true;
            }
            break;
        }

        // Prevent default if we handled it
        if (handled) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true); // Use capture phase to intercept before Instagram
    },

    /**
     * Setup SPA navigation watcher
     */
    setupNavigationWatcher() {
      this.currentPath = window.location.pathname;

      // Watch for URL changes
      const checkNavigation = this.utils.throttle(() => {
        const newPath = window.location.pathname;
        if (newPath !== this.currentPath) {
          this.utils.log('ContentScript: Navigation detected', {
            from: this.currentPath,
            to: newPath
          });
          this.currentPath = newPath;
          this.handleNavigation();
        }
      }, 500);

      // Listen to popstate
      window.addEventListener('popstate', checkNavigation);

      // Monkey-patch pushState and replaceState
      const originalPushState = history.pushState;
      const originalReplaceState = history.replaceState;

      history.pushState = function(...args) {
        originalPushState.apply(this, args);
        checkNavigation();
      };

      history.replaceState = function(...args) {
        originalReplaceState.apply(this, args);
        checkNavigation();
      };

      // Also poll as fallback
      setInterval(checkNavigation, 2000);
    },

    /**
     * Handle navigation (SPA route change)
     */
    handleNavigation() {
      // Re-scan for videos after navigation
      if (this.videoTracker) {
        setTimeout(() => {
          this.videoTracker.scanForVideos();
        }, 500);
      }
    },

    /**
     * Handle settings change
     */
    handleSettingsChange(settings) {
      this.utils.log('ContentScript: Settings changed', settings);

      // If extension disabled, cleanup
      if (!settings.enabled) {
        this.destroy();
        return;
      }

      // If extension enabled and not initialized, initialize
      if (settings.enabled && !this.initialized) {
        this.init();
      }
    },

    /**
     * Destroy extension
     */
    destroy() {
      this.utils.log('ContentScript: Destroying extension');

      if (this.activeOverlay) {
        this.activeOverlay.destroy();
        this.activeOverlay = null;
      }

      if (this.activeController) {
        this.activeController.destroy();
        this.activeController = null;
      }

      if (this.videoTracker) {
        this.videoTracker.destroy();
        this.videoTracker = null;
      }

      this.initialized = false;
    }
  };

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      ReelsTimeline.init();
    });
  } else {
    ReelsTimeline.init();
  }

  // Export for debugging
  window.ReelsTimeline = ReelsTimeline;

})();
