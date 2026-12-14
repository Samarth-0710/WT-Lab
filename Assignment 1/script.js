$(document).ready(function () {
  var $menuToggle = $(".menu-toggle");
  var $nav = $(".navigation");
  var $header = $(".site-header");

  $menuToggle.on("click", function () {
    var isOpen = $nav.toggleClass("open").hasClass("open");
    $(this).toggleClass("is-open", isOpen).attr("aria-expanded", String(isOpen));
  });

  $(".navigation a").on("click", function () {
    $nav.removeClass("open");
    $menuToggle.removeClass("is-open").attr("aria-expanded", "false");
  });

  $(document).on("click", function (event) {
    if (!$(event.target).closest(".site-header").length && $nav.hasClass("open")) {
      $nav.removeClass("open");
      $menuToggle.removeClass("is-open").attr("aria-expanded", "false");
    }
  });

  $(window).on("scroll", function () {
    $header.toggleClass("scrolled", $(window).scrollTop() > 10);
  });

  var $revealItems = $(".hero-banner, .bio-hero, .content-section, .bio-block, .contact-panel");
  $revealItems.css({ opacity: 0, position: "relative", top: "14px" });

  function revealVisible() {
    var windowBottom = $(window).scrollTop() + $(window).height();
    $revealItems.each(function (index) {
      var $el = $(this);
      if ($el.data("revealed")) {
        return;
      }
      var elTop = $el.offset().top;
      if (elTop < windowBottom - 20) {
        $el.data("revealed", true);
        $el.delay(Math.min(index * 55, 220)).animate(
          { opacity: 1, top: 0 },
          420
        );
      }
    });
  }

  revealVisible();
  $(window).on("scroll resize", revealVisible);

  // Fallback ensures all sections remain visible even if scrolled rapidly or printed
  setTimeout(function () {
    $revealItems.each(function () {
      var $el = $(this);
      if (!$el.data("revealed")) {
        $el.data("revealed", true).animate({ opacity: 1, top: 0 }, 350);
      }
    });
  }, 900);

  $("#year").text(new Date().getFullYear());

  $("#printPage").on("click", function () {
    window.print();
  });
});
