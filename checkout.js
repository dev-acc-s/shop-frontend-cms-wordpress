
/* =====================================================
   SHOPPERS CHECKOUT
   Browser-memory / localStorage compatible
===================================================== */


/*
    ----------------------------------------------------
    CART STORAGE
    ----------------------------------------------------

    The checkout tries these common keys first.

    If your existing shop uses one of these,
    no change is required.
*/

const POSSIBLE_CART_KEYS = [
    "rtl-shop-cart",
    "cart",
    "SHOPPERSCart",
    "shoppingCart",
    "shopCart",
    "cartItems",
    "SHOPPERS_CART"
];


/* =====================================================
   STORAGE
===================================================== */

function findCartStorage() {

    for (const key of POSSIBLE_CART_KEYS) {

        const raw = localStorage.getItem(key);

        if (!raw) continue;

        try {

            const parsed = JSON.parse(raw);

            if (Array.isArray(parsed)) {
                return {
                    key,
                    data: parsed
                };
            }

            if (
                parsed &&
                Array.isArray(parsed.items)
            ) {
                return {
                    key,
                    data: parsed.items
                };
            }

        } catch (error) {
            console.warn(
                "Could not read cart:",
                key
            );
        }
    }

    return {
        key: "cart",
        data: []
    };
}


let cartStorage = findCartStorage();

let cart = normalizeCart(cartStorage.data);


/* =====================================================
   NORMALIZE CART
===================================================== */

function normalizeCart(items) {

    return items.map((item, index) => {

        const quantity =
            Number(
                item.quantity ??
                item.qty ??
                item.count ??
                1
            );

        const price =
            Number(
                item.price ??
                item.salePrice ??
                item.finalPrice ??
                0
            );

        const name =
            item.name ??
            item.title ??
            item.productName ??
            `Product ${index + 1}`;

        const image =
            item.image ??
            item.img ??
            item.imageUrl ??
            item.thumbnail ??
            "";

        return {

            ...item,

            id:
                item.id ??
                item.productId ??
                String(index),

            name,

            price,

            image,

            quantity:
                Math.max(1, quantity)

        };

    });

}


/* =====================================================
   FORMAT
===================================================== */

function formatPrice(value) {

    return new Intl.NumberFormat("en-US")
        .format(Math.round(value)) + " Toman";

}


/* =====================================================
   SAVE CART
===================================================== */

function saveCart() {

    localStorage.setItem(
        cartStorage.key,
        JSON.stringify(cart)
    );

}


/* =====================================================
   RENDER
===================================================== */

const itemsContainer =
    document.getElementById("checkoutItems");

const summaryCount =
    document.getElementById("summaryCount");

const subtotalElement =
    document.getElementById("subtotal");

const discountElement =
    document.getElementById("discount");

const shippingElement =
    document.getElementById("shippingPrice");

const grandTotalElement =
    document.getElementById("grandTotal");


function renderCart() {

    if (!cart.length) {

        itemsContainer.innerHTML = `

            <div class="empty-cart">

                <div class="empty-cart-icon">
                    🛒
                </div>

                <div>
                    Your cart is empty.
                </div>

                <a href="shop.html">
                    Back to Shop
                </a>

            </div>

        `;

        summaryCount.textContent =
            "0 items";

        subtotalElement.textContent =
            "0 Toman";

        discountElement.textContent =
            "0 Toman";

        shippingElement.textContent =
            "Free";

        grandTotalElement.textContent =
            "0 Toman";

        document.getElementById(
            "placeOrder"
        ).disabled = true;

        return;
    }


    document.getElementById(
        "placeOrder"
    ).disabled = false;


    itemsContainer.innerHTML =
        cart.map((item, index) => {

            const itemTotal =
                item.price * item.quantity;


            return `

                <article
                    class="checkout-item"
                    data-index="${index}">

                    <div class="checkout-item-image">

                        ${
                            item.image
                            ?
                            `<img
                                src="${item.image}"
                                alt="${escapeHTML(item.name)}">`
                            :
                            `<div style="
                                width:100%;
                                height:100%;
                                display:flex;
                                align-items:center;
                                justify-content:center;
                                font-size:24px;">
                                📦
                            </div>`
                        }

                    </div>


                    <div class="checkout-item-info">

                        <h3>
                            ${escapeHTML(item.name)}
                        </h3>

                        <span>
                            ${formatPrice(item.price)}
                        </span>


                        <button
                            class="remove-item"
                            data-action="remove"
                            data-index="${index}">

                            Remove

                        </button>

                    </div>


                    <div class="checkout-item-price">

                        <strong>
                            ${formatPrice(itemTotal)}
                        </strong>


                        <div class="quantity-control">

                            <button
                                data-action="decrease"
                                data-index="${index}">
                                −
                            </button>

                            <span>
                                ${toPersianNumber(item.quantity)}
                            </span>

                            <button
                                data-action="increase"
                                data-index="${index}">
                                +
                            </button>

                        </div>

                    </div>

                </article>

            `;

        }).join("");


    const count =
        cart.reduce(
            (sum, item) =>
                sum + item.quantity,
            0
        );


    summaryCount.textContent =
        toPersianNumber(count) + " items";


    updateTotals();

}


/* =====================================================
   EVENTS — CART
===================================================== */

itemsContainer.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                "button[data-action]"
            );

        if (!button) return;

        const index =
            Number(button.dataset.index);

        const action =
            button.dataset.action;


        if (!cart[index]) return;


        if (action === "increase") {

            cart[index].quantity++;

        }


        if (action === "decrease") {

            cart[index].quantity--;

            if (cart[index].quantity <= 0) {

                cart.splice(index, 1);

            }

        }


        if (action === "remove") {

            cart.splice(index, 1);

        }


        saveCart();

        renderCart();

    }
);


/* =====================================================
   SHIPPING
===================================================== */

let shippingCost = 0;

document
    .querySelectorAll(
        'input[name="shipping"]'
    )
    .forEach(input => {

        input.addEventListener(
            "change",
            () => {

                document
                    .querySelectorAll(
                        ".shipping-option"
                    )
                    .forEach(option => {
                        option.classList.remove(
                            "selected"
                        );
                    });


                input
                    .closest(".shipping-option")
                    .classList.add("selected");


                shippingCost =
                    Number(
                        input.dataset.price || 0
                    );


                updateTotals();

            }
        );

    });


/* =====================================================
   PAYMENT
===================================================== */

document
    .querySelectorAll(
        'input[name="payment"]'
    )
    .forEach(input => {

        input.addEventListener(
            "change",
            () => {

                document
                    .querySelectorAll(
                        ".payment-option"
                    )
                    .forEach(option => {
                        option.classList.remove(
                            "selected"
                        );
                    });


                input
                    .closest(".payment-option")
                    .classList.add("selected");

            }
        );

    });


/* =====================================================
   COUPON
===================================================== */

let couponDiscount = 0;

const couponInput =
    document.getElementById(
        "couponInput"
    );

const couponButton =
    document.getElementById(
        "couponButton"
    );

const couponMessage =
    document.getElementById(
        "couponMessage"
    );


couponButton.addEventListener(
    "click",
    () => {

        const code =
            couponInput.value
                .trim()
                .toUpperCase();


        /*
            Demo coupons.

            Change these later to your
            real WordPress/WooCommerce
            coupon system.
        */

        if (code === "SHOPPERS10") {

            couponDiscount = 10;

            couponMessage.textContent =
                "10% discount code applied.";

            couponMessage.style.color =
                "var(--success)";

        }

        else if (code === "SHOPPERS20") {

            couponDiscount = 20;

            couponMessage.textContent =
                "20% discount code applied.";

            couponMessage.style.color =
                "var(--success)";

        }

        else {

            couponDiscount = 0;

            couponMessage.textContent =
                "Invalid discount code.";

            couponMessage.style.color =
                "var(--danger)";

        }


        updateTotals();

    }
);


/* =====================================================
   TOTALS
===================================================== */

function updateTotals() {

    const subtotal =
        cart.reduce(
            (sum, item) =>
                sum +
                (item.price * item.quantity),
            0
        );


    let discount = 0;


    if (couponDiscount > 0) {

        discount =
            subtotal *
            (couponDiscount / 100);

    }


    const total =
        subtotal -
        discount +
        shippingCost;


    subtotalElement.textContent =
        formatPrice(subtotal);


    discountElement.textContent =
        discount > 0
        ? "-" + formatPrice(discount)
        : "0 Toman";


    shippingElement.textContent =
        shippingCost > 0
        ? formatPrice(shippingCost)
        : "Free";


    grandTotalElement.textContent =
        formatPrice(total);

}


/* =====================================================
   PLACE ORDER
===================================================== */

document
    .getElementById("placeOrder")
    .addEventListener(
        "click",
        () => {

            if (!cart.length) {

                alert(
                    "Your cart is empty."
                );

                return;
            }


            const customer = {

                name:
                    document
                        .getElementById(
                            "customerName"
                        )
                        .value
                        .trim(),

                phone:
                    document
                        .getElementById(
                            "customerPhone"
                        )
                        .value
                        .trim(),

                email:
                    document
                        .getElementById(
                            "customerEmail"
                        )
                        .value
                        .trim(),

                province:
                    document
                        .getElementById(
                            "province"
                        )
                        .value,

                city:
                    document
                        .getElementById(
                            "city"
                        )
                        .value
                        .trim(),

                address:
                    document
                        .getElementById(
                            "address"
                        )
                        .value
                        .trim(),

                postalCode:
                    document
                        .getElementById(
                            "postalCode"
                        )
                        .value
                        .trim(),

                building:
                    document
                        .getElementById(
                            "building"
                        )
                        .value
                        .trim(),

                note:
                    document
                        .getElementById(
                            "orderNote"
                        )
                        .value
                        .trim()

            };


            /*
                Basic validation
            */

            if (
                !customer.name ||
                !customer.phone ||
                !customer.province ||
                !customer.city ||
                !customer.address
            ) {

                alert(
                    "Please complete your contact information and address."
                );

                return;
            }


            /*
                Demo order object.

                This is where a real WordPress /
                WooCommerce API can later be connected.
            */

            const order = {

                id:
                    "SHOPPERS-" +
                    Date.now(),

                createdAt:
                    new Date().toISOString(),

                customer,

                items: cart,

                shipping:
                    document
                        .querySelector(
                            'input[name="shipping"]:checked'
                        )
                        .value,

                payment:
                    document
                        .querySelector(
                            'input[name="payment"]:checked'
                        )
                        .value,

                shippingCost,

                couponDiscount,

                total:
                    calculateFinalTotal()

            };


            /*
                Save demo order in browser memory.
            */

            localStorage.setItem(
                "SHOPPERSLastOrder",
                JSON.stringify(order)
            );


            /*
                Demo behavior:
                clear cart after successful order.
            */

            localStorage.setItem(
                cartStorage.key,
                JSON.stringify([])
            );


            alert(
                "Your order has been placed successfully."
            );


            /*
                Later you can redirect to:

                order-success.html
            */

            window.location.href =
                "index.html";

        }
    );


/* =====================================================
   HELPERS
===================================================== */

function calculateFinalTotal() {

    const subtotal =
        cart.reduce(
            (sum, item) =>
                sum +
                item.price *
                item.quantity,
            0
        );


    const discount =
        subtotal *
        (couponDiscount / 100);


    return (
        subtotal -
        discount +
        shippingCost
    );

}


function escapeHTML(value) {

    return String(value)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}


function toPersianNumber(value) {

    return String(value)
        .replace(
            /\d/g,
            digit =>
                "0123456789"[
                    digit
                ]
        );

}


/* =====================================================
   INITIALIZE
===================================================== */

renderCart();
