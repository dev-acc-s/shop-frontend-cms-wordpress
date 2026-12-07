const shopProducts = [
    { id:"1", name:"Nike Sports Shoes", category:"shoes", brand:"nike", price:1290000, oldPrice:1590000, rating:4.8, discount:19, stock:true, newest:10, image:"images/shoe.png" },
    { id:"2", name:"Apple Smartwatch", category:"watch", brand:"apple", price:2450000, oldPrice:2900000, rating:4.7, discount:16, stock:true, newest:9, image:"images/watch.png" },
    { id:"3", name:"Sony Wireless Headphones", category:"audio", brand:"sony", price:1890000, oldPrice:2250000, rating:4.6, discount:16, stock:true, newest:8, image:"images/headphone.png" },
    { id:"4", name:"Classic Leather Bag", category:"bags", brand:"leather", price:3200000, oldPrice:3600000, rating:4.9, discount:11, stock:true, newest:7, image:"images/bag.png" },
    { id:"5", name:"Casual Shoes", category:"shoes", brand:"nike", price:990000, oldPrice:null, rating:4.2, discount:0, stock:true, newest:6, image:"images/shoe2.png" },
    { id:"6", name:"Professional Headphones", category:"audio", brand:"sony", price:3100000, oldPrice:3700000, rating:4.8, discount:16, stock:false, newest:5, image:"images/headphone2.png" },
    { id:"7", name:"MacBook Laptop", category:"laptop", brand:"apple", price:5990000, oldPrice:6800000, rating:4.7, discount:12, stock:true, newest:11, image:"images/laptop.png" },
    { id:"8", name:"Nike Backpack", category:"bags", brand:"nike", price:1690000, oldPrice:1990000, rating:4.5, discount:15, stock:true, newest:12, image:"images/backpack.png" },
    { id:"9", name:"Apple Earbuds", category:"audio", brand:"apple", price:2990000, oldPrice:3750000, rating:4.7, discount:20, stock:true, newest:13, image:"images/airpods.png" },
    { id:"10", name:"Fitbit Smart Band", category:"watch", brand:"fitbit", price:1250000, oldPrice:1530000, rating:4.4, discount:18, stock:true, newest:14, image:"images/fitbit.png" },
    { id:"11", name:"PlayStation Controller", category:"gaming", brand:"sony", price:2190000, oldPrice:2520000, rating:4.6, discount:13, stock:true, newest:15, image:"images/playstation.png" },
    { id:"12", name:"Smart Speaker", category:"audio", brand:"amazon", price:1990000, oldPrice:2400000, rating:4.5, discount:17, stock:true, newest:16, image:"images/speaker.png" },
    { id:"13", name:"Razer Gaming Mouse", category:"computer", brand:"razer", price:1350000, oldPrice:1570000, rating:4.7, discount:14, stock:true, newest:17, image:"images/gaming-mouse.png" },
    { id:"14", name:"Samsung 4K Monitor", category:"monitor", brand:"samsung", price:4990000, oldPrice:5550000, rating:4.8, discount:10, stock:true, newest:18, image:"images/monitor.png" },
    { id:"15", name:"Sunglasses", category:"accessories", brand:"ray-ban", price:1190000, oldPrice:1350000, rating:4.5, discount:12, stock:true, newest:19, image:"images/sunglasses.png" },
    { id:"16", name:"Adidas Sports Shoes", category:"shoes", brand:"adidas", price:1690000, oldPrice:1990000, rating:4.6, discount:15, stock:true, newest:20, image:"images/adidas-shoes.png" }
];

(function () {
    "use strict";

    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

    /* =========================
       MOBILE BURGER MENU
       Works even if the mobile-menu HTML is missing.
    ========================= */
    function initMobileMenu() {
        const toggle = $("#menuToggle");
        if (!toggle || toggle.dataset.menuBound === "true") return;

        // Build the mobile navigation from the actual desktop navigation.
        let menu = $("#mobileMenu");
        if (!menu) {
            menu = document.createElement("nav");
            menu.id = "mobileMenu";
            menu.className = "mobile-menu";
            menu.setAttribute("aria-label", "Mobile navigation");

            const header = document.createElement("div");
            header.className = "mobile-menu-header";
            const brand = document.createElement("strong");
            brand.textContent = "SHOPPERS";
            const close = document.createElement("button");
            close.type = "button";
            close.className = "close-btn";
            close.id = "mobileMenuClose";
            close.setAttribute("aria-label", "Close menu");
            close.textContent = "×";
            header.append(brand, close);
            menu.appendChild(header);

            const navContent = document.createElement("div");
            navContent.className = "mobile-menu-links";
            const desktopNav = $(".desktop-nav") || $("header nav");
            const seen = new Set();
            if (desktopNav) {
                $$("a[href]", desktopNav).forEach(link => {
                    const href = link.getAttribute("href");
                    const label = link.textContent.trim().replace(/\s+/g, " ");
                    if (!href || !label || seen.has(href + "|" + label)) return;
                    // Do not copy nested mega-menu product/category cards.
                    if (link.closest(".mega-menu, .mega-panel, .mega-grid")) return;
                    seen.add(href + "|" + label);
                    const item = document.createElement("a");
                    item.className = "mobile-link";
                    item.href = href;
                    item.textContent = label;
                    navContent.appendChild(item);
                });
            }
            menu.appendChild(navContent);
            document.body.appendChild(menu);
        }

        let overlay = $("#mobileMenuOverlay");
        if (!overlay) {
            overlay = document.createElement("button");
            overlay.type = "button";
            overlay.id = "mobileMenuOverlay";
            overlay.className = "mobile-overlay";
            overlay.setAttribute("aria-label", "Close navigation menu");
            document.body.appendChild(overlay);
        }

        const closeButton = $("#mobileMenuClose", menu);
        function openMenu() {
            menu.classList.add("open");
            overlay.classList.add("open");
            toggle.setAttribute("aria-expanded", "true");
            toggle.setAttribute("aria-label", "Close menu");
            document.body.classList.add("menu-open");
        }
        function closeMenu() {
            menu.classList.remove("open");
            overlay.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", "Open menu");
            document.body.classList.remove("menu-open");
        }

        toggle.addEventListener("click", () => {
            menu.classList.contains("open") ? closeMenu() : openMenu();
        });
        if (closeButton) closeButton.addEventListener("click", closeMenu);
        overlay.addEventListener("click", closeMenu);
        $$("a", menu).forEach(link => link.addEventListener("click", closeMenu));
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });
        toggle.dataset.menuBound = "true";
    }

    /* =========================
       HERO SLIDER
       Autoplay: 3 seconds
    ========================= */
    function initHeroSlider() {
        const slides = $$(".hero-slide");
        if (!slides.length) return;

        const next = $("#heroNext") || $(".hero-next") || $("[data-hero-next]");
        const prev = $("#heroPrev") || $(".hero-prev") || $("[data-hero-prev]");
        const dots = $$(".hero-dot, .slider-dot, [data-slide]");

        let current = Math.max(0, slides.findIndex(s => s.classList.contains("active")));
        let timer = null;

        function show(index) {
            current = (index + slides.length) % slides.length;

            slides.forEach((slide, i) => {
                slide.classList.toggle("active", i === current);
            });

            dots.forEach((dot, i) => {
                const target = Number(dot.dataset.slide ?? i);
                dot.classList.toggle("active", target === current);
            });
        }

        function start() {
            clearInterval(timer);
            if (slides.length > 1) {
                timer = setInterval(() => show(current + 1), 3000);
            }
        }

        function stop() {
            clearInterval(timer);
        }

        if (next && !next.dataset.sliderBound) {
            next.addEventListener("click", () => {
                show(current + 1);
                start();
            });
            next.dataset.sliderBound = "true";
        }

        if (prev && !prev.dataset.sliderBound) {
            prev.addEventListener("click", () => {
                show(current - 1);
                start();
            });
            prev.dataset.sliderBound = "true";
        }

        dots.forEach((dot, i) => {
            if (dot.dataset.sliderBound) return;
            dot.addEventListener("click", () => {
                show(Number(dot.dataset.slide ?? i));
                start();
            });
            dot.dataset.sliderBound = "true";
        });

        const slider = $(".hero-slider");
        if (slider) {
            slider.addEventListener("mouseenter", stop);
            slider.addEventListener("mouseleave", start);
            slider.addEventListener("touchstart", stop, { passive:true });
            slider.addEventListener("touchend", start, { passive:true });
        }

        show(current);
        start();
    }

    /* =========================
       CART
       Uses localStorage and existing cart drawer HTML.
    ========================= */
    const CART_KEY = "SHOPPERSCart";

    function readCart() {
        try {
            const data = JSON.parse(localStorage.getItem(CART_KEY));
            return Array.isArray(data) ? data : [];
        } catch {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }

    function formatPrice(value) {
        return new Intl.NumberFormat("en-US").format(Number(value) || 0) + " Toman";
    }

    function updateCartCounter() {
        const count = readCart().reduce((sum, item) => sum + Number(item.quantity || 0), 0);

        $$("#cartCount, .cart-count, [data-cart-count]").forEach(el => {
            el.textContent = new Intl.NumberFormat("en-US").format(count);
            el.classList.toggle("show", count > 0);
        });
    }

    function renderCart() {
        const itemsEl = $("#cartItems") || $(".cart-items");
        if (!itemsEl) return;

        const subtotalEl = $("#cartSubtotal") || $(".cart-subtotal");
        const cart = readCart();

        itemsEl.innerHTML = "";

        if (!cart.length) {
            itemsEl.innerHTML = '<div id="emptyCart" class="empty-cart"><div class="empty-cart-icon">🛒</div><h3>Your cart is empty</h3><p>Add a product to your cart.</p></div>';
        } else {
            cart.forEach(item => {
                const row = document.createElement("div");
                row.className = "cart-item";
                row.innerHTML = `
                    <img class="cart-item-image" src="${item.image || ""}" alt="${item.name || ""}">
                    <div class="cart-item-info">
                        <h4 class="cart-item-name">${item.name || ""}</h4>
                        <div class="cart-item-price">${formatPrice(item.price)}</div>
                        <div class="cart-quantity">
                            <button type="button" data-cart-action="increase" data-id="${item.id}">+</button>
                            <span>${item.quantity}</span>
                            <button type="button" data-cart-action="decrease" data-id="${item.id}">−</button>
                        </div>
                    </div>
                    <button type="button" class="cart-remove" data-cart-action="remove" data-id="${item.id}" aria-label="Remove">×</button>
                `;
                itemsEl.appendChild(row);
            });
        }

        const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
        if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    }

    function openCart() {
        const drawer = $("#cartDrawer") || $(".cart-drawer");
        const overlay = $("#cartOverlay") || $(".cart-overlay");
        if (!drawer) return;

        drawer.classList.add("active", "open");
        if (overlay) overlay.classList.add("active", "open");
        document.body.classList.add("cart-open");
    }

    function closeCart() {
        const drawer = $("#cartDrawer") || $(".cart-drawer");
        const overlay = $("#cartOverlay") || $(".cart-overlay");

        if (drawer) drawer.classList.remove("active", "open");
        if (overlay) overlay.classList.remove("active", "open");
        document.body.classList.remove("cart-open");
    }

    function addToCart(product) {
        const cart = readCart();
        const existing = cart.find(item => String(item.id) === String(product.id));

        if (existing) {
            existing.quantity = Number(existing.quantity || 0) + 1;
        } else {
            cart.push({
                id: String(product.id),
                name: product.name,
                price: Number(product.price),
                image: product.image,
                quantity: 1
            });
        }

        saveCart(cart);
        renderCart();
        updateCartCounter();
    }

    function changeQuantity(id, delta) {
        const cart = readCart();
        const item = cart.find(x => String(x.id) === String(id));
        if (!item) return;

        item.quantity = Number(item.quantity || 0) + delta;

        const next = cart.filter(x => Number(x.quantity) > 0);
        saveCart(next);
        renderCart();
        updateCartCounter();
    }

    function removeFromCart(id) {
        saveCart(readCart().filter(x => String(x.id) !== String(id)));
        renderCart();
        updateCartCounter();
    }

    function initCart() {
        document.addEventListener("click", e => {
            const addButton = e.target.closest(".add-to-cart, [data-add-to-cart]");
            if (addButton && !addButton.disabled) {
                const product = {
                    id: addButton.dataset.id,
                    name: addButton.dataset.name || "",
                    price: Number(addButton.dataset.price || 0),
                    image: addButton.dataset.image || ""
                };
                addToCart(product);
                openCart();
                return;
            }

            const actionButton = e.target.closest("[data-cart-action]");
            if (actionButton) {
                const action = actionButton.dataset.cartAction;
                const id = actionButton.dataset.id;

                if (action === "increase") changeQuantity(id, 1);
                if (action === "decrease") changeQuantity(id, -1);
                if (action === "remove") removeFromCart(id);
                return;
            }

            const cartOpen = e.target.closest("#cartIcon, .cart-icon, [data-cart-open]");
            if (cartOpen) {
                openCart();
                return;
            }

            const cartClose = e.target.closest("#closeCart, .close-cart, [data-cart-close]");
            if (cartClose) {
                closeCart();
            }
        });

        const overlay = $("#cartOverlay") || $(".cart-overlay");
        if (overlay && !overlay.dataset.bound) {
            overlay.addEventListener("click", closeCart);
            overlay.dataset.bound = "true";
        }

        document.addEventListener("keydown", e => {
            if (e.key === "Escape") closeCart();
        });

        renderCart();
        updateCartCounter();
    }

    /* =========================
       SHOP PRODUCTS / FILTERS
    ========================= */
    const categoryNames = {
        shoes:"Shoes",
        watch:"Watches",
        audio:"Audio",
        bags:"Bags",
        laptop:"Laptop",
        gaming:"Gaming",
        computer:"Computers",
        monitor:"Monitor",
        accessories:"Accessories"
    };

    function renderProducts(list) {
        const grid = $("#productsGrid");
        if (!grid) return;

        const count = $("#productCount");
        const empty = $("#noProducts");

        grid.innerHTML = "";

        if (count) {
            count.textContent = new Intl.NumberFormat("en-US").format(list.length) + " products";
        }

        if (!list.length) {
            if (empty) empty.classList.add("show");
            return;
        }

        if (empty) empty.classList.remove("show");

        list.forEach(product => {
            const oldPrice = product.oldPrice ? `<del>${formatPrice(product.oldPrice)}</del>` : "";
            const discount = product.discount > 0
                ? `<span class="product-discount">${product.discount}% Off</span>`
                : "";

            const card = document.createElement("article");
            card.className = "product-card-shop";
            card.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    ${discount}
                </div>
                <div class="product-info">
                    <span class="product-category">${categoryNames[product.category] || product.category}</span>
                    <h3>${product.name}</h3>
                    <div class="product-rating">★ ${product.rating}</div>
                    <div class="product-price">
                        <strong>${formatPrice(product.price)}</strong>
                        ${oldPrice}
                    </div>
                    <button
                        type="button"
                        class="add-to-cart"
                        data-id="${product.id}"
                        data-name="${product.name}"
                        data-price="${product.price}"
                        data-image="${product.image}"
                        ${product.stock ? "" : "disabled"}>
                        ${product.stock ? "Add to Cart" : "Out of Stock"}
                    </button>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    function initShop() {
        const grid = $("#productsGrid");
        if (!grid) return;

        const search = $("#productSearch");
        const category = $("#categoryFilter");
        const minPrice = $("#minPrice");
        const maxPrice = $("#maxPrice");
        const discount = $("#discountFilter");
        const stock = $("#stockFilter");
        const sort = $("#sortProducts");
        const clear = $("#clearFilters");

        function filter() {
            const q = (search?.value || "").trim().toLowerCase();
            const cat = category?.value || "all";
            const min = Number(minPrice?.value) || 0;
            const max = Number(maxPrice?.value) || Infinity;
            const brands = $$(".brand-filter:checked").map(x => x.value);
            const ratingEl = $('input[name="rating"]:checked');
            const rating = ratingEl ? Number(ratingEl.value) : 0;

            let result = shopProducts.filter(p => {
                return (!q || p.name.toLowerCase().includes(q))
                    && (cat === "all" || p.category === cat)
                    && (!brands.length || brands.includes(p.brand))
                    && p.price >= min
                    && p.price <= max
                    && p.rating >= rating
                    && (!discount?.checked || p.discount > 0)
                    && (!stock?.checked || p.stock);
            });

            switch (sort?.value) {
                case "price-low": result.sort((a,b) => a.price - b.price); break;
                case "price-high": result.sort((a,b) => b.price - a.price); break;
                case "rating": result.sort((a,b) => b.rating - a.rating); break;
                case "newest": result.sort((a,b) => b.newest - a.newest); break;
                case "discount": result.sort((a,b) => b.discount - a.discount); break;
            }

            renderProducts(result);
        }

        [search, category, minPrice, maxPrice, discount, stock, sort]
            .filter(Boolean)
            .forEach(el => el.addEventListener(
                el.type === "input" ? "input" : "change", filter
            ));

        $$(".brand-filter, input[name='rating']").forEach(el => {
            el.addEventListener("change", filter);
        });

        if (clear) {
            clear.addEventListener("click", () => {
                if (search) search.value = "";
                if (category) category.value = "all";
                if (minPrice) minPrice.value = "";
                if (maxPrice) maxPrice.value = "";
                if (discount) discount.checked = false;
                if (stock) stock.checked = false;
                if (sort) sort.value = "default";
                $$(".brand-filter").forEach(x => x.checked = false);
                const zero = $('input[name="rating"][value="0"]');
                if (zero) zero.checked = true;
                filter();
            });
        }

        const initialQuery = new URLSearchParams(window.location.search).get("q");
        if (search && initialQuery) search.value = initialQuery;
        filter();
    }

    /* =========================
       FLASH TIMER / OFFER BANNER
    ========================= */
    function initOffer() {
        const hours = $("#hours");
        const minutes = $("#minutes");
        const seconds = $("#seconds");

        if (hours && minutes && seconds) {
            const TIMER_KEY = "SHOPPERSFlashSaleEndTime";
            let end = Number(localStorage.getItem(TIMER_KEY));

            if (!end || end <= Date.now()) {
                end = Date.now() + 23 * 60 * 60 * 1000;
                localStorage.setItem(TIMER_KEY, String(end));
            }

            function update() {
                let remaining = end - Date.now();

                if (remaining <= 0) {
                    end = Date.now() + 23 * 60 * 60 * 1000;
                    localStorage.setItem(TIMER_KEY, String(end));
                    remaining = end - Date.now();
                }

                hours.textContent = String(Math.floor(remaining / 3600000)).padStart(2,"0");
                minutes.textContent = String(Math.floor((remaining % 3600000) / 60000)).padStart(2,"0");
                seconds.textContent = String(Math.floor((remaining % 60000) / 1000)).padStart(2,"0");
            }

            update();
            setInterval(update, 1000);
        }

        const offer = shopProducts.find(p => p.id === "3");
        if (!offer) return;

        const tag = $("#offerTag");
        const title = $("#offerTitle");
        const highlight = $("#offerHighlight");
        const description = $("#offerDescription");
        const image = $(".flash-product img");
        const button = $("#bannerAddCart");

        if (tag) tag.textContent = "Special Offer";
        if (title) title.textContent = offer.name;
        if (highlight) highlight.textContent = `${offer.discount}% Off`;
        if (description) description.textContent = "Powerful sound, modern design, and a great everyday experience.";
        if (image) image.src = offer.image;

        if (button) {
            button.dataset.id = offer.id;
            button.dataset.name = offer.name;
            button.dataset.price = offer.price;
            button.dataset.image = offer.image;
            button.classList.add("add-to-cart");
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        initMobileMenu();
        initHeroSlider();
        initCart();
        initShop();
        initOffer();
    });
})();