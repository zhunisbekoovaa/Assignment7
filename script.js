$(document).ready(function() {

  // Task 1: Change text & CSS
  $("#changeBtn").click(function() {
    $("#textChange").text("Текст изменён!").css({
      "color": "white",
      "background": "#5b7bff",
      "padding": "8px",
      "border-radius": "6px"
    });
  });

  // Task 2: Show / Hide
  $("#hideBtn").click(function() {
    $("#paragraph").hide();
  });

  $("#showBtn").click(function() {
    $("#paragraph").show();
  });

  $("#toggleBtn").click(function() {
    $("#paragraph").toggle();
  });

  // Task 3: Fade
  $("#fadeOutBtn").click(function() {
    $("#fadeImg").fadeOut();
  });

  $("#fadeInBtn").click(function() {
    $("#fadeImg").fadeIn();
  });

  $("#fadeToggleBtn").click(function() {
    $("#fadeImg").fadeToggle();
  });

  // Task 4: Slide
  $("#slideBtn").click(function() {
    $("#panel").slideToggle();
  });

  // Task 5: Add / Remove Elements
  $("#addItem").click(function() {
    $("#itemList").append("<li>Еще что то</li>");
  });

  $("#removeItem").click(function() {
    $("#itemList li:last-child").remove();
  });

  // Task 6: Attributes
  $("#changeImgBtn").click(function() {
    $("#switchImg").attr("src", "/Users/lejlazunisbekova/Desktop/week8/images.jpeg"); // рандом картинка
  });

  $("#changeLinkBtn").click(function() {
    $("#myLink").attr("href", "https://youtube.com").text("Новая ссылка");
  });

  // Task 7: Form Interaction
  $("#nameInput").keyup(function() {
    let nameValue = $("#nameInput").val();
    $("#nameOutput").text(nameValue);
  });

  // Task 8-10: Animation
  $("#animateBtn").click(function() {
    $("#box").animate({
      width: "200px",
      height: "200px",
      opacity: 0.5
    }, 600).animate({
      width: "100px",
      height: "100px",
      opacity: 1
    }, 600);
  });

});
