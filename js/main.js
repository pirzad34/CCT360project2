
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.

const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
function priceLabel(price) {
    if (price === 0) {
        return "Free";
    } else if (price < 5) {
        return "Under $5";
    }
    return "" + price;
}
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
function cardHTML(t) {
    return `
    <div class="col-6 lg:col-3">
        <div class="card h-100">
            <div class="card-body d-flex flex-column">
                <img src = "${t.image}" alt="Portfolio logo" width="100">
                <h3 class="card-title">${t.title}</h3>
                <p>${t.category} · ${priceLabel(t.price)}</p>
                <button type="button" class="btn-solid theme-primary mt-auto save-btn"
                data-id="${t.id}" aria-pressed="false">Save</button>
            </div>
        </div>
    </div>`;
}
// - Draw the cards into #tourList with map and join.
const projectList = document.querySelector("#projectList");

projectList.innerHTML = items.map(cardHTML).join("");
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
const savedIds = [];
const savedCount = document.querySelector("#savedCount");

projectList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;
    
    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);
    
    if (isSaved) {
        savedIds.push(id);
    } else {
        savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedCount.textContent = savedIds.length;
});




