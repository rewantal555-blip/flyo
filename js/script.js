// Services button toggle functionality
const servicesBtn = document.getElementById("service");
const servicesMenu = document.getElementById("servicesMenu");

servicesBtn.addEventListener("click", function () {
    servicesMenu.classList.toggle("show");
});
// Close the dropdown menu if the user clicks outside of it
window.addEventListener("click", function (event) {
    if (!event.target.matches("#service")) {
        if (servicesMenu.classList.contains("show")) {
            servicesMenu.classList.remove("show");
        }
    }
});
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });
});