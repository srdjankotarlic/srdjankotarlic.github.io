// All guides and download links remain readable without JavaScript.
(() => {
  const filters = document.querySelector('#filters');
  const rows = [...document.querySelectorAll('section[data-groups]')];
  function choose(value) {
    for (const item of rows) item.hidden = value !== 'all' && !item.dataset.groups.split(' ').includes(value);
    for (const button of filters.querySelectorAll('button')) button.setAttribute('aria-pressed', String(button.value === value));
    document.querySelector('#matched').textContent = rows.filter(row => !row.hidden).length + ' of ' + rows.length;
  }
  filters.addEventListener('click', e => {
    if (e.target.matches('button')) choose(e.target.value);
  });
  window.addEventListener('hashchange', () => {
    if (rows.some(r => '#' + r.id === location.hash && r.hidden)) {
      choose('all');
      document.getElementById(location.hash.slice(1)).scrollIntoView();
    }
  });
  choose('all');
  filters.hidden = false;
})();
