const themeButton=
document.getElementById("theme-toggle");
const cartCount=
document.getElementById("cart-count");
/*------Cart Storage----*/
function getCart(){
    return JSON.parse(
        localStorage.getItem("lumaCart")
    ) ||[];
}

function saveCart(cart){
    localStorage.setItem(
        "lumaCart" , JSON.stringify(cart)
    );
}
/*------update cart counter------*/
 function updateCartCount(){
    const cart=getCart();
    const totalItems= cart.reduce(
        (total,item) => total+item.quantity, 0
    );

    if(cartCount){
        cartCount.textContent= totalItems;
    }
 }

 /*------Add Product------*/
 function addToCart(product){
    const cart =getCart();

    const existingProduct=cart.find (
        item =>item.id===product.id
    );

    if(existingProduct){
        existingProduct.quantity += 1;
    }
    else{
        cart.push({...product, quantity:1});
    }
    saveCart(cart);
    updateCartCount();
}


    /*-------product button handling ------*/
    document.addEventListener("click",event =>{
        const button =
        event.target.closeset(".add-btn");

        if(!button) return;
        const productId=
        Number(button.dataset.id);

        const selectedProduct=
        products.find(
            product => product.id=== productId
        );

        if(!selectedProduct){
            console.error("Product not found:",productId);
             return;
        } 
        addToCart(selectedProduct);

        const originalText=button.textContent;
        button.textContent="Added ✔";
        button.classList.add("added");

        setTimeout(()=> {
            button.textContent =originalText;
            button.classList.remove("added");
        },1000);
    });


 /*------dark mode-------*/
 function loadTheme(){
    const savedTheme=
    localStorage.getItem("lumaTheme");

    if(savedTheme === "dark"){
        document.body.classList.add("dark-mode")
    }
 }

function toggleTheme(){
    document.body.classList.toggle(
        "dark-mode"
    );

    const isDark=
    document.body.classList.contains(
        "dark-mode"
    );
}
if(themeButton){
    themeButton.addEventListener("click", toggleTheme);
}

loadTheme();
updateCartCount();
 
 

console.log("APP.JS LOADED")
