// Mobile menu
(function () {
  var btn = document.querySelector('.menu-toggle'), nav = document.getElementById('site-nav');
  if (btn && nav) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// Proposal form. LAUNCH: point the form's action at the GoHighLevel form endpoint (HTTPS)
// and delete the mailto fallback below.
(function () {
  var f = document.getElementById('proposal-form');
  if (!f) return;
  f.addEventListener('submit', function (e) {
    var status = document.getElementById('form-status');
    if (!f.checkValidity()) {
      e.preventDefault();
      status.className = 'form-status err';
      status.textContent = 'Please complete the required fields marked with an asterisk.';
      var first = f.querySelector(':invalid'); if (first) first.focus();
      return;
    }
    if (f.getAttribute('action')) return; // real endpoint configured
    e.preventDefault();
    var d = new FormData(f), lines = [];
    d.forEach(function (v, k) { if (v) lines.push(k + ': ' + v); });
    window.location.href = 'mailto:info@keanelandscaping.com?subject=' + encodeURIComponent('Proposal request from jonmarservices.com') + '&body=' + encodeURIComponent(lines.join('\n'));
    status.className = 'form-status ok';
    status.textContent = 'Thank you. Your email app should open with your request filled in. If it does not, call 972-488-1404.';
  });
})();
