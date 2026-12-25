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
// Destinations section
// get destination search , filter region and type ids
const destinationSearch = document.getElementById("destinationSearch");
const regionFilter = document.getElementById("regionFilter");
const typeFilter = document.getElementById("typeFilter");
const cards = document.querySelectorAll(".card");
//  Add filter function
function filterDestinations () {
    // To get the Value from user
 const searchValue = destinationSearch.value.toLowerCase().trim();
 const selectedRegion = regionFilter.value;
 const selectedType = typeFilter.value;
//  to loop in every card
 cards.forEach((card) => {
   const destinationName = card.querySelector(".card-title").textContent.toLowerCase();
   const destinationRegion = card.dataset.region;
   const destinationType = card.dataset.type;
//    Filter condition
const matchesSearch = destinationName.includes(searchValue);
const matchesRegion = selectedRegion === "" || selectedRegion === destinationRegion;
const matchesType = selectedType ==="" || selectedType === destinationType;
if (matchesSearch && matchesRegion && matchesType) {
  card.style.display = "";
} else {
  card.style.display = "none";
}
 });
}
destinationSearch.addEventListener("input", filterDestinations);

regionFilter.addEventListener("change", filterDestinations);

typeFilter.addEventListener("change", filterDestinations);