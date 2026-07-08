const WHATSAPP_NUMBER = "5493525534528";
const CART_STORAGE_KEY = "jemacor-cart-v2";

const categories = [
  "Motor",
  "Filtros",
  "Embrague",
  "Hidráulica",
  "Electricidad",
  "Correas",
  "Tren delantero",
  "Lubricantes",
];

const products = [
  {
    id: 1,
    name: "Filtro de aceite Fram PH8A",
    code: "JEM-FIL-008",
    category: "Filtros",
    compatibility: "Ford, Perkins y aplicaciones equivalentes",
    brand: "Fram",
    availability: "available",
    price: 18900,
    description: "Filtro de aceite tipo roscado. Confirmamos equivalencia con muestra o código.",
    image: "assets/products/filtro-aceite-fram-ph8a.jpg",
    featured: true,
  },
  {
    id: 2,
    name: "Correa industrial B-72",
    code: "JEM-COR-B72",
    category: "Correas",
    compatibility: "Poleas perfil B · 72 pulgadas",
    brand: "Industrial",
    availability: "available",
    price: 23400,
    description: "Correa trapezoidal industrial perfil B para transmisión. Verificar largo y perfil.",
    image: "assets/products/correa-industrial-b72.jpg",
    featured: true,
  },
  {
    id: 3,
    name: "Disco de embrague tractor 280 mm",
    code: "JEM-EMB-280",
    category: "Embrague",
    compatibility: "Tractores Fiat y Massey Ferguson · verificar estriado",
    brand: "Aplicación múltiple",
    availability: "check",
    price: null,
    description: "Disco de embrague de 280 mm. Necesitamos modelo y cantidad de estrías.",
    image: "assets/products/disco-embrague-280mm.jpg",
    featured: false,
  },
  {
    id: 4,
    name: "Bomba hidráulica Massey Ferguson",
    code: "JEM-HID-MF65",
    category: "Hidráulica",
    compatibility: "Massey Ferguson 65 / 165 y derivados",
    brand: "Massey Ferguson compatible",
    availability: "available",
    price: 285000,
    description: "Bomba hidráulica de recambio. Confirmar modelo y conexión antes del retiro.",
    image: "assets/products/bomba-hidraulica-mf.jpg",
    featured: true,
  },
  {
    id: 5,
    name: "Cruceta reforzada 35 × 98 mm",
    code: "JEM-TD-3598",
    category: "Tren delantero",
    compatibility: "Cardan y tren delantero agrícola",
    brand: "Reforzada",
    availability: "available",
    price: 44700,
    description: "Cruceta reforzada con alemite. Verificar diámetro de cubeta y largo total.",
    image: "assets/products/cruceta-reforzada.jpg",
    featured: false,
  },
  {
    id: 6,
    name: "Alternador 12 V para tractor",
    code: "JEM-ELE-12V",
    category: "Electricidad",
    compatibility: "Tractores con sistema de carga 12 V",
    brand: "Aplicación universal",
    availability: "available",
    price: 178900,
    description: "Alternador de 12 V con polea. Confirmar anclaje, amperaje y conexión.",
    image: "assets/products/alternador-12v.jpg",
    featured: true,
  },
  {
    id: 7,
    name: "Filtro de aire Donaldson radial",
    code: "JEM-FIL-DA90",
    category: "Filtros",
    compatibility: "Motores agrícolas con carcasa radial",
    brand: "Donaldson compatible",
    availability: "check",
    price: null,
    description: "Elemento primario de aire. Buscamos equivalencia por código o medidas.",
    image: "assets/products/filtro-aire-donaldson.jpg",
    featured: false,
  },
  {
    id: 8,
    name: "Kit reparación bomba inyectora",
    code: "JEM-MOT-KBI",
    category: "Motor",
    compatibility: "Bombas lineales Bosch y similares",
    brand: "Aplicación múltiple",
    availability: "available",
    price: 89500,
    description: "Juego de reparación con juntas y sellos. Confirmar identificación de la bomba.",
    image: "assets/products/kit-bomba-inyectora.jpg",
    featured: false,
  },
  {
    id: 9,
    name: "Rulemán delantero cónico reforzado",
    code: "JEM-TD-RC45",
    category: "Tren delantero",
    compatibility: "Mazas delanteras agrícolas · verificar medidas",
    brand: "Reforzado",
    availability: "available",
    price: 36500,
    description: "Rulemán cónico para maza delantera. Identificamos por código o medidas.",
    image: "assets/products/ruleman-delantero.jpg",
    featured: false,
  },
  {
    id: 10,
    name: "Manguera hidráulica alta presión",
    code: "JEM-HID-M2SN",
    category: "Hidráulica",
    compatibility: "Circuitos hidráulicos de tractores e implementos",
    brand: "2SN reforzada",
    availability: "check",
    price: null,
    description: "Manguera de alta presión con terminales. Se prepara según largo y conexión.",
    image: "assets/products/manguera-hidraulica.jpg",
    featured: false,
  },
  {
    id: 11,
    name: "Aceite hidráulico ISO 68 · 20 L",
    code: "JEM-LUB-H68",
    category: "Lubricantes",
    compatibility: "Sistemas hidráulicos agrícolas",
    brand: "ISO VG 68",
    availability: "available",
    price: 76000,
    description: "Aceite hidráulico ISO VG 68 en balde de 20 litros.",
    image: "assets/products/aceite-hidraulico-20l.jpg",
    featured: false,
  },
  {
    id: 12,
    name: "Retén de cigüeñal trasero",
    code: "JEM-MOT-RCT",
    category: "Motor",
    compatibility: "Motores Perkins y Deutz · verificar medidas",
    brand: "Aplicación múltiple",
    availability: "available",
    price: 14500,
    description: "Retén trasero de cigüeñal. Confirmar motor, diámetro interior y exterior.",
    image: "assets/products/reten-ciguenal.jpg",
    featured: false,
  },
];

const state = {
  search: "",
  category: "all",
  availability: "all",
  sort: "featured",
  cart: loadCart(),
};

const elements = {
  headerSearchForm: document.querySelector("#header-search-form"),
  headerSearch: document.querySelector("#header-search"),
  catalogSearch: document.querySelector("#catalog-search"),
  sortSelect: document.querySelector("#sort-select"),
  categoryNav: document.querySelector("#category-nav"),
  footerCategories: document.querySelector("#footer-categories"),
  featuredGrid: document.querySelector("#featured-grid"),
  productGrid: document.querySelector("#product-grid"),
  resultsCount: document.querySelector("#results-count"),
  emptyState: document.querySelector("#empty-state"),
  activeFilters: document.querySelector("#active-filters"),
  desktopCategoryFilters: document.querySelector("#desktop-category-filters"),
  desktopAvailabilityFilters: document.querySelector("#desktop-availability-filters"),
  mobileCategoryFilters: document.querySelector("#mobile-category-filters"),
  mobileAvailabilityFilters: document.querySelector("#mobile-availability-filters"),
  mobileFilterCount: document.querySelector("#mobile-filter-count"),
  filterDialog: document.querySelector("#filter-dialog"),
  productDialog: document.querySelector("#product-dialog"),
  productDialogContent: document.querySelector("#product-dialog-content"),
  drawerBackdrop: document.querySelector("#drawer-backdrop"),
  cartDrawer: document.querySelector("#cart-drawer"),
  cartEmpty: document.querySelector("#cart-empty"),
  cartItems: document.querySelector("#cart-items"),
  cartFooter: document.querySelector("#cart-footer"),
  cartSubtotal: document.querySelector("#cart-subtotal"),
  cartPriceNote: document.querySelector("#cart-price-note"),
  toast: document.querySelector("#toast"),
};

let toastTimer;
let previousFocusedElement;

function loadCart() {
  try {
    const storedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    if (!Array.isArray(storedCart)) return [];

    return storedCart
      .filter((item) => products.some((product) => product.id === Number(item.id)))
      .map((item) => ({
        id: Number(item.id),
        quantity: Math.max(1, Math.min(99, Number(item.quantity) || 1)),
      }));
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // El carrito sigue funcionando durante la sesión aunque el navegador bloquee storage.
  }
}

function formatPrice(price) {
  if (price === null) return "Consultar";
  return `$ ${new Intl.NumberFormat("es-AR").format(price)}`;
}

function normalizeText(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function stockLabel(product) {
  return product.availability === "available" ? "Disponible" : "Consultar stock";
}

function getProduct(id) {
  return products.find((product) => product.id === Number(id));
}

function getCategoryCount(category) {
  return products.filter((product) => product.category === category).length;
}

function getFilteredProducts() {
  const query = normalizeText(state.search);
  const filtered = products.filter((product) => {
    const searchableText = normalizeText(
      [
        product.name,
        product.code,
        product.category,
        product.compatibility,
        product.brand,
        product.description,
      ].join(" "),
    );
    const matchesSearch = !query || searchableText.includes(query);
    const matchesCategory = state.category === "all" || product.category === state.category;
    const matchesAvailability =
      state.availability === "all" || product.availability === state.availability;

    return matchesSearch && matchesCategory && matchesAvailability;
  });

  return filtered.sort((a, b) => {
    if (state.sort === "name-asc") return a.name.localeCompare(b.name, "es");

    if (state.sort === "price-asc" || state.sort === "price-desc") {
      if (a.price === null) return 1;
      if (b.price === null) return -1;
      return state.sort === "price-asc" ? a.price - b.price : b.price - a.price;
    }

    if (state.sort === "availability") {
      if (a.availability !== b.availability) return a.availability === "available" ? -1 : 1;
      return a.name.localeCompare(b.name, "es");
    }

    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.id - b.id;
  });
}

function renderNavigation() {
  elements.categoryNav.innerHTML = categories
    .map(
      (category) => `
        <button type="button" data-filter-category="${category}">
          ${category}
        </button>
      `,
    )
    .join("");

  elements.footerCategories.innerHTML = categories
    .map(
      (category) =>
        `<button type="button" data-filter-category="${category}">${category}</button>`,
    )
    .join("");
}

function featuredCardTemplate(product) {
  return `
    <article class="featured-card">
      <button
        class="featured-card__image"
        type="button"
        data-product-detail="${product.id}"
        aria-label="Ver ${product.name}"
      >
        <img src="${product.image}" alt="${product.name}" width="640" height="640" />
      </button>
      <div class="featured-card__body">
        <span class="featured-card__category">${product.category}</span>
        <h3>${product.name}</h3>
        <strong class="featured-card__price">${formatPrice(product.price)}</strong>
        <button type="button" data-product-detail="${product.id}">Ver detalle</button>
      </div>
    </article>
  `;
}

function renderFeatured() {
  elements.featuredGrid.innerHTML = products
    .filter((product) => product.featured)
    .map(featuredCardTemplate)
    .join("");
}

function productCardTemplate(product) {
  const availabilityClass =
    product.availability === "available" ? "stock-badge--available" : "stock-badge--check";

  return `
    <article class="product-card">
      <div class="product-card__image-wrap">
        <span class="stock-badge ${availabilityClass}">${stockLabel(product)}</span>
        <button
          class="product-card__image"
          type="button"
          aria-label="Ver detalle de ${product.name}"
          data-product-detail="${product.id}"
        >
          <img src="${product.image}" alt="${product.name}" width="640" height="640" loading="lazy" />
        </button>
      </div>
      <div class="product-card__body">
        <p class="product-card__category">${product.category}</p>
        <button class="product-card__title-button" type="button" data-product-detail="${product.id}">
          <h3>${product.name}</h3>
        </button>
        <p class="product-card__code">Código: ${product.code}</p>
        <p class="product-card__compatibility">${product.compatibility}</p>
        <div class="product-card__price">
          ${
            product.price === null
              ? "<span>Precio a consultar</span>"
              : `<strong>${formatPrice(product.price)}</strong>`
          }
        </div>
        <div class="product-card__actions">
          <button class="button button--dark" type="button" data-consult="${product.id}">
            Consultar stock
          </button>
          <button class="button button--outline" type="button" data-add="${product.id}">
            Agregar al carrito
          </button>
        </div>
      </div>
    </article>
  `;
}

function filterOptionsTemplate(type) {
  if (type === "category") {
    return `
      <div class="filter-options">
        <button
          class="filter-option ${state.category === "all" ? "is-active" : ""}"
          type="button"
          data-filter-category="all"
        >
          <span>Todas</span><span>${products.length}</span>
        </button>
        ${categories
          .map(
            (category) => `
              <button
                class="filter-option ${state.category === category ? "is-active" : ""}"
                type="button"
                data-filter-category="${category}"
              >
                <span>${category}</span><span>${getCategoryCount(category)}</span>
              </button>
            `,
          )
          .join("")}
      </div>
    `;
  }

  const availableCount = products.filter(
    (product) => product.availability === "available",
  ).length;
  const checkCount = products.length - availableCount;

  return `
    <div class="filter-options">
      <button
        class="filter-option ${state.availability === "all" ? "is-active" : ""}"
        type="button"
        data-filter-availability="all"
      >
        <span>Todos</span><span>${products.length}</span>
      </button>
      <button
        class="filter-option ${state.availability === "available" ? "is-active" : ""}"
        type="button"
        data-filter-availability="available"
      >
        <span>Disponible</span><span>${availableCount}</span>
      </button>
      <button
        class="filter-option ${state.availability === "check" ? "is-active" : ""}"
        type="button"
        data-filter-availability="check"
      >
        <span>Consultar stock</span><span>${checkCount}</span>
      </button>
    </div>
  `;
}

function renderFilterControls() {
  elements.desktopCategoryFilters.innerHTML = filterOptionsTemplate("category");
  elements.desktopAvailabilityFilters.innerHTML = filterOptionsTemplate("availability");
  elements.mobileCategoryFilters.innerHTML = filterOptionsTemplate("category");
  elements.mobileAvailabilityFilters.innerHTML = filterOptionsTemplate("availability");

  const activeFilterCount =
    Number(state.category !== "all") +
    Number(state.availability !== "all") +
    Number(Boolean(state.search.trim()));

  elements.mobileFilterCount.hidden = activeFilterCount === 0;
  elements.mobileFilterCount.textContent = activeFilterCount;

  document.querySelectorAll("[data-filter-category]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filterCategory === state.category);
  });
}

function activeFilterTag(label, type) {
  return `
    <span class="filter-tag">
      ${label}
      <button type="button" data-remove-filter="${type}" aria-label="Quitar filtro ${label}">
        <svg aria-hidden="true"><use href="#icon-close"></use></svg>
      </button>
    </span>
  `;
}

function renderActiveFilters() {
  const tags = [];
  if (state.search.trim()) tags.push(activeFilterTag(`Búsqueda: “${state.search.trim()}”`, "search"));
  if (state.category !== "all") tags.push(activeFilterTag(state.category, "category"));
  if (state.availability !== "all") {
    tags.push(
      activeFilterTag(
        state.availability === "available" ? "Disponible" : "Consultar stock",
        "availability",
      ),
    );
  }
  elements.activeFilters.innerHTML = tags.join("");
}

function renderCatalog() {
  const visibleProducts = getFilteredProducts();
  elements.productGrid.innerHTML = visibleProducts.map(productCardTemplate).join("");
  elements.resultsCount.textContent = `${visibleProducts.length} ${
    visibleProducts.length === 1 ? "repuesto" : "repuestos"
  }`;
  elements.emptyState.hidden = visibleProducts.length > 0;
  elements.productGrid.hidden = visibleProducts.length === 0;
  renderFilterControls();
  renderActiveFilters();
}

function setSearch(value, shouldScroll = false) {
  state.search = value;
  elements.headerSearch.value = value;
  elements.catalogSearch.value = value;
  renderCatalog();
  if (shouldScroll) scrollToCatalog();
}

function setCategory(category, shouldScroll = true) {
  state.category = categories.includes(category) ? category : "all";
  renderCatalog();
  if (shouldScroll) scrollToCatalog();
}

function setAvailability(availability) {
  state.availability = ["available", "check"].includes(availability) ? availability : "all";
  renderCatalog();
}

function resetFilters() {
  state.search = "";
  state.category = "all";
  state.availability = "all";
  elements.headerSearch.value = "";
  elements.catalogSearch.value = "";
  renderCatalog();
}

function removeFilter(type) {
  if (type === "search") {
    state.search = "";
    elements.headerSearch.value = "";
    elements.catalogSearch.value = "";
  }
  if (type === "category") state.category = "all";
  if (type === "availability") state.availability = "all";
  renderCatalog();
}

function scrollToCatalog() {
  document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
}

function addToCart(productId, quantity = 1) {
  const product = getProduct(productId);
  if (!product) return;

  const safeQuantity = Math.max(1, Math.min(99, Number(quantity) || 1));
  const existingItem = state.cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity = Math.min(99, existingItem.quantity + safeQuantity);
  } else {
    state.cart.push({ id: product.id, quantity: safeQuantity });
  }

  saveCart();
  renderCart();
  showToast(`${product.name} se agregó al carrito`);
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== Number(productId));
  saveCart();
  renderCart();
}

function updateCartQuantity(productId, quantity) {
  const item = state.cart.find((cartItem) => cartItem.id === Number(productId));
  if (!item) return;

  const safeQuantity = Math.max(0, Math.min(99, Number(quantity) || 0));
  if (safeQuantity === 0) {
    removeFromCart(productId);
    return;
  }

  item.quantity = safeQuantity;
  saveCart();
  renderCart();
}

function cartItemTemplate(item) {
  const product = getProduct(item.id);
  if (!product) return "";

  return `
    <article class="cart-item">
      <button
        class="cart-item__image"
        type="button"
        data-product-detail="${product.id}"
        aria-label="Ver ${product.name}"
      >
        <img src="${product.image}" alt="" width="120" height="120" loading="lazy" />
      </button>
      <div class="cart-item__body">
        <div class="cart-item__top">
          <h3>${product.name}</h3>
          <button
            class="cart-item__remove"
            type="button"
            data-cart-remove="${product.id}"
            aria-label="Quitar ${product.name}"
          >
            <svg aria-hidden="true"><use href="#icon-trash"></use></svg>
          </button>
        </div>
        <p class="cart-item__code">${product.code}</p>
        <div class="cart-item__bottom">
          <div class="quantity-control" aria-label="Cantidad de ${product.name}">
            <button type="button" data-cart-decrease="${product.id}" aria-label="Restar una unidad">
              <svg aria-hidden="true"><use href="#icon-minus"></use></svg>
            </button>
            <input
              type="number"
              min="1"
              max="99"
              value="${item.quantity}"
              data-cart-quantity="${product.id}"
              aria-label="Cantidad"
            />
            <button type="button" data-cart-increase="${product.id}" aria-label="Sumar una unidad">
              <svg aria-hidden="true"><use href="#icon-plus"></use></svg>
            </button>
          </div>
          <span class="cart-item__price">${
            product.price === null ? "Consultar" : formatPrice(product.price * item.quantity)
          }</span>
        </div>
      </div>
    </article>
  `;
}

function renderCart() {
  const totalUnits = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0);
  const hasConsultProducts = state.cart.some((item) => getProduct(item.id)?.price === null);

  document.querySelectorAll("[data-cart-count]").forEach((counter) => {
    counter.textContent = totalUnits;
  });

  elements.cartItems.innerHTML = state.cart.map(cartItemTemplate).join("");
  elements.cartEmpty.hidden = state.cart.length > 0;
  elements.cartFooter.hidden = state.cart.length === 0;
  elements.cartSubtotal.textContent =
    subtotal === 0 && hasConsultProducts ? "A confirmar" : formatPrice(subtotal);
  elements.cartPriceNote.hidden = !hasConsultProducts;
}

function openCart() {
  previousFocusedElement = document.activeElement;
  elements.drawerBackdrop.hidden = false;
  elements.cartDrawer.setAttribute("aria-hidden", "false");
  elements.cartDrawer.inert = false;
  document.body.classList.add("is-locked");
  requestAnimationFrame(() => {
    elements.cartDrawer.classList.add("is-open");
    elements.cartDrawer.querySelector("[data-close-cart]")?.focus();
  });
}

function closeCart() {
  elements.cartDrawer.classList.remove("is-open");
  elements.cartDrawer.setAttribute("aria-hidden", "true");
  elements.cartDrawer.inert = true;
  window.setTimeout(() => {
    elements.drawerBackdrop.hidden = true;
    syncBodyLock();
    previousFocusedElement?.focus?.();
  }, 190);
}

function syncBodyLock() {
  const dialogIsOpen = elements.productDialog.open || elements.filterDialog.open;
  const cartIsOpen = elements.cartDrawer.classList.contains("is-open");
  document.body.classList.toggle("is-locked", dialogIsOpen || cartIsOpen);
}

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function consultProduct(productId, quantity = 1) {
  const product = getProduct(productId);
  if (!product) return;

  const message = [
    "Hola Jemacor, quiero consultar stock de este repuesto:",
    "",
    `• ${Math.max(1, Number(quantity) || 1)}x ${product.name}`,
    `• Código: ${product.code}`,
    `• Compatibilidad: ${product.compatibility}`,
    "",
    "¿Está disponible?",
  ].join("\n");

  openWhatsApp(message);
}

function checkoutCart() {
  if (!state.cart.length) return;

  const productLines = state.cart.map((item) => {
    const product = getProduct(item.id);
    return `• ${item.quantity}x ${product.name} (${product.code})`;
  });

  const message = [
    "Hola Jemacor, quiero consultar por estos repuestos:",
    "",
    ...productLines,
    "",
    "¿Tienen stock disponible?",
  ].join("\n");

  openWhatsApp(message);
}

function openProductDialog(productId) {
  const product = getProduct(productId);
  if (!product) return;

  const stockClass =
    product.availability === "available"
      ? "product-detail__stock--available"
      : "product-detail__stock--check";

  elements.productDialogContent.innerHTML = `
    <article class="product-detail">
      <div class="product-dialog__image-wrap">
        <img
          class="product-dialog__image"
          src="${product.image}"
          alt="${product.name}"
          width="760"
          height="760"
        />
      </div>
      <div class="product-detail__body">
        <p class="product-detail__category">${product.category}</p>
        <h2>${product.name}</h2>
        <p class="product-detail__code">Código: ${product.code}</p>
        <span class="product-detail__stock ${stockClass}">${stockLabel(product)}</span>
        <p class="product-detail__price">
          ${product.price === null ? "Precio a consultar" : formatPrice(product.price)}
          <small>Precio demo sujeto a confirmación</small>
        </p>
        <dl class="product-detail__data">
          <div><dt>Categoría</dt><dd>${product.category}</dd></div>
          <div><dt>Marca / tipo</dt><dd>${product.brand}</dd></div>
          <div><dt>Compatibilidad</dt><dd>${product.compatibility}</dd></div>
        </dl>
        <p class="product-detail__description">${product.description}</p>
        <div class="product-detail__purchase">
          <div class="quantity-control" aria-label="Cantidad">
            <button type="button" data-modal-decrease aria-label="Restar una unidad">
              <svg aria-hidden="true"><use href="#icon-minus"></use></svg>
            </button>
            <input id="modal-quantity" type="number" min="1" max="99" value="1" aria-label="Cantidad" />
            <button type="button" data-modal-increase aria-label="Sumar una unidad">
              <svg aria-hidden="true"><use href="#icon-plus"></use></svg>
            </button>
          </div>
          <button class="button button--dark" type="button" data-modal-add="${product.id}">
            Agregar al carrito
          </button>
          <button class="button button--whatsapp" type="button" data-modal-consult="${product.id}">
            <svg aria-hidden="true"><use href="#icon-whatsapp"></use></svg>
            Consultar por WhatsApp
          </button>
        </div>
      </div>
    </article>
  `;

  closeCart();
  elements.productDialog.showModal();
  document.body.classList.add("is-locked");
  elements.productDialog.querySelector("[data-close-product]")?.focus();
}

function closeProductDialog() {
  elements.productDialog.close();
}

function changeModalQuantity(change) {
  const input = document.querySelector("#modal-quantity");
  if (!input) return;
  input.value = Math.max(1, Math.min(99, Number(input.value || 1) + change));
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 2400);
}

function handleDocumentClick(event) {
  const categoryButton = event.target.closest("[data-filter-category]");
  if (categoryButton) {
    const isInsideFilterDialog = Boolean(categoryButton.closest("#filter-dialog"));
    setCategory(categoryButton.dataset.filterCategory, !isInsideFilterDialog);
    return;
  }

  const availabilityButton = event.target.closest("[data-filter-availability]");
  if (availabilityButton) {
    setAvailability(availabilityButton.dataset.filterAvailability);
    return;
  }

  const removeFilterButton = event.target.closest("[data-remove-filter]");
  if (removeFilterButton) {
    removeFilter(removeFilterButton.dataset.removeFilter);
    return;
  }

  if (event.target.closest("[data-reset-filters]")) {
    resetFilters();
    return;
  }

  const detailButton = event.target.closest("[data-product-detail]");
  if (detailButton) {
    openProductDialog(detailButton.dataset.productDetail);
    return;
  }

  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    addToCart(addButton.dataset.add);
    return;
  }

  const consultButton = event.target.closest("[data-consult]");
  if (consultButton) {
    consultProduct(consultButton.dataset.consult);
    return;
  }

  if (event.target.closest("[data-open-cart]")) {
    openCart();
    return;
  }

  if (event.target.closest("[data-close-cart]")) {
    closeCart();
    return;
  }

  const removeCartButton = event.target.closest("[data-cart-remove]");
  if (removeCartButton) {
    removeFromCart(removeCartButton.dataset.cartRemove);
    return;
  }

  const decreaseCartButton = event.target.closest("[data-cart-decrease]");
  if (decreaseCartButton) {
    const item = state.cart.find((cartItem) => cartItem.id === Number(decreaseCartButton.dataset.cartDecrease));
    if (item) updateCartQuantity(item.id, item.quantity - 1);
    return;
  }

  const increaseCartButton = event.target.closest("[data-cart-increase]");
  if (increaseCartButton) {
    const item = state.cart.find((cartItem) => cartItem.id === Number(increaseCartButton.dataset.cartIncrease));
    if (item) updateCartQuantity(item.id, item.quantity + 1);
    return;
  }

  if (event.target.closest("[data-close-product]")) {
    closeProductDialog();
    return;
  }

  if (event.target.closest("[data-modal-decrease]")) {
    changeModalQuantity(-1);
    return;
  }

  if (event.target.closest("[data-modal-increase]")) {
    changeModalQuantity(1);
    return;
  }

  const modalAddButton = event.target.closest("[data-modal-add]");
  if (modalAddButton) {
    const quantity = document.querySelector("#modal-quantity")?.value ?? 1;
    addToCart(modalAddButton.dataset.modalAdd, quantity);
    closeProductDialog();
    openCart();
    return;
  }

  const modalConsultButton = event.target.closest("[data-modal-consult]");
  if (modalConsultButton) {
    const quantity = document.querySelector("#modal-quantity")?.value ?? 1;
    consultProduct(modalConsultButton.dataset.modalConsult, quantity);
  }
}

function initializeEvents() {
  elements.headerSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    setSearch(elements.headerSearch.value, true);
  });

  elements.headerSearch.addEventListener("input", (event) => {
    setSearch(event.target.value);
  });

  elements.catalogSearch.addEventListener("input", (event) => {
    setSearch(event.target.value);
  });

  elements.sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderCatalog();
  });

  document.querySelector("#open-mobile-filters").addEventListener("click", () => {
    elements.filterDialog.showModal();
    document.body.classList.add("is-locked");
  });

  document.querySelector("#apply-mobile-filters").addEventListener("click", () => {
    elements.filterDialog.close();
    scrollToCatalog();
  });

  elements.filterDialog.addEventListener("close", syncBodyLock);
  elements.productDialog.addEventListener("close", syncBodyLock);

  elements.productDialog.addEventListener("click", (event) => {
    if (event.target === elements.productDialog) closeProductDialog();
  });

  elements.drawerBackdrop.addEventListener("click", closeCart);
  document.querySelector("#checkout-whatsapp").addEventListener("click", checkoutCart);
  document.querySelector("#clear-cart").addEventListener("click", () => {
    state.cart = [];
    saveCart();
    renderCart();
  });

  elements.cartItems.addEventListener("change", (event) => {
    const quantityInput = event.target.closest("[data-cart-quantity]");
    if (quantityInput) updateCartQuantity(quantityInput.dataset.cartQuantity, quantityInput.value);
  });

  document.addEventListener("click", handleDocumentClick);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && elements.cartDrawer.classList.contains("is-open")) {
      closeCart();
    }
  });
}

function initialize() {
  renderNavigation();
  renderFeatured();
  renderCatalog();
  renderCart();
  initializeEvents();
  document.querySelector("#current-year").textContent = new Date().getFullYear();
}

initialize();
