// Campus Cafe menu, Labs 7 and 8.

// Part B: Change the page heading.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Favourites";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Show or hide the welcome note.
noteBtn.addEventListener("click", function () {
  note.classList.toggle("d-none");
  if (note.classList.contains("d-none")) {
    noteBtn.textContent = "Show note";
    noteBtn.setAttribute("aria-expanded", "false");
  } else {
    noteBtn.textContent = "Hide note";
    noteBtn.setAttribute("aria-expanded", "true");
  }
});

const themeBtn = document.querySelector("#themeBtn");
const page = document.querySelector("html");

// Switch the page between light and dark mode.
themeBtn.addEventListener("click", function () {
  if (page.getAttribute("data-bs-theme") === "light") {
    page.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute("aria-pressed", "true");
  } else {
    page.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
    themeBtn.setAttribute("aria-pressed", "false");
  }
});

// Part C: Return the price label for a menu item.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}

// Make the HTML for one menu card.
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5">${item.title}</h2>
          <p>${item.category}</p>
          <p>${priceLabel(item.price)}</p>
          <button type="button" class="btn-solid theme-primary save-btn"
            data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </div>
    </div>
  `;
}

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");

// Draw all the cards from the array, not from hard-coded HTML.
tourList.innerHTML = items.map(cardHTML).join("");
count.textContent = `${items.length} items on the menu`;

// One listener handles the Save buttons in every card.
tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");
  if (button) {
    button.classList.toggle("is-saved");
    if (button.classList.contains("is-saved")) {
      button.textContent = "Saved";
      button.setAttribute("aria-pressed", "true");
    } else {
      button.textContent = "Save";
      button.setAttribute("aria-pressed", "false");
    }
    savedCount.textContent = tourList.querySelectorAll(".save-btn.is-saved").length;
  }
});
