const products = [
  { id: 1, name: "Pixel 9 Pro", price: 754999, img: "tel2.webp" },
  { id: 2, name: " Acer Nitro 5", price: 74990, img: "noutt.webp" },
  { id: 3, name: "Sennheiser 4.50btnc", price: 356900, img: "naush.webp" },
];

const homeSection = document.getElementById('homeSection');
const catalogSection = document.getElementById('catalogSection');
const cartSection = document.getElementById('cartSection');

const navHome = document.getElementById('navHome');
const navCatalog = document.getElementById('navCatalog');
const navCart = document.getElementById('navCart');

function showSection(section) {
  [homeSection, catalogSection, cartSection].forEach(s => s.classList.remove('active'));
  [navHome, navCatalog, navCart].forEach(n => n.classList.remove('active'));

  if (section === 'home') { homeSection.classList.add('active'); navHome.classList.add('active'); }
  if (section === 'catalog') { catalogSection.classList.add('active'); navCatalog.classList.add('active'); renderCatalog(); }
  if (section === 'cart') { cartSection.classList.add('active'); navCart.classList.add('active'); renderCart(); }
}

navHome.onclick = e => { e.preventDefault(); showSection('home'); }
navCatalog.onclick = e => { e.preventDefault(); showSection('catalog'); }
navCart.onclick = e => { e.preventDefault(); showSection('cart'); }
document.getElementById('goCatalog').onclick = () => showSection('catalog');

function renderCatalog() {
  const productList = document.getElementById('productList');
  productList.innerHTML = '';
  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.price} ₸</p>
      <button onclick="addToCart(${p.id})">В корзину</button>
    `;
    productList.appendChild(div);
  });
}

function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(id) {
  const cart = getCart();
  const item = products.find(p => p.id === id);
  cart.push(item);
  saveCart(cart);
  alert(`Добавлено: ${item.name}`);
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById('cartItems');
  const totalPriceEl = document.getElementById('totalPrice');
  const cart = getCart();
  cartItems.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p>Корзина пуста 😔</p>';
  } else {
    cart.forEach(item => {
      const div = document.createElement('div');
      div.innerHTML = `<strong>${item.name}</strong> — ${item.price} ₸`;
      cartItems.appendChild(div);
      total += item.price;
    });
  }

  totalPriceEl.textContent = `${total} ₸`;
}

document.getElementById('clearCart').onclick = () => { localStorage.removeItem('cart'); renderCart(); }
document.getElementById('payBtn').onclick = () => {
  const cart = getCart();
  if (cart.length === 0) alert("Корзина пуста!");
  else { alert("✅ Оплата успешно произведена!"); localStorage.removeItem('cart'); renderCart(); }
}

const contactModal = document.getElementById('contactModal');
const contactLink = document.getElementById('contactLink');
const closeModal = document.getElementById('closeModal');

contactLink.onclick = e => { e.preventDefault(); contactModal.classList.remove('hidden'); }
closeModal.onclick = () => contactModal.classList.add('hidden');
window.onclick = e => { if (e.target === contactModal) contactModal.classList.add('hidden'); }

showSection('home');
