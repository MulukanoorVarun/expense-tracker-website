(function () {
  'use strict';

  const THEME_KEY = 'spendwise_theme';
  const root = document.documentElement;

  function getTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    localStorage.setItem(THEME_KEY, theme);
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      btn.innerHTML = isDark
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    });
  }

  applyTheme(getTheme());

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
      });
    });

    // Scroll reveal animations
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach(el => observer.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('is-visible'));
    }

    // Hero screenshot light/dark switcher
    const heroImg = document.getElementById('hero-mockup-img');
    document.querySelectorAll('[data-shot]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-shot]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (heroImg) heroImg.src = btn.getAttribute('data-shot');
      });
    });

    // Interactive Quick-Entry keypad demo
    let rawAmount = '24.50';
    let demoType = 'expense';
    let demoCategory = 'Food & Dining';
    const amountEl = document.getElementById('demo-amount-val');
    const amountBox = document.getElementById('demo-amount-box');
    const feedbackEl = document.getElementById('demo-feedback');
    const saveBtn = document.getElementById('demo-save-btn');

    function renderAmount() {
      if (amountEl) amountEl.textContent = '$' + rawAmount;
    }

    document.querySelectorAll('[data-demo-type]').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('[data-demo-type]').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        demoType = tab.getAttribute('data-demo-type');
        if (amountBox) {
          amountBox.classList.remove('income', 'transfer');
          if (demoType === 'income' || demoType === 'transfer') {
            amountBox.classList.add(demoType);
          }
        }
      });
    });

    document.querySelectorAll('[data-demo-cat]').forEach(catBtn => {
      catBtn.addEventListener('click', () => {
        document.querySelectorAll('[data-demo-cat]').forEach(c => c.classList.remove('active'));
        catBtn.classList.add('active');
        demoCategory = catBtn.getAttribute('data-demo-cat');
      });
    });

    document.querySelectorAll('[data-key]').forEach(keyBtn => {
      keyBtn.addEventListener('click', () => {
        const k = keyBtn.getAttribute('data-key');
        if (k === 'back') {
          rawAmount = rawAmount.length <= 1 ? '0' : rawAmount.slice(0, -1);
        } else if (k === '.') {
          if (!rawAmount.includes('.')) rawAmount += '.';
        } else {
          if (rawAmount === '0') rawAmount = k;
          else if (rawAmount.length < 9) rawAmount += k;
        }
        renderAmount();
      });
    });

    if (saveBtn && feedbackEl) {
      saveBtn.addEventListener('click', () => {
        const label = demoType === 'transfer'
          ? 'Transferred $' + rawAmount + ' between accounts'
          : 'Saved $' + rawAmount + ' ' + demoType + ' (' + demoCategory + ')';
        feedbackEl.textContent = label;
      });
    }

    // FAQ accordion
    document.querySelectorAll('.faq-item').forEach(item => {
      const q = item.querySelector('.faq-question');
      if (!q) return;
      q.addEventListener('click', () => {
        const active = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(other => {
          other.classList.remove('active');
          const ob = other.querySelector('.faq-question');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        });
        if (!active) {
          item.classList.add('active');
          q.setAttribute('aria-expanded', 'true');
        }
      });
    });
  });
})();
