// EMAILJS CONNECTION

emailjs.init({
    publicKey: "8WhOk6apaeMVykyDp"
});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const formMessage = document.getElementById("formMessage");

    formMessage.textContent = "Sending your message...";

    try {

        await emailjs.sendForm(
            "service_k1kudlr",
            "template_3f9si0g",
            contactForm
        );

        formMessage.textContent =
            "Thank you! Your message has been sent successfully.";

        contactForm.reset();

    } catch (error) {

        formMessage.textContent =
            "Message could not be sent. Please try again.";

        console.error("EmailJS Error:", error);

    }

});
// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".work-card, .about-visual, .about-content, .contact-heading, .contact-container"
);

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show-on-scroll");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    revealObserver.observe(element);
});
// CLICKABLE PORTFOLIO CATEGORIES

const categoryCards = document.querySelectorAll(".category-card");
const categoryGrid = document.querySelector(".category-grid");
const portfolioGalleries = document.getElementById("portfolioGalleries");
const galleryTitle = document.getElementById("galleryTitle");
const galleryContent = document.getElementById("galleryContent");
const galleryBack = document.getElementById("galleryBack");

let currentMainCategory = null;
let currentSubcategory = null;

const portfolioData = {

    branding: {
        title: "Brand Identity",
        subcategories: [
            {
    title: "Logo Design",
    images: [
        { src: "images/logos/logo (1).png", name: "Logo 01" },
        { src: "images/logos/logo (2).png", name: "Logo 02" },
        { src: "images/logos/logo (3).png", name: "Logo 03" },
        { src: "images/logos/logo (4).png", name: "Logo 04" },
        { src: "images/logos/logo (5).png", name: "Logo 05" },
        { src: "images/logos/logo (6).png", name: "Logo 06" },
        { src: "images/logos/logo (7).png", name: "Logo 07" },
        { src: "images/logos/logo (8).png", name: "Logo 08" },
        { src: "images/logos/logo (9).png", name: "Logo 09" },
        { src: "images/logos/logo (10).png", name: "Logo 10" },
        { src: "images/logos/logo (11).png", name: "Logo 11" },
        { src: "images/logos/logo (12).png", name: "Logo 12" },
        { src: "images/logos/logo (13).png", name: "Logo 13" },
        { src: "images/logos/logo (14).png", name: "Logo 14" },
        { src: "images/logos/logo (15).png", name: "Logo 15" },
        { src: "images/logos/logo (16).png", name: "Logo 16" },
        { src: "images/logos/logo (17).png", name: "Logo 17" },
        { src: "images/logos/logo (18).png", name: "Logo 18" },
        { src: "images/logos/logo (19).png", name: "Logo 19" },
        { src: "images/logos/logo (20).png", name: "Logo 20" },
        { src: "images/logos/logo (21).png", name: "Logo 21" },
        { src: "images/logos/logo (22).png", name: "Logo 22" },
        { src: "images/logos/logo (23).png", name: "Logo 23" },
        { src: "images/logos/logo (24).png", name: "Logo 24" },
        { src: "images/logos/logo (25).png", name: "Logo 25" },
        { src: "images/logos/logo (26).png", name: "Logo 26" },
        { src: "images/logos/logo (27).png", name: "Logo 27" },
        { src: "images/logos/logo (28).png", name: "Logo 28" },
        { src: "images/logos/logo (29).png", name: "Logo 29" }
    ]
},
           {
    title: "Business Card Design",
    images: [
        { src: "images/business cards/logo (2).png", name: "Business Card 01" },
        { src: "images/business cards/logo (3).png", name: "Business Card 02" },
        { src: "images/business cards/logo (4).png", name: "Business Card 03" },
        { src: "images/business cards/logo (5).png", name: "Business Card 04" },
        { src: "images/business cards/logo (6).png", name: "Business Card 05" },
        { src: "images/business cards/logo (7).png", name: "Business Card 06" },
        { src: "images/business cards/logo (8).png", name: "Business Card 07" }
    ]
},
        ]
    },

    marketing: {
        title: "Marketing Design",
        subcategories: [
           {
    title: "Poster Design",
    images: [
        { src: "images/posters/poster (1).png", name: "Poster 01" },
        { src: "images/posters/poster (2).png", name: "Poster 02" },
        { src: "images/posters/poster (3).png", name: "Poster 03" },
        { src: "images/posters/poster (4).png", name: "Poster 04" },
        { src: "images/posters/poster (5).png", name: "Poster 05" },
        { src: "images/posters/poster (6).png", name: "Poster 06" },
        { src: "images/posters/poster (7).png", name: "Poster 07" },
        { src: "images/posters/poster (8).png", name: "Poster 08" },
        { src: "images/posters/poster (9).png", name: "Poster 09" }
    ]
},
            {
    title: "Banner Design",
    images: [
        { src: "images/banners/banner (1).png", name: "Banner 01" },
        { src: "images/banners/banner (2).png", name: "Banner 02" },
        { src: "images/banners/banner (3).png", name: "Banner 03" }
    ]
},
            {
                title: "Magazine Cover Design",
                images: [
                    { src: "images/magazine.png", name: "Lumina Magazine Cover" },
                    { src: "images/magazine2.png", name: "Vanta Magazine Cover" }
                ]
            },
            {
    title: "Presentation Design",
    images: [
        { src: "images/presentations/Logo (1).png", name: "Presentation Slide 01" },
        { src: "images/presentations/Logo (2).png", name: "Presentation Slide 02" },
        { src: "images/presentations/Logo (3).png", name: "Presentation Slide 03" },
        { src: "images/presentations/Logo (4).png", name: "Presentation Slide 04" },
        { src: "images/presentations/Logo (5).png", name: "Presentation Slide 05" },
        { src: "images/presentations/Logo (6).png", name: "Presentation Slide 06" },
        { src: "images/presentations/Logo (7).png", name: "Presentation Slide 07" },
        { src: "images/presentations/Logo (8).png", name: "Presentation Slide 08" },
        { src: "images/presentations/Logo (9).png", name: "Presentation Slide 09" },
        { src: "images/presentations/Logo (10).png", name: "Presentation Slide 10" },
        { src: "images/presentations/Logo (11).png", name: "Presentation Slide 11" },
        { src: "images/presentations/Logo (12).png", name: "Presentation Slide 12" },
        { src: "images/presentations/Logo (13).png", name: "Presentation Slide 13" },
        { src: "images/presentations/Logo (14).png", name: "Presentation Slide 14" }
    ]
},
        ]
    },

    print: {
        title: "Print & Invitation",
        subcategories: [
            {
    title: "Wedding Card Design",
    images: [
        { src: "images/wedding-cards/card (1).png", name: "Wedding Card 01" },
        { src: "images/wedding-cards/card (2).png", name: "Wedding Card 02" }
    ]
},
            {
    title: "Invitation Card Design",
    images: [
        { src: "images/invitation cards/card (1).png", name: "Invitation Card 01" },
        { src: "images/invitation cards/card (2).png", name: "Invitation Card 02" },
        { src: "images/invitation cards/card (3).png", name: "Invitation Card 03" },
        { src: "images/invitation cards/card (4).png", name: "Invitation Card 04" },
        { src: "images/invitation cards/card (5).png", name: "Invitation Card 05" },
        { src: "images/invitation cards/card (6).png", name: "Invitation Card 06" }
    ]
},
        ]
    },

    video: {
        title: "Video & Ads",
        subcategories: [
            {
    title: "UGC Ad Videos",
    images: [
        { src: "images/videos/video (2).mp4", name: "UGC Video 02" },
        { src: "images/videos/video (3).mp4", name: "UGC Video 03" },
        { src: "images/videos/video (4).mp4", name: "UGC Video 04" },
        { src: "images/videos/video (5).mp4", name: "UGC Video 05" },
        { src: "images/videos/video (6).mp4", name: "UGC Video 06" }
    ]
}
        ]
    },

    website: {
    title: "Website UI Design",
    subcategories: [
        {
            title: "Website Designs",
            images: [
                { src: "images/website/website (1).png", name: "Website (1)" },
                { src: "images/website/website (2).png", name: "Website (2)" },
                { src: "images/website/website (3).png", name: "Website (3)" },
                { src: "images/website/website (4).png", name: "Website (4)" },
                { src: "images/website/website (5).png", name: "Website (5)" }
            ]
        },
       {
    title: "Website Interfaces",
    images: [
        { src: "images/website-interface/interface (1).png", name: "Interface (1)" },
        { src: "images/website-interface/interface (2).png", name: "Interface (2)" },
        { src: "images/website-interface/interface (3).png", name: "Interface (3)" }
    ]
}
    ]
},

    product: {
        title: "Product & Packaging",
        subcategories: [
            {
    title: "Packaging Design",
    images: [
        { src: "images/packaging/packaging (1).png", name: "Packaging 01" },
        { src: "images/packaging/packaging (2).png", name: "Packaging 02" },
        { src: "images/packaging/packaging (3).png", name: "Packaging 03" },
        { src: "images/packaging/packaging (4).png", name: "Packaging 04" },
        { src: "images/packaging/packaging (5).png", name: "Packaging 05" },
        { src: "images/packaging/packaging (6).png", name: "Packaging 06" },
        { src: "images/packaging/packaging (7).png", name: "Packaging 07" },
        { src: "images/packaging/packaging (8).png", name: "Packaging 08" },
        { src: "images/packaging/packaging (9).png", name: "Packaging 09" },
        { src: "images/packaging/packaging (10).png", name: "Packaging 10" },
        { src: "images/packaging/packaging (11).png", name: "Packaging 11" },
        { src: "images/packaging/packaging (12).png", name: "Packaging 12" }
    ]
},
           {
    title: "T-shirt Design",
    images: [
        { src: "images/tshirts/tshirt (1).png", name: "T-shirt 01" },
        { src: "images/tshirts/tshirt (2).png", name: "T-shirt 02" },
        { src: "images/tshirts/tshirt (3).png", name: "T-shirt 03" },
        { src: "images/tshirts/tshirt (4).png", name: "T-shirt 04" },
        { src: "images/tshirts/tshirt (5).png", name: "T-shirt 05" },
        { src: "images/tshirts/tshirt (6).png", name: "T-shirt 06" },
        { src: "images/tshirts/tshirt (7).png", name: "T-shirt 07" },
        { src: "images/tshirts/tshirt (8).png", name: "T-shirt 08" },
        { src: "images/tshirts/tshirt (9).png", name: "T-shirt 09" }
    ]
},
            
        ]
    }

};

function showSubcategories(categoryKey) {

    const category = portfolioData[categoryKey];

    currentMainCategory = categoryKey;
    currentSubcategory = null;

    galleryTitle.textContent = category.title;
    galleryContent.innerHTML = "";
    galleryBack.textContent = "← Back to Categories";

    category.subcategories.forEach(function(subcategory, index) {

        const button = document.createElement("button");
        button.type = "button";
        button.className = "subcategory-card";
        button.textContent = "📁 " + subcategory.title;

        button.addEventListener("click", function() {
            showSamples(index);
        });

        galleryContent.appendChild(button);

    });

}

function showSamples(index) {

    const category = portfolioData[currentMainCategory];
    const subcategory = category.subcategories[index];

    currentSubcategory = index;

    galleryTitle.textContent = subcategory.title;
    galleryContent.innerHTML = "";
    galleryBack.textContent = "⬅ Back to Subfolders";

    if (subcategory.images.length === 0) {
        galleryContent.textContent = "Samples will be added soon.";
        return;
    }

    subcategory.images.forEach(function(item) {

        const galleryItem = document.createElement("div");
        galleryItem.className = "gallery-item";

        const isVideo = item.src.toLowerCase().endsWith(".mp4");

        let media;

        if (isVideo) {

            media = document.createElement("video");

            media.src = item.src;
            media.controls = true;
            media.playsInline = true;
            media.preload = "metadata";

            media.style.width = "100%";
            media.style.height = "auto";
            media.style.maxHeight = "420px";
            media.style.objectFit = "contain";

        } else {

            media = document.createElement("img");

            media.src = item.src;
            media.alt = item.name;

        }

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        galleryItem.appendChild(media);
        galleryItem.appendChild(heading);

        galleryContent.appendChild(galleryItem);

    });
}

categoryCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const selectedCategory = card.dataset.category;

        if (!portfolioData[selectedCategory]) return;

        showSubcategories(selectedCategory);

        categoryGrid.style.display = "none";
        portfolioGalleries.hidden = false;

        portfolioGalleries.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

galleryBack.addEventListener("click", function() {

    if (currentSubcategory !== null) {

        showSubcategories(currentMainCategory);

    } else {

        portfolioGalleries.hidden = true;
        categoryGrid.style.display = "";
        currentMainCategory = null;

        categoryGrid.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

});