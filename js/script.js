// =====================================
// AD FACTION HUB - HOME PAGE SLIDESHOW
// =====================================

const slides = document.querySelectorAll(".hero-slide");

let currentSlide = 0;

function showNextSlide() {
    if (slides.length === 0) return;

    slides[currentSlide].classList.remove("active");

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add("active");
}

setInterval(showNextSlide, 4000);


// =====================================
// MOBILE NAVIGATION MENU
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });
}


// =====================================
// =====================================
// COLLECTION CAROUSEL - FORWARD LOOP
// =====================================

const carousel = document.getElementById("collection-carousel");
const track = document.getElementById("collection-track");

if (carousel && track) {

    const originalImages = Array.from(track.children);

    if (originalImages.length > 1) {

        // Duplicate the original images after image 17
        originalImages.forEach(img => {
            const clone = img.cloneNode(true);
            clone.setAttribute("aria-hidden", "true");
            track.appendChild(clone);
        });

        let autoSlide;
        let isPaused = false;

        // Calculate the width of the original 17 images
        function getOriginalWidth() {
            const first = originalImages[0];
            const last = originalImages[originalImages.length - 1];

            return last.offsetLeft + last.offsetWidth - first.offsetLeft;
        }

        // Move forward by one image
        function moveCarousel() {

            if (isPaused) return;

            const firstImage = originalImages[0];
            const secondImage = originalImages[1];

            const gap = secondImage.offsetLeft -
                        firstImage.offsetLeft -
                        firstImage.offsetWidth;

            const step = firstImage.offsetWidth + gap;

            carousel.scrollBy({
                left: step,
                behavior: "smooth"
            });

            // Check after the smooth movement finishes
            setTimeout(() => {

                const originalWidth = getOriginalWidth();

                if (carousel.scrollLeft >= originalWidth - 2) {

                    // Reset to image 1 without showing backward movement
                    carousel.style.scrollBehavior = "auto";
                    carousel.scrollLeft = 0;

                    requestAnimationFrame(() => {
                        carousel.style.scrollBehavior = "smooth";
                    });
                }

            }, 750);
        }

        // Start automatic movement
        function startCarousel() {
            clearInterval(autoSlide);

            autoSlide = setInterval(moveCarousel, 1600);
        }

        // Pause while the user interacts
        function pauseCarousel() {
            isPaused = true;
            clearInterval(autoSlide);
        }

        function resumeCarousel() {
            isPaused = false;
            startCarousel();
        }

        carousel.addEventListener("touchstart", pauseCarousel);
        carousel.addEventListener("touchend", resumeCarousel);

        carousel.addEventListener("mouseenter", pauseCarousel);
        carousel.addEventListener("mouseleave", resumeCarousel);

        carousel.addEventListener("pointerdown", pauseCarousel);
        carousel.addEventListener("pointerup", resumeCarousel);

        startCarousel();

    }
}