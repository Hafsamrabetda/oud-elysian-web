document.addEventListener("DOMContentLoaded", () => {

  /* ===============================
     TOAST (GLOBAL)
     =============================== */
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

  window.showToast = showToast;

  /* ===============================
     CARRITO (BADGE + ANIMACIÓN)
     =============================== */
  function updateCartUI(animate = false) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const badge = document.querySelector(".cart-badge");
    const cartIcon = document.querySelector(".icon.cart");

    if (!badge || !cartIcon) return;

    badge.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    badge.style.display = cart.length ? "block" : "none";

    if (animate) {
      cartIcon.classList.add("bump");
      setTimeout(() => cartIcon.classList.remove("bump"), 400);
    }
  }

  window.updateCartUI = updateCartUI;
  updateCartUI();

  /* ===============================
     SPRAYS → AÑADIR AL CARRITO
     =============================== */
  document.querySelectorAll(".add-spray").forEach(button => {

    button.addEventListener("click", () => {

      const { id, name, price, image } = button.dataset;

      if (!id || !name || !price || !image) {
        console.error("Datos del spray incompletos");
        return;
      }

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existing = cart.find(item => item.id === id);

      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          id,
          title: name,
          price: parseFloat(price),
          qty: 1,
          image
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));

      updateCartUI(true);
      showToast("Spray añadido a la bolsa");
    });

  });

  /* ===============================
     AUTH (LOGIN / REGISTRO)
     =============================== */
  const userIcon = document.getElementById("user-icon");
  const modal = document.getElementById("auth-modal");
  const loginBox = document.getElementById("login-box");
  const registerBox = document.getElementById("register-box");

  // ⚠️ AQUÍ ESTABA TU ERROR: NO HAY return
  if (userIcon && modal) {

    userIcon.addEventListener("click", e => {
      e.preventDefault();
      modal.classList.remove("hidden");
    });

    document.getElementById("go-register")?.addEventListener("click", () => {
      loginBox.classList.add("hidden");
      registerBox.classList.remove("hidden");
    });

    document.getElementById("go-login")?.addEventListener("click", () => {
      registerBox.classList.add("hidden");
      loginBox.classList.remove("hidden");
    });

    document.getElementById("register-btn")?.addEventListener("click", () => {
      const name = document.getElementById("reg-name").value;
      const surname = document.getElementById("reg-surname").value;
      const birth = document.getElementById("reg-birth").value;
      const pass = document.getElementById("reg-pass").value;
      const pass2 = document.getElementById("reg-pass-repeat").value;

      if (!name || !surname || !birth || !pass || !pass2) {
        alert("Completa todos los campos");
        return;
      }

      if (pass !== pass2) {
        alert("Las contraseñas no coinciden");
        return;
      }

      localStorage.setItem("user", JSON.stringify({ name, surname, birth, pass }));
      showToast("Cuenta creada correctamente");

      registerBox.classList.add("hidden");
      loginBox.classList.remove("hidden");
    });

    document.getElementById("login-btn")?.addEventListener("click", () => {
      const user = JSON.parse(localStorage.getItem("user"));
      const pass = document.getElementById("login-pass").value;

      if (!user || pass !== user.pass) {
        alert("Usuario o contraseña incorrectos");
        return;
      }

      showToast(`Bienvenido/a ${user.name}`);
      modal.classList.add("hidden");
    });

    modal.addEventListener("click", e => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  }

});

/* ===============================
   PINTAR CARRITO (carrito.html)
   =============================== */
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");

if (cartItemsContainer && cartTotalEl) {

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Tu cesta está vacía</p>";
    cartTotalEl.textContent = "0,00 €";
  } else {
    cartItemsContainer.innerHTML = "";

    cart.forEach(item => {
      total += item.price * item.qty;

      const div = document.createElement("div");
      div.className = "cart-item";

      div.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <h3>${item.title}</h3>
        <span>${item.qty} × ${item.price.toFixed(2)} €</span>
      `;

      cartItemsContainer.appendChild(div);
    });

    cartTotalEl.textContent = total.toFixed(2) + " €";
  }
}

