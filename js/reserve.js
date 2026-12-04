// Reservation form: checks the fields (including the optional dietary restrictions) and shows a confirmation. Nothing is sent or stored.
const form = document.getElementById('reserve');
const done = document.getElementById('done');
const doneMessage = document.getElementById('done-message');
const again = document.getElementById('again');
const otherBox = document.getElementById('diet-other');
const otherField = document.getElementById('diet-other-field');
const otherInput = otherField.querySelector('input');
const toFa = (s) => String(s).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
const dateInput = form.elements.namedItem('date');

// Today's date at the café (Vancouver time, like hours.js) as yyyy-mm-dd, the only format the date field's min accepts.
const cafeToday = (now = new Date()) => {
  const parts = {};
  new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Vancouver', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now).forEach(({ type, value }) => { parts[type] = value; });
  return `${parts.year}-${parts.month}-${parts.day}`;
};

// No reservations in the past: dates before min fail checkValidity() (rangeUnderflow).
const setMinDate = () => { dateInput.min = cafeToday(); };
setMinDate();

// "سایر" opens a small text field. A closed field is disabled, so it is neither validated nor submitted.
const syncOther = () => {
  otherField.hidden = !otherBox.checked;
  otherInput.disabled = !otherBox.checked;
};
otherBox.addEventListener('change', () => {
  syncOther();
  if (otherBox.checked) otherInput.focus();
  else otherInput.value = '';
});
syncOther(); // the browser may restore a checked box after a reload

form.addEventListener('submit', (event) => {
  event.preventDefault();
  setMinDate(); // the page may have stayed open past midnight
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const data = new FormData(form);
  let message = `رزروت ثبت شد: ${data.get('name')}، ${toFa(data.get('people'))} نفر، ${toFa(data.get('date'))} ساعت ${toFa(data.get('time'))}.`;
  const diets = data.getAll('diet').map((d) => (d === 'سایر' ? data.get('diet_other').trim() : d));
  if (diets.length) message += ` محدودیت غذایی: ${diets.join('، ')}.`;
  doneMessage.textContent = message;
  done.hidden = false;
  form.hidden = true;
  done.focus(); // the submit button just disappeared; keep focus (and screen readers) on the confirmation
});

// "یه رزرو دیگه": back to an empty form. reset() doesn't fire change events, so re-sync the "سایر" field by hand.
again.addEventListener('click', () => {
  form.reset();
  syncOther();
  done.hidden = true;
  form.hidden = false;
  form.elements.namedItem('name').focus();
});
