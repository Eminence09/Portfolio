(() => {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const projectFilters = document.querySelectorAll('.project-filter');
  const projectCards = document.querySelectorAll('.project-card[data-domains]');
  const filterStatus = document.querySelector('.project-filter-status');
  if (projectFilters.length && projectCards.length) {
    const updateProjectFilter = (domain) => {
      let visibleCount = 0;
      projectCards.forEach(card => {
        const domains = card.dataset.domains.split(' ');
        const isVisible = domain === 'all' || domains.includes(domain);
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });
      projectFilters.forEach(filter => {
        const isActive = filter.dataset.domain === domain;
        filter.classList.toggle('is-active', isActive);
        filter.setAttribute('aria-pressed', String(isActive));
      });
      if (filterStatus) {
        const label = domain === 'all'
          ? 'all domains'
          : projectFilters.find(filter => filter.dataset.domain === domain).textContent;
        filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'} in ${label}.`;
      }
    };
    projectFilters.forEach(filter => {
      filter.addEventListener('click', () => updateProjectFilter(filter.dataset.domain));
    });
    updateProjectFilter('all');
  }

  const caseStudyDialog = document.querySelector('.case-study-dialog');
  const openCaseStudy = document.querySelector('[data-open-case-study]');
  const closeCaseStudy = document.querySelector('[data-close-case-study]');
  if (caseStudyDialog && openCaseStudy && closeCaseStudy) {
    openCaseStudy.addEventListener('click', () => caseStudyDialog.showModal());
    closeCaseStudy.addEventListener('click', () => caseStudyDialog.close());
    caseStudyDialog.addEventListener('click', event => {
      if (event.target === caseStudyDialog) caseStudyDialog.close();
    });
    caseStudyDialog.querySelectorAll('.case-study-rail a').forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        const target = caseStudyDialog.querySelector(link.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }
})();