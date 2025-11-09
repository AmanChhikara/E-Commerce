const products = [
  { id: 1, name: "Wireless Headphones", price: 1299, image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d", badge: "Sale", rating: 4.5 },
  { id: 2, name: "Smart Watch", price: 2999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30", rating: 4.8 },
  { id: 3, name: "Bluetooth Speaker", price: 1499, image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf", badge: "Hot", rating: 4.2 },
  { id: 4, name: "Gaming Mouse", price: 899, image: "https://www.shutterstock.com/image-photo/black-illuminated-gaming-computer-mouse-600nw-2502851191.jpg", rating: 4.6 },
  { id: 5, name: "Mechanical Keyboard", price: 2499, image: "https://m.media-amazon.com/images/I/61QxkJGYxeL._AC_UF1000,1000_QL80_.jpg", badge: "New", rating: 4.9 },
  { id: 6, name: "VR Headset", price: 4999, image: "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9", rating: 4.7 },
  { id: 7, name: "DSLR Camera", price: 25999, image: "https://poojaelectronics.in/storage/2023/08/Nikon-D7500-DSLR-Camera-with-18-140mm-Lens-Online-Buy-India_01.jpg", badge: "Best Seller", rating: 4.9 },
  { id: 8, name: "Gaming Laptop", price: 74999, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8", rating: 4.8 },
  { id: 9, name: "Smartphone", price: 19999, image: "https://images.unsplash.com/photo-1510552776732-03e61cf4b144", rating: 4.5 },
  { id: 10, name: "Fitness Tracker", price: 1499, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_lQQ-XxpLle8x0hm3kcnQYq2X9OohzUkReg&s", badge: "Trending", rating: 4.3 }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

const productList = document.getElementById('product-list');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('close-cart');
const searchInput = document.getElementById('search');
const themeBtn = document.getElementById('theme-btn');
const navMenu = document.getElementById('nav-menu');
const menuToggle = document.getElementById('menu-toggle');

// Display products
function displayProducts(filteredProducts = products) {
  productList.innerHTML = filteredProducts.map(p => `
    <div class="product">
      ${p.badge ? `<div class="badge">${p.badge}</div>` : ""}
      <img src="${p.image}?auto=format&fit=crop&w=600&q=80" alt="${p.name}">
      <div class="product-content">
        <h3>${p.name}</h3>
        <div class="rating">${"★".repeat(Math.round(p.rating))}</div>
        <p><strong>₹${p.price}</strong></p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
  `).join('');
}

// Cart functionality
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity++;
  else cart.push({ ...product, quantity: 1 });
  updateCart();
}
function updateCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}
function renderCart() {
  cartItems.innerHTML = cart.map(item => `
    <li>${item.name} x${item.quantity} — ₹${item.price * item.quantity}
      <button onclick="removeFromCart(${item.id})">❌</button>
    </li>
  `).join('');
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = total;
}
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
  renderCart();
}

// Events
cartBtn.addEventListener('click', () => { cartModal.classList.remove('hidden'); renderCart(); });
closeCart.addEventListener('click', () => { cartModal.classList.add('hidden'); });
searchInput.addEventListener('input', e => {
  const value = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(value));
  displayProducts(filtered);
});
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') { document.body.classList.add('dark'); themeBtn.textContent="☀️"; }
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeBtn.textContent = isDark?"☀️":"🌙";
  localStorage.setItem('theme', isDark?"dark":"light");
});
menuToggle.addEventListener('click', () => navMenu.classList.toggle('show'));

// Init
displayProducts();
updateCart();
