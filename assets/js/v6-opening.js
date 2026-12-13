/* Envelope opening: when the video finishes on the blank paper, write the invitation on it,
   hold for a moment (or until tapped), then hand over to the original "open content" handler. */
(function () {
  var add = EventTarget.prototype.addEventListener;
  var SPEED = 1.5, held = [], hooked = false, released = false;

  function release(video) {
    if (released) return; released = true;
    var ov = document.querySelector('.v6-paper-text');
    if (ov) ov.classList.add('v6-out');
    setTimeout(function () { held.forEach(function (fn) { try { fn.call(video, new Event('ended')); } catch (e) {} }); }, 450);
  }

  function show(video) {
    var card = document.getElementById("coverCard");
    if (!card || card.querySelector(".v6-paper-text")) return;
    var ov = document.createElement("div");
    ov.className = "v6-paper-text";
    ov.innerHTML =
      '<p class="v6-p-kicker">Wedding Celebration</p>' +
      '<span class="v6-p-rule"></span>' +
      '<p class="font-blosta-script v6-p-name">Dr. Suhail</p>' +
      '<p class="v6-p-amp">&amp;</p>' +
      '<p class="font-blosta-script v6-p-name">Dr. Shahana</p>' +
      '<p class="v6-p-date">Wednesday, 6 January 2027</p>' +
      '<p class="v6-p-time">12:00 PM</p>' +
      '<p class="v6-p-venue">Rajah Hall Muthuvattoor</p>' +
      '<p class="v6-p-place">Chavakkad, Thrissur</p>' +
      '<p class="v6-p-tap">Tap to continue</p>';
    card.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add("v6-in"); });
    card.addEventListener("click", function () { if (ended) release(video); });
  }

  var ended = false;
  function onTime() { if (this.currentTime >= 3.0) show(this); }
  function onEnded() {
    var video = this; ended = true;
    show(video);
    setTimeout(function () { release(video); }, 3500);
  }

  EventTarget.prototype.addEventListener = function (type, fn, opts) {
    if (type === 'ended' && this.id === 'coverVideo') {
      held.push(fn);
      if (!hooked) { hooked = true; add.call(this, 'ended', onEnded); add.call(this, 'timeupdate', onTime); var vid = this; vid.playbackRate = SPEED; add.call(vid, 'play', function () { vid.playbackRate = SPEED; }); add.call(vid, 'loadedmetadata', function () { vid.playbackRate = SPEED; }); }
      return;
    }
    return add.call(this, type, fn, opts);
  };
})();

/* Pre-buffer the opening video so the first tap plays without stalling. */
(function () {
  function warm() {
    var v = document.getElementById('coverVideo');
    if (!v) return setTimeout(warm, 100);
    v.preload = 'auto';
    try { v.load(); } catch (e) {}
  }
  warm();
})();
