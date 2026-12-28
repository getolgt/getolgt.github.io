/* Einfach Getolgt: sechs Themenkarten. In welt.html vor </body> einbinden. */
(() => {
  const topics = [
    ['Bücher','Mein digitales Bücherregal','Rezensionen, Lesesog, Nachwirkung und Geschichten, die bleiben.','assets/thema-buecher.png'],
    ['Gedanken','Gedanken & große Fragen','Über das Leben, Bewusstsein, Erinnerungen und Identität.','assets/thema-gedanken.png'],
    ['Gaming','Gaming & Adventures','Von Monkey Island und Baphomets Fluch bis SOMA und den Konsolen der 90er.','assets/thema-gaming.png'],
    ['Filme & Serien','Filme & Serien','Geschichten auf dem Bildschirm, die mich fesseln und begleiten.','assets/thema-filme-serien.png'],
    ['TechLab','Mein TechLab','Technologie, KI, digitale Experimente und Ideen für morgen.','assets/thema-techlab.png'],
    ['Podcast','Einfach Getolgt | Podcast','Meine Gedanken und Geschichten zum Anhören.','assets/thema-podcast.png']
  ];
  function init() {
    const heading = [...document.querySelectorAll('h1,h2,h3,.panel-title,.section-title,header')]
      .find(el => /Entdecke meine Themen/i.test(el.textContent || ''));
    if (!heading) return;
    const panel = heading.closest('section,article,.panel,.window') || heading.parentElement.parentElement;
    if (!panel) return;
    const oldCards = [...panel.querySelectorAll('img')].filter(img => /books|thoughts|gaming|tech/i.test(img.getAttribute('src') || ''));
    let target = oldCards[0]?.parentElement?.parentElement;
    if (target && target.parentElement && oldCards.length > 1 && !oldCards.every(img => target.contains(img))) target = target.parentElement;
    if (!target || !oldCards.every(img => target.contains(img))) {
      target = [...panel.querySelectorAll('div')].find(el => el.querySelectorAll('img').length >= 4 && el.children.length >= 4);
    }
    if (!target) return;
    const grid = document.createElement('div');
    grid.className = 'getolgt-six-topics';
    topics.forEach(([key,title,desc,src]) => {
      const card = document.createElement('article'); card.className='getolgt-topic-card';
      const img = document.createElement('img'); img.src=src; img.alt='16-Bit-Pixelbild zum Thema '+key; img.loading='lazy';
      img.onerror=() => { img.style.display='none'; card.classList.add('missing-image'); };
      const body = document.createElement('div'); body.className='getolgt-topic-body';
      const h = document.createElement('h3'); h.textContent=title;
      const p = document.createElement('p'); p.textContent=desc;
      body.append(h,p); card.append(img,body); grid.append(card);
    });
    target.replaceWith(grid);
    const style = document.createElement('style'); style.textContent = `
      .getolgt-six-topics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:12px}
      .getolgt-topic-card{min-width:0;background:#fff1d2;border:3px solid #a77bc2;box-shadow:3px 3px 0 #50305e;color:#30253a;overflow:hidden}
      .getolgt-topic-card img{display:block;width:100%;height:150px;object-fit:cover;image-rendering:pixelated;background:#33234c}
      .getolgt-topic-body{padding:10px}.getolgt-topic-body h3{margin:0 0 7px;font-size:1.15rem;line-height:1.2}
      .getolgt-topic-body p{margin:0;line-height:1.4;font-size:.93rem}
      .getolgt-topic-card.missing-image:before{content:'🎮 16-Bit-Bild folgt';display:grid;place-items:center;height:150px;background:#3a2356;color:#f7d77c;font-family:monospace}
      @media(max-width:600px){.getolgt-six-topics{grid-template-columns:1fr}.getolgt-topic-card img{height:180px}}
    `; document.head.append(style);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
