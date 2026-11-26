const filterButtons = document.querySelectorAll('.filter');
const topics = [...document.querySelectorAll('.topic')];
const searchInput = document.getElementById('searchInput');
const resultCount = document.getElementById('resultCount');
const emptyMessage = document.getElementById('emptyMessage');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.getElementById('siteNav');
let activeFilter = 'all';

const updateTopics = () => {
  const query = searchInput.value.trim().toLocaleLowerCase('es');
  let visibleCount = 0;

  topics.forEach((topic) => {
    const matchesCategory = activeFilter === 'all' || topic.dataset.category === activeFilter;
    const searchableText = `${topic.dataset.search} ${topic.textContent}`.toLocaleLowerCase('es');
    const isVisible = matchesCategory && (!query || searchableText.includes(query));

    topic.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  emptyMessage.hidden = visibleCount > 0;
  resultCount.textContent = query || activeFilter !== 'all'
    ? `${visibleCount} ${visibleCount === 1 ? 'resultado' : 'resultados'}`
    : '';
};

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isSelected = filterButton === button;
      filterButton.classList.toggle('is-selected', isSelected);
      filterButton.setAttribute('aria-pressed', String(isSelected));
    });
    updateTopics();
  });
});

searchInput.addEventListener('input', updateTopics);

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Abrir navegación' : 'Cerrar navegación');
  siteNav.classList.toggle('is-open', !isExpanded);
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir navegación');
    siteNav.classList.remove('is-open');
  });
});
