/**
 * VideoTracker - Detects and tracks the currently active reel video
 */

class VideoTracker {
  constructor() {
    this.activeVideo = null;
    this.videos = new Map(); // video -> visibility ratio
    this.intersectionObserver = null;
    this.mutationObserver = null;
    this.listeners = new Set();
    this.checkInterval = null;

    this.utils = window.ReelsTimelineUtils;
  }

  /**
   * Initialize tracking
   */
  init() {
    this.utils.log('VideoTracker: Initializing');
    this.setupIntersectionObserver();
    this.setupMutationObserver();
    this.scanForVideos();
    this.startPeriodicCheck();
  }

  /**
   * Setup IntersectionObserver to track video visibility
   */
  setupIntersectionObserver() {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: [0, 0.25, 0.5, 0.75, 1.0]
    };

    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const video = entry.target;

        if (entry.isIntersecting) {
          // Update visibility ratio
          const ratio = this.utils.getVisibilityRatio(video);
          this.videos.set(video, ratio);
        } else {
          // Video not visible
          this.videos.delete(video);
        }
      });

      // Update active video
      this.updateActiveVideo();
    }, options);
  }

  /**
   * Setup MutationObserver to detect new videos
   */
  setupMutationObserver() {
    const debouncedScan = this.utils.debounce(() => {
      this.scanForVideos();
    }, 300);

    this.mutationObserver = new MutationObserver((mutations) => {
      let shouldScan = false;

      for (const mutation of mutations) {
        // Check for added video elements
        if (mutation.addedNodes.length > 0) {
          for (const node of mutation.addedNodes) {
            if (node.nodeType === 1) { // Element node
              if (node.tagName === 'VIDEO' || node.querySelector('video')) {
                shouldScan = true;
                break;
              }
            }
          }
        }

        // Check for removed video elements
        if (mutation.removedNodes.length > 0) {
          for (const node of mutation.removedNodes) {
            if (node.nodeType === 1) {
              if (node.tagName === 'VIDEO') {
                this.unobserveVideo(node);
                shouldScan = true;
              } else {
                const videos = node.querySelectorAll?.('video') || [];
                videos.forEach(v => this.unobserveVideo(v));
                if (videos.length > 0) shouldScan = true;
              }
            }
          }
        }
      }

      if (shouldScan) {
        debouncedScan();
      }
    });

    this.mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  /**
   * Scan DOM for reel videos
   */
  scanForVideos() {
    const allVideos = document.querySelectorAll('video');
    this.utils.log(`VideoTracker: Found ${allVideos.length} videos`);

    allVideos.forEach(video => {
      // Only track reel videos
      if (this.utils.isReelVideo(video)) {
        if (!this.videos.has(video)) {
          this.utils.log('VideoTracker: Observing new reel video');
          this.intersectionObserver.observe(video);

          // Initial visibility check
          const ratio = this.utils.getVisibilityRatio(video);
          if (ratio > 0) {
            this.videos.set(video, ratio);
          }
        }
      }
    });

    this.updateActiveVideo();
  }

  /**
   * Stop observing a video
   */
  unobserveVideo(video) {
    if (this.videos.has(video)) {
      this.intersectionObserver.unobserve(video);
      this.videos.delete(video);
      this.utils.log('VideoTracker: Unobserved video');
    }
  }

  /**
   * Update the active video (most visible)
   */
  updateActiveVideo() {
    let mostVisible = null;
    let maxRatio = 0;

    // Find video with highest visibility ratio
    this.videos.forEach((ratio, video) => {
      // Also check if video is valid reel
      if (this.utils.isReelVideo(video) && ratio > maxRatio) {
        maxRatio = ratio;
        mostVisible = video;
      }
    });

    // Minimum visibility threshold (50%)
    if (maxRatio < 0.5) {
      mostVisible = null;
    }

    // Update if changed
    if (mostVisible !== this.activeVideo) {
      const previousVideo = this.activeVideo;
      this.activeVideo = mostVisible;

      this.utils.log('VideoTracker: Active video changed', {
        previous: previousVideo,
        current: this.activeVideo,
        ratio: maxRatio
      });

      this.notifyListeners({
        type: 'activeVideoChanged',
        previousVideo,
        currentVideo: this.activeVideo
      });
    }
  }

  /**
   * Periodic check for active video (fallback)
   */
  startPeriodicCheck() {
    // Check every 2 seconds as fallback
    this.checkInterval = setInterval(() => {
      // Update visibility ratios
      this.videos.forEach((_, video) => {
        const ratio = this.utils.getVisibilityRatio(video);
        if (ratio > 0) {
          this.videos.set(video, ratio);
        } else {
          this.videos.delete(video);
        }
      });

      this.updateActiveVideo();
    }, 2000);
  }

  /**
   * Get current active video
   */
  getActiveVideo() {
    return this.activeVideo;
  }

  /**
   * Add event listener
   */
  addListener(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  /**
   * Notify all listeners
   */
  notifyListeners(event) {
    this.listeners.forEach(callback => {
      try {
        callback(event);
      } catch (e) {
        console.error('Error in video tracker listener:', e);
      }
    });
  }

  /**
   * Cleanup
   */
  destroy() {
    this.utils.log('VideoTracker: Destroying');

    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }

    if (this.mutationObserver) {
      this.mutationObserver.disconnect();
    }

    if (this.checkInterval) {
      clearInterval(this.checkInterval);
    }

    this.videos.clear();
    this.listeners.clear();
    this.activeVideo = null;
  }
}

// Export
if (typeof window !== 'undefined') {
  window.VideoTracker = VideoTracker;
}
