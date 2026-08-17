const cartContainer =
    document.getElementById("cart-items");

const subtotalElement =
    document.getElementById("cart-subtotal");

const totalElement =
    document.getElementById("cart-total");

const itemCountElement =
    document.getElementById("summary-items");

const clearButton =
    document.getElementById("clear-cart");

const checkoutButton =
    document.getElementById("checkout-btn");


/* ---------- Format Currency ---------- */

function formatPrice(value) {

    return "₹" + value.toLocaleString("en-IN");

}


/* ---------- Render Cart ---------- */

function renderCart() {

    const cart = getCart();

    cartContainer.innerHTML = "";


    if (cart.length === 0) {

        cartContainer.innerHTML = `

            <div class="empty-cart">

                <div class="empty-cart-icon">
                    🛍️
                </div>

                <h2>Your cart is empty</h2>

                <p>
                    Looks like you haven't added
                    anything yet.
                </p>

                <a
                    href="products.html"
                    class="primary-btn">
                    Explore Products
                </a>

            </div>

        `;

        updateSummary([]);

        return;
    }


    cart.forEach(product => {

        const item =
            document.createElement("article");

        item.className = "cart-item";


        item.innerHTML = `

            <div class="cart-product-icon">
                ${product.icon}
            </div>

            <div class="cart-product-info">

                <small>
                    ${product.category}
                </small>

                <h2>
                    ${product.name}
                </h2>

                <p>
                    ${formatPrice(product.price)}
                    each
                </p>

            </div>


            <div class="quantity-control">

                <button
                    class="quantity-btn"
                    data-action="decrease"
                    data-id="${product.id}"
                    aria-label="Decrease quantity">
                    −
                </button>

                <span>
                    ${product.quantity}
                </span>

                <button
                    class="quantity-btn"
                    data-action="increase"
                    data-id="${product.id}"
                    aria-label="Increase quantity">
                    +
                </button>

            </div>


            <strong class="item-total">

                ${formatPrice(
                    product.price *
                    product.quantity
                )}

            </strong>


            <button
                class="remove-btn"
                data-action="remove"
                data-id="${product.id}"
                aria-label="Remove product">
                ×
            </button>

        `;


        cartContainer.appendChild(item);

    });


    updateSummary(cart);

}


/* ---------- Summary ---------- */

function updateSummary(cart) {

    const itemCount = cart.reduce(
        (total, item) =>
            total + item.quantity,
        0
    );


    const subtotal = cart.reduce(
        (total, item) =>
            total +
            (item.price * item.quantity),
        0
    );


    itemCountElement.textContent =
        itemCount;

    subtotalElement.textContent =
        formatPrice(subtotal);

    totalElement.textContent =
        formatPrice(subtotal);

}


/* ---------- Change Quantity ---------- */

function changeQuantity(id, change) {

    const cart = getCart();

    const product =
        cart.find(item => item.id === id);


    if (!product) return;


    product.quantity += change;


    if (product.quantity <= 0) {

        const index =
            cart.findIndex(
                item => item.id === id
            );

        cart.splice(index, 1);

    }


    saveCart(cart);

    updateCartCount();

    renderCart();

}


/* ---------- Remove Product ---------- */

function removeProduct(id) {

    const cart = getCart();

    const updatedCart =
        cart.filter(
            item => item.id !== id
        );


    saveCart(updatedCart);

    updateCartCount();

    renderCart();

}


/* ---------- Button Events ---------- */

cartContainer.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest("button");

        if (!button) return;


        const id =
            Number(button.dataset.id);

        const action =
            button.dataset.action;


        if (action === "increase") {
            changeQuantity(id, 1);
        }


        if (action === "decrease") {
            changeQuantity(id, -1);
        }


        if (action === "remove") {
            removeProduct(id);
        }

    }
);


/* ---------- Clear Cart ---------- */

clearButton.addEventListener(
    "click",
    () => {

        if (getCart().length === 0) return;


        const confirmed =
            confirm(
                "Remove all products from your cart?"
            );


        if (!confirmed) return;


        saveCart([]);

        updateCartCount();

        renderCart();

    }
);


/* ---------- Checkout ---------- */

checkoutButton.addEventListener(
    "click",
    () => {

        const cart = getCart();


        if (cart.length === 0) {

            alert(
                "Your cart is empty. Add a product first."
            );

            return;
        }


        alert(
            "Checkout demo: Your order is ready!"
        );

    }
);


/* ---------- Initial Render ---------- */

renderCart();
