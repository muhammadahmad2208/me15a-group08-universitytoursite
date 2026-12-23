// register.js - checks the registration form and shows a popup

var form = document.getElementById("registerForm");
var message = document.getElementById("message");

// Runs when the Register button is pressed
form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading

  // Read what the user typed
  var name = document.getElementById("fullName").value;
  var email = document.getElementById("email").value;
  var phone = document.getElementById("phone").value;
  var trip = document.getElementById("trip").value;
  var chosen = document.querySelector('input[name="priceType"]:checked');

  // Check each field. If something is wrong, show a message and stop.
  if (name.length < 3) {
    message.textContent = "Please enter your full name.";
    return;
  }
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    message.textContent = "Please enter a valid email address.";
    return;
  }
  if (phone.length !== 11 || isNaN(phone)) {
    message.textContent = "Phone number must be 11 digits, for example 03001234567.";
    return;
  }
  if (trip === "") {
    message.textContent = "Please choose a trip.";
    return;
  }
  if (chosen === null) {
    message.textContent = "Please choose Early Bird or Full Price.";
    return;
  }

  // Everything is correct: show the popup and clear the form
  message.textContent = "";
  alert("Thank you " + name + "! Your registration for " + trip + " is saved.");
  form.reset();
});
