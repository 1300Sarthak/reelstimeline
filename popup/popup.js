/**
 * Popup Script - Settings UI for Instagram Reels Timeline Extension
 */

(function() {
  'use strict';

  // Default settings (must match Storage module)
  const DEFAULTS = {
    enabled: true,
    pauseWhileScrubbing: true,
    seekStepSeconds: 10,
    defaultSpeed: 1,
    rememberSpeed: true,
    showBuffered: true,
    theme: 'auto',
    enableKeyboardShortcuts: true,
    debugMode: false,
    showPiPButton: true,
    showPlayPauseButton: true
  };

  // UI elements
  const elements = {
    statusText: document.getElementById('statusText'),
    enabledToggle: document.getElementById('enabledToggle'),
    pauseScrubbingToggle: document.getElementById('pauseScrubbingToggle'),
    keyboardShortcutsToggle: document.getElementById('keyboardShortcutsToggle'),
    showBufferedToggle: document.getElementById('showBufferedToggle'),
    rememberSpeedToggle: document.getElementById('rememberSpeedToggle'),
    seekStepSelect: document.getElementById('seekStepSelect'),
    defaultSpeedSelect: document.getElementById('defaultSpeedSelect'),
    debugModeToggle: document.getElementById('debugModeToggle'),
    showPiPToggle: document.getElementById('showPiPToggle'),
    showPlayPauseToggle: document.getElementById('showPlayPauseToggle'),
    resetButton: document.getElementById('resetButton')
  };

  /**
   * Initialize popup
   */
  async function init() {
    // Load current settings
    await loadSettings();

    // Setup event listeners
    setupEventListeners();

    // Check Instagram tab status
    checkInstagramTab();
  }

  /**
   * Load settings from storage
   */
  async function loadSettings() {
    return new Promise((resolve) => {
      chrome.storage.sync.get(DEFAULTS, (settings) => {
        applySettings(settings);
        resolve();
      });
    });
  }

  /**
   * Apply settings to UI
   */
  function applySettings(settings) {
    elements.enabledToggle.checked = settings.enabled;
    elements.pauseScrubbingToggle.checked = settings.pauseWhileScrubbing;
    elements.keyboardShortcutsToggle.checked = settings.enableKeyboardShortcuts;
    elements.showBufferedToggle.checked = settings.showBuffered;
    elements.rememberSpeedToggle.checked = settings.rememberSpeed;
    elements.seekStepSelect.value = settings.seekStepSeconds;
    elements.defaultSpeedSelect.value = settings.defaultSpeed;
    elements.debugModeToggle.checked = settings.debugMode;
    elements.showPiPToggle.checked = settings.showPiPButton;
    elements.showPlayPauseToggle.checked = settings.showPlayPauseButton;

    // Update status indicator
    updateStatusIndicator(settings.enabled);
  }

  /**
   * Update status indicator
   */
  function updateStatusIndicator(enabled) {
    if (enabled) {
      elements.statusText.classList.remove('inactive');
      elements.statusText.textContent = 'Active';
    } else {
      elements.statusText.classList.add('inactive');
      elements.statusText.textContent = 'Disabled';
    }
  }

  /**
   * Save setting
   */
  function saveSetting(key, value) {
    chrome.storage.sync.set({ [key]: value }, () => {
      console.log(`Setting saved: ${key} = ${value}`);
    });
  }

  /**
   * Setup event listeners
   */
  function setupEventListeners() {
    // Toggle switches
    elements.enabledToggle.addEventListener('change', (e) => {
      saveSetting('enabled', e.target.checked);
      updateStatusIndicator(e.target.checked);
    });

    elements.pauseScrubbingToggle.addEventListener('change', (e) => {
      saveSetting('pauseWhileScrubbing', e.target.checked);
    });

    elements.keyboardShortcutsToggle.addEventListener('change', (e) => {
      saveSetting('enableKeyboardShortcuts', e.target.checked);
    });

    elements.showBufferedToggle.addEventListener('change', (e) => {
      saveSetting('showBuffered', e.target.checked);
    });

    elements.rememberSpeedToggle.addEventListener('change', (e) => {
      saveSetting('rememberSpeed', e.target.checked);
    });

    elements.debugModeToggle.addEventListener('change', (e) => {
      saveSetting('debugMode', e.target.checked);
    });

    elements.showPiPToggle.addEventListener('change', (e) => {
      saveSetting('showPiPButton', e.target.checked);
    });

    elements.showPlayPauseToggle.addEventListener('change', (e) => {
      saveSetting('showPlayPauseButton', e.target.checked);
    });

    // Select inputs
    elements.seekStepSelect.addEventListener('change', (e) => {
      saveSetting('seekStepSeconds', parseInt(e.target.value, 10));
    });

    elements.defaultSpeedSelect.addEventListener('change', (e) => {
      saveSetting('defaultSpeed', parseFloat(e.target.value));
    });

    // Reset button
    elements.resetButton.addEventListener('click', async () => {
      if (confirm('Reset all settings to defaults?')) {
        await resetSettings();
      }
    });

    // Listen for storage changes from other tabs
    chrome.storage.onChanged.addListener((changes, namespace) => {
      if (namespace === 'sync') {
        loadSettings();
      }
    });
  }

  /**
   * Reset all settings to defaults
   */
  async function resetSettings() {
    return new Promise((resolve) => {
      chrome.storage.sync.clear(() => {
        chrome.storage.sync.set(DEFAULTS, () => {
          applySettings(DEFAULTS);
          showNotification('Settings reset to defaults');
          resolve();
        });
      });
    });
  }

  /**
   * Check if currently on Instagram tab
   */
  function checkInstagramTab() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        const url = tabs[0].url || '';
        const isInstagram = url.includes('instagram.com');

        if (!isInstagram) {
          elements.statusText.textContent = 'Open Instagram';
          elements.statusText.classList.add('inactive');
        }
      }
    });
  }

  /**
   * Show notification (simple visual feedback)
   */
  function showNotification(message) {
    // Create temporary notification
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      z-index: 10000;
      animation: slideUp 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Remove after 2 seconds
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transition = 'opacity 0.3s ease';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 2000);
  }

  // Initialize on load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
