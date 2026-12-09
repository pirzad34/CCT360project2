const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});

// Display project description in HTML cards
function projectLabel(description) {
    return "" + description;
}

// Return HTML card rendered for each project object
function cardHTML(t) {
    return `
    <div class="col-6 lg:col-3">
        <div class="card h-100">
            <div class="card-body d-flex flex-column">
                <img src = "${t.image}" alt="Project image" width="100">
                <h3 class="card-title">${t.title}</h3>
                <p>${t.category} · ${projectLabel(t.description)} · ${t.month} ${t.year}</p>
                <div class="d-flex gap-2 mt-auto">
                    <button type="button" class="btn-solid theme-primary mt-auto save-btn"
                    data-id="${t.id}" aria-pressed="false">Save</button>
                    <button type="button" id="noteBtn" class="btn-subtle theme-secondary" aria-controls="note" aria-expanded="true">Details</button>
                </div>
            </div>
        </div>
    </div>`;
}

const projectList = document.querySelector("#projectList");

projectList.innerHTML = items.map(cardHTML).join("");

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



