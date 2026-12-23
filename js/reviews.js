// reviews.js - adds a new review to the page (it is not saved after refresh)

var form = document.getElementById("reviewForm");
var list = document.getElementById("reviewList");
var message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading

  var name = document.getElementById("reviewName").value;
  var rating = document.getElementById("reviewRating").value;
  var text = document.getElementById("reviewText").value;

  // Name and review must not be empty
  if (name === "" || text === "") {
    message.textContent = "Please write your name and your review.";
    return;
  }

  // Make a new box for the review
  var box = document.createElement("div");
  box.className = "box";

  var title = document.createElement("h3");
  title.textContent = name + " - " + rating + " stars";

  var comment = document.createElement("p");
  comment.textContent = text;

  box.appendChild(title);
  box.appendChild(comment);

  // Show it at the top of the list
  list.prepend(box);

  message.textContent = "";
  form.reset();
});
