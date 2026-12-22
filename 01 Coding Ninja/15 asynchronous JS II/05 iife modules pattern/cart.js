const items = [
  { id: 1, productName: 'Product1', price: 10 },
  { id: 2, productName: 'Product2', price: 20 },
  { id: 3, productName: 'Product3', price: 30 }
];

// Cart Array
let cart = [];

const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart-list");
const totalPrice = document.getElementById("total-price");

// Display Products
items.forEach((item) => {

  const product = document.createElement("div");
  const cartButton = document.createElement("button");

  product.className = "product-card";

  product.innerHTML = `
      <h3>${item.productName}</h3>
      <p>Price: $${item.price}</p>
      <p>ID: ${item.id}</p>
  `;

  cartButton.innerText = "Add to Cart";

  cartButton.addEventListener("click", () => {
      addToCart(item.id);
  });

  product.appendChild(cartButton);
  productList.appendChild(product);
});


// Add to Cart Function
function addToCart(id) {

  const existingItem = cart.find((item) => item.id === id);

  if (existingItem) {

      existingItem.quantity++;

  } else {

      const product = items.find((item) => item.id === id);

      cart.push({
          ...product,
          quantity: 1
      });

  }

  displayCart();
}


// Display Cart Function
function displayCart() {

  cartList.innerHTML = "";

  cart.forEach((item) => {

      const cartItem = document.createElement("div");

      cartItem.className = "cart-item";

      cartItem.innerHTML = `
          <h3>${item.productName}</h3>
          <p>Price: $${item.price}</p>
          <p>Quantity: ${item.quantity}</p>
          <p>Subtotal: $${item.price * item.quantity}</p>
          <button class="remove-btn">Remove</button>
      `;

      cartItem.querySelector(".remove-btn").addEventListener("click", () => {
          removeFromCart(item.id);
      });

      cartList.appendChild(cartItem);

  });

  calculateTotal();
}


// Remove From Cart
function removeFromCart(id) {

  cart = cart.filter((item) => item.id !== id);

  displayCart();

}


// Calculate Total Price
function calculateTotal() {

  const total = cart.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
  }, 0);

  totalPrice.innerText = `Total: $${total}`;
}