(() => {
  const oldPage = location.pathname.match(/\/(cv|publications|research|about)\.html$/);
  if (oldPage) {
    location.replace('./' + (location.hash || '#' + oldPage[1]));
    return;
  }
  const links = [...document.querySelectorAll('.tabs a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const other = document.querySelector('.switch');
  if (!other || sections.some(section => !section)) return;
  const base = other.href;
  function update() {
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
    const current = end ? sections.length - 1 : Math.max(0,
      sections.findLastIndex(section => section.getBoundingClientRect().top <= Math.max(135, innerHeight * .28)));
    links.forEach((link, i) => {
      if (current === i) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    other.href = base + links[current].hash;
  }
  addEventListener('scroll', update, {passive:true});
  addEventListener('resize', update);
  addEventListener('load', update);
  update();
})();
