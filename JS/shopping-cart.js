const cart = {};

const productPrices = {
    "painting1": 100,
    "painting2": 200,
    "painting3": 300,
    "painting4": 400,
    "painting5": 500,
    "painting6": 600
};

console.log("shopping cart");

function getProductPrice(productName) {
    return productPrices[productName] || 0;
}

function addToCart(productName, productPrice) {
    if (cart[productName]) {
        cart[productName].quantity += 1;
        cart[productName].totalPrice += productPrice;
    } else {
        cart[productName] = {
            quantity: 1,
            totalPrice: productPrice
        };
    }
    updateCartDisplay();
}

function removeOneFromCart(productName) {
    if (cart[productName]) {
        cart[productName].quantity -= 1;
        cart[productName].totalPrice -= getProductPrice(productName);

        if (cart[productName].quantity <= 0) {
            delete cart[productName];
        }

        updateCartDisplay();
    }
}

function updateCartDisplay() {
    const cartList = document.getElementById('cart');
    if (!cartList) return;
    cartList.innerHTML = '';

    for (let product in cart) {
        const listItem = document.createElement('li');
        listItem.innerText = `${product} - Quantity: ${cart[product].quantity} - Total Price: ${cart[product].totalPrice} dollar`;

        const removeBtn = document.createElement('button');
        removeBtn.innerText = 'Remove 1';
        removeBtn.style.marginLeft = '10px';
        removeBtn.addEventListener('click', () => {
            removeOneFromCart(product);
        });

        listItem.appendChild(removeBtn);
        cartList.appendChild(listItem);
    }
}

window.addToCart = addToCart;
