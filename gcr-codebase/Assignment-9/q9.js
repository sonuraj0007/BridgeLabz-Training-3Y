// Q9 uses two isolated jQuery references:
// jQv1 = jQuery 3.7.1, jQv2 = jQuery 2.2.4.
jQv1(function () {
  const slides = [
    "Slide 1: Welcome",
    "Slide 2: Activity Overview",
    "Slide 3: Recent Messages",
    "Slide 4: Your Reports",
    "Slide 5: Upcoming Tasks"
  ];
  let current = 0;

  // Version 1 rotates the carousel every three seconds.
  setInterval(function () {
    current = (current + 1) % slides.length;
    jQv1("#carousel").fadeOut(250, function () {
      jQv1(this).text(slides[current]).fadeIn(250);
      jQv1("#slideNumber").text((current + 1) + " of " + slides.length);
    });
  }, 3000);

  // Version 1 highlights the widget that is clicked.
  jQv1(".widget").on("click", function () {
    jQv1(".widget").removeClass("active");
    jQv1(this).addClass("active");
  });
});

// Version 2 manages the notification modal and hover tooltips.
jQv2(function () {
  jQv2("#notify").on("click", function () {
    jQv2("#modal").fadeIn(200);
  });

  jQv2("#closeModal, #modal").on("click", function (event) {
    if (event.target === this || this.id === "closeModal") {
      jQv2("#modal").fadeOut(200);
    }
  });

  // Attach a simple tooltip using the data-tip attribute.
  jQv2(".widget[data-tip]").hover(
    function () {
      jQv2(this).attr("title", jQv2(this).attr("data-tip"));
    },
    function () {
      jQv2(this).removeAttr("title");
    }
  );
});