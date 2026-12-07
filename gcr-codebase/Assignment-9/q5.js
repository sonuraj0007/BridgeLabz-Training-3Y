$(document).ready(function () {
  $(".manager").on("click", function () {
    // Direct reports are the report elements in the same department's members group.
    $(this).siblings(".report").toggleClass("highlight");
  });

  // .next() selects the contact details immediately after each employee card.
  $(".member").hover(
    function () { $(this).next(".contact").show(); $(this).children(".contact").show(); },
    function () { $(this).next(".contact").hide(); $(this).children(".contact").hide(); }
  );

  // .children() selects the direct members inside the selected department.
  $(".department-title").on("click", function () {
    $(this).parent(".department").children(".members").children(".member").toggleClass("highlight");
  });

  $("#randomEmployee").on("click", function () {
    const $employees = $(".member");
    const randomIndex = Math.floor(Math.random() * $employees.length);
    const $chosen = $employees.eq(randomIndex);
    $(".member").removeClass("highlight");
    $chosen.siblings(".member").addClass("highlight");
  });

  // .parent() finds the team container; .find() selects all nested team members.
  $("#toggleTeam").on("click", function () {
    const $team = $("#team").parent();
    const $members = $team.find("#team");
    $members.toggle();
  });
});