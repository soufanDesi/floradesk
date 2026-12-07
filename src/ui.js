const plantsGrid = document.querySelector("#plants-grid");




// stock message
function createStockBadge(quantity) {

    if (quantity <= 5) {
        return `
            <span class="absolute top-3 right-3 flex items-center gap-1 bg-white/85 backdrop-blur-md text-red-600 text-xs font-medium px-3 py-2 rounded-full shadow-sm">
            <span data-lucide="alert-triangle" class="w-3 h-3" aria-hidden="true"></span>
                Stock critique
            </span>
        `;
    }

    return "";
}


const total = document.querySelector("#plants-count");
//totale plants
function afficherNombreResultats(plants) {
    total.textContent = plants.length;
}




// meesage totalReferences, totalStock, totalValue (KPIs)
const totalReferences = document.querySelector("#total-references");
const totalStock = document.querySelector("#total-stock");
const totalValue = document.querySelector("#total-value");

export function afficherKPIs(plants) {

    const stock = plants.reduce(function (sum, plant) {
        return sum + plant.quantity;
    }, 0);

    const value = plants.reduce(function (sum, plant) {
        return sum + (plant.quantity * plant.price);
    }, 0);

    totalReferences.textContent = plants.length;
    totalStock.textContent = stock;
    totalValue.textContent = new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" }).format(value);

}



//creat card plant
function createPlantCard(plant) {

    const article = document.createElement("article");
    const badge = createStockBadge(plant.quantity);

    article.className = "bg-white/65 backdrop-blur-xl border border-white/90 rounded-[28px] p-3 shadow-sm hover:bg-white/90 hover:shadow-xl hover:-translate-y-1 transition-all duration-300";

    article.dataset.id = plant.id;

    article.innerHTML = `
        <div class="relative overflow-hidden rounded-2xl">

            <img class="w-full h-48 object-cover bg-accent/40" loading="lazy">
            ${badge}
        </div>

        <div class="p-3">

            <span class="plant-category inline-block text-xs font-medium text-secondary bg-accent/60 px-3 py-1 rounded-full"></span>

            <h3 class="plant-name text-xl font-semibold tracking-tight mt-3"></h3>

            <p class="scientific-name text-sm text-muted italic mt-1"></p>

            <div class="mt-5 space-y-3 text-sm text-muted">

                <p class="flex items-center gap-2">
                    <span data-lucide="sun" class="w-4 h-4 text-amber-600" aria-hidden="true"></span>
                    <span class="plant-exposition"></span>
                </p>

                <p class="flex items-center gap-2">
                    <span data-lucide="package" class="w-4 h-4" aria-hidden="true"></span>
                    <span class="plant-stock"></span>
                </p>

                <p class="flex items-center gap-2">
                    <span data-lucide="droplets" class="w-4 h-4 text-blue-500" aria-hidden="true"></span>
                    <span class="plant-watering"></span>
                </p>

            </div>

            <div class="flex items-center justify-between gap-2 border-t border-primary/10 mt-5 pt-4">

                <p class="plant-price text-2xl font-semibold tracking-tight text-secondary"></p>

                <div class="flex gap-2">

                    <button type="button" data-action="edit" aria-label="Modifier la plante"
                        class="bg-white/80 border border-white rounded-full p-3 text-secondary cursor-pointer hover:bg-accent shadow-sm transition-all duration-300 active:scale-95">
                        <span data-lucide="pencil" class="w-4 h-4" aria-hidden="true"></span>
                    </button>

                    <button type="button" data-action="delete" aria-label="Supprimer la plante"
                        class="bg-white/80 border border-white rounded-full p-3 text-red-600 cursor-pointer hover:bg-red-100 shadow-sm transition-all duration-300 active:scale-95">
                        <span data-lucide="trash-2" class="w-4 h-4" aria-hidden="true"></span>
                    </button>

                </div>

            </div>

        </div>
    `;

    const image = article.querySelector("img");

    if (plant.image) {

        image.src = plant.image;
        image.alt = plant.name;

    } else {

        image.outerHTML = `
        <div class="w-full h-48 bg-accent/40 flex flex-col items-center justify-center gap-2">

            <span data-lucide="sprout" class="w-12 h-12 text-secondary"></span>

            <p class="text-xs text-muted">
                Image non disponible
            </p>

        </div>
    `;
    }


    article.querySelector(".plant-category").textContent = plant.category;
    article.querySelector(".plant-name").textContent = plant.name;
    article.querySelector(".scientific-name").textContent = plant.scientificName;
    article.querySelector(".plant-exposition").textContent = `Exposition : ${plant.exposition}`;
    article.querySelector(".plant-watering").textContent = `Arrosage : ${plant.watering}`;
    article.querySelector(".plant-stock").textContent = `Stock : ${plant.quantity} unités`;
    article.querySelector(".plant-price").textContent = `${plant.price} DH`;

    return article;
}



// afficher palnts
export function afficherPlants(plants, totalPlants = plants.length) {

    plantsGrid.replaceChildren();
    afficherNombreResultats(plants);

    if (plants.length === 0) {

        if (totalPlants === 0) {

            afficherEmptyState();

        } else {

            afficherAucunResultat();

        }

        return;
    }


    plants.forEach(function (plant) {

        const card = createPlantCard(plant);

        plantsGrid.appendChild(card);

    });


    lucide.createIcons();
}



//reload
export function afficherChargement() {

    plantsGrid.innerHTML = `
        <div class="col-span-full flex flex-col items-center justify-center py-20 gap-4">

            <div class="w-10 h-10 border-4 border-accent border-t-secondary rounded-full animate-spin"></div>

            <p class="text-muted">
                Chargement des plantes...
            </p>

        </div>
    `;

}

//error message
export function afficherErreur(message) {

    plantsGrid.innerHTML = `
        <div class="col-span-full flex flex-col items-center justify-center py-20 gap-4">

            <span data-lucide="alert-circle" class="w-10 h-10 text-red-500"></span>

            <p class="error-message text-red-600"></p>

        </div>
    `;

    plantsGrid.querySelector(".error-message").textContent = message;

    lucide.createIcons();
}


//message 0 plants
function afficherEmptyState() {

    plantsGrid.innerHTML = `
        <div class="col-span-full flex flex-col items-center justify-center py-20 gap-4">

            <div class="bg-accent/60 rounded-full p-6">
                <span data-lucide="sprout" class="w-10 h-10 text-secondary"></span>
            </div>

            <h3 class="text-xl font-semibold text-primary">
                Aucune plante dans l'inventaire
            </h3>

            <p class="text-sm text-muted text-center">
                Ajoutez votre première plante pour commencer.
            </p>

        </div>
    `;

    lucide.createIcons();
}

// message 0 result
function afficherAucunResultat() {

    plantsGrid.innerHTML = `
        <div class="col-span-full flex flex-col items-center justify-center py-20 gap-4">

            <div class="bg-accent/60 rounded-full p-6">
                <span data-lucide="search-x" class="w-10 h-10 text-secondary"></span>
            </div>

            <h3 class="text-xl font-semibold text-primary">
                Aucune plante trouvée
            </h3>

            <p class="text-sm text-muted text-center">
                Modifiez votre recherche ou vos filtres.
            </p>

        </div>
    `;

    lucide.createIcons();

}


export function afficherErreurInput(input, message) {

    const erreur = document.querySelector(`#${input.id}-error`);

    erreur.textContent = message;

    if (message !== "") {

        input.classList.add("field-error");
        input.setAttribute("aria-invalid", "true");

    } else {

        input.classList.remove("field-error");
        input.setAttribute("aria-invalid", "false");

    }
}


// pop notification
export function afficherSucces(message) {

    const success = document.querySelector("#success-message");
    const text = document.querySelector("#success-text");

    text.textContent = message;

    success.classList.remove("hidden");

    setTimeout(function () {

        success.classList.add("hidden");

    }, 3000);

}


function getConseil(weather) {

    if (weather.temperature_2m >= 30) {

        return "Arrosez les plantes tôt le matin ou en soirée.";

    } else if (weather.wind_speed_10m >= 40) {

        return "Protégez les plantes fragiles du vent.";

    } else if (weather.precipitation > 0) {

        return "Vérifiez l'humidité du sol avant d'arroser.";

    } else if (weather.temperature_2m <= 5) {

        return "Protégez les plantes sensibles au froid.";

    } else {

        return "Conditions favorables à l'entretien des plantes.";

    }

}

const temperature = document.querySelector("#temperature");
const wind = document.querySelector("#wind");
const rain = document.querySelector("#rain");

const weatherTitle = document.querySelector("#weather-title");
const weatherAdvice = document.querySelector("#weather-advice");
const weatherBox = document.querySelector("#weather-box");

//affiche meteo
export function afficherMeteo(weather) {

    temperature.textContent = `${weather.temperature_2m} °C`;

    wind.textContent = `${weather.wind_speed_10m} km/h`;

    rain.textContent = `${weather.precipitation} mm`;

    weatherTitle.textContent = "Conseil d'entretien";

    weatherBox.classList.remove("bg-red-100");
    weatherBox.classList.add("bg-accent/60");

    weatherAdvice.classList.remove("text-red-600");
    weatherAdvice.classList.add("text-secondary");

    weatherTitle.classList.remove("text-red-600");

    const conseil = getConseil(weather);
    weatherAdvice.textContent = conseil;

    temperature.classList.remove("animate-pulse");
    wind.classList.remove("animate-pulse");
    rain.classList.remove("animate-pulse");

}


export function afficherErreurMeteo(message) {

    temperature.textContent = "-- °C";
    wind.textContent = "-- km/h";
    rain.textContent = "-- mm";

    weatherTitle.textContent = "Erreur météo";
    weatherAdvice.textContent = message;

    weatherBox.classList.remove("bg-accent/60");
    weatherBox.classList.add("bg-red-100");

    weatherAdvice.classList.remove("text-secondary");
    weatherAdvice.classList.add("text-red-600");

    weatherTitle.classList.add("text-red-600");

    temperature.classList.remove("animate-pulse");
    wind.classList.remove("animate-pulse");
    rain.classList.remove("animate-pulse");

}

export function afficherChargementMeteo() {

    temperature.textContent = "-- °C";
    wind.textContent = "-- km/h";
    rain.textContent = "-- mm";

    temperature.classList.add("animate-pulse");
    wind.classList.add("animate-pulse");
    rain.classList.add("animate-pulse");

    weatherTitle.textContent = "Chargement";
    weatherAdvice.textContent = "Chargement de la météo...";

    weatherBox.classList.remove("bg-red-100");
    weatherBox.classList.add("bg-accent/60");

    weatherAdvice.classList.remove("text-red-600");
    weatherAdvice.classList.add("text-secondary");

    weatherTitle.classList.remove("text-red-600");

}