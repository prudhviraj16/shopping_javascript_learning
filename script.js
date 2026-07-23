const productsDiv = document.getElementById("products");
const cartCount = document.getElementById("cart-count");

fetch("https://dummyjson.com/products")
  .then((response) => response.json())
  .then((data) => {
    data.products.forEach((product) => {
      let html = `
                <div class="card">
                    <img src="${product.thumbnail}" alt="${product.title}">
                    <div class="card-body">
                        <h3>${product.title}</h3>
                        <p>${product.category}</p>
                        <div class="price">$${product.price}</div>
                        <div class="rating">⭐ ${product.rating}</div>
                        <button onclick=addToCart()>Add to Cart</button>
                    </div>
                </div>
            `;
      productsDiv.insertAdjacentHTML("beforeend", html);
    });
  })
  .catch((error) => {
    console.log(error);
  });
  

function addToCart() {
  let count = Number(cartCount.textContent)
  console.log(count++)
  cartCount.textContent = count++
}