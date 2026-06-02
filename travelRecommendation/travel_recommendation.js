const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const results = document.getElementById("results");

let travelData = {};

fetch("travel_recommendation_api.json")
    .then(response => response.json())
    .then(data => {
        travelData = data;
        console.log(travelData);
    })
    .catch(error => console.log("Error:", error));

function searchRecommendation() {
    const keyword = searchInput.value.toLowerCase();
    results.innerHTML = "";

    let recommendations = [];

    if (keyword.includes("playa") || keyword.includes("playas") || keyword.includes("beach")) {
        recommendations = travelData.beaches;
    } else if (keyword.includes("templo") || keyword.includes("templos") || keyword.includes("temple")) {
        recommendations = travelData.temples;
    } else if (keyword.includes("pais") || keyword.includes("país") || keyword.includes("paises") || keyword.includes("países") || keyword.includes("country")) {
        travelData.countries.forEach(country => {
            country.cities.forEach(city => {
                recommendations.push(city);
            });
        });
    } else {
        results.innerHTML = "<p>No se encontraron recomendaciones.</p>";
        return;
    }

    displayResults(recommendations);
}

function displayResults(recommendations) {
    recommendations.forEach(place => {
        const card = document.createElement("div");

        card.innerHTML = `
            <h3>${place.name}</h3>
            <img src="${place.imageUrl}" alt="${place.name}" width="300">
            <p>${place.description}</p>
        `;

        results.appendChild(card);
    });
}

function clearResults() {
    searchInput.value = "";
    results.innerHTML = "";
}

searchBtn.addEventListener("click", searchRecommendation);
clearBtn.addEventListener("click", clearResults);