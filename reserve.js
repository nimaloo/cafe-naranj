// Reservation form: checks the fields and shows a confirmation. Nothing is sent or stored.
const form = document.getElementById('reserve');
const done = document.getElementById('done');
const toFa = (s) => String(s).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const data = new FormData(form);
  done.textContent = `رزروت ثبت شد: ${data.get('name')}، ${toFa(data.get('people'))} نفر، ${toFa(data.get('date'))} ساعت ${toFa(data.get('time'))}.`;
  done.hidden = false;
  form.hidden = true;
});
