/**
 * SynoTech Vision CMS Loader
 * Fetches content from the REST API and injects it into existing HTML elements
 * without modifying the website design/CSS.
 *
 * Usage:
 * 1. Set data-cms attributes on elements you want to populate
 * 2. Include this script before closing </body>
 *
 * Example:
 *   <h1 data-cms="home.hero.title">Fallback Title</h1>
 *   <p data-cms="home.hero.description">Fallback description</p>
 */
(function () {
  'use strict';

  var API_BASE = window.SYNOTECH_CMS_API || 'http://localhost:3001/api/public';

  var cache = {};

  function fetchJson(path) {
    if (cache[path]) return cache[path];
    cache[path] = fetch(API_BASE + path)
      .then(function (res) {
        if (!res.ok) throw new Error('CMS fetch failed: ' + path);
        return res.json();
      })
      .catch(function () {
        return null;
      });
    return cache[path];
  }

  function getNestedValue(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      if (acc == null) return undefined;
      if (/^\d+$/.test(key)) return acc[parseInt(key, 10)];
      return acc[key];
    }, obj);
  }

  function applyContent(data, path, el) {
    var value = getNestedValue(data, path);
    if (value == null) return;

    if (typeof value === 'string' || typeof value === 'number') {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.value = String(value);
      } else if (el.hasAttribute('data-cms-attr')) {
        el.setAttribute(el.getAttribute('data-cms-attr'), String(value));
      } else {
        el.textContent = String(value);
      }
    }
  }

  function loadSeo(pageKey) {
    fetchJson('/seo/' + pageKey).then(function (seo) {
      if (!seo) return;
      if (seo.title) document.title = seo.title;
      setMeta('description', seo.description);
      setMeta('keywords', seo.keywords);
      setMetaProperty('og:title', seo.title);
      setMetaProperty('og:description', seo.description);
      if (seo.canonical) {
        var link = document.querySelector('link[rel="canonical"]');
        if (link) link.href = seo.canonical;
      }
    });
  }

  function setMeta(name, content) {
    if (!content) return;
    var el = document.querySelector('meta[name="' + name + '"]');
    if (el) el.content = content;
  }

  function setMetaProperty(prop, content) {
    if (!content) return;
    var el = document.querySelector('meta[property="' + prop + '"]');
    if (el) el.content = content;
  }

  function init() {
    var elements = document.querySelectorAll('[data-cms]');
    var endpoints = {};

    elements.forEach(function (el) {
      var cmsPath = el.getAttribute('data-cms');
      if (!cmsPath) return;
      var parts = cmsPath.split('.');
      var endpoint = parts[0];
      var fieldPath = parts.slice(1).join('.');
      if (!endpoints[endpoint]) endpoints[endpoint] = [];
      endpoints[endpoint].push({ el: el, fieldPath: fieldPath });
    });

    Object.keys(endpoints).forEach(function (endpoint) {
      fetchJson('/' + endpoint).then(function (data) {
        if (!data) return;
        endpoints[endpoint].forEach(function (item) {
          applyContent(data, item.fieldPath, item.el);
        });
      });
    });

    var pageKey = document.body.getAttribute('data-cms-page');
    if (pageKey) loadSeo(pageKey);

    fetchJson('/website-settings').then(function (settings) {
      if (!settings) return;
      document.querySelectorAll('[data-cms-site]').forEach(function (el) {
        var key = el.getAttribute('data-cms-site');
        if (settings[key]) applyContent(settings, key, el);
      });
    });

    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var formData = new FormData(contactForm);
        var payload = {
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone') || undefined,
          service: formData.get('service') || undefined,
          message: formData.get('message'),
        };
        fetch(API_BASE.replace('/public', '') + '/public/contact/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
          .then(function (res) {
            if (res.ok) {
              contactForm.reset();
              var success = contactForm.querySelector('.form-success');
              if (success) success.style.display = 'block';
            }
          })
          .catch(function () {});
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
