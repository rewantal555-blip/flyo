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
      "Al-Azhar Park",
    ],
    localExperiences: [
      "Enjoy a traditional Egyptian meal.",
      "Take a relaxing Nile River cruise.",
      "Explore the traditional Khan El Khalili market.",
    ],

    travelTips: [
      "Carry cash for local markets.",
      "Wear comfortable shoes when exploring historic sites.",
      "Visit the pyramids early to avoid the heat.",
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
      "Galata Tower",
      "Bosphorus Strait",
    ],
    localExperiences: [
      "Enjoy a traditional Turkish breakfast.",
      "Take a scenic Bosphorus cruise.",
      "Explore local Turkish markets and cafes.",
    ],

    travelTips: [
      "Wear comfortable shoes for walking.",
      "Try traditional Turkish street food.",
      "Use public transportation to explore the city.",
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
    attractions: [
      "Colosseum",
      "Trevi Fountain",
      "Vatican City",
      "Roman Forum",
      "Pantheon",
      "Piazza Navona",
    ],
    localExperiences: [
      "Taste authentic Italian pizza and pasta.",
      "Enjoy traditional Italian coffee.",
      "Explore the charming streets of Trastevere.",
    ],

    travelTips: [
      "Book tickets for popular attractions in advance.",
      "Carry comfortable walking shoes.",
      "Visit popular landmarks early in the morning.",
    ],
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
      "Tower of London",
      "Hyde Park",
    ],
    localExperiences: [
      "Enjoy a traditional British afternoon tea.",
      "Take a relaxing Thames River cruise.",
      "Explore London's famous street markets.",
    ],

    travelTips: [
      "Use contactless payment for public transportation.",
      "Carry an umbrella because the weather can change quickly.",
      "Book popular attractions in advance.",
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
      "Park Guell",
      "Gothic Quarter",
      "Casa Batllo",
      "Barceloneta Beach",
      "Montjuic",
    ],
    localExperiences: [
      "Enjoy traditional Spanish tapas.",
      "Relax on the beautiful Mediterranean beaches.",
      "Explore Barcelona's colorful streets and architecture.",
    ],

    travelTips: [
      "Book Sagrada Familia tickets in advance.",
      "Keep your belongings secure in crowded areas.",
      "Visit the beach during the warmer months.",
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
      "Chania Old Harbor",
      "Rethymno Old Town",
    ],
    localExperiences: [
      "Relax on beautiful Mediterranean beaches.",
      "Taste traditional Cretan food.",
      "Explore charming villages and local markets.",
    ],

    travelTips: [
      "Rent a car to explore different parts of the island.",
      "Bring comfortable shoes for outdoor activities.",
      "Carry sunscreen and stay hydrated during summer.",
    ],
  },
};

// Check if the destination details section exists
const destinationContent = document.querySelector(".destination-content");

if (destinationContent) {
  // Get destination id from URL
  const urlDestination = new URLSearchParams(window.location.search);
  const destinationId = urlDestination.get("id");

  console.log(destinationId);

  // Get destination data
  const destination = destinations[destinationId];

  console.log(destination);
  // Display destination details
  if (destination) {
    document.getElementById("destinationImage").src = destination.image;
    document.getElementById("destinationName").textContent = destination.name;
    document.getElementById("destinationCountry").textContent =
      destination.country;
    document.getElementById("destinationDescription").textContent =
      destination.description;
    document.getElementById("destinationBudget").textContent =
      destination.dailyBudget;
    document.getElementById("destinationBestTime").textContent =
      destination.bestTime;
    document.getElementById("travelType").textContent = destination.travelType;
    const attractionsList = document.getElementById("attractionsList");
    destination.attractions.forEach((attraction) => {
      const listElement = document.createElement("li");
      listElement.innerHTML = `
      <i class="fa-solid fa-location-dot"></i><span>${attraction}</span>
    `;
      // listElement.textContent = attraction;
      // <i class="fa-solid fa-location-dot"></i>
      attractionsList.appendChild(listElement);
    });
    const localExperience = document.getElementById("localExperience");
    destination.localExperiences.forEach((experience) => {
      const listElement = document.createElement("li");
      listElement.innerHTML = `
      <i class="fa-regular fa-face-grin-stars"></i><span>${experience}</span>
    `;
      // listElement.textContent = experience;
      localExperience.appendChild(listElement);
    });
    const travelTips = document.getElementById("travelTips");
    destination.travelTips.forEach((tip) => {
      const listElement = document.createElement("li");
      listElement.innerHTML = `
     <i class="fa-regular fa-lightbulb"></i><span>${tip}</span>
    `;
      // listElement.textContent = tip;
      travelTips.appendChild(listElement);
    });
  } else {
    destinationContent.innerHTML = `<h2>Destination Not Found</h2><p>The destination you are looking for does not exist.</p>`;
  }
}
// Plan trip page
const planForm = document.getElementById("planForm");
if (planForm) {
  planForm.addEventListener("submit", function (event) {
    event.preventDefault();
    // get Data
    const trip = {
      // generate a unique ID for each trip
      id: editTripId || Date.now(),
      name: document.getElementById("tripName").value.trim(),
      destination: document.getElementById("tripDestination").value,
      departure: document.getElementById("departureDate").value,
      return: document.getElementById("returnDate").value,
      travellers: Number(document.getElementById("travellers").value),
      budget: Number(document.getElementById("tripBudget").value),
      notes: document.getElementById("travelNotes").value.trim(),
      currency: document.getElementById("currency").value
    };
    // Get Previously Saved Trips
    let trips = JSON.parse(localStorage.getItem("trips")) || [];

    // Make Sure Trips Is An Array
    if (!Array.isArray(trips)) {
      trips = [];
    }

    // Add New Trip
    const existingTripIndex = trips.findIndex(function (savedTrip) {
      return savedTrip.id === trip.id;
    });

    if (existingTripIndex !== -1) {
      trips[existingTripIndex] = trip;
    } else {
      trips.push(trip);
    }

    // Save Trips In LocalStorage
    localStorage.setItem("trips", JSON.stringify(trips));

    // Success Message
    alert("Your trip has been saved successfully!");

    // Reset Form
    planForm.reset();
  });
}
// Validate trip dates
const departureDate = document.getElementById("departureDate");
const returnDate = document.getElementById("returnDate");
if (departureDate && returnDate) {
  departureDate.addEventListener("change", function () {
    returnDate.min = departureDate.value;
  });
}
const urlParams = new URLSearchParams(window.location.search);
const editTripId = Number(urlParams.get("id"));

if (editTripId) {
  const trips = JSON.parse(localStorage.getItem("trips")) || [];

  const tripToEdit = trips.find(function (trip) {
    return trip.id === editTripId;
  });
  if (tripToEdit) {
    document.getElementById("tripName").value = tripToEdit.name;

    document.getElementById("tripDestination").value = tripToEdit.destination;

    document.getElementById("departureDate").value = tripToEdit.departure;

    document.getElementById("returnDate").value = tripToEdit.return;

    document.getElementById("travellers").value = tripToEdit.travellers;

    document.getElementById("tripBudget").value = tripToEdit.budget;

    document.getElementById("travelNotes").value = tripToEdit.notes;
    document.getElementById("currency").value = tripToEdit.currency;
  }

  console.log(tripToEdit);
}
// My trips page
const tripsContainer = document.getElementById("tripsContainer");
if (tripsContainer) {
  let savedTrips = JSON.parse(localStorage.getItem("trips")) || [];
  if (!Array.isArray(savedTrips)) {
    savedTrips = [];
  }
  if (savedTrips.length === 0) {
    tripsContainer.innerHTML = `
        <div class="empty-trips">
            <h3>No Trips Yet!</h3>
            <p>You haven't planned any trips yet. Start planning your next adventure!</p>
            <a href="plan-trip.html" class="btn">Plan a Trip</a>
        </div>
    `;
  }
  savedTrips.forEach(function (trip) {
    const tripCard = document.createElement("div");
    tripCard.classList.add("trip-card");
    tripCard.innerHTML = ` <h3>${trip.name}</h3>
      <p><strong>Destination:</strong> ${trip.destination}</p>
         <p><strong>Departure:</strong> ${trip.departure}</p>
            <p><strong>Return:</strong> ${trip.return}</p>
               <p><strong>Travellers:</strong> ${trip.travellers}</p>
                  <p><strong>Budget:</strong> ${trip.budget} ${trip.currency}</p>
                     <p><strong>Notes:</strong> ${trip.notes}</p>
                     
                     <div class= "btn-container">
                      <button class=" edit-trip-btn trip-btn" data-id="${trip.id}" >Edit Trip</button>
                     <button class="delete-trip-btn trip-btn" data-id="${trip.id}" >Delete Trip</button>
                     </div>
                     
    `;
    tripsContainer.appendChild(tripCard);

    // Delete Button
    const deleteBtn = tripCard.querySelector(".delete-trip-btn");
    deleteBtn.addEventListener("click", function () {
      const confirmDelete = confirm(
        "Are you sure you want to delete this trip?",
      );

      if (!confirmDelete) {
        return;
      }
      const tripId = Number(this.dataset.id);
      console.log("Raw ID:", this.dataset.id);
      console.log("Trip ID:", tripId);
      console.log("Current Trip:", trip);
      let updatedTrips = JSON.parse(localStorage.getItem("trips")) || [];
      console.log("Updated Trips:", JSON.parse(localStorage.getItem("trips")));
      console.log("Button ID:", tripId);
      console.log(
        "Saved Trip ID:",
        updatedTrips.map((trip) => trip.id),
      );
      updatedTrips = updatedTrips.filter(function (trip) {
        return trip.id !== tripId;
      });
      localStorage.setItem("trips", JSON.stringify(updatedTrips));

      tripCard.remove();
    });
    // Edit Button
    const editBtn = tripCard.querySelector(".edit-trip-btn");
    editBtn.addEventListener("click", function () {
      const tripId = Number(this.dataset.id);
      window.location.href = `plan-trip.html?id=${tripId}`;
    });
  });
}
