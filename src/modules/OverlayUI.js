/**
 * OverlayUI - Creates and manages the timeline overlay UI using Shadow DOM
 */

class OverlayUI {
  constructor(video, playerController) {
    this.video = video;
    this.player = playerController;
    this.storage = window.ReelsTimelineStorage;
    this.utils = window.ReelsTimelineUtils;

    this.container = null;
    this.shadowRoot = null;
    this.elements = {};

    this.isDragging = false;
    this.isHovering = false;
    this.speedMenuOpen = false;

    this.boundHandlers = {
      pointerDown: this.handlePointerDown.bind(this),
      pointerMove: this.handlePointerMove.bind(this),
      pointerUp: this.handlePointerUp.bind(this),
      mouseEnter: this.handleMouseEnter.bind(this),
      mouseLeave: this.handleMouseLeave.bind(this),
      speedClick: this.handleSpeedClick.bind(this),
      speedSelect: this.handleSpeedSelect.bind(this),
      documentClick: this.handleDocumentClick.bind(this)
    };
  }

  /**
   * Initialize UI
   */
  init() {
    this.utils.log('OverlayUI: Initializing');

    // Find video container
    const videoContainer = this.findVideoContainer();
    if (!videoContainer) {
      this.utils.log('OverlayUI: Could not find video container');
      return false;
    }

    // Create overlay container
    this.container = this.createContainer(videoContainer);

    // Create Shadow DOM
    this.shadowRoot = this.container.attachShadow({ mode: 'open' });

    // Create UI elements
    this.createUI();

    // Attach event listeners
    this.attachEventListeners();

    // Listen to player events
    this.player.addListener(this.handlePlayerEvent.bind(this));

    // Initial update
    this.updateUI();

    return true;
  }

  /**
   * Find the video container element
   */
  findVideoContainer() {
    let parent = this.video.parentElement;
    let depth = 0;

    // Traverse up to find suitable container
    while (parent && depth < 10) {
      const style = window.getComputedStyle(parent);
      const position = style.position;

      // Look for positioned container
      if (position === 'relative' || position === 'absolute' || position === 'fixed') {
        return parent;
      }

      parent = parent.parentElement;
      depth++;
    }

    // Fallback to video parent
    return this.video.parentElement;
  }

  /**
   * Create overlay container
   */
  createContainer(parent) {
    const container = document.createElement('div');
    container.id = this.utils.generateId();

    // Position above Instagram's native controls/description area
    // On reels feed, leave more space for creator name and follow button
    const path = window.location.pathname;
    const isReelsFeed = path.includes('/reels/');
    const bottomOffset = isReelsFeed ? '88px' : '10px';

    container.style.cssText = `
      position: absolute;
      bottom: ${bottomOffset};
      left: 50%;
      transform: translateX(-50%);
      width: calc(100% - 32px);
      max-width: 500px;
      z-index: 9999;
      pointer-events: none;
      user-select: none;
    `;

    parent.appendChild(container);
    return container;
  }

  /**
   * Create UI elements in Shadow DOM
   */
  createUI() {
    // Add styles
    const style = document.createElement('style');
    style.textContent = this.getStyles();
    this.shadowRoot.appendChild(style);

    // Create main wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'reels-timeline-wrapper';

    const showPiP = this.storage.get('showPiPButton');
    const showPlayPause = this.storage.get('showPlayPauseButton');

    wrapper.innerHTML = `
      <div class="reels-timeline-controls">
        ${showPlayPause ? '<button class="control-button play-pause-button" title="Play/Pause (K)"></button>' : ''}

        <div class="timeline-time current-time">0:00</div>

        <div class="timeline-container">
          <div class="timeline-bar">
            <div class="timeline-buffered"></div>
            <div class="timeline-progress"></div>
            <div class="timeline-thumb"></div>
          </div>
          <div class="timeline-tooltip">0:00</div>
        </div>

        <div class="timeline-time duration-time">0:00</div>

        <div class="controls-group">
          <div class="speed-control">
            <button class="speed-button">1x</button>
            <div class="speed-menu">
              <div class="speed-option" data-speed="0.25">0.25x</div>
              <div class="speed-option" data-speed="0.5">0.5x</div>
              <div class="speed-option" data-speed="0.75">0.75x</div>
              <div class="speed-option" data-speed="1">Normal</div>
              <div class="speed-option" data-speed="1.25">1.25x</div>
              <div class="speed-option" data-speed="1.5">1.5x</div>
              <div class="speed-option" data-speed="1.75">1.75x</div>
              <div class="speed-option" data-speed="2">2x</div>
            </div>
          </div>

          ${showPiP ? '<button class="control-button pip-button" title="Picture-in-Picture"><svg class="pip-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M19 7h-8v6h8V7zm2-4H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14z"/></svg></button>' : ''}
        </div>
      </div>
    `;

    this.shadowRoot.appendChild(wrapper);

    // Store element references
    this.elements = {
      wrapper,
      controls: wrapper.querySelector('.reels-timeline-controls'),
      currentTime: wrapper.querySelector('.current-time'),
      durationTime: wrapper.querySelector('.duration-time'),
      timelineContainer: wrapper.querySelector('.timeline-container'),
      timelineBar: wrapper.querySelector('.timeline-bar'),
      buffered: wrapper.querySelector('.timeline-buffered'),
      progress: wrapper.querySelector('.timeline-progress'),
      thumb: wrapper.querySelector('.timeline-thumb'),
      tooltip: wrapper.querySelector('.timeline-tooltip'),
      speedButton: wrapper.querySelector('.speed-button'),
      speedMenu: wrapper.querySelector('.speed-menu'),
      speedOptions: wrapper.querySelectorAll('.speed-option'),
      playPauseButton: wrapper.querySelector('.play-pause-button'),
      pipButton: wrapper.querySelector('.pip-button')
    };
  }

  /**
   * Get CSS styles for Shadow DOM
   */
  getStyles() {
    return `
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      .reels-timeline-wrapper {
        width: 100%;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        font-size: 14px;
      }

      .reels-timeline-controls {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 10px;
        background: rgba(0, 0, 0, 0.08);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border-radius: 8px;
        pointer-events: auto;
        transition: background 0.2s ease;
      }

      .reels-timeline-controls:hover {
        background: rgba(0, 0, 0, 0.2);
      }

      .timeline-time {
        color: rgba(255, 255, 255, 0.85);
        font-size: 11px;
        font-weight: 500;
        min-width: 40px;
        text-align: center;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
      }

      .timeline-container {
        flex: 1;
        position: relative;
        height: 20px;
        display: flex;
        align-items: center;
        cursor: pointer;
      }

      .timeline-bar {
        width: 100%;
        height: 3px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 3px;
        position: relative;
        transition: height 0.15s ease;
      }

      .timeline-container:hover .timeline-bar,
      .timeline-bar.dragging {
        height: 5px;
      }

      .timeline-buffered {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        background: rgba(255, 255, 255, 0.4);
        border-radius: 2px;
        width: 0;
      }

      .timeline-progress {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        background: rgba(255, 255, 255, 0.85);
        border-radius: 3px;
        width: 0;
        transition: width 0.05s linear;
        box-shadow: 0 0 4px rgba(255, 255, 255, 0.25);
      }

      .timeline-thumb {
        position: absolute;
        top: 50%;
        transform: translate(-50%, -50%);
        width: 12px;
        height: 12px;
        background: white;
        border-radius: 50%;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
        opacity: 0;
        transition: opacity 0.15s ease;
        pointer-events: none;
        left: 0;
      }

      .timeline-container:hover .timeline-thumb,
      .timeline-bar.dragging .timeline-thumb {
        opacity: 1;
      }

      .timeline-tooltip {
        position: absolute;
        bottom: calc(100% + 8px);
        left: 0;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 11px;
        font-weight: 500;
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.15s ease;
      }

      .timeline-container:hover .timeline-tooltip {
        opacity: 1;
      }

      .speed-control {
        position: relative;
      }

      .speed-button {
        background: rgba(255, 255, 255, 0.1);
        color: rgba(255, 255, 255, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 6px;
        padding: 4px 10px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.15s ease;
        outline: none;
      }

      .speed-button:hover {
        background: rgba(255, 255, 255, 0.2);
        border-color: rgba(255, 255, 255, 0.3);
      }

      .speed-button:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.5);
        outline-offset: 2px;
      }

      .speed-menu {
        position: absolute;
        bottom: calc(100% + 8px);
        right: 0;
        background: rgba(0, 0, 0, 0.95);
        backdrop-filter: blur(10px);
        border-radius: 6px;
        padding: 6px;
        min-width: 90px;
        opacity: 0;
        pointer-events: none;
        transform: translateY(4px);
        transition: all 0.2s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.7);
      }

      .speed-menu.open {
        opacity: 1;
        pointer-events: auto;
        transform: translateY(0);
      }

      .speed-option {
        color: white;
        padding: 6px 10px;
        cursor: pointer;
        border-radius: 4px;
        font-size: 12px;
        transition: background 0.15s ease;
      }

      .speed-option:hover {
        background: rgba(255, 255, 255, 0.15);
      }

      .speed-option.active {
        background: rgba(255, 255, 255, 0.2);
        color: white;
        font-weight: 600;
      }

      .controls-group {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .control-button {
        background: rgba(255, 255, 255, 0.1);
        color: rgba(255, 255, 255, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 6px;
        width: 30px;
        height: 26px;
        font-size: 11px;
        cursor: pointer;
        transition: all 0.15s ease;
        outline: none;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }

      .control-button:hover {
        background: rgba(255, 255, 255, 0.2);
        border-color: rgba(255, 255, 255, 0.3);
      }

      .control-button:active {
        transform: scale(0.95);
      }

      .control-button:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.5);
        outline-offset: 2px;
      }

      .play-pause-button {
        font-size: 10px;
      }

      .play-pause-button::before {
        content: '';
        display: inline-block;
        width: 0;
        height: 0;
        border-style: solid;
        border-width: 5px 0 5px 8px;
        border-color: transparent transparent transparent currentColor;
      }

      .play-pause-button.playing::before {
        content: '';
        width: 8px;
        height: 10px;
        border-style: solid;
        border-width: 0 2px;
        border-color: currentColor;
      }

      .pip-icon {
        width: 14px;
        height: 14px;
      }

      /* Hide when video doesn't have valid duration */
      .reels-timeline-wrapper.no-duration {
        display: none;
      }

      /* Animations */
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      .reels-timeline-wrapper {
        animation: fadeIn 0.2s ease;
      }
    `;
  }

  /**
   * Attach event listeners
   */
  attachEventListeners() {
    // Timeline interactions
    this.elements.timelineBar.addEventListener('pointerdown', this.boundHandlers.pointerDown);
    this.elements.timelineContainer.addEventListener('mouseenter', this.boundHandlers.mouseEnter);
    this.elements.timelineContainer.addEventListener('mouseleave', this.boundHandlers.mouseLeave);
    this.elements.timelineContainer.addEventListener('mousemove', this.updateTooltip.bind(this));

    // Speed control
    this.elements.speedButton.addEventListener('click', this.boundHandlers.speedClick);
    this.elements.speedOptions.forEach(option => {
      option.addEventListener('click', this.boundHandlers.speedSelect);
    });

    // Play/Pause button
    if (this.elements.playPauseButton) {
      this.elements.playPauseButton.addEventListener('click', this.handlePlayPauseClick.bind(this));
    }

    // PiP button
    if (this.elements.pipButton) {
      this.elements.pipButton.addEventListener('click', this.handlePiPClick.bind(this));
    }

    // Close menu on outside click
    document.addEventListener('click', this.boundHandlers.documentClick);
  }

  /**
   * Handle pointer down on timeline
   */
  handlePointerDown(e) {
    e.preventDefault();
    e.stopPropagation();

    this.isDragging = true;
    this.elements.timelineBar.classList.add('dragging');

    // Start scrubbing
    this.player.startScrubbing();

    // Seek to clicked position
    this.seekToPointer(e);

    // Add global listeners
    document.addEventListener('pointermove', this.boundHandlers.pointerMove);
    document.addEventListener('pointerup', this.boundHandlers.pointerUp);
  }

  /**
   * Handle pointer move (dragging)
   */
  handlePointerMove(e) {
    if (!this.isDragging) return;

    e.preventDefault();
    this.seekToPointer(e);
  }

  /**
   * Handle pointer up (end dragging)
   */
  handlePointerUp(e) {
    if (!this.isDragging) return;

    this.isDragging = false;
    this.elements.timelineBar.classList.remove('dragging');

    // End scrubbing
    this.player.endScrubbing();

    // Remove global listeners
    document.removeEventListener('pointermove', this.boundHandlers.pointerMove);
    document.removeEventListener('pointerup', this.boundHandlers.pointerUp);
  }

  /**
   * Seek to pointer position
   */
  seekToPointer(e) {
    const rect = this.elements.timelineBar.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = this.utils.clamp(x / rect.width, 0, 1);
    const time = ratio * this.player.duration;

    this.player.seek(time);
  }

  /**
   * Handle mouse enter timeline
   */
  handleMouseEnter() {
    this.isHovering = true;
  }

  /**
   * Handle mouse leave timeline
   */
  handleMouseLeave() {
    this.isHovering = false;
    this.elements.tooltip.style.opacity = '0';
  }

  /**
   * Update tooltip position and time
   */
  updateTooltip(e) {
    if (!this.isHovering) return;

    const rect = this.elements.timelineBar.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = this.utils.clamp(x / rect.width, 0, 1);
    const time = ratio * this.player.duration;

    this.elements.tooltip.textContent = this.utils.formatTime(time);
    this.elements.tooltip.style.left = `${ratio * 100}%`;
    this.elements.tooltip.style.opacity = '1';
  }

  /**
   * Handle speed button click
   */
  handleSpeedClick(e) {
    e.stopPropagation();
    this.speedMenuOpen = !this.speedMenuOpen;
    this.elements.speedMenu.classList.toggle('open', this.speedMenuOpen);
  }

  /**
   * Handle speed option select
   */
  handleSpeedSelect(e) {
    e.stopPropagation();
    const speed = parseFloat(e.target.dataset.speed);
    this.player.setPlaybackRate(speed);
    this.speedMenuOpen = false;
    this.elements.speedMenu.classList.remove('open');
    this.updateSpeedUI();
  }

  /**
   * Handle document click (close menu)
   */
  handleDocumentClick(e) {
    if (!this.speedMenuOpen) return;

    const path = e.composedPath();
    if (!path.includes(this.elements.speedButton) && !path.includes(this.elements.speedMenu)) {
      this.speedMenuOpen = false;
      this.elements.speedMenu.classList.remove('open');
    }
  }

  /**
   * Handle play/pause button click
   */
  handlePlayPauseClick(e) {
    e.stopPropagation();
    this.player.togglePlayPause();
    this.updatePlayPauseButton();
  }

  /**
   * Handle PiP button click
   */
  handlePiPClick(e) {
    e.stopPropagation();
    if (this.player.video && document.pictureInPictureEnabled) {
      if (document.pictureInPictureElement) {
        document.exitPictureInPicture().catch(err => {
          this.utils.log('PiP exit failed:', err);
        });
      } else {
        this.player.video.requestPictureInPicture().catch(err => {
          this.utils.log('PiP request failed:', err);
        });
      }
    }
  }

  /**
   * Update play/pause button icon
   */
  updatePlayPauseButton() {
    if (!this.elements.playPauseButton) return;

    const state = this.player.getState();
    if (state.isPlaying) {
      this.elements.playPauseButton.classList.add('playing');
      this.elements.playPauseButton.title = 'Pause (K)';
    } else {
      this.elements.playPauseButton.classList.remove('playing');
      this.elements.playPauseButton.title = 'Play (K)';
    }
  }

  /**
   * Handle player events
   */
  handlePlayerEvent(event) {
    switch (event.type) {
      case 'timeUpdate':
        this.updateProgress();
        break;
      case 'durationChange':
      case 'metadataLoaded':
        this.updateUI();
        break;
      case 'progress':
        this.updateBuffered();
        break;
      case 'rateChange':
        this.updateSpeedUI();
        break;
      case 'play':
      case 'pause':
        this.updatePlayPauseButton();
        break;
    }
  }

  /**
   * Update UI
   */
  updateUI() {
    const state = this.player.getState();

    // Check if duration is valid
    if (!this.player.hasValidDuration()) {
      this.elements.wrapper.classList.add('no-duration');
      return;
    } else {
      this.elements.wrapper.classList.remove('no-duration');
    }

    // Update times
    this.elements.currentTime.textContent = this.utils.formatTime(state.currentTime);
    this.elements.durationTime.textContent = this.utils.formatTime(state.duration);

    // Update progress
    this.updateProgress();

    // Update buffered
    this.updateBuffered();

    // Update speed
    this.updateSpeedUI();

    // Update play/pause button
    this.updatePlayPauseButton();
  }

  /**
   * Update progress bar
   */
  updateProgress() {
    const state = this.player.getState();
    if (!this.player.hasValidDuration()) return;

    const ratio = state.currentTime / state.duration;
    const percent = (ratio * 100).toFixed(2);

    this.elements.progress.style.width = `${percent}%`;
    this.elements.thumb.style.left = `${percent}%`;
    this.elements.currentTime.textContent = this.utils.formatTime(state.currentTime);
  }

  /**
   * Update buffered bar
   */
  updateBuffered() {
    if (!this.storage.get('showBuffered')) {
      this.elements.buffered.style.width = '0';
      return;
    }

    const state = this.player.getState();
    if (!this.player.hasValidDuration() || state.bufferedRanges.length === 0) {
      this.elements.buffered.style.width = '0';
      return;
    }

    // Show the furthest buffered point
    const furthest = Math.max(...state.bufferedRanges.map(r => r.end));
    const ratio = furthest / state.duration;
    const percent = (ratio * 100).toFixed(2);

    this.elements.buffered.style.width = `${percent}%`;
  }

  /**
   * Update speed UI
   */
  updateSpeedUI() {
    const state = this.player.getState();
    const speed = state.playbackRate;

    // Update button text
    if (speed === 1) {
      this.elements.speedButton.textContent = '1x';
    } else {
      this.elements.speedButton.textContent = `${speed}x`;
    }

    // Update active option
    this.elements.speedOptions.forEach(option => {
      const optionSpeed = parseFloat(option.dataset.speed);
      option.classList.toggle('active', optionSpeed === speed);
    });
  }

  /**
   * Cleanup
   */
  destroy() {
    this.utils.log('OverlayUI: Destroying');

    // Remove event listeners
    if (this.elements.timelineBar) {
      this.elements.timelineBar.removeEventListener('pointerdown', this.boundHandlers.pointerDown);
    }

    document.removeEventListener('pointermove', this.boundHandlers.pointerMove);
    document.removeEventListener('pointerup', this.boundHandlers.pointerUp);
    document.removeEventListener('click', this.boundHandlers.documentClick);

    // Remove container from DOM
    if (this.container && this.container.parentElement) {
      this.container.parentElement.removeChild(this.container);
    }

    this.container = null;
    this.shadowRoot = null;
    this.elements = {};
  }
}

// Export
if (typeof window !== 'undefined') {
  window.OverlayUI = OverlayUI;
}
