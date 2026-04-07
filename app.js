const shell = document.querySelector(".manual-shell");
const pages = Array.from(document.querySelectorAll(".manual-page"));
const tocItems = Array.from(document.querySelectorAll(".toc-item"));
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const pageIndicator = document.getElementById("page-indicator");
const progressFill = document.getElementById("progress-fill");
const toggleModeBtn = document.getElementById("toggle-mode-btn");
const openTocBtn = document.getElementById("open-toc-btn");
const tocPanel = document.getElementById("toc-panel");

let currentPage = 0;
let compactMode = false;

function updateControls() {
  pageIndicator.textContent = `Page ${currentPage + 1} of ${pages.length}`;
  progressFill.style.width = `${((currentPage + 1) / pages.length) * 100}%`;
  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage === pages.length - 1;

  tocItems.forEach((item, index) => {
    item.classList.toggle("toc-active", index === currentPage);
  });
}

function showPage(nextIndex) {
  if (nextIndex < 0 || nextIndex >= pages.length || nextIndex === currentPage) {
    return;
  }

  const current = pages[currentPage];
  const next = pages[nextIndex];

  current.classList.remove("page-active");
  current.classList.add("page-leaving");

  window.setTimeout(() => {
    current.classList.remove("page-leaving");
  }, 260);

  next.classList.add("page-active");
  currentPage = nextIndex;
  updateControls();
}

function goToPage(index) {
  if (index === currentPage) {
    return;
  }

  pages.forEach((page, pageIndex) => {
    page.classList.toggle("page-active", pageIndex === index);
    page.classList.remove("page-leaving");
  });

  currentPage = index;
  updateControls();
}

prevBtn.addEventListener("click", () => showPage(currentPage - 1));
nextBtn.addEventListener("click", () => showPage(currentPage + 1));

tocItems.forEach((item) => {
  item.addEventListener("click", () => {
    goToPage(Number(item.dataset.page));
    if (window.innerWidth <= 1180) {
      tocPanel.style.display = "none";
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    showPage(currentPage + 1);
  }
  if (event.key === "ArrowLeft") {
    showPage(currentPage - 1);
  }
});

toggleModeBtn.addEventListener("click", () => {
  compactMode = !compactMode;
  shell.classList.toggle("compact-mode", compactMode);
  toggleModeBtn.textContent = compactMode ? "Reader View" : "Flip View";
});

openTocBtn.addEventListener("click", () => {
  const currentDisplay = window.getComputedStyle(tocPanel).display;
  if (window.innerWidth <= 1180) {
    tocPanel.style.display = currentDisplay === "none" ? "flex" : "none";
  }
});

window.manualBookApi = {
  next: () => showPage(currentPage + 1),
  prev: () => showPage(currentPage - 1),
  goTo: (index) => goToPage(index),
  current: () => currentPage,
  total: () => pages.length,
};

updateControls();
