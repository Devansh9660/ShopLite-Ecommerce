let cart = JSON.parse(localStorage.getItem("cart")) || [];

async function loadCategories() {
    const res = await fetch("/api/categories");
    const categories = await res.json();
    const select = document.getElementById("category");
    select.innerHTML = "<option value=''>All</option>";
    categories.forEach(c => {
        select.innerHTML += `<option value="${c.id}">${c.name}</option>`;
    });
}

async function loadProducts() {
    const search = document.getElementById("search").value;
    const category = document.getElementById("category").value;
    let url = "/api/products";
    if (search) url += `?search=${search}`;
    else if (category) url += `?category=${category}`;
    const res = await fetch(url);
    const products = await res.json();
    renderProducts(products);
}

function renderProducts(products) {
    const grid = document.getElementById("product-grid");
    grid.innerHTML = "";
    products.forEach(p => {
        grid.innerHTML += `
      <div class="product-card">
        <img src="${p.image_url}" alt="${p.name}" width="150">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <p>₹${p.price}</p>
        <p>Stock: ${p.stock}</p>
        <button onclick="addToCart(${p.id}, '${p.name}', ${p.price})">Add to Cart</button>
      </div>
    `;
    });
}

function addToCart(id, name, price) {
    const item = cart.find(i => i.product_id === id);
    if (item) item.quantity++;
    else cart.push({ product_id: id, name, price, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

function openCart() {
    document.getElementById("cart-section").classList.remove("hidden");
    updateCart();
}

function updateCart() {
    const itemsDiv = document.getElementById("cart-items");
    itemsDiv.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        itemsDiv.innerHTML += `
      <div>
        ${item.name} - ₹${item.price} x ${item.quantity}
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
    });
    document.getElementById("cart-total").innerText = "Total: ₹" + total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

document.getElementById("checkout-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const address = document.getElementById("address").value;

    if (!cart.length) {
        alert("Cart is empty");
        return;
    }

    const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer_name: name, customer_email: email, customer_address: address, items: cart })
    });

    const data = await res.json();
    if (data.orderId) {
        alert(`Order placed! ID: ${data.orderId}, Total: ₹${data.total}`);
        cart = [];
        localStorage.removeItem("cart");
        updateCart();
        loadProducts();
    } else {
        alert(data.message);
    }
});

loadCategories();
loadProducts();
