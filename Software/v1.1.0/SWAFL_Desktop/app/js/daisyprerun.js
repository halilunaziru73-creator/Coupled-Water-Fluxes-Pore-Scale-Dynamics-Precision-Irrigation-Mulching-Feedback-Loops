/* Daisy workbench: the runs made in advance.
   Every ready combination of the Daisy reference ("Best combinations") was run once with Daisy 7.1.14, with exactly the set-up files
   that SWAFL writes for it. A run is found by the same key the desktop app uses for its run cache: the SHA-1 of the set-up
   (main file, all files, the bundle, the log pattern and the prefix). When the set-up of a run is the same, its Daisy logs are
   read from data/daisy/refruns instead of running Daisy again: the results appear at once, also in the browser, where Daisy
   itself cannot run. When anything is changed (soil, weather, a level, a parameter) the key changes and Daisy runs as usual.
   The annual logs are kept (every number of the tables and figures of an experiment comes from them); the daily logs are not. */
'use strict';
(() => {
  const P = {}, BASE = 'data/daisy/refruns/';
  let idxP = null; const packs = {};
  const gunzipJson = async res => {
    if (typeof DecompressionStream === 'undefined') throw new Error('this browser cannot unpack the runs made in advance');
    return JSON.parse(await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).text());
  };
  P.index = () => idxP || (idxP = fetch(BASE + 'index.json').then(r => (r.ok ? r.json() : null)).catch(() => null));
  const hex = buf => Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  // the key of main.js (jobKey): sha1(JSON.stringify([main, files, copyBundle, logPattern, prefix]))
  P.keyOf = async job => {
    const s = JSON.stringify([job.main, job.files, !!job.copyBundle, job.logPattern, job.prefix]);
    if (!(window.crypto && crypto.subtle)) return null;
    return hex(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(s)));
  };
  // which of the jobs were run in advance: { keys: [...], found: n, total: n }
  P.match = async jobs => {
    const ix = await P.index(); if (!ix || !ix.keys) return { keys: [], found: 0, total: jobs.length, info: null };
    const keys = []; let found = 0;
    for (const j of jobs) { const job = j.job || j; const k = await P.keyOf(Object.assign({}, job, { copyBundle: true })); keys.push(k); if (k && ix.keys[k]) found++; }
    return { keys, found, total: jobs.length, info: ix };
  };
  const pack = async name => packs[name] || (packs[name] = fetch(BASE + name).then(r => { if (!r.ok) throw new Error('the runs made in advance were not found (' + name + ')'); return gunzipJson(r); }).catch(e => { delete packs[name]; throw e; }));
  // the result of one run, in the form window.swafl.daisyJob gives it
  P.run = async key => {
    const ix = await P.index(), file = ix && ix.keys[key]; if (!file) return { code: -1, err: 'not run in advance', logs: {} };
    const pk = await pack(file), r = pk.runs[key]; if (!r) return { code: -1, err: 'not run in advance', logs: {} };
    return { code: 0, out: '', err: '', logs: Object.assign({}, r.logs), seconds: 0, cached: true, pre: true };
  };
  // the files of an experiment are fetched while the plan is read, so that pressing Run shows the results at once
  P.warm = async jobs => { try { const m = await P.match(jobs); if (!m.info) return m; const files = new Set(m.keys.filter(k => k && m.info.keys[k]).map(k => m.info.keys[k])); files.forEach(f => { pack(f).catch(() => { }); }); return m; } catch (e) { return null; } };
  window.DaisyPre = P;
})();
