// Carousel
const owl = $(".owl-carousel");
owl.owlCarousel({
    loop: true,
    center: true,
    margin: 30,
    startPosition: 1,
    items: 1,

    responsive: {
        700: {
            items: 3,
        },

        1000: {
            items: 3,
            margin: 20,
        },

        1270: {
            items: 3,
            margin: 30,
        },

        1526: {
            items: 3,
            margin: 20,
        },
    },
});

$(".slider__btn--prev").click(function () {
    owl.trigger("prev.owl.carousel");
});

$(".slider__btn--next").click(function () {
    owl.trigger("next.owl.carousel");
});

// Menu icon
const navBtn = document.querySelector(".nav__toggle");
const nav = document.querySelector(".nav");
const menuIcon = document.querySelector(".menu-icon");

navBtn.onclick = function () {
    nav.classList.toggle("nav--mobile");
    menuIcon.classList.toggle("menu-icon--active");
    document.body.classList.toggle("no-scroll");
};
