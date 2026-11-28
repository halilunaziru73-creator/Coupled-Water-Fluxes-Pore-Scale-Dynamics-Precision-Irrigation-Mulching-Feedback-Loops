/* Daisy logs read in background threads.
   A run of an experiment gives a few megabytes of logs (millions of numbers). They used to be read in the thread of the window,
   so the window stopped for a moment after every run and, with many runs, felt stuck. Here the logs are read by two worker threads
   with the same reader (DaisyIO.readDlf); the numbers come back as typed arrays (moved, not copied) and are turned into the
   ordinary arrays the figures use in short slices, so the window keeps answering the mouse while the runs are read.
   If workers cannot be made, the logs are read here, one at a time, with a pause between two logs. */
'use strict';
(() => {
  const P = {}, N = 2; let pool = null, bad = false, seq = 0; const wait = {};
  const pause = () => (window.SWTask ? SWTask.yield() : new Promise(r => setTimeout(r, 0)));
  function make() {
    const IO = window.DaisyIO; if (!IO || !IO.readDlf || typeof Worker === 'undefined') { bad = true; return; }
    const src = 'const DaisyIO = {}; DaisyIO.addTime = ' + IO.addTime.toString() + '; DaisyIO.readDlf = ' + IO.readDlf.toString() + ';\n' +
      'self.onmessage = e => { const m = e.data; let d = null, err = null; try { d = DaisyIO.readDlf(m.text, m.name); } catch (x) { err = String(x && x.message || x); }\n' +
      ' if (!d) { self.postMessage({ id: m.id, err }); return; } const tr = []; d.data = d.data.map(c => { const a = Float64Array.from(c); tr.push(a.buffer); return a; });\n' +
      ' if (d.time) { const t = Float64Array.from(d.time); tr.push(t.buffer); d.time = t; } self.postMessage({ id: m.id, d }, tr); };';
    try {
      const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
      pool = []; for (let k = 0; k < N; k++) { const w = new Worker(url), o = { w, busy: 0 }; w.onmessage = e => { o.busy = Math.max(0, o.busy - 1); const f = wait[e.data.id]; delete wait[e.data.id]; if (f) f(e.data); }; w.onerror = () => { bad = true; const ws = Object.keys(wait); ws.forEach(id => { const f = wait[id]; delete wait[id]; f({ id, fallback: true }); }); }; pool.push(o); }
    } catch (e) { bad = true; pool = null; }
  }
  // the typed arrays become ordinary arrays, a few columns at a time
  async function plain(d) {
    let t0 = performance.now();
    for (let j = 0; j < d.data.length; j++) { d.data[j] = Array.from(d.data[j]); if (performance.now() - t0 > 8) { await pause(); t0 = performance.now(); } }
    if (d.time) d.time = Array.from(d.time); return d;
  }
  async function local(text, name) { await pause(); return window.DaisyIO.readDlf(text, name); }
  // one log: the same object DaisyIO.readDlf gives
  P.parse = (text, name) => {
    if (!pool && !bad) make();
    if (bad || !pool) return local(text, name);
    return new Promise((res, rej) => {
      const id = ++seq, w = pool.reduce((a, b) => (b.busy < a.busy ? b : a), pool[0]); w.busy++;
      wait[id] = m => { if (m.fallback) local(text, name).then(res, rej); else if (m.err) rej(new Error(m.err)); else plain(m.d).then(res, rej); };
      try { w.w.postMessage({ id, text: String(text), name }); } catch (e) { delete wait[id]; w.busy--; local(text, name).then(res, rej); }
    });
  };
  // all the logs of a run: { key: log } for every file whose key keyOf gives (logs without rows are left out)
  P.parseAll = async (files, keyOf) => {
    const out = {}, names = Object.keys(files || {}).filter(n => keyOf(n));
    await Promise.all(names.map(async n => { try { const d = await P.parse(files[n], n); if (d && d.n) out[keyOf(n)] = d; } catch (e) { } }));
    return out;
  };
  window.DlfPool = P;
})();
