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
function filterDestinations() {
  // To get the Value from user
  const searchValue = destinationSearch.value.toLowerCase().trim();
  const selectedRegion = regionFilter.value;
  const selectedType = typeFilter.value;
  //  to loop in every card
  cards.forEach((card) => {
    const destinationName = card
      .querySelector(".card-title")
      .textContent.toLowerCase();
    const destinationRegion = card.dataset.region;
    const destinationType = card.dataset.type;
    //    Filter condition
    const matchesSearch = destinationName.includes(searchValue);
    const matchesRegion =
      selectedRegion === "" || selectedRegion === destinationRegion;
    const matchesType = selectedType === "" || selectedType === destinationType;
    if (matchesSearch && matchesRegion && matchesType) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}
if (destinationSearch && regionFilter && typeFilter) {

  destinationSearch.addEventListener("input", filterDestinations);

  regionFilter.addEventListener("change", filterDestinations);

  typeFilter.addEventListener("change", filterDestinations);

}
// destintion page
const destinations = {
  cairo: {
    name: "Cairo",
    country: "Egypt",
    image: "./assets/images/cairo1.webp",
    description:
      "Discover ancient Egyptian history, vibrant local culture, and magnificent monuments.",
    bestTime: "October to April",
    dailyBudget: "£60",
    travelType: "Culture",
    attractions: [
      "Pyramids of Giza",
      "Egyptian Museum",
      "Khan El Khalili",
      "Cairo Citadel",
    ],
  },

  istanbul: {
    name: "Istanbul",
    country: "Turkey",
    image: "./assets/images/istanbul.webp",
    description:
      "Experience a unique blend of European and Asian cultures, historic landmarks, and vibrant markets.",
    bestTime: "April to May, September to October",
    dailyBudget: "£80",
    travelType: "Culture",
    attractions: [
      "Hagia Sophia",
      "Blue Mosque",
      "Topkapi Palace",
      "Grand Bazaar",
    ],
  },

  rome: {
    name: "Rome",
    country: "Italy",
    image: "./assets/images/rome.webp",
    description:
      "Explore ancient history, remarkable architecture, and authentic Italian culture.",
    bestTime: "April to June, September to October",
    dailyBudget: "£130",
    travelType: "Adventure",
    attractions: ["Colosseum", "Trevi Fountain", "Vatican City", "Roman Forum"],
  },

  london: {
    name: "London",
    country: "United Kingdom",
    image: "./assets/images/london.webp",
    description:
      "Discover iconic landmarks, royal history, world-class museums, and vibrant city life.",
    bestTime: "May to September",
    dailyBudget: "£170",
    travelType: "Culture",
    attractions: [
      "Big Ben",
      "Tower Bridge",
      "Buckingham Palace",
      "British Museum",
    ],
  },

  barcelona: {
    name: "Barcelona",
    country: "Spain",
    image: "./assets/images/barcelona.webp",
    description:
      "Enjoy stunning architecture, beautiful beaches, lively streets, and delicious Spanish cuisine.",
    bestTime: "May to June, September to October",
    dailyBudget: "£120",
    travelType: "Adventure",
    attractions: [
      "Sagrada Familia",
      "Park Güell",
      "Gothic Quarter",
      "Barceloneta Beach",
    ],
  },

  crete: {
    name: "Crete",
    country: "Greece",
    image: "./assets/images/crete.webp",
    description:
      "Enjoy crystal-clear waters, beautiful beaches, charming villages, and breathtaking natural landscapes.",
    bestTime: "May to October",
    dailyBudget: "£110",
    travelType: "Relaxation",
    attractions: [
      "Balos Lagoon",
      "Elafonissi Beach",
      "Knossos Palace",
      "Samaria Gorge",
    ],
  },
};
// Get destination id from URL
const urlDestination = new URLSearchParams(window.location.search);
const destinationId = urlDestination.get("id");
console.log(destinationId);
console.log(destinations[destinationId]);
// Get destination data
const destination = destinations[destinationId];
// Display destination details
if (destination){
document.getElementById("destinationImage").src = destination.image;
 document.getElementById("destinationName").textContent = destination.name;
 document.getElementById("destinationCountry").textContent = destination.country
document.getElementById("destinationDescription").textContent = destination.description
document.getElementById("destinationBudget").textContent = destination.dailyBudget
document.getElementById("destinationBestTime").textContent = destination.bestTime
document.getElementById("travelType").textContent = destination.travelType
const attractionsList = document.getElementById("attractionsList");
destination.attractions.forEach(attraction => {
    const listElement = document.createElement("li");
    listElement.textContent = attraction;
    attractionsList.appendChild(listElement);
});
}else {
     document.getElementById("destination-content").innerHTML =
    "<h2>Destination Not Found</h2><p>The destination you are looking for does not exist.</p>";
}

