const images = [
    {
        title: "Mountain Escape",
        category: "nature",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000"
    },
    {
        title: "Into the Forest",
        category: "nature",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1000"
    },
    {
        title: "Ocean Dreams",
        category: "nature",
        url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1000"
    },
    {
        title: "Modern Architecture",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000"
    },
    {
        title: "Urban Geometry",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000"
    },
    {
        title: "City Lights",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000"
    },
    {
        title: "Desert Journey",
        category: "travel",
        url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1000"
    },
    {
        title: "Coastal Adventure",
        category: "travel",
        url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1000"
    },
    {
        title: "Alpine Journey",
        category: "travel",
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000"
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

let currentImages = [...images];
let currentIndex = 0;

function displayImages(category = "all") {
    currentImages = category === "all"
        ? [...images]
        : images.filter(image => image.category === category);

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
        card.append(img, info);

        card.addEventListener("click", () => {
            openLightbox(index);
        });

        galleryGrid.appendChild(card);
    });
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
    imageCaption.textContent = image.title;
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

displayImages();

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
