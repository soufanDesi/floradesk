import { getPlants, getCoordinates, getWeather } from "./api.js";
import { afficherPlants, afficherKPIs, afficherChargement, afficherErreur, afficherErreurInput, afficherSucces, afficherMeteo, afficherErreurMeteo, afficherChargementMeteo } from "./ui.js";
import { validerNom, validerSelect, validerPrix, validerQuantite, validerImage, validerFormulaire } from "./validation.js"
import { savePlants, getSavedPlants, saveCity, getSavedCity } from "./storage.js";

let plants = [];
let deleteId = null;
let editId = null;

const modal = document.querySelector("#plant-modal");
const addPlant = document.querySelector("#add-plant");
const closeModal = document.querySelector("#close-modal");
const cancelModal = document.querySelector("#cancel-modal");

const plantName = document.querySelector("#plant-name");
const scientificName = document.querySelector("#scientific-name");
const plantCategory = document.querySelector("#plant-category");
const plantExposure = document.querySelector("#plant-exposure");
const plantWatering = document.querySelector("#plant-watering");
const plantQuantity = document.querySelector("#plant-quantity");
const plantPrice = document.querySelector("#plant-price");
const plantImage = document.querySelector("#plant-image");

const plantForm = document.querySelector("#plant-form");

addPlant.addEventListener("click", function () {
    editId = null;
    plantForm.reset();

    modalTitle.textContent = "Ajouter une plante";

    modal.showModal();
});


closeModal.addEventListener("click", function () {
    modal.close();
});


cancelModal.addEventListener("click", function () {
    modal.close();
});


lucide.createIcons();


//validation nom
plantName.addEventListener("blur", function () {

    const nom = plantName.value;

    const erreur = validerNom(nom);

    console.log(erreur);
    afficherErreurInput(plantName, erreur);

});

// validation 
scientificName.addEventListener("blur", function () {

    const nom = scientificName.value;

    const erreur = validerNom(nom);

    console.log(erreur);
    afficherErreurInput(scientificName, erreur);

});

// validation categorie
plantCategory.addEventListener("blur", function () {

    const category = plantCategory.value;

    const erreur = validerSelect(category);

    afficherErreurInput(plantCategory, erreur);

});

// validation exposition
plantExposure.addEventListener("blur", function () {
    const nom = plantExposure.value;

    const erreur = validerSelect(nom);

    afficherErreurInput(plantExposure, erreur);
})

// validation watering
plantWatering.addEventListener("blur", function () {

    const watering = plantWatering.value;

    const erreur = validerSelect(watering);

    afficherErreurInput(plantWatering, erreur);

});

// vvalidation quantity
plantQuantity.addEventListener("blur", function () {
    const quantite = plantQuantity.value;

    const erreur = validerQuantite(quantite)

    afficherErreurInput(plantQuantity, erreur);
})

// validation prix
plantPrice.addEventListener("blur", function () {
    const price = plantPrice.value;

    const erreur = validerPrix(price)

    afficherErreurInput(plantPrice, erreur);
})

// validation image
plantImage.addEventListener("blur", function () {
    const link = plantImage.value;

    const erreur = validerImage(link)

    afficherErreurInput(plantImage, erreur);
})

function getFormData() {

    const donnees = {
        name: plantName.value.trim(),
        scientificName: scientificName.value.trim(),
        category: plantCategory.value.trim(),
        exposition: plantExposure.value.trim(),
        watering: plantWatering.value.trim(),
        quantity: plantQuantity.value.trim(),
        price: plantPrice.value.trim(),
        image: plantImage.value.trim()
    };

    return donnees;
}
function createPlant(donnees) {

    const plant = {
        id: crypto.randomUUID(),
        name: donnees.name,
        scientificName: donnees.scientificName,
        category: donnees.category,
        exposition: donnees.exposition,
        watering: donnees.watering,
        quantity: Number(donnees.quantity),
        price: Number(donnees.price.replace(",", ".")),
        image: donnees.image
    };

    return plant;
}

function afficherErreurs(erreurs) {

    afficherErreurInput(plantName, erreurs.name);
    afficherErreurInput(scientificName, erreurs.scientificName);
    afficherErreurInput(plantCategory, erreurs.category);
    afficherErreurInput(plantExposure, erreurs.exposition);
    afficherErreurInput(plantWatering, erreurs.watering);
    afficherErreurInput(plantQuantity, erreurs.quantity);
    afficherErreurInput(plantPrice, erreurs.price);
    afficherErreurInput(plantImage, erreurs.image);

}

//ajout
plantForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const donnees = getFormData();
    const erreurs = validerFormulaire(donnees);
    afficherErreurs(erreurs);

    if (erreurs.name !== "" || erreurs.scientificName !== "" || erreurs.category !== "" || erreurs.exposition !== "" || erreurs.quantity !== "" || erreurs.price !== "" || erreurs.image !== "" || erreurs.watering !== "") {
        return;
    }


    if (editId === null) {
        const nouvellePlante = createPlant(donnees);
        plants = [...plants, nouvellePlante];

    } else {

        const index = plants.findIndex(function (plant) {

            return plant.id === editId;

        });

        if (index === -1) {
            return;
        }

        plants[index] = { ...plants[index], name: donnees.name, scientificName: donnees.scientificName, category: donnees.category, exposition: donnees.exposition, watering: donnees.watering, quantity: Number(donnees.quantity), price: Number(donnees.price.replace(",", ".")), image: donnees.image };

    }

    savePlants(plants);

    filtrerPlants();
    afficherKPIs(plants);

    plantForm.reset();
    modal.close();

    if (editId === null) {

        afficherSucces("Plante ajoutée avec succès.");

    } else {

        afficherSucces("Plante modifiée avec succès.");

    }
    editId = null;
})



const plantsGrid = document.querySelector("#plants-grid");

const deleteModal = document.querySelector("#delete-modal");
const deleteName = document.querySelector("#delete-name");
const cancelDelete = document.querySelector("#cancel-delete");
const confirmDelete = document.querySelector("#confirm-delete");
const modalTitle = document.querySelector("#modal-title");

function remplirFormulaire(plant) {

    plantName.value = plant.name;
    scientificName.value = plant.scientificName;
    plantCategory.value = plant.category;
    plantExposure.value = plant.exposition;
    plantWatering.value = plant.watering;
    plantQuantity.value = plant.quantity;
    plantPrice.value = plant.price;
    plantImage.value = plant.image;

}
//delet and edite
plantsGrid.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    if (button.dataset.action === "delete") {

        const article = button.closest("article");

        const id = article.dataset.id;


        const plant = plants.find(function (plant) {
            return id === plant.id;
        });

        if (!plant) {
            return;
        }

        deleteId = plant.id

        deleteName.textContent = plant.name;

        deleteModal.showModal();


    }

    if (button.dataset.action === "edit") {

        const article = button.closest("article");

        const id = article.dataset.id;

        const plant = plants.find(function (plant) {

            return plant.id === id;

        });

        if (!plant) {
            return;
        }

        editId = plant.id;

        remplirFormulaire(plant);
        modalTitle.textContent = "Modifier une plante";
        modal.showModal();

    }
});

cancelDelete.addEventListener("click", function () {

    deleteModal.close();

});

confirmDelete.addEventListener("click", function () {

    plants = plants.filter(function (plant) {

        return plant.id !== deleteId;

    });

    savePlants(plants);

    filtrerPlants()
    afficherKPIs(plants);

    deleteModal.close();

    deleteId = null;

    afficherSucces("Plante supprimée avec succès.");

});



const search = document.querySelector("#search");
const categoryFilter = document.querySelector("#category-filter");
const sort = document.querySelector("#sort");

// search , filter , tri...
function filtrerPlants() {

    const recherche = search.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const tri = sort.value;

    const resultat = plants.filter(function (plant) {

        return (plant.name.toLowerCase().includes(recherche) || plant.scientificName.toLowerCase().includes(recherche)) && (category === "all" || plant.category === category);

    });

    if (tri === "price-asc") {

        resultat.sort(function (a, b) {

            return a.price - b.price;

        });

    }

    if (tri === "price-desc") {

        resultat.sort(function (a, b) {

            return b.price - a.price;

        });

    }

    if (tri === "stock-asc") {

        resultat.sort(function (a, b) {

            return a.quantity - b.quantity;

        });

    }

    if (tri === "stock-desc") {

        resultat.sort(function (a, b) {

            return b.quantity - a.quantity;

        });

    }

    if (tri === "name-asc") {

        resultat.sort(function (a, b) {

            return a.name.localeCompare(b.name);

        });

    }

    if (tri === "name-desc") {

        resultat.sort(function (a, b) {

            return b.name.localeCompare(a.name);

        });

    }

    afficherPlants(resultat, plants.length);

}

search.addEventListener("input", function () {

    filtrerPlants();

});

categoryFilter.addEventListener("change", function () {

    filtrerPlants();

});

sort.addEventListener("change", function () {

    filtrerPlants();

});



async function init() {

    afficherChargement();

    try {

        const savedPlants = getSavedPlants();

        if (savedPlants === null) {

            plants = await getPlants();
            savePlants(plants);

        } else {

            plants = savedPlants;

        }

        console.log(plants);
        afficherPlants(plants);
        afficherKPIs(plants);

    } catch (error) {

        afficherErreur(error.message)
        console.log(error.message);

    }

}
init();


const city = document.querySelector("#city");

async function chargerMeteo() {

    const ville = city.value;
    afficherChargementMeteo();
    try {

        const coordinates = await getCoordinates(ville);

        const weather = await getWeather(coordinates.latitude, coordinates.longitude);

        afficherMeteo(weather);

    } catch (error) {

        afficherErreurMeteo(error.message);

    }

}

const savedCity = getSavedCity();

if (savedCity !== null) {

    city.value = savedCity;

}

chargerMeteo();

city.addEventListener("change", function () {

    saveCity(city.value);

    chargerMeteo();

});