// Services button toggle functionality
const servicesBtn = document.getElementById("service");
const servicesMenu = document.getElementById("servicesMenu");

servicesBtn.addEventListener("click", function () {
  servicesMenu.classList.toggle("show");
});
// Close the dropdown menu if the user clicks outside of it
document.addEventListener("click", function (event) {
  if (!event.target.matches("#service")) {
    if (servicesMenu.classList.contains("show")) {
      servicesMenu.classList.remove("show");
    }
  }
});
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});
const menuToggle = document.getElementById("menuToggle");
const navElement = document.querySelector("nav");

menuToggle.addEventListener("click", () => {
  navElement.classList.toggle("show");
});
// Close navbar when clicking outside
document.addEventListener("click", (event) => {
  if (
    !navElement.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    navElement.classList.remove("show");
  }
});
