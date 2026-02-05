/**
 * Utility functions for Instagram Reels Timeline Extension
 */

const Utils = {
  /**
   * Format seconds to mm:ss or hh:mm:ss
   */
  formatTime(seconds) {
    if (isNaN(seconds) || !isFinite(seconds)) {
      return '0:00';
    }

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${minutes}:${String(secs).padStart(2, '0')}`;
  },

  /**
   * Debounce function execution
   */
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  /**
   * Throttle function execution
   */
  throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  /**
   * Check if element is a valid reel video
   */
  isReelVideo(video) {
    if (!video || video.tagName !== 'VIDEO') return false;

    // Check if we're on a reels page or individual post
    const path = window.location.pathname;
    const isReelsPage = path.includes('/reels/') ||
                        path.includes('/reel/') ||
                        path.includes('/p/'); // Individual posts

    // Exclude stories (they have specific URL pattern)
    if (path.includes('/stories/')) {
      return false;
    }

    // Check video dimensions (reels are usually portrait/square, not tiny)
    const rect = video.getBoundingClientRect();
    const isReasonableSize = rect.width > 200 && rect.height > 200;

    // Check parent containers for reel-like attributes
    let parent = video.parentElement;
    let depth = 0;
    let hasReelIndicators = false;

    while (parent && depth < 15) {
      const classList = parent.className || '';
      const role = parent.getAttribute('role') || '';
      const ariaLabel = parent.getAttribute('aria-label') || '';

      // Instagram reels/posts typically have specific container patterns
      if (classList.includes('_aatk') || // Common reel container class
          classList.includes('_ab1y') || // Another reel container
          role === 'presentation' ||
          role === 'dialog' ||
          ariaLabel.toLowerCase().includes('reel') ||
          ariaLabel.toLowerCase().includes('video') ||
          parent.hasAttribute('data-video-id')) {
        hasReelIndicators = true;
        break;
      }
      parent = parent.parentElement;
      depth++;
    }

    // On home timeline (instagram.com), be more permissive for video posts
    if (path === '/' || path === '') {
      return isReasonableSize && video.duration > 0;
    }

    return (isReelsPage || hasReelIndicators) && isReasonableSize;
  },

  /**
   * Check if user is typing in an input field
   */
  isTyping() {
    const activeElement = document.activeElement;
    if (!activeElement) return false;

    const tagName = activeElement.tagName.toLowerCase();
    const isEditable = activeElement.isContentEditable;
    const isInput = tagName === 'input' || tagName === 'textarea';

    return isInput || isEditable;
  },

  /**
   * Get video visibility ratio in viewport
   */
  getVisibilityRatio(video) {
    const rect = video.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;

    // Calculate visible area
    const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
    const visibleWidth = Math.min(rect.right, windowWidth) - Math.max(rect.left, 0);

    if (visibleHeight <= 0 || visibleWidth <= 0) return 0;

    const visibleArea = visibleHeight * visibleWidth;
    const totalArea = rect.height * rect.width;

    return totalArea > 0 ? visibleArea / totalArea : 0;
  },

  /**
   * Safe querySelector that doesn't throw
   */
  safeQuerySelector(root, selector) {
    try {
      return root.querySelector(selector);
    } catch (e) {
      return null;
    }
  },

  /**
   * Safe querySelectorAll that doesn't throw
   */
  safeQuerySelectorAll(root, selector) {
    try {
      return Array.from(root.querySelectorAll(selector));
    } catch (e) {
      return [];
    }
  },

  /**
   * Clamp value between min and max
   */
  clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  },

  /**
   * Generate unique ID
   */
  generateId() {
    return `reels-timeline-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  },

  /**
   * Debug logger (only logs if debug mode enabled)
   */
  log(...args) {
    // Will be set by Storage module
    if (window.REELS_TIMELINE_DEBUG) {
      console.debug('[Reels Timeline]', ...args);
    }
  },

  /**
   * Get buffered time ranges for a video
   */
  getBufferedRanges(video) {
    const ranges = [];
    try {
      const buffered = video.buffered;
      for (let i = 0; i < buffered.length; i++) {
        ranges.push({
          start: buffered.start(i),
          end: buffered.end(i)
        });
      }
    } catch (e) {
      // Buffered not available
    }
    return ranges;
  }
};

// Export for use in other modules
if (typeof window !== 'undefined') {
  window.ReelsTimelineUtils = Utils;
}
