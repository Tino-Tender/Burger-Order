let cart = [];

function addToCart(name, price) {
    let item = cart.find(i => i.name === name);

    if (item) {
        item.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    renderCart();
}

function renderCart() {
    let cartList = document.getElementById("cart");
    let total = document.getElementById("total");

    cartList.innerHTML = "";
    let sum = 0;

    cart.forEach(item => {
        sum += item.price * item.qty;

        cartList.innerHTML += `
            <li>
                ${item.name} x${item.qty} - $${item.price * item.qty}
            </li>
        `;
    });

    total.innerText = sum;
}

function clearCart() {
    cart = [];
    renderCart();
}
const CACHE_NAME = "burger-app-v1";
const urlsToCache = [
  "index.html",
  "style.css",
  "app.js"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});