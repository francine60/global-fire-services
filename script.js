// ========================================
// GLOBAL FIRE SERVICES
// MAIN JAVASCRIPT FILE
// ========================================


// 1. MOBILE NAVIGATION MENU

const header = document.querySelector("header");
const nav = document.querySelector("header nav");

if (header && nav) {

    const menuButton = document.createElement("button");

    menuButton.textContent = "☰";
    menuButton.className = "menu-toggle";
    menuButton.setAttribute("aria-label", "Toggle navigation");
    menuButton.setAttribute("aria-expanded", "false");

    header.insertBefore(menuButton, nav);

    menuButton.addEventListener("click", function () {

        nav.classList.toggle("active");

        const isOpen = nav.classList.contains("active");

        menuButton.textContent = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", isOpen);

    });

    nav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            nav.classList.remove("active");
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-expanded", "false");

        });

    });

}


// 2. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// 3. REVEAL SECTIONS WHEN SCROLLING

const sections = document.querySelectorAll("body > section");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.10
    });

    sections.forEach(function (section) {

        section.classList.add("reveal");

        observer.observe(section);

    });

} else {

    sections.forEach(function (section) {

        section.classList.add("visible");

    });

}


// 4. BACK TO TOP BUTTON

const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";
backToTop.className = "back-to-top";

backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 5. HIGHLIGHT ACTIVE NAVIGATION LINK

const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("header nav a").forEach(function (link) {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active-link");

    }

});


// 6. AUTOMATIC COPYRIGHT YEAR

const copyright = document.querySelector(".footer-copyright");

if (copyright) {

    copyright.innerHTML =
        "© " + new Date().getFullYear() +
        " Global Fire Services. All rights reserved.";

}


// 7. EQUIPMENT SEARCH

const searchInput = document.getElementById("equipment-search");

if (searchInput) {

    const equipmentCards =
        document.querySelectorAll(".equipment-card");

    const noResults = document.getElementById("no-results");

    searchInput.addEventListener("input", function () {

        const searchText = this.value.toLowerCase().trim();

        let visibleCount = 0;

        equipmentCards.forEach(function (card) {

            const productName = card.textContent.toLowerCase();

            if (productName.includes(searchText)) {

                card.style.display = "";
                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });

        if (noResults) {

            noResults.style.display =
                visibleCount === 0 ? "block" : "none";

        }

    });

}


// 8. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        if (!name || !email || !message) {
            return;
        }

        if (
            !name.value.trim() ||
            !email.value.trim() ||
            !message.value.trim()
        ) {

            event.preventDefault();

            alert("Please fill in all required fields.");

        }

    });

}

// 9. PRODUCT DETAILS POPUP

const viewButtons = document.querySelectorAll(".view-details");

const productModal = document.getElementById("product-modal");

const closeModal = document.getElementById("close-modal");

const modalTitle = document.getElementById("modal-title");

const modalDescription = document.getElementById("modal-description");

const modalEnquiry = document.getElementById("modal-enquiry");

if (productModal) {

    viewButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const productCard = button.closest(".equipment-card");

            if (productCard) {

                const productName = productCard.querySelector("h3");

                const productText = productCard.querySelector("p");

                if (productName && modalTitle) {

                    modalTitle.textContent = productName.textContent;

                }

                if (productText && modalDescription) {

                    modalDescription.textContent = productText.textContent;

                }

                if (productName && modalEnquiry) {

                    const product = productName.textContent.trim();

                    modalEnquiry.href =
                        "https://wa.me/254723009086?text=" +
                        encodeURIComponent(
                            "Hello Global Fire Services, I am interested in " + product
                        );

                }

            }

            productModal.style.display = "flex";

        });

    });

    if (closeModal) {

        closeModal.addEventListener("click", function () {

            productModal.style.display = "none";

        });

    }

    productModal.addEventListener("click", function (event) {

        if (event.target === productModal) {

            productModal.style.display = "none";

        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            productModal.style.display = "none";

        }

    });

}


// 10. CLOSE IMAGE POPUP

const galleryImages = document.querySelectorAll(".gallery-item img");

const imagePopup = document.getElementById("image-popup");

const popupImage = document.getElementById("popup-image");

const closeImagePopup = document.getElementById("close-image-popup");

if (imagePopup && popupImage && closeImagePopup) {

    galleryImages.forEach(function (image) {

        image.addEventListener("click", function () {

            popupImage.src = image.src;

            imagePopup.style.display = "flex";

        });

    });

    closeImagePopup.addEventListener("click", function () {

        imagePopup.style.display = "none";

    });

    imagePopup.addEventListener("click", function (event) {

        if (event.target === imagePopup) {

            imagePopup.style.display = "none";

        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            imagePopup.style.display = "none";

        }

    });

}


// 11. SCROLL PROGRESS BAR

window.addEventListener("scroll", function () {

    const scrollProgress = document.getElementById("scroll-progress");

    if (scrollProgress) {

        const scrollableHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const scrollPercentage = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        scrollProgress.style.width = scrollPercentage + "%";

    }

});


// 12. EQUIPMENT CARD SCROLL ANIMATION

const equipmentCards = document.querySelectorAll(".equipment-card");

if ("IntersectionObserver" in window) {

    const cardObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show-card");

                cardObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    equipmentCards.forEach(function (card) {

        cardObserver.observe(card);

    });

}


// 13. HIDE WEBSITE LOADING SCREEN

function hideLoader() {

    const loader = document.getElementById("loader");

    if (loader) {

        loader.style.opacity = "0";

        setTimeout(function () {

            loader.style.display = "none";

        }, 600);

    }

}

window.addEventListener("load", function () {

    setTimeout(hideLoader, 5000);

});

// Safety timeout

setTimeout(hideLoader, 6000);


// 14. WEBSITE LOADED SUCCESSFULLY

console.log("Welcome to Global Fire Services!");

console.log("Website JavaScript loaded successfully!");
// ========================================
// CUSTOMER ENQUIRY FORM
// ========================================

const enquiryForm = document.getElementById("enquiry-form");
console.log("Enquiry form JavaScript is connected!");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customer-name").value.trim();
        const email = document.getElementById("customer-email").value.trim();
        const phone = document.getElementById("customer-phone").value.trim();
        const enquiryType = document.getElementById("enquiry-type").value;
        const message = document.getElementById("customer-message").value.trim();

        if (name.length < 2) {
            alert("Please enter your full name.");
            return;
        }

        const phonePattern = /^\+?[\d\s()-]{7,20}$/;

        if (!phonePattern.test(phone)) {
            alert("Please enter a valid phone number.");
            return;
        }

        if (!enquiryType) {
            alert("Please select an enquiry type.");
            return;
        }

        if (message.length < 10) {
            alert("Please enter a longer message.");
            return;
        }

        const whatsappMessage =
            "NEW CUSTOMER ENQUIRY\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Phone: " + phone + "\n" +
            "Enquiry: " + enquiryType + "\n" +
            "Message: " + message;

        const whatsappURL =
            "https://wa.me/254723009086?text=" +
            encodeURIComponent(whatsappMessage);

        window.location.assign(whatsappURL);

    });

}