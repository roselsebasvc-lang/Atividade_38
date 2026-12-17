const CART_STORAGE_KEY = "torraviva_cart_v1";

function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2600);
}

function addToCart(productId, variant, quantity = 1) {
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product) return;

  const chosenVariant = variant || product.variants[0];
  const cart = loadCart();
  const existing = cart.find(
    (entry) => entry.id === product.id && entry.variant === chosenVariant
  );

  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      variant: chosenVariant,
      qty: quantity,
    });
  }

  saveCart(cart);
  renderCart();
  showToast(`"${product.name}" adicionado ao carrinho.`);
}

function updateCartItemQty(index, delta) {
  const cart = loadCart();
  if (!cart[index]) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart(cart);
  renderCart();
}

function renderCart() {
  const cart = loadCart();
  const countEl = document.getElementById("cart-count");
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  if (countEl) countEl.textContent = String(totalQty);
  if (totalEl) totalEl.textContent = formatBRL(totalPrice);
  if (!itemsEl) return;

  itemsEl.replaceChildren();

  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.style.color = "var(--color-text-muted)";
    empty.textContent = "Seu carrinho está vazio. Adicione um café ou acessório!";
    itemsEl.appendChild(empty);
    return;
  }

  cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const meta = document.createElement("div");
    meta.className = "cart-item-meta";

    const title = document.createElement("strong");
    title.textContent = item.name;

    const variant = document.createElement("small");
    variant.textContent = `${item.variant} • ${formatBRL(item.price)}`;

    meta.append(title, variant);

    const actions = document.createElement("div");
    actions.className = "cart-item-actions";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.textContent = "-";
    minusBtn.setAttribute("aria-label", `Diminuir quantidade de ${item.name}`);
    minusBtn.addEventListener("click", () => updateCartItemQty(index, -1));

    const qtySpan = document.createElement("span");
    qtySpan.textContent = String(item.qty);

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.textContent = "+";
    plusBtn.setAttribute("aria-label", `Aumentar quantidade de ${item.name}`);
    plusBtn.addEventListener("click", () => updateCartItemQty(index, 1));

    actions.append(minusBtn, qtySpan, plusBtn);
    row.append(meta, actions);
    itemsEl.appendChild(row);
  });
}

function setupCartDrawer() {
  const openBtn = document.getElementById("open-cart-btn");
  const closeBtn = document.getElementById("close-cart-btn");
  const backdrop = document.getElementById("cart-backdrop");
  const drawer = document.getElementById("cart-drawer");
  const checkoutBtn = document.getElementById("checkout-btn");

  function openCart() {
    backdrop?.classList.remove("hidden");
    drawer?.classList.remove("hidden");
  }

  function closeCart() {
    backdrop?.classList.add("hidden");
    drawer?.classList.add("hidden");
  }

  openBtn?.addEventListener("click", openCart);
  closeBtn?.addEventListener("click", closeCart);
  backdrop?.addEventListener("click", closeCart);

  checkoutBtn?.addEventListener("click", () => {
    const cart = loadCart();
    if (cart.length === 0) {
      showToast("Adicione pelo menos um item antes de finalizar.");
      return;
    }
    saveCart([]);
    renderCart();
    closeCart();
    showToast("Pedido simulado com sucesso! Obrigado por comprar na Torra Viva.");
  });
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const thumbLink = document.createElement("a");
  thumbLink.href = `produto.html?id=${encodeURIComponent(product.id)}`;
  thumbLink.className = "product-thumb";
  thumbLink.innerHTML = getProductIllustration(product.iconType, product.accent);

  const tag = document.createElement("span");
  tag.className = "product-tag";
  tag.textContent = product.tag;
  thumbLink.appendChild(tag);

  const body = document.createElement("div");
  body.className = "product-body";

  const category = document.createElement("span");
  category.className = "product-category";
  category.textContent = product.category;

  const titleLink = document.createElement("a");
  titleLink.href = `produto.html?id=${encodeURIComponent(product.id)}`;
  const title = document.createElement("h3");
  title.className = "product-title";
  title.textContent = product.name;
  titleLink.appendChild(title);

  const notes = document.createElement("p");
  notes.className = "product-notes";
  notes.textContent = product.notes;

  const priceRow = document.createElement("div");
  priceRow.className = "product-price-row";

  const price = document.createElement("strong");
  price.className = "product-price";
  price.textContent = formatBRL(product.price);

  const rating = document.createElement("span");
  rating.className = "product-rating";
  rating.textContent = `★ ${product.rating}`;

  priceRow.append(price, rating);

  const actions = document.createElement("div");
  actions.className = "product-actions";

  const detailsBtn = document.createElement("a");
  detailsBtn.href = `produto.html?id=${encodeURIComponent(product.id)}`;
  detailsBtn.className = "btn btn-outline";
  detailsBtn.textContent = "Ver detalhes";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "btn btn-primary";
  addBtn.textContent = "+ Carrinho";
  addBtn.addEventListener("click", () => addToCart(product.id, product.variants[0], 1));

  actions.append(detailsBtn, addBtn);
  body.append(category, titleLink, notes, priceRow, actions);
  card.append(thumbLink, body);
  return card;
}

function initHomePage() {
  const featuredGrid = document.getElementById("featured-grid");
  if (!featuredGrid) return;

  const featuredProducts = PRODUCTS.filter((product) => product.featured).slice(0, 4);
  featuredProducts.forEach((product) => {
    featuredGrid.appendChild(createProductCard(product));
  });
}

function initListingPage() {
  const grid = document.getElementById("products-grid");
  const emptyState = document.getElementById("empty-state");
  const counter = document.getElementById("results-counter");
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");
  const categoryButtons = document.querySelectorAll(".filter-chip");

  if (!grid) return;

  let activeCategory = "Todos";

  function applyFilters() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const sortBy = sortSelect?.value || "default";

    let filtered = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === "Todos" || product.category === activeCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.notes.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === "price-asc") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    }

    grid.replaceChildren();
    if (filtered.length === 0) {
      emptyState?.classList.remove("hidden");
    } else {
      emptyState?.classList.add("hidden");
      filtered.forEach((product) => grid.appendChild(createProductCard(product)));
    }

    if (counter) {
      const label = filtered.length === 1 ? "produto" : "produtos";
      counter.textContent = `${filtered.length} ${label}`;
    }
  }

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      categoryButtons.forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      activeCategory = button.dataset.category || "Todos";
      applyFilters();
    });
  });

  searchInput?.addEventListener("input", applyFilters);
  sortSelect?.addEventListener("change", applyFilters);

  applyFilters();
}

function initDetailPage() {
  const container = document.getElementById("product-detail-container");
  const breadcrumbName = document.getElementById("breadcrumb-product");
  const relatedGrid = document.getElementById("related-grid");

  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const product = PRODUCTS.find((item) => item.id === requestedId) || PRODUCTS[0];

  document.title = `${product.name} — Torra Viva`;
  if (breadcrumbName) breadcrumbName.textContent = product.name;

  let selectedVariant = product.variants[0];
  let quantity = 1;

  // Galeria / Ilustração
  const gallery = document.createElement("div");
  gallery.className = "detail-gallery";
  gallery.innerHTML = getProductIllustration(product.iconType, product.accent);

  const badges = document.createElement("div");
  badges.className = "detail-badges";
  [product.category, product.tag, `★ ${product.rating}`].forEach((text) => {
    const badge = document.createElement("span");
    badge.className = "detail-badge";
    badge.textContent = text;
    badges.appendChild(badge);
  });
  gallery.appendChild(badges);

  // Informações do produto
  const info = document.createElement("div");
  info.className = "detail-info";

  const catLabel = document.createElement("span");
  catLabel.className = "product-category";
  catLabel.textContent = product.category;

  const title = document.createElement("h1");
  title.textContent = product.name;

  const price = document.createElement("div");
  price.className = "detail-price";
  price.textContent = formatBRL(product.price);

  const description = document.createElement("p");
  description.className = "detail-description";
  description.textContent = product.description;

  const notesBox = document.createElement("p");
  notesBox.innerHTML = `<strong>Destaques sensoriais / uso:</strong> `;
  notesBox.append(document.createTextNode(product.notes));

  const specsGrid = document.createElement("div");
  specsGrid.className = "specs-grid";
  Object.entries(product.specs).forEach(([key, value]) => {
    const box = document.createElement("div");
    box.className = "spec-box";
    const label = document.createElement("span");
    label.textContent = key;
    const val = document.createElement("strong");
    val.textContent = value;
    box.append(label, val);
    specsGrid.appendChild(box);
  });

  // Variações
  const variantGroup = document.createElement("div");
  variantGroup.className = "variant-group";
  const variantLabel = document.createElement("label");
  variantLabel.textContent = "Escolha a opção:";
  const variantOptions = document.createElement("div");
  variantOptions.className = "variant-options";

  product.variants.forEach((variant, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `variant-btn ${index === 0 ? "active" : ""}`;
    btn.textContent = variant;
    btn.addEventListener("click", () => {
      variantOptions.querySelectorAll(".variant-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedVariant = variant;
    });
    variantOptions.appendChild(btn);
  });

  variantGroup.append(variantLabel, variantOptions);

  // Quantidade + Compra
  const buyRow = document.createElement("div");
  buyRow.className = "buy-row";

  const qtyControl = document.createElement("div");
  qtyControl.className = "qty-control";

  const decBtn = document.createElement("button");
  decBtn.type = "button";
  decBtn.textContent = "-";
  decBtn.setAttribute("aria-label", "Diminuir quantidade");

  const qtyValue = document.createElement("span");
  qtyValue.textContent = "1";

  const incBtn = document.createElement("button");
  incBtn.type = "button";
  incBtn.textContent = "+";
  incBtn.setAttribute("aria-label", "Aumentar quantidade");

  decBtn.addEventListener("click", () => {
    if (quantity > 1) {
      quantity -= 1;
      qtyValue.textContent = String(quantity);
    }
  });

  incBtn.addEventListener("click", () => {
    quantity += 1;
    qtyValue.textContent = String(quantity);
  });

  qtyControl.append(decBtn, qtyValue, incBtn);

  const addCartBtn = document.createElement("button");
  addCartBtn.type = "button";
  addCartBtn.className = "btn btn-primary";
  addCartBtn.textContent = "Adicionar ao carrinho";
  addCartBtn.addEventListener("click", () => addToCart(product.id, selectedVariant, quantity));

  buyRow.append(qtyControl, addCartBtn);
  info.append(catLabel, title, price, description, notesBox, specsGrid, variantGroup, buyRow);

  container.replaceChildren(gallery, info);

  if (relatedGrid) {
    relatedGrid.replaceChildren();
    PRODUCTS.filter((item) => item.id !== product.id)
      .slice(0, 4)
      .forEach((item) => relatedGrid.appendChild(createProductCard(item)));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  setupCartDrawer();

  const page = document.body.dataset.page;
  if (page === "home") initHomePage();
  if (page === "list") initListingPage();
  if (page === "detail") initDetailPage();
});
