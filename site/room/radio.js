// The boombox on the shelf and the headphones on the desk. The music is made up on the spot in the browser: slow chords,
// a soft beat and a few stray notes, so there is nothing to stream or license. From the boombox it runs through a small
// "old radio" chain (narrow band, a little grit, tape wobble, hiss) and out of the LEFT speaker, where the radio sits.
// Through the headphones it is the same tune, clean and in both ears.
const AC = window.AudioContext || window.webkitAudioContext;
const HISS = { radio: 0.03, phones: 0.006 };
const STATIONS = [      // midi root, chords as semitones above it, tempo
  { name: 'Late Night Build', root: 48, bpm: 72, chords: [[0, 4, 7, 11, 14], [9, 12, 16, 19, 23], [2, 5, 9, 12, 16], [7, 11, 14, 17, 21]] },
  { name: 'Green Tests', root: 50, bpm: 78, chords: [[2, 5, 9, 12, 16], [7, 11, 14, 17, 21], [0, 4, 7, 11, 14], [9, 12, 16, 19, 22]] },
  { name: 'Chennai Rain', root: 45, bpm: 66, chords: [[0, 3, 7, 10, 14], [8, 12, 15, 19, 22], [5, 8, 12, 15, 19], [7, 10, 14, 17, 20]] },
];
const SCALE = [0, 2, 4, 7, 9, 12, 14];
const hz = (m) => 440 * 2 ** ((m - 69) / 12);

export function createRadio({ say }) {
  let ctx = null, n = null, on = false, mode = 'radio', level = 1, timer = 0, st = null, step = 0, at = 0, tune0 = (Math.random() * STATIONS.length) | 0;

  function build() {
    ctx = new AC();
    const F = (type, f, q = 0.7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
    const G = (v) => { const g = ctx.createGain(); g.gain.value = v; return g; };
    const hp = F('highpass', 200), lp = F('lowpass', 3100, 0.9), mid = F('peaking', 1400, 1.1);
    const drive = ctx.createWaveShaper(), curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; curve[i] = Math.tanh(1.6 * x) / Math.tanh(1.6); }
    drive.curve = curve; drive.oversample = '2x';
    // tape wobble: a short delay whose length drifts slowly (wow) and shivers quickly (flutter)
    const wob = ctx.createDelay(0.05); wob.delayTime.value = 0.012;
    for (const [f, d] of [[0.43, 0.0014], [6.1, 0.00016]]) { const o = ctx.createOscillator(), g = G(d); o.frequency.value = f; o.connect(g).connect(wob.delayTime); o.start(); }
    const bus = G(1), music = G(0), hiss = G(0), master = G(0.9), comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20; comp.ratio.value = 4;
    bus.connect(hp).connect(lp).connect(mid).connect(drive).connect(wob).connect(music).connect(comp);
    const len = ctx.sampleRate * 3, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.5;
    const noise = ctx.createBufferSource(); noise.buffer = buf; noise.loop = true;
    const band = F('bandpass', 2400, 0.6); noise.connect(band).connect(hiss).connect(comp); noise.start();
    const merge = ctx.createChannelMerger(2), left = G(1), right = G(0);
    comp.connect(master); master.connect(left).connect(merge, 0, 0); master.connect(right).connect(merge, 0, 1); merge.connect(ctx.destination);
    n = { bus, music, hiss, band, master, hp, lp, mid, right, buf };
  }

  function voice(type, f, t, dur, vol, attack = 0.01) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f; o.detune.value = Math.random() * 8 - 4;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    o.connect(g).connect(n.bus); o.start(t); o.stop(t + dur + 0.05); return o;
  }
  function hit(t, f, dur, vol) {      // snare and hats: a slice of the noise
    const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = n.buf; b.type = 'highpass'; b.frequency.value = f;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    s.connect(b).connect(g).connect(n.bus); s.start(t, Math.random() * 2); s.stop(t + dur + 0.02);
  }
  function play(i, t, beat) {         // one eighth note
    const bar = (i / 8) | 0, k = i % 8, chord = st.chords[bar % 4], half = beat / 2;
    if (k === 0 || (k === 5 && bar % 2)) chord.forEach((c, j) => { const f = hz(st.root + 12 + c), w = t + j * 0.018; voice('triangle', f, w, half * (k ? 3 : 6), 0.07, 0.02); voice('sine', f * 2, w, half * 2, 0.018); });
    if (k === 0 || k === 3) voice('sine', hz(st.root - 12 + chord[0]), t, half * 2.6, 0.24, 0.015);
    if (k === 0 || k === 5) { const o = voice('sine', 110, t, 0.22, 0.42, 0.003); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12); }
    if (k === 2 || k === 6) hit(t, 1300, 0.16, 0.2);
    hit(t, 6500, 0.045, k % 2 ? 0.05 : 0.08);
    if (bar % 8 >= 2 && Math.random() < 0.3) voice('sine', hz(st.root + 24 + (st.name === 'Chennai Rain' ? 3 : 0) + SCALE[(Math.random() * SCALE.length) | 0]), t, half * 2.5, 0.06, 0.01);
  }
  function schedule() {               // keep ~1.6 s queued, so a throttled background tab does not stutter
    const beat = 60 / st.bpm;
    if (at < ctx.currentTime) at = ctx.currentTime + 0.05;
    while (at < ctx.currentTime + 1.6) { play(step, at + (step % 2 ? beat * 0.07 : 0), beat); step++; at += beat / 2; }
  }

  function start(m) {
    if (!AC) { say('This browser cannot play music.'); return false; }
    if (!ctx) build();
    mode = m; on = true;
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    const t = ctx.currentTime, ph = m === 'phones';
    n.hp.frequency.value = ph ? 40 : 200; n.lp.frequency.value = ph ? 6500 : 3100; n.mid.gain.value = ph ? 0 : 6; n.right.gain.value = ph ? 1 : 0;
    st = STATIONS[tune0++ % STATIONS.length]; step = 0; at = t + (ph ? 0.15 : 0.7);
    n.master.gain.setTargetAtTime(0.9 * (ph ? 1 : level), t, 0.05);
    n.music.gain.cancelScheduledValues(t); n.music.gain.setTargetAtTime(ph ? 0.9 : 1.7, t + (ph ? 0.05 : 0.6), 0.15);
    n.hiss.gain.cancelScheduledValues(t); n.hiss.gain.setValueAtTime(0.0001, t);
    if (!ph) {                        // the sound of turning the dial
      n.hiss.gain.linearRampToValueAtTime(0.35, t + 0.06);
      n.band.frequency.cancelScheduledValues(t); n.band.frequency.setValueAtTime(700, t); n.band.frequency.exponentialRampToValueAtTime(4200, t + 0.5); n.band.frequency.exponentialRampToValueAtTime(2400, t + 1);
    }
    n.hiss.gain.setTargetAtTime(HISS[m], t + (ph ? 0.05 : 0.8), 0.12);
    clearInterval(timer); timer = setInterval(schedule, 200); schedule();
    say(`${ph ? 'In the headphones' : 'On the radio'}: ${st.name} · lo-fi made in your browser`);
    return true;
  }
  function stop() {
    on = false; clearInterval(timer);
    if (!ctx) return;
    const t = ctx.currentTime;
    for (const g of [n.music.gain, n.hiss.gain]) { g.cancelScheduledValues(t); g.setTargetAtTime(0, t, 0.06); }
    setTimeout(() => { if (!on) ctx.suspend().catch(() => {}); }, 400);
  }

  return {
    get on() { return on; },
    isOn(m) { return on && mode === m; },
    toggle(m = 'radio') { if (on && mode === m) { stop(); return false; } return start(m); },
    stop,
    // how loud the radio is from where you are standing (quieter once you lean into the monitor; headphones stay put)
    duck(k) { level = k; if (ctx && n && mode === 'radio') n.master.gain.setTargetAtTime(0.9 * k, ctx.currentTime, 0.25); },
    get state() { return { on, mode, ctx: ctx ? ctx.state : null, station: st ? st.name : '', step }; },   // for tests
  };
}
