document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");

  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");
  console.log("Category/Product ID:", productId);

  if (!productId) {
    console.error("Product ID not found in URL");
    return;
  }

  // Inject CSS for hover effects, clicked state, spinner animation, and pagination tweaks
  const style = document.createElement("style");
  style.innerHTML = `
    /* Hover effects for wishlist and quick-shop buttons */
    .add-to-wishlist:hover, .quick-shop:hover {
      transform: scale(1.1);
      transition: transform 0.2s ease;
    }

    /* Red background when wishlist is clicked */
    .add-to-wishlist.added,
    .add-to-wishlist.clicked {
      background: red !important;
      color: #fff !important;
    }

    /* Spinner styles for wishlist button */
    .wishlist-spinner {
      display: inline-block;
      margin-left: 5px;
      width: 16px;
      height: 16px;
      border: 2px solid #3498db;
      border-top: 2px solid transparent;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    /* Pagination tweaks */
    .pagination { display:flex; align-items:center; flex-wrap:wrap; gap:6px; position:relative; }
    .pagination .page-info { display:inline-block; padding:6px 10px; font-weight:500; }
    .pagination .page-item.disabled .page-link { cursor: default; background: transparent; border: none; }
    .pagination input#page-jump { width: 70px; padding: 4px 6px; border: 1px solid #ddd; border-radius: 4px; }
    .pagination button#page-jump-btn { padding: 4px 8px; border-radius: 4px; }

    /* Mobile jump button + inline box */
    .mobile-jump-btn { display:none; padding:6px 8px; border-radius:6px; border:1px solid #ddd; background:#fff; font-size:14px; }
    .mobile-jump-box {
      display:none;
      position: absolute;
      z-index: 9999;
      right: 8px;
      top: calc(100% + 8px);
      background: #fff;
      border: 1px solid #e6e6e6;
      padding: 8px;
      border-radius: 8px;
      box-shadow: 0 8px 20px rgba(0,0,0,0.08);
      min-width: 160px;
    }
    .mobile-jump-box.show { display:block; }

    @media (max-width: 576px) {
      .pagination input#page-jump, .pagination button#page-jump-btn { display: none; }
      .pagination .page-item { margin: 0 4px; }
      .mobile-jump-btn { display:inline-block; }
      .pagination { padding-bottom: 14px; }
      .mobile-jump-box { right: 6px; left: auto; top: calc(100% + 6px); min-width: 160px; }
    }

    /* Small accessibility/visual */
    .pagination .page-link { cursor: pointer; padding:6px 8px; border-radius:4px; }
    .pagination .page-item.active .page-link { background:#f0f0f0; font-weight:600; }
  `;
  document.head.appendChild(style);

  const productList = document.querySelector(".product-lister");
  const paginationContainer = document.querySelector(".pagination");

  const limit = 15; // Adjust as needed
  const apiUrl = `https://afrimart-backend-2lrr.onrender.com/api/v1/category/frontend/${productId}`;

  let currentPage = 1;

  async function fetchProducts(page = 1) {
    try {
      const headers = { "Content-Type": "application/json" };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const response = await fetch(`${apiUrl}?page=${page}&limit=${limit}`, {
        method: "GET",
        headers,
      });
      const result = await response.json();

      if (result && result.success) {
        // API shape: result.data.products, result.data.category, result.pagination, result.count
        renderProducts(
          result.data.products || [],
          result.data.category || {},
          result
        );
        updatePagination(result.pagination || {});
      } else {
        console.error("Unexpected result from API", result);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      return;
    }
  }

  // Retrieve cart from localStorage or initialize an empty array
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function renderProducts(products, category, results) {
    // Set hero and header info (guard elements)
    const heroImage = document.querySelector(".collection-hero__image");
    if (heroImage && category && category.categoryDisplay) {
      heroImage.style.backgroundImage = `url(${category.categoryDisplay})`;
      heroImage.style.backgroundSize = "cover";
      heroImage.style.backgroundPosition = "center";
    }

    const titleEls = document.querySelectorAll(".title");
    titleEls.forEach((el) => {
      if (category && category.name) el.textContent = category.name;
    });
    const titleId = document.querySelector("#title");
    if (titleId && category && category.name)
      titleId.textContent = category.name;

    const descEl = document.querySelector(".category-description");
    if (descEl && category) descEl.textContent = category.description || "";

    const countEl = document.getElementById("product_count");
    if (countEl) countEl.innerHTML = results.count || 0;

    if (!productList) {
      console.error("productList (.product-lister) not found");
      return;
    }
    productList.innerHTML = ""; // Clear previous items

    const cartCountElement = document.querySelector(".cart-count");
    function updateCartCounter() {
      if (cartCountElement) cartCountElement.textContent = cart.length;
    }
    updateCartCounter();

    if (!products || products.length === 0) {
      productList.innerHTML = "<p>No product for this category</p>";
      return;
    }

    WishlistService.fetchWishlist()
      .then((wishlist) => {
        products.forEach((product) => {
          function calculateFinalPrice(basePrice, discount, discountType) {
            let finalPrice = basePrice || 0;
            if (discountType === "Percentage") {
              finalPrice = basePrice - (basePrice * discount) / 100;
            } else if (discountType === "Fixed Amount") {
              finalPrice = basePrice - discount;
            }
            return finalPrice > 0 ? finalPrice : 0;
          }

          // Fix for potential typo: use DiscountType
          const finalPrice = calculateFinalPrice(
            product.BasePrice,
            product.Discount,
            product.DiscountType
          );

          let isNew = isProductNew(product.createdAt);
          let isWishlisted =
            Array.isArray(wishlist) &&
            wishlist.some((item) => item._id === product._id);
          let isOutOfStock = product.StockQuantity === 0;

          const productItem = document.createElement("li");
          productItem.classList.add("product-item");

          const productLink = `https://www.africanmarkets.eu//store/single%20product/single-product.html?id=${product._id}`;

          const imageSrc =
            product.file && product.file[0]
              ? product.file[0]
              : "https://i.pinimg.com/474x/68/cb/f4/68cbf40113d88a2a6a63b937740a292f.jpg";

          productItem.innerHTML = `
      <div class="product-box">
        <div class="product-image">
          <a href="${productLink}" ${
            isOutOfStock ? 'style="pointer-events: none; opacity: 0.5;"' : ""
          }>
            <img src="${imageSrc}" alt="${product.name}" />
            ${isNew ? '<span class="label">New</span>' : ""}
            <div class="product-overlay"></div>
          </a>
          <div class="product-buttons" style="cursor: pointer;">
            <a class="add-to-cart"
               data-id="${product._id}"
               data-name="${product.name}"
               data-price="${finalPrice}"
               data-image="${imageSrc}"
               data-stock="${product.StockQuantity}"
               ${
                 isOutOfStock
                   ? 'style="pointer-events: none; opacity: 0.5;"'
                   : ""
               }>
              ${
                isOutOfStock
                  ? '<span style="background-color: white; color: red; font-size: 1.2em; padding: 5px 10px; border-radius: 3px;">Out of Stock</span>'
                  : '<i class="feather icon-feather-shopping-bag"></i> Add to Cart'
              }
            </a>
          </div>
          <div class="product-actions">
            <ul>
              <li>
                <a href="#" class="add-to-wishlist ${
                  isWishlisted ? "added" : ""
                } d-flex align-items-center justify-content-center"
                   data-bs-placement="left" aria-label="Remove from wishlist"
                   data-bs-original-title="Add to wishlist" data-id="${
                     product._id
                   }"
                   style="width: 40px; height: 40px; background: #fff; color: #333; border-radius: 50%; display: flex; align-items: center; justify-content: center; ${
                     isOutOfStock ? "pointer-events: none; opacity: 0.5;" : ""
                   }">
                  <i class="feather icon-feather-heart-on fs-16 product-wishlist-icon"></i>
                </a>
              </li>
              <li>
                <a href="${productLink}" title="Quick shop" class="quick-shop"
                   style="width: 40px; height: 40px; background: #fff; color: #333; border-radius: 50%; display: flex; align-items: center; justify-content: center; ${
                     isOutOfStock ? "pointer-events: none; opacity: 0.5;" : ""
                   }">
                  <i class="feather icon-feather-eye fs-16"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div class="product-info">
          <a href="${productLink}" class="product-name" ${
            isOutOfStock ? 'style="pointer-events: none; opacity: 0.5;"' : ""
          }>${product.name}</a>
          <div class="product-price">
            ${
              product.Discount && product.Discount > 0
                ? `<del>€${product.BasePrice.toFixed(
                    2
                  )}</del> €${finalPrice.toFixed(2)}`
                : `€${product.BasePrice.toFixed(2)}`
            }
          </div>
        </div>
      </div>
    `;

          productList.appendChild(productItem);
        });

        // Cart rendering helper (safe)
        function displayCartItems() {
          let cart = JSON.parse(localStorage.getItem("cart")) || [];
          const cartItemList = document.querySelector(".cart-item-list");
          if (!cartItemList) return;
          cartItemList.innerHTML = "";
          let totalPrice = 0;
          cart.forEach((item, index) => {
            totalPrice += item.quantity * item.finalPrice;
            const cartItem = document.createElement("li");
            cartItem.classList.add("cart-item", "align-items-center");
            cartItem.innerHTML = `
                <a href="javascript:void(0);" class="alt-font close" data-index="${index}">×</a>
                <div class="product-image">
                  <a href="https://www.africanmarkets.eu/store/single%20product/single-product.html?id=${
                    item.id
                  }">
                    <img src="${
                      item.image || "../../store/images/products/default.jpg"
                    }" class="cart-thumb" alt="${item.name}" />
                  </a>
                </div>
                <div class="product-detail fw-600">
                  <a href="https://www.africanmarkets.eu/store/single%20product/single-product.html?id=${
                    item.id
                  }">${item.name}</a>
                  <span class="item-ammount fw-400">${
                    item.quantity
                  } x €${item.finalPrice.toFixed(2)}</span>
                </div>
              `;
            cartItemList.appendChild(cartItem);
          });

          const cartTotal = document.createElement("li");
          cartTotal.classList.add("cart-total");
          cartTotal.innerHTML = `
                <div class="fs-18 alt-font mb-15px">
                  <span class="w-50 fw-500 text-start">Subtotal:</span>
                  <span class="w-50 text-end fw-700">€${totalPrice.toFixed(
                    2
                  )}</span>
                </div>
                <a href="/cart.html" class="btn btn-large btn-transparent-light-gray border-color-extra-medium-gray">
                  View cart
                </a>
                `;
          cartItemList.appendChild(cartTotal);
        }

        document.querySelectorAll(".add-to-cart").forEach((button) => {
          button.addEventListener("click", (event) => {
            event.preventDefault();
            const el = event.currentTarget;
            const productId = el.getAttribute("data-id");
            const productName = el.getAttribute("data-name");
            const productPrice = parseFloat(el.getAttribute("data-price"));
            const productStock = parseInt(el.getAttribute("data-stock"), 10);
            const productImage = el.getAttribute("data-image");

            if (
              !productId ||
              !productName ||
              isNaN(productPrice) ||
              isNaN(productStock)
            ) {
              Swal.fire({
                title: "Error",
                text: "Please try again.",
                icon: "error",
                showConfirmButton: false,
                timer: 2000,
              });
              return;
            }

            const productObject = {
              id: productId,
              name: productName,
              finalPrice: productPrice,
              image: productImage,
              StockQuantity: productStock,
              quantity: 1,
            };
            const existingProduct = cart.find((item) => item.id === productId);

            if (existingProduct) {
              Swal.fire({
                title: "Product",
                text: "Product already added",
                icon: "success",
                showConfirmButton: false,
                timer: 2000,
              });
            } else {
              cart.push(productObject);
              localStorage.setItem("cart", JSON.stringify(cart));
              updateCartCounter();
              displayCartItems();
              Swal.fire({
                title: "Product",
                text: "Product successfully added",
                icon: "success",
                showConfirmButton: false,
                timer: 2000,
              });
            }
          });
        });
      })
      .catch((err) => {
        console.error("Failed to load wishlist:", err);
      });
  }

  // Primary wishlist event listener (with spinner)
  document.addEventListener("click", async (event) => {
    const button = event.target.closest(".add-to-wishlist");
    if (!button) return;
    event.preventDefault();

    const wishlistSpinner = document.createElement("span");
    wishlistSpinner.className = "wishlist-spinner";
    button.appendChild(wishlistSpinner);

    if (!token) {
      Swal.fire({
        title: "Not logged In!",
        text: "Please log in to complete this action.",
        icon: "info",
        showConfirmButton: false,
        timer: 2000,
      });
      setTimeout(() => {
        window.location.href = "/account.html";
      }, 2000);
      if (button.contains(wishlistSpinner)) button.removeChild(wishlistSpinner);
      return;
    }

    const productId = button.getAttribute("data-id");
    try {
      const response = await fetch(
        "https://afrimart-backend-2lrr.onrender.com/api/v1/wishlist",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ productId }),
        }
      );
      const data = await response.json();
      if (button.contains(wishlistSpinner)) button.removeChild(wishlistSpinner);

      if (response.ok) {
        if (data.message === "Added to wishlist") {
          button.classList.add("added");
          button.classList.add("clicked");
          Swal.fire({
            title: "Wishlist",
            text: data.message,
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          });
        } else if (data.message === "Removed from wishlist") {
          button.classList.remove("added");
          button.classList.remove("clicked");
          Swal.fire({
            title: "Wishlist",
            text: "Removed from wishlist",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          });
        }
      } else {
        Swal.fire({
          title: "Wishlist",
          text: data.message || "Failed to add product to wishlist.",
          icon: "error",
          showConfirmButton: false,
          timer: 2000,
        });
      }
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      if (button.contains(wishlistSpinner)) button.removeChild(wishlistSpinner);
      Swal.fire({
        title: "Wishlist",
        text: error.message || "Failed to add product to wishlist.",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  });

  // Remove duplicate wishlist event listener if present (only one is needed)

  function isProductNew(createdAt) {
    const createdDate = new Date(createdAt);
    const currentDate = new Date();
    const differenceInMillis = currentDate - createdDate;
    const oneDayInMillis = 24 * 60 * 60 * 1000;
    return differenceInMillis <= oneDayInMillis;
  }

  // --- smart pagination: window + ellipses + jump + compact mobile + mobile jump box ---
  function updatePagination(pagination) {
    if (!paginationContainer) return; // guard if no pagination element
    const total = pagination.totalPages || 1;
    const current = pagination.currentPage || 1;
    paginationContainer.innerHTML = "";

    // Mobile compact view with mobile jump
    if (window.innerWidth <= 576) {
      if (pagination.hasPrevPage) {
        paginationContainer.innerHTML += `
          <li class="page-item"><a class="page-link" href="#" data-page="${
            current - 1
          }"><i class="feather icon-feather-arrow-left fs-18"></i></a></li>
        `;
      }

      paginationContainer.innerHTML += `<li class="page-item disabled"><span class="page-info">Page ${current} of ${total}</span></li>`;

      if (pagination.hasNextPage) {
        paginationContainer.innerHTML += `
          <li class="page-item"><a class="page-link" href="#" data-page="${
            current + 1
          }"><i class="feather icon-feather-arrow-right fs-18"></i></a></li>
        `;
      }

      // Mobile Jump button + box
      paginationContainer.innerHTML += `
        <li class="page-item">
          <button id="mobile-jump-btn" class="mobile-jump-btn" type="button">Jump</button>
          <div id="mobile-jump-box" class="mobile-jump-box" aria-hidden="true">
            <div style="display:flex; gap:6px; align-items:center;">
              <input id="mobile-jump-input" type="number" min="1" max="${total}" placeholder="Page #" style="width:80px; padding:6px; border:1px solid #ddd; border-radius:4px;" />
              <button id="mobile-jump-go" class="btn btn-sm" style="padding:6px 8px;">Go</button>
              <button id="mobile-jump-close" class="btn btn-sm" style="padding:6px 8px;">✕</button>
            </div>
            <div style="margin-top:6px; font-size:12px; color:#666;">Enter 1 - ${total}</div>
          </div>
        </li>
      `;

      // prev/next handlers
      paginationContainer.querySelectorAll(".page-link").forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          const newPage = parseInt(e.currentTarget.dataset.page, 10);
          if (newPage && newPage !== current) {
            currentPage = newPage;
            fetchProducts(currentPage);
            hideMobileJumpBox();
          }
        });
      });

      setupMobileJumpHandlers(total, current);
      return;
    }

    // Desktop/tablet view: window + ellipses + desktop jump input
    const delta = 2;
    let left = Math.max(2, current - delta);
    let right = Math.min(total - 1, current + delta);

    if (current - 1 <= delta) left = 2;
    if (total - current <= delta) right = total - 1;

    if (pagination.hasPrevPage) {
      paginationContainer.innerHTML += `<li class="page-item"><a class="page-link" href="#" data-page="${
        current - 1
      }"><i class="feather icon-feather-arrow-left fs-18 d-xs-none"></i></a></li>`;
    }

    // first page
    paginationContainer.innerHTML += createPageLink(1, current === 1);

    if (left > 2) {
      paginationContainer.innerHTML += `<li class="page-item disabled"><span class="page-link">…</span></li>`;
    }

    for (let i = left; i <= right; i++) {
      paginationContainer.innerHTML += createPageLink(i, current === i);
    }

    if (right < total - 1) {
      paginationContainer.innerHTML += `<li class="page-item disabled"><span class="page-link">…</span></li>`;
    }

    if (total > 1) {
      paginationContainer.innerHTML += createPageLink(total, current === total);
    }

    if (pagination.hasNextPage) {
      paginationContainer.innerHTML += `<li class="page-item"><a class="page-link" href="#" data-page="${
        current + 1
      }"><i class="feather icon-feather-arrow-right fs-18 d-xs-none"></i></a></li>`;
    }

    // desktop jump input
    paginationContainer.innerHTML += `
      <li class="page-item disabled"><span class="page-info">Page ${current} of ${total}</span></li>
      <li class="page-item">
        <input id="page-jump" type="number" min="1" max="${total}" value="${current}" />
      </li>
      <li class="page-item">
        <button id="page-jump-btn" class="btn btn-sm">Go</button>
      </li>
    `;

    // Attach click handlers to numeric links
    paginationContainer.querySelectorAll(".page-link").forEach((link) => {
      if (!link.dataset.page) return;
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const newPage = parseInt(e.currentTarget.dataset.page, 10);
        if (newPage && newPage !== current) {
          currentPage = newPage;
          fetchProducts(currentPage);
        }
      });
    });

    // desktop jump handlers
    const jumpInput = document.getElementById("page-jump");
    const jumpBtn = document.getElementById("page-jump-btn");
    if (jumpBtn && jumpInput) {
      jumpBtn.addEventListener("click", () => {
        const p = parseInt(jumpInput.value, 10);
        if (!isNaN(p) && p >= 1 && p <= total) {
          currentPage = p;
          fetchProducts(currentPage);
        }
      });
      jumpInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          jumpBtn.click();
        }
      });
    }

    function createPageLink(pageNum, active) {
      return `<li class="page-item ${
        active ? "active" : ""
      }"><a class="page-link" href="#" data-page="${pageNum}">${pageNum}</a></li>`;
    }
  }

  // helper: set up mobile jump handlers (used inside updatePagination mobile branch)
  function setupMobileJumpHandlers(total, current) {
    const mobileJumpBtn = document.getElementById("mobile-jump-btn");
    const mobileJumpBox = document.getElementById("mobile-jump-box");
    const mobileJumpInput = document.getElementById("mobile-jump-input");
    const mobileJumpGo = document.getElementById("mobile-jump-go");
    const mobileJumpClose = document.getElementById("mobile-jump-close");

    if (
      !mobileJumpBtn ||
      !mobileJumpBox ||
      !mobileJumpInput ||
      !mobileJumpGo ||
      !mobileJumpClose
    )
      return;

    function showMobileJumpBox() {
      mobileJumpBox.classList.add("show");
      mobileJumpBox.setAttribute("aria-hidden", "false");
      mobileJumpInput.value = current;
      mobileJumpInput.focus();
    }
    function hideMobileJumpBox() {
      mobileJumpBox.classList.remove("show");
      mobileJumpBox.setAttribute("aria-hidden", "true");
    }

    // expose hide for other uses
    window.hideMobileJumpBox = hideMobileJumpBox;

    // remove previous handlers if any (defensive)
    mobileJumpBtn.replaceWith(mobileJumpBtn.cloneNode(true));
    const freshBtn = document.getElementById("mobile-jump-btn");

    freshBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (mobileJumpBox.classList.contains("show")) hideMobileJumpBox();
      else showMobileJumpBox();
    });

    mobileJumpClose.addEventListener("click", (e) => {
      e.stopPropagation();
      hideMobileJumpBox();
    });

    mobileJumpGo.addEventListener("click", (e) => {
      e.preventDefault();
      const p = parseInt(mobileJumpInput.value, 10);
      if (!isNaN(p) && p >= 1 && p <= total) {
        currentPage = p;
        fetchProducts(currentPage);
        hideMobileJumpBox();
      } else {
        mobileJumpInput.style.borderColor = "red";
        setTimeout(() => {
          mobileJumpInput.style.borderColor = "";
        }, 900);
      }
    });

    mobileJumpInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        mobileJumpGo.click();
      }
    });

    // Close jump box on outside click
    document.addEventListener("click", (ev) => {
      if (!mobileJumpBox.contains(ev.target) && ev.target !== freshBtn)
        hideMobileJumpBox();
    });
  }

  // Start
  fetchProducts(currentPage);
});
