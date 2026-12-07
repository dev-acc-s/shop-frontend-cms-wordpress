const wrap=document.querySelector(".nav-mega-wrap");
const trigger=document.querySelector(".mega-trigger");
const searchBtn=document.getElementById("searchBtn");
const searchPanel=document.getElementById("searchPanel");
const menuToggle=document.getElementById("menuToggle");
const closeMenu=document.getElementById("closeMenu");
const mobileMenu=document.getElementById("mobileMenu");
const overlay=document.getElementById("overlay");
const categoryToggle=document.getElementById("categoryToggle");
const subMenu=document.getElementById("subMenu");

trigger.addEventListener("click",()=>{
  const open=wrap.classList.toggle("open");
  trigger.setAttribute("aria-expanded",open);
});
document.addEventListener("click",e=>{
  if(!wrap.contains(e.target)) {
    wrap.classList.remove("open");
    trigger.setAttribute("aria-expanded","false");
  }
});
searchBtn.addEventListener("click",()=>{
  searchPanel.classList.toggle("open");
  if(searchPanel.classList.contains("open")) searchPanel.querySelector("input").focus();
});
function openMobile(){mobileMenu.classList.add("open");overlay.classList.add("open");menuToggle.setAttribute("aria-expanded","true")}
function closeMobile(){mobileMenu.classList.remove("open");overlay.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}
menuToggle.addEventListener("click",openMobile);
closeMenu.addEventListener("click",closeMobile);
overlay.addEventListener("click",closeMobile);
categoryToggle.addEventListener("click",()=>subMenu.classList.toggle("open"));
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){closeMobile();wrap.classList.remove("open");searchPanel.classList.remove("open")}
});
/* =====================================================
   HERO SLIDER
   ===================================================== */

const heroSlides = document.querySelectorAll(".hero-slide");
const heroDotsContainer = document.querySelector(".hero-dots");
const heroNext = document.querySelector(".hero-next");
const heroPrev = document.querySelector(".hero-prev");

let heroCurrent = 0;
let heroTimer = null;


/* -------------------------
   Create dots
   ------------------------- */

heroSlides.forEach((_, index) => {

    const dot = document.createElement("button");

    dot.className = "hero-dot";

    dot.setAttribute(
        "aria-label",
        `Show slide ${index + 1}`
    );

    dot.addEventListener("click", () => {
        showHeroSlide(index);
        restartHeroTimer();
    });

    heroDotsContainer.appendChild(dot);
});


const heroDots =
    document.querySelectorAll(".hero-dot");


/* -------------------------
   Show slide
   ------------------------- */

function showHeroSlide(index) {

    heroSlides.forEach(slide => {
        slide.classList.remove("active");
    });

    heroDots.forEach(dot => {
        dot.classList.remove("active");
    });

    heroSlides[index].classList.add("active");
    heroDots[index].classList.add("active");

    heroCurrent = index;
}


/* -------------------------
   Next / Previous
   ------------------------- */

function nextHeroSlide() {

    heroCurrent =
        (heroCurrent + 1) % heroSlides.length;

    showHeroSlide(heroCurrent);
}


function previousHeroSlide() {

    heroCurrent =
        (heroCurrent - 1 + heroSlides.length)
        % heroSlides.length;

    showHeroSlide(heroCurrent);
}


/* -------------------------
   Autoplay
   ------------------------- */

function startHeroTimer() {

    clearInterval(heroTimer);

    heroTimer = setInterval(() => {
        nextHeroSlide();
    }, 5000);
}


function stopHeroTimer() {

    clearInterval(heroTimer);
    heroTimer = null;
}


function restartHeroTimer() {

    stopHeroTimer();

    /*
     * Wait 5 seconds from the
     * user's last interaction.
     */
    startHeroTimer();
}


/* -------------------------
   Arrow buttons
   ------------------------- */

heroNext.addEventListener("click", () => {

    nextHeroSlide();

    restartHeroTimer();
});


heroPrev.addEventListener("click", () => {

    previousHeroSlide();

    restartHeroTimer();
});


/* -------------------------
   Pause on hover
   ------------------------- */

const heroSlider =
    document.querySelector(".hero-slider");

heroSlider.addEventListener("mouseenter", () => {
    stopHeroTimer();
});

heroSlider.addEventListener("mouseleave", () => {
    startHeroTimer();
});


/* -------------------------
   Initialize
   ------------------------- */

showHeroSlide(0);
startHeroTimer();

/* =================================
   Horizontal drag scroll
================================= */

const sliders = document.querySelectorAll(
    ".discount-container"
);

sliders.forEach(slider => {

    let isDown = false;
    let startX;
    let scrollLeft;


    slider.addEventListener(
        "mousedown",
        (e) => {

            isDown = true;

            slider.classList.add("dragging");

            startX = e.pageX - slider.offsetLeft;

            scrollLeft = slider.scrollLeft;

        }
    );


    slider.addEventListener(
        "mouseleave",
        () => {

            isDown = false;

            slider.classList.remove("dragging");

        }
    );


    slider.addEventListener(
        "mouseup",
        () => {

            isDown = false;

            slider.classList.remove("dragging");

        }
    );


    slider.addEventListener(
        "mousemove",
        (e) => {

            if(!isDown) return;

            e.preventDefault();


            const x =
            e.pageX - slider.offsetLeft;


            const walk =
            (x - startX) * 1.5;


            slider.scrollLeft =
            scrollLeft - walk;

        }
    );

});


/* =========================
   CART SYSTEM
========================= */

const CART_STORAGE_KEY = "rtl-shop-cart";

let cart = JSON.parse(
  localStorage.getItem(CART_STORAGE_KEY) || "[]"
);


/* -------------------------
   ELEMENTS
------------------------- */

const cartDrawer =
  document.getElementById("cartDrawer");

const cartOverlay =
  document.getElementById("cartOverlay");

const closeCartBtn =
  document.getElementById("closeCart");

const cartItems =
  document.getElementById("cartItems");

const emptyCart =
  document.getElementById("emptyCart");

const cartSubtotal =
  document.getElementById("cartSubtotal");

const cartItemCount =
  document.getElementById("cartItemCount");


/* -------------------------
   FIND CART ICON
------------------------- */

/*
   Change ".cart-icon" if your
   existing cart icon has another class.
*/

const cartIcon =
  document.querySelector(".cart-icon");


/* -------------------------
   FORMAT PRICE
------------------------- */

function formatPrice(price) {

  return new Intl.NumberFormat("en-US")
    .format(price) + " Toman";

}


/* -------------------------
   SAVE
------------------------- */

function saveCart() {

  localStorage.setItem(
    CART_STORAGE_KEY,
    JSON.stringify(cart)
  );

}


/* -------------------------
   CART TOTAL
------------------------- */

function getCartCount() {

  return cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

}


function getCartSubtotal() {

  return cart.reduce(
    (total, item) =>
      total + (item.price * item.quantity),
    0
  );

}


/* -------------------------
   UPDATE COUNTER
------------------------- */

function updateCartCounter() {

  const count = getCartCount();

  /*
    Supports your existing counter.
  */

  const counter =
    document.querySelector(".cart-counter");

  if (counter) {

    counter.textContent = count;

    counter.style.display =
      count > 0 ? "flex" : "none";

  }

  cartItemCount.textContent =
    `${new Intl.NumberFormat("en-US").format(count)} products`;

}


/* -------------------------
   ADD PRODUCT
------------------------- */

function addToCart(product) {

  const existing =
    cart.find(item => item.id === product.id);

  if (existing) {

    existing.quantity += 1;

  } else {

    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });

  }

  saveCart();

  renderCart();

  updateCartCounter();

}


/* -------------------------
   CHANGE QUANTITY
------------------------- */

function changeQuantity(id, amount) {

  const item =
    cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {

    cart =
      cart.filter(item => item.id !== id);

  }

  saveCart();

  renderCart();

  updateCartCounter();

}


/* -------------------------
   REMOVE
------------------------- */

function removeFromCart(id) {

  cart =
    cart.filter(item => item.id !== id);

  saveCart();

  renderCart();

  updateCartCounter();

}


/* -------------------------
   RENDER CART
------------------------- */

function renderCart() {

  cartItems.innerHTML = "";

  if (cart.length === 0) {

    emptyCart.style.display = "flex";
    cartItems.style.display = "none";

  } else {

    emptyCart.style.display = "none";
    cartItems.style.display = "block";

    cart.forEach(item => {

      const element =
        document.createElement("div");

      element.className = "cart-item";

      element.innerHTML = `

        <img
          class="cart-item-image"
          src="${item.image}"
          alt="${item.name}"
        >

        <div class="cart-item-info">

          <h4 class="cart-item-name">
            ${item.name}
          </h4>

          <div class="cart-item-price">
            ${formatPrice(item.price)}
          </div>

          <div class="cart-quantity">

            <button
              type="button"
              data-action="increase"
              data-id="${item.id}">
              +
            </button>

            <span>
              ${item.quantity}
            </span>

            <button
              type="button"
              data-action="decrease"
              data-id="${item.id}">
              −
            </button>

          </div>

        </div>

        <button
          type="button"
          class="cart-remove"
          data-action="remove"
          data-id="${item.id}"
          aria-label="Remove">
          ×
        </button>

      `;

      cartItems.appendChild(element);

    });

  }

  cartSubtotal.textContent =
    formatPrice(getCartSubtotal());

}


/* -------------------------
   CART EVENTS
------------------------- */

cartItems.addEventListener(
  "click",
  function(e) {

    const button =
      e.target.closest("button");

    if (!button) return;

    const id =
      button.dataset.id;

    const action =
      button.dataset.action;

    if (action === "increase") {

      changeQuantity(id, 1);

    }

    if (action === "decrease") {

      changeQuantity(id, -1);

    }

    if (action === "remove") {

      removeFromCart(id);

    }

  }
);


/* -------------------------
   ADD TO CART BUTTONS
------------------------- */

document.addEventListener(
  "click",
  function(e) {

    const button =
      e.target.closest(".add-to-cart");

    if (!button) return;

    const product = {

      id: button.dataset.id,

      name: button.dataset.name,

      price: Number(button.dataset.price),

      image:
        button.dataset.image || ""

    };

    addToCart(product);

    openCart();

  }
);


/* -------------------------
   OPEN
------------------------- */

function openCart() {

  cartDrawer.classList.add("active");

  cartOverlay.classList.add("active");

  document.body.style.overflow = "hidden";

}


/* -------------------------
   CLOSE
------------------------- */

function closeCart() {

  cartDrawer.classList.remove("active");

  cartOverlay.classList.remove("active");

  document.body.style.overflow = "";

}


/* -------------------------
   EVENTS
------------------------- */

if (cartIcon) {

  cartIcon.addEventListener(
    "click",
    openCart
  );

}

closeCartBtn.addEventListener(
  "click",
  closeCart
);

cartOverlay.addEventListener(
  "click",
  closeCart
);


/* -------------------------
   ESCAPE KEY
------------------------- */

document.addEventListener(
  "keydown",
  function(e) {

    if (e.key === "Escape") {

      closeCart();

    }

  }
);


/* -------------------------
   INITIALIZE
------------------------- */

renderCart();

updateCartCounter();



/* =====================================================
   SHOP PRODUCTS
===================================================== */
if (document.getElementById("productsGrid")) {


const products = [
    {
        id: "1",
        name: "Nike Sports Shoes",
        category: "shoes",
        brand: "nike",
        price: 1290000,
        oldPrice: 1590000,
        rating: 4.8,
        discount: 19,
        stock: true,
        newest: 10,
        image: "images/shoe.png"
    },

    {
        id: "2",
        name: "Apple Smartwatch",
        category: "watch",
        brand: "apple",
        price: 2450000,
        oldPrice: 2900000,
        rating: 4.7,
        discount: 16,
        stock: true,
        newest: 9,
        image: "images/watch.png"
    },

    {
        id: "3",
        name: "Sony Wireless Headphones",
        category: "audio",
        brand: "sony",
        price: 1890000,
        oldPrice: 2250000,
        rating: 4.6,
        discount: 16,
        stock: true,
        newest: 8,
        image: "images/headphone.png"
    },

    {
        id: "4",
        name: "Classic Leather Bag",
        category: "bags",
        brand: "leather",
        price: 3200000,
        oldPrice: 3600000,
        rating: 4.9,
        discount: 11,
        stock: true,
        newest: 7,
        image: "images/bag.png"
    },

    {
        id: "5",
        name: "Casual Shoes",
        category: "shoes",
        brand: "nike",
        price: 990000,
        oldPrice: null,
        rating: 4.2,
        discount: 0,
        stock: true,
        newest: 6,
        image: "images/shoe2.png"
    },

    {
        id: "6",
        name: "Professional Headphones",
        category: "audio",
        brand: "sony",
        price: 3100000,
        oldPrice: 3700000,
        rating: 4.8,
        discount: 16,
        stock: false,
        newest: 5,
        image: "images/headphone2.png"
    },

    {
        id: "7",
        name: "MacBook Laptop",
        category: "laptop",
        brand: "apple",
        price: 5990000,
        oldPrice: 6800000,
        rating: 4.7,
        discount: 12,
        stock: true,
        newest: 11,
        image: "images/laptop.png"
    },

    {
        id: "8",
        name: "Nike Backpack",
        category: "bags",
        brand: "nike",
        price: 1690000,
        oldPrice: 1990000,
        rating: 4.5,
        discount: 15,
        stock: true,
        newest: 12,
        image: "images/backpack.png"
    },

    {
        id: "9",
        name: "Apple Earbuds",
        category: "audio",
        brand: "apple",
        price: 2990000,
        oldPrice: 3750000,
        rating: 4.7,
        discount: 20,
        stock: true,
        newest: 13,
        image: "images/airpods.png"
    },

    {
        id: "10",
        name: "Fitbit Smart Band",
        category: "watch",
        brand: "fitbit",
        price: 1250000,
        oldPrice: 1530000,
        rating: 4.4,
        discount: 18,
        stock: true,
        newest: 14,
        image: "images/fitbit.png"
    },

    {
        id: "11",
        name: "PlayStation Controller",
        category: "gaming",
        brand: "sony",
        price: 2190000,
        oldPrice: 2520000,
        rating: 4.6,
        discount: 13,
        stock: true,
        newest: 15,
        image: "images/playstation.png"
    },

    {
        id: "12",
        name: "Smart Speaker",
        category: "audio",
        brand: "amazon",
        price: 1990000,
        oldPrice: 2400000,
        rating: 4.5,
        discount: 17,
        stock: true,
        newest: 16,
        image: "images/speaker.png"
    },

    {
        id: "13",
        name: "Razer Gaming Mouse",
        category: "computer",
        brand: "razer",
        price: 1350000,
        oldPrice: 1570000,
        rating: 4.7,
        discount: 14,
        stock: true,
        newest: 17,
        image: "images/gaming-mouse.png"
    },

    {
        id: "14",
        name: "Samsung 4K Monitor",
        category: "monitor",
        brand: "samsung",
        price: 4990000,
        oldPrice: 5550000,
        rating: 4.8,
        discount: 10,
        stock: true,
        newest: 18,
        image: "images/monitor.png"
    },

    {
        id: "15",
        name: "Sunglasses",
        category: "accessories",
        brand: "ray-ban",
        price: 1190000,
        oldPrice: 1350000,
        rating: 4.5,
        discount: 12,
        stock: true,
        newest: 19,
        image: "images/sunglasses.png"
    },

    {
        id: "16",
        name: "Adidas Sports Shoes",
        category: "shoes",
        brand: "adidas",
        price: 1690000,
        oldPrice: 1990000,
        rating: 4.6,
        discount: 15,
        stock: true,
        newest: 20,
        image: "images/adidas-shoes.png"
    }
];



/* =====================================================
   ELEMENTS
===================================================== */

const productsGrid =
    document.getElementById("productsGrid");

const productCount =
    document.getElementById("productCount");

const noProducts =
    document.getElementById("noProducts");

const productSearch =
    document.getElementById("productSearch");

const categoryFilter =
    document.getElementById("categoryFilter");

const minPrice =
    document.getElementById("minPrice");

const maxPrice =
    document.getElementById("maxPrice");

const discountFilter =
    document.getElementById("discountFilter");

const stockFilter =
    document.getElementById("stockFilter");

const sortProducts =
    document.getElementById("sortProducts");

const shopFilters =
    document.getElementById("shopFilters");

const filterOverlay =
    document.getElementById("filterOverlay");

const mobileFilterBtn =
    document.getElementById("mobileFilterBtn");

const closeFilters =
    document.getElementById("closeFilters");

const clearFilters =
    document.getElementById("clearFilters");


/* =====================================================
   FORMAT PRICE
===================================================== */

function formatPrice(price) {

    return new Intl.NumberFormat("en-US")
        .format(price) + " Toman";

}


/* =====================================================
   RENDER PRODUCTS
===================================================== */

function renderProducts(products) {

    productsGrid.innerHTML = "";

    productCount.textContent =
        new Intl.NumberFormat("en-US")
            .format(products.length) +
        " products";


    if (!products.length) {

        noProducts.classList.add("show");

        return;

    }

    noProducts.classList.remove("show");


    products.forEach(product => {

        const discountHTML =
            product.discount > 0
                ? `<span class="product-discount">
                     ${product.discount}% Off
                   </span>`
                : "";


        const oldPriceHTML =
            product.oldPrice
                ? `<del>${formatPrice(product.oldPrice)}</del>`
                : "";


        const stockText =
            product.stock
                ? "Add to Cart"
                : "Out of Stock";


        productsGrid.insertAdjacentHTML(
            "beforeend",

            `
            <article class="product-card-shop">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    ${discountHTML}

                </div>


                <div class="product-info">

                    <span class="product-category">
                        ${getCategoryName(product.category)}
                    </span>

                    <h3>
                        ${product.name}
                    </h3>

                    <div class="product-rating">
                        ★ ${product.rating}
                    </div>


                    <div class="product-price">

                        <strong>
                            ${formatPrice(product.price)}
                        </strong>

                        ${oldPriceHTML}

                    </div>


                    <button
                        class="add-to-cart"
                        data-id="${product.id}"
                        data-name="${product.name}"
                        data-price="${product.price}"
                        data-image="${product.image}"
                        ${product.stock ? "" : "disabled"}
                    >
                        ${stockText}
                    </button>

                </div>

            </article>
            `
        );

    });

}


/* =====================================================
   CATEGORY NAME
===================================================== */

function getCategoryName(category) {

    const names = {

        shoes: "Shoes",
        watch: "Hour",
        audio: "Headphones",
        bags: "Bags"

    };

    return names[category] || category;

}


/* =====================================================
   FILTER
===================================================== */

function filterProducts() {

    const search = productSearch.value.trim().toLowerCase();
    const category = categoryFilter.value;

    const min = Number(minPrice.value) || 0;
    const max = Number(maxPrice.value) || Infinity;

    const selectedBrands =
        [...document.querySelectorAll(".brand-filter:checked")]
        .map(input => input.value);

    const selectedRating =
        document.querySelector('input[name="rating"]:checked');

    const rating = selectedRating
        ? Number(selectedRating.value)
        : 0;

    let filtered = shopProducts.filter(product => {

        const matchesSearch =
            !search ||
            product.name.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" ||
            product.category === category;

        const matchesBrand =
            !selectedBrands.length ||
            selectedBrands.includes(product.brand);

        const matchesPrice =
            product.price >= min &&
            product.price <= max;

        const matchesRating =
            product.rating >= rating;

        const matchesDiscount =
            !discountFilter.checked ||
            product.discount > 0;

        const matchesStock =
            !stockFilter.checked ||
            product.stock;

        return (
            matchesSearch &&
            matchesCategory &&
            matchesBrand &&
            matchesPrice &&
            matchesRating &&
            matchesDiscount &&
            matchesStock
        );
    });

    renderProducts(filtered);
}



/* =====================================================
   FILTER EVENTS
===================================================== */

productSearch.addEventListener(
    "input",
    filterProducts
);

categoryFilter.addEventListener(
    "change",
    filterProducts
);

minPrice.addEventListener(
    "input",
    filterProducts
);

maxPrice.addEventListener(
    "input",
    filterProducts
);

discountFilter.addEventListener(
    "change",
    filterProducts
);

stockFilter.addEventListener(
    "change",
    filterProducts
);

sortProducts.addEventListener(
    "change",
    filterProducts
);


document
    .querySelectorAll(".brand-filter")
    .forEach(input => {

        input.addEventListener(
            "change",
            filterProducts
        );

    });


document
    .querySelectorAll('input[name="rating"]')
    .forEach(input => {

        input.addEventListener(
            "change",
            filterProducts
        );

    });


/* =====================================================
   CLEAR FILTERS
===================================================== */

clearFilters.addEventListener(
    "click",
    () => {

        productSearch.value = "";

        categoryFilter.value = "all";

        minPrice.value = "";

        maxPrice.value = "";

        discountFilter.checked = false;

        stockFilter.checked = false;

        sortProducts.value = "default";


        document
            .querySelectorAll(".brand-filter")
            .forEach(input => {
                input.checked = false;
            });


        document
            .querySelector(
                'input[name="rating"][value="0"]'
            )
            .checked = true;


        filterProducts();

    }
);


/* =====================================================
   MOBILE FILTER
===================================================== */

mobileFilterBtn.addEventListener(
    "click",
    () => {

        shopFilters.classList.add("open");
        filterOverlay.classList.add("open");

    }
);


closeFilters.addEventListener(
    "click",
    closeMobileFilters
);


filterOverlay.addEventListener(
    "click",
    closeMobileFilters
);


function closeMobileFilters() {

    shopFilters.classList.remove("open");
    filterOverlay.classList.remove("open");

}


/* =====================================================
   INITIALIZE
===================================================== */

renderProducts(shopProducts);
document.addEventListener("click", function(e){

    const btn = e.target.closest(".add-to-cart");

    if(!btn) return;

    const product = {
        id: btn.dataset.id,
        name: btn.dataset.name,
        price: Number(btn.dataset.price),
        image: btn.dataset.image,
        quantity: 1
    };

    addToCart(product);

});
}