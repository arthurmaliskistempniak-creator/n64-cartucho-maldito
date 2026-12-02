// shim.js — compatibilidade p/ navegadores antigos/mobile. Carrega ANTES do jogo. Por :3
(function () {
  'use strict';
  var w = window;
  w.AudioContext = w.AudioContext || w.webkitAudioContext;
  w.requestAnimationFrame = w.requestAnimationFrame || w.webkitRequestAnimationFrame || function (f) { return setTimeout(function () { f(Date.now()); }, 16); };
  w.cancelAnimationFrame = w.cancelAnimationFrame || w.webkitCancelAnimationFrame || clearTimeout;
  if (!w.performance || !performance.now) { var t0 = Date.now(); w.performance = w.performance || {}; w.performance.now = function () { return Date.now() - t0; }; }
  if (!Array.from) Array.from = function (a, f) { var o = [], n = a && (a.length != null ? a.length : 0); for (var i = 0; i < n; i++) o.push(f ? f(a[i], i) : a[i]); return o; };
  if (!Math.sign) Math.sign = function (x) { x = +x; return x > 0 ? 1 : x < 0 ? -1 : 0; };
  if (!Math.hypot) Math.hypot = function () { var s = 0; for (var i = 0; i < arguments.length; i++) s += arguments[i] * arguments[i]; return Math.sqrt(s); };
  if (!Math.tanh) Math.tanh = function (x) { var a = Math.exp(x), b = Math.exp(-x); return a === Infinity ? 1 : b === Infinity ? -1 : (a - b) / (a + b); };
  // StereoPanner ausente (Safari antigo): usa PannerNode simples
  if (w.AudioContext && !w.StereoPannerNode && w.AudioContext.prototype && !w.AudioContext.prototype.createStereoPanner) {
    w.AudioContext.prototype.createStereoPanner = function () {
      var p = this.createPanner(); p.panningModel = 'equalpower';
      var param = { _v: 0, get value() { return this._v; }, set value(v) { this._v = v; p.setPosition(v, 0, 1 - Math.abs(v)); },
        setValueAtTime: function (v) { this.value = v; return this; }, linearRampToValueAtTime: function (v) { this.value = v; return this; }, setTargetAtTime: function (v) { this.value = v; return this; } };
      p.pan = param; return p;
    };
  }
  // não deixa o gesto de arrastar/zoom estragar o canvas no mobile
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); });
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
})();
