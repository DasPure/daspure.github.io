const form = document.querySelector("form");
const formStatus = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Thank you for trying the feedback form.";
});