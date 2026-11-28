/* A small work scheduler shared by the figures and the experiment runs.
   SWTask.yield() gives the screen back for one turn without the 4 ms (or longer, in a background tab: 1 s) wait of setTimeout.
   SWTask.queue() runs drawing jobs one after the other, as many as fit in a slice of about 12 ms, then lets the screen paint,
   so that 40 figures appear in a fraction of a second instead of one every 10 to 60 ms, and the window never freezes. */
'use strict';
window.SWTask = (() => {
  const ch = typeof MessageChannel !== 'undefined' ? new MessageChannel() : null, waiting = [];
  if (ch) ch.port1.onmessage = () => { const f = waiting.shift(); if (f) f(); };
  const yieldNow = () => {
    if (window.scheduler && typeof window.scheduler.yield === 'function') { try { return window.scheduler.yield(); } catch (e) { } }
    return new Promise(r => { if (ch) { waiting.push(r); ch.port2.postMessage(0); } else setTimeout(r, 0); });
  };
  const SLICE = 12;
  // q = SWTask.queue(); q.add(fn) ...; jobs start at once, in order; q.cancel() drops what has not run; q.flush() runs the rest now
  const queue = (opt) => {
    const jobs = []; let on = false, dead = false; const slice = (opt && opt.slice) || SLICE;
    const pump = async () => {
      if (on) return; on = true;
      try {
        while (jobs.length && !dead) {
          const t0 = performance.now();
          while (jobs.length && !dead && performance.now() - t0 < slice) { const f = jobs.shift(); try { f(); } catch (e) { console.warn('SWTask', e); } }
          if (jobs.length && !dead) await yieldNow();
        }
      } finally { on = false; }
    };
    return {
      add(f) { if (dead) return; jobs.push(f); if (!on) Promise.resolve().then(pump); },
      flush() { while (jobs.length) { const f = jobs.shift(); try { f(); } catch (e) { console.warn('SWTask', e); } } },
      cancel() { dead = true; jobs.length = 0; },
      get size() { return jobs.length; }
    };
  };
  // a time budget for a loop of async steps: await b.tick() yields only when the slice is used up
  const budget = (slice) => { let t0 = performance.now(); const s = slice || SLICE; return { async tick() { if (performance.now() - t0 >= s) { await yieldNow(); t0 = performance.now(); } } }; };
  const idle = (f, timeout) => (window.requestIdleCallback ? window.requestIdleCallback(f, { timeout: timeout || 1500 }) : setTimeout(f, 60));
  return { yield: yieldNow, queue, budget, idle };
})();
