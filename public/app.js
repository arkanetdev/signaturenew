const $ = selector => document.querySelector(selector);
const hero = $('.hero');
const copy = $('.copy');
const slides = [
  copy.innerHTML,
  '<div class="label">Power of Scent</div><h1>Santal</h1><p>Creamy sandalwood, a hint of cardamom and the soft texture of leather.</p><button class="cta" data-product="santal">Discover Santal</button>',
  '<div class="label">Sillage d’Orient</div><h1>Signature</h1><p>Discover the French perfume house behind the fragrances.</p><a href="#story" class="cta">Our Story</a>'
];
let slide = 0;
function move(step) {
  slide = (slide + step + slides.length) % slides.length;
  hero.dataset.slide = slide;
  document.querySelectorAll('.scene').forEach((img,i) => img.classList.toggle('current', i===slide));
  copy.innerHTML = slides[slide];
  $('.progress b').textContent = '0' + (slide + 1);
  $('.progress').style.setProperty('--offset', slide * 100 + '%');
}
$('#prev').onclick = () => move(-1);
$('#next').onclick = () => move(1);
let start;
hero.ontouchstart = e => start = e.touches[0];
hero.ontouchend = e => {
  const end = e.changedTouches[0];
  const dx = end.clientX - start.clientX;
  if (Math.abs(dx) > Math.max(60,Math.abs(end.clientY-start.clientY))) move(dx<0 ? 1 : -1);
};

const dialog = $('dialog');
const panel = $('article');
const heart = $('[data-panel=favorites]').innerHTML;
let favorites = new Set();
try { favorites = new Set(JSON.parse(localStorage.getItem('signature'))); } catch {}
const groups = ['All fragrances', ...new Set(catalog.map(p => p.category))];
let category = 0;
let expanded = false;

function card(p) {
  return `<div class="card">
    <button class="product" data-product="${p.slug}">
      <span class="photo"><img loading="lazy" src="media/${p.image}" alt=""><img loading="lazy" src="media/${p.box}" alt=""></span>
      <h3>${p.name}</h3><small>${p.category}</small>
    </button>
    <button class="save" aria-label="Favorite ${p.name}" data-save="${p.slug}" aria-pressed="${favorites.has(p.slug)}">${heart}</button>
  </div>`;
}
function render() {
  $('.filters').innerHTML = groups.map((group,i) =>
    `<button data-group="${i}" aria-pressed="${category===i}">${group}</button>`).join('');
  const list = category ? catalog.filter(p => p.category===groups[category]) : catalog;
  $('.grid').innerHTML = list.slice(0,expanded ? list.length : 4).map(card).join('');
  $('.more').hidden = expanded || list.length<=4;
}
$('.more').onclick = () => { expanded = true; render(); };
render();

function syncFavorites() {
  $('[data-panel=favorites]').classList.toggle('saved',favorites.size>0);
  document.querySelectorAll('[data-save]').forEach(button => {
    const saved = favorites.has(button.dataset.save);
    button.setAttribute('aria-pressed',saved);
    if(button.classList.contains('saveText')) button.textContent = saved ? 'Remove from favorites' : 'Add to favorites';
  });
  if (dialog.className==='favorites') {
    $('.results').innerHTML = catalog.filter(p => favorites.has(p.slug)).map(card).join('');
    $('.empty').hidden = favorites.size>0;
  }
}
syncFavorites();

function openPanel(type,html) {
  dialog.className = type;
  panel.innerHTML = html;
  dialog.setAttribute('aria-label',panel.querySelector('h2').textContent);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('.close').focus();
}
function showProduct(slug) {
  const p = catalog.find(item => item.slug===slug);
  const notes = Object.entries(p.notes).filter(([,list])=>list.length)
    .map(([level,list])=>`<dt>${level} notes</dt><dd>${list.join(', ')}</dd>`).join('');
  openPanel('fragrance',`
    <div class="label">${p.category}</div><h2>${p.name}</h2>
    <div class="detail"><img src="media/${p.image}" alt="${p.name} bottle"><img src="media/${p.box}" alt="Presentation box"></div>
    <small>${p.size}</small><p>${p.story}</p><dl>${notes}</dl>
    <button class="saveText" data-save="${slug}"></button>
    <a class="cta" href="mailto:concierge@sillagedorient.com?subject=${encodeURIComponent('Enquiry about '+p.name)}">Enquire by email</a>`);
  syncFavorites();
}
function showPanel(type) {
  if (type==='menu') {
    openPanel(type,'<h2>Menu</h2><a href="#">Home</a><a href="#collection">Collections</a><a href="#story">Our Story</a><a href="#contact">Contact Us</a>');
  } else if(type==='favorites') {
    openPanel(type,'<h2>Favorites</h2><p class="empty">Tap the heart beside a fragrance to save it here.</p><div class="results"></div>');
    syncFavorites();
  } else {
    openPanel(type,'<h2>Search</h2><input type="search" aria-label="Search fragrances" placeholder="Search by fragrance, collection or note"><div class="results"></div>');
    const input = $('input');
    input.oninput = () => {
      const query = input.value.trim().toLowerCase();
      const matches = catalog.filter(p => [p.name,p.category,...Object.values(p.notes).flat()].join(' ').toLowerCase().includes(query));
      $('.results').innerHTML = matches.map(card).join('') || '<p>No fragrances found.</p>';
    };
    input.oninput();
    input.focus();
  }
}
document.addEventListener('click',e => {
  const button = e.target.closest('button');
  if(e.target===dialog || e.target.closest('dialog a,.close')) dialog.close();
  if (!button) return;
  const {panel,product,save,group} = button.dataset;
  if(panel) showPanel(panel);
  if(product) showProduct(product);
  if(save) {
    if(favorites.has(save)) favorites.delete(save);
    else favorites.add(save);
    try {localStorage.setItem('signature',JSON.stringify([...favorites]));} catch {}
    syncFavorites();
  }
  if(group!==undefined) {
    category = Number(group);
    expanded = !!category;
    render();
    $('[data-group="'+group+'"]').focus({preventScroll:true});
  }
});
