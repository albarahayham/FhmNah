// courses-table.js
// Controls the fancy search toggle animation + filters table rows
document.addEventListener("DOMContentLoaded", function () {
  const wrap = document.querySelector(".ct-search-wrap");
  const toggle = document.getElementById("ct-search-toggle");
  const form = document.getElementById("ct-search-form");
  const input = document.getElementById("ct-search-input");
  const tbody = document.getElementById("ct-tbody");
  const rows = Array.from(tbody.querySelectorAll("tr"));

  if (!wrap || !toggle || !form || !input) return;

  let open = false;

  // open animation
  function openSearch() {
    wrap.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    input.focus();
    open = true;
  }

  // close animation
  function closeSearch() {
    wrap.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    input.value = "";
    open = false;
  }

  // filter function
  function applyFilter(q) {
    const text = (q || "").trim().toLowerCase();
    if (!text) {
      rows.forEach(r => r.style.display = "");
      return;
    }
    rows.forEach(r => {
      const rowText = r.innerText.toLowerCase();
      // check if row matches (course title, subtitle, level, format)
      if (rowText.includes(text)) {
        r.style.display = "";
      } else {
        r.style.display = "none";
      }
    });
  }

  // toggle on click:
  toggle.addEventListener("click", function (e) {
    e.preventDefault();
    if (!open) {
      openSearch();
    } else {
      // if open and user clicks Search again -> perform search then close
      const q = input.value.trim();
      applyFilter(q);
      // little delay to let user notice results, then collapse
      setTimeout(() => {
        closeSearch();
      }, 350);
    }
  });

  // submit (Enter) inside input -> perform search and collapse
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const q = input.value.trim();
    applyFilter(q);
    // close after short pause
    setTimeout(() => {
      closeSearch();
    }, 350);
  });

  // live filter as user types (optional: comment out if you only want submit)
  input.addEventListener("input", function () {
    const q = input.value.trim();
    applyFilter(q);
  });

  // clicking outside of search should close if open
  document.addEventListener("click", function (e) {
    if (!open) return;
    if (!wrap.contains(e.target)) {
      // collapse but keep current filter active
      closeSearch();
    }
  });

  // Esc to clear & close
  input.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      input.value = "";
      applyFilter("");
      closeSearch();
      toggle.focus();
    }
  });
});
