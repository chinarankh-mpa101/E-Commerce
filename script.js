
const mainDiv = document.getElementById("main1");
const searchInput = document.querySelector(".input-field");

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let basket = JSON.parse(localStorage.getItem("basket")) || [];
let db = [];

updateBasketCount();

function fetchDataFromApi() {
  fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data) => {
      db = data;
      db.forEach((product) => {
        const card = document.createElement("div");
        card.classList.add("main__div__image");

        card.innerHTML = `
          <img src="${product.image}" alt="">
          <p id="productName">${product.title.slice(0, 5)}...</p>
          <p id="productCategori">${product.category}</p>
          <p id="productPrice">${product.price} ₼</p>
          <button class="cart" data-id="${product.id}">add to basket</button>
          <button class="wish" data-id="${product.id}">add to wish</button>
        `;
        mainDiv.appendChild(card);
      });
    });
}

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();

  // title-a görə filter
  const filteredProducts = db.filter((product) =>
    product.title.toLowerCase().includes(query)
  );

  // filterlənmiş məhsulları render et
  renderProducts(filteredProducts);
});


function addToWishlist(product) {
  if (!product) return;

  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  if (wishlist.some((item) => item.id === product.id)) {
    Swal.fire({
      icon: "info",
      title: "Artıq wishlistdə var!",
      showConfirmButton: false,
      timer: 1200
    });
    return;
  }

  wishlist.push(product);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
    Swal.fire({
    icon: "success",
    title: "Məhsul wishlist-ə əlavə edildi!",
    showConfirmButton: false,
    timer: 1200
  });
}



function addToBasket(product) {
  if (!product) return;
  if (basket.some(item => item.id === product.id)) {
    Swal.fire({
      icon: "info",
      title: "Bu məhsul artıq səbətdə var!",
      showConfirmButton: false,
      timer: 1200
    });
    return;
  }

  basket.push(product);
  localStorage.setItem("basket", JSON.stringify(basket));

  updateBasketCount();

  Swal.fire({
    icon: "success",
    title: "Məhsul səbətə əlavə edildi!",
    showConfirmButton: false,
    timer: 1200
  });
}

function updateBasketCount() {
  const countSpan = document.getElementById("basketCount");
  if (countSpan) {
    countSpan.textContent = basket.length;
  }
}
mainDiv.addEventListener("click", (e) => {
  if (e.target.classList.contains("wish")) {
    const id = +e.target.dataset.id;
    const product = db.find((p) => p.id === id);
    addToWishlist(product);
  }

  if (e.target.classList.contains("cart")) {
    const id = +e.target.dataset.id;
    const product = db.find((p) => p.id === id);
    addToBasket(product);
  }
});

fetchDataFromApi();
