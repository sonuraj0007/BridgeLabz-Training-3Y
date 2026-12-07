$(document).ready(function () {
  const $courses = $(".course");

  function filterCourses() {
    const query = $("#search").val().trim().toLowerCase();
    let matchCount = 0;

    $courses.each(function () {
      const originalText = $(this).text();
      const lowerText = originalText.toLowerCase();
      const isMatch = query === "" || lowerText.includes(query);

      // Show only matching courses and clear old highlighting first.
      $(this).toggle(isMatch).removeClass("match").text(originalText);

      if (isMatch) {
        matchCount++;
        if (query !== "") {
          // Highlight matching text using .css(); content is escaped as text.
          const start = lowerText.indexOf(query);
          const before = originalText.slice(0, start);
          const matched = originalText.slice(start, start + query.length);
          const after = originalText.slice(start + query.length);
          $(this).empty()
            .append(document.createTextNode(before))
            .append($("<span>").text(matched).css({
              backgroundColor: "#ffe066",
              fontWeight: "bold"
            }))
            .append(document.createTextNode(after));
        }
      }
    });

    $("#count").text(matchCount + (matchCount === 1 ? " course found" : " courses found"));
  }

  // keyup performs live filtering as the visitor types.
  $("#search").on("keyup", filterCourses);

  $("#clearSearch").on("click", function () {
    $("#search").val("");
    filterCourses();
  });
});