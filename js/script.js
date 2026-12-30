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
