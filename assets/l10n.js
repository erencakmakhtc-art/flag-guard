/* Absurd Arena: the words on screen in the player's language (2026-12-16).
   The game itself is written in English. This file only swaps words once they are on the page:
   every piece of text the game puts in the page is looked up in the table of the player's language
   and replaced, so the game code needs no change for a new word. Numbers count as '#':
   'STAGE 12' is looked up as 'STAGE #' and the 12 is put back in its place (# in order, or {1} {2} by position).
   A line with a few bold words ('CHOOSE <b>ONE</b> CARD') is looked up whole, tags bare, so the words can move.
   Language: ?lang=xx, else the choice in the settings (ka_lang), else the browser's language, else English.
   Words not in the table stay in English. ?l10nlog keeps every English line seen in window.__l10nSeen (for the table). */
(function () {
  'use strict';
  const SUP = ['en', 'tr', 'es', 'pt', 'de', 'fr'];
  const NAMES = { en: 'ENGLISH', tr: 'TÜRKÇE', es: 'ESPAÑOL', pt: 'PORTUGUÊS', de: 'DEUTSCH', fr: 'FRANÇAIS' };
  const Q = new URLSearchParams(location.search);
  let lang = (Q.get('lang') || '').toLowerCase();
  if (!SUP.includes(lang)) { try { lang = localStorage.getItem('ka_lang') || ''; } catch (e) { lang = ''; } }
  if (!SUP.includes(lang)) {
    lang = 'en';
    for (const l of (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'])) {
      const b = String(l || '').slice(0, 2).toLowerCase(); if (SUP.includes(b)) { lang = b; break; }
    }
  }
  const D = lang === 'en' ? null : ((window.L10N_DATA || {})[lang] || null);
  const LOG = Q.has('l10nlog') ? new Set() : null;
  window.LANG = lang; window.LANGS = SUP.map(k => [k, NAMES[k]]); window.__l10nSeen = LOG;
  window.setLang = l => { try { localStorage.setItem('ka_lang', l); } catch (e) {} };
  try { document.documentElement.lang = lang; } catch (e) {}

  const NUM = /\d+(?:\.\d+)?/g;
  const norm = s => s.replace(/&nbsp;/g, ' ').replace(/[ \s]+/g, ' ').trim();
  const fill = (t, nums) => { let i = 0; return t.replace(/\{(\d)\}/g, (m, k) => nums[+k - 1] != null ? nums[+k - 1] : m).replace(/#/g, () => nums[i] != null ? nums[i++] : '#'); };
  // a line of words: its key and its numbers
  function look(core) {
    const nums = core.match(NUM) || [], k = core.replace(NUM, '#');
    const t = D ? D[k] : null;
    if (LOG && t == null && /[A-Za-z]{2}/.test(k)) LOG.add(k);   // with a language on, only the lines it has no word for
    return t == null ? null : fill(t, nums);
  }
  window.TR = s => { if (s == null) return s; const r = look(norm(String(s))); return r == null ? s : r; };

  const INL = { B: 1, EM: 1, SMALL: 1, BR: 1, STRONG: 1, U: 1, I: 1 }, SKIP = { SCRIPT: 1, STYLE: 1, CANVAS: 1, svg: 1, SVG: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1 };
  const done = new WeakMap();
  // a line with bold words in it, looked up whole
  function mixed(E) {
    if (!E.children.length || !E.firstChild) return false;
    let txt = false;
    for (const c of E.childNodes) {
      if (c.nodeType === 3) { if (/[A-Za-z]/.test(c.data)) txt = true; continue; }
      if (c.nodeType !== 1 || !INL[c.tagName] || c.children.length) return false;
    }
    if (!txt) return false;
    if (done.get(E) === E.innerHTML) return true;
    const tags = [], bare = E.innerHTML.replace(/<(\/?)([a-zA-Z]+)[^>]*>/g, (m, sl, n) => { tags.push(m); return '<' + sl + n.toLowerCase() + '>'; });
    const r = look(norm(bare));
    if (r == null) return false;
    let i = 0; const out = r.replace(/<\/?[a-z]+>/g, m => tags[i] != null ? tags[i++] : m);
    if (out !== E.innerHTML) E.innerHTML = out;
    done.set(E, E.innerHTML); return true;
  }
  function text(n) {
    const s = n.data; if (!/[A-Za-z]{2}/.test(s) || done.get(n) === s) return;
    const core = norm(s); if (!core) return;
    const r = look(core);
    if (r != null && r !== core) { const lead = s.match(/^[\s ]*/)[0], tail = s.match(/[\s ]*$/)[0]; n.data = lead + r + tail; }
    done.set(n, n.data);
  }
  function walk(n) {
    if (n.nodeType === 3) { const p = n.parentNode; if (p && p.nodeType === 1 && !SKIP[p.tagName] && mixed(p)) return; if (p && SKIP[p.tagName]) return; text(n); return; }
    if (n.nodeType !== 1 || SKIP[n.tagName] || n.namespaceURI === 'http://www.w3.org/2000/svg') return;
    if (n.hasAttribute('title')) { const t = n.getAttribute('title'), r = window.TR(t); if (r !== t) n.setAttribute('title', r); }
    if (INL[n.tagName] && n.parentNode && n.parentNode.nodeType === 1 && !SKIP[n.parentNode.tagName] && mixed(n.parentNode)) return;   // a bold word: its whole line first
    if (mixed(n)) return;
    for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  if (!D && !LOG) return;
  const mo = new MutationObserver(recs => {
    for (const r of recs) {
      if (r.type === 'characterData') walk(r.target);
      else for (const a of r.addedNodes) walk(a);
    }
  });
  mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();
