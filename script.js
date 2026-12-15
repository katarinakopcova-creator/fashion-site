'use strict';

const PRODUCTS = [
  { name: 'Aurelia Tote',        cat: 'Bags',       price: 480, c: ['#3b2a14', '#1a1208'] },
  { name: 'Noir Clutch',         cat: 'Bags',       price: 320, c: ['#222222', '#0a0a0a'] },
  { name: 'Lune Crossbody',      cat: 'Bags',       price: 410, c: ['#4a3420', '#21160b'] },
  { name: 'Solstice Necklace',   cat: 'Jewelry',    price: 260, c: ['#6b5521', '#2a210a'] },
  { name: 'Halo Earrings',       cat: 'Jewelry',    price: 190, c: ['#5b4a24', '#231c0a'] },
  { name: 'Eclipse Bracelet',    cat: 'Jewelry',    price: 220, c: ['#4d3f1d', '#1d1608'] },
  { name: 'Silk Dawn Scarf',     cat: 'Scarves',    price: 150, c: ['#5a2a3a', '#220d16'] },
  { name: 'Cashmere Wrap',       cat: 'Scarves',    price: 240, c: ['#3a3f4d', '#14161c'] },
  { name: 'Meridian Sunglasses', cat: 'Sunglasses', price: 280, c: ['#2b2b2b', '#0d0d0d'] },
  { name: 'Vesper Aviators',     cat: 'Sunglasses', price: 310, c: ['#3d3622', '#171309'] }
];

const $ = id => document.getElementById(id);
let filter = 'All';
let cart = 0;

function renderGrid() {
  const grid = $('grid');
  grid.replaceChildren();
  PRODUCTS.filter(p => filter === 'All' || p.cat === filter).forEach(p => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML =
      '<div class="card-img" style="background:linear-gradient(145deg,' + p.c[0] + ',' + p.c[1] + ')">Somnia</div>' +
      '<div class="card-body">' +
        '<p class="card-cat"></p>' +
        '<h3 class="card-name"></h3>' +
        '<p class="card-price"></p>' +
        '<button class="add" type="button">Add to bag</button>' +
      '</div>';
    card.querySelector('.card-cat').textContent = p.cat;
    card.querySelector('.card-name').textContent = p.name;
    card.querySelector('.card-price').textContent = '€' + p.price;
    card.querySelector('.add').addEventListener('click', () => {
      cart++;
      $('cart-count').textContent = cart;
    });
    grid.append(card);
  });
}

$('filters').addEventListener('click', e => {
  const btn = e.target.closest('.filter');
  if (!btn) return;
  filter = btn.dataset.filter;
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === btn));
  renderGrid();
});

$('menu-btn').addEventListener('click', () => {
  const open = $('nav').classList.toggle('open');
  $('menu-btn').setAttribute('aria-expanded', String(open));
});
$('nav').addEventListener('click', () => {
  $('nav').classList.remove('open');
  $('menu-btn').setAttribute('aria-expanded', 'false');
});

$('news-form').addEventListener('submit', e => {
  e.preventDefault();
  $('news-msg').textContent = 'Thank you. You are on the list.';
  e.target.reset();
});

renderGrid();
