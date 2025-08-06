
const products = [
  { id: 1, title: "Tie-Dye Lounge Set", price: 150, image: "assets/product-1.jpg" },
  { id: 2, title: "Sunburst Tracksuit", price: 150, image: "assets/product-2.jpg" },
  { id: 3, title: "Retro Red Streetwear", price: 150, image: "assets/product-3.jpg" },
  { id: 4, title: "Urban Sportwear Combo", price: 150, image: "assets/product-4.jpg" },
  { id: 5, title: "Oversized Knit & Coat", price: 150, image: "assets/product-5.jpg" },
  { id: 6, title: "Chic Monochrome Blazer", price: 150, image: "assets/product-6.jpg" },
];  

const productGrid = document.getElementById("productGrid");
const selectedItemsContainer = document.getElementById("selectedItems");
const progressBar = document.getElementById("progressBar").querySelector("div");
const progressText = document.getElementById("progressText");
const subtotalEl = document.getElementById("subtotal");
const discountEl = document.getElementById("discount");
const totalEl = document.getElementById("total");
const discountLabel = document.getElementById("discountLabel");
const addToCartBtn = document.getElementById("addToCartBtn");

let selectedItems = [];

function renderProducts() {
  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <h4>${product.title}</h4>
      <p>$${product.price.toFixed(2)}</p>
      <button onclick="toggleBundle(${product.id})" id="btn-${product.id}">
        Add to Bundle <span>+</span>
      </button>
    `;
    productGrid.appendChild(card);
  });
}

function toggleBundle(id) {
  const product = products.find(p => p.id === id);
  const index = selectedItems.findIndex(p => p.id === id);
  const button = document.getElementById(`btn-${id}`);

  if (index > -1) {
    selectedItems.splice(index, 1);
    button.innerHTML = `Add to Bundle <span>+</span>`;
    button.classList.remove("active");
  } else {
    selectedItems.push({ ...product, quantity: 1 });
    button.innerHTML = `Added to Bundle <span>&#10003;</span>`;
    button.classList.add("active");
  }
  updateSidebar();
}

function updateSidebar() {
  selectedItemsContainer.innerHTML = "";

  const totalItems = selectedItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  progressText.innerText = `${selectedItems.length}/3`;

  if (selectedItems.length === 0) {
    selectedItemsContainer.innerHTML = '<p class="empty-message">No products selected</p>';
  } else {
    selectedItems.forEach(item => {
      const div = document.createElement("div");
      div.className = "selected-item";
      div.innerHTML = `
        <img src="${item.image}" alt="${item.title}" />
        <div class="item-details">
          <span class="item-title">${item.title}</span>
          <span class="item-price">₹${item.price.toLocaleString()}</span>
        </div>
        <div class="quantity-stepper">
          <button class="qty-btn minus" onclick="updateQuantity(${item.id}, -1)" ${item.quantity <= 1 ? 'disabled' : ''}>−</button>
          <span class="qty-display">${item.quantity || 1}</span>
          <button class="qty-btn plus" onclick="updateQuantity(${item.id}, 1)">+</button>
        </div>
        <button class="remove-btn" onclick="removeFromSidebar(${item.id})" title="Remove from bundle">🗑️</button>
      `;
      selectedItemsContainer.appendChild(div);
    });
  }

  const progressPercent = Math.min((selectedItems.length / 3) * 100, 100);
  progressBar.style.width = `${progressPercent}%`;

  const subtotal = selectedItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const discount = selectedItems.length >= 3 ? subtotal * 0.3 : 0;
  const total = subtotal - discount;

  subtotalEl.innerText = `$${subtotal.toLocaleString()}`;
  discountEl.innerText = `$${discount.toLocaleString()}`;
  totalEl.innerText = `$${total.toLocaleString()}`;

  if (selectedItems.length >= 3) {
    discountLabel.style.display = "flex";
    progressBar.style.background = "linear-gradient(90deg, #28a745, #20c997)";
    addToCartBtn.disabled = false;
    addToCartBtn.classList.add("active");
    addToCartBtn.onclick = addBundleToCart;
    addToCartBtn.textContent = `Proceed to Checkout (${selectedItems.length} items)`;
  } else {
    discountLabel.style.display = "none";
    progressBar.style.background = "linear-gradient(90deg, #007bff, #0056b3)";
    addToCartBtn.disabled = true;
    addToCartBtn.classList.remove("active");
    addToCartBtn.onclick = null;
    addToCartBtn.textContent = `Add 3 items to Cart`;
  }
}

function updateQuantity(id, change) {
  const item = selectedItems.find(p => p.id === id);
  if (item) {
    const newQuantity = (item.quantity || 1) + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      item.quantity = newQuantity;
      updateSidebar();
    }
  }
}

function removeFromSidebar(id) {
  const index = selectedItems.findIndex(p => p.id === id);
  if (index > -1) {
    selectedItems.splice(index, 1);
    const button = document.getElementById(`btn-${id}`);
    button.classList.remove("active");
    button.innerHTML = `Add to Bundle <span>+</span>`;
    updateSidebar();
  }
}

function addBundleToCart() {
  console.log("Selected Bundle:", selectedItems);
  const subtotal = selectedItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const discount = selectedItems.length >= 3 ? subtotal * 0.3 : 0;
  const total = subtotal - discount;

  alert(`Bundle added to cart! 
  
${selectedItems.length} items selected:
${selectedItems.map(item => `• ${item.title} (Qty: ${item.quantity || 1}) - ₹${(item.price * (item.quantity || 1)).toLocaleString()}`).join('\n')}

Subtotal: ₹${subtotal.toLocaleString()}
Discount: ₹${discount.toLocaleString()}
Total: ₹${total.toLocaleString()}

Thank you for your purchase!`);
}

renderProducts();
updateSidebar();
