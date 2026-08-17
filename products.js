const products = [
    {
        id:1,
        name: "Echo Wireless Headphones",
        category: "tech",
        price: 2499,
        icon: "🎧"
    },

    {
        id:2,
        name: "Smart Desk Lamp",
        category: "home",
        price: 1299,
        icon: "💡"
    },

    {
        id:3,
        name: "Urban Travel Backpack",
        category: "lifestyle",
        price: 1899,
        icon: "🎒"
    },

    {
        id:4,
        name: "Mini Bluetooth Speaker",
        category: "tech",
        price: 1599,
        icon: "🔊"
    },

    {
        id:5,
        name: "Ceramic Coffee Mug",
        category: "home",
        price: 599,
        icon: "☕"
    },

    {
        id:6,
        name: "Everyday Water Bottle",
        category: "lifestyle",
        price: 799,
        icon: "🥤"
    }
];

const productGrid =
 document.getElementById("productGrid");
const searchInput = 
document.getElementById("searchInput");
const clearSearch =
 document.getElementById("clearSearch");
const noResults = 
document.getElementById("noResults");

let selectedCategory = "all";


function displayProducts() {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });


    productGrid.innerHTML = "";


    if (filteredProducts.length === 0) {
        noResults.style.display = "block";
        return;
    }

    noResults.style.display = "none";


    filteredProducts.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-icon">
                ${product.icon}
            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h2>${product.name}</h2>

                <p class="price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button class="add-btn" data-id="${product.id}">
                    Add to Cart
                </button>

            </div>
        `;
         
        const addButton = card.querySelector(".add-btn");
        addButton.addEventListener("click", () => {
            addToCart(product)
        });
        productGrid.appendChild(card);
    });
}


searchInput.addEventListener("input", displayProducts);


clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    displayProducts();
    searchInput.focus();
});


document.querySelectorAll(".category").forEach(button => {

    button.addEventListener("click", () => {

        document
            .querySelector(".category.active")
            ?.classList.remove("active");

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        displayProducts();
    });

});


displayProducts();