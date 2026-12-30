// Filters the publications by tool and by application domain.
// The choice is kept in the address, so a filtered list can be linked: ?tool=t1&domain=fusion
(() => {
  const form = document.getElementById('filters');
  const papers = [...document.querySelectorAll('.paper')];
  const count = document.getElementById('filter-count');
  const reset = document.getElementById('filter-reset');
  if (!form || !papers.length) return;

  const boxes = [...form.querySelectorAll('input')];
  const chosen = name => boxes.filter(b => b.name === name && b.checked).map(b => b.value);

  function apply(save) {
    const tools = chosen('tool'), domains = chosen('domain');
    let shown = 0;
    papers.forEach(p => {
      const ok = (!tools.length || tools.includes(p.dataset.tool)) &&
        (!domains.length || p.dataset.domain.split(' ').some(d => domains.includes(d)));
      p.hidden = !ok;
      if (ok) shown++;
    });
    document.querySelectorAll('.pubs-year, .pubs').forEach(s => {
      s.hidden = !s.querySelector('.paper:not([hidden])');
    });
    const on = tools.length + domains.length > 0;
    reset.hidden = !on;
    count.textContent = shown === 0
      ? 'No papers match this choice yet.'
      : on ? `${shown} of ${papers.length} papers` : `${papers.length} papers`;
    if (save) {
      const q = new URLSearchParams();
      tools.forEach(t => q.append('tool', t));
      domains.forEach(d => q.append('domain', d));
      history.replaceState(null, '', q.size ? `?${q}` : location.pathname);
    }
  }

  const q = new URLSearchParams(location.search);
  boxes.forEach(b => { b.checked = q.getAll(b.name).includes(b.value); });
  form.hidden = false;
  // On a phone the filters start folded, unless the link already carries a choice.
  if (matchMedia('(max-width:560px)').matches && !boxes.some(b => b.checked)) document.getElementById('filter-box').open = false;
  form.addEventListener('change', () => apply(true));
  form.addEventListener('reset', () => setTimeout(() => { boxes.forEach(b => { b.checked = false; }); apply(true); }));
  form.addEventListener('submit', e => e.preventDefault());
  apply(false);
})();
