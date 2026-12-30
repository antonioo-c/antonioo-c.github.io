// Star counts are written into the page; refresh them from GitHub when it answers.
for (const link of document.querySelectorAll('[data-repo]')) {
  fetch(`https://api.github.com/repos/${link.dataset.repo}`)
    .then(response => response.ok ? response.json() : Promise.reject(response.status))
    .then(repo => {
      if (Number.isFinite(repo.stargazers_count)) {
        link.querySelector('.count').textContent = repo.stargazers_count.toLocaleString('en-US');
      }
    })
    .catch(() => {}); // Offline or rate-limited: keep the written count.
}

// Play each preview only while it is on screen. With reduced motion, the still poster stays.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const previews = document.querySelectorAll('.figure video');
const visible = new Set();
const update = video => {
  if (visible.has(video) && !reducedMotion.matches) {
    video.play().catch(() => {}); // Autoplay refused: the poster stays.
  } else {
    video.pause();
  }
};
const observer = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting) visible.add(target); else visible.delete(target);
    update(target);
  }
}, { rootMargin: '100px' });
previews.forEach(video => { video.muted = true; observer.observe(video); });
reducedMotion.addEventListener('change', () => previews.forEach(update));
