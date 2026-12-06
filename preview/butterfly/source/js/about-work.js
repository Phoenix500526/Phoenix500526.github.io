(() => {
  const work = document.querySelector('.ph-work');
  const filters = work.querySelector('.ph-work-filters');
  const buttons = work.querySelectorAll('button[data-domain]');
  const map = work.querySelector('.ph-map');
  const cards = work.querySelectorAll('[data-topic]');

  const captions = new Map(Array.from(map.querySelectorAll('.ph-map-context [data-domain]'), caption => [
    caption.dataset.domain, caption
  ]));
  function showProjects(domain) {
    captions.forEach((caption, key) => caption.classList.toggle('is-visible', key === domain));
  }
  let selected = 'all';
  map.querySelectorAll('button').forEach(button => {
    for (const event of ['pointerenter', 'focus']) button.addEventListener(event, () => showProjects(button.dataset.domain));
    for (const event of ['pointerleave', 'blur']) button.addEventListener(event, () => showProjects(selected));
  });

  function select(domain) {
    selected = domain;
    showProjects(domain);
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.domain === domain)));
    cards.forEach(card => { card.hidden = domain !== 'all' && card.dataset.topic !== domain; });
  }

  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.domain)));
  // Old /about/#data-style links now select the matching project cards.
  function followDomainLink() {
    const domain = location.hash.slice(1);
    if (captions.has(domain)) {
      select(domain);
      filters.scrollIntoView();
    } else if (!domain || domain === 'contributions') {
      select('all');
    }
  }
  window.addEventListener('hashchange', followDomainLink);
  filters.hidden = false;
  map.hidden = false;
  followDomainLink();
})();
