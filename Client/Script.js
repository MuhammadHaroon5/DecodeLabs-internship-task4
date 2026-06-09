// ! Main elements
const createProductEl = document.getElementById("create-product");
const allProductsEl = document.getElementById("all-products");
const productsHeaderEl = document.getElementById("products-header");
const productsEl = document.getElementById("products-wrapper");
const searchInputEl = document.getElementById("search-product");
// ! Input elements
const nameEl = document.getElementById("name");
const priceEl = document.getElementById("price");
const categoryEl = document.getElementById("category");
const descriptionEl = document.getElementById("desc");
// ! Products states
let products = [];
let error = null;
let loading = false;
// ! Mode for Edit/Create product
let currentMode = "new";
let currentProductId = null;

const showLoading = () => {
  document.getElementById("loading").style.display = "flex";
};

const hideLoading = () => {
  document.getElementById("loading").style.display = "none";
};

const renderProducts = async () => {
  try {
    showLoading();
    let response = await fetch("http://localhost:4000/products");
    if (!response.ok) {
      throw new Error(response.statusText);
    }
    let jsonData = await response.json();
    if (jsonData.success) {
      products = jsonData.data;
    } else {
      throw new Error(jsonData.message);
    }
  } catch (error) {
    error = error.message;
  } finally {
    if (error) {
      productsHeaderEl.style.display = "none";
      productsEl.innerHTML = `
      <h2 class="title">Error Occurred</h2>
      <p class="subtitle">${error}</p>
      `;
    }
    if (products.length === 0) {
      productsHeaderEl.style.display = "none";
      productsEl.innerHTML = `
      <div>
        <h2 class="title">No Product Found</h2>
        <p class="subtitle">Try to add new product to showcase you products.</p>
      </div>
      <button onClick={showAddProduct()}>Add Product</button>
      `;
    } else {
      productsHeaderEl.style.display = "block";
      productsEl.innerHTML = `
      ${products.map(
        (product) => `
        <div class="product-card">
          <div class="product-content">
            <span class="category">${product.category}</span>

            <h3>${product.name}</h3>

            <p>
              ${product.description}
            </p>

            <div class="product-footer">
              <span class="price">$${product.price}</span>

              <div class="actions">
                <button class="edit-btn" onclick="handleUpdate('${product._id}')">Edit</button>
                <button class="delete-btn" onclick="deleteProduct('${product._id}')">Delete</button>
              </div>
            </div>
          </div>
        </div>`,
      )}
    `;
    }
    showAllProducts();
    hideLoading();
  }
};

const createProduct = async (e) => {
  e.preventDefault();
  try {
    showLoading();
    if (
      !nameEl.value ||
      !priceEl.value ||
      !categoryEl.value ||
      !descriptionEl.value
    ) {
      throw new Error("Missing Details");
    }
    let response = await fetch("http://localhost:4000/product", {
      method: "POST",
      headers: {
        "content-type": "Application/json",
      },
      body: JSON.stringify({
        name: nameEl.value,
        price: priceEl.value,
        description: descriptionEl.value,
        category: categoryEl.value,
      }),
    });
    if (!response.ok) {
      throw new Error(response.statusText);
    }
    let jsonData = await response.json();
    if (jsonData.success) {
      nameEl.value = "";
      priceEl.value = "";
      descriptionEl.value = "";
      categoryEl.value = "";
      await renderProducts();
      alert(jsonData.message);
      showAllProducts();
    } else {
      throw new Error(jsonData.message);
    }
  } catch (error) {
    alert(error.message);
  } finally {
    hideLoading();
  }
};

const handleUpdate = (id) => {
  let filteredProduct = products.find((prod) => prod._id == id);
  if (filteredProduct) {
    const { name, price, description, category } = filteredProduct;
    nameEl.value = name;
    priceEl.value = price;
    descriptionEl.value = description;
    categoryEl.value = category;

    showAddProduct("edit", id);
  }
};

const updateProduct = async (e, id) => {
  e.preventDefault();
  try {
    showLoading();
    if (
      !nameEl.value ||
      !priceEl.value ||
      !categoryEl.value ||
      !descriptionEl.value
    ) {
      throw new Error("Missing Details");
    }
    let response = await fetch(`http://localhost:4000/product/${id}`, {
      method: "PUT",
      headers: {
        "content-type": "Application/json",
      },
      body: JSON.stringify({
        name: nameEl.value,
        price: priceEl.value,
        description: descriptionEl.value,
        category: categoryEl.value,
      }),
    });
    if (!response.ok) {
      throw new Error(response.statusText);
    }
    let jsonData = await response.json();
    if (jsonData.success) {
      nameEl.value = "";
      priceEl.value = "";
      descriptionEl.value = "";
      categoryEl.value = "";
      await renderProducts();
      alert(jsonData.message);
      showAllProducts();
    } else {
      throw new Error(jsonData.message);
    }
  } catch (error) {
    alert(error.message);
  }
};

const deleteProduct = async (id) => {
  try {
    if (confirm("Are you sure you want to delete this file?")) {
      showLoading();
      let response = await fetch(`http://localhost:4000/product/${id}`, {
        method: "DELETE",
        headers: {
          "Content-type": "Application/json",
        },
      });
      if (!response.ok) {
        throw new Error(response.statusText);
      }
      let jsonData = await response.json();
      if (jsonData.success) {
        await renderProducts();
      } else {
        throw new Error(jsonData.message);
      }
    }
  } catch (error) {
    alert(error.message);
  }
};

const showAddProduct = (mode = "new", id = null) => {
  const title = document.getElementById("form-title");
  const subtitle = document.getElementById("form-subtitle");
  const button = document.getElementById("form-button");

  currentMode = mode;
  currentProductId = id;

  if (mode === "edit") {
    title.textContent = "Edit Product";
    subtitle.textContent = "Edit your product in your store";
    button.textContent = "Save Product";
  } else {
    title.textContent = "Create Product";
    subtitle.textContent = "Add a new product to your store";
    button.textContent = "Create Product";
  }

  allProductsEl.style.display = "none";
  createProductEl.style.display = "block";
};

const showAllProducts = () => {
  createProductEl.style.display = "none";
  allProductsEl.style.display = "block";
};

const handleSearch = (e) => {
  let value = e.target.value;
  let filteredProducts = products;
  if (value) {
    filteredProducts = products.filter((prod) => {
      let regex = new RegExp(value, "i");
      return regex.test(prod.name) || regex.test(prod.description);
    });
  } else {
    filteredProducts = products;
  }
  if (filteredProducts.length === 0) {
    productsEl.innerHTML = `
    <h3 class="title">No Product Found</h3>
    `;
  } else {
    productsEl.innerHTML = `
    ${filteredProducts.map(
      (product) => `
      <div class="product-card">
        <div class="product-content">
          <span class="category">${product.category}</span>

          <h3>${product.name}</h3>

          <p>
            ${product.description}
          </p>

          <div class="product-footer">
            <span class="price">$${product.price}</span>

            <div class="actions">
              <button class="edit-btn" onclick="handleUpdate('${product._id}')">Edit</button>
              <button class="delete-btn" onclick="deleteProduct('${product._id}')">Delete</button>
            </div>
          </div>
        </div>
      </div>`,
    )}
  `;
  }
};

renderProducts();
createProductEl.addEventListener("submit", (e) => {
  e.preventDefault();

  if (currentMode === "new") {
    createProduct(e);
  } else {
    updateProduct(e, currentProductId);
  }
});
createProductEl.addEventListener("reset", showAllProducts);
searchInputEl.addEventListener("input", handleSearch);
