
// =====================================
// ROMA WEB - MAIN JAVASCRIPT
// =====================================

const WHATSAPP_NUMBER = "601128904157";
const STORAGE_KEY = "roy_web_products_v1";

const RESTAURANT_DEMO_URL =
  "https://roykeriaww.github.io/dapur-warisan-demo/";
  const CONSTRUCTION_DEMO_URL =
  "https://roykeriaww.github.io/demo-kontraktor/";

// =====================================
// KATALOG ASAL - SAMA SEPERTI ADMIN
// =====================================

const defaultProducts = [
  {
    id: 1,
    name: "Website Restoran",
    category: "FOOD & BEVERAGE",
    description: "Website profesional untuk restoran.",
    price: 199,
    icon: "🍽️"
  },
  {
    id: 2,
    name: "Website Syarikat",
    category: "BUSINESS",
    description: "Website untuk memperkenalkan syarikat.",
    price: 299,
    icon: "🏢"
  },
  {
    id: 3,
    name: "Online Shop",
    category: "E-COMMERCE",
    description: "Website jualan produk secara online.",
    price: 399,
    icon: "🛒"
  },
  {
    id: 4,
    name: "Website Portfolio",
    category: "PERSONAL",
    description: "Website portfolio profesional.",
    price: 149,
    icon: "💼"
  },
  {
    id: 5,
    name: "Landing Page",
    category: "LANDING PAGE",
    description: "Landing page untuk promosi bisnes.",
    price: 129,
    icon: "🚀"
  },
  {
    id: 6,
    name: "Custom Website",
    category: "CUSTOM",
    description: "Website mengikut keperluan pelanggan.",
    price: 499,
    icon: "💻"
  }
];

// =====================================
// IKON PRODUK
// =====================================

function getProductIcon(product) {
  const name = (product.name || "").toLowerCase();

  const icons = {
    restaurant: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 27h40l-4 25H16l-4-25Z"/>
      <path d="M8 27h48M18 19c-3-5 4-7 1-12M31 19c-3-5 4-7 1-12M44 19c-3-5 4-7 1-12"/>
      <path d="M24 36h16"/>
    </svg>`,

    business: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 54V18h48v36H8Z"/>
      <path d="M23 54V8h18v46M16 27h4m8 0h4m8 0h4M16 37h4m8 0h4m8 0h4M16 46h4m8 0h4m8 0h4"/>
    </svg>`,

    shop: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M13 23h38l-4 32H17l-4-32Z"/>
      <path d="M23 25v-8a9 9 0 0 1 18 0v8"/>
      <path d="M24 36c3 5 13 5 16 0"/>
    </svg>`,

    portfolio: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="7" y="19" width="50" height="34" rx="5"/>
      <path d="M23 19v-6h18v6M7 32h50M27 32v5h10v-5"/>
    </svg>`,

    landing: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="7" y="9" width="50" height="46" rx="5"/>
      <path d="M7 20h50M16 15h1m7 0h1m7 0h1M17 31h18M17 38h29M17 45h19"/>
      <path d="m43 29 7 7-7 7"/>
    </svg>`,

    custom: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="m23 18-15 14 15 14M41 18l15 14-15 14M36 10 28 54"/>
    </svg>`
  };

  if (name.includes("restoran") || name.includes("restaurant") || name.includes("cafe")) return icons.restaurant;
  if (name.includes("syarikat") || name.includes("business")) return icons.business;
  if (name.includes("shop") || name.includes("kedai")) return icons.shop;
  if (name.includes("portfolio")) return icons.portfolio;
  if (name.includes("landing")) return icons.landing;

  return icons.custom;
}

// =====================================
// DAPATKAN PRODUK
// =====================================

function getProducts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) {
      return defaultProducts;
    }

    const products = JSON.parse(saved);

    if (!Array.isArray(products) || products.length === 0) {
      return defaultProducts;
    }

    return products;

  } catch (error) {
    console.error("Gagal membaca katalog:", error);
    return defaultProducts;
  }
}

// =====================================
// PAPARKAN PRODUK
// =====================================

function displayProducts() {
  const productGrid = document.getElementById("productGrid");

  if (!productGrid) return;

  const products = getProducts();

  productGrid.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    const image = document.createElement("div");
    image.className = "product-image";
    image.innerHTML = getProductIcon(product);

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("span");
    category.className = "tag";
    category.textContent = product.category || "WEBSITE";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    info.append(category, name, description);

 
    // LIVE DEMO WEBSITE
    const productName = (product.name || "").toLowerCase();

    let demoUrl = "";

    if (
      productName.includes("restoran") ||
      productName.includes("restaurant")
    ) {
      demoUrl = RESTAURANT_DEMO_URL;
    }

    if (
      productName.includes("syarikat") ||
      productName.includes("kontraktor") ||
      productName.includes("construction") ||
      productName.includes("company")
    ) {
      demoUrl = CONSTRUCTION_DEMO_URL;
    }

    if (demoUrl) {
      const demoButton = document.createElement("a");

      demoButton.className = "buy-btn";
      demoButton.textContent = "Lihat Live Demo ↗";
      demoButton.href = demoUrl;
      demoButton.target = "_blank";
      demoButton.rel = "noopener noreferrer";
      demoButton.style.display = "inline-flex";
      demoButton.style.textDecoration = "none";
      demoButton.style.marginTop = "12px";

      info.appendChild(demoButton);
    }

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const price = document.createElement("div");
    price.className = "price";
    price.textContent =
      "RM" + Number(product.price || 0).toFixed(2);

    const button = document.createElement("button");
    button.className = "buy-btn";
    button.textContent = "Tempah Sekarang ↗";

    button.addEventListener("click", () => {
      orderProduct(product.id);
    });

    bottom.append(price, button);
    info.append(bottom);

    card.append(image, info);
    productGrid.appendChild(card);
  });
}

// =====================================
// TEMPAHAN PRODUK
// =====================================

function orderProduct(productId) {
  const product = getProducts().find(
    item => String(item.id) === String(productId)
  );

  if (!product) return;

  const message =
    `Hai ROMA WEB! Saya berminat untuk membeli website.

Nama website: ${product.name}
Harga: RM${Number(product.price).toFixed(2)}

Saya ingin membuat tempahan.`;

  openWhatsApp(message);
}

// =====================================
// WHATSAPP
// =====================================

function openWhatsApp(message) {
  const url =
    `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;

  window.location.href = url;
}

// =====================================
// WEBSITE CUSTOM
// =====================================

const customButton = document.getElementById("customButton");

if (customButton) {
  customButton.addEventListener("click", function(event) {
    event.preventDefault();

    openWhatsApp(
      "Hai ROMA WEB! Saya berminat untuk menempah website custom."
    );
  });
}

// =====================================
// PAPARKAN KATALOG
// =====================================

displayProducts();
