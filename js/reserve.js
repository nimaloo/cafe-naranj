// Reservation form: checks the fields (including the optional dietary restrictions) and shows a confirmation. Nothing is sent or stored.
const form = document.getElementById('reserve');
const done = document.getElementById('done');
const otherBox = document.getElementById('diet-other');
const otherField = document.getElementById('diet-other-field');
const otherInput = otherField.querySelector('input');
const toFa = (s) => String(s).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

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
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const data = new FormData(form);
  let message = `رزروت ثبت شد: ${data.get('name')}، ${toFa(data.get('people'))} نفر، ${toFa(data.get('date'))} ساعت ${toFa(data.get('time'))}.`;
  const diets = data.getAll('diet').map((d) => (d === 'سایر' ? data.get('diet_other').trim() : d));
  if (diets.length) message += ` محدودیت غذایی: ${diets.join('، ')}.`;
  done.textContent = message;
  done.hidden = false;
  form.hidden = true;
});
