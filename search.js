document.addEventListener("DOMContentLoaded", () => {

  const searchInput = document.getElementById("search-input");
  const searchWrapper = document.querySelector(".icon.search");
  const searchIcon = document.querySelector(".icon.search svg");

  if (!searchInput || !searchWrapper) return;

  // 👉 FORZAR FOCO PARA QUE APAREZCA EL INPUT
  searchWrapper.addEventListener("click", () => {
    searchInput.focus();
  });

  // Normalizar texto (quita tildes)
  function normalize(text) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  // Productos buscables
  const products = [
    { name: "vainilla", url: "perfume.html?producto=vainilla" },
    { name: "oud", url: "perfume.html?producto=oud" },
    { name: "rosa", url: "perfume.html?producto=rosa" },
    { name: "ambar", url: "perfume.html?producto=ambar" },

    { name: "spray oud", url: "#sprays" },
    { name: "spray vainilla", url: "#sprays" },
    { name: "spray rosa", url: "#sprays" },
    { name: "spray ambar", url: "#sprays" }
  ];

  function runSearch() {
    const query = normalize(searchInput.value.trim());
    if (!query) return;

    const result = products.find(p =>
      normalize(p.name).includes(query)
    );

    if (result) {
      window.location.href = result.url;
    } else {
      showSearchError();
    }
  }

  // Buscar con ENTER
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      runSearch();
    }
  });

  // Buscar con click en la lupa
  if (searchIcon) {
    searchIcon.addEventListener("click", runSearch);
  }

  // Toast de error
  function showSearchError() {
    let toast = document.querySelector(".toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      document.body.appendChild(toast);
    }

    toast.textContent = "Producto no encontrado";
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

});
