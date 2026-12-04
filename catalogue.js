(() => {
  const tools = document.getElementById('catalogueTools');
  const search = document.getElementById('cancerSearch');
  const family = document.getElementById('cancerFamily');
  const count = document.getElementById('catalogueCount');
  const empty = document.getElementById('catalogueEmpty');
  const cards = [...document.querySelectorAll('.catalogue-card')];
  if (!tools || !search || !family || !count || !empty) return;

  const normalize = value => value.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/œ/g, 'oe').trim();

  function update() {
    const query = normalize(search.value);
    let visible = 0;
    cards.forEach(card => {
      const matches = normalize(card.dataset.name).includes(query) &&
        (!family.value || card.dataset.family === family.value);
      card.hidden = !matches;
      if (matches) visible++;
    });
    count.textContent = `${visible} rubrique${visible > 1 ? 's' : ''} affichée${visible > 1 ? 's' : ''}`;
    empty.hidden = visible !== 0;
  }
  tools.hidden = false;
  search.addEventListener('input', update);
  family.addEventListener('change', update);
  update();
})();