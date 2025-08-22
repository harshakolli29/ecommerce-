const products = [
  { id: 1, name: "T-Shirt", price: 19.99, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Sneakers", price: 49.99, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Backpack", price: 29.99, image: "https://via.placeholder.com/150" }
];

let cart = [];

function updateCartCount() {
  document.getElementById("cart-count").textContent = cart.length;
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    cart.push(product);
    updateCartCount();
    alert(`${product.name} added to cart!`);
  }
}

function renderProducts() {
  const productList = document.getElementById("product-list");
  products.forEach(product => {
    const productEl = document.createElement("div");
    productEl.className = "product";
    productEl.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>$${product.price.toFixed(2)}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(productEl);
  });
}

renderProducts();
