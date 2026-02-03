document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     CARRITO
     ========================= */

  const cartItemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  }

  function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function renderCart() {
    const cart = getCart();
    cartItemsEl.innerHTML = "";

    if (cart.length === 0) {
      cartItemsEl.innerHTML = "<p>Tu cesta está vacía.</p>";
      totalEl.textContent = "0,00 €";
      return;
    }

    let total = 0;

    cart.forEach(item => {
      total += item.price * item.qty;

      const div = document.createElement("div");
      div.className = "cart-item";

      div.innerHTML = `
        <img src="${item.image}" alt="">
        <div>
          <h3>${item.title}</h3>
          <div class="price">${item.price.toFixed(2)} €</div>
        </div>

        <div class="cart-qty">
          <button class="minus">−</button>
          <span>${item.qty}</span>
          <button class="plus">+</button>
        </div>

        <button class="remove-btn">Eliminar</button>
      `;

      div.querySelector(".plus").onclick = () => {
        item.qty++;
        saveCart(cart);
        renderCart();
      };

      div.querySelector(".minus").onclick = () => {
        if (item.qty > 1) item.qty--;
        else cart.splice(cart.indexOf(item), 1);
        saveCart(cart);
        renderCart();
      };

      div.querySelector(".remove-btn").onclick = () => {
        saveCart(cart.filter(p => p !== item));
        renderCart();
      };

      cartItemsEl.appendChild(div);
    });

    totalEl.textContent = total.toFixed(2) + " €";
  }

  renderCart();

  /* =========================
     PAGAR
     ========================= */

  const payBtn = document.getElementById("pay-btn");

  if (payBtn) {
    payBtn.addEventListener("click", () => {
      const cart = getCart();

      if (cart.length === 0) {
        showToast("Tu cesta está vacía");
        return;
      }

      localStorage.removeItem("cart");
      showToast("Gracias por su compra");

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1800);
    });
  }

  /* =========================
     TOAST
     ========================= */

  function showToast(text) {
    let toast = document.querySelector(".toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      document.body.appendChild(toast);
    }

    toast.textContent = text;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

});
