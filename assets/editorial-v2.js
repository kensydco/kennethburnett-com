(() => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-navigation');
  if (button && nav) {
    const close = () => { nav.classList.remove('open'); button.setAttribute('aria-expanded', 'false'); };
    button.addEventListener('click', () => {
      const open = nav.classList.toggle('open'); button.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', e => { if(e.key === 'Escape' && nav.classList.contains('open')) { close(); button.focus(); } });
    window.matchMedia('(min-width:761px)').addEventListener('change', close);
  }
  const filters = [...document.querySelectorAll('.filter')];
  const projects = [...document.querySelectorAll('.project[data-category]')];
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    projects.forEach(p => { p.hidden = filter !== 'all' && !p.dataset.category.split(' ').includes(filter); });
    const count = projects.filter(p => !p.hidden).length;
    const output = document.getElementById('project-count');
    if (output) output.textContent = count + (count === 1 ? ' initiative' : ' initiatives');
  }));
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();
})();
