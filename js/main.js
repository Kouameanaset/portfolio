document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
menu?.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); });
document.addEventListener('keydown', e => { if(e.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true'){menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');menu.focus();} });
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => { document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed',String(item === button)));let count=0;document.querySelectorAll('[data-category]').forEach(card => {card.hidden=button.dataset.filter !== 'all' && !card.dataset.category.split(' ').includes(button.dataset.filter);if(!card.hidden)count++;});document.querySelector('#project-count').textContent = `${count} projet${count>1?'s':''}`; lockCardHeights(); }));
// Garde la hauteur des cartes fermées : ouvrir « Explorer le projet » n'agrandit que la carte ouverte.
function lockCardHeights() {
  document.querySelectorAll('.projects-grid').forEach(grid => {
    const cards = [...grid.querySelectorAll('.project-card:not([hidden])')].map(card => ({ card, tags: card.querySelector('.tags') }));
    cards.forEach(({ card, tags }) => { card.style.minHeight = ''; tags.style.marginTop = ''; });
    grid.classList.remove('is-locked');
    grid.classList.add('is-measuring');
    const sizes = cards.map(({ card, tags }) => ({ height: card.getBoundingClientRect().height, margin: getComputedStyle(tags).marginTop }));
    cards.forEach(({ card, tags }, i) => { card.style.minHeight = `${sizes[i].height}px`; tags.style.marginTop = sizes[i].margin; });
    grid.classList.replace('is-measuring', 'is-locked');
  });
}
lockCardHeights();
window.addEventListener('resize', lockCardHeights);
const form=document.querySelector('#contact-form');
form?.addEventListener('submit',event=>{event.preventDefault();const fields=new FormData(form);const name=fields.get('name').trim(),email=fields.get('email').trim(),message=fields.get('message').trim();const status=document.querySelector('#form-status');if(!name||!email||!message){status.textContent='Veuillez remplir tous les champs.';return;}window.location.href=`mailto:chrisoreste@outlook.com?subject=${encodeURIComponent(`Message de ${name} via le portfolio`)}&body=${encodeURIComponent(`${message}\n\nDe : ${name}\nCourriel : ${email}`)}`;status.textContent='Votre messagerie est sollicitée. Vérifiez et envoyez le courriel depuis celle-ci. Votre message reste disponible ici si elle ne s’ouvre pas.';});
