let cart = [];

// Add item to cart
function addToCart(item, price) {
  const existingItem = cart.find(i => i.name === item);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ name: item, price: price, quantity: 1 });
  }
  updateCart();
}

// Update cart display
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  if (!cartItems || !cartTotal) return; // if not on user page

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    cartItems.innerHTML += `
      <li>${item.name} (x${item.quantity}) - R${item.price * item.quantity}
        <button onclick="removeFromCart(${index})">❌</button>
      </li>
    `;
  });

  cartTotal.innerText = total;
}

// Remove item from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Place order (saves to localStorage for admin)
function placeOrder(event) {
  event.preventDefault();
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const name = document.getElementById("name").value;
  const address = document.getElementById("address").value;
  const phone = document.getElementById("phone").value;

  let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Save order to localStorage with status = Pending
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push({
    name,
    address,
    phone,
    items: [...cart],
    total,
    status: "Pending"
  });
  localStorage.setItem("orders", JSON.stringify(orders));

  document.getElementById("order-confirmation").innerText =
    `Thank you, ${name}! Your order is pending approval. 📦`;

  cart = [];
  updateCart();
  event.target.reset();
}

// Load orders in admin dashboard
function loadOrders() {
  const ordersList = document.getElementById("orders-list");
  if (!ordersList) return; // not on admin page

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  ordersList.innerHTML = "";

  orders.forEach((order, index) => {
    let items = order.items.map(i => `${i.name} (x${i.quantity})`).join(", ");
    ordersList.innerHTML += `
      <tr>
        <td>${order.name}</td>
        <td>${order.phone}</td>
        <td>${order.address}</td>
        <td>${items}</td>
        <td>R${order.total}</td>
        <td>${order.status}</td>
        <td>
          <button class="approve" onclick="approveOrder(${index})">✅ Approve</button>
          <button class="decline" onclick="declineOrder(${index})">❌ Decline</button>
          <button class="edit" onclick="editOrder(${index})">✏️ Edit</button>
          <button class="delete" onclick="deleteOrder(${index})">🗑️ Delete</button>
        </td>
      </tr>
    `;
  });
}

// Approve order
function approveOrder(index) {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders[index].status = "Approved";
  localStorage.setItem("orders", JSON.stringify(orders));
  loadOrders();
}

// Decline order
function declineOrder(index) {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders[index].status = "Declined";
  localStorage.setItem("orders", JSON.stringify(orders));
  loadOrders();
}

// Delete order
function deleteOrder(index) {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.splice(index, 1);
  localStorage.setItem("orders", JSON.stringify(orders));
  loadOrders();
}

// Edit order (example: update address)
function editOrder(index) {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  let newAddress = prompt("Enter new delivery address:", orders[index].address);
  if (newAddress) {
    orders[index].address = newAddress;
    localStorage.setItem("orders", JSON.stringify(orders));
    loadOrders();
  }
}

// Auto-load orders if on admin page
window.onload = loadOrders;




