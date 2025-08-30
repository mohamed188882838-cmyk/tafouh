
// Product data (from user)
const products = [
  // men
  { id: 'm1', category: 'men', name: 'LAYTON DEMARLY', size: '50ml', oldPrice: 500, newPrice: 400, img: 'assets/50a.jpg'},
  { id: 'm2', category: 'men', name: 'LAYTON DEMARLY', size: '100ml', oldPrice: 800, newPrice: 600, img: 'assets/photo_2_2025-08-28_17-21-42.jpg' },
  { id: 'm3', category: 'men', name: 'STRONGER WITH YOU', size: '50ml', oldPrice: 500, newPrice: 400, img: 'assets/photo_1_2025-08-28_17-21-42.jpg' },
  { id: 'm4', category: 'men', name: 'STRONGER WITH YOU', size: '100ml', oldPrice: 800, newPrice: 600, img: 'assets/photo_2_2025-08-28_17-21-42.jpg' },
  { id: 'm5', category: 'men', name: 'MEGAMARE', size: '50ml', oldPrice: 600, newPrice: 450, img: 'assets/50c.jpg' },
  { id: 'm6', category: 'men', name: 'MEGAMARE', size: '100ml', oldPrice: 1000, newPrice: 750, img: 'assets/photo_2_2025-08-28_17-21-42.jpg' },
  { id: 'm7', category: 'men', name: 'BIANCCO LATTE', size: '50ml', oldPrice: 500, newPrice: 375, img: 'assets/50d.jpg' },
  { id: 'm8', category: 'men', name: 'BIANCCO LATTE', size: '100ml', oldPrice: 700, newPrice: 525, img: 'assets/photo_2_2025-08-28_17-21-42.jpg' },
  { id: 'm9', category: 'men', name: 'NISHANE HACIVAT', size: '50ml', oldPrice: 500, newPrice: 400, img: 'assets/50f.jpg' },
  { id: 'm10', category: 'men', name: 'NISHANE HACIVAT', size: '100ml', oldPrice: 800, newPrice: 600, img: 'assets/photo_2_2025-08-28_17-21-42.jpg' },
  // women
  { id: 'w1', category: 'women', name: 'GOOD GIRL', size: '50ml', oldPrice: 500, newPrice: 375, img: 'assets/photo_2025-08-30_13-56-3250.jpg' },
  { id: 'w2', category: 'women', name: 'GOOD GIRL', size: '100ml', oldPrice: 700, newPrice: 525, img: 'assets/photo_2025-08-30_16-13-29100.jpg' },
  { id: 'w3', category: 'women', name: 'BACCARAT ROUGE', size: '50ml', oldPrice: 500, newPrice: 400, img: 'assets/photo_2025-08-30_13-57-0450.jpg' },
  { id: 'w4', category: 'women', name: 'BACCARAT ROUGE', size: '100ml', oldPrice: 800, newPrice: 600, img: 'assets/photo_2025-08-30_16-13-29100.jpg' },
  { id: 'w5', category: 'women', name: "J'ADORE", size: '50ml', oldPrice: 500, newPrice: 375, img: 'assets/photo_2025-08-30_13-57-1850.jpg' },
  { id: 'w6', category: 'women', name: 'J\'ADORE', size: '100ml', oldPrice: 700, newPrice: 525, img: 'assets/photo_2025-08-30_16-13-29100.jpg' },
  { id: 'w7', category: 'women', name: 'HYPNOTIC POISON', size: '50ml', oldPrice: 500, newPrice: 375, img: 'assets/photo_2025-08-30_13-57-2950.jpg' },
  { id: 'w8', category: 'women', name: 'HYPNOTIC POISON', size: '100ml', oldPrice: 700, newPrice: 525, img: 'assets/photo_2025-08-30_16-13-29100.jpg' },
  { id: 'w9', category: 'women', name: 'VALENTINO DONNA BORN IN ROMA', size: '50ml', oldPrice: 500, newPrice: 375, img: 'assets/photo_2025-08-30_13-57-4050.jpg' },
  { id: 'w10', category: 'women', name: 'VALENTINO DONNA BORN IN ROMA', size: '100ml', oldPrice: 800, newPrice: 600, img: 'assets/photo_2025-08-30_16-13-29100.jpg' }
];

// cart state
let cart = {};

// helpers
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// render products
function renderProducts() {
  const grid = $('#products-grid');
  grid.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="badge">${p.category === 'men' ? 'رجالي' : 'حريمي'}</div>
      <img src="${p.img}" alt="${p.name} ${p.size}" loading="lazy"/>
      <h4>${p.name}</h4>
      <div class="meta">${p.size}</div>
      <div class="prices">
        <div class="old">${p.oldPrice} ج.م</div>
        <div class="new">${p.newPrice} ج.م</div>
      </div>
      <div style="margin-top:10px; display:flex; gap:8px; align-items:center;">
        <button class="btn add" data-id="${p.id}">Add to Cart</button>
        <button class="btn" onclick="quickView('${p.id}')">عرض سريع</button>
      </div>
    `;
    grid.appendChild(card);
  });
  // attach add listeners
  $$('.add').forEach(btn => btn.addEventListener('click', (e) => {
    const id = e.currentTarget.dataset.id;
    addToCart(id, 1, e.currentTarget);
  }));
}

// quick view (simple toast)
function quickView(id){
  const p = products.find(x=>x.id===id);
  showToast(`${p.name} — ${p.size} — السعر: ${p.newPrice} ج.م`);
}

// add to cart with a flying animation
function addToCart(id, qty=1, sourceBtn=null){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  if(cart[id]) cart[id].qty += qty; else cart[id] = {...p, qty};
  updateCartCount();
  showToast('تمت الإضافة إلى السلة ✔️');

  // flying clone animation
  if(sourceBtn){
    const img = sourceBtn.closest('.card').querySelector('img');
    if(img){
      const clone = img.cloneNode(true);
      const rect = img.getBoundingClientRect();
      clone.style.position = 'fixed';
      clone.style.left = rect.left + 'px';
      clone.style.top = rect.top + 'px';
      clone.style.width = rect.width + 'px';
      clone.style.transition = 'all .8s cubic-bezier(.2,.8,.2,1)';
      clone.style.zIndex = 9999;
      document.body.appendChild(clone);
      const cartBtn = document.getElementById('open-cart');
      const cartRect = cartBtn.getBoundingClientRect();
      setTimeout(()=>{
        clone.style.left = (cartRect.left + cartRect.width/2 - rect.width/4) + 'px';
        clone.style.top = (cartRect.top + cartRect.height/2 - rect.height/4) + 'px';
        clone.style.transform = 'scale(.2) rotate(20deg)';
        clone.style.opacity = '0.6';
      },20);
      setTimeout(()=> clone.remove(),900);
    }
  }

  renderCartItems();
}

// update cart count
function updateCartCount(){
  const total = Object.values(cart).reduce((s,i)=>s+i.qty,0);
  $('#cart-count').textContent = total;
}

// render cart
function renderCartItems(){
  const container = $('#cart-items');
  container.innerHTML = '';
  const keys = Object.keys(cart);
  if(keys.length===0){
    container.innerHTML = '<div style="color:var(--muted); text-align:center; padding:1rem">السلة فارغة</div>';
  } else {
    keys.forEach(k => {
      const it = cart[k];
      const el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML = `
        <img src="${it.img}" alt="${it.name}" />
        <div style="flex:1">
          <div style="font-weight:700">${it.name}</div>
          <div style="color:var(--muted)">${it.size}</div>
          <div style="margin-top:6px">سعر واحد <strong>${it.newPrice} ج.م</strong></div>
        </div>
        <div style="display:flex; flex-direction:column; gap:6px; align-items:center">
          <div style="display:flex; gap:6px; align-items:center">
            <button class="btn small dec" data-id="${it.id}">-</button>
            <div>${it.qty}</div>
            <button class="btn small inc" data-id="${it.id}">+</button>
          </div>
          <button class="btn small remove" data-id="${it.id}">حذف</button>
        </div>
      `;
      container.appendChild(el);
    });
    // attach listeners
    $$('.inc').forEach(b=>b.addEventListener('click', e=>{
      cart[e.currentTarget.dataset.id].qty++; renderCartItems(); updateCartCount(); updateTotal();
    }));
    $$('.dec').forEach(b=>b.addEventListener('click', e=>{
      const id=e.currentTarget.dataset.id;
      cart[id].qty = Math.max(1, cart[id].qty-1); renderCartItems(); updateCartCount(); updateTotal();
    }));
    $$('.remove').forEach(b=>b.addEventListener('click', e=>{ delete cart[e.currentTarget.dataset.id]; renderCartItems(); updateCartCount(); updateTotal(); }));
  }
  updateTotal();
}

function updateTotal(){
  const total = Object.values(cart).reduce((s,i)=>s + (i.qty * i.newPrice),0);
  $('#cart-total').textContent = total;
}

// cart open/close
$('#open-cart').addEventListener('click', ()=>{ $('#cart').setAttribute('aria-hidden','false'); });
$('#close-cart').addEventListener('click', ()=>{ $('#cart').setAttribute('aria-hidden','true'); });
$('#clear-cart').addEventListener('click', ()=>{ cart={}; renderCartItems(); updateCartCount(); updateTotal(); });

$('#checkout').addEventListener('click', ()=>{
  if(Object.keys(cart).length===0){ showToast('السلة فاضية'); return; }
  // simple fake checkout flow
  const total = Object.values(cart).reduce((s,i)=>s + (i.qty * i.newPrice),0);
  showToast('تم إرسال الطلب بنجاح — المجموع ' + total + ' ج.م');
  cart = {}; renderCartItems(); updateCartCount(); updateTotal(); $('#cart').setAttribute('aria-hidden','true');
});

// toast
function showToast(msg, time=2000){
  const t = $('#toast');
  t.textContent = msg; t.style.display='block'; t.setAttribute('aria-hidden','false');
  setTimeout(()=>{ t.style.display='none'; t.setAttribute('aria-hidden','true'); }, time);
}

// contact form handler (no server, just show toast)
$('#contact-form').addEventListener('submit', (e)=>{
  e.preventDefault();
  showToast('شكراً! تم استلام رسالتك وسنرد عليك قريباً.');
  e.currentTarget.reset();
});

// initialize
renderProducts();
renderCartItems();
updateCartCount();
updateTotal();
