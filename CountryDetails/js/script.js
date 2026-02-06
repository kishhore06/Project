const cardsPerPage = 16;
let currentPage = 1;

let datas = [];
let cards = [];
let activeCards = [];

const cardContainer = document.querySelector(".card");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const pageNumbers = document.getElementById("page-numbers");
async function fetchData() {
    try {
        const response = await fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital");
        datas = await response.json();
        renderCards(datas);

    } catch (error) {
        console.log("Fetch Error:", error);
    }
}

function renderCards(list) {

    cardContainer.innerHTML = list
        .map(country => {

            let capitalCity = "Not Available";

            if (country.capital && country.capital.length > 0) {
                capitalCity = country.capital[0];
            }

            return `
            <div class="card_image">
                <img src="${country.flags.png}" alt="${country.name.common}"
                    onclick="openModal('${country.flags.png}', '${country.name.common}', '${capitalCity}')" >
                <h2>${country.name.common}</h2>
            </div>
            `;
        }).join("");

    cards = Array.from(document.getElementsByClassName("card_image"));
    activeCards = cards;

    currentPage = 1;

    displayPage();
    updatePagination();
}

function displayPage() {

    cards.forEach(card => {
        card.style.display = "none";
    });

    const start = (currentPage - 1) * cardsPerPage;
    const end = start + cardsPerPage;

    activeCards.forEach((card, index) => {
        if (index >= start && index < end) {
            card.style.display = "block";
        }
    });
}

function updatePagination() {

    const totalPages = Math.ceil(activeCards.length / cardsPerPage);

    pageNumbers.textContent = `Page ${currentPage} of ${totalPages}`;

    prevButton.style.pointerEvents =
        currentPage === 1 ? "none" : "auto";

    nextButton.style.pointerEvents =
        currentPage === totalPages ? "none" : "auto";
}

prevButton.addEventListener("click", (e) => {
    e.preventDefault();

    if (currentPage > 1) {
        currentPage--;
        displayPage();
        updatePagination();
    }
});

nextButton.addEventListener("click", (e) => {
    e.preventDefault();

    const totalPages = Math.ceil(activeCards.length / cardsPerPage);

    if (currentPage < totalPages) {
        currentPage++;
        displayPage();
        updatePagination();
    }
});

document.querySelectorAll(".page-link").forEach(link => {

    link.addEventListener("click", (e) => {
        e.preventDefault();
        const selectedPage = parseInt(link.dataset.page);

        currentPage = selectedPage;

        displayPage();
        updatePagination();
    });

});

function search() {

    const value = document.getElementById("search-input").value.toLowerCase();

    activeCards = cards.filter(card =>
        card.querySelector("h2")
            .innerText
            .toLowerCase()
            .includes(value)
    );

    if (value === "") {
        activeCards = cards;
    }

    currentPage = 1;
    displayPage();
    updatePagination();
}

function openModal(flag, name, capital) {

    document.getElementById("modal-flag").src = flag;
    document.getElementById("modal-name").innerText = name;
    document.getElementById("modal-capital").innerText = "Capital: " + capital;
    document.getElementById("countryModal").style.display = "flex";

    if (capital !== "Not Available") {
        getWeather(capital);
    } else {
        document.getElementById("modal-weather").innerText = "Weather: Not Available";
        document.getElementById("modal-temp").innerText = "Temp: Not Available";
    }
}

function closeModal() {
    document.getElementById("countryModal").style.display = "none";
}

// const apiKey = "Enter your Key"
async function getWeather(cityName) {

    try {
        const locationUrl =
            `https://dataservice.accuweather.com/locations/v1/cities/search?apikey=${apiKey}&q=${cityName}`;

        const locationResponse = await fetch(locationUrl);
        const locationData = await locationResponse.json();

        if (!locationData || locationData.length === 0) {
            throw new Error("City not found");
        }

        const locationKey = locationData[0].Key;

        const weatherUrl =
        
            `https://dataservice.accuweather.com/currentconditions/v1/${locationKey}?apikey=${apiKey}`;

        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();
        updateUI(weatherData[0]);

    } catch (error) {
        console.log("Weather Error:", error);
        document.getElementById("modal-weather").innerText = "Weather: Not Available";
        document.getElementById("modal-temp").innerText = "Temp: Not Available";
    }
}

function updateUI(data) {
    document.getElementById("modal-temp").innerText = `Temp: ${data.Temperature.Metric.Value} °C`;
    document.getElementById("modal-weather").innerText = `Weather: ${data.WeatherText}`;
}

fetchData();
