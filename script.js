// Dark Mode Toggle
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Light Mode";
    } else {
        themeToggle.textContent = "Dark Mode";
    }
});

// Supabase connection
const SUPABASE_URL = "https://wtwwhvjoqgefbkvsfagx.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_OaEDQvvNvYH930n12pKCog_6vUtbDVe";
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);


/*EVENTS - 3D CAROUSEL FUNCTIONALITY*/

const eventSlides = document.querySelectorAll(".event-slide");
const eventDots = document.querySelectorAll(".carousel-dot");
const prevEventBtn = document.getElementById("event-prev");
const nextEventBtn = document.getElementById("event-next");

if (eventSlides.length && prevEventBtn && nextEventBtn) {
    let currentEvent = 0;

    function showEvent(index) {
        const total = eventSlides.length;

        currentEvent = (index + total) % total;

        const previous = (currentEvent - 1 + total) % total;
        const next = (currentEvent + 1) % total;

        eventSlides.forEach((slide, i) => {
            slide.classList.remove("active", "prev", "next");

            if (i === currentEvent) {
                slide.classList.add("active");
            } else if (i === previous) {
                slide.classList.add("prev");
            } else if (i === next) {
                slide.classList.add("next");
            }
        });

        eventDots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentEvent);
        });
    }

    prevEventBtn.addEventListener("click", () => {
        showEvent(currentEvent - 1);
    });

    nextEventBtn.addEventListener("click", () => {
        showEvent(currentEvent + 1);
    });

    eventDots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            showEvent(i);
        });
    });

    showEvent(0);
}

/* HERO TITLE REVEAL */

const heroTitle = document.querySelector(".hero-title");

if (heroTitle) {
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                heroTitle.classList.add("revealed");
                heroObserver.unobserve(heroTitle);
            }
        });
    }, {
        threshold: 0.3
    });

    heroObserver.observe(heroTitle);
}

/* DOMAINS - 3D CAROUSEL FUNCTIONALITY*/

const domainSlides = document.querySelectorAll(".domain-slide");
const domainDots = document.querySelectorAll(".domain-dot");
const prevDomainBtn = document.getElementById("domain-prev");
const nextDomainBtn = document.getElementById("domain-next");

if (domainSlides.length && prevDomainBtn && nextDomainBtn) {
    let currentDomain = 0;

    function showDomain(index) {
        const total = domainSlides.length;

        currentDomain = (index + total) % total;

        const previous = (currentDomain - 1 + total) % total;
        const next = (currentDomain + 1) % total;

        domainSlides.forEach((slide, i) => {
            slide.classList.remove("active", "prev", "next");

            if (i === currentDomain) {
                slide.classList.add("active");
            } else if (i === previous) {
                slide.classList.add("prev");
            } else if (i === next) {
                slide.classList.add("next");
            }
        });

        domainDots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentDomain);
        });
    }

    prevDomainBtn.addEventListener("click", () => {
        showDomain(currentDomain - 1);
    });

    nextDomainBtn.addEventListener("click", () => {
        showDomain(currentDomain + 1);
    });

    domainDots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            showDomain(i);
        });
    });

    showDomain(0);
}

/* TEAM FLASHCARD CAROUSELS - INFINITE LOOP */

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const track = carousel.querySelector(".team-track");
    const stage = carousel.querySelector(".team-stage");
    const prev = carousel.querySelector(".team-prev");
    const next = carousel.querySelector(".team-next");
    const dotsContainer = carousel.querySelector(".team-dots");

    const originalSlides = [...track.querySelectorAll(".team-slide")];

    if (!track || !stage || originalSlides.length < 2) return;

    const total = originalSlides.length;
    let currentIndex = 1;
    let isMoving = false;
    let startX = 0;

    // Clone first and last cards for seamless looping
    const firstClone = originalSlides[0].cloneNode(true);
    const lastClone = originalSlides[total - 1].cloneNode(true);

    firstClone.classList.add("team-clone");
    lastClone.classList.add("team-clone");

    track.appendChild(firstClone);
    track.insertBefore(lastClone, originalSlides[0]);

    const allSlides = [...track.children];

    // Create dots for original cards
    originalSlides.forEach((slide, index) => {
        const dot = document.createElement("button");
        dot.className = "team-dot";
        dot.setAttribute("aria-label", `Show card ${index + 1}`);

        dot.addEventListener("click", () => {
            if (isMoving) return;
            currentIndex = index + 1;
            moveCarousel();
        });

        dotsContainer.appendChild(dot);
    });

    const dots = [...dotsContainer.children];

    function updatePosition() {
        const activeSlide = allSlides[currentIndex];

        const offset =
            activeSlide.offsetLeft +
            activeSlide.offsetWidth / 2 -
            stage.clientWidth / 2;

        track.style.transform = `translateX(-${offset}px)`;

        originalSlides.forEach((slide, index) => {
            slide.classList.toggle(
                "active",
                index === currentIndex - 1
            );
        });

        dots.forEach((dot, index) => {
            dot.classList.toggle(
                "active",
                index === currentIndex - 1
            );
        });
    }

    function moveCarousel() {
        isMoving = true;
        track.style.transition = "transform 0.5s ease";
        updatePosition();
    }

    next.addEventListener("click", () => {
        if (isMoving) return;
        currentIndex++;
        moveCarousel();
    });

    prev.addEventListener("click", () => {
        if (isMoving) return;
        currentIndex--;
        moveCarousel();
    });

    track.addEventListener("transitionend", (event) => {
        if (event.propertyName !== "transform") return;

        if (currentIndex === total + 1) {
            currentIndex = 1;
            track.style.transition = "none";
            updatePosition();
        } else if (currentIndex === 0) {
            currentIndex = total;
            track.style.transition = "none";
            updatePosition();
        }

        isMoving = false;
    });

    // Mobile swipe
    carousel.addEventListener("touchstart", (event) => {
        startX = event.touches[0].clientX;
    }, { passive: true });

    carousel.addEventListener("touchend", (event) => {
        const difference = startX - event.changedTouches[0].clientX;

        if (Math.abs(difference) > 45) {
            if (difference > 0) {
                next.click();
            } else {
                prev.click();
            }
        }
    }, { passive: true });

    updatePosition();

    window.addEventListener("resize", () => {
        track.style.transition = "none";
        updatePosition();
    });
});
