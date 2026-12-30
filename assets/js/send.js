/* Sends a form to the Google Sheet and only says "yes" once Google confirms it was saved. */
window.SEND = (() => {
  const url = () => (window.INVITE.scriptUrl || '').trim();
  function jsonp(p, timeout = 12000) {
    return new Promise((res, rej) => {
      const cb = '__cb' + Math.random().toString(36).slice(2), s = document.createElement('script');
      const t = setTimeout(() => { done(); rej(new Error('timeout')); }, timeout);
      function done() { clearTimeout(t); delete window[cb]; s.remove(); }
      window[cb] = d => { done(); res(d); };
      s.onerror = () => { done(); rej(new Error('network')); };
      s.src = url() + (url().includes('?') ? '&' : '?') + new URLSearchParams({ ...p, callback: cb });
      document.head.appendChild(s);
    });
  }
  async function send(data) {
    if (!url()) return new Promise(r => setTimeout(() => r({ ok: true, preview: true }), 700));
    try {
      const j = await (await fetch(url(), { method: 'POST', body: new URLSearchParams(data) })).json();
      if (j && j.ok) return j;
      if (j && j.error) throw Object.assign(new Error(j.error), { server: true });
    } catch (e) { if (e.server) throw e; }
    try { const c = await jsonp({ action: 'check', kind: data.kind, id: data.id }); if (c && c.found) return c; } catch (_) {}
    const j = await jsonp({ action: 'save', ...data });
    if (j && j.ok) return j;
    throw new Error((j && j.error) || 'not saved');
  }
  const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} } };
  const id = k => (store.get(k) || {}).id || 'R' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  return { send, store, id, live: () => !!url() };
})();
