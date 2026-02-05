/**
 * Storage module for managing extension settings
 */

const ReelsTimelineStorage = {
  // Default settings
  defaults: {
    enabled: true,
    pauseWhileScrubbing: true,
    seekStepSeconds: 10,
    defaultSpeed: 1,
    rememberSpeed: true,
    showBuffered: true,
    theme: 'auto', // auto, dark, light
    enableKeyboardShortcuts: true,
    debugMode: false,
    showPiPButton: true,
    showPlayPauseButton: true
  },

  // Current settings cache
  settings: null,

  // Change listeners
  listeners: new Set(),

  /**
   * Initialize storage and load settings
   */
  async init() {
    await this.load();
    this.setupChangeListener();
    this.applyDebugMode();
  },

  /**
   * Load settings from chrome.storage
   */
  async load() {
    return new Promise((resolve) => {
      chrome.storage.sync.get(this.defaults, (result) => {
        this.settings = { ...this.defaults, ...result };
        this.notifyListeners();
        resolve(this.settings);
      });
    });
  },

  /**
   * Save settings to chrome.storage
   */
  async save(newSettings) {
    this.settings = { ...this.settings, ...newSettings };
    return new Promise((resolve) => {
      chrome.storage.sync.set(this.settings, () => {
        this.notifyListeners();
        this.applyDebugMode();
        resolve(this.settings);
      });
    });
  },

  /**
   * Get a specific setting
   */
  get(key) {
    return this.settings ? this.settings[key] : this.defaults[key];
  },

  /**
   * Set a specific setting
   */
  async set(key, value) {
    await this.save({ [key]: value });
  },

  /**
   * Reset to defaults
   */
  async reset() {
    this.settings = { ...this.defaults };
    return new Promise((resolve) => {
      chrome.storage.sync.clear(() => {
        chrome.storage.sync.set(this.defaults, () => {
          this.notifyListeners();
          this.applyDebugMode();
          resolve(this.settings);
        });
      });
    });
  },

  /**
   * Add change listener
   */
  addListener(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  },

  /**
   * Notify all listeners of changes
   */
  notifyListeners() {
    this.listeners.forEach(callback => {
      try {
        callback(this.settings);
      } catch (e) {
        console.error('Error in storage listener:', e);
      }
    });
  },

  /**
   * Setup chrome.storage.onChanged listener
   */
  setupChangeListener() {
    chrome.storage.onChanged.addListener((changes, namespace) => {
      if (namespace === 'sync') {
        // Update local cache
        Object.keys(changes).forEach(key => {
          if (this.settings) {
            this.settings[key] = changes[key].newValue;
          }
        });
        this.notifyListeners();
        this.applyDebugMode();
      }
    });
  },

  /**
   * Apply debug mode setting
   */
  applyDebugMode() {
    window.REELS_TIMELINE_DEBUG = this.get('debugMode');
  },

  /**
   * Get current speed (from settings or session)
   */
  getCurrentSpeed() {
    // Check session storage for last used speed
    if (this.get('rememberSpeed')) {
      try {
        const lastSpeed = sessionStorage.getItem('reelsTimelineLastSpeed');
        if (lastSpeed) {
          return parseFloat(lastSpeed);
        }
      } catch (e) {
        // Session storage not available
      }
    }
    return this.get('defaultSpeed');
  },

  /**
   * Save current speed to session
   */
  setCurrentSpeed(speed) {
    try {
      sessionStorage.setItem('reelsTimelineLastSpeed', speed.toString());
    } catch (e) {
      // Session storage not available
    }
  }
};

// Export
if (typeof window !== 'undefined') {
  window.ReelsTimelineStorage = ReelsTimelineStorage;
}
