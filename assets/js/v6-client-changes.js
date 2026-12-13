/* Turns the invitation block into an open-book page (cream paper, gold pomegranate corners). */
(function () {
  var tries = 0;
  function apply() {
    var mono = document.querySelector('.rs-monogram');
    var sec = mono && mono.closest('section');
    if (!sec || sec.dataset.v6) { if (++tries < 60) setTimeout(apply, 250); return; }
    sec.dataset.v6 = '1';
    var msg = sec.querySelector('p.whitespace-pre-line');
    var text = msg ? msg.textContent : '';
    var lines = text.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    sec.innerHTML =
      '<div class="v6-page">' +
        '<div class="v6-page-in">' +
          '<p class="v6-mono font-blosta-script">S <i>&amp;</i> S</p>' +
          '<p class="v6-msg">' + lines.map(esc).join('<br>') + '</p>' +
          '<span class="v6-rule"></span>' +
          '<p class="font-blosta-script v6-name">Dr. Suhail</p><p class="v6-role">Groom</p>' +
          '<p class="font-blosta-script v6-amp">&amp;</p>' +
          '<p class="font-blosta-script v6-name">Dr. Shahana Sherin</p><p class="v6-role">Bride</p>' +
          '<span class="v6-rule"></span>' +
          '<p class="v6-date">Wednesday, 6 January 2027</p>' +
          '<p class="v6-time">12:00 PM</p>' +
          '<p class="v6-venue">Rajah Hall Muthuvattoor</p>' +
          '<p class="v6-place">Chavakkad, Thrissur</p>' +
        '</div>' +
      '</div>';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
