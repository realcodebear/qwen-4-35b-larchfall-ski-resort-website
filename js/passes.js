/* ============================================================
   Larchfall — passes.js : the booking mock-up
   ============================================================ */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var form = $('#bookform');
  if (!form) return;

  var state = { adults: 2, youths: 0, kids: 1, nights: 3, night: false, pass: null, start: '' };
  var el = {
    pass: $('#s-pass'), start: $('#s-start'), party: $('#s-party'), nightLine: $('#s-night'),
    lines: $('#s-lines'), base: $('#s-base'), offRow: $('#s-offrow'), off: $('#s-off'),
    total: $('#s-total'), note: $('#s-note'), datenote: $('#datenote'), daysOut: $('#nights')
  };
  var startInput = $('#start');

  function money(n) {
    var s = String(Math.round(n));
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function passNames() {
    var r = form.querySelector('input[name="ptype"]:checked');
    return r ? r.parentElement.querySelector('b').textContent : '1 day';
  }
  function people() { return state.adults + state.youths + state.kids; }

  function update() {
    var r = form.querySelector('input[name="ptype"]:checked');
    if (!r) return;
    var pa = parseInt(r.dataset.priceAdult, 10);
    var py = parseInt(r.dataset.priceYouth, 10);
    var pc = parseInt(r.dataset.priceChild, 10);

    var base = pa * state.adults + py * state.youths + pc * state.kids;
    var nights = state.night ? 18 * people() : 0;
    var total = base + nights;

    var early = false;
    if (startInput && startInput.value) {
      var d = new Date(startInput.value + 'T12:00:00');
      var today = new Date();
      today.setHours(12, 0, 0, 0);
      var days = Math.round((d - today) / 86400000);
      early = days >= 7;
      el.datenote.textContent = early
        ? 'That is ' + days + ' days away — the 10 % early-booking discount is applied.'
        : (days < 0 ? 'That date is in the past. Pick a day later in the season.'
          : 'Only ' + days + ' days away, so no early-booking discount.');
    } else {
      el.datenote.textContent = 'Pick a date to see your early-booking discount.';
    }

    var discount = early ? Math.round(total * 0.1) : 0;
    var net = total - discount;

    el.pass.textContent = passNames();
    el.start.textContent = startInput && startInput.value
      ? new Date(startInput.value + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })
      : 'Not chosen';
    var bits = [];
    if (state.adults) bits.push(state.adults + (state.adults === 1 ? ' adult' : ' adults'));
    if (state.youths) bits.push(state.youths + (state.youths === 1 ? ' youth' : ' youths'));
    if (state.kids) bits.push(state.kids + (state.kids === 1 ? ' child' : ' children'));
    el.party.textContent = bits.length ? bits.join(', ') : 'Nobody yet';
    el.nightLine.textContent = state.night ? 'Added · CHF 18 a person, a day' : 'Not added';
    el.lines.textContent = 'Passes and lifts for ' + people() + (people() === 1 ? ' person' : ' people');
    el.base.textContent = 'CHF ' + money(total);
    el.offRow.hidden = !discount;
    el.off.textContent = '− CHF ' + money(discount);
    el.total.textContent = 'CHF ' + money(net);
    el.note.textContent = early
      ? 'Early-booking discount applied. Children under 6 ski free.'
      : 'Book at least 7 days before you ski for 10 % off.';
    var dm = $('#dm-total');
    if (dm) dm.textContent = 'CHF ' + money(net);
  }

  /* steppers */
  $$('[data-step]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.dataset.step;
      var dir = parseInt(btn.dataset.dir, 10);
      var out = document.getElementById(key);
      if (!out) return;
      var v = parseInt(out.textContent, 10) + dir;
      if (key === 'nights') v = Math.max(0, Math.min(14, v));
      else v = Math.max(0, Math.min(12, v));
      out.textContent = v;
      state[key] = v;
      update();
    });
  });

  /* night skiing */
  var nightBox = $('#night');
  if (nightBox) {
    nightBox.addEventListener('change', function () { state.night = nightBox.checked; update(); });
  }

  /* pass type */
  $$('input[name="ptype"]', form).forEach(function (r) {
    r.addEventListener('change', update);
  });

  /* date */
  if (startInput) {
    startInput.addEventListener('change', update);
    var t = new Date();
    t.setDate(t.getDate() + 21);
    var iso = t.toISOString().slice(0, 10);
    startInput.value = iso;
    startInput.min = new Date().toISOString().slice(0, 10);
  }

  /* demo dialog */
  var modal = $('#demoModal');
  var lastFocus = null;
  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    void modal.offsetWidth;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    var ok = $('#dmok');
    if (ok) ok.focus();
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(function () { modal.hidden = true; }, 260);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  var cont = $('#continue');
  if (cont) cont.addEventListener('click', openModal);
  if (modal) {
    var x = $('#dmx'), ok = $('#dmok');
    if (x) x.addEventListener('click', closeModal);
    if (ok) ok.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); });
  update();
})();