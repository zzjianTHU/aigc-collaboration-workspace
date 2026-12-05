/* 第 1 课 · 极简电影感 Web Audio 音效模块（零依赖、低音量、仅在用户手势后触发）
   暴露 window.L01SFX = { enterFactory, beltStart, beltTick, shipOut, trainDone, publish, toggleMute, isMuted } */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'L01_SFX_MUTED';
  var ctx = null;
  var muted = false;

  try {
    muted = sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch (e) {}

  function getCtx(allowCreate) {
    if (muted) return null;
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    try {
      if (!ctx && allowCreate) ctx = new AC();
      if (!ctx) return null;
      if (ctx.state === 'suspended') {
        if (allowCreate) ctx.resume().catch(function () {});
        else return null;
      }
      return ctx;
    } catch (e) {
      return null;
    }
  }

  /* 温暖低通滤波 + 柔和包络的单音合成器 */
  function tone(c, opts) {
    var t0 = c.currentTime + (opts.delay || 0);
    var dur = opts.dur || 0.3;
    var atk = opts.atk || 0.015;
    var peak = opts.gain || 0.04;

    var osc = c.createOscillator();
    var flt = c.createBiquadFilter();
    var g = c.createGain();

    osc.type = opts.type || 'sine';
    osc.frequency.setValueAtTime(opts.freq, t0);
    if (opts.freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.freqEnd), t0 + dur);
    }

    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(opts.cutoff || 1100, t0);
    if (opts.cutoffEnd) {
      flt.frequency.exponentialRampToValueAtTime(Math.max(80, opts.cutoffEnd), t0 + dur);
    }
    flt.Q.value = opts.q || 0.7;

    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(flt);
    flt.connect(g);
    g.connect(c.destination);

    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  function enterFactory() {
    var c = getCtx(true);
    if (!c) return;
    /* 温暖宽银幕五度低音铺底：C3 + G3 + D4 */
    tone(c, { type: 'triangle', freq: 130.81, cutoff: 340, cutoffEnd: 780, atk: 0.08, dur: 0.78, gain: 0.048 });
    tone(c, { type: 'sine',     freq: 196.00, cutoff: 620, cutoffEnd: 980, atk: 0.10, dur: 0.74, gain: 0.036, delay: 0.03 });
    tone(c, { type: 'sine',     freq: 293.66, cutoff: 880, cutoffEnd: 520, atk: 0.12, dur: 0.70, gain: 0.022, delay: 0.07 });
  }

  function beltStart() {
    var c = getCtx(true);
    if (!c) return;
    /* 柔和机械启动脉冲：低频沉稳落点 + 轻微齿轮啮合 */
    tone(c, { type: 'sine',     freq: 98,  freqEnd: 54,  cutoff: 260, atk: 0.008, dur: 0.16, gain: 0.055 });
    tone(c, { type: 'triangle', freq: 240, freqEnd: 175, cutoff: 580, atk: 0.006, dur: 0.10, gain: 0.028, delay: 0.04 });
  }

  function beltTick() {
    /* 传送带切站轻脉冲：仅在已有活跃 AudioContext 时触发 */
    var c = getCtx(false);
    if (!c) return;
    tone(c, { type: 'sine', freq: 230, freqEnd: 165, cutoff: 520, atk: 0.004, dur: 0.06, gain: 0.022 });
  }

  function shipOut() {
    /* 出货车间产出新 token 的温润钟声 */
    var c = getCtx(false);
    if (!c) return;
    tone(c, { type: 'sine', freq: 392.00, cutoff: 1200, atk: 0.008, dur: 0.34, gain: 0.036 });
    tone(c, { type: 'sine', freq: 587.33, cutoff: 1300, atk: 0.010, dur: 0.28, gain: 0.020, delay: 0.035 });
  }

  function trainDone() {
    var c = getCtx(true);
    if (!c) return;
    /* 训练完成：温暖电影感和弦 C4-E4-G4-D5 */
    var notes = [261.63, 329.63, 392.00, 587.33];
    for (var i = 0; i < notes.length; i++) {
      tone(c, {
        type: i === 0 ? 'triangle' : 'sine',
        freq: notes[i],
        cutoff: 1150,
        cutoffEnd: 650,
        atk: 0.025,
        dur: 0.72 - i * 0.05,
        gain: i === 0 ? 0.036 : 0.026,
        delay: i * 0.055
      });
    }
  }

  function publish() {
    var c = getCtx(true);
    if (!c) return;
    /* 发布模型：庄重克制的上行三音电影琶音 */
    var notes = [293.66, 392.00, 493.88, 587.33];
    for (var i = 0; i < notes.length; i++) {
      tone(c, {
        type: i < 2 ? 'triangle' : 'sine',
        freq: notes[i],
        cutoff: 1250,
        cutoffEnd: 700,
        atk: 0.02,
        dur: 0.82 - i * 0.04,
        gain: 0.032,
        delay: i * 0.075
      });
    }
  }

  function toggleMute() {
    muted = !muted;
    try {
      sessionStorage.setItem(STORAGE_KEY, muted ? '1' : '0');
    } catch (e) {}
    return muted;
  }

  function isMuted() {
    return muted;
  }

  global.L01SFX = {
    enterFactory: enterFactory,
    beltStart: beltStart,
    beltTick: beltTick,
    shipOut: shipOut,
    trainDone: trainDone,
    publish: publish,
    toggleMute: toggleMute,
    isMuted: isMuted
  };
})(typeof window !== 'undefined' ? window : globalThis);
