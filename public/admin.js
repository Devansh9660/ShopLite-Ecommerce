// Load products for admin
async function loadAdminProducts() {
  const res = await fetch("/api/products");
  const products = await res.json();
  const div = document.getElementById("admin-products");
  div.innerHTML = "";
  products.forEach(p => {
    div.innerHTML += `
      <div>
        ${p.name} - ₹${p.price} (Stock: ${p.stock})
        <button onclick="deleteProduct(${p.id})">Delete</button>
      </div>
    `;
  });
}

async function deleteProduct(id) {
  await fetch(`/api/products/${id}`, { method: "DELETE" });
  loadAdminProducts();
}

// Add product form
document.getElementById("product-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const product = {
    name: document.getElementById("pname").value,
    description: document.getElementById("pdesc").value,
    price: document.getElementById("pprice").value,
    stock: document.getElementById("pstock").value,
    category_id: document.getElementById("pcategory").value,
    image_url: document.getElementById("pimage").value
  };
  await fetch("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });
  loadAdminProducts();
});

// Load orders for admin
async function loadAdminOrders() {
  const res = await fetch("/api/orders");
  const orders = await res.json();
  const div = document.getElementById("admin-orders");
  div.innerHTML = "";
  orders.forEach(o => {
    div.innerHTML += `
      <div>
        Order #${o.id} - ${o.customer_name} - ₹${o.total_amount} - Status: ${o.status}
        <select onchange="updateOrderStatus(${o.id}, this.value)">
          <option value="PLACED" ${o.status === "PLACED" ? "selected" : ""}>PLACED</option>
          <option value="CONFIRMED" ${o.status === "CONFIRMED" ? "selected" : ""}>CONFIRMED</option>
          <option value="SHIPPED" ${o.status === "SHIPPED" ? "selected" : ""}>SHIPPED</option>
          <option value="DELIVERED" ${o.status === "DELIVERED" ? "selected" : ""}>DELIVERED</option>
          <option value="CANCELLED" ${o.status === "CANCELLED" ? "selected" : ""}>CANCELLED</option>
        </select>
      </div>
    `;
  });
}

async function updateOrderStatus(id, status) {
  await fetch(`/api/orders/${id}/status`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });
  loadAdminOrders();
}

// Initial load
loadAdminProducts();
loadAdminOrders();
