;/* ============================================================
   QuickBite — app.js
   Responsável por toda a lógica de comunicação com a API,
   renderização dos componentes e interações do usuário.
   ============================================================ */

const API = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:8000'
  : 'http://backend:8000';

// ------------------------------------------------------------
// Estado global
// ------------------------------------------------------------
let menu = [];
let cart = {};          // { item_id: { item, qty } }
let localOrders = [];
let activeCategory = 'Todos';

// ------------------------------------------------------------
// INICIALIZAÇÃO
// ------------------------------------------------------------
async function init() {
  try {
    const res = await fetch(`${API}/menu`);
    if (!res.ok) throw new Error('Falha ao carregar cardápio');
    menu = await res.json();
    renderCategories();
    renderMenu(menu);
  } catch (err) {
    document.getElementById('menuGrid').innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">⚠️</div>
        Não foi possível conectar ao servidor.<br>
        <small>Verifique se o backend está rodando em ${API}</small>
      </div>`;
  }
}

// ------------------------------------------------------------
// CATEGORIAS
// ------------------------------------------------------------
function renderCategories() {
  const cats = ['Todos', ...new Set(menu.map(i => i.category))];
  document.getElementById('categories').innerHTML = cats
    .map(c => `<button class="cat-btn ${c === activeCategory ? 'active' : ''}"
                        onclick="filterCat('${c}')">${c}</button>`)
    .join('');
}

function filterCat(cat) {
  activeCategory = cat;
  renderCategories();
  renderMenu(cat === 'Todos' ? menu : menu.filter(i => i.category === cat));
}

// ------------------------------------------------------------
// CARDÁPIO
// ------------------------------------------------------------
function renderMenu(items) {
  if (items.length === 0) {
    document.getElementById('menuGrid').innerHTML = `
      <div class="empty-state"><div class="empty-icon">🔍</div>Nenhum item nessa categoria.</div>`;
    return;
  }

  document.getElementById('menuGrid').innerHTML = items.map(item => `
    <div class="menu-card">
      <div class="card-emoji">${item.image_emoji}</div>
      <div class="card-category">${item.category}</div>
      <div class="card-name">${item.name}</div>
      <div class="card-desc">${item.description}</div>
      <div class="card-footer">
        <span class="card-price">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
        <button class="add-btn" onclick="addToCart('${item.id}')" title="Adicionar ao carrinho">+</button>
      </div>
    </div>`).join('');
}

// ------------------------------------------------------------
// CARRINHO — estado
// ------------------------------------------------------------
function addToCart(id) {
  const item = menu.find(m => m.id === id);
  if (!item) return;
  cart[id] ? cart[id].qty++ : (cart[id] = { item, qty: 1 });
  updateCartCount();
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  updateCartCount();
  renderCartPanel();
}

function getCartTotal() {
  return Object.values(cart).reduce((sum, { item, qty }) => sum + item.price * qty, 0);
}

function updateCartCount() {
  const total = Object.values(cart).reduce((s, v) => s + v.qty, 0);
  document.getElementById('cartCount').textContent = total;
}

// ------------------------------------------------------------
// CARRINHO — renderização
// ------------------------------------------------------------
function openCart() {
  renderCartPanel();
  document.getElementById('cartOverlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
}

function closeCartIfOutside(e) {
  if (e.target === document.getElementById('cartOverlay')) closeCart();
}

function renderCartPanel(confirmed = null) {
  const el = document.getElementById('cartContent');

  // Tela de confirmação pós-pedido
  if (confirmed) {
    el.innerHTML = `
      <div class="panel-header">
        <span class="panel-title">Pedido Confirmado!</span>
        <button class="close-btn" onclick="closeCart(); cart = {}; updateCartCount();">✕</button>
      </div>
      <div class="confirm-box">
        <div class="confirm-icon">✅</div>
        <div class="confirm-title">Pedido realizado com sucesso!</div>
        <p style="color:var(--muted);font-size:.9rem">Código do pedido:</p>
        <div class="confirm-id">#${confirmed.id}</div>
        <div class="confirm-status">Status: <strong>${confirmed.status}</strong></div>
        <p style="color:var(--muted);font-size:.85rem;margin-top:.8rem">
          Total: <strong style="color:var(--accent2)">R$ ${confirmed.total.toFixed(2).replace('.', ',')}</strong>
        </p>
        <button class="checkout-btn" style="margin-top:1.2rem"
                onclick="closeCart(); cart={}; updateCartCount();">Fechar</button>
      </div>`;
    return;
  }

  const items = Object.values(cart);

  // Carrinho vazio
  if (items.length === 0) {
    el.innerHTML = `
      <div class="panel-header">
        <span class="panel-title">Carrinho</span>
        <button class="close-btn" onclick="closeCart()">✕</button>
      </div>
      <div class="empty-state"><div class="empty-icon">🛒</div>Seu carrinho está vazio.</div>`;
    return;
  }

  // Carrinho com itens
  el.innerHTML = `
    <div class="panel-header">
      <span class="panel-title">Seu Pedido</span>
      <button class="close-btn" onclick="closeCart()">✕</button>
    </div>

    ${items.map(({ item, qty }) => `
      <div class="cart-item">
        <div class="ci-emoji">${item.image_emoji}</div>
        <div class="ci-info">
          <div class="ci-name">${item.name}</div>
          <div class="ci-price">R$ ${(item.price * qty).toFixed(2).replace('.', ',')}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
          <span class="qty-num">${qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
        </div>
      </div>`).join('')}

    <div class="cart-total">
      <span>Total</span>
      <span class="total-value">R$ ${getCartTotal().toFixed(2).replace('.', ',')}</span>
    </div>

    <div class="form-group">
      <label>Seu nome</label>
      <input type="text" id="custName" placeholder="Ex: João Silva" />
    </div>
    <div class="form-group">
      <label>Endereço de entrega</label>
      <input type="text" id="custAddr" placeholder="Rua, número, bairro" />
    </div>
    <button class="checkout-btn" onclick="submitOrder()">Confirmar Pedido 🚀</button>`;
}

// ------------------------------------------------------------
// CHECKOUT
// ------------------------------------------------------------
async function submitOrder() {
  const name = document.getElementById('custName')?.value?.trim();
  const addr = document.getElementById('custAddr')?.value?.trim();

  if (!name || !addr) {
    alert('Preencha seu nome e o endereço de entrega!');
    return;
  }

  const btn = document.querySelector('.checkout-btn');
  btn.disabled = true;
  btn.textContent = 'Enviando...';

  const payload = {
    customer_name: name,
    address: addr,
    items: Object.entries(cart).map(([item_id, { qty }]) => ({ item_id, quantity: qty })),
  };

  try {
    const res = await fetch(`${API}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error('Erro ao criar pedido');

    const order = await res.json();
    localOrders.unshift(order);
    renderCartPanel(order);
  } catch (err) {
    alert('Erro ao enviar pedido. Verifique o servidor.');
    btn.disabled = false;
    btn.textContent = 'Confirmar Pedido 🚀';
  }
}

// ------------------------------------------------------------
// ABA PEDIDOS
// ------------------------------------------------------------
function showOrdersList() {
  const el = document.getElementById('ordersList');

  if (localOrders.length === 0) {
    el.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📭</div>
        Nenhum pedido ainda.<br><small>Faça seu primeiro pedido!</small>
      </div>`;
    return;
  }

  el.innerHTML = localOrders.map(o => {
    const statusClass = 'status-' + o.status.replace(/\s/g, '');
    return `
      <div class="order-card">
        <div class="order-header">
          <span class="order-id">#${o.id}</span>
          <span class="status-badge ${statusClass}">${o.status}</span>
        </div>
        <div style="font-size:.85rem;color:var(--muted)">${o.customer_name} · ${o.address}</div>
        <div style="font-size:.85rem;color:var(--muted);margin-top:.3rem">${o.created_at}</div>
        <div style="font-family:'Syne',sans-serif;font-weight:700;color:var(--accent2);margin-top:.5rem">
          R$ ${o.total.toFixed(2).replace('.', ',')}
        </div>
      </div>`;
  }).join('');
}

// ------------------------------------------------------------
// TABS
// ------------------------------------------------------------
function showTab(tab) {
  document.querySelectorAll('.tab').forEach((t, i) => {
    t.classList.toggle('active', ['menu', 'orders'][i] === tab);
  });
  document.getElementById('menuTab').style.display    = tab === 'menu'   ? '' : 'none';
  document.getElementById('ordersTab').style.display  = tab === 'orders' ? '' : 'none';
  if (tab === 'orders') showOrdersList();
}

// ------------------------------------------------------------
// START
// ------------------------------------------------------------
init();
