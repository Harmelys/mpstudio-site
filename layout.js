// En-tête, pied de page et boutons WhatsApp / Instagram communs à toutes les pages.
{
const M = window.MP;
const page = document.body.dataset.page;
const links = [["index.html","Accueil","accueil"],["prestations.html","Prestations","prestations"],["rendez-vous.html","Rendez-vous","rdv"],["formations.html","Formations","formations"],["ebooks.html","E-books","ebooks"],["contact.html","Contact","contact"]];
const nav = links.map(([h,t,k]) => `<a href="${h}"${k===page?' aria-current="page"':''}>${t}</a>`).join('');
const ig = `https://ig.me/m/${M.instagram}`;
const wa = (msg) => `https://wa.me/${M.whatsapp}${msg?'?text='+encodeURIComponent(msg):''}`;
window.MPwa = wa;
const igIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM12 2c-2.7 0-3 0-4.1.1C4.3 2.2 2.2 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.1 3.6 2.2 5.7 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.1 5.7-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.1-3.6-2.2-5.7-5.8-5.8C15 2 14.7 2 12 2Zm0 1.8c2.7 0 3 0 4 .1 2.6.1 3.9 1.4 4 4 .1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.6-1.4 3.9-4 4-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.6-.1-3.9-1.4-4-4-.1-1-.1-1.3-.1-4s0-3 .1-4c.1-2.6 1.4-3.9 4-4 1-.1 1.3-.1 4-.1Z"/></svg>';
const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a7.5 7.5 0 0 1-3.7-3.2c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3ZM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm0-21.6A11.8 11.8 0 0 0 1.8 17.9L.1 24l6.3-1.7A11.8 11.8 0 1 0 12 .2Z"/></svg>';
document.body.insertAdjacentHTML('afterbegin', `<header><div class="wrap"><a class="logo" href="index.html" aria-label="MP Studio, accueil"><b>MP</b><i>studio</i></a><nav id="nav">${nav}</nav><a class="btn small" href="rendez-vous.html">Prendre rendez-vous</a><button class="menu" id="menu" aria-label="Menu" aria-expanded="false">☰</button></div></header>`);
document.body.insertAdjacentHTML('beforeend', `<footer><div class="wrap"><span>© 2026 MP Studio · Margaux Payen · Beauté et formation · ${M.adresse.join(', ')}</span><nav>${links.slice(1).map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}<a href="mentions-legales.html">Mentions légales et CGV</a></nav></div></footer><div class="float"><a href="${wa('Bonjour Margaux, ')}" aria-label="Écrire sur WhatsApp">${waIcon}</a><a href="${ig}" aria-label="Écrire sur Instagram">${igIcon}</a></div>`);
const b = document.getElementById('menu'), n = document.getElementById('nav');
b.addEventListener('click', () => { const o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
document.querySelectorAll('[data-wa]').forEach(a => a.href = wa(a.dataset.wa));
document.querySelectorAll('[data-ig]').forEach(a => a.href = ig);

// Visionneuse « Feuilleter » : flèches visibles, toucher la page pour tourner, glisser sur téléphone
const fans = document.querySelectorAll('[data-gal]');
if (fans.length) {
  document.body.insertAdjacentHTML('beforeend', `<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Aperçu des pages"><button class="lb-x" aria-label="Fermer">×</button><div class="lb-stage"><img alt="Page de l'aperçu"></div><div class="lb-bar"><button class="lb-prev" aria-label="Page précédente">‹</button><span class="lb-cnt"></span><button class="lb-next" aria-label="Page suivante">›</button></div><p class="lb-hint">Touchez la page ou faites-la glisser pour la tourner</p></div>`);
  const lb = document.getElementById('lb'), img = lb.querySelector('img'), cnt = lb.querySelector('.lb-cnt'), stage = lb.querySelector('.lb-stage');
  let G = [], gi = 0, swiped = 0, x0 = null, y0 = null;
  const show = () => { img.src = G[gi]; cnt.textContent = (gi + 1) + ' / ' + G.length; };
  const go = d => { gi = (gi + d + G.length) % G.length; show(); };
  const open = list => { G = list; gi = 0; show(); lb.classList.add('on'); document.body.classList.add('lb-open'); G.forEach(u => { new Image().src = u; }); };
  const close = () => { lb.classList.remove('on'); document.body.classList.remove('lb-open'); };
  fans.forEach(f => f.addEventListener('click', () => open(f.dataset.gal.split('|'))));
  lb.querySelector('.lb-x').onclick = close;
  lb.querySelector('.lb-prev').onclick = () => go(-1);
  lb.querySelector('.lb-next').onclick = () => go(1);
  img.addEventListener('click', e => { e.stopPropagation(); if (Date.now() - swiped > 400) go(1); });
  lb.addEventListener('click', e => { if (e.target === lb || e.target === stage) close(); });
  stage.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, {passive: true});
  stage.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { swiped = Date.now(); go(dx < 0 ? 1 : -1); }
  }, {passive: true});
  document.addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
}
}
