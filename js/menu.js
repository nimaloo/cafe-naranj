// Menu filter: the "بدون کافئین" button shows only caffeine-free drinks; pressing it again shows everything.
// Caffeine-free drinks are marked with data-caffeine-free in menu.html. Only sections marked data-drinks are filtered.
(function () {
  const button = document.getElementById('caffeine-free');
  if (!button) return;

  const sections = document.querySelectorAll('section[data-drinks]');

  // A short note for a drinks section that has nothing caffeine-free, so it doesn't look broken.
  sections.forEach((section) => {
    const note = document.createElement('p');
    note.className = 'menu__empty';
    note.textContent = 'در این بخش نوشیدنی بدون کافئین نداریم.';
    note.hidden = true;
    section.append(note);
  });

  function apply(onlyCaffeineFree) {
    button.setAttribute('aria-pressed', String(onlyCaffeineFree));
    sections.forEach((section) => {
      const items = section.querySelectorAll('.menu li');
      let shown = 0;
      items.forEach((li) => {
        li.hidden = onlyCaffeineFree && !li.hasAttribute('data-caffeine-free');
        if (!li.hidden) shown += 1;
      });
      section.querySelector('.menu__empty').hidden = shown > 0;
    });
  }

  button.addEventListener('click', () => {
    apply(button.getAttribute('aria-pressed') !== 'true');
  });

  button.hidden = false; // the button only appears when the script runs
})();
