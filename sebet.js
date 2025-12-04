const basketContainer = document.querySelector(".mainFav__Container");

function renderBasketUI() {
    let basket = JSON.parse(localStorage.getItem("basket")) || [];
    basketContainer.innerHTML = "";

    basket.forEach(product => {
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

                <button class="removeBasketBtn" data-id="${product.id}">
                    Məhsulu səbətdən sil
                </button>
            </div>
        `;
        basketContainer.appendChild(card);
    });
}

basketContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("removeBasketBtn")) {
        const id = +e.target.dataset.id;
        removeFromBasket(id);
    }
});

document.addEventListener("DOMContentLoaded", renderBasketUI);

function removeFromBasket(productId) {
    let basket = JSON.parse(localStorage.getItem("basket")) || [];
    basket = basket.filter(item => item.id !== productId);

    localStorage.setItem("basket", JSON.stringify(basket));

    renderBasketUI();
}