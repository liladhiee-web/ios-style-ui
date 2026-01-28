/**
 * iOS Style UI - A comprehensive iOS-style UI library for web applications
 * @version 1.0.0
 * @author Your Name
 * @license MIT
 */

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.iOSUI = factory());
})(this, (function () {
  'use strict';

  // ============================================
  // CONFIGURATION & CONSTANTS
  // ============================================
  
  const CONFIG = {
    prefix: 'ios-ui',
    animationDuration: 300,
    hapticFeedback: true,
    theme: 'auto' // 'light', 'dark', 'auto'
  };

  // iOS System Colors
  const COLORS = {
    light: {
      primary: '#007AFF',
      secondary: '#5856D6',
      success: '#34C759',
      warning: '#FF9500',
      danger: '#FF3B30',
      background: '#F2F2F7',
      surface: '#FFFFFF',
      surfaceSecondary: '#F2F2F7',
      text: '#000000',
      textSecondary: '#8E8E93',
      separator: '#C6C6C8',
      fill: '#E5E5EA',
      overlay: 'rgba(0, 0, 0, 0.4)'
    },
    dark: {
      primary: '#0A84FF',
      secondary: '#5E5CE6',
      success: '#30D158',
      warning: '#FF9F0A',
      danger: '#FF453A',
      background: '#000000',
      surface: '#1C1C1E',
      surfaceSecondary: '#2C2C2E',
      text: '#FFFFFF',
      textSecondary: '#8E8E93',
      separator: '#38383A',
      fill: '#3A3A3C',
      overlay: 'rgba(0, 0, 0, 0.6)'
    }
  };

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================

  const Utils = {
    // Generate unique ID
    generateId: () => `${CONFIG.prefix}-${Math.random().toString(36).substr(2, 9)}`,
    
    // Detect dark mode
    isDarkMode: () => {
      if (CONFIG.theme === 'dark') return true;
      if (CONFIG.theme === 'light') return false;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    },
    
    // Get current theme colors
    getColors: () => Utils.isDarkMode() ? COLORS.dark : COLORS.light,
    
    // Create element with attributes
    createElement: (tag, attributes = {}, children = []) => {
      const element = document.createElement(tag);
      Object.entries(attributes).forEach(([key, value]) => {
        if (key === 'className') element.className = value;
        else if (key === 'innerHTML') element.innerHTML = value;
        else if (key === 'textContent') element.textContent = value;
        else if (key.startsWith('on')) element.addEventListener(key.slice(2).toLowerCase(), value);
        else element.setAttribute(key, value);
      });
      children.forEach(child => {
        if (typeof child === 'string') element.appendChild(document.createTextNode(child));
        else if (child) element.appendChild(child);
      });
      return element;
    },
    
    // Animate element
    animate: (element, keyframes, options = {}) => {
      return element.animate(keyframes, {
        duration: CONFIG.animationDuration,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        fill: 'forwards',
        ...options
      });
    },
    
    // Haptic feedback simulation
    haptic: (type = 'light') => {
      if (!CONFIG.hapticFeedback) return;
      if (navigator.vibrate) {
        const patterns = {
          light: [10],
          medium: [20],
          heavy: [30],
          success: [10, 50, 20],
          warning: [20, 30, 20],
          error: [30, 50, 30, 50, 30]
        };
        navigator.vibrate(patterns[type] || patterns.light);
      }
    },
    
    // Debounce function
    debounce: (func, wait) => {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    }
  };

  // ============================================
  // STYLE INJECTION
  // ============================================

  const Styles = {
    injected: false,
    
    inject: () => {
      if (Styles.injected) return;
      
      const colors = Utils.getColors();
      const style = document.createElement('style');
      style.id = `${CONFIG.prefix}-styles`;
      style.textContent = `
        /* ==================== BASE STYLES ==================== */
        
        .${CONFIG.prefix}-root {
          font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          box-sizing: border-box;
        }
        
        .${CONFIG.prefix}-root *, 
        .${CONFIG.prefix}-root *::before, 
        .${CONFIG.prefix}-root *::after {
          box-sizing: inherit;
        }

        /* ==================== BUTTONS ==================== */
        
        .${CONFIG.prefix}-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 24px;
          border: none;
          border-radius: 12px;
          font-size: 17px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          -webkit-tap-highlight-color: transparent;
          user-select: none;
          position: relative;
          overflow: hidden;
        }
        
        .${CONFIG.prefix}-button:active {
          transform: scale(0.97);
        }
        
        .${CONFIG.prefix}-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }
        
        .${CONFIG.prefix}-button-primary {
          background: var(--ios-primary, #007AFF);
          color: white;
        }
        
        .${CONFIG.prefix}-button-secondary {
          background: var(--ios-fill, #E5E5EA);
          color: var(--ios-primary, #007AFF);
        }
        
        .${CONFIG.prefix}-button-destructive {
          background: var(--ios-danger, #FF3B30);
          color: white;
        }
        
        .${CONFIG.prefix}-button-outline {
          background: transparent;
          color: var(--ios-primary, #007AFF);
          border: 2px solid var(--ios-primary, #007AFF);
        }
        
        .${CONFIG.prefix}-button-text {
          background: transparent;
          color: var(--ios-primary, #007AFF);
          padding: 8px 16px;
        }
        
        .${CONFIG.prefix}-button-small {
          padding: 8px 16px;
          font-size: 14px;
          border-radius: 8px;
        }
        
        .${CONFIG.prefix}-button-large {
          padding: 16px 32px;
          font-size: 20px;
          border-radius: 16px;
        }
        
        .${CONFIG.prefix}-button-rounded {
          border-radius: 50px;
        }
        
        .${CONFIG.prefix}-button-block {
          width: 100%;
        }
        
        .${CONFIG.prefix}-button-icon {
          width: 44px;
          height: 44px;
          padding: 0;
          border-radius: 50%;
        }
        
        .${CONFIG.prefix}-button-ripple {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.4);
          transform: scale(0);
          animation: ${CONFIG.prefix}-ripple 0.6s linear;
          pointer-events: none;
        }
        
        @keyframes ${CONFIG.prefix}-ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }

        /* ==================== NAVIGATION BAR ==================== */
        
        .${CONFIG.prefix}-navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 44px;
          padding: 0 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: var(--ios-surface, #FFFFFF);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 0.5px solid var(--ios-separator, #C6C6C8);
          z-index: 1000;
        }
        
        .${CONFIG.prefix}-navbar-transparent {
          background: rgba(255, 255, 255, 0.8);
        }
        
        .${CONFIG.prefix}-navbar-title {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          font-size: 17px;
          font-weight: 600;
          color: var(--ios-text, #000000);
        }
        
        .${CONFIG.prefix}-navbar-large-title {
          font-size: 34px;
          font-weight: 700;
          padding: 0 16px;
          margin-top: 44px;
          margin-bottom: 8px;
          color: var(--ios-text, #000000);
        }
        
        .${CONFIG.prefix}-navbar-button {
          background: none;
          border: none;
          color: var(--ios-primary, #007AFF);
          font-size: 17px;
          cursor: pointer;
          padding: 8px;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        /* ==================== TAB BAR ==================== */
        
        .${CONFIG.prefix}-tabbar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          height: 83px;
          padding-bottom: 34px;
          display: flex;
          align-items: flex-start;
          justify-content: space-around;
          background: var(--ios-surface, #FFFFFF);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-top: 0.5px solid var(--ios-separator, #C6C6C8);
          z-index: 1000;
        }
        
        .${CONFIG.prefix}-tabbar-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 6px 0;
          background: none;
          border: none;
          cursor: pointer;
          min-width: 64px;
          color: var(--ios-text-secondary, #8E8E93);
          transition: color 0.2s ease;
        }
        
        .${CONFIG.prefix}-tabbar-item-active {
          color: var(--ios-primary, #007AFF);
        }
        
        .${CONFIG.prefix}-tabbar-icon {
          font-size: 24px;
          line-height: 1;
        }
        
        .${CONFIG.prefix}-tabbar-label {
          font-size: 10px;
          font-weight: 500;
        }
        
        .${CONFIG.prefix}-tabbar-badge {
          position: absolute;
          top: 0;
          right: 50%;
          transform: translateX(12px);
          min-width: 18px;
          height: 18px;
          padding: 0 5px;
          border-radius: 9px;
          background: var(--ios-danger, #FF3B30);
          color: white;
          font-size: 12px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* ==================== SWITCH / TOGGLE ==================== */
        
        .${CONFIG.prefix}-switch {
          position: relative;
          width: 51px;
          height: 31px;
          background: var(--ios-fill, #E5E5EA);
          border-radius: 31px;
          cursor: pointer;
          transition: background 0.3s ease;
          -webkit-tap-highlight-color: transparent;
        }
        
        .${CONFIG.prefix}-switch-on {
          background: var(--ios-success, #34C759);
        }
        
        .${CONFIG.prefix}-switch-thumb {
          position: absolute;
          top: 2px;
          left: 2px;
          width: 27px;
          height: 27px;
          background: white;
          border-radius: 50%;
          box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15), 0 1px 1px rgba(0, 0, 0, 0.16);
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .${CONFIG.prefix}-switch-on .${CONFIG.prefix}-switch-thumb {
          transform: translateX(20px);
        }
        
        .${CONFIG.prefix}-switch-disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* ==================== SEGMENTED CONTROL ==================== */
        
        .${CONFIG.prefix}-segmented {
          display: inline-flex;
          background: var(--ios-fill, #E5E5EA);
          border-radius: 9px;
          padding: 2px;
          position: relative;
        }
        
        .${CONFIG.prefix}-segmented-item {
          position: relative;
          padding: 7px 16px;
          font-size: 13px;
          font-weight: 600;
          color: var(--ios-text, #000000);
          background: none;
          border: none;
          cursor: pointer;
          z-index: 1;
          transition: color 0.2s ease;
          min-width: 80px;
          text-align: center;
        }
        
        .${CONFIG.prefix}-segmented-slider {
          position: absolute;
          top: 2px;
          bottom: 2px;
          background: white;
          border-radius: 7px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: left 0.2s cubic-bezier(0.4, 0, 0.2, 1), width 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* ==================== CARD ==================== */
        
        .${CONFIG.prefix}-card {
          background: var(--ios-surface, #FFFFFF);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }
        
        .${CONFIG.prefix}-card-inset {
          margin: 0 16px;
        }
        
        .${CONFIG.prefix}-card-header {
          padding: 16px;
          border-bottom: 0.5px solid var(--ios-separator, #C6C6C8);
        }
        
        .${CONFIG.prefix}-card-body {
          padding: 16px;
        }
        
        .${CONFIG.prefix}-card-footer {
          padding: 16px;
          border-top: 0.5px solid var(--ios-separator, #C6C6C8);
        }
        
        .${CONFIG.prefix}-card-image {
          width: 100%;
          height: auto;
          display: block;
        }

        /* ==================== LIST / TABLE VIEW ==================== */
        
        .${CONFIG.prefix}-list {
          background: var(--ios-surface, #FFFFFF);
          list-style: none;
          margin: 0;
          padding: 0;
        }
        
        .${CONFIG.prefix}-list-inset {
          margin: 0 16px;
          border-radius: 12px;
          overflow: hidden;
        }
        
        .${CONFIG.prefix}-list-header {
          padding: 8px 16px;
          font-size: 13px;
          font-weight: 400;
          color: var(--ios-text-secondary, #8E8E93);
          text-transform: uppercase;
          background: var(--ios-background, #F2F2F7);
        }
        
        .${CONFIG.prefix}-list-item {
          display: flex;
          align-items: center;
          padding: 12px 16px;
          min-height: 44px;
          background: var(--ios-surface, #FFFFFF);
          border-bottom: 0.5px solid var(--ios-separator, #C6C6C8);
          cursor: pointer;
          transition: background 0.2s ease;
        }
        
        .${CONFIG.prefix}-list-item:last-child {
          border-bottom: none;
        }
        
        .${CONFIG.prefix}-list-item:active {
          background: var(--ios-fill, #E5E5EA);
        }
        
        .${CONFIG.prefix}-list-item-icon {
          width: 29px;
          height: 29px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 12px;
          font-size: 16px;
          color: white;
        }
        
        .${CONFIG.prefix}-list-item-content {
          flex: 1;
          min-width: 0;
        }
        
        .${CONFIG.prefix}-list-item-title {
          font-size: 17px;
          color: var(--ios-text, #000000);
        }
        
        .${CONFIG.prefix}-list-item-subtitle {
          font-size: 14px;
          color: var(--ios-text-secondary, #8E8E93);
          margin-top: 2px;
        }
        
        .${CONFIG.prefix}-list-item-value {
          font-size: 17px;
          color: var(--ios-text-secondary, #8E8E93);
          margin-left: 8px;
        }
        
        .${CONFIG.prefix}-list-item-chevron {
          margin-left: 8px;
          color: var(--ios-text-secondary, #8E8E93);
          font-size: 14px;
        }
        
        .${CONFIG.prefix}-list-item-chevron::after {
          content: '›';
          font-weight: 600;
        }

        /* ==================== SEARCH BAR ==================== */
        
        .${CONFIG.prefix}-searchbar {
          position: relative;
          padding: 8px 16px;
          background: var(--ios-background, #F2F2F7);
        }
        
        .${CONFIG.prefix}-searchbar-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          background: var(--ios-fill, #E5E5EA);
          border-radius: 10px;
          padding: 8px 12px;
        }
        
        .${CONFIG.prefix}-searchbar-icon {
          color: var(--ios-text-secondary, #8E8E93);
          margin-right: 8px;
          font-size: 16px;
        }
        
        .${CONFIG.prefix}-searchbar-input {
          flex: 1;
          border: none;
          background: none;
          font-size: 17px;
          color: var(--ios-text, #000000);
          outline: none;
        }
        
        .${CONFIG.prefix}-searchbar-input::placeholder {
          color: var(--ios-text-secondary, #8E8E93);
        }
        
        .${CONFIG.prefix}-searchbar-clear {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--ios-text-secondary, #8E8E93);
          border: none;
          color: white;
          font-size: 12px;
          cursor: pointer;
          display: none;
          align-items: center;
          justify-content: center;
        }
        
        .${CONFIG.prefix}-searchbar-clear-visible {
          display: flex;
        }
        
        .${CONFIG.prefix}-searchbar-cancel {
          margin-left: 12px;
          background: none;
          border: none;
          color: var(--ios-primary, #007AFF);
          font-size: 17px;
          cursor: pointer;
          white-space: nowrap;
        }

        /* ==================== INPUT / TEXT FIELD ==================== */
        
        .${CONFIG.prefix}-input-group {
          margin-bottom: 16px;
        }
        
        .${CONFIG.prefix}-input-label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: var(--ios-text-secondary, #8E8E93);
          margin-bottom: 8px;
          padding-left: 4px;
        }
        
        .${CONFIG.prefix}-input {
          width: 100%;
          padding: 12px 16px;
          font-size: 17px;
          color: var(--ios-text, #000000);
          background: var(--ios-surface, #FFFFFF);
          border: 1px solid var(--ios-separator, #C6C6C8);
          border-radius: 12px;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        
        .${CONFIG.prefix}-input:focus {
          border-color: var(--ios-primary, #007AFF);
          box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.2);
        }
        
        .${CONFIG.prefix}-input-error {
          border-color: var(--ios-danger, #FF3B30);
        }
        
        .${CONFIG.prefix}-input-error:focus {
          box-shadow: 0 0 0 3px rgba(255, 59, 48, 0.2);
        }
        
        .${CONFIG.prefix}-input-helper {
          font-size: 13px;
          color: var(--ios-text-secondary, #8E8E93);
          margin-top: 6px;
          padding-left: 4px;
        }
        
        .${CONFIG.prefix}-input-helper-error {
          color: var(--ios-danger, #FF3B30);
        }
        
        .${CONFIG.prefix}-textarea {
          min-height: 100px;
          resize: vertical;
        }

        /* ==================== SLIDER ==================== */
        
        .${CONFIG.prefix}-slider {
          width: 100%;
          height: 28px;
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          cursor: pointer;
        }
        
        .${CONFIG.prefix}-slider::-webkit-slider-runnable-track {
          height: 4px;
          background: var(--ios-fill, #E5E5EA);
          border-radius: 2px;
        }
        
        .${CONFIG.prefix}-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 28px;
          height: 28px;
          background: white;
          border-radius: 50%;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
          margin-top: -12px;
          cursor: pointer;
        }
        
        .${CONFIG.prefix}-slider::-moz-range-track {
          height: 4px;
          background: var(--ios-fill, #E5E5EA);
          border-radius: 2px;
          border: none;
        }
        
        .${CONFIG.prefix}-slider::-moz-range-thumb {
          width: 28px;
          height: 28px;
          background: white;
          border-radius: 50%;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
          border: none;
          cursor: pointer;
        }

        /* ==================== BADGE ==================== */
        
        .${CONFIG.prefix}-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 2px 8px;
          font-size: 12px;
          font-weight: 600;
          border-radius: 10px;
          color: white;
          background: var(--ios-primary, #007AFF);
        }
        
        .${CONFIG.prefix}-badge-danger {
          background: var(--ios-danger, #FF3B30);
        }
        
        .${CONFIG.prefix}-badge-success {
          background: var(--ios-success, #34C759);
        }
        
        .${CONFIG.prefix}-badge-warning {
          background: var(--ios-warning, #FF9500);
        }
        
        .${CONFIG.prefix}-badge-dot {
          width: 8px;
          height: 8px;
          padding: 0;
          border-radius: 50%;
        }

        /* ==================== LOADING / SPINNER ==================== */
        
        .${CONFIG.prefix}-spinner {
          width: 20px;
          height: 20px;
          border: 2px solid var(--ios-fill, #E5E5EA);
          border-top-color: var(--ios-primary, #007AFF);
          border-radius: 50%;
          animation: ${CONFIG.prefix}-spin 0.8s linear infinite;
        }
        
        .${CONFIG.prefix}-spinner-large {
          width: 40px;
          height: 40px;
          border-width: 3px;
        }
        
        @keyframes ${CONFIG.prefix}-spin {
          to {
            transform: rotate(360deg);
          }
        }
        
        .${CONFIG.prefix}-loading-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--ios-overlay, rgba(0, 0, 0, 0.4));
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }
        
        .${CONFIG.prefix}-loading-box {
          background: var(--ios-surface, #FFFFFF);
          padding: 24px;
          border-radius: 14px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        
        .${CONFIG.prefix}-loading-text {
          font-size: 15px;
          color: var(--ios-text, #000000);
        }

        /* ==================== ALERT ==================== */
        
        .${CONFIG.prefix}-alert-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--ios-overlay, rgba(0, 0, 0, 0.4));
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          animation: ${CONFIG.prefix}-fade-in 0.2s ease;
        }
        
        .${CONFIG.prefix}-alert {
          width: 270px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-radius: 14px;
          overflow: hidden;
          animation: ${CONFIG.prefix}-scale-in 0.2s ease;
        }
        
        .${CONFIG.prefix}-alert-content {
          padding: 20px 16px;
          text-align: center;
        }
        
        .${CONFIG.prefix}-alert-title {
          font-size: 17px;
          font-weight: 600;
          color: #000000;
          margin-bottom: 4px;
        }
        
        .${CONFIG.prefix}-alert-message {
          font-size: 13px;
          color: #666666;
          line-height: 1.4;
        }
        
        .${CONFIG.prefix}-alert-input {
          width: 100%;
          padding: 8px 12px;
          margin-top: 12px;
          border: 1px solid #C6C6C8;
          border-radius: 8px;
          font-size: 15px;
          outline: none;
        }
        
        .${CONFIG.prefix}-alert-buttons {
          display: flex;
          border-top: 0.5px solid #C6C6C8;
        }
        
        .${CONFIG.prefix}-alert-buttons-vertical {
          flex-direction: column;
        }
        
        .${CONFIG.prefix}-alert-button {
          flex: 1;
          padding: 12px;
          font-size: 17px;
          background: none;
          border: none;
          cursor: pointer;
          color: #007AFF;
          transition: background 0.2s ease;
        }
        
        .${CONFIG.prefix}-alert-button:not(:last-child) {
          border-right: 0.5px solid #C6C6C8;
        }
        
        .${CONFIG.prefix}-alert-buttons-vertical .${CONFIG.prefix}-alert-button:not(:last-child) {
          border-right: none;
          border-bottom: 0.5px solid #C6C6C8;
        }
        
        .${CONFIG.prefix}-alert-button:active {
          background: rgba(0, 0, 0, 0.05);
        }
        
        .${CONFIG.prefix}-alert-button-default {
          font-weight: 600;
        }
        
        .${CONFIG.prefix}-alert-button-destructive {
          color: #FF3B30;
        }
        
        .${CONFIG.prefix}-alert-button-cancel {
          font-weight: 600;
        }

        /* ==================== ACTION SHEET ==================== */
        
        .${CONFIG.prefix}-action-sheet-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--ios-overlay, rgba(0, 0, 0, 0.4));
          z-index: 10000;
          animation: ${CONFIG.prefix}-fade-in 0.2s ease;
        }
        
        .${CONFIG.prefix}-action-sheet {
          position: fixed;
          bottom: 0;
          left: 8px;
          right: 8px;
          margin-bottom: max(8px, env(safe-area-inset-bottom));
          animation: ${CONFIG.prefix}-slide-up 0.3s ease;
        }
        
        .${CONFIG.prefix}-action-sheet-group {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-radius: 14px;
          overflow: hidden;
          margin-bottom: 8px;
        }
        
        .${CONFIG.prefix}-action-sheet-title {
          padding: 16px;
          text-align: center;
          font-size: 13px;
          color: #8E8E93;
          border-bottom: 0.5px solid #C6C6C8;
        }
        
        .${CONFIG.prefix}-action-sheet-message {
          font-size: 13px;
          color: #8E8E93;
        }
        
        .${CONFIG.prefix}-action-sheet-button {
          width: 100%;
          padding: 18px;
          font-size: 20px;
          background: none;
          border: none;
          cursor: pointer;
          color: #007AFF;
          text-align: center;
          border-top: 0.5px solid #C6C6C8;
          transition: background 0.2s ease;
        }
        
        .${CONFIG.prefix}-action-sheet-button:first-child {
          border-top: none;
        }
        
        .${CONFIG.prefix}-action-sheet-button:active {
          background: rgba(0, 0, 0, 0.05);
        }
        
        .${CONFIG.prefix}-action-sheet-button-destructive {
          color: #FF3B30;
        }
        
        .${CONFIG.prefix}-action-sheet-cancel {
          font-weight: 600;
        }

        /* ==================== MODAL / SHEET ==================== */
        
        .${CONFIG.prefix}-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--ios-overlay, rgba(0, 0, 0, 0.4));
          z-index: 10000;
          animation: ${CONFIG.prefix}-fade-in 0.3s ease;
        }
        
        .${CONFIG.prefix}-modal {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 90%;
          max-width: 500px;
          max-height: 90vh;
          background: var(--ios-surface, #FFFFFF);
          border-radius: 14px;
          overflow: hidden;
          animation: ${CONFIG.prefix}-scale-in 0.3s ease;
        }
        
        .${CONFIG.prefix}-modal-fullscreen {
          width: 100%;
          height: 100%;
          max-width: none;
          max-height: none;
          border-radius: 0;
        }
        
        .${CONFIG.prefix}-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px;
          border-bottom: 0.5px solid var(--ios-separator, #C6C6C8);
        }
        
        .${CONFIG.prefix}-modal-title {
          font-size: 17px;
          font-weight: 600;
          color: var(--ios-text, #000000);
          flex: 1;
          text-align: center;
        }
        
        .${CONFIG.prefix}-modal-close {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: var(--ios-fill, #E5E5EA);
          border: none;
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--ios-text-secondary, #8E8E93);
        }
        
        .${CONFIG.prefix}-modal-body {
          padding: 16px;
          overflow-y: auto;
          max-height: calc(90vh - 100px);
        }
        
        .${CONFIG.prefix}-modal-footer {
          padding: 16px;
          border-top: 0.5px solid var(--ios-separator, #C6C6C8);
          display: flex;
          gap: 8px;
          justify-content: flex-end;
        }
        
        /* Bottom Sheet */
        .${CONFIG.prefix}-sheet {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          max-height: 90vh;
          background: var(--ios-surface, #FFFFFF);
          border-radius: 14px 14px 0 0;
          animation: ${CONFIG.prefix}-slide-up 0.3s ease;
        }
        
        .${CONFIG.prefix}-sheet-handle {
          width: 36px;
          height: 5px;
          background: var(--ios-fill, #E5E5EA);
          border-radius: 3px;
          margin: 8px auto;
        }

        /* ==================== TOAST ==================== */
        
        .${CONFIG.prefix}-toast {
          position: fixed;
          top: 60px;
          left: 50%;
          transform: translateX(-50%);
          padding: 12px 24px;
          background: rgba(0, 0, 0, 0.8);
          color: white;
          border-radius: 100px;
          font-size: 15px;
          font-weight: 500;
          z-index: 10001;
          animation: ${CONFIG.prefix}-toast-in 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .${CONFIG.prefix}-toast-success {
          background: var(--ios-success, #34C759);
        }
        
        .${CONFIG.prefix}-toast-error {
          background: var(--ios-danger, #FF3B30);
        }
        
        .${CONFIG.prefix}-toast-warning {
          background: var(--ios-warning, #FF9500);
        }
        
        @keyframes ${CONFIG.prefix}-toast-in {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }
        
        @keyframes ${CONFIG.prefix}-toast-out {
          from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
          to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
          }
        }

        /* ==================== PROGRESS BAR ==================== */
        
        .${CONFIG.prefix}-progress {
          width: 100%;
          height: 4px;
          background: var(--ios-fill, #E5E5EA);
          border-radius: 2px;
          overflow: hidden;
        }
        
        .${CONFIG.prefix}-progress-bar {
          height: 100%;
          background: var(--ios-primary, #007AFF);
          border-radius: 2px;
          transition: width 0.3s ease;
        }
        
        .${CONFIG.prefix}-progress-indeterminate .${CONFIG.prefix}-progress-bar {
          width: 30%;
          animation: ${CONFIG.prefix}-progress-indeterminate 1.5s ease-in-out infinite;
        }
        
        @keyframes ${CONFIG.prefix}-progress-indeterminate {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(400%);
          }
        }

        /* ==================== CHECKBOX & RADIO ==================== */
        
        .${CONFIG.prefix}-checkbox {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }
        
        .${CONFIG.prefix}-checkbox-input {
          display: none;
        }
        
        .${CONFIG.prefix}-checkbox-box {
          width: 22px;
          height: 22px;
          border: 2px solid var(--ios-separator, #C6C6C8);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        
        .${CONFIG.prefix}-checkbox-input:checked + .${CONFIG.prefix}-checkbox-box {
          background: var(--ios-primary, #007AFF);
          border-color: var(--ios-primary, #007AFF);
        }
        
        .${CONFIG.prefix}-checkbox-checkmark {
          color: white;
          font-size: 14px;
          font-weight: bold;
          opacity: 0;
          transform: scale(0.5);
          transition: all 0.2s ease;
        }
        
        .${CONFIG.prefix}-checkbox-input:checked + .${CONFIG.prefix}-checkbox-box .${CONFIG.prefix}-checkbox-checkmark {
          opacity: 1;
          transform: scale(1);
        }
        
        .${CONFIG.prefix}-checkbox-label {
          font-size: 17px;
          color: var(--ios-text, #000000);
        }
        
        .${CONFIG.prefix}-radio-box {
          border-radius: 50%;
        }
        
        .${CONFIG.prefix}-radio-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: white;
          opacity: 0;
          transform: scale(0.5);
          transition: all 0.2s ease;
        }
        
        .${CONFIG.prefix}-checkbox-input:checked + .${CONFIG.prefix}-radio-box .${CONFIG.prefix}-radio-dot {
          opacity: 1;
          transform: scale(1);
        }

        /* ==================== STEPPER ==================== */
        
        .${CONFIG.prefix}-stepper {
          display: inline-flex;
          align-items: center;
          background: var(--ios-fill, #E5E5EA);
          border-radius: 9px;
          overflow: hidden;
        }
        
        .${CONFIG.prefix}-stepper-button {
          width: 44px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 22px;
          color: var(--ios-primary, #007AFF);
          transition: background 0.2s ease;
        }
        
        .${CONFIG.prefix}-stepper-button:active {
          background: rgba(0, 0, 0, 0.1);
        }
        
        .${CONFIG.prefix}-stepper-button:disabled {
          color: var(--ios-text-secondary, #8E8E93);
          cursor: not-allowed;
        }
        
        .${CONFIG.prefix}-stepper-divider {
          width: 1px;
          height: 22px;
          background: var(--ios-separator, #C6C6C8);
        }
        
        .${CONFIG.prefix}-stepper-value {
          min-width: 44px;
          text-align: center;
          font-size: 17px;
          font-weight: 600;
          color: var(--ios-text, #000000);
        }

        /* ==================== AVATAR ==================== */
        
        .${CONFIG.prefix}-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          overflow: hidden;
          background: var(--ios-fill, #E5E5EA);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .${CONFIG.prefix}-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .${CONFIG.prefix}-avatar-initials {
          font-size: 16px;
          font-weight: 600;
          color: white;
        }
        
        .${CONFIG.prefix}-avatar-small {
          width: 28px;
          height: 28px;
          font-size: 12px;
        }
        
        .${CONFIG.prefix}-avatar-large {
          width: 64px;
          height: 64px;
          font-size: 24px;
        }
        
        .${CONFIG.prefix}-avatar-group {
          display: flex;
        }
        
        .${CONFIG.prefix}-avatar-group .${CONFIG.prefix}-avatar {
          border: 2px solid white;
          margin-left: -12px;
        }
        
        .${CONFIG.prefix}-avatar-group .${CONFIG.prefix}-avatar:first-child {
          margin-left: 0;
        }

        /* ==================== ANIMATIONS ==================== */
        
        @keyframes ${CONFIG.prefix}-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes ${CONFIG.prefix}-fade-out {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        
        @keyframes ${CONFIG.prefix}-scale-in {
          from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }
        
        @keyframes ${CONFIG.prefix}-slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        
        @keyframes ${CONFIG.prefix}-slide-down {
          from {
            transform: translateY(0);
          }
          to {
            transform: translateY(100%);
          }
        }

        /* ==================== DARK MODE ==================== */
        
        @media (prefers-color-scheme: dark) {
          .${CONFIG.prefix}-root {
            --ios-primary: #0A84FF;
            --ios-secondary: #5E5CE6;
            --ios-success: #30D158;
            --ios-warning: #FF9F0A;
            --ios-danger: #FF453A;
            --ios-background: #000000;
            --ios-surface: #1C1C1E;
            --ios-surface-secondary: #2C2C2E;
            --ios-text: #FFFFFF;
            --ios-text-secondary: #8E8E93;
            --ios-separator: #38383A;
            --ios-fill: #3A3A3C;
            --ios-overlay: rgba(0, 0, 0, 0.6);
          }
          
          .${CONFIG.prefix}-alert,
          .${CONFIG.prefix}-action-sheet-group {
            background: rgba(44, 44, 46, 0.95);
          }
          
          .${CONFIG.prefix}-alert-title,
          .${CONFIG.prefix}-alert-button {
            color: #FFFFFF;
          }
          
          .${CONFIG.prefix}-alert-message,
          .${CONFIG.prefix}-action-sheet-title {
            color: #8E8E93;
          }
          
          .${CONFIG.prefix}-action-sheet-button,
          .${CONFIG.prefix}-alert-button {
            color: #0A84FF;
          }
          
          .${CONFIG.prefix}-alert-button-destructive,
          .${CONFIG.prefix}-action-sheet-button-destructive {
            color: #FF453A;
          }
          
          .${CONFIG.prefix}-alert-buttons,
          .${CONFIG.prefix}-alert-button:not(:last-child),
          .${CONFIG.prefix}-action-sheet-button {
            border-color: #38383A;
          }
          
          .${CONFIG.prefix}-toast {
            background: rgba(255, 255, 255, 0.9);
            color: #000000;
          }
        }

        /* ==================== SAFE AREA SUPPORT ==================== */
        
        @supports (padding-top: env(safe-area-inset-top)) {
          .${CONFIG.prefix}-navbar {
            padding-top: env(safe-area-inset-top);
            height: calc(44px + env(safe-area-inset-top));
          }
          
          .${CONFIG.prefix}-tabbar {
            padding-bottom: max(34px, env(safe-area-inset-bottom));
          }
        }
      `;
      
      document.head.appendChild(style);
      Styles.injected = true;
      
      // Update styles when color scheme changes
      if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
          Styles.updateCSSVariables();
        });
      }
    },
    
    updateCSSVariables: () => {
      const colors = Utils.getColors();
      const root = document.documentElement;
      Object.entries(colors).forEach(([key, value]) => {
        root.style.setProperty(`--ios-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`, value);
      });
    }
  };

  // ============================================
  // COMPONENT CLASSES
  // ============================================

  // Button Component
  class Button {
    constructor(options = {}) {
      this.options = {
        text: 'Button',
        variant: 'primary', // primary, secondary, destructive, outline, text
        size: 'medium', // small, medium, large
        rounded: false,
        block: false,
        icon: null,
        iconPosition: 'left',
        disabled: false,
        loading: false,
        ripple: true,
        onClick: null,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const classes = [
        `${CONFIG.prefix}-root`,
        `${CONFIG.prefix}-button`,
        `${CONFIG.prefix}-button-${this.options.variant}`
      ];
      
      if (this.options.size === 'small') classes.push(`${CONFIG.prefix}-button-small`);
      if (this.options.size === 'large') classes.push(`${CONFIG.prefix}-button-large`);
      if (this.options.rounded) classes.push(`${CONFIG.prefix}-button-rounded`);
      if (this.options.block) classes.push(`${CONFIG.prefix}-button-block`);
      if (this.options.icon && !this.options.text) classes.push(`${CONFIG.prefix}-button-icon`);
      
      const button = Utils.createElement('button', {
        className: classes.join(' '),
        disabled: this.options.disabled || this.options.loading
      });
      
      if (this.options.loading) {
        const spinner = Utils.createElement('div', {
          className: `${CONFIG.prefix}-spinner`
        });
        button.appendChild(spinner);
      } else {
        if (this.options.icon && this.options.iconPosition === 'left') {
          button.innerHTML = this.options.icon;
        }
        if (this.options.text) {
          const textSpan = Utils.createElement('span', { textContent: this.options.text });
          button.appendChild(textSpan);
        }
        if (this.options.icon && this.options.iconPosition === 'right') {
          const iconSpan = Utils.createElement('span', { innerHTML: this.options.icon });
          button.appendChild(iconSpan);
        }
      }
      
      // Ripple effect
      if (this.options.ripple) {
        button.addEventListener('click', (e) => {
          const ripple = Utils.createElement('span', {
            className: `${CONFIG.prefix}-button-ripple`
          });
          const rect = button.getBoundingClientRect();
          ripple.style.left = `${e.clientX - rect.left}px`;
          ripple.style.top = `${e.clientY - rect.top}px`;
          button.appendChild(ripple);
          setTimeout(() => ripple.remove(), 600);
        });
      }
      
      if (this.options.onClick) {
        button.addEventListener('click', (e) => {
          Utils.haptic('light');
          this.options.onClick(e);
        });
      }
      
      return button;
    }
    
    setText(text) {
      this.options.text = text;
      const span = this.element.querySelector('span');
      if (span) span.textContent = text;
    }
    
    setLoading(loading) {
      this.options.loading = loading;
      this.element.disabled = loading;
      // Re-render
      const newElement = this.render();
      this.element.replaceWith(newElement);
      this.element = newElement;
    }
    
    setDisabled(disabled) {
      this.options.disabled = disabled;
      this.element.disabled = disabled;
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // Switch/Toggle Component
  class Switch {
    constructor(options = {}) {
      this.options = {
        checked: false,
        disabled: false,
        color: null,
        onChange: null,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const wrapper = Utils.createElement('div', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-switch ${this.options.checked ? `${CONFIG.prefix}-switch-on` : ''} ${this.options.disabled ? `${CONFIG.prefix}-switch-disabled` : ''}`
      });
      
      if (this.options.color && this.options.checked) {
        wrapper.style.background = this.options.color;
      }
      
      const thumb = Utils.createElement('div', {
        className: `${CONFIG.prefix}-switch-thumb`
      });
      
      wrapper.appendChild(thumb);
      
      if (!this.options.disabled) {
        wrapper.addEventListener('click', () => {
          this.toggle();
          Utils.haptic('light');
        });
      }
      
      return wrapper;
    }
    
    toggle() {
      this.options.checked = !this.options.checked;
      this.element.classList.toggle(`${CONFIG.prefix}-switch-on`);
      
      if (this.options.color) {
        this.element.style.background = this.options.checked ? this.options.color : '';
      }
      
      if (this.options.onChange) {
        this.options.onChange(this.options.checked);
      }
    }
    
    setChecked(checked) {
      if (this.options.checked !== checked) {
        this.toggle();
      }
    }
    
    isChecked() {
      return this.options.checked;
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // Segmented Control Component
  class SegmentedControl {
    constructor(options = {}) {
      this.options = {
        items: ['First', 'Second', 'Third'],
        selectedIndex: 0,
        onChange: null,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const wrapper = Utils.createElement('div', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-segmented`
      });
      
      const slider = Utils.createElement('div', {
        className: `${CONFIG.prefix}-segmented-slider`
      });
      wrapper.appendChild(slider);
      
      this.options.items.forEach((item, index) => {
        const button = Utils.createElement('button', {
          className: `${CONFIG.prefix}-segmented-item`,
          textContent: item
        });
        
        button.addEventListener('click', () => {
          this.setSelectedIndex(index);
          Utils.haptic('light');
        });
        
        wrapper.appendChild(button);
      });
      
      // Set initial slider position
      setTimeout(() => this.updateSlider(), 0);
      
      return wrapper;
    }
    
    updateSlider() {
      const items = this.element.querySelectorAll(`.${CONFIG.prefix}-segmented-item`);
      const slider = this.element.querySelector(`.${CONFIG.prefix}-segmented-slider`);
      const selectedItem = items[this.options.selectedIndex];
      
      if (selectedItem && slider) {
        slider.style.left = `${selectedItem.offsetLeft}px`;
        slider.style.width = `${selectedItem.offsetWidth}px`;
      }
    }
    
    setSelectedIndex(index) {
      this.options.selectedIndex = index;
      this.updateSlider();
      
      if (this.options.onChange) {
        this.options.onChange(index, this.options.items[index]);
      }
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      // Update slider after mounting
      setTimeout(() => this.updateSlider(), 0);
      return this;
    }
  }

  // List Component
  class List {
    constructor(options = {}) {
      this.options = {
        items: [],
        inset: false,
        header: null,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const wrapper = Utils.createElement('div', {
        className: `${CONFIG.prefix}-root`
      });
      
      if (this.options.header) {
        const header = Utils.createElement('div', {
          className: `${CONFIG.prefix}-list-header`,
          textContent: this.options.header
        });
        wrapper.appendChild(header);
      }
      
      const list = Utils.createElement('ul', {
        className: `${CONFIG.prefix}-list ${this.options.inset ? `${CONFIG.prefix}-list-inset` : ''}`
      });
      
      this.options.items.forEach(item => {
        list.appendChild(this.createItem(item));
      });
      
      wrapper.appendChild(list);
      return wrapper;
    }
    
    createItem(item) {
      const li = Utils.createElement('li', {
        className: `${CONFIG.prefix}-list-item`
      });
      
      if (item.icon) {
        const iconDiv = Utils.createElement('div', {
          className: `${CONFIG.prefix}-list-item-icon`,
          innerHTML: item.icon
        });
        if (item.iconColor) {
          iconDiv.style.background = item.iconColor;
        }
        li.appendChild(iconDiv);
      }
      
      const content = Utils.createElement('div', {
        className: `${CONFIG.prefix}-list-item-content`
      });
      
      const title = Utils.createElement('div', {
        className: `${CONFIG.prefix}-list-item-title`,
        textContent: item.title
      });
      content.appendChild(title);
      
      if (item.subtitle) {
        const subtitle = Utils.createElement('div', {
          className: `${CONFIG.prefix}-list-item-subtitle`,
          textContent: item.subtitle
        });
        content.appendChild(subtitle);
      }
      
      li.appendChild(content);
      
      if (item.value) {
        const value = Utils.createElement('div', {
          className: `${CONFIG.prefix}-list-item-value`,
          textContent: item.value
        });
        li.appendChild(value);
      }
      
      if (item.accessory === 'switch') {
        const switchComponent = new Switch({
          checked: item.checked || false,
          onChange: item.onChange
        });
        li.appendChild(switchComponent.element);
      } else if (item.accessory === 'chevron' || item.onClick) {
        const chevron = Utils.createElement('div', {
          className: `${CONFIG.prefix}-list-item-chevron`
        });
        li.appendChild(chevron);
      }
      
      if (item.onClick) {
        li.addEventListener('click', (e) => {
          if (!e.target.closest(`.${CONFIG.prefix}-switch`)) {
            Utils.haptic('light');
            item.onClick(item);
          }
        });
      }
      
      return li;
    }
    
    addItem(item) {
      const list = this.element.querySelector(`.${CONFIG.prefix}-list`);
      list.appendChild(this.createItem(item));
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // Card Component
  class Card {
    constructor(options = {}) {
      this.options = {
        image: null,
        title: null,
        subtitle: null,
        content: null,
        footer: null,
        inset: false,
        onClick: null,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const card = Utils.createElement('div', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-card ${this.options.inset ? `${CONFIG.prefix}-card-inset` : ''}`
      });
      
      if (this.options.image) {
        const img = Utils.createElement('img', {
          className: `${CONFIG.prefix}-card-image`,
          src: this.options.image,
          alt: this.options.title || ''
        });
        card.appendChild(img);
      }
      
      if (this.options.title || this.options.subtitle) {
        const header = Utils.createElement('div', {
          className: `${CONFIG.prefix}-card-header`
        });
        
        if (this.options.title) {
          const title = Utils.createElement('div', {
            className: `${CONFIG.prefix}-list-item-title`,
            textContent: this.options.title
          });
          header.appendChild(title);
        }
        
        if (this.options.subtitle) {
          const subtitle = Utils.createElement('div', {
            className: `${CONFIG.prefix}-list-item-subtitle`,
            textContent: this.options.subtitle
          });
          header.appendChild(subtitle);
        }
        
        card.appendChild(header);
      }
      
      if (this.options.content) {
        const body = Utils.createElement('div', {
          className: `${CONFIG.prefix}-card-body`
        });
        
        if (typeof this.options.content === 'string') {
          body.innerHTML = this.options.content;
        } else {
          body.appendChild(this.options.content);
        }
        
        card.appendChild(body);
      }
      
      if (this.options.footer) {
        const footer = Utils.createElement('div', {
          className: `${CONFIG.prefix}-card-footer`
        });
        
        if (typeof this.options.footer === 'string') {
          footer.innerHTML = this.options.footer;
        } else {
          footer.appendChild(this.options.footer);
        }
        
        card.appendChild(footer);
      }
      
      if (this.options.onClick) {
        card.style.cursor = 'pointer';
        card.addEventListener('click', this.options.onClick);
      }
      
      return card;
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // SearchBar Component
  class SearchBar {
    constructor(options = {}) {
      this.options = {
        placeholder: 'Search',
        value: '',
        showCancel: false,
        onSearch: null,
        onChange: null,
        onFocus: null,
        onBlur: null,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const wrapper = Utils.createElement('div', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-searchbar`
      });
      
      const inputWrapper = Utils.createElement('div', {
        className: `${CONFIG.prefix}-searchbar-input-wrapper`
      });
      
      const icon = Utils.createElement('span', {
        className: `${CONFIG.prefix}-searchbar-icon`,
        innerHTML: '🔍'
      });
      inputWrapper.appendChild(icon);
      
      const input = Utils.createElement('input', {
        className: `${CONFIG.prefix}-searchbar-input`,
        type: 'text',
        placeholder: this.options.placeholder,
        value: this.options.value
      });
      
      input.addEventListener('input', (e) => {
        this.options.value = e.target.value;
        this.updateClearButton();
        if (this.options.onChange) {
          this.options.onChange(e.target.value);
        }
      });
      
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && this.options.onSearch) {
          this.options.onSearch(this.options.value);
        }
      });
      
      input.addEventListener('focus', () => {
        if (this.options.showCancel) {
          cancelBtn.style.display = 'block';
        }
        if (this.options.onFocus) {
          this.options.onFocus();
        }
      });
      
      input.addEventListener('blur', () => {
        if (this.options.onBlur) {
          this.options.onBlur();
        }
      });
      
      inputWrapper.appendChild(input);
      
      const clearBtn = Utils.createElement('button', {
        className: `${CONFIG.prefix}-searchbar-clear`,
        innerHTML: '✕'
      });
      
      clearBtn.addEventListener('click', () => {
        input.value = '';
        this.options.value = '';
        this.updateClearButton();
        input.focus();
        if (this.options.onChange) {
          this.options.onChange('');
        }
      });
      
      inputWrapper.appendChild(clearBtn);
      wrapper.appendChild(inputWrapper);
      
      const cancelBtn = Utils.createElement('button', {
        className: `${CONFIG.prefix}-searchbar-cancel`,
        textContent: 'Cancel'
      });
      cancelBtn.style.display = 'none';
      
      cancelBtn.addEventListener('click', () => {
        input.value = '';
        this.options.value = '';
        input.blur();
        cancelBtn.style.display = 'none';
        this.updateClearButton();
        if (this.options.onChange) {
          this.options.onChange('');
        }
      });
      
      wrapper.appendChild(cancelBtn);
      
      this.input = input;
      this.clearBtn = clearBtn;
      this.cancelBtn = cancelBtn;
      
      return wrapper;
    }
    
    updateClearButton() {
      if (this.options.value) {
        this.clearBtn.classList.add(`${CONFIG.prefix}-searchbar-clear-visible`);
      } else {
        this.clearBtn.classList.remove(`${CONFIG.prefix}-searchbar-clear-visible`);
      }
    }
    
    getValue() {
      return this.options.value;
    }
    
    setValue(value) {
      this.options.value = value;
      this.input.value = value;
      this.updateClearButton();
    }
    
    focus() {
      this.input.focus();
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // Input Component
  class Input {
    constructor(options = {}) {
      this.options = {
        type: 'text',
        label: null,
        placeholder: '',
        value: '',
        helper: null,
        error: null,
        disabled: false,
        textarea: false,
        rows: 4,
        onChange: null,
        onBlur: null,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const wrapper = Utils.createElement('div', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-input-group`
      });
      
      if (this.options.label) {
        const label = Utils.createElement('label', {
          className: `${CONFIG.prefix}-input-label`,
          textContent: this.options.label
        });
        wrapper.appendChild(label);
      }
      
      let input;
      if (this.options.textarea) {
        input = Utils.createElement('textarea', {
          className: `${CONFIG.prefix}-input ${CONFIG.prefix}-textarea`,
          placeholder: this.options.placeholder,
          rows: this.options.rows
        });
        input.value = this.options.value;
      } else {
        input = Utils.createElement('input', {
          className: `${CONFIG.prefix}-input`,
          type: this.options.type,
          placeholder: this.options.placeholder,
          value: this.options.value
        });
      }
      
      if (this.options.error) {
        input.classList.add(`${CONFIG.prefix}-input-error`);
      }
      
      if (this.options.disabled) {
        input.disabled = true;
      }
      
      input.addEventListener('input', (e) => {
        this.options.value = e.target.value;
        if (this.options.onChange) {
          this.options.onChange(e.target.value);
        }
      });
      
      input.addEventListener('blur', (e) => {
        if (this.options.onBlur) {
          this.options.onBlur(e.target.value);
        }
      });
      
      wrapper.appendChild(input);
      this.input = input;
      
      if (this.options.helper || this.options.error) {
        const helper = Utils.createElement('div', {
          className: `${CONFIG.prefix}-input-helper ${this.options.error ? `${CONFIG.prefix}-input-helper-error` : ''}`,
          textContent: this.options.error || this.options.helper
        });
        wrapper.appendChild(helper);
      }
      
      return wrapper;
    }
    
    getValue() {
      return this.options.value;
    }
    
    setValue(value) {
      this.options.value = value;
      this.input.value = value;
    }
    
    setError(error) {
      this.options.error = error;
      const helper = this.element.querySelector(`.${CONFIG.prefix}-input-helper`);
      if (error) {
        this.input.classList.add(`${CONFIG.prefix}-input-error`);
        if (helper) {
          helper.textContent = error;
          helper.classList.add(`${CONFIG.prefix}-input-helper-error`);
        }
      } else {
        this.input.classList.remove(`${CONFIG.prefix}-input-error`);
        if (helper) {
          helper.textContent = this.options.helper || '';
          helper.classList.remove(`${CONFIG.prefix}-input-helper-error`);
        }
      }
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // Checkbox Component
  class Checkbox {
    constructor(options = {}) {
      this.options = {
        checked: false,
        label: '',
        disabled: false,
        radio: false,
        name: null,
        value: null,
        onChange: null,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const wrapper = Utils.createElement('label', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-checkbox`
      });
      
      const input = Utils.createElement('input', {
        className: `${CONFIG.prefix}-checkbox-input`,
        type: this.options.radio ? 'radio' : 'checkbox'
      });
      
      if (this.options.name) input.name = this.options.name;
      if (this.options.value) input.value = this.options.value;
      input.checked = this.options.checked;
      input.disabled = this.options.disabled;
      
      input.addEventListener('change', (e) => {
        this.options.checked = e.target.checked;
        Utils.haptic('light');
        if (this.options.onChange) {
          this.options.onChange(e.target.checked, this.options.value);
        }
      });
      
      wrapper.appendChild(input);
      
      const box = Utils.createElement('div', {
        className: `${CONFIG.prefix}-checkbox-box ${this.options.radio ? `${CONFIG.prefix}-radio-box` : ''}`
      });
      
      if (this.options.radio) {
        const dot = Utils.createElement('div', {
          className: `${CONFIG.prefix}-radio-dot`
        });
        box.appendChild(dot);
      } else {
        const checkmark = Utils.createElement('span', {
          className: `${CONFIG.prefix}-checkbox-checkmark`,
          innerHTML: '✓'
        });
        box.appendChild(checkmark);
      }
      
      wrapper.appendChild(box);
      
      if (this.options.label) {
        const label = Utils.createElement('span', {
          className: `${CONFIG.prefix}-checkbox-label`,
          textContent: this.options.label
        });
        wrapper.appendChild(label);
      }
      
      this.input = input;
      return wrapper;
    }
    
    isChecked() {
      return this.input.checked;
    }
    
    setChecked(checked) {
      this.input.checked = checked;
      this.options.checked = checked;
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // Stepper Component
  class Stepper {
    constructor(options = {}) {
      this.options = {
        value: 0,
        min: 0,
        max: 100,
        step: 1,
        showValue: true,
        onChange: null,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const wrapper = Utils.createElement('div', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-stepper`
      });
      
      const minusBtn = Utils.createElement('button', {
        className: `${CONFIG.prefix}-stepper-button`,
        innerHTML: '−'
      });
      
      minusBtn.addEventListener('click', () => {
        this.decrement();
        Utils.haptic('light');
      });
      
      wrapper.appendChild(minusBtn);
      
      wrapper.appendChild(Utils.createElement('div', {
        className: `${CONFIG.prefix}-stepper-divider`
      }));
      
      if (this.options.showValue) {
        const valueDisplay = Utils.createElement('div', {
          className: `${CONFIG.prefix}-stepper-value`,
          textContent: this.options.value
        });
        wrapper.appendChild(valueDisplay);
        this.valueDisplay = valueDisplay;
        
        wrapper.appendChild(Utils.createElement('div', {
          className: `${CONFIG.prefix}-stepper-divider`
        }));
      }
      
      const plusBtn = Utils.createElement('button', {
        className: `${CONFIG.prefix}-stepper-button`,
        innerHTML: '+'
      });
      
      plusBtn.addEventListener('click', () => {
        this.increment();
        Utils.haptic('light');
      });
      
      wrapper.appendChild(plusBtn);
      
      this.minusBtn = minusBtn;
      this.plusBtn = plusBtn;
      this.updateButtons();
      
      return wrapper;
    }
    
    updateButtons() {
      this.minusBtn.disabled = this.options.value <= this.options.min;
      this.plusBtn.disabled = this.options.value >= this.options.max;
    }
    
    increment() {
      if (this.options.value < this.options.max) {
        this.setValue(this.options.value + this.options.step);
      }
    }
    
    decrement() {
      if (this.options.value > this.options.min) {
        this.setValue(this.options.value - this.options.step);
      }
    }
    
    setValue(value) {
      this.options.value = Math.min(Math.max(value, this.options.min), this.options.max);
      if (this.valueDisplay) {
        this.valueDisplay.textContent = this.options.value;
      }
      this.updateButtons();
      if (this.options.onChange) {
        this.options.onChange(this.options.value);
      }
    }
    
    getValue() {
      return this.options.value;
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // Progress Component
  class Progress {
    constructor(options = {}) {
      this.options = {
        value: 0,
        max: 100,
        indeterminate: false,
        color: null,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const wrapper = Utils.createElement('div', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-progress ${this.options.indeterminate ? `${CONFIG.prefix}-progress-indeterminate` : ''}`
      });
      
      const bar = Utils.createElement('div', {
        className: `${CONFIG.prefix}-progress-bar`
      });
      
      if (!this.options.indeterminate) {
        bar.style.width = `${(this.options.value / this.options.max) * 100}%`;
      }
      
      if (this.options.color) {
        bar.style.background = this.options.color;
      }
      
      wrapper.appendChild(bar);
      this.bar = bar;
      
      return wrapper;
    }
    
    setValue(value) {
      this.options.value = value;
      this.bar.style.width = `${(value / this.options.max) * 100}%`;
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // Avatar Component
  class Avatar {
    constructor(options = {}) {
      this.options = {
        src: null,
        name: null,
        size: 'medium', // small, medium, large
        color: null,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const sizes = {
        small: `${CONFIG.prefix}-avatar-small`,
        large: `${CONFIG.prefix}-avatar-large`
      };
      
      const wrapper = Utils.createElement('div', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-avatar ${sizes[this.options.size] || ''}`
      });
      
      if (this.options.src) {
        const img = Utils.createElement('img', {
          src: this.options.src,
          alt: this.options.name || ''
        });
        wrapper.appendChild(img);
      } else if (this.options.name) {
        const initials = this.options.name
          .split(' ')
          .map(n => n[0])
          .slice(0, 2)
          .join('')
          .toUpperCase();
        
        const initialsSpan = Utils.createElement('span', {
          className: `${CONFIG.prefix}-avatar-initials`,
          textContent: initials
        });
        
        wrapper.style.background = this.options.color || this.getColorFromName(this.options.name);
        wrapper.appendChild(initialsSpan);
      }
      
      return wrapper;
    }
    
    getColorFromName(name) {
      const colors = [
        '#FF3B30', '#FF9500', '#FFCC00', '#34C759',
        '#00C7BE', '#007AFF', '#5856D6', '#AF52DE',
        '#FF2D55', '#A2845E'
      ];
      let hash = 0;
      for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
      }
      return colors[Math.abs(hash) % colors.length];
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // Badge Component
  class Badge {
    constructor(options = {}) {
      this.options = {
        text: '',
        variant: 'primary', // primary, danger, success, warning
        dot: false,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const variants = {
        danger: `${CONFIG.prefix}-badge-danger`,
        success: `${CONFIG.prefix}-badge-success`,
        warning: `${CONFIG.prefix}-badge-warning`
      };
      
      const badge = Utils.createElement('span', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-badge ${variants[this.options.variant] || ''} ${this.options.dot ? `${CONFIG.prefix}-badge-dot` : ''}`
      });
      
      if (!this.options.dot) {
        badge.textContent = this.options.text;
      }
      
      return badge;
    }
    
    setText(text) {
      this.options.text = text;
      if (!this.options.dot) {
        this.element.textContent = text;
      }
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // Spinner Component
  class Spinner {
    constructor(options = {}) {
      this.options = {
        size: 'medium', // small, medium, large
        color: null,
        ...options
      };
      
      this.element = this.render();
    }
    
    render() {
      const spinner = Utils.createElement('div', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-spinner ${this.options.size === 'large' ? `${CONFIG.prefix}-spinner-large` : ''}`
      });
      
      if (this.options.color) {
        spinner.style.borderTopColor = this.options.color;
      }
      
      return spinner;
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // ============================================
  // MODAL DIALOGS
  // ============================================

  const Alert = {
    show: (options = {}) => {
      return new Promise((resolve) => {
        const config = {
          title: 'Alert',
          message: '',
          buttons: [{ text: 'OK', style: 'default' }],
          input: null,
          ...options
        };
        
        Styles.inject();
        
        const overlay = Utils.createElement('div', {
          className: `${CONFIG.prefix}-alert-overlay`
        });
        
        const alert = Utils.createElement('div', {
          className: `${CONFIG.prefix}-alert`
        });
        
        const content = Utils.createElement('div', {
          className: `${CONFIG.prefix}-alert-content`
        });
        
        if (config.title) {
          const title = Utils.createElement('div', {
            className: `${CONFIG.prefix}-alert-title`,
            textContent: config.title
          });
          content.appendChild(title);
        }
        
        if (config.message) {
          const message = Utils.createElement('div', {
            className: `${CONFIG.prefix}-alert-message`,
            textContent: config.message
          });
          content.appendChild(message);
        }
        
        let inputElement = null;
        if (config.input) {
          inputElement = Utils.createElement('input', {
            className: `${CONFIG.prefix}-alert-input`,
            type: config.input.type || 'text',
            placeholder: config.input.placeholder || '',
            value: config.input.value || ''
          });
          content.appendChild(inputElement);
        }
        
        alert.appendChild(content);
        
        const buttonsContainer = Utils.createElement('div', {
          className: `${CONFIG.prefix}-alert-buttons ${config.buttons.length > 2 ? `${CONFIG.prefix}-alert-buttons-vertical` : ''}`
        });
        
        config.buttons.forEach((btn, index) => {
          const button = Utils.createElement('button', {
            className: `${CONFIG.prefix}-alert-button ${btn.style === 'destructive' ? `${CONFIG.prefix}-alert-button-destructive` : ''} ${btn.style === 'cancel' ? `${CONFIG.prefix}-alert-button-cancel` : ''} ${btn.style === 'default' ? `${CONFIG.prefix}-alert-button-default` : ''}`,
            textContent: btn.text
          });
          
          button.addEventListener('click', () => {
            Utils.haptic('light');
            const result = {
              buttonIndex: index,
              buttonText: btn.text,
              value: inputElement ? inputElement.value : undefined
            };
            
            overlay.style.animation = `${CONFIG.prefix}-fade-out 0.2s ease forwards`;
            setTimeout(() => {
              overlay.remove();
              resolve(result);
            }, 200);
          });
          
          buttonsContainer.appendChild(button);
        });
        
        alert.appendChild(buttonsContainer);
        overlay.appendChild(alert);
        document.body.appendChild(overlay);
        
        if (inputElement) {
          setTimeout(() => inputElement.focus(), 100);
        }
      });
    },
    
    confirm: (title, message) => {
      return Alert.show({
        title,
        message,
        buttons: [
          { text: 'Cancel', style: 'cancel' },
          { text: 'OK', style: 'default' }
        ]
      }).then(result => result.buttonIndex === 1);
    },
    
    prompt: (title, message, placeholder = '') => {
      return Alert.show({
        title,
        message,
        input: { placeholder },
        buttons: [
          { text: 'Cancel', style: 'cancel' },
          { text: 'OK', style: 'default' }
        ]
      }).then(result => result.buttonIndex === 1 ? result.value : null);
    }
  };

  const ActionSheet = {
    show: (options = {}) => {
      return new Promise((resolve) => {
        const config = {
          title: null,
          message: null,
          buttons: [],
          cancelText: 'Cancel',
          ...options
        };
        
        Styles.inject();
        
        const overlay = Utils.createElement('div', {
          className: `${CONFIG.prefix}-action-sheet-overlay`
        });
        
        const sheet = Utils.createElement('div', {
          className: `${CONFIG.prefix}-action-sheet`
        });
        
        const mainGroup = Utils.createElement('div', {
          className: `${CONFIG.prefix}-action-sheet-group`
        });
        
        if (config.title || config.message) {
          const titleSection = Utils.createElement('div', {
            className: `${CONFIG.prefix}-action-sheet-title`
          });
          
          if (config.title) {
            const title = Utils.createElement('div', {
              innerHTML: `<strong>${config.title}</strong>`
            });
            titleSection.appendChild(title);
          }
          
          if (config.message) {
            const message = Utils.createElement('div', {
              className: `${CONFIG.prefix}-action-sheet-message`,
              textContent: config.message
            });
            titleSection.appendChild(message);
          }
          
          mainGroup.appendChild(titleSection);
        }
        
        const close = (index, text) => {
          Utils.haptic('light');
          sheet.style.animation = `${CONFIG.prefix}-slide-down 0.3s ease forwards`;
          overlay.style.animation = `${CONFIG.prefix}-fade-out 0.3s ease forwards`;
          setTimeout(() => {
            overlay.remove();
            resolve({ buttonIndex: index, buttonText: text });
          }, 300);
        };
        
        config.buttons.forEach((btn, index) => {
          const button = Utils.createElement('button', {
            className: `${CONFIG.prefix}-action-sheet-button ${btn.style === 'destructive' ? `${CONFIG.prefix}-action-sheet-button-destructive` : ''}`,
            textContent: btn.text
          });
          
          button.addEventListener('click', () => close(index, btn.text));
          mainGroup.appendChild(button);
        });
        
        sheet.appendChild(mainGroup);
        
        const cancelGroup = Utils.createElement('div', {
          className: `${CONFIG.prefix}-action-sheet-group`
        });
        
        const cancelButton = Utils.createElement('button', {
          className: `${CONFIG.prefix}-action-sheet-button ${CONFIG.prefix}-action-sheet-cancel`,
          textContent: config.cancelText
        });
        
        cancelButton.addEventListener('click', () => close(-1, config.cancelText));
        cancelGroup.appendChild(cancelButton);
        sheet.appendChild(cancelGroup);
        
        overlay.addEventListener('click', (e) => {
          if (e.target === overlay) {
            close(-1, config.cancelText);
          }
        });
        
        overlay.appendChild(sheet);
        document.body.appendChild(overlay);
      });
    }
  };

  const Modal = {
    show: (options = {}) => {
      const config = {
        title: '',
        content: '',
        closable: true,
        fullscreen: false,
        onClose: null,
        ...options
      };
      
      Styles.inject();
      
      const overlay = Utils.createElement('div', {
        className: `${CONFIG.prefix}-modal-overlay`
      });
      
      const modal = Utils.createElement('div', {
        className: `${CONFIG.prefix}-modal ${config.fullscreen ? `${CONFIG.prefix}-modal-fullscreen` : ''}`
      });
      
      const header = Utils.createElement('div', {
        className: `${CONFIG.prefix}-modal-header`
      });
      
      // Spacer for centering
      header.appendChild(Utils.createElement('div', { style: 'width: 30px;' }));
      
      const title = Utils.createElement('div', {
        className: `${CONFIG.prefix}-modal-title`,
        textContent: config.title
      });
      header.appendChild(title);
      
      const close = () => {
        Utils.haptic('light');
        overlay.style.animation = `${CONFIG.prefix}-fade-out 0.3s ease forwards`;
        setTimeout(() => {
          overlay.remove();
          if (config.onClose) config.onClose();
        }, 300);
      };
      
      if (config.closable) {
        const closeBtn = Utils.createElement('button', {
          className: `${CONFIG.prefix}-modal-close`,
          innerHTML: '✕'
        });
        closeBtn.addEventListener('click', close);
        header.appendChild(closeBtn);
      } else {
        header.appendChild(Utils.createElement('div', { style: 'width: 30px;' }));
      }
      
      modal.appendChild(header);
      
      const body = Utils.createElement('div', {
        className: `${CONFIG.prefix}-modal-body`
      });
      
      if (typeof config.content === 'string') {
        body.innerHTML = config.content;
      } else {
        body.appendChild(config.content);
      }
      
      modal.appendChild(body);
      
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay && config.closable) {
          close();
        }
      });
      
      overlay.appendChild(modal);
      document.body.appendChild(overlay);
      
      return { close, element: modal };
    }
  };

  const Sheet = {
    show: (options = {}) => {
      const config = {
        content: '',
        height: 'auto',
        onClose: null,
        ...options
      };
      
      Styles.inject();
      
      const overlay = Utils.createElement('div', {
        className: `${CONFIG.prefix}-modal-overlay`
      });
      
      const sheet = Utils.createElement('div', {
        className: `${CONFIG.prefix}-sheet`
      });
      
      if (config.height !== 'auto') {
        sheet.style.height = config.height;
      }
      
      const handle = Utils.createElement('div', {
        className: `${CONFIG.prefix}-sheet-handle`
      });
      sheet.appendChild(handle);
      
      const body = Utils.createElement('div', {
        className: `${CONFIG.prefix}-modal-body`
      });
      
      if (typeof config.content === 'string') {
        body.innerHTML = config.content;
      } else {
        body.appendChild(config.content);
      }
      
      sheet.appendChild(body);
      
      const close = () => {
        sheet.style.animation = `${CONFIG.prefix}-slide-down 0.3s ease forwards`;
        overlay.style.animation = `${CONFIG.prefix}-fade-out 0.3s ease forwards`;
        setTimeout(() => {
          overlay.remove();
          if (config.onClose) config.onClose();
        }, 300);
      };
      
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          close();
        }
      });
      
      overlay.appendChild(sheet);
      document.body.appendChild(overlay);
      
      return { close, element: sheet };
    }
  };

  const Toast = {
    show: (options = {}) => {
      const config = {
        message: '',
        duration: 3000,
        type: 'default', // default, success, error, warning
        icon: null,
        ...options
      };
      
      Styles.inject();
      
      const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠'
      };
      
      const toast = Utils.createElement('div', {
        className: `${CONFIG.prefix}-toast ${config.type !== 'default' ? `${CONFIG.prefix}-toast-${config.type}` : ''}`
      });
      
      const icon = config.icon || icons[config.type];
      if (icon) {
        const iconSpan = Utils.createElement('span', { textContent: icon });
        toast.appendChild(iconSpan);
      }
      
      const message = Utils.createElement('span', { textContent: config.message });
      toast.appendChild(message);
      
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.style.animation = `${CONFIG.prefix}-toast-out 0.3s ease forwards`;
        setTimeout(() => toast.remove(), 300);
      }, config.duration);
      
      return toast;
    },
    
    success: (message, duration) => Toast.show({ message, type: 'success', duration }),
    error: (message, duration) => Toast.show({ message, type: 'error', duration }),
    warning: (message, duration) => Toast.show({ message, type: 'warning', duration })
  };

  const Loading = {
    instance: null,
    
    show: (text = 'Loading...') => {
      Styles.inject();
      
      if (Loading.instance) {
        Loading.hide();
      }
      
      const overlay = Utils.createElement('div', {
        className: `${CONFIG.prefix}-loading-overlay`
      });
      
      const box = Utils.createElement('div', {
        className: `${CONFIG.prefix}-loading-box`
      });
      
      const spinner = Utils.createElement('div', {
        className: `${CONFIG.prefix}-spinner ${CONFIG.prefix}-spinner-large`
      });
      box.appendChild(spinner);
      
      if (text) {
        const textElement = Utils.createElement('div', {
          className: `${CONFIG.prefix}-loading-text`,
          textContent: text
        });
        box.appendChild(textElement);
      }
      
      overlay.appendChild(box);
      document.body.appendChild(overlay);
      
      Loading.instance = overlay;
      return overlay;
    },
    
    hide: () => {
      if (Loading.instance) {
        Loading.instance.style.animation = `${CONFIG.prefix}-fade-out 0.2s ease forwards`;
        setTimeout(() => {
          if (Loading.instance) {
            Loading.instance.remove();
            Loading.instance = null;
          }
        }, 200);
      }
    }
  };

  // ============================================
  // NAVIGATION COMPONENTS
  // ============================================

  class NavBar {
    constructor(options = {}) {
      this.options = {
        title: '',
        largeTitle: false,
        transparent: false,
        leftButton: null,
        rightButton: null,
        ...options
      };
      
      Styles.inject();
      this.element = this.render();
    }
    
    render() {
      const nav = Utils.createElement('nav', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-navbar ${this.options.transparent ? `${CONFIG.prefix}-navbar-transparent` : ''}`
      });
      
      const leftArea = Utils.createElement('div', {
        className: `${CONFIG.prefix}-navbar-left`
      });
      
      if (this.options.leftButton) {
        const btn = Utils.createElement('button', {
          className: `${CONFIG.prefix}-navbar-button`,
          innerHTML: this.options.leftButton.icon || '',
          textContent: this.options.leftButton.text || ''
        });
        if (this.options.leftButton.onClick) {
          btn.addEventListener('click', this.options.leftButton.onClick);
        }
        leftArea.appendChild(btn);
      }
      
      nav.appendChild(leftArea);
      
      if (!this.options.largeTitle) {
        const title = Utils.createElement('span', {
          className: `${CONFIG.prefix}-navbar-title`,
          textContent: this.options.title
        });
        nav.appendChild(title);
      }
      
      const rightArea = Utils.createElement('div', {
        className: `${CONFIG.prefix}-navbar-right`
      });
      
      if (this.options.rightButton) {
        const btn = Utils.createElement('button', {
          className: `${CONFIG.prefix}-navbar-button`,
          innerHTML: this.options.rightButton.icon || '',
          textContent: this.options.rightButton.text || ''
        });
        if (this.options.rightButton.onClick) {
          btn.addEventListener('click', this.options.rightButton.onClick);
        }
        rightArea.appendChild(btn);
      }
      
      nav.appendChild(rightArea);
      
      if (this.options.largeTitle) {
        const largeTitle = Utils.createElement('h1', {
          className: `${CONFIG.prefix}-navbar-large-title`,
          textContent: this.options.title
        });
        
        const container = Utils.createElement('div');
        container.appendChild(nav);
        container.appendChild(largeTitle);
        return container;
      }
      
      return nav;
    }
    
    setTitle(title) {
      this.options.title = title;
      const titleEl = this.element.querySelector(`.${CONFIG.prefix}-navbar-title, .${CONFIG.prefix}-navbar-large-title`);
      if (titleEl) {
        titleEl.textContent = title;
      }
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  class TabBar {
    constructor(options = {}) {
      this.options = {
        items: [],
        selectedIndex: 0,
        onChange: null,
        ...options
      };
      
      Styles.inject();
      this.element = this.render();
    }
    
    render() {
      const tabbar = Utils.createElement('nav', {
        className: `${CONFIG.prefix}-root ${CONFIG.prefix}-tabbar`
      });
      
      this.options.items.forEach((item, index) => {
        const tab = Utils.createElement('button', {
          className: `${CONFIG.prefix}-tabbar-item ${index === this.options.selectedIndex ? `${CONFIG.prefix}-tabbar-item-active` : ''}`
        });
        
        if (item.icon) {
          const icon = Utils.createElement('span', {
            className: `${CONFIG.prefix}-tabbar-icon`,
            innerHTML: item.icon
          });
          tab.appendChild(icon);
        }
        
        if (item.label) {
          const label = Utils.createElement('span', {
            className: `${CONFIG.prefix}-tabbar-label`,
            textContent: item.label
          });
          tab.appendChild(label);
        }
        
        if (item.badge) {
          const badge = Utils.createElement('span', {
            className: `${CONFIG.prefix}-tabbar-badge`,
            textContent: item.badge
          });
          tab.style.position = 'relative';
          tab.appendChild(badge);
        }
        
        tab.addEventListener('click', () => {
          this.setSelectedIndex(index);
          Utils.haptic('light');
        });
        
        tabbar.appendChild(tab);
      });
      
      return tabbar;
    }
    
    setSelectedIndex(index) {
      const tabs = this.element.querySelectorAll(`.${CONFIG.prefix}-tabbar-item`);
      tabs.forEach((tab, i) => {
        tab.classList.toggle(`${CONFIG.prefix}-tabbar-item-active`, i === index);
      });
      
      this.options.selectedIndex = index;
      
      if (this.options.onChange) {
        this.options.onChange(index, this.options.items[index]);
      }
    }
    
    setBadge(index, value) {
      const tabs = this.element.querySelectorAll(`.${CONFIG.prefix}-tabbar-item`);
      const tab = tabs[index];
      if (tab) {
        let badge = tab.querySelector(`.${CONFIG.prefix}-tabbar-badge`);
        if (value) {
          if (!badge) {
            badge = Utils.createElement('span', {
              className: `${CONFIG.prefix}-tabbar-badge`
            });
            tab.style.position = 'relative';
            tab.appendChild(badge);
          }
          badge.textContent = value;
        } else if (badge) {
          badge.remove();
        }
      }
    }
    
    mount(container) {
      if (typeof container === 'string') {
        container = document.querySelector(container);
      }
      container.appendChild(this.element);
      return this;
    }
  }

  // ============================================
  // MAIN API
  // ============================================

  const iOSUI = {
    // Configuration
    config: CONFIG,
    colors: COLORS,
    
    // Initialize styles
    init: () => {
      Styles.inject();
      Styles.updateCSSVariables();
    },
    
    // Set theme
    setTheme: (theme) => {
      CONFIG.theme = theme;
      Styles.updateCSSVariables();
    },
    
    // Components
    Button,
    Switch,
    SegmentedControl,
    List,
    Card,
    SearchBar,
    Input,
    Checkbox,
    Stepper,
    Progress,
    Avatar,
    Badge,
    Spinner,
    NavBar,
    TabBar,
    
    // Dialogs
    Alert,
    ActionSheet,
    Modal,
    Sheet,
    Toast,
    Loading,
    
    // Utilities
    Utils,
    
    // Quick creation methods
    createButton: (options) => new Button(options),
    createSwitch: (options) => new Switch(options),
    createSegmentedControl: (options) => new SegmentedControl(options),
    createList: (options) => new List(options),
    createCard: (options) => new Card(options),
    createSearchBar: (options) => new SearchBar(options),
    createInput: (options) => new Input(options),
    createCheckbox: (options) => new Checkbox(options),
    createStepper: (options) => new Stepper(options),
    createProgress: (options) => new Progress(options),
    createAvatar: (options) => new Avatar(options),
    createBadge: (options) => new Badge(options),
    createSpinner: (options) => new Spinner(options),
    createNavBar: (options) => new NavBar(options),
    createTabBar: (options) => new TabBar(options),
    
    // Version
    version: '1.0.0'
  };

  return iOSUI;
}));