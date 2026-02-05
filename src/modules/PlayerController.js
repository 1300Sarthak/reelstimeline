/**
 * PlayerController - Manages video playback controls
 */

class PlayerController {
  constructor(video) {
    this.video = video;
    this.storage = window.ReelsTimelineStorage;
    this.utils = window.ReelsTimelineUtils;

    this.currentTime = 0;
    this.duration = 0;
    this.isPlaying = false;
    this.playbackRate = 1;
    this.bufferedRanges = [];

    this.listeners = new Set();
    this.updateLoop = null;
    this.wasPlayingBeforeScrub = false;

    this.boundHandlers = {
      timeupdate: this.handleTimeUpdate.bind(this),
      durationchange: this.handleDurationChange.bind(this),
      play: this.handlePlay.bind(this),
      pause: this.handlePause.bind(this),
      ratechange: this.handleRateChange.bind(this),
      progress: this.handleProgress.bind(this),
      loadedmetadata: this.handleLoadedMetadata.bind(this)
    };
  }

  /**
   * Initialize controller
   */
  init() {
    this.utils.log('PlayerController: Initializing for video', this.video);

    // Attach event listeners
    Object.entries(this.boundHandlers).forEach(([event, handler]) => {
      this.video.addEventListener(event, handler);
    });

    // Set initial state
    this.updateState();

    // Apply saved playback speed
    this.applyPlaybackSpeed();

    // Start update loop
    this.startUpdateLoop();
  }

  /**
   * Update current state from video
   */
  updateState() {
    this.currentTime = this.video.currentTime || 0;
    this.duration = this.video.duration || 0;
    this.isPlaying = !this.video.paused && !this.video.ended;
    this.playbackRate = this.video.playbackRate || 1;
    this.bufferedRanges = this.utils.getBufferedRanges(this.video);

    this.notifyListeners({ type: 'stateUpdate' });
  }

  /**
   * Start requestAnimationFrame update loop
   */
  startUpdateLoop() {
    const update = () => {
      if (this.video && !this.video.paused) {
        this.currentTime = this.video.currentTime;
        this.notifyListeners({ type: 'timeUpdate', currentTime: this.currentTime });
      }
      this.updateLoop = requestAnimationFrame(update);
    };
    this.updateLoop = requestAnimationFrame(update);
  }

  /**
   * Stop update loop
   */
  stopUpdateLoop() {
    if (this.updateLoop) {
      cancelAnimationFrame(this.updateLoop);
      this.updateLoop = null;
    }
  }

  /**
   * Event Handlers
   */
  handleTimeUpdate() {
    this.currentTime = this.video.currentTime;
    this.notifyListeners({ type: 'timeUpdate', currentTime: this.currentTime });
  }

  handleDurationChange() {
    this.duration = this.video.duration;
    this.utils.log('PlayerController: Duration changed', this.duration);
    this.notifyListeners({ type: 'durationChange', duration: this.duration });
  }

  handlePlay() {
    this.isPlaying = true;
    this.notifyListeners({ type: 'play' });
  }

  handlePause() {
    this.isPlaying = false;
    this.notifyListeners({ type: 'pause' });
  }

  handleRateChange() {
    this.playbackRate = this.video.playbackRate;
    this.utils.log('PlayerController: Rate changed', this.playbackRate);
    this.notifyListeners({ type: 'rateChange', playbackRate: this.playbackRate });
  }

  handleProgress() {
    this.bufferedRanges = this.utils.getBufferedRanges(this.video);
    this.notifyListeners({ type: 'progress', bufferedRanges: this.bufferedRanges });
  }

  handleLoadedMetadata() {
    this.duration = this.video.duration;
    this.utils.log('PlayerController: Metadata loaded', this.duration);
    this.applyPlaybackSpeed(); // Re-apply speed after metadata load
    this.notifyListeners({ type: 'metadataLoaded', duration: this.duration });
  }

  /**
   * Playback Controls
   */

  play() {
    if (this.video.paused) {
      this.video.play().catch(e => {
        this.utils.log('PlayerController: Play failed', e);
      });
    }
  }

  pause() {
    if (!this.video.paused) {
      this.video.pause();
    }
  }

  togglePlayPause() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  seek(time) {
    const clampedTime = this.utils.clamp(time, 0, this.duration);
    this.video.currentTime = clampedTime;
    this.currentTime = clampedTime;
    this.utils.log('PlayerController: Seek to', clampedTime);
  }

  seekRelative(deltaSeconds) {
    this.seek(this.currentTime + deltaSeconds);
  }

  setPlaybackRate(rate) {
    this.video.playbackRate = rate;
    this.playbackRate = rate;
    this.storage.setCurrentSpeed(rate);
    this.utils.log('PlayerController: Playback rate set to', rate);
  }

  /**
   * Apply saved playback speed from storage
   */
  applyPlaybackSpeed() {
    const speed = this.storage.getCurrentSpeed();
    if (speed && speed !== this.video.playbackRate) {
      this.setPlaybackRate(speed);
    }
  }

  /**
   * Scrubbing helpers
   */
  startScrubbing() {
    this.wasPlayingBeforeScrub = this.isPlaying;
    if (this.storage.get('pauseWhileScrubbing') && this.isPlaying) {
      this.pause();
    }
  }

  endScrubbing() {
    if (this.storage.get('pauseWhileScrubbing') && this.wasPlayingBeforeScrub) {
      this.play();
    }
  }

  /**
   * Get state
   */
  getState() {
    return {
      currentTime: this.currentTime,
      duration: this.duration,
      isPlaying: this.isPlaying,
      playbackRate: this.playbackRate,
      bufferedRanges: this.bufferedRanges
    };
  }

  /**
   * Check if video has valid duration
   */
  hasValidDuration() {
    return isFinite(this.duration) && this.duration > 0;
  }

  /**
   * Event listener management
   */
  addListener(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notifyListeners(event) {
    this.listeners.forEach(callback => {
      try {
        callback(event);
      } catch (e) {
        console.error('Error in player controller listener:', e);
      }
    });
  }

  /**
   * Cleanup
   */
  destroy() {
    this.utils.log('PlayerController: Destroying');

    // Stop update loop
    this.stopUpdateLoop();

    // Remove event listeners
    Object.entries(this.boundHandlers).forEach(([event, handler]) => {
      this.video.removeEventListener(event, handler);
    });

    this.listeners.clear();
    this.video = null;
  }
}

// Export
if (typeof window !== 'undefined') {
  window.PlayerController = PlayerController;
}
