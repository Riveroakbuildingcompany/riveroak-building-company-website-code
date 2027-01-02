(() => {
  const variants = {
    cottage: { title:'European cottage', src:'/images/design-build/european-cottage.webp', alt:'Illustrative cream brick European cottage with stone entrance and charcoal roof', text:'Warm masonry, dark divided-light windows, layered gables and timeless materials. Explore a quieter, traditional architectural character.' },
    woodland: { title:'Woodland modern', src:'/images/design-build/woodland-modern.webp', alt:'Illustrative woodland modern home with limestone, dark wood and expansive windows', text:'Natural stone, timber accents and generous glazing. Explore a more contemporary home that connects interior spaces to the landscape.' }
  };
  const concept = document.querySelector('[data-db-concept]');
  if (concept) {
    const controls = document.querySelectorAll('[data-db-variant]');
    const apply = (key) => {
      const data = variants[key];
      if (!data) return;
      controls.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.dbVariant === key)));
      const image = concept.querySelector('img');
      image.src = data.src; image.alt = data.alt;
      concept.querySelector('[data-db-title]').textContent = data.title;
      concept.querySelector('[data-db-description]').textContent = data.text;
      concept.querySelector('[data-db-inquire]').href = '/contact.html?stage=Design&style=' + encodeURIComponent(data.title);
    };
    controls.forEach(b => b.addEventListener('click', () => apply(b.dataset.dbVariant)));
  }
  const planner = document.querySelector('[data-db-planner]');
  if (planner) {
    const budget = planner.querySelector('#db-target');
    const site = planner.querySelector('#db-site-reserve');
    const contingency = planner.querySelector('#db-contingency');
    const format = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
    const update = () => {
      const target = Math.max(0, Number(budget.value)||0);
      const sitePercent = Number(site.value), reservePercent = Number(contingency.value);
      planner.querySelector('[data-db-site-label]').textContent = sitePercent + '%';
      planner.querySelector('[data-db-contingency-label]').textContent = reservePercent + '%';
      planner.querySelector('[data-db-site-total]').textContent = format.format(target * sitePercent / 100);
      planner.querySelector('[data-db-contingency-total]').textContent = format.format(target * reservePercent / 100);
      planner.querySelector('[data-db-house-total]').textContent = format.format(target * (100-sitePercent-reservePercent)/100);
      planner.querySelector('[data-db-planner-inquire]').href = '/contact.html?stage=Design&target='+encodeURIComponent(target||'');
    };
    [budget,site,contingency].forEach(n=>n.addEventListener('input',update));update();
  }
  document.querySelectorAll('[data-db-print]').forEach(b=>b.addEventListener('click',()=>window.print()));
})();
