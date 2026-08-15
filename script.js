/* =====================================================
   GLOWBEAUTY - MAIN JAVASCRIPT
   ===================================================== */


/* ================= PAGE LOAD ================= */

document.addEventListener("DOMContentLoaded", function () {

    initializePasswordToggle();

    initializeProductSearchAndFilters();

    initializeRegisterValidation();

    initializeProductsFromURL();

    loadProductDetails();

    loadProfile();

    updateCartCount();

    loadCart();

});



/* =====================================================
   PRODUCT DATABASE
   ===================================================== */

const products = {

    lipstick01: {

        id: "lipstick01",

        name: "Velvet Matte Lipstick",

        category: "Makeup",

        price: 499,

        icon: "fa-paintbrush",

        rating: "★★★★★",

        description:
            "Rich color with a smooth matte finish that lasts all day.",

        fullDescription:
            "Velvet Matte Lipstick gives your lips rich, beautiful color with a comfortable matte finish. It is designed for everyday use and special occasions.",

        ingredients:
            "Shea Butter, Vitamin E, Jojoba Oil, Natural Wax and Cosmetic Pigments."

    },


    serum01: {

        id: "serum01",

        name: "Glow Face Serum",

        category: "Skincare",

        price: 499,

        icon: "fa-pump-soap",

        rating: "★★★★★",

        description:
            "Lightweight serum for radiant and glowing skin.",

        fullDescription:
            "Glow Face Serum is a lightweight skincare formula designed to make your skin feel fresh, smooth and naturally radiant.",

        ingredients:
            "Vitamin C, Hyaluronic Acid, Aloe Vera, Vitamin E and Botanical Extracts."

    },


    hairoil01: {

        id: "hairoil01",

        name: "Nourish Hair Oil",

        category: "Haircare",

        price: 399,

        icon: "fa-bottle-droplet",

        rating: "★★★★☆",

        description:
            "Nourishing oil for soft and healthy hair.",

        fullDescription:
            "Nourish Hair Oil helps keep your hair soft, smooth and healthy. It is suitable for regular hair-care routines.",

        ingredients:
            "Coconut Oil, Almond Oil, Amla Extract, Vitamin E and Herbal Extracts."

    },


    perfume01: {

        id: "perfume01",

        name: "Floral Mist",

        category: "Fragrance",

        price: 599,

        icon: "fa-spray-can-sparkles",

        rating: "★★★★★",

        description:
            "A fresh floral fragrance for everyday wear.",

        fullDescription:
            "Floral Mist is a fresh and elegant fragrance created for everyday use. Its soft floral character makes it suitable for every occasion.",

        ingredients:
            "Fragrance Oils, Floral Extracts, Alcohol and Purified Water."

    }

};



/* =====================================================
   PASSWORD SHOW / HIDE
   ===================================================== */

function initializePasswordToggle() {

    const buttons =
        document.querySelectorAll(".password-toggle");

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const input =
                this.parentElement.querySelector("input");

            if (!input) {
                return;
            }

            if (input.type === "password") {

                input.type = "text";

                this.innerHTML =
                    '<i class="fa-solid fa-eye-slash"></i>';

            } else {

                input.type = "password";

                this.innerHTML =
                    '<i class="fa-solid fa-eye"></i>';

            }

        });

    });

}



/* =====================================================
   SEARCH
   ===================================================== */

function initializeProductSearch() {

    const searchInput =
        document.getElementById("productSearch");

    if (!searchInput) {
        return;
    }

    searchInput.addEventListener("input", function () {

        applyProductFilter();

    });

}



/* =====================================================
   CATEGORY FILTER
   ===================================================== */

function initializeProductFilters() {

    const buttons =
        document.querySelectorAll(".filter-btn");

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            buttons.forEach(function (btn) {

                btn.classList.remove("active");

            });

            this.classList.add("active");

            applyProductFilter();

        });

    });

}



/* =====================================================
   3 & 4. PRODUCT SEARCH + CATEGORY FILTER
   ===================================================== */

function initializeProductSearchAndFilters() {

    const searchInput =
        document.getElementById("productSearch");

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const products =
        document.querySelectorAll(".product-card");

    if (!products.length) {
        return;
    }

    let selectedCategory = "all";


    /* ================= FILTER PRODUCTS ================= */

    function filterProducts() {

        const searchValue =
            searchInput
                ? searchInput.value.toLowerCase().trim()
                : "";


        products.forEach(function (product) {

            const category =
                (product.getAttribute("data-category") || "")
                    .toLowerCase();


            const name =
                (product.getAttribute("data-name") || "")
                    .toLowerCase();


            const text =
                product.textContent.toLowerCase();


            /* Category check */

            const categoryMatch =
                selectedCategory === "all" ||
                category === selectedCategory;


            /* Search check */

            const searchMatch =
                searchValue === "" ||
                name.includes(searchValue) ||
                category.includes(searchValue) ||
                text.includes(searchValue);


            /* Final result */

            if (categoryMatch && searchMatch) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    }



    /* ================= SEARCH ================= */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            function () {

                filterProducts();

            }
        );

    }


    /* ================= CATEGORY BUTTONS ================= */

    filterButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {


                /* Remove active */

                filterButtons.forEach(function (btn) {

                    btn.classList.remove("active");

                });


                /* Add active */

                this.classList.add("active");


                selectedCategory =
                    (
                        this.getAttribute("data-category") ||
                        "all"
                    ).toLowerCase();


                filterProducts();

            }
        );

    });


    /* Show all products initially */

    filterProducts();

}

/* =====================================================
   CATEGORY FROM HOMEPAGE
   ===================================================== */

function initializeProductsFromURL() {

    if (!window.location.pathname.includes("products.html")) {
        return;
    }


    const params =
        new URLSearchParams(window.location.search);

    const category =
        params.get("category");

    if (!category) {
        return;
    }


    const button =
        document.querySelector(
            '.filter-btn[data-category="' +
            category +
            '"]'
        );


    if (button) {

        document.querySelectorAll(".filter-btn")
            .forEach(function (btn) {

                btn.classList.remove("active");

            });


        button.classList.add("active");

        applyProductFilter();

    }

}



/* =====================================================
   ADD TO CART
   ===================================================== */

function addToCart(product) {

    if (!product) {
        return;
    }


    const productId =
        product.getAttribute("data-id");

    const productName =
        product.getAttribute("data-name");

    const productPrice =
        Number(product.getAttribute("data-price"));

    const productImage =
        product.getAttribute("data-image") || "";


    if (
        !productId ||
        !productName ||
        isNaN(productPrice)
    ) {

        alert(
            "Product information is missing."
        );

        return;

    }


    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    const existingProduct =
        cart.find(function (item) {

            return item.id === productId;

        });


    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({

            id: productId,

            name: productName,

            price: productPrice,

            image: productImage,

            quantity: 1

        });

    }


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    updateCartCount();


    alert(
        productName +
        " has been added to your cart!"
    );

}



/* =====================================================
   CART COUNT
   ===================================================== */

function updateCartCount() {

    const cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    const quantity =
        cart.reduce(function (total, item) {

            return total +
                Number(item.quantity || 0);

        }, 0);


    const cartLinks =
        document.querySelectorAll(
            'a[href="cart.html"]'
        );


    cartLinks.forEach(function (link) {

        let badge =
            link.querySelector(".cart-count");


        if (!badge) {

            badge =
                document.createElement("span");

            badge.className =
                "cart-count";

            link.style.position =
                "relative";

            link.appendChild(badge);

        }


        badge.textContent =
            quantity;

    });

}



/* =====================================================
   LOAD CART
   ===================================================== */

function loadCart() {

    const container =
        document.querySelector(".cart-items");

    if (!container) {
        return;
    }


    const cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    if (cart.length === 0) {

        container.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-cart-shopping"></i>

                <h2>
                    Your cart is empty
                </h2>

                <p>
                    Add some beauty products to your cart.
                </p>

                <a href="products.html"
                   class="btn">

                    Continue Shopping

                </a>

            </div>

        `;


        updateCartSummary();

        return;

    }


    container.innerHTML = "";


    cart.forEach(function (item) {

        const cartItem =
            document.createElement("div");

        cartItem.className =
            "cart-item";


        const productData =
            products[item.id];


        const icon =
            productData
                ? productData.icon
                : "fa-sparkles";


        cartItem.innerHTML = `

            <div class="cart-product-image">

                <i class="fa-solid ${icon}"></i>

            </div>


            <div class="cart-product-info">

                <p class="product-category">

                    ${
                        productData
                            ? productData.category
                            : "Beauty"
                    }

                </p>


                <h3>
                    ${item.name}
                </h3>


                <p>
                    Premium beauty product
                </p>


                <button
                    class="remove-btn"
                    onclick="removeFromCart('${item.id}')">

                    <i class="fa-solid fa-trash"></i>

                    Remove

                </button>

            </div>


            <div class="cart-quantity">

                <button
                    onclick="changeQuantity('${item.id}', -1)">

                    −

                </button>


                <span>
                    ${item.quantity}
                </span>


                <button
                    onclick="changeQuantity('${item.id}', 1)">

                    +

                </button>

            </div>


            <div class="cart-price">

                ₹${item.price * item.quantity}

            </div>

        `;


        container.appendChild(cartItem);

    });


    updateCartSummary();

}



/* =====================================================
   CHANGE QUANTITY
   ===================================================== */

function changeQuantity(productId, change) {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    const product =
        cart.find(function (item) {

            return item.id === productId;

        });


    if (!product) {
        return;
    }


    product.quantity += change;


    if (product.quantity <= 0) {

        cart =
            cart.filter(function (item) {

                return item.id !== productId;

            });

    }


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    loadCart();

    updateCartCount();

}



/* =====================================================
   REMOVE
   ===================================================== */

function removeFromCart(productId) {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    cart =
        cart.filter(function (item) {

            return item.id !== productId;

        });


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    loadCart();

    updateCartCount();

}



/* =====================================================
   CART SUMMARY
   ===================================================== */

function updateCartSummary() {

    const cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    const subtotal =
        cart.reduce(function (total, item) {

            return total +
                Number(item.price) *
                Number(item.quantity);

        }, 0);


    const delivery =
        subtotal > 0 ? 50 : 0;


    const discount =
        subtotal >= 1000 ? 100 : 0;


    const total =
        subtotal +
        delivery -
        discount;


    const rows =
        document.querySelectorAll(
            ".summary-row"
        );


    if (rows.length >= 3) {

        rows[0]
            .querySelector("strong")
            .textContent =
            "₹" + subtotal;


        rows[1]
            .querySelector("strong")
            .textContent =
            "₹" + delivery;


        rows[2]
            .querySelector("strong")
            .textContent =
            "− ₹" + discount;

    }


    const totalElement =
        document.querySelector(
            ".summary-total strong"
        );


    if (totalElement) {

        totalElement.textContent =
            "₹" + total;

    }

}



/* =====================================================
   DETAIL PAGE
   ===================================================== */

function loadProductDetails() {

    const nameElement =
        document.getElementById("detailName");

    if (!nameElement) {
        return;
    }


    const params =
        new URLSearchParams(
            window.location.search
        );


    const id =
        params.get("id") || "lipstick01";


    const product =
        products[id] || products.lipstick01;


    window.currentDetailProduct =
        product;


    document.getElementById(
        "detailName"
    ).textContent =
        product.name;


    document.getElementById(
        "detailCategory"
    ).textContent =
        product.category;


    document.getElementById(
        "detailPrice"
    ).textContent =
        "₹" + product.price;


    document.getElementById(
        "detailRating"
    ).textContent =
        product.rating;


    document.getElementById(
        "detailDescription"
    ).textContent =
        product.description;


    document.getElementById(
        "fullDescription"
    ).textContent =
        product.fullDescription;


    document.getElementById(
        "ingredientsText"
    ).textContent =
        product.ingredients;


    const icon =
        document.getElementById(
            "detailIcon"
        );


    icon.className =
        "fa-solid " +
        product.icon;


    document.getElementById(
        "detailQuantity"
    ).textContent =
        "1";

}



/* =====================================================
   DETAIL QUANTITY
   ===================================================== */

function detailQuantity(change) {

    const quantityElement =
        document.getElementById(
            "detailQuantity"
        );


    let quantity =
        Number(
            quantityElement.textContent
        );


    quantity += change;


    if (quantity < 1) {
        quantity = 1;
    }


    quantityElement.textContent =
        quantity;

}



/* =====================================================
   ADD DETAIL PRODUCT
   ===================================================== */

function addDetailProductToCart() {

    const product =
        window.currentDetailProduct;


    if (!product) {
        return;
    }


    const quantity =
        Number(
            document.getElementById(
                "detailQuantity"
            ).textContent
        );


    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    const existing =
        cart.find(function (item) {

            return item.id === product.id;

        });


    if (existing) {

        existing.quantity += quantity;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            image: "",

            quantity: quantity

        });

    }


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    updateCartCount();


    alert(
        product.name +
        " has been added to your cart!"
    );

}



/* =====================================================
   BUY NOW
   ===================================================== */

function buyDetailProduct() {

    addDetailProductToCart();

    setTimeout(function () {

        window.location.href =
            "cart.html";

    }, 300);

}



/* =====================================================
   PRODUCT TABS
   ===================================================== */

function showTab(tabId, button) {

    document.querySelectorAll(
        ".tab-panel"
    ).forEach(function (panel) {

        panel.classList.remove("active");

    });


    document.querySelectorAll(
        ".tab-btn"
    ).forEach(function (btn) {

        btn.classList.remove("active");

    });


    const selected =
        document.getElementById(tabId);


    if (selected) {

        selected.classList.add("active");

    }


    button.classList.add("active");

}



/* =====================================================
   REGISTER
   ===================================================== */

function initializeRegisterValidation() {

    const form =
        document.querySelector(
            'form[data-form="register"]'
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        function (event) {

            const password =
                document.getElementById(
                    "registerPassword"
                );


            const confirmPassword =
                document.getElementById(
                    "confirmPassword"
                );


            if (
                password.value !==
                confirmPassword.value
            ) {

                event.preventDefault();

                alert(
                    "Passwords do not match."
                );

                return;

            }

        }
    );

}



/* =====================================================
   REGISTER USER
   ===================================================== */

function registerUser(event) {

    event.preventDefault();


    const name =
        document.getElementById(
            "registerName"
        ).value.trim();


    const email =
        document.getElementById(
            "registerEmail"
        ).value.trim();


    const password =
        document.getElementById(
            "registerPassword"
        ).value;


    const confirmPassword =
        document.getElementById(
            "confirmPassword"
        ).value;


    if (
        !name ||
        !email ||
        !password ||
        !confirmPassword
    ) {

        alert(
            "Please fill all fields."
        );

        return;

    }


    if (password !== confirmPassword) {

        alert(
            "Passwords do not match."
        );

        return;

    }


    localStorage.setItem(
        "registeredName",
        name
    );


    localStorage.setItem(
        "registeredEmail",
        email
    );


    localStorage.setItem(
        "registeredPassword",
        password
    );


    alert(
        "Account created successfully! Please login."
    );


    window.location.href =
        "login.html";

}



/* =====================================================
   LOGIN
   ===================================================== */

function loginUser(event) {

    event.preventDefault();


    const email =
        document.getElementById(
            "loginEmail"
        ).value.trim();


    const password =
        document.getElementById(
            "loginPassword"
        ).value;


    const registeredEmail =
        localStorage.getItem(
            "registeredEmail"
        );


    const registeredPassword =
        localStorage.getItem(
            "registeredPassword"
        );


    if (
        registeredEmail &&
        registeredPassword
    ) {

        if (
            email !== registeredEmail ||
            password !== registeredPassword
        ) {

            alert(
                "Invalid email or password."
            );

            return;

        }

    }


    localStorage.setItem(
        "loggedIn",
        "true"
    );


    localStorage.setItem(
        "userEmail",
        email
    );


    alert(
        "Login successful!"
    );


    window.location.href =
        "index.html";

}



/* =====================================================
   LOGOUT
   ===================================================== */

function logoutUser() {

    localStorage.removeItem(
        "loggedIn"
    );


    localStorage.removeItem(
        "userEmail"
    );


    alert(
        "You have been logged out."
    );


    window.location.href =
        "login.html";

}



/* =====================================================
   PROFILE
   ===================================================== */

function loadProfile() {

    const emailElement =
        document.getElementById(
            "profileEmail"
        );


    if (!emailElement) {
        return;
    }


    const email =
        localStorage.getItem(
            "userEmail"
        );


    emailElement.textContent =
        email || "GlowBeauty Customer";

}



/* =====================================================
   COUPON
   ===================================================== */

function applyCoupon() {

    const input =
        document.getElementById(
            "coupon"
        );


    if (!input) {
        return;
    }


    const code =
        input.value
            .trim()
            .toUpperCase();


    if (!code) {

        alert(
            "Please enter a coupon code."
        );

        return;

    }


    if (code === "GLOW10") {

        alert(
            "Coupon applied successfully!"
        );

    } else {

        alert(
            "Invalid coupon code."
        );

    }

}



/* =====================================================
   CHECKOUT
   ===================================================== */

function checkout() {

    const cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    if (cart.length === 0) {

        alert(
            "Your cart is empty. Please add products first."
        );

        return;

    }


    alert(
        "Order placed successfully! Thank you for shopping with GlowBeauty."
    );


    localStorage.removeItem(
        "cart"
    );


    updateCartCount();

    loadCart();

}