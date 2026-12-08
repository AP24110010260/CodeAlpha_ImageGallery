const images = [
    {
        title: "Mountain Escape",
        category: "nature",
        url: "assets/images/mountain.jpg"
    },
    {
        title: "Into the Forest",
        category: "nature",
        url: "assets/images/forest.jpg"
    },
    {
        title: "Ocean Dreams",
        category: "nature",
        url: "assets/images/ocean.jpg"
    },
    {
        title: "Modern Architecture",
        category: "architecture",
        url: "assets/images/modern-architecture.jpg"
    },
    {
        title: "Urban Geometry",
        category: "architecture",
        url: "assets/images/urban-geometry.jpg"
    },
    {
        title: "City Lights",
        category: "architecture",
        url: "assets/images/city.jpg"
    },
    {
        title: "Desert Journey",
        category: "travel",
        url: "assets/images/desert.jpg"
    },
    {
        title: "Coastal Adventure",
        category: "travel",
        url: "assets/images/coastal.jpg"
    },
    {
        title: "Alpine Journey",
        category: "travel",
        url: "assets/images/alpine.jpg"
    },
    {
        "title": "Waterfall Serenity",
        "category": "nature",
        "url": "assets/images/waterfall.jpg"
    },
    {
        "title": "Golden Sunrise",
        "category": "nature",
        "url": "assets/images/sunrise.jpg"
    },
    {
        "title": "Creative Workspace",
        "category": "architecture",
        "url": "assets/images/workspace.jpg"
    },
    {
        "title": "Contemporary Spaces",
        "category": "architecture",
        "url": "assets/images/contemporary.jpg"
    },
    {
        "title": "Open Landscapes",
        "category": "travel",
        "url": "assets/images/landscape.jpg"
    },
    {
        "title": "Scenic Escape",
        "category": "travel",
        "url": "assets/images/destination.jpg"
    }
];

const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const imageCaption = document.getElementById("imageCaption");
const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const imageCounter = document.createElement("div");
imageCounter.id = "imageCounter";
lightbox.appendChild(imageCounter);

let currentImages = [...images];
let currentIndex = 0;
let currentCategory = "all";
let searchTerm = "";
let showFavorites = false;

const searchInput = document.getElementById("gallerySearch");
const favoritesToggle = document.getElementById("favoritesToggle");
const favoriteCount = document.getElementById("favoriteCount");
const resultsCount = document.getElementById("resultsCount");

let favoriteIds = new Set(
    JSON.parse(localStorage.getItem("visualVaultFavorites") || "[]")
);

function displayImages(category = currentCategory) {
    currentCategory = category;

    currentImages = images.filter(image => {
        const matchesCategory =
            category === "all" || image.category === category;

        const matchesSearch =
            image.title.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesFavorite =
            !showFavorites || favoriteIds.has(image.title);

        return matchesCategory && matchesSearch && matchesFavorite;
    });

    galleryGrid.innerHTML = "";

    currentImages.forEach((image, index) => {
        const card = document.createElement("div");
        card.className = "gallery-card";

        const img = document.createElement("img");
        img.src = image.url;
        img.alt = image.title;
        img.loading = "lazy";

        const info = document.createElement("div");
        info.className = "card-info";

        const title = document.createElement("h3");
        title.textContent = image.title;

        const categoryText = document.createElement("p");
        categoryText.textContent = image.category;

        info.append(title, categoryText);

        const favoriteBtn = document.createElement("button");
        favoriteBtn.className = "favorite-btn";
        favoriteBtn.textContent =
            favoriteIds.has(image.title) ? "♥" : "♡";

        favoriteBtn.classList.toggle(
            "is-favorite", favoriteIds.has(image.title)
        );

        favoriteBtn.setAttribute("aria-label",
            favoriteIds.has(image.title)
                ? "Remove from favorites"
                : "Add to favorites"
        );

        favoriteBtn.addEventListener("click", event => {
            event.stopPropagation();
            toggleFavorite(image.title);
        });

        card.append(img, info, favoriteBtn);

        card.addEventListener("click", () => {
            openLightbox(index);
        });

        galleryGrid.appendChild(card);
    });

    favoriteCount.textContent = favoriteIds.size;

    resultsCount.textContent =
        `${currentImages.length} photographs found`;

    if (typeof observeGalleryCards === "function") {
        observeGalleryCards();
    }
}

function toggleFavorite(title) {
    if (favoriteIds.has(title)) {
        favoriteIds.delete(title);
    } else {
        favoriteIds.add(title);
    }

    localStorage.setItem(
        "visualVaultFavorites",
        JSON.stringify([...favoriteIds])
    );

    displayImages();
}
function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("show");
    document.body.style.overflow = "hidden";
}

function updateLightbox() {
    const image = currentImages[currentIndex];

    lightboxImage.src = image.url;
    lightboxImage.alt = image.title;

    imageCaption.textContent =
        `${image.title}  |  ${image.category.toUpperCase()}`;

    imageCounter.textContent =
        `${String(currentIndex + 1).padStart(2, "0")} / ${String(currentImages.length).padStart(2, "0")}`;
}

function nextImage() {
    currentIndex = (currentIndex + 1) % currentImages.length;
    updateLightbox();
}

function previousImage() {
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    updateLightbox();
}

function closeLightbox() {
    lightbox.classList.remove("show");
    document.body.style.overflow = "";
}

searchInput.addEventListener("input", event => {
    searchTerm = event.target.value.trim();
    displayImages();
});

favoritesToggle.addEventListener("click", () => {
    showFavorites = !showFavorites;
    favoritesToggle.classList.toggle("active", showFavorites);
    displayImages();
});

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        displayImages(button.dataset.filter);
    });
});

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", previousImage);
closeBtn.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") nextImage();
    if (event.key === "ArrowLeft") previousImage();
});


const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

function observeGalleryCards() {
    document.querySelectorAll(".gallery-card:not([data-reveal])")
        .forEach(card => {
            card.dataset.reveal = "true";
            revealObserver.observe(card);
        });
}

const galleryObserver = new MutationObserver(observeGalleryCards);

galleryObserver.observe(galleryGrid, {
    childList: true
});

observeGalleryCards();

displayImages();
