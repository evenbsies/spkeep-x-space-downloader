// ==UserScript==
// @name         X (Twitter) Space One-Click M4A Downloader (spkeep)
// @name:ja      X（Twitter）スペース ワンクリック M4A 保存ボタン (spkeep)
// @name:ko      트위터(X) 스페이스 원클릭 M4A 다운로드 버튼 (spkeep)
// @name:zh-CN   X (Twitter) Space 一键无损 M4A 下载按钮 (spkeep)
// @namespace    https://spkeep.com/
// @homepage     https://github.com/evenbsies/spkeep-x-space-downloader
// @supportURL   https://github.com/evenbsies/spkeep-x-space-downloader
// @version      1.0.1
// @description  Adds a clean floating "Save Space M4A" button on X (Twitter) Space pages to download lossless M4A audio via spkeep.com without login.
// @description:ja X（Twitter）のスペースページに「M4Aで保存」ボタンを追加し、spkeep経由でログイン不要・無劣化保存します。
// @description:ko 트위터(X) 스페이스 페이지에 원클릭 M4A 저장 버튼을 추가해 spkeep으로 로그인 없이 무손실 다운로드합니다.
// @description:zh-CN 在 X (Twitter) Space 页面添加一键无损 M4A 下载浮窗按钮，通过 spkeep.com 免登录保存音频。
// @author       spkeep
// @match        https://x.com/*
// @match        https://twitter.com/*
// @icon         https://spkeep.com/favicon.svg
// @grant        none
// @license      MIT
// ==/UserScript==

(function () {
  'use strict';

  const BTN_ID = 'spkeep-floating-dl-btn';
  const SPACE_RE = /\/i\/spaces\/([A-Za-z0-9]+)/;

  function getLangPrefix() {
    const lang = (navigator.language || 'en').toLowerCase();
    if (lang.startsWith('ja')) return '/ja/';
    if (lang.startsWith('ko')) return '/ko/';
    if (lang === 'zh-tw' || lang === 'zh-hk') return '/zh-TW/';
    if (lang.startsWith('zh')) return '/zh-CN/';
    if (lang.startsWith('es')) return '/es/';
    if (lang.startsWith('fr')) return '/fr/';
    if (lang.startsWith('de')) return '/de/';
    if (lang.startsWith('ar')) return '/ar/';
    if (lang.startsWith('pt')) return '/pt-BR/';
    if (lang.startsWith('id')) return '/id/';
    if (lang.startsWith('tr')) return '/tr/';
    return '/';
  }

  function getLabel() {
    const lang = (navigator.language || 'en').toLowerCase();
    if (lang.startsWith('ja')) return '⬇ スペース保存 (M4A)';
    if (lang.startsWith('ko')) return '⬇ 스페이스 저장 (M4A)';
    if (lang.startsWith('zh')) return '⬇ 下载 Space (M4A)';
    return '⬇ Save Space (M4A)';
  }

  function syncButton() {
    const match = location.pathname.match(SPACE_RE);
    let btn = document.getElementById(BTN_ID);

    if (!match) {
      if (btn) btn.remove();
      return;
    }

    const spaceUrl = `https://x.com/i/spaces/${match[1]}`;
    const targetHref = `https://spkeep.com${getLangPrefix()}?url=${encodeURIComponent(spaceUrl)}`;

    if (!btn) {
      btn = document.createElement('a');
      btn.id = BTN_ID;
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
      btn.textContent = getLabel();
      Object.assign(btn.style, {
        position: 'fixed',
        right: '20px',
        bottom: '24px',
        zIndex: '99999',
        padding: '10px 16px',
        borderRadius: '999px',
        background: 'linear-gradient(135deg, #6366f1, #38bdf8)',
        color: '#ffffff',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: '13px',
        fontWeight: '700',
        textDecoration: 'none',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.35)',
        cursor: 'pointer',
        transition: 'transform 0.15s ease, opacity 0.15s ease',
      });
      btn.addEventListener('mouseenter', () => (btn.style.transform = 'translateY(-2px)'));
      btn.addEventListener('mouseleave', () => (btn.style.transform = 'translateY(0)'));
      document.body.appendChild(btn);
    }

    btn.href = targetHref;
  }

  const origPush = history.pushState;
  history.pushState = function () {
    origPush.apply(this, arguments);
    setTimeout(syncButton, 150);
  };
  window.addEventListener('popstate', () => setTimeout(syncButton, 150));
  setInterval(syncButton, 1500);
  syncButton();
})();
