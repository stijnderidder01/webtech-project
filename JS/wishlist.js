const wishlist = {};

function addToWishlist(productName, productPrice) {
    if (!wishlist[productName]) {
        wishlist[productName] = {
            price: productPrice,
            quantity: 1
        };
    } else {
        wishlist[productName].quantity++;
    }
    updateWishlistDisplay();
}

function removeFromWishlist(productName) {
    if (!wishlist[productName]) return;

    wishlist[productName].quantity--;

    if (wishlist[productName].quantity <= 0) {
        delete wishlist[productName];
    }

    updateWishlistDisplay();
}

function updateWishlistDisplay() {
    const wishlistList = document.getElementById("wishlist");
    if (!wishlistList) return;

    wishlistList.innerHTML = "";

    for (const product in wishlist) {
        const item = wishlist[product];

        const listItem = document.createElement("li");
        listItem.textContent =
            `${product} - ${item.price} dollars (x${item.quantity})`;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.style.marginLeft = "10px";
        removeBtn.addEventListener("click", () => {
            removeFromWishlist(product);
        });

        listItem.appendChild(removeBtn);
        wishlistList.appendChild(listItem);
    }
}

window.addToWishlist = addToWishlist;
