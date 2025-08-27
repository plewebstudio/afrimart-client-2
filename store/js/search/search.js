// document.addEventListener("DOMContentLoaded", () => {
//   // Find wrapper and form box; guard
//   const wrapper = document.querySelector(".search-form-wrapper");
//   const formBox = wrapper ? wrapper.querySelector(".search-form-box") : null;
//   if (!wrapper || !formBox) {
//     console.error(
//       "Search wrapper (.search-form-wrapper) or .search-form-box not found."
//     );
//     return;
//   }
//   wrapper.classList.add("lux"); // scoping hook

//   // Inject scoped CSS (lux- prefix) - includes horizontal scrollbar and carousel styles
//   const style = document.createElement("style");
//   style.innerHTML = `
// /* Scoped horizontal luxury search (lux-) */
// .search-form-wrapper.lux .search-form-box { position: relative; z-index: 1400; }

// /* Input styling (kept subtle so it won't override your global look) */
// .search-form-wrapper.lux .search-form .search-input {
//   border-radius: 12px;
//   padding: 12px 46px 12px 14px;
//   font-size: 15px;
//   border: 1px solid rgba(0,0,0,0.08);
//   outline: none;
// }

// /* Results panel sits inside .search-form-box and anchors under the input */
// .search-form-wrapper.lux .search-results {
//   position: absolute;
//   top: calc(100% + 10px);
//   left: 0;
//   right: auto; /* width set by JS */
//   display: none; /* toggled with wrapper.show-results */
//   background: rgba(255,255,255,0.98);
//   border-radius: 12px;
//   box-shadow: 0 22px 60px rgba(12,15,20,0.16);
//   padding: 12px;
//   border: 1px solid rgba(0,0,0,0.06);
//   max-height: 360px; /* limits vertical growth; horizontally scroll instead */
//   overflow: visible;
// }

// /* results header inside results container */
// .search-form-wrapper.lux .lux-results-header {
//   display:flex;
//   justify-content:space-between;
//   align-items:center;
//   gap:10px;
//   padding: 8px 6px;
//   margin-bottom: 8px;
//   background: transparent;
// }

// /* carousel container: horizontal scroll */
// .search-form-wrapper.lux .lux-hcarousel {
//   display:flex;
//   gap:14px;
//   overflow-x:auto;
//   overflow-y:hidden;
//   padding: 6px;
//   align-items:flex-start;
//   -webkit-overflow-scrolling: touch;
//   scroll-behavior: smooth;
// }

// /* make horizontal scrollbar visible and slim (webkit + firefox) */
// .search-form-wrapper.lux .lux-hcarousel {
//   scrollbar-width: thin;
//   scrollbar-color: rgba(120,120,120,0.45) transparent;
// }
// .search-form-wrapper.lux .lux-hcarousel::-webkit-scrollbar { height: 10px; }
// .search-form-wrapper.lux .lux-hcarousel::-webkit-scrollbar-thumb {
//   background: linear-gradient(180deg, rgba(140,140,140,0.5), rgba(80,80,80,0.6));
//   border-radius: 999px;
// }
// .search-form-wrapper.lux .lux-hcarousel::-webkit-scrollbar-track { background: transparent; }

// /* card in carousel: fixed width so scrolling is predictable */
// .search-form-wrapper.lux .lux-card {
//   min-width: 240px;
//   max-width: 260px;
//   height: 320px;
//   background: #fff;
//   border-radius: 12px;
//   border: 1px solid rgba(0,0,0,0.04);
//   display:flex;
//   flex-direction:column;
//   overflow:hidden;
//   box-shadow: 0 8px 20px rgba(8,10,12,0.06);
//   transition: transform .16s ease, box-shadow .16s ease;
//   position: relative;
// }
// .search-form-wrapper.lux .lux-card:focus-within,
// .search-form-wrapper.lux .lux-card:hover {
//   transform: translateY(-6px);
//   box-shadow: 0 18px 45px rgba(12,15,20,0.12);
// }

// /* image area */
// .search-form-wrapper.lux .lux-card .lux-img {
//   height: 48%;
//   min-height: 140px;
//   overflow:hidden;
//   display:flex;
//   align-items:center;
//   justify-content:center;
//   background: #fafafa;
//   position:relative;
// }
// .search-form-wrapper.lux .lux-card .lux-img img {
//   width:100%;
//   height:100%;
//   object-fit:cover;
//   transition: transform .45s cubic-bezier(.2,.9,.2,1);
// }
// .search-form-wrapper.lux .lux-card:hover .lux-img img { transform: scale(1.06); }

// /* price badge */
// .search-form-wrapper.lux .lux-price-badge {
//   position:absolute;
//   top:8px;
//   right:8px;
//   background: linear-gradient(180deg,#fff8e6,#fff5d9);
//   padding:6px 8px;
//   border-radius:8px;
//   font-weight:800;
//   color:#b8860b;
//   box-shadow: 0 6px 14px rgba(0,0,0,0.06);
//   z-index:6;
// }

// /* card body */
// .search-form-wrapper.lux .lux-card .lux-body {
//   padding:10px 12px;
//   display:flex;
//   flex-direction:column;
//   gap:6px;
//   flex:1;
// }
// .search-form-wrapper.lux .lux-name {
//   font-weight:700;
//   font-size:14px;
//   line-height:1.2;
//   max-height:2.4em;
//   overflow:hidden;
// }
// .search-form-wrapper.lux .lux-desc {
//   font-size:13px;
//   color:#6b6b6b;
//   line-height:1.2;
//   max-height:3.6em;
//   overflow:hidden;
// }
// .search-form-wrapper.lux .lux-meta {
//   margin-top:auto;
//   display:flex;
//   justify-content:space-between;
//   align-items:center;
//   gap:8px;
// }
// .search-form-wrapper.lux .lux-vendor { font-size:12px; color:#6b6b6b; }
// .search-form-wrapper.lux .lux-price { font-weight:800; color:#b8860b; }

// /* prev/next arrow controls overlay */
// .search-form-wrapper.lux .lux-arrow {
//   position:absolute;
//   top:50%;
//   transform:translateY(-50%);
//   background: rgba(255,255,255,0.95);
//   border-radius:999px;
//   width:36px;
//   height:36px;
//   display:flex;
//   align-items:center;
//   justify-content:center;
//   box-shadow: 0 8px 20px rgba(8,10,12,0.08);
//   cursor:pointer;
//   z-index:10;
// }
// .search-form-wrapper.lux .lux-arrow.lux-prev { left: -18px; }
// .search-form-wrapper.lux .lux-arrow.lux-next { right: -18px; }

// /* category chips area */
// .search-form-wrapper.lux .lux-cats { margin-top:10px; display:flex; gap:8px; flex-wrap:wrap; }

// /* empty state */
// .search-form-wrapper.lux .lux-empty { padding:12px; text-align:center; color:#6b6b6b; font-weight:700; }

// /* responsive - smaller cards on small screens */
// @media (max-width:767px) {
//   .search-form-wrapper.lux .search-results {
//     left: 6px;
//     right: 6px;
//     width: calc(100% - 12px);
//   }
//   .search-form-wrapper.lux .lux-card { min-width: 200px; max-width: 220px; height: 300px; }
//   .search-form-wrapper.lux .lux-arrow.lux-prev { left: 4px; }
//   .search-form-wrapper.lux .lux-arrow.lux-next { right: 4px; }
// }

// /* show toggle */
// .search-form-wrapper.lux.show-results .search-results { display:block; }
// `;
//   document.head.appendChild(style);

//   // Elements (we will ensure search-results is inside formBox)
//   const searchInput = wrapper.querySelector(".search-input");
//   const searchForm = wrapper.querySelector("#search-form");
//   let searchResultsContainer = wrapper.querySelector(".search-results");
//   const productListContainer = wrapper.querySelector(".product-list"); // existing container used as mount point

//   // If the search-results container isn't inside formBox, move / create it so it's directly under the input
//   if (!searchResultsContainer || !formBox.contains(searchResultsContainer)) {
//     // create a dedicated results container inside formBox
//     if (searchResultsContainer) searchResultsContainer.remove();
//     searchResultsContainer = document.createElement("div");
//     searchResultsContainer.className = "search-results";
//     formBox.appendChild(searchResultsContainer);
//   } else {
//     // ensure it's direct child of formBox for correct anchoring
//     if (searchResultsContainer.parentElement !== formBox) {
//       formBox.appendChild(searchResultsContainer);
//     }
//   }

//   // Create a dedicated mount inside the results container (keeps original .product-list untouched)
//   const mount = document.createElement("div");
//   mount.className = "lux-mount";
//   searchResultsContainer.innerHTML = ""; // clear any prior content
//   searchResultsContainer.appendChild(mount);

//   // Guard nodes
//   if (!searchInput || !searchForm || !searchResultsContainer) {
//     console.error("Search DOM nodes missing.");
//     return;
//   }

//   // State
//   let controller = null;
//   let lastQuery = "";
//   let items = []; // current rendered product nodes
//   let activeIndex = -1;

//   // Helpers
//   const debounce = (fn, wait = 280) => {
//     let t;
//     return (...args) => {
//       clearTimeout(t);
//       t = setTimeout(() => fn(...args), wait);
//     };
//   };
//   function escapeHtml(s) {
//     return (s || "")
//       .toString()
//       .replace(/&/g, "&amp;")
//       .replace(/</g, "&lt;")
//       .replace(/>/g, "&gt;")
//       .replace(/"/g, "&quot;");
//   }
//   const highlight = (text, q) => {
//     if (!q) return escapeHtml(text);
//     const qq = q.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
//     const re = new RegExp(`(${qq})`, "ig");
//     return escapeHtml(text).replace(
//       re,
//       "<mark style='background:linear-gradient(90deg,#fff2c9,#ffe6a0); padding:2px; border-radius:3px'>$1</mark>"
//     );
//   };

//   // Position results width to match input and anchor under input
//   function positionResults() {
//     const isMobile = window.matchMedia("(max-width:767px)").matches;
//     // prefer to size to the input element width and left offset relative to formBox
//     const inputRect = searchInput.getBoundingClientRect();
//     const baseRect = formBox.getBoundingClientRect();
//     if (isMobile) {
//       searchResultsContainer.style.left = "6px";
//       searchResultsContainer.style.width = `calc(100% - 12px)`;
//     } else {
//       const left = Math.max(inputRect.left - baseRect.left, 6);
//       const width = Math.min(inputRect.width, baseRect.width - left - 8);
//       searchResultsContainer.style.left = `${left}px`;
//       searchResultsContainer.style.width = `${width}px`;
//     }
//   }

//   window.addEventListener(
//     "resize",
//     () => {
//       if (wrapper.classList.contains("show-results")) positionResults();
//     },
//     { passive: true }
//   );
//   window.addEventListener(
//     "scroll",
//     () => {
//       if (wrapper.classList.contains("show-results")) positionResults();
//     },
//     { passive: true }
//   );

//   // UX: show/hide
//   const showResults = () => {
//     wrapper.classList.add("show-results");
//     positionResults();
//   };
//   const hideResults = () => {
//     wrapper.classList.remove("show-results");
//     mount.innerHTML = "";
//     lastQuery = "";
//     items = [];
//     activeIndex = -1;
//   };

//   // Carousel helpers (scroll by card width)
//   function makeArrow(direction, onClick) {
//     const btn = document.createElement("button");
//     btn.type = "button";
//     btn.className = `lux-arrow ${
//       direction === "prev" ? "lux-prev" : "lux-next"
//     }`;
//     btn.innerHTML = direction === "prev" ? "‹" : "›";
//     btn.addEventListener("click", onClick);
//     return btn;
//   }

//   // Render results: HORIZONTAL carousel of products that have category reference
//   function renderResults(data, query) {
//     mount.innerHTML = ""; // clear
//     // build header (query + count + close)
//     const header = document.createElement("div");
//     header.className = "lux-results-header";
//     const totalProducts = Array.isArray(data.products)
//       ? data.products.length
//       : 0;
//     header.innerHTML = `<div style="font-weight:700;">Results for <span style="color:#111">${escapeHtml(
//       query
//     )}</span></div>
//                         <div style="font-size:13px;color:#6b6b6b;font-weight:600">${totalProducts} returned</div>`;
//     const closeBtn = document.createElement("button");
//     closeBtn.className = "lux-results-close";
//     closeBtn.type = "button";
//     closeBtn.textContent = "✕";
//     closeBtn.style.marginLeft = "8px";
//     closeBtn.addEventListener("click", hideResults);
//     header.appendChild(closeBtn);
//     mount.appendChild(header);

//     // Filter products to only those with category references.
//     const rawProducts = Array.isArray(data.products) ? data.products : [];
//     const products = rawProducts.filter((p) => {
//       // check common category keys
//       return Boolean(
//         p &&
//           (p.categoryId ||
//             p.category ||
//             p.category_id ||
//             (p.categories && p.categories.length))
//       );
//     });

//     // categories array (we will render chips below, but not inside carousel)
//     const categories = Array.isArray(data.categories) ? data.categories : [];

//     if (products.length === 0 && categories.length === 0) {
//       const empty = document.createElement("div");
//       empty.className = "lux-empty";
//       empty.textContent = `No results for "${query}"`;
//       mount.appendChild(empty);
//       return;
//     }

//     // container with prev/next overlay and carousel
//     const container = document.createElement("div");
//     container.style.position = "relative";
//     container.style.padding = "4px 18px"; // leave space for arrows

//     const hcarousel = document.createElement("div");
//     hcarousel.className = "lux-hcarousel";
//     hcarousel.setAttribute("role", "list");

//     // build cards
//     products.forEach((p, idx) => {
//       const imageSrc =
//         (p.file && p.file[0]) ||
//         p.image ||
//         "https://i.pinimg.com/474x/68/cb/f4/68cbf40113d88a2a6a63b937740a292f.jpg";
//       const price = p.price || p.priceString || (p.meta && p.meta.price) || "";
//       const vendor = p.brand || p.vendor || "";
//       const desc = p.shortDescription || p.description || "";
//       const link = `https://www.africanmarkets.eu//store/single%20product/single-product.html?id=${encodeURIComponent(
//         p._id || ""
//       )}`;

//       const card = document.createElement("div");
//       card.className = "lux-card";
//       card.setAttribute("role", "listitem");
//       card.dataset.index = idx;

//       card.innerHTML = `
//         <div class="lux-img">
//           <a href="${escapeHtml(
//             link
//           )}" aria-hidden="true"><img loading="lazy" src="${escapeHtml(
//         imageSrc
//       )}" alt="${escapeHtml(p.name || "product")}" /></a>
//           ${
//             price
//               ? `<div class="lux-price-badge">${escapeHtml(price)}</div>`
//               : ""
//           }
//         </div>
//         <div class="lux-body">
//           <a class="lux-name" href="${escapeHtml(link)}">${highlight(
//         p.name || "Untitled product",
//         query
//       )}</a>
//           <div class="lux-desc">${escapeHtml(
//             desc ? (desc.length > 120 ? desc.slice(0, 117) + "..." : desc) : ""
//           )}</div>
//           <div class="lux-meta">
//             <div class="lux-vendor">${escapeHtml(vendor)}</div>
//             <div class="lux-price">${price ? escapeHtml(price) : ""}</div>
//           </div>
//         </div>
//       `;

//       // clicking the card navigates (unless clicking an internal anchor)
//       card.addEventListener("click", (ev) => {
//         if (ev.target.closest("a")) return; // let anchor handle it
//         window.location.href = link;
//       });

//       hcarousel.appendChild(card);
//     });

//     // arrows
//     const prev = makeArrow("prev", () => {
//       const w =
//         hcarousel.querySelector(".lux-card")?.getBoundingClientRect().width ||
//         240;
//       hcarousel.scrollBy({ left: -(w + 14), behavior: "smooth" });
//     });
//     const next = makeArrow("next", () => {
//       const w =
//         hcarousel.querySelector(".lux-card")?.getBoundingClientRect().width ||
//         240;
//       hcarousel.scrollBy({ left: w + 14, behavior: "smooth" });
//     });
//     prev.classList.add("lux-prev");
//     next.classList.add("lux-next");

//     container.appendChild(prev);
//     container.appendChild(hcarousel);
//     container.appendChild(next);

//     mount.appendChild(container);

//     // render categories as chips below carousel (only categories list)
//     if (categories.length > 0) {
//       const catWrap = document.createElement("div");
//       catWrap.className = "lux-cats";
//       categories.forEach((c) => {
//         const a = document.createElement("a");
//         a.href = `https://www.africanmarkets.eu//store/single-category%20page/index.html?id=${encodeURIComponent(
//           c.id || c._id || ""
//         )}`;
//         a.style.display = "inline-flex";
//         a.style.alignItems = "center";
//         a.style.gap = "8px";
//         a.style.padding = "6px 10px";
//         a.style.borderRadius = "999px";
//         a.style.border = "1px solid rgba(0,0,0,0.04)";
//         a.style.background = "linear-gradient(180deg,#fff,#f7f7f7)";
//         a.innerHTML = `<img src="${escapeHtml(
//           c.categoryDisplay || ""
//         )}" style="width:28px;height:28px;object-fit:cover;border-radius:6px;" alt="${escapeHtml(
//           c.name || ""
//         )}" />
//                        <span style="font-weight:700;color:#222;font-size:13px">${escapeHtml(
//                          c.name || ""
//                        )}</span>`;
//         catWrap.appendChild(a);
//       });
//       mount.appendChild(catWrap);
//     }

//     // adjust position & save items
//     positionResults();
//     items = Array.from(hcarousel.querySelectorAll(".lux-card"));
//     activeIndex = -1;

//     // keyboard navigation inside carousel (arrow keys)
//     searchInput.focus();
//   }

//   // fetch with cancel and skeleton (skeleton shown as small placeholder cards)
//   async function doSearch(q) {
//     if (!q || !q.trim()) {
//       hideResults();
//       return;
//     }
//     lastQuery = q;
//     if (controller) controller.abort();
//     controller = new AbortController();

//     // show minimal skeleton carousel
//     mount.innerHTML = "";
//     const headerSk = document.createElement("div");
//     headerSk.className = "lux-results-header";
//     headerSk.innerHTML = `<div style="font-weight:700;">Searching <strong>${escapeHtml(
//       q
//     )}</strong></div>`;
//     mount.appendChild(headerSk);

//     const skContainer = document.createElement("div");
//     skContainer.className = "lux-hcarousel";
//     for (let i = 0; i < 5; i++) {
//       const sk = document.createElement("div");
//       sk.className = "lux-card";
//       sk.innerHTML = `<div class="lux-img" style="background:linear-gradient(90deg,#eee,#f7f7f7);height:140px"></div>
//                       <div class="lux-body">
//                         <div style="height:14px;width:70%;background:#e9e9e9;border-radius:6px;"></div>
//                         <div style="height:10px;width:50%;background:#f1f1f1;border-radius:6px;margin-top:8px;"></div>
//                         <div style="margin-top:auto;display:flex;justify-content:space-between;"><div style="height:12px;width:30%;background:#e9e9e9;border-radius:6px"></div><div style="height:12px;width:25%;background:#e9e9e9;border-radius:6px"></div></div>
//                       </div>`;
//       skContainer.appendChild(sk);
//     }
//     mount.appendChild(skContainer);
//     showResults();

//     const endpoint = `https://afrimart-backend-2lrr.onrender.com/api/v1/search/search?q=${encodeURIComponent(
//       q
//     )}`;
//     try {
//       const res = await fetch(endpoint, { signal: controller.signal });
//       if (!res.ok) throw new Error("Network error");
//       const data = await res.json();
//       if (lastQuery !== q) return; // stale
//       renderResults(data, q);
//     } catch (err) {
//       if (err.name === "AbortError") return;
//       console.error("Search error:", err);
//       mount.innerHTML = `<div class="lux-empty" style="color:#c0392b">Failed to load results</div>`;
//       showResults();
//     }
//   }

//   const debounced = debounce((v) => doSearch(v), 240);

//   // events
//   searchInput.addEventListener("input", (e) => {
//     const v = e.target.value.trim();
//     if (!v) {
//       hideResults();
//       return;
//     }
//     debounced(v);
//   });

//   searchForm.addEventListener("submit", (ev) => {
//     ev.preventDefault();
//     const v = searchInput.value.trim();
//     if (!v) return;
//     doSearch(v);
//     showResults();
//   });

//   // keyboard nav: left/right moves focus along product cards when results are shown
//   // searchInput.addEventListener("keydown", (ev) => {
//   //   if (ev.key === "Enter" || ev.code === "Enter") {
//   //     e.preventDefault();
//   //     e.stopPropagation();
//   //     return false; // extra guard
//   //   }
//   //   if (!wrapper.classList.contains("show-results") || !items.length) return;

//   //   if (ev.key === "ArrowRight") {
//   //     ev.preventDefault();
//   //     activeIndex = Math.min(activeIndex + 1, items.length - 1);
//   //     items[activeIndex].scrollIntoView({
//   //       inline: "center",
//   //       behavior: "smooth",
//   //     });
//   //     items[activeIndex].focus();
//   //   } else if (ev.key === "ArrowLeft") {
//   //     ev.preventDefault();
//   //     activeIndex = Math.max(activeIndex - 1, 0);
//   //     items[activeIndex].scrollIntoView({
//   //       inline: "center",
//   //       behavior: "smooth",
//   //     });
//   //     items[activeIndex].focus();
//   //   } else if (ev.key === "Escape") {
//   //     hideResults();
//   //   } else if (ev.key === "Enter") {
//   //     // if a card is active, navigate to its link
//   //     if (activeIndex >= 0 && items[activeIndex]) {
//   //       const a = items[activeIndex].querySelector("a");
//   //       if (a && a.href) window.location.href = a.href;
//   //     } else {
//   //       const q = searchInput.value.trim();
//   //       if (q)
//   //         window.location.href = `/search-results.html?q=${encodeURIComponent(
//   //           q
//   //         )}`;
//   //     }
//   //   }
//   // });

//   // keyboard nav: left/right moves focus along product cards when results are shown
//   searchInput.addEventListener("keydown", (ev) => {
//     const key = ev.key || ev.code;

//     // Always block Enter from submitting the form / doing a navigation by default
//     if (key === "Enter" || key === "NumpadEnter") {
//       ev.preventDefault();
//       ev.stopPropagation();

//       // If a product card is active, open that card's link.
//       // Otherwise: do nothing (Enter won't navigate anywhere or submit).
//       if (
//         wrapper.classList.contains("show-results") &&
//         items.length &&
//         activeIndex >= 0 &&
//         items[activeIndex]
//       ) {
//         const a = items[activeIndex].querySelector("a");
//         if (a && a.href) {
//           window.location.href = a.href;
//         }
//       }
//       return;
//     }

//     // If no visible results or no items, ignore arrow/Escape handling
//     if (!wrapper.classList.contains("show-results") || !items.length) return;

//     if (key === "ArrowRight") {
//       ev.preventDefault();
//       activeIndex = Math.min(activeIndex + 1, items.length - 1);
//       items[activeIndex].scrollIntoView({
//         inline: "center",
//         behavior: "smooth",
//       });
//       items[activeIndex].focus();
//     } else if (key === "ArrowLeft") {
//       ev.preventDefault();
//       activeIndex = Math.max(activeIndex - 1, 0);
//       items[activeIndex].scrollIntoView({
//         inline: "center",
//         behavior: "smooth",
//       });
//       items[activeIndex].focus();
//     } else if (key === "Escape") {
//       ev.preventDefault();
//       hideResults();
//     }
//   });

//   // Prevent the form from accidentally submitting when user presses Enter inside the search input.
//   // (This keeps Enter working in other inputs like textareas if you ever add them.)
//   // --- Option A: fully disable Enter on the search input (does nothing) ---

//   // click outside to close
//   document.addEventListener("click", (e) => {
//     if (!formBox.contains(e.target)) hideResults();
//   });

//   // focus -> show if content
//   searchInput.addEventListener("focus", () => {
//     if (searchInput.value.trim()) {
//       positionResults();
//       showResults();
//     }
//   });

//   // initial small positioning if already visible
//   setTimeout(() => {
//     if (wrapper.classList.contains("show-results")) positionResults();
//   }, 100);
// });

document.addEventListener("DOMContentLoaded", () => {
  // Find wrapper and form box; guard
  const wrapper = document.querySelector(".search-form-wrapper");
  const formBox = wrapper ? wrapper.querySelector(".search-form-box") : null;
  if (!wrapper || !formBox) {
    console.error(
      "Search wrapper (.search-form-wrapper) or .search-form-box not found."
    );
    return;
  }
  wrapper.classList.add("lux"); // scoping hook

  /* =========================
     Inject scoped CSS
     ========================= */
  const style = document.createElement("style");
  style.innerHTML = `
/* Scoped horizontal luxury search (lux-) */
.search-form-wrapper.lux .search-form-box { position: relative; z-index: 1400; }

/* Input styling */
.search-form-wrapper.lux .search-form .search-input {
  border-radius: 12px;
  padding: 12px 46px 12px 14px;
  font-size: 15px;
  border: 1px solid rgba(0,0,0,0.08);
  outline: none;
}

/* Results panel sits inside .search-form-box */
.search-form-wrapper.lux .search-results {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  right: auto;
  display: none;
  background: rgba(255,255,255,0.98);
  border-radius: 12px;
  box-shadow: 0 22px 60px rgba(12,15,20,0.16);
  padding: 12px;
  border: 1px solid rgba(0,0,0,0.06);
  max-height: 520px;
  overflow: visible;
  min-width: 320px;
}

/* results header inside results container */
.search-form-wrapper.lux .lux-results-header {
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:10px;
  padding: 8px 6px;
  margin-bottom: 8px;
  background: transparent;
}

/* carousel container: horizontal scroll / responsive columns
   --cols will be set by JS. gap is controlled by --gap */
.search-form-wrapper.lux .lux-hcarousel {
  display:flex;
  gap:var(--gap,14px);
  overflow-x:auto;
  overflow-y:hidden;
  padding: 6px;
  align-items:flex-start;
  -webkit-overflow-scrolling: touch;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  outline: none;
}

/* each card participates in snap */
.search-form-wrapper.lux .lux-card { 
  scroll-snap-align: center;
  min-width: unset;
  max-width: none;
  flex: 0 0 calc((100% - (var(--cols,6) - 1) * var(--gap,14px)) / var(--cols,6));
  height: 320px;
  background: #fff;
  border-radius: 12px;
  border: 1px solid rgba(0,0,0,0.04);
  display:flex;
  flex-direction:column;
  overflow:hidden;
  box-shadow: 0 8px 20px rgba(8,10,12,0.06);
  transition: transform .16s ease, box-shadow .16s ease;
  position: relative;
}

/* hover */
.search-form-wrapper.lux .lux-card:focus-within,
.search-form-wrapper.lux .lux-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 45px rgba(12,15,20,0.12);
}

/* image area */
.search-form-wrapper.lux .lux-card .lux-img {
  height: 48%;
  min-height: 140px;
  overflow:hidden;
  display:flex;
  align-items:center;
  justify-content:center;
  background: #fafafa;
  position:relative;
}
.search-form-wrapper.lux .lux-card .lux-img img {
  width:100%;
  height:100%;
  object-fit:cover;
  transition: transform .45s cubic-bezier(.2,.9,.2,1);
}
.search-form-wrapper.lux .lux-card:hover .lux-img img { transform: scale(1.06); }

/* price badge */
.search-form-wrapper.lux .lux-price-badge {
  position:absolute;
  top:8px;
  right:8px;
  background: linear-gradient(180deg,#fff8e6,#fff5d9);
  padding:6px 8px;
  border-radius:8px;
  font-weight:800;
  color:#b8860b;
  box-shadow: 0 6px 14px rgba(0,0,0,0.06);
  z-index:6;
}

/* card body */
.search-form-wrapper.lux .lux-card .lux-body {
  padding:10px 12px;
  display:flex;
  flex-direction:column;
  gap:6px;
  flex:1;
}
.search-form-wrapper.lux .lux-name {
  font-weight:700;
  font-size:14px;
  line-height:1.2;
  max-height:2.4em;
  overflow:hidden;
}
.search-form-wrapper.lux .lux-desc {
  font-size:13px;
  color:#6b6b6b;
  line-height:1.2;
  max-height:3.6em;
  overflow:hidden;
}
.search-form-wrapper.lux .lux-meta {
  margin-top:auto;
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:8px;
}
.search-form-wrapper.lux .lux-vendor { font-size:12px; color:#6b6b6b; }
.search-form-wrapper.lux .lux-price { font-weight:800; color:#b8860b; }

/* prev/next arrow controls overlay */
.search-form-wrapper.lux .lux-arrow {
  position:absolute;
  top:50%;
  transform:translateY(-50%);
  background: rgba(255,255,255,0.95);
  border-radius:999px;
  width:36px;
  height:36px;
  display:flex;
  align-items:center;
  justify-content:center;
  box-shadow: 0 8px 20px rgba(8,10,12,0.08);
  cursor:pointer;
  z-index:10;
  border: none;
}
.search-form-wrapper.lux .lux-arrow.lux-prev { left: -18px; }
.search-form-wrapper.lux .lux-arrow.lux-next { right: -18px; }

/* page dots */
.search-form-wrapper.lux .lux-dots { display:flex; gap:6px; justify-content:center; padding-top:8px; }
.search-form-wrapper.lux .lux-dot {
  width:8px; height:8px; border-radius:50%; background:rgba(0,0,0,0.12);
}
.search-form-wrapper.lux .lux-dot.active { background:rgba(0,0,0,0.38); }

/* category chips area */
.search-form-wrapper.lux .lux-cats { margin-top:10px; display:flex; gap:8px; flex-wrap:wrap; }

/* empty state */
.search-form-wrapper.lux .lux-empty { padding:12px; text-align:center; color:#6b6b6b; font-weight:700; }

/* responsive tweaks */
@media (max-width:767px) {
  .search-form-wrapper.lux .search-results {
    left: 6px;
    right: 6px;
    width: calc(100% - 12px);
  }
  .search-form-wrapper.lux .lux-card { height: 300px; }
  .search-form-wrapper.lux .lux-arrow.lux-prev { left: 4px; }
  .search-form-wrapper.lux .lux-arrow.lux-next { right: 4px; }
}

/* show toggle */
.search-form-wrapper.lux.show-results .search-results { display:block; }
`;
  document.head.appendChild(style);

  // Elements (we will ensure search-results is inside formBox)
  const searchInput = wrapper.querySelector(".search-input");
  const searchForm = wrapper.querySelector("#search-form");
  let searchResultsContainer = wrapper.querySelector(".search-results");
  const productListContainer = wrapper.querySelector(".product-list"); // optional existing container

  // If the search-results container isn't inside formBox, move / create it so it's directly under the input
  if (!searchResultsContainer || !formBox.contains(searchResultsContainer)) {
    if (searchResultsContainer) searchResultsContainer.remove();
    searchResultsContainer = document.createElement("div");
    searchResultsContainer.className = "search-results";
    formBox.appendChild(searchResultsContainer);
  } else {
    if (searchResultsContainer.parentElement !== formBox) {
      formBox.appendChild(searchResultsContainer);
    }
  }

  // Create a dedicated mount inside the results container (keeps original .product-list untouched)
  const mount = document.createElement("div");
  mount.className = "lux-mount";
  searchResultsContainer.innerHTML = ""; // clear any prior content
  searchResultsContainer.appendChild(mount);

  // Guard nodes
  if (!searchInput || !searchForm || !searchResultsContainer) {
    console.error("Search DOM nodes missing.");
    return;
  }

  // State
  let controller = null;
  let lastQuery = "";
  let items = []; // current rendered product nodes
  let activeIndex = -1;

  // Helpers
  const debounce = (fn, wait = 280) => {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  };
  function escapeHtml(s) {
    return (s || "")
      .toString()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  const highlight = (text, q) => {
    if (!q) return escapeHtml(text);
    const qq = q.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
    const re = new RegExp(`(${qq})`, "ig");
    return escapeHtml(text).replace(
      re,
      "<mark style='background:linear-gradient(90deg,#fff2c9,#ffe6a0); padding:2px; border-radius:3px'>$1</mark>"
    );
  };

  // Position results width to match input and anchor under input
  function positionResults() {
    const isMobile = window.matchMedia("(max-width:767px)").matches;
    const inputRect = searchInput.getBoundingClientRect();
    const baseRect = formBox.getBoundingClientRect();
    if (isMobile) {
      searchResultsContainer.style.left = "6px";
      searchResultsContainer.style.width = `calc(100% - 12px)`;
    } else {
      const left = Math.max(inputRect.left - baseRect.left, 6);
      const width = Math.min(inputRect.width, baseRect.width - left - 8);
      searchResultsContainer.style.left = `${left}px`;
      searchResultsContainer.style.width = `${width}px`;
    }
  }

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

  // UX: show/hide
  const showResults = () => {
    wrapper.classList.add("show-results");
    positionResults();
  };
  const hideResults = () => {
    wrapper.classList.remove("show-results");
    mount.innerHTML = "";
    lastQuery = "";
    items = [];
    activeIndex = -1;
  };

  // Layout helpers
  function computeColsForWidth(containerWidth) {
    if (containerWidth >= 1400) return 6;
    if (containerWidth >= 1200) return 5;
    if (containerWidth >= 1000) return 4;
    if (containerWidth >= 800) return 3;
    return 2; // small screens
  }

  function updateCarouselLayout(hcarousel) {
    const rect = searchResultsContainer.getBoundingClientRect();
    const cols = computeColsForWidth(rect.width || window.innerWidth);
    hcarousel.style.setProperty("--cols", cols);
    hcarousel.style.setProperty("--gap", "14px");
  }

  function makeArrow(direction, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `lux-arrow ${
      direction === "prev" ? "lux-prev" : "lux-next"
    }`;
    btn.setAttribute("aria-label", direction === "prev" ? "Previous" : "Next");
    btn.innerHTML = direction === "prev" ? "‹" : "›";
    btn.addEventListener("click", onClick);
    return btn;
  }

  function createDots(count) {
    const wrapper = document.createElement("div");
    wrapper.className = "lux-dots";
    const dots = [];
    for (let i = 0; i < count; i++) {
      const d = document.createElement("div");
      d.className = "lux-dot";
      d.dataset.idx = i;
      wrapper.appendChild(d);
      dots.push(d);
    }
    return { wrapper, dots };
  }

  function updateArrowsVisibility(hcarousel, prevBtn, nextBtn) {
    const overflow =
      hcarousel.scrollWidth > Math.ceil(hcarousel.clientWidth + 2);
    if (!overflow) {
      prevBtn.style.display = "none";
      nextBtn.style.display = "none";
    } else {
      prevBtn.style.display = "";
      nextBtn.style.display = "";
    }
  }

  function updateActiveDot(dots, activeIndex, colsPerPage) {
    if (!dots || !dots.length) return;
    const page = Math.floor(activeIndex / colsPerPage);
    dots.forEach((d, i) => d.classList.toggle("active", i === page));
  }

  // Render results
  function renderResults(data, query) {
    mount.innerHTML = "";
    const header = document.createElement("div");
    header.className = "lux-results-header";
    const totalProducts = Array.isArray(data.products)
      ? data.products.length
      : 0;
    header.innerHTML = `<div style="font-weight:700;">Results for <span style="color:#111">${escapeHtml(
      query
    )}</span></div>
                        <div style="font-size:13px;color:#6b6b6b;font-weight:600">${totalProducts} returned</div>`;
    const closeBtn = document.createElement("button");
    closeBtn.className = "lux-results-close";
    closeBtn.type = "button";
    closeBtn.textContent = "✕";
    closeBtn.style.marginLeft = "8px";
    closeBtn.addEventListener("click", hideResults);
    header.appendChild(closeBtn);
    mount.appendChild(header);

    const rawProducts = Array.isArray(data.products) ? data.products : [];
    const products = rawProducts.filter((p) => {
      return Boolean(
        p &&
          (p.categoryId ||
            p.category ||
            p.category_id ||
            (p.categories && p.categories.length))
      );
    });

    const categories = Array.isArray(data.categories) ? data.categories : [];

    if (products.length === 0 && categories.length === 0) {
      const empty = document.createElement("div");
      empty.className = "lux-empty";
      empty.textContent = `No results for "${query}"`;
      mount.appendChild(empty);
      return;
    }

    // container that holds arrows + carousel
    const container = document.createElement("div");
    container.style.position = "relative";
    container.style.padding = "4px 18px";

    const hcarousel = document.createElement("div");
    hcarousel.className = "lux-hcarousel";
    hcarousel.setAttribute("role", "list");
    hcarousel.tabIndex = -1;

    // build cards
    products.forEach((p, idx) => {
      const imageSrc =
        (p.file && p.file[0]) ||
        p.image ||
        "https://i.pinimg.com/474x/68/cb/f4/68cbf40113d88a2a6a63b937740a292f.jpg";
      const price = p.price || p.priceString || (p.meta && p.meta.price) || "";
      const vendor = p.brand || p.vendor || "";
      const desc = p.shortDescription || p.description || "";
      const link = `https://www.africanmarkets.eu//store/single%20product/single-product.html?id=${encodeURIComponent(
        p._id || ""
      )}`;

      const card = document.createElement("div");
      card.className = "lux-card";
      card.setAttribute("role", "listitem");
      card.dataset.index = idx;

      card.innerHTML = `
      <div class="lux-img">
        <a href="${escapeHtml(
          link
        )}" aria-hidden="true"><img loading="lazy" src="${escapeHtml(
        imageSrc
      )}" alt="${escapeHtml(p.name || "product")}" /></a>
        ${
          price ? `<div class="lux-price-badge">${escapeHtml(price)}</div>` : ""
        }
      </div>
      <div class="lux-body">
        <a class="lux-name" href="${escapeHtml(link)}">${highlight(
        p.name || "Untitled product",
        query
      )}</a>
        <div class="lux-desc">${escapeHtml(
          desc ? (desc.length > 120 ? desc.slice(0, 117) + "..." : desc) : ""
        )}</div>
        <div class="lux-meta">
          <div class="lux-vendor">${escapeHtml(vendor)}</div>
          <div class="lux-price">${price ? escapeHtml(price) : ""}</div>
        </div>
      </div>
    `;

      card.addEventListener("click", (ev) => {
        if (ev.target.closest("a")) return;
        window.location.href = link;
      });

      hcarousel.appendChild(card);
    });

    // arrows (page scroll)
    const prev = makeArrow("prev", () => {
      const pageWidth = Math.round(hcarousel.clientWidth * 0.9);
      hcarousel.scrollBy({ left: -pageWidth, behavior: "smooth" });
    });
    const next = makeArrow("next", () => {
      const pageWidth = Math.round(hcarousel.clientWidth * 0.9);
      hcarousel.scrollBy({ left: pageWidth, behavior: "smooth" });
    });

    container.appendChild(prev);
    container.appendChild(hcarousel);
    container.appendChild(next);
    mount.appendChild(container);

    // categories chips
    if (categories.length > 0) {
      const catWrap = document.createElement("div");
      catWrap.className = "lux-cats";
      categories.forEach((c) => {
        const a = document.createElement("a");
        a.href = `https://www.africanmarkets.eu//store/single-category%20page/index.html?id=${encodeURIComponent(
          c.id || c._id || ""
        )}`;
        a.style.display = "inline-flex";
        a.style.alignItems = "center";
        a.style.gap = "8px";
        a.style.padding = "6px 10px";
        a.style.borderRadius = "999px";
        a.style.border = "1px solid rgba(0,0,0,0.04)";
        a.style.background = "linear-gradient(180deg,#fff,#f7f7f7)";
        a.innerHTML = `<img src="${escapeHtml(
          c.categoryDisplay || ""
        )}" style="width:28px;height:28px;object-fit:cover;border-radius:6px;" alt="${escapeHtml(
          c.name || ""
        )}" />
                       <span style="font-weight:700;color:#222;font-size:13px">${escapeHtml(
                         c.name || ""
                       )}</span>`;
        catWrap.appendChild(a);
      });
      mount.appendChild(catWrap);
    }

    // helper: layout + arrows visibility
    updateCarouselLayout(hcarousel);
    updateArrowsVisibility(hcarousel, prev, next);

    // page dots
    const cols =
      parseInt(getComputedStyle(hcarousel).getPropertyValue("--cols")) ||
      computeColsForWidth(searchResultsContainer.getBoundingClientRect().width);
    const itemsPerPage = cols;
    const pages = Math.max(1, Math.ceil(products.length / itemsPerPage));
    const { wrapper: dotsWrap, dots } = createDots(pages);
    mount.appendChild(dotsWrap);

    // scroll handler to update dot + arrow visibility
    let activeIndexLocal = 0;
    function onScroll() {
      const cards = hcarousel.querySelectorAll(".lux-card");
      if (!cards.length) return;
      const center = hcarousel.scrollLeft + hcarousel.clientWidth / 2;
      let closest = 0;
      let closestDiff = Infinity;
      cards.forEach((c, i) => {
        const cCenter = c.offsetLeft + c.clientWidth / 2;
        const diff = Math.abs(cCenter - center);
        if (diff < closestDiff) {
          closestDiff = diff;
          closest = i;
        }
      });
      activeIndexLocal = closest;
      updateActiveDot(dots, activeIndexLocal, itemsPerPage);
      updateArrowsVisibility(hcarousel, prev, next);
    }
    hcarousel.addEventListener("scroll", debounce(onScroll, 80), {
      passive: true,
    });

    // clicking dots jumps to page
    dots.forEach((d, i) => {
      d.addEventListener("click", () => {
        const pageWidth = Math.round(hcarousel.clientWidth * 0.9);
        hcarousel.scrollTo({ left: i * pageWidth, behavior: "smooth" });
      });
    });

    // initial state
    onScroll();

    // save global items reference for keyboard nav
    items = Array.from(hcarousel.querySelectorAll(".lux-card"));
    activeIndex = -1;

    // watch resize - recompute columns and arrows
    const resizeObserver = new ResizeObserver(() => {
      updateCarouselLayout(hcarousel);
      setTimeout(() => updateArrowsVisibility(hcarousel, prev, next), 60);
    });
    resizeObserver.observe(searchResultsContainer);

    // when results are shown, focus input
    positionResults();
    showResults();
  }

  // fetch with cancel and skeleton (skeleton shown as small placeholder cards)
  async function doSearch(q) {
    if (!q || !q.trim()) {
      hideResults();
      return;
    }
    lastQuery = q;
    if (controller) controller.abort();
    controller = new AbortController();

    // show minimal skeleton carousel
    mount.innerHTML = "";
    const headerSk = document.createElement("div");
    headerSk.className = "lux-results-header";
    headerSk.innerHTML = `<div style="font-weight:700;">Searching <strong>${escapeHtml(
      q
    )}</strong></div>`;
    mount.appendChild(headerSk);

    const skContainer = document.createElement("div");
    skContainer.className = "lux-hcarousel";
    for (let i = 0; i < 5; i++) {
      const sk = document.createElement("div");
      sk.className = "lux-card";
      sk.innerHTML = `<div class="lux-img" style="background:linear-gradient(90deg,#eee,#f7f7f7);height:140px"></div>
                      <div class="lux-body">
                        <div style="height:14px;width:70%;background:#e9e9e9;border-radius:6px;"></div>
                        <div style="height:10px;width:50%;background:#f1f1f1;border-radius:6px;margin-top:8px;"></div>
                        <div style="margin-top:auto;display:flex;justify-content:space-between;"><div style="height:12px;width:30%;background:#e9e9e9;border-radius:6px"></div><div style="height:12px;width:25%;background:#e9e9e9;border-radius:6px"></div></div>
                      </div>`;
      skContainer.appendChild(sk);
    }
    mount.appendChild(skContainer);
    showResults();

    const endpoint = `https://afrimart-backend-2lrr.onrender.com/api/v1/search/search?q=${encodeURIComponent(
      q
    )}`;
    try {
      const res = await fetch(endpoint, { signal: controller.signal });
      if (!res.ok) throw new Error("Network error");
      const data = await res.json();
      if (lastQuery !== q) return; // stale
      renderResults(data, q);
    } catch (err) {
      if (err.name === "AbortError") return;
      console.error("Search error:", err);
      mount.innerHTML = `<div class="lux-empty" style="color:#c0392b">Failed to load results</div>`;
      showResults();
    }
  }

  const debounced = debounce((v) => doSearch(v), 240);

  // events
  searchInput.addEventListener("input", (e) => {
    const v = e.target.value.trim();
    if (!v) {
      hideResults();
      return;
    }
    debounced(v);
  });

  searchForm.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const v = searchInput.value.trim();
    if (!v) return;
    doSearch(v);
    showResults();
  });

  // keyboard nav: left/right moves focus along product cards when results are shown
  searchInput.addEventListener("keydown", (ev) => {
    const key = ev.key || ev.code;

    // Always block Enter from submitting the form / doing a navigation by default
    if (key === "Enter" || key === "NumpadEnter") {
      ev.preventDefault();
      ev.stopPropagation();

      // If a product card is active, open that card's link.
      if (
        wrapper.classList.contains("show-results") &&
        items.length &&
        activeIndex >= 0 &&
        items[activeIndex]
      ) {
        const a = items[activeIndex].querySelector("a");
        if (a && a.href) {
          window.location.href = a.href;
        }
      }
      return;
    }

    if (!wrapper.classList.contains("show-results") || !items.length) return;

    if (key === "ArrowRight") {
      ev.preventDefault();
      activeIndex = Math.min(activeIndex + 1, items.length - 1);
      items[activeIndex].scrollIntoView({
        inline: "center",
        behavior: "smooth",
      });
      items[activeIndex].focus();
    } else if (key === "ArrowLeft") {
      ev.preventDefault();
      activeIndex = Math.max(activeIndex - 1, 0);
      items[activeIndex].scrollIntoView({
        inline: "center",
        behavior: "smooth",
      });
      items[activeIndex].focus();
    } else if (key === "Escape") {
      ev.preventDefault();
      hideResults();
    }
  });

  // Prevent click outside to close
  document.addEventListener("click", (e) => {
    if (!formBox.contains(e.target)) hideResults();
  });

  // focus -> show if content
  searchInput.addEventListener("focus", () => {
    if (searchInput.value.trim()) {
      positionResults();
      showResults();
    }
  });

  // initial small positioning if already visible
  setTimeout(() => {
    if (wrapper.classList.contains("show-results")) positionResults();
  }, 100);
});
