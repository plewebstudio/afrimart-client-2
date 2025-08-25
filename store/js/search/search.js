document.addEventListener("DOMContentLoaded", () => {
  // --- find wrapper and attach scoping class ---
  const wrapper = document.querySelector(".search-form-wrapper");
  if (!wrapper) {
    console.error("Search wrapper (.search-form-wrapper) not found.");
    return;
  }
  wrapper.classList.add("lux"); // scoping hook

  // --- inject scoped CSS (lux- prefixed to avoid clashes) ---
  const style = document.createElement("style");
  style.innerHTML = `
/* ========== Scoped Luxury Search UI (lux-) ========== */
.search-form-wrapper.lux { --card-bg: rgba(255,255,255,0.98); --muted:#6b6b6b; --accent:#b8860b; --glass: rgba(255,255,255,0.6); font-family: Inter, system-ui, "Helvetica Neue", Arial, sans-serif; }

/* Search input focus ring unified */
.search-form-wrapper.lux .search-form .search-input {
  box-sizing: border-box;
  border-radius: 12px;
  border: 1px solid rgba(0,0,0,0.08);
  padding: 14px 50px 14px 18px;
  font-size: 15px;
  outline: none;
  transition: box-shadow .18s ease, transform .06s ease, border-color .12s ease;
  background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(250,250,250,0.98));
}
.search-form-wrapper.lux .search-form .search-input:focus {
  box-shadow: 0 10px 30px rgba(11,15,20,0.12);
  border-color: rgba(184,134,11,0.9);
}

/* RESULTS SHELL anchored to input (positioned by JS) */
.search-form-wrapper.lux .search-results {
  position: absolute;
  top: 100%;
  left: 0;
  /* width set by JS to match input on desktop; fullscreen on mobile */
  max-height: 68vh;
  overflow: auto;
  background: var(--card-bg);
  border-radius: 14px;
  box-shadow: 0 24px 70px rgba(8,10,12,0.22);
  padding: 0;
  display: none; /* toggled via wrapper.show-results */
  border: 1px solid rgba(0,0,0,0.06);
  backdrop-filter: blur(6px);
  z-index: 1400;
}

/* Visible thin scrollbar (WebKit + Firefox). keeps the scrollbar present and slim */
.search-form-wrapper.lux .search-results {
  scrollbar-width: thin;
  scrollbar-color: rgba(120,120,120,0.4) transparent;
}
.search-form-wrapper.lux .search-results::-webkit-scrollbar { height: 10px; width: 10px; }
.search-form-wrapper.lux .search-results::-webkit-scrollbar-thumb { background: linear-gradient(180deg, rgba(160,160,160,0.6), rgba(90,90,90,0.6)); border-radius: 8px; }
.search-form-wrapper.lux .search-results::-webkit-scrollbar-track { background: transparent; }

/* Results header: sticky so mobile users always see query + close */
.search-form-wrapper.lux .lux-results-header {
  position: sticky;
  top: 0;
  background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(250,250,250,0.98));
  padding: 12px 16px;
  border-bottom: 1px solid rgba(0,0,0,0.04);
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  z-index: 10;
}

/* header elements */
.search-form-wrapper.lux .lux-results-title { font-weight:700; font-size:14px; color:#111; }
.search-form-wrapper.lux .lux-results-sub { font-size:13px; color:var(--muted); margin-left:6px; font-weight:600; }

/* close button in header */
.search-form-wrapper.lux .lux-results-close {
  background: transparent;
  border: none;
  font-size:20px;
  cursor: pointer;
  color: #333;
}

/* GRID of results (unique class so original product-list unaffected) */
.search-form-wrapper.lux .lux-product-list {
  list-style:none;
  margin: 0;
  padding: 12px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 14px;
}

/* LUX CARD: more vertical room and neat outline */
.search-form-wrapper.lux .lux-product-item { border-radius:12px; overflow:hidden; }
.search-form-wrapper.lux .lux-product-box {
  display:flex;
  flex-direction:column;
  background:#fff;
  border-radius:12px;
  min-height: 340px; /* increased to show name + desc + meta */
  height:100%;
  border: 1px solid rgba(0,0,0,0.04);
  transition: transform .18s ease, box-shadow .18s ease, outline-color .12s ease;
  position:relative;
}

/* focus/active outline - very visible on keyboard nav */
.search-form-wrapper.lux .lux-product-box:focus-within,
.search-form-wrapper.lux .lux-product-box:focus,
.search-form-wrapper.lux .lux-product-item.active .lux-product-box {
  outline: 3px solid rgba(184,134,11,0.12);
  box-shadow: 0 18px 40px rgba(12,15,20,0.08);
  transform: translateY(-6px);
}

/* IMAGE area with price badge and quick actions overlay */
.search-form-wrapper.lux .lux-product-image {
  position:relative;
  height: 48%;
  min-height:150px;
  overflow:hidden;
  background:#fafafa;
  display:flex;
  align-items:center;
  justify-content:center;
}
.search-form-wrapper.lux .lux-product-image img {
  width:100%;
  height:100%;
  object-fit:cover;
  transition: transform .45s cubic-bezier(.2,.9,.2,1);
}
.search-form-wrapper.lux .lux-product-item:hover .lux-product-image img { transform: scale(1.06); }

/* price badge top-right */
.search-form-wrapper.lux .lux-price-badge {
  position:absolute;
  top:10px;
  right:10px;
  background: linear-gradient(180deg, rgba(255,250,235,1), rgba(255,244,220,1));
  border-radius:10px;
  padding:6px 10px;
  font-weight:800;
  color:var(--accent);
  font-size:13px;
  box-shadow: 0 6px 16px rgba(0,0,0,0.08);
  z-index:6;
}

/* quick actions overlay bottom on hover */
.search-form-wrapper.lux .lux-image-overlay {
  position:absolute;
  left:0; right:0; bottom:0;
  display:flex;
  justify-content:space-between;
  gap:8px;
  padding:10px;
  transform: translateY(100%);
  transition: transform .28s ease;
  background: linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.25));
  z-index:5;
}
.search-form-wrapper.lux .lux-product-item:hover .lux-image-overlay { transform: translateY(0%); }
.search-form-wrapper.lux .lux-image-action {
  background: rgba(255,255,255,0.92);
  padding:6px 8px;
  border-radius:8px;
  font-weight:700;
  font-size:13px;
  text-decoration:none;
  color:#111;
  box-shadow: 0 6px 12px rgba(0,0,0,0.08);
}

/* INFO area */
.search-form-wrapper.lux .lux-product-info {
  padding:12px 14px;
  display:flex;
  flex-direction:column;
  gap:6px;
  flex:1;
}
.search-form-wrapper.lux .lux-product-name {
  font-size:15px;
  font-weight:700;
  color:#111;
  line-height:1.2;
  max-height:2.4em; /* approx. two lines */
  overflow:hidden;
  text-overflow:ellipsis;
}
.search-form-wrapper.lux .lux-product-desc {
  font-size:13px;
  color:var(--muted);
  line-height:1.2;
  max-height:3.6em; /* up to 3 lines */
  overflow:hidden;
}
.search-form-wrapper.lux .lux-product-meta {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
  margin-top:auto;
}
.search-form-wrapper.lux .lux-vendor { font-size:12px; color:var(--muted); }
.search-form-wrapper.lux .lux-price { font-weight:800; color:var(--accent); }

/* Empty / error */
.search-form-wrapper.lux .lux-search-empty { padding:18px; text-align:center; color:var(--muted); font-weight:700; }

/* Responsive - on small screens, make results full viewport width and anchored to top of wrapper */
@media (max-width: 767px) {
  .search-form-wrapper.lux .search-results {
    left: 0 !important;
    right: 0 !important;
    width: 100% !important;
    margin: 0 0;
    border-radius: 0;
    max-height: 80vh;
  }
  .search-form-wrapper.lux .lux-product-list {
    grid-template-columns: repeat(2, 1fr);
    gap:10px;
    padding:10px;
  }
  .search-form-wrapper.lux .lux-product-box { min-height: 300px; }
  .search-form-wrapper.lux .lux-results-header { padding:10px; }
}

/* show-results toggle */
.search-form-wrapper.lux.show-results .search-results { display:block; }
  `;
  document.head.appendChild(style);

  // --- DOM elements used by the script ---
  const searchInput = document.querySelector(".search-input");
  const searchForm = document.getElementById("search-form");
  const searchResultsContainer = document.querySelector(".search-results");
  const productListContainer = document.querySelector(".product-list"); // we will inject lux children into this

  if (
    !searchInput ||
    !searchForm ||
    !searchResultsContainer ||
    !productListContainer
  ) {
    console.error("Search: required DOM nodes missing.");
    return;
  }

  // --- state & helpers ---
  let controller = null;
  let activeIndex = -1;
  let resultNodes = [];
  let lastQuery = "";

  const debounce = (fn, wait = 300) => {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  };

  function escapeHtml(unsafe) {
    return (unsafe || "")
      .toString()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const highlight = (text, query) => {
    if (!query) return escapeHtml(text);
    const q = query.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
    const re = new RegExp(`(${q})`, "ig");
    return escapeHtml(text).replace(
      re,
      "<mark style='background:linear-gradient(90deg,#fff2c9,#ffe6a0); padding:2px; border-radius:3px'>$1</mark>"
    );
  };

  const showResults = () => {
    wrapper.classList.add("show-results");
    positionResults(); // align immediately
  };
  const hideResults = () => wrapper.classList.remove("show-results");

  // --- position the results to line up with the search input ---
  function positionResults() {
    // mobile behavior: full width
    const isMobile = window.matchMedia("(max-width:767px)").matches;
    const results = searchResultsContainer;
    const inputRect = searchInput.getBoundingClientRect();

    if (isMobile) {
      results.style.left = "0px";
      results.style.width = "100%";
      results.style.right = "0px";
    } else {
      const wrapperRect = wrapper.getBoundingClientRect();
      // compute width to align with the .search-form-box if present, else use input width
      const formBox = wrapper.querySelector(".search-form-box");
      const anchorRect = formBox ? formBox.getBoundingClientRect() : inputRect;
      const left = Math.max(anchorRect.left - wrapperRect.left, 8);
      // set inline styles so it won't be overridden by other CSS
      results.style.left = `${left}px`;
      results.style.width = `${Math.min(
        anchorRect.width,
        wrapperRect.width - left - 8
      )}px`;
      results.style.right = "auto";
    }
  }

  // reposition on resize/scroll
  window.addEventListener(
    "resize",
    () => {
      if (wrapper.classList.contains("show-results")) positionResults();
    },
    { passive: true }
  );
  window.addEventListener(
    "scroll",
    () => {
      if (wrapper.classList.contains("show-results")) positionResults();
    },
    { passive: true }
  );

  // --- skeleton generator (lux) ---
  const skeletonMarkup = (count = 6) => {
    let out = "";
    for (let i = 0; i < count; i++) {
      out += `
      <li class="lux-product-item">
        <div class="lux-product-box">
          <div class="lux-product-image lux-skeleton" style="height:150px"></div>
          <div class="lux-product-info">
            <div class="lux-skeleton" style="height:14px;width:70%;border-radius:6px;"></div>
            <div class="lux-skeleton" style="height:12px;width:50%;border-radius:6px;margin-top:6px;"></div>
            <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
              <div class="lux-skeleton" style="height:12px;width:30%;border-radius:6px;"></div>
              <div class="lux-skeleton" style="height:12px;width:25%;border-radius:6px;"></div>
            </div>
          </div>
        </div>
      </li>`;
    }
    return out;
  };

  // --- render results into productListContainer but using lux classes ---
  function renderResults(data, query) {
    productListContainer.innerHTML = "";

    // header with query + count + close
    const header = document.createElement("div");
    header.className = "lux-results-header";
    const total =
      ((data.products && data.products.length) || 0) +
      ((data.categories && data.categories.length) || 0);
    header.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;">
        <div class="lux-results-title">Results for <strong>${escapeHtml(
          query
        )}</strong></div>
        <div class="lux-results-sub"> — ${total} found</div>
      </div>
      <div>
        <button class="lux-results-close" aria-label="Close search results">✕</button>
      </div>
    `;
    // place header inside searchResultsContainer as first child
    searchResultsContainer.innerHTML = "";
    searchResultsContainer.appendChild(header);

    // wire close
    header
      .querySelector(".lux-results-close")
      .addEventListener("click", () => hideResults());

    const products = Array.isArray(data.products) ? data.products : [];
    const categories = Array.isArray(data.categories) ? data.categories : [];

    if (products.length === 0 && categories.length === 0) {
      const empty = document.createElement("div");
      empty.className = "lux-search-empty";
      empty.textContent = `No results for "${query}"`;
      searchResultsContainer.appendChild(empty);
      return;
    }

    // lux product list
    const luxList = document.createElement("ul");
    luxList.className = "lux-product-list";

    products.forEach((p, idx) => {
      const li = document.createElement("li");
      li.className = "lux-product-item";
      li.setAttribute("role", "option");
      li.dataset.index = idx;

      const imageSrc =
        (p.file && p.file[0]) ||
        "https://i.pinimg.com/474x/68/cb/f4/68cbf40113d88a2a6a63b937740a292f.jpg";
      const price = p.price || p.priceString || (p.meta && p.meta.price) || "";
      const vendor = p.brand || p.vendor || "";
      const desc = p.shortDescription || p.description || "";
      const productLink = `https://www.africanmarkets.eu//store/single%20product/single-product.html?id=${encodeURIComponent(
        p._id || ""
      )}`;

      li.innerHTML = `
        <div class="lux-product-box" tabindex="-1" data-link="${escapeHtml(
          productLink
        )}">
          <div class="lux-product-image">
            <a href="${escapeHtml(productLink)}" aria-hidden="true">
              <img loading="lazy" src="${escapeHtml(
                imageSrc
              )}" alt="${escapeHtml(p.name || "product")}" />
            </a>
            <div class="lux-price-badge">${price ? escapeHtml(price) : ""}</div>
            <div class="lux-image-overlay">
              <a class="lux-image-action" href="${escapeHtml(
                productLink
              )}">View</a>
              <a class="lux-image-action" href="${escapeHtml(
                productLink
              )}">Quick</a>
            </div>
          </div>
          <div class="lux-product-info">
            <a class="lux-product-name" href="${escapeHtml(
              productLink
            )}">${highlight(p.name || "Untitled product", query)}</a>
            <div class="lux-product-desc">${escapeHtml(
              desc
                ? desc.length > 140
                  ? desc.slice(0, 137) + "..."
                  : desc
                : ""
            )}</div>
            <div class="lux-product-meta">
              <div class="lux-vendor">${escapeHtml(vendor)}</div>
              <div class="lux-price">${price ? escapeHtml(price) : ""}</div>
            </div>
          </div>
        </div>
      `;

      // click navigates
      li.addEventListener("click", (ev) => {
        // prevent clicking overlay anchors from double-handling
        const anchor = ev.target.closest("a");
        if (anchor) return; // let anchor navigate
        const link = li.querySelector(".lux-product-box").dataset.link;
        if (link) window.location.href = link;
      });

      luxList.appendChild(li);
    });

    // categories as chips
    let catWrap = null;
    if (categories.length > 0) {
      catWrap = document.createElement("div");
      catWrap.className = "lux-category-list";
      categories.forEach((c) => {
        const a = document.createElement("a");
        a.className = "lux-category-chip";
        a.href = `https://www.africanmarkets.eu//store/single-category%20page/index.html?id=${encodeURIComponent(
          c.id || c._id || ""
        )}`;
        a.innerHTML = `<img src="${escapeHtml(
          c.categoryDisplay ||
            "https://i.pinimg.com/236x/9f/8f/83/9f8f832912f54615fe003d7f9d7a2eb0.jpg"
        )}" alt="${escapeHtml(c.name || "category")}" />
                       <span>${escapeHtml(c.name || "Category")}</span>`;
        catWrap.appendChild(a);
      });
    }

    searchResultsContainer.appendChild(luxList);
    if (catWrap) searchResultsContainer.appendChild(catWrap);

    // keyboard nav nodes reference
    resultNodes = Array.from(
      searchResultsContainer.querySelectorAll(".lux-product-item")
    );
    activeIndex = -1;
  }

  // --- perform search with cancellation ---
  async function doSearch(query) {
    if (!query || query.trim().length === 0) {
      hideResults();
      return;
    }
    lastQuery = query;
    if (controller) controller.abort();
    controller = new AbortController();

    // show skeleton while fetching
    searchResultsContainer.innerHTML = "";
    const skeletonList = document.createElement("ul");
    skeletonList.className = "lux-product-list";
    skeletonList.innerHTML = skeletonMarkup(6);
    searchResultsContainer.appendChild(skeletonList);
    showResults();

    const url = `https://afrimart-backend-2lrr.onrender.com/api/v1/search/search?q=${encodeURIComponent(
      query
    )}`;
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error("Network response not ok");
      const data = await res.json();
      if (lastQuery !== query) return; // stale
      renderResults(data, query);
      positionResults(); // realign after render
    } catch (err) {
      if (err.name === "AbortError") return;
      console.error("Search error:", err);
      searchResultsContainer.innerHTML = `<div class="lux-search-empty" style="color:#c0392b">Failed to load results</div>`;
      showResults();
    }
  }

  const debouncedSearch = debounce((q) => doSearch(q), 260);

  // --- events ---
  searchInput.addEventListener("input", (e) => {
    const q = e.target.value.trim();
    if (!q) {
      hideResults();
      return;
    }
    debouncedSearch(q);
  });

  searchForm.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const q = searchInput.value.trim();
    if (!q) return;
    doSearch(q);
    showResults();
  });

  // keyboard navigation (lux items)
  searchInput.addEventListener("keydown", (ev) => {
    if (!wrapper.classList.contains("show-results")) return;
    if (!resultNodes.length) return;
    if (ev.key === "ArrowDown") {
      ev.preventDefault();
      activeIndex = Math.min(activeIndex + 1, resultNodes.length - 1);
      updateActive();
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      activeIndex = Math.max(activeIndex - 1, 0);
      updateActive();
    } else if (ev.key === "Enter") {
      ev.preventDefault();
      if (activeIndex >= 0 && resultNodes[activeIndex]) {
        const link =
          resultNodes[activeIndex].querySelector(".lux-product-box").dataset
            .link;
        if (link) window.location.href = link;
      } else {
        const q = searchInput.value.trim();
        if (q)
          window.location.href = `/search-results.html?q=${encodeURIComponent(
            q
          )}`;
      }
    } else if (ev.key === "Escape") {
      hideResults();
    }
  });

  function updateActive() {
    resultNodes.forEach((n, i) => {
      n.classList.toggle("active", i === activeIndex);
      if (i === activeIndex) {
        n.scrollIntoView({ block: "nearest", inline: "nearest" });
        const id = `lux-search-result-${i}`;
        n.id = id;
        searchInput.setAttribute("aria-activedescendant", id);
      }
    });
  }

  // close when clicking outside scoped area
  document.addEventListener("click", (e) => {
    const inside = searchForm.contains(e.target) || wrapper.contains(e.target);
    if (!inside) hideResults();
  });

  // reposition on focus if input has content
  searchInput.addEventListener("focus", () => {
    if (searchInput.value.trim()) {
      positionResults();
      showResults();
    }
  });

  // ARIA
  searchInput.setAttribute("role", "searchbox");
  productListContainer.setAttribute("role", "listbox");

  // ensure initial position (in case user opens search)
  setTimeout(() => {
    if (wrapper.classList.contains("show-results")) positionResults();
  }, 200);
});
