// =========================
// HERO SLIDER
// =========================

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const prev = document.getElementById("prev");
const next = document.getElementById("next");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

let currentSlide = 0;


// SHOW SLIDE FUNCTION

function showSlide(index) {

    slides.forEach((slide, i) => {

        slide.classList.remove("active", "prev-slide");

        if (i === index) {
            slide.classList.add("active");
        }

        else if (
            (index === 0 && i === slides.length - 1) ||
            i < index
        ) {
            slide.classList.add("prev-slide");
        }

    });

    // Update dots
    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    dots[index].classList.add("active");

    currentSlide = index;
}


// NEXT BUTTON

next.addEventListener("click", function () {

    let index = (currentSlide + 1) % slides.length;

    showSlide(index);

});


// PREVIOUS BUTTON

prev.addEventListener("click", function () {

    let index = (currentSlide - 1 + slides.length)
        % slides.length;

    showSlide(index);

});


// DOT CLICK

dots.forEach(dot => {

    dot.addEventListener("click", function () {

        let index = Number(this.dataset.slide);

        showSlide(index);

    });

});


// INITIAL SLIDE

showSlide(0);


// =========================
// MOBILE MENU
// =========================

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// =========================
// FEATURED BICYCLES SLIDER
// Cards per view comes from the CSS variable --cards-per-view
// (1 / 2 / 3 / 4 at 320 / 768 / 992 / 1200px).
// Each click slides by 1 card. Supports touch swipe + mouse drag.
// =========================

(function () {
    "use strict";

    var bikeSlider = document.getElementById("bikeSlider");
    if (!bikeSlider) return;

    var viewport = bikeSlider.querySelector(".slider-viewport");
    var track    = bikeSlider.querySelector(".slider-track");
    var items    = bikeSlider.querySelectorAll(".slider-item");
    var prevBtn  = bikeSlider.querySelector(".slider-btn-prev");
    var nextBtn  = bikeSlider.querySelector(".slider-btn-next");

    var index = 0;

    function perView() {
        var v = parseInt(
            getComputedStyle(document.documentElement)
                .getPropertyValue("--cards-per-view"), 10
        );
        return v > 0 ? v : 1;
    }

    function maxIndex() {
        return Math.max(0, items.length - perView());
    }

    function update() {
        index = Math.min(Math.max(index, 0), maxIndex());
        track.style.transform =
            "translateX(" + (-index * (100 / perView())) + "%)";
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index >= maxIndex();
    }

    function goNext() { index++; update(); }
    function goPrev() { index--; update(); }

    prevBtn.addEventListener("click", goPrev);
    nextBtn.addEventListener("click", goNext);

    // Keyboard arrows when the slider has focus
    bikeSlider.setAttribute("tabindex", "0");
    bikeSlider.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") goNext();
        if (e.key === "ArrowLeft")  goPrev();
    });

    // ---------- Touch / mouse swipe ----------
    var startX = 0, dragging = false, moved = 0;

    function dragStart(x) {
        startX = x;
        dragging = true;
        moved = 0;
        track.style.transition = "none";
    }

    function dragMove(x) {
        if (!dragging) return;
        moved = x - startX;
        var base = -index * (viewport.offsetWidth / perView());
        track.style.transform = "translateX(" + (base + moved) + "px)";
    }

    function dragEnd() {
        if (!dragging) return;
        dragging = false;
        track.style.transition = "";
        if (moved < -50) index++;
        else if (moved > 50) index--;
        update();
    }

    viewport.addEventListener("touchstart", function (e) { dragStart(e.touches[0].clientX); }, { passive: true });
    viewport.addEventListener("touchmove",  function (e) { dragMove(e.touches[0].clientX); },  { passive: true });
    viewport.addEventListener("touchend", dragEnd);

    viewport.addEventListener("mousedown", function (e) { e.preventDefault(); dragStart(e.clientX); });
    window.addEventListener("mousemove",   function (e) { dragMove(e.clientX); });
    window.addEventListener("mouseup", dragEnd);

    // Re-calculate when the breakpoint changes
    window.addEventListener("resize", update);

    update();
})();


// =========================
// CATEGORY IMAGE SWIPER
// =========================

var swiper = new Swiper(".categorySwiper", {

    // 320px and up: 2 cards, then slide
    slidesPerView: 2,
    slidesPerGroup: 2,
    spaceBetween: 15,
    speed: 600,
    watchOverflow: true,

    navigation: {
        prevEl: ".swiper-button-prev",
        nextEl: ".swiper-button-next"
    },

    breakpoints: {

        // 768px - Tablet: 3 cards
        768: {
            slidesPerView: 3,
            slidesPerGroup: 3,
            spaceBetween: 20
        },

        // 992px - Laptop: 3 cards
        992: {
            slidesPerView: 3,
            slidesPerGroup: 3,
            spaceBetween: 22
        },

        // 1200px - Desktop: 4 cards
        1200: {
            slidesPerView: 4,
            slidesPerGroup: 4,
            spaceBetween: 24
        }

    }

});