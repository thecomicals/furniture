
/* =====================================
   THE COMICALS - MAIN JAVASCRIPT
===================================== */

const WHATSAPP_NUMBER = "923286947275";

/* ---------- HEADER ---------- */

const header = document.getElementById("site-header");

if (header) {
    header.innerHTML = `
        <header class="site-header">
            <div class="container nav-wrap">

                <a href="index.html" class="brand">
                    <img src="images/logo.png"
                         alt="The Comicals logo"
                         onerror="this.style.display='none'">
                    <span>THE COMICALS</span>
                </a>

                <button class="menu-toggle"
                        id="menu-toggle"
                        aria-label="Open navigation"
                        aria-expanded="false">
                    ☰
                </button>

                <nav class="nav-links" id="nav-links">
                    <a href="index.html">Home</a>
                    <a href="about.html">About Us</a>
                    <a href="products.html">Products</a>
                    <a href="philosophy.html">Our Philosophy</a>
                    <a href="contact.html">Contact</a>
                </nav>

                <a href="products.html" class="nav-cta">
                    Explore ↗
                </a>

            </div>
        </header>
    `;

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}


/* ---------- FOOTER ---------- */

const footer = document.getElementById("site-footer");

if (footer) {
    footer.innerHTML = `
        <footer class="site-footer">

            <div class="container footer-grid">

                <div class="footer-brand">
                    <img src="images/logo.png"
                         alt="The Comicals logo"
                         onerror="this.style.display='none'">

                    <h2>THE COMICALS.</h2>

                    <p>
                        Furniture doesn't just fill the room.
                        It makes the room.
                    </p>
                </div>

                <div>
                    <h3>Explore</h3>
                    <a href="index.html">Home</a>
                    <a href="about.html">About Us</a>
                    <a href="products.html">Products</a>
                    <a href="philosophy.html">Our Philosophy</a>
                </div>

                <div>
                    <h3>Get in touch</h3>
                    <a href="mailto:thecomicals.pk@gmail.com">
                        Email
                    </a>
                    <a href="https://www.instagram.com/thecomicals/"
                       target="_blank" rel="noopener">
                        Instagram
                    </a>
                    <a href="https://wa.me/923286947275"
                       target="_blank" rel="noopener">
                        WhatsApp
                    </a>
                </div>

            </div>

            <div class="container footer-bottom">
                <p>© ${new Date().getFullYear()} The Comicals. All rights reserved.</p>
                <p>Designed to make the room.</p>
            </div>

        </footer>
    `;
}


/* ---------- IMAGE FALLBACK ---------- */

function imageFallback(image) {
    image.addEventListener("error", function () {
        const fallback = document.createElement("div");
        fallback.className = "image-placeholder";
        fallback.textContent = "ADD YOUR PRODUCT IMAGE";
        this.replaceWith(fallback);
    }, { once: true });
}


/* ---------- CATEGORY CARD ---------- */

function createCategoryCard(category) {
    return `
        <a href="category.html?category=${category.slug}"
           class="category-card">

            <div class="card-image">
                <img src="${category.image}"
                     alt="${category.name}"
                     loading="lazy">
            </div>

            <div class="card-content">
                <h3>${category.name}</h3>
                <p>${category.description}</p>
                <span class="card-link">Explore collection ↗</span>
            </div>

        </a>
    `;
}


/* ---------- PRODUCT CARD ---------- */

function createProductCard(product) {
    return `
        <a href="product.html?category=${product.categorySlug}&style=${product.styleSlug}"
           class="product-card">

            <div class="card-image">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">
            </div>

            <div class="card-content">
                <span class="eyebrow">${product.style}</span>
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <span class="card-link">Discover design ↗</span>
            </div>

        </a>
    `;
}


/* ---------- HOME PAGE CATEGORIES ---------- */

const homeGrid = document.getElementById("home-category-grid");

if (homeGrid) {
    const featuredCategories = [
        "chairs", "tables", "couches",
        "side-tables", "bookshelves", "single-beds"
    ];

    homeGrid.innerHTML = featuredCategories
        .map(slug => catalogue.find(item => item.slug === slug))
        .filter(Boolean)
        .map(createCategoryCard)
        .join("");
}


/* ---------- ALL PRODUCTS PAGE ---------- */

const allGrid = document.getElementById("all-category-grid");

if (allGrid) {
    const searchInput = document.getElementById("category-search");
    const noResults = document.getElementById("no-category-results");

    function renderCategories(search = "") {
        const filtered = catalogue.filter(category =>
            category.name.toLowerCase().includes(search.toLowerCase())
        );

        allGrid.innerHTML = filtered.map(createCategoryCard).join("");

        noResults.hidden = filtered.length !== 0;
    }

    renderCategories();

    searchInput.addEventListener("input", event => {
        renderCategories(event.target.value);
    });
}


/* ---------- CATEGORY PAGE ---------- */

const styleGrid = document.getElementById("style-product-grid");

if (styleGrid) {
    const params = new URLSearchParams(window.location.search);
    const categorySlug = params.get("category");

    const category = catalogue.find(item => item.slug === categorySlug);

    if (category) {
        document.title = `${category.name} | The Comicals`;

        document.getElementById("category-title").textContent =
            category.name + ".";

        document.getElementById("category-description").textContent =
            `Explore our ${category.name.toLowerCase()} in Vintage, Retro, Comic and Futuristic styles.`;

        styleGrid.innerHTML = category.products
            .map(createProductCard)
            .join("");
    } else {
        document.getElementById("category-title").textContent =
            "Furniture not found";

        document.getElementById("category-description").textContent =
            "Please return to the main catalogue and choose a furniture category.";
    }
}


/* ---------- PRODUCT PAGE ---------- */

const productName = document.getElementById("product-name");

if (productName) {
    const params = new URLSearchParams(window.location.search);

    const categorySlug = params.get("category");
    const styleSlug = params.get("style");

    const category = catalogue.find(item => item.slug === categorySlug);

    const product = category?.products.find(
        item => item.styleSlug === styleSlug
    );

    if (product) {
        document.title = `${product.name} | The Comicals`;

        productName.textContent = product.name;

        document.getElementById("product-category").textContent =
            product.category.toUpperCase() + " COLLECTION";

        document.getElementById("product-style").textContent =
            product.style.toUpperCase();

        document.getElementById("product-description").textContent =
            product.description;

        const productImage = document.getElementById("product-image");
        productImage.src = product.image;
        productImage.alt = product.name;

        const message = encodeURIComponent(
            `Hello The Comicals! I'm interested in the ${product.name}. Could you please share more details?`
        );

        document.getElementById("whatsapp-product").href =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

        const relatedGrid = document.getElementById("related-products");

        relatedGrid.innerHTML = category.products
            .filter(item => item.styleSlug !== styleSlug)
            .map(createProductCard)
            .join("");

    } else {
        productName.textContent = "Product not found";
        document.getElementById("product-description").textContent =
            "Please return to our catalogue to explore available designs.";
    }
}



/* ---------- FADE-IN ANIMATIONS — REPLACEMENT ---------- */

const animatedElements = document.querySelectorAll(
    ".section, .category-card, .product-card, .style-card, .contact-card"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.03,
        rootMargin: "0px 0px 40px 0px"
    });

    animatedElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}



/* ---------- CLOSE MOBILE MENU ON LINK CLICK ---------- */

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("nav-links")?.classList.remove("active");
        document.getElementById("menu-toggle")?.setAttribute(
            "aria-expanded", "false"
        );

        const toggle = document.getElementById("menu-toggle");
        if (toggle) toggle.textContent = "☰";
    });
});


/* ---------- CURRENT NAVIGATION ---------- */

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-links a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("current-page");
    }
});
