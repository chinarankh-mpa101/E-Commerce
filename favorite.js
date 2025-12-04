const mainFavContainer = document.querySelector(".mainFav__Container");
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
wishlist = wishlist.filter(product => product != null);


function renderWishListUI() {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    mainFavContainer.innerHTML = "";

    wishlist.forEach(product => {
        if (!product) return;

        const card = document.createElement("div");
        card.classList.add("main__fav__div__image");

        card.innerHTML = `
            <div class="div__image">
                <img src="${product.image}" alt="">
            </div>

            <div class="div__text">
                <p>${product.title}</p>
                <p>${product.category}</p>
                <p>${product.price} ₼</p>
                <button class="removeBtn" data-id="${product.id}">Mehsulu sil</button>
            </div>
        `;

        mainFavContainer.appendChild(card);
    });
}


mainFavContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("removeBtn")) {
        const id = +e.target.dataset.id;
        removeFromWishlist(id);
    }
});


document.addEventListener("DOMContentLoaded", renderWishListUI);
function removeFromWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    wishlist = wishlist.filter(item => item && item.id !== productId);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    renderWishListUI();
}