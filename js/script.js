const publications = document.querySelector('#pub');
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
