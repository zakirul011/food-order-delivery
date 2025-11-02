
// FOOD DETAILS ANIMATION
const foodDetailsSection = document.querySelectorAll('.food-details-section');
const resDetailsSection = document.querySelectorAll('.res-details-section');
const foodTrigger = document.querySelectorAll('.food-detail-trigger');
const foodDetails = document.querySelectorAll('.foodDetails');


foodTrigger.forEach((trigger, index) => {
  trigger.addEventListener('click', (e)=>{
    e.preventDefault();
    window.scrollTo(0, 0)


    trigger.closest('.main-wrap').classList.add('active')
    for (let i = 0; i < foodDetails.length; i++) {
      foodDetails[i].classList.remove('active');
    }
    
    foodDetails[index].classList.add('active');

    foodDetailsSection.forEach(section => {
        section.classList.add('active');
    });
    resDetailsSection.forEach(section => {
        section.classList.add('active');
    });

  })
});


foodDetailsSection.forEach(section => {
  let menuBtn = section.querySelector('.menu-button')
  menuBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    section.classList.remove('active');

    resDetailsSection.forEach(resSection => {
      resSection.classList.remove('active');
    });
  
  })
});









(function ($) {
  "use strict";

  // menu-offcanvas
  $(".bar").on("click", function () {
    $(".offcanvas-wrapper, .offcanvas-overlay").addClass("active");
  });
  $(".btn-cls, .offcanvas-overlay").on("click", function () {
    $(".offcanvas-wrapper, .offcanvas-overlay").removeClass("active");
  });

    $(".banner-slider-active").owlCarousel({
    items: 1,
    loop: true,
    margin: 20,
    responsiveClass: true,
    nav: false,
    dots: true,
    smartSpeed: 1000, // duration of change of 1 slide
    navText: [
      '<span class="fas fa-chevron-left fa-2x"></span>',
      '<span class="fas fa-chevron-right fa-2x"></span>',
    ],
    responsive: {
      0: {},
      600: {},
      1000: {},
    },
  });


  // resturents-slider-active
  $(".resturents-slider-active").owlCarousel({
    items: 1,
    loop: true,
    autoWidth: true,
    margin: 16,
    responsiveClass: true,
    nav: false,
    dots: false,
    autoplay: false,
    autoplayTimeout: 3000,
  });

  // dine-slider-active
  $(".dine-slider-active").owlCarousel({
    items: 1,
    loop: true,
    autoWidth: true,
    margin: 16,
    responsiveClass: true,
    nav: false,
    dots: false,
    autoplay: false,
    autoplayTimeout: 3000,
  });

  // dine-slider-active
  $(".cat-slider-active").owlCarousel({
    items: 1,
    loop: true,
    autoWidth: true,
    margin: 10,
    responsiveClass: true,
    nav: false,
    dots: false,
    autoplay: false,
    autoplayTimeout: 3000,
  });

  // owl-carousel
  $(".brand-active").owlCarousel({
    loop: true,
    margin: 50,
    responsiveClass: true,
    nav: false,
    slideSpeed: 1000,
    paginationSpeed: 500,
    navText: [
      '<span class="fas fa-chevron-left fa-2x"></span>',
      '<span class="fas fa-chevron-right fa-2x"></span>',
    ],
    responsive: {
      0: {
        items: 1,
        nav: false,
      },
      600: {
        items: 3,
        nav: false,
      },
      1000: {
        items: 4,
        nav: false,
        loop: false,
      },
    },
  });


  // $('.main-wrap').scrollpanel();




})(jQuery);

$(document).ready(function () {
  // nice-select
  $(".nice-select").niceSelect();
  // nice-select
  $("input.qty").niceNumber();
});
