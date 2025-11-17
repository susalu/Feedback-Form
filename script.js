const form = document.getElementById("feedbackForm");
const thankYou = document.getElementById("thankYou");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const emojiOptions = document.querySelectorAll(".emoji-option");

let selectedRating = 0;

emojiOptions.forEach((option) => {
  option.addEventListener("click", function () {
    emojiOptions.forEach((opt) => opt.classList.remove("selected"));

    this.classList.add("selected");

    selectedRating = this.getAttribute("data-rating");

    const emoji = this.querySelector(".emoji");
    emoji.style.animation = "emojiWiggle 0.5s ease";
    setTimeout(() => {
      emoji.style.animation = "";
    }, 500);
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  submitBtn.classList.add("loading");
  submitBtn.disabled = true;

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  hideAllErrors();

  let isValid = true;

  if (name.trim() === "") {
    showError("nameError", "name");
    isValid = false;
  }

  if (email.trim() === "" || !email.includes("@")) {
    showError("emailError", "email");
    isValid = false;
  }

  if (message.trim() === "") {
    showError("messageError", "message");
    isValid = false;
  }

  if (isValid) {
    setTimeout(() => {
      form.style.display = "none";
      thankYou.style.display = "block";
      submitBtn.classList.remove("loading");
      submitBtn.disabled = false;

      console.log("Feedback submitted:", {
        name,
        email,
        message,
        rating: selectedRating,
      });
    }, 1000);
  } else {
    setTimeout(() => {
      submitBtn.classList.remove("loading");
      submitBtn.disabled = false;
    }, 600);
  }
});

resetBtn.addEventListener("click", function () {
  form.style.display = "block";
  thankYou.style.display = "none";

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";

  emojiOptions.forEach((opt) => opt.classList.remove("selected"));
  selectedRating = 0;

  hideAllErrors();
});

function showError(errorId, inputId) {
  const errorElement = document.getElementById(errorId);
  const inputElement = document.getElementById(inputId);

  errorElement.style.display = "block";
  inputElement.classList.add("input-error");

  setTimeout(() => {
    inputElement.classList.remove("input-error");
  }, 500);
}

function hideAllErrors() {
  const errorElements = document.querySelectorAll(".error");
  const inputElements = document.querySelectorAll("input, textarea");

  errorElements.forEach((error) => {
    error.style.display = "none";
  });

  inputElements.forEach((input) => {
    input.classList.remove("input-error");
  });
}

const inputs = document.querySelectorAll("input, textarea");
inputs.forEach((input) => {
  input.addEventListener("focus", function () {
    this.parentElement.querySelector(".input-emoji").style.transform =
      "translateY(-50%) scale(1.2)";
    this.parentElement.querySelector(".input-emoji").style.opacity = "1";
  });

  input.addEventListener("blur", function () {
    this.parentElement.querySelector(".input-emoji").style.transform =
      "translateY(-50%)";
    this.parentElement.querySelector(".input-emoji").style.opacity = "0.7";
  });
});
