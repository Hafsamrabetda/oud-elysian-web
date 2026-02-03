console.log("perfume.js cargado");

/* ===== DATOS DE PERFUMES ===== */
const perfumes = {
  rosa: {
    title: "ROSE ELIXIR",
    price: "130,00 €",
    subtitle: "Agua de perfume · 100 ml",
    tag: "Floral y elegante",
    image: "imagenes/fotoperfumerosa.png",
    desc1: "Una rosa moderna y sofisticada.",
    desc2: "Pétalos de rosa, almizcle blanco y notas empolvadas."
  },
  vainilla: {
    title: "VAINILLA | 28",
    price: "125,00 €",
    subtitle: "Agua de perfume · 100 ml",
    tag: "Cálido y picante",
    image: "imagenes/fotoperfumevainilla.png",
    desc1: "Dulce, deliciosa y adictiva.",
    desc2: "Vainilla de Madagascar, azúcar moreno y haba tonka."
  },
  oud: {
    title: "OUD ROYAL",
    price: "145,00 €",
    subtitle: "Agua de perfume · 100 ml",
    tag: "Intenso y amaderado",
    image: "imagenes/fotoperfumeazul.png",
    desc1: "Fragancia profunda basada en oud árabe.",
    desc2: "Maderas nobles y especias orientales."
  },
  ambar: {
    title: "AMBER NOIR",
    price: "140,00 €",
    subtitle: "Agua de perfume · 100 ml",
    tag: "Cálido y sensual",
    image: "imagenes/fotoperfumeambar.png",
    desc1: "Ámbar oscuro y envolvente.",
    desc2: "Ámbar, vainilla y maderas orientales."
  }
};

/* ===== OBTENER PERFUME ===== */
const params = new URLSearchParams(window.location.search);
const producto = params.get("producto");
const data = perfumes[producto];

if (!data) {
  document.body.innerHTML = "<h1>Producto no encontrado</h1>";
  throw new Error("Producto no válido");
}

/* ===== FONDO ===== */
document.body.classList.add(`bg-${producto}`);

/* ===== PINTAR ===== */
document.getElementById("product-title").textContent = data.title;
document.getElementById("product-price").textContent = data.price;
document.getElementById("product-subtitle").textContent = data.subtitle;
document.getElementById("product-tag").textContent = data.tag;
document.getElementById("product-image").src = data.image;
document.getElementById("product-desc-1").textContent = data.desc1;
document.getElementById("product-desc-2").textContent = data.desc2;

/* ===== CANTIDAD ===== */
let qty = 1;
const qtyEl = document.getElementById("qty");

document.getElementById("plus").onclick = () => {
  if (qty < 10) qtyEl.textContent = ++qty;
};

document.getElementById("minus").onclick = () => {
  if (qty > 1) qtyEl.textContent = --qty;
};

/* ===== AÑADIR AL CARRITO ===== */
document.querySelector(".add-cart").onclick = () => {

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const found = cart.find(p => p.id === producto);

  if (found) {
    found.qty += qty;
  } else {
    cart.push({
      id: producto,
      title: data.title,
      price: parseFloat(data.price.replace(",", ".")),
      qty,
      image: data.image
    });
  }

localStorage.setItem("cart", JSON.stringify(cart));

// 🔥 actualizar carrito + animación
if (window.updateCartUI) {
  window.updateCartUI(true);
}

// reset cantidad
qty = 1;
qtyEl.textContent = "1";

showToast("Añadido a la cesta");


/* ===== TOAST ===== */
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
  }, 2000);
}}
