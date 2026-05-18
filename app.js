const productsDiv = document.getElementById("products");
const categoryBox = document.getElementById("categoryBox");
const searchInput = document.getElementById("searchInput");

const productApi = "https://6a0ab2c021e4456256965a9b.mockapi.io/Product/mallar";
const categoryApi = "https://6a0ab2c021e4456256965a9b.mockapi.io/Product/catagory";

let allProducts = [];
let selectedCategory = "hamisi";

fetch(productApi)
  .then(res => res.json())
  .then(data => {
    allProducts = data;
    showProducts(allProducts);
  });

fetch(categoryApi)
  .then(res => res.json())
  .then(data => {
    showCategories(data);
  });

function showProducts(products) {
  productsDiv.innerHTML = products.map(product => {
    return `
      <div class="card">
        <img src="${product.photo}" alt="${product.tittle}">
        <h3>${product.tittle}</h3>
        <p>Qiymət: ${product.price} AZN</p>
        <p>Kateqoriya: ${product.catagory}</p>
        <p class="discount">Endirim: ${product.endirim}%</p>
      </div>
    `;
  }).join("");
}

function showCategories(categories) {
  categoryBox.innerHTML = `
    <button class="active" onclick="filterProducts('hamisi', this)">Hamısı</button>
    ${categories.map(category => {
      return `
        <button onclick="filterProducts('${category.name}', this)">
          ${category.name}
        </button>
      `;
    }).join("")}
  `;
}

function filterProducts(categoryName, button) {
  selectedCategory = categoryName;

  const buttons = document.querySelectorAll(".category-box button");

  buttons.forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  searchAndFilter();
}

searchInput.addEventListener("input", function () {
  searchAndFilter();
});

function searchAndFilter() {
  const searchText = searchInput.value.toLowerCase();

  let filteredProducts = allProducts;

  if (selectedCategory !== "hamisi") {
    filteredProducts = filteredProducts.filter(product => {
      return product.catagory === selectedCategory;
    });
  }

  filteredProducts = filteredProducts.filter(product => {
    return product.tittle.toLowerCase().includes(searchText);
  });

  showProducts(filteredProducts);
}
