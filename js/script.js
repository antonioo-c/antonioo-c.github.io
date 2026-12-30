const publications = document.querySelector('#pub');
const controls = publications.querySelector('.views');
const buttons = controls.querySelectorAll('button');
controls.hidden = false;
for (const button of buttons) {
  button.addEventListener('click', () => {
    publications.classList.toggle('text', button.dataset.view === 'text');
    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
  });
}

// Keep the page still until a reader points at a figure or tabs to it.
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
for (const image of publications.querySelectorAll('[data-motion]')) {
  const poster = image.getAttribute('src');
  const link = image.closest('a');
  const play = () => {
    if (motion.matches) image.src = image.dataset.motion;
  };
  const stop = () => { image.src = poster; };
  link.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') play();
  });
  link.addEventListener('pointerleave', stop);
  link.addEventListener('focus', play);
  link.addEventListener('blur', stop);
  motion.addEventListener('change', stop);
}
