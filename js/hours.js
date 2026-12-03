// Opening-hours bar: shows whether the café is open right now, by Vancouver time.
// The hours match the footer text. If they change, update both places.
(function () {
  const TIME_ZONE = 'America/Vancouver';

  // Opening hours per day, keyed like Date.getDay(): 0 = Sunday ... 5 = Friday, 6 = Saturday.
  // Saturday to Thursday 8 to 21, Friday 9 to 21. Closing time itself counts as closed.
  const HOURS = { 0: [8, 21], 1: [8, 21], 2: [8, 21], 3: [8, 21], 4: [8, 21], 5: [9, 21], 6: [8, 21] };

  const WEEKDAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });

  const faDigits = (s) => String(s).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const hourLabel = (h) => faDigits(h < 12 ? `${h} صبح` : h === 12 ? '۱۲ ظهر' : `${h - 12} شب`);

  // Returns { open, text } for the given moment, read in Vancouver time.
  function getStatus(date) {
    const p = Object.fromEntries(parts.formatToParts(date).map((x) => [x.type, x.value]));
    const day = WEEKDAYS[p.weekday];
    const minutes = Number(p.hour) * 60 + Number(p.minute);
    const [openAt, closeAt] = HOURS[day];

    if (minutes >= openAt * 60 && minutes < closeAt * 60) {
      return { open: true, text: `الان باز است · تا ${hourLabel(closeAt)}` };
    }
    if (minutes < openAt * 60) {
      return { open: false, text: `الان بسته است · امروز از ${hourLabel(openAt)} باز می‌شود` };
    }
    const tomorrowOpen = HOURS[(day + 1) % 7][0];
    return { open: false, text: `الان بسته است · فردا از ${hourLabel(tomorrowOpen)} باز می‌شود` };
  }

  if (typeof module !== 'undefined') module.exports = { getStatus };
  if (typeof document === 'undefined') return;

  const el = document.querySelector('.hours-bar__status');
  if (!el) return;

  function render() {
    const status = getStatus(new Date());
    if (el.textContent === status.text) return; // avoid re-announcing the same text to screen readers
    el.textContent = status.text;
    el.dataset.state = status.open ? 'open' : 'closed';
    el.hidden = false;
  }

  render();
  setInterval(render, 60 * 1000);
})();
