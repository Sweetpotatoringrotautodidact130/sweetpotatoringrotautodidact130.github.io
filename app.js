(function () {
  'use strict';

  var meta = document.querySelector('meta[name="color-scheme"]');
  var themeBtn = document.getElementById('themeToggle');

  function osPrefersDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function renderedTheme() {
    var stored = null;
    try { stored = localStorage.getItem('color-scheme'); } catch (_) {}
    if (stored === 'light' || stored === 'dark') return stored;
    return osPrefersDark() ? 'dark' : 'light';
  }

  function applyStoredScheme(val) {
    if (!meta) return;
    meta.content = val === 'light' || val === 'dark' ? val : 'light dark';
  }

  if (themeBtn && meta) {
    themeBtn.addEventListener('click', function () {
      var target = renderedTheme() === 'dark' ? 'light' : 'dark';
      var osTheme = osPrefersDark() ? 'dark' : 'light';
      try {
        if (target === osTheme) {
          localStorage.removeItem('color-scheme');
          applyStoredScheme(null);
        } else {
          localStorage.setItem('color-scheme', target);
          applyStoredScheme(target);
        }
      } catch (_) {
        applyStoredScheme(target);
      }
    });

    window.addEventListener('storage', function (e) {
      if (e.key === 'color-scheme') {
        applyStoredScheme(e.newValue);
      }
    });
  }

  // Copy npx command
  var copyBtn = document.getElementById('copyNpx');
  var copyState = document.getElementById('copyState');
  var currentLang = 'en';

  var COPY = {
    en: {
      bio: 'Builder · AI Agent Tooling (<strong>muxbay</strong>) &amp; Smart Home Apps (Homey Pro / MQTT)',
      featuredTitle: '🚀 Featured Project',
      muxbaySub: 'Multi-Agent Cockpit · Claude · Codex · Gemini (agy) · Pi',
      featuredBadge: 'Live',
      muxbayDesc: 'Manage parallel AI coding sessions in isolated Git worktrees &amp; persistent tmux from your browser or mobile PWA — with live timelines, PR creation, custom CLI profiles, and Web Push.',
      copyIdle: 'Copy',
      copyDone: '✓ Copied',
      btnShowcase: '🌐 Showcase &amp; Docs',
      btnGithub: '⭐ GitHub Repo',
      aiTitle: '🤖 AI &amp; Developer Tools',
      flutterDesc: 'Build AI-Powered Flutter Apps — complete developer handbook source code',
      homeyTitle: '🏠 Homey Pro &amp; Smart Home',
      netdevDesc: 'Monitor UPS, NAS &amp; switch ports on Homey App Store',
      vthermDesc: 'Proportional Versatile Thermostat algorithms for Homey Pro',
      powerestDesc: 'Virtual power &amp; energy estimation from PowerCalc profiles',
      printerDesc: 'Ink, toner &amp; printer status driver for every brand',
      scryptedDesc: 'Bring Scrypted live video, snapshots &amp; object detection to Homey',
      mqttDesc: 'Presearch &amp; Flux node telemetry bridges with Home Assistant discovery',
      supportTitle: '☕ Support My Open-Source Work',
      supportBody: 'Every tool above is open-source, free, and maintained in my spare time with zero trackers. If muxbay or a Homey app saves you time, thank you for your support!',
      coffeeBtn: '☕ Buy Me a Coffee',
      linktreeBtn: '🔗 Linktree',
      sourceLink: 'Source',
      nextLangLabel: 'FR'
    },
    fr: {
      bio: 'Créateur · Outils pour agents IA (<strong>muxbay</strong>) &amp; Domotique (Homey Pro / MQTT)',
      featuredTitle: '🚀 Projet phare',
      muxbaySub: 'Cockpit multi-agents · Claude · Codex · Gemini (agy) · Pi',
      featuredBadge: 'En ligne',
      muxbayDesc: 'Pilotez vos sessions d’agents IA en parallèle dans des Git worktrees isolés et tmux depuis navigateur ou PWA mobile — timeline en direct, création de PR, profils CLI et Web Push.',
      copyIdle: 'Copier',
      copyDone: '✓ Copié',
      btnShowcase: '🌐 Site &amp; Docs',
      btnGithub: '⭐ Dépôt GitHub',
      aiTitle: '🤖 IA &amp; Outils Dev',
      flutterDesc: 'Build AI-Powered Flutter Apps — code source complet du livre',
      homeyTitle: '🏠 Domotique &amp; Homey Pro',
      netdevDesc: 'Suivi onduleurs, NAS &amp; ports réseau SNMP sur Homey App Store',
      vthermDesc: 'Thermostat adaptatif proportionnel (algorithmes Versatile Thermostat) pour Homey Pro',
      powerestDesc: 'Estimation de puissance et d’énergie virtuelle via les profils PowerCalc',
      printerDesc: 'Niveaux d’encre, toner et statut pour toute imprimante réseau SNMP',
      scryptedDesc: 'Caméras Scrypted dans Homey : flux vidéo, captures et détection d’objets',
      mqttDesc: 'Passerelles API Presearch &amp; Flux vers MQTT (découverte Home Assistant)',
      supportTitle: '☕ Soutenir mes projets open source',
      supportBody: 'Tous ces outils sont gratuits, open source et maintenus sur mon temps libre sans aucun traceur. Si muxbay ou une app Homey vous aide au quotidien, merci pour votre soutien !',
      coffeeBtn: '☕ M’offrir un café',
      linktreeBtn: '🔗 Linktree',
      sourceLink: 'Code source',
      nextLangLabel: 'EN'
    }
  };

  function setLanguage(lang) {
    currentLang = COPY[lang] ? lang : 'en';
    document.documentElement.lang = currentLang;
    var dict = COPY[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key];
    });
    var langLabel = document.getElementById('langLabel');
    if (langLabel) langLabel.textContent = dict.nextLangLabel;
    try { localStorage.setItem('hub-lang', currentLang); } catch (_) {}
  }

  var initialLang = 'en';
  try {
    var savedLang = localStorage.getItem('hub-lang');
    if (savedLang === 'fr' || savedLang === 'en') {
      initialLang = savedLang;
    } else if (navigator.language && navigator.language.toLowerCase().startsWith('fr')) {
      initialLang = 'fr';
    }
  } catch (_) {}
  setLanguage(initialLang);

  var langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      setLanguage(currentLang === 'fr' ? 'en' : 'fr');
    });
  }

  function wireCopy(btn, stateEl) {
    if (!btn || !stateEl) return;
    var timer = null;
    btn.addEventListener('click', function () {
      var cmd = btn.getAttribute('data-cmd') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cmd).catch(function () {});
      }
      stateEl.textContent = COPY[currentLang].copyDone;
      clearTimeout(timer);
      timer = setTimeout(function () {
        stateEl.textContent = COPY[currentLang].copyIdle;
      }, 1800);
    });
  }

  wireCopy(copyBtn, copyState);
  wireCopy(document.getElementById('copyWallet'), document.getElementById('walletCopyState'));
})();
