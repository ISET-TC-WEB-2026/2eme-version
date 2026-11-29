const cards = document.querySelectorAll(".product-card");
let cart = [];

function filterProducts() {
  const text = document.querySelector("#search").value.toLowerCase();
  const cat = document.querySelector("#category").value;
  cards.forEach(card => {
    const name = card.querySelector(".product-title").textContent.toLowerCase();
    const okName = name.includes(text);
    const okCat = cat === "Tous" || card.dataset.category === cat;
    card.style.display = okName && okCat ? "block" : "none";
  });
}

document.querySelectorAll(".btn-ajouter").forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product-card");
    cart.push({
      name: card.querySelector(".product-title").textContent,
      emoji: card.querySelector(".product-image-container").textContent.trim(),
      price: Number(card.dataset.price)
    });
    showCart();
  });
});

function removeFromCart(index) {
  cart.splice(index, 1);
  showCart();
}

function showCart() {
  document.querySelector("#count").textContent = cart.length;
  document.querySelector("#headerCount").textContent = cart.length;
  document.querySelector("#list").innerHTML = cart.map((p, i) =>
    `<li>${p.emoji} ${p.name} - ${p.price} dt <button onclick="removeFromCart(${i})">❌</button></li>`
  ).join("");
  const total = cart.reduce((sum, p) => sum + p.price, 0);
  document.querySelector("#total").textContent = total.toFixed(3);
}

document.querySelector("#orderBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }
  document.querySelector("#orderForm").style.display = "block";
});

document.querySelector("#orderForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.querySelector("#name").value.trim();
  const phone = document.querySelector("#phone").value.trim();
  const msg = document.querySelector("#message");

  if (name === "") {
    alert("Le nom est obligatoire !");
    return;
  }
  if (phone.length !== 8 || isNaN(phone)) {
    alert("Le numéro de téléphone doit contenir exactement 8 chiffres !");
    return;
  }

  msg.textContent = "Merci " + name + " ! Votre commande a été envoyée ✅";
  msg.style.display = "block";
  cart = [];
  showCart();
  this.reset();
  this.style.display = "none";
});

document.querySelector("#search").addEventListener("input", filterProducts);
document.querySelector("#category").addEventListener("change", filterProducts);
