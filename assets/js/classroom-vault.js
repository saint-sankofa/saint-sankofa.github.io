/* Sankofa Classroom vault: opens the encrypted classroom with an access code.
   Course files on this site are encrypted; without a valid code they are unreadable. */
(function () {
  var S = window.crypto && window.crypto.subtle;
  var BASE = (document.documentElement.getAttribute('data-baseurl') || '') + '/assets/vault/';
  var STORE = 'ssc-keys';
  var vaultP = null;

  function u8(b64) { var s = atob(b64), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
  function b64(a) { var s = ''; a = new Uint8Array(a); for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s); }
  function vault() { return vaultP || (vaultP = fetch(BASE + 'vault.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('vault'); return r.json(); })); }
  function aes(raw) { return S.importKey('raw', u8(raw), 'AES-GCM', false, ['decrypt']); }
  function dec(key, iv, ct) { return S.decrypt({ name: 'AES-GCM', iv: iv }, key, ct); }

  // Try a code against every module. Resolves { "module-1": "<key>" } (empty if the code is wrong).
  function unlock(code) {
    code = String(code).replace(/\D/g, '');
    if (!S) return Promise.reject(new Error('This browser cannot open the classroom. Try an up-to-date browser.'));
    return vault().then(function (v) {
      return S.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']).then(function (base) {
        return S.deriveKey({ name: 'PBKDF2', salt: u8(v.salt), iterations: v.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      }).then(function (kek) {
        var found = {};
        return Promise.all(v.wraps.map(function (w) {
          return dec(kek, u8(w.iv), u8(w.ct)).then(function (raw) { found[w.m] = b64(raw); }, function () {});
        })).then(function () { return found; });
      });
    });
  }

  function load() {
    try { return JSON.parse(sessionStorage.getItem(STORE) || localStorage.getItem(STORE) || '{}'); } catch (e) { return {}; }
  }
  function save(keys, remember) {
    var all = Object.assign(load(), keys), s = JSON.stringify(all);
    sessionStorage.setItem(STORE, s);
    if (remember || localStorage.getItem(STORE)) localStorage.setItem(STORE, s);
    return all;
  }
  function lock() { sessionStorage.removeItem(STORE); localStorage.removeItem(STORE); }

  function manifest(id, raw) {
    return vault().then(function (v) {
      var m = v.modules[id]; if (!m) throw new Error('missing');
      return aes(raw).then(function (k) { return dec(k, u8(m.iv), u8(m.ct)); });
    }).then(function (buf) { return JSON.parse(new TextDecoder().decode(buf)); });
  }

  function file(raw, entry) {
    return fetch(BASE + entry.blob).then(function (r) { if (!r.ok) throw new Error('file'); return r.arrayBuffer(); }).then(function (buf) {
      return aes(raw).then(function (k) { return dec(k, new Uint8Array(buf, 0, 12), new Uint8Array(buf, 12)); });
    }).then(function (plain) { return new Blob([plain], { type: entry.type }); });
  }

  window.SSVault = { unlock: unlock, load: load, save: save, lock: lock, manifest: manifest, file: file };
})();
