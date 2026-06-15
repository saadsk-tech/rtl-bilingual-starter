/**
 * RTL Bilingual Starter — langswitch.js
 *
 * A tiny, dependency-free controller that switches a page between LTR and RTL
 * languages: it sets document direction, language, and translated strings,
 * remembers the choice, and respects the visitor's saved preference on return.
 *
 * Usage:
 *   <element data-i18n="hero.title">English fallback</element>
 *   BilingualStarter.init({
 *     default: 'en',
 *     rtlLangs: ['ar'],
 *     dict: { ar: { 'hero.title': '...' } }
 *   });
 *
 * Author: Saad Sohail · https://devify.digital · GPL-2.0-or-later
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'bx-lang';

  var BilingualStarter = {
    /**
     * @param {Object} opts
     * @param {string} opts.default   Default language code, e.g. 'en'.
     * @param {string[]} opts.rtlLangs Language codes that read right-to-left.
     * @param {Object} opts.dict      Map of lang -> { i18nKey: translatedString }.
     * @param {boolean} [opts.persist=true] Remember choice in localStorage.
     */
    init: function (opts) {
      this.opts = opts || {};
      this.rtl = this.opts.rtlLangs || ['ar'];
      this.dict = this.opts.dict || {};
      this.persist = this.opts.persist !== false;

      // Cache the original (default-language) DOM text once, so switching
      // back to the default never loses the source strings.
      this._cacheDefaults();

      var start = this._savedLang() || this.opts.default || 'en';
      this.set(start);
      this._wireButtons();
    },

    /** Switch the page to a language code. */
    set: function (lang) {
      var isRtl = this.rtl.indexOf(lang) !== -1;
      var doc = document.documentElement;

      doc.setAttribute('lang', lang);
      doc.setAttribute('dir', isRtl ? 'rtl' : 'ltr');

      this._translate(lang);
      this._markButtons(lang);

      if (this.persist) {
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
      }

      this.current = lang;
      this._emit(lang, isRtl);
    },

    /* -------- internals -------- */

    _emit: function (lang, isRtl) {
      // Guarded so a missing CustomEvent (very old or non-browser env) never throws.
      try {
        document.dispatchEvent(new CustomEvent('bx:langchange', { detail: { lang: lang, rtl: isRtl } }));
      } catch (e) { /* event hooks are optional */ }
    },

    _cacheDefaults: function () {
      this._defaults = {};
      var self = this;
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        self._defaults[el.getAttribute('data-i18n')] = el.innerHTML;
      });
    },

    _translate: function (lang) {
      var self = this;
      var table = this.dict[lang];
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        if (table && table[key] != null) {
          el.innerHTML = table[key];
        } else if (self._defaults[key] != null) {
          el.innerHTML = self._defaults[key]; // fall back to source text
        }
      });
    },

    _wireButtons: function () {
      var self = this;
      document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.set(btn.getAttribute('data-set-lang'));
        });
      });
    },

    _markButtons: function (lang) {
      document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
        var on = btn.getAttribute('data-set-lang') === lang;
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.classList.toggle('is-active', on);
      });
    },

    _savedLang: function () {
      if (!this.persist) return null;
      try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
    }
  };

  // UMD-ish export.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = BilingualStarter;
  } else {
    global.BilingualStarter = BilingualStarter;
  }
})(typeof window !== 'undefined' ? window : this);
