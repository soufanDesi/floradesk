import { getPlants } from "./api.js";
import { afficherPlants, afficherKPIs, afficherChargement, afficherErreur, afficherErreurInput, afficherSucces } from "./ui.js";
import { validerNom, validerSelect, validerPrix, validerQuantite, validerImage, validerFormulaire } from "./validation.js"

let plants = [];
let deleteId = null;

const modal = document.querySelector("#plant-modal");
const addPlant = document.querySelector("#add-plant");
const closeModal = document.querySelector("#close-modal");
const cancelModal = document.querySelector("#cancel-modal");

const plantName = document.querySelector("#plant-name");
const scientificName = document.querySelector("#scientific-name");
const plantCategory = document.querySelector("#plant-category");
const plantExposure = document.querySelector("#plant-exposure");
const plantQuantity = document.querySelector("#plant-quantity");
const plantPrice = document.querySelector("#plant-price");
const plantImage = document.querySelector("#plant-image");

const plantForm = document.querySelector("#plant-form");

addPlant.addEventListener("click", function () {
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
    afficherErreurInput(plantQuantity, erreurs.quantity);
    afficherErreurInput(plantPrice, erreurs.price);
    afficherErreurInput(plantImage, erreurs.image);

}


plantForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const donnees = getFormData();
    const erreurs = validerFormulaire(donnees);
    afficherErreurs(erreurs);

    if (erreurs.name !== "" || erreurs.scientificName !== "" || erreurs.category !== "" || erreurs.exposition !== "" || erreurs.quantity !== "" || erreurs.price !== "" || erreurs.image !== "") {
        return;
    }

    const nouvellePlante = createPlant(donnees);

    plants = [...plants, nouvellePlante];

    afficherPlants(plants);
    afficherKPIs(plants);

    plantForm.reset();
    modal.close();

    afficherSucces("Plante ajoutée avec succès.");
})



const plantsGrid = document.querySelector("#plants-grid");

const deleteModal = document.querySelector("#delete-modal");
const deleteName = document.querySelector("#delete-name");
const cancelDelete = document.querySelector("#cancel-delete");
const confirmDelete = document.querySelector("#confirm-delete");


//delet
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

        deleteId = plant.id

        deleteName.textContent = plant.name;

        deleteModal.showModal();

        confirmDelete.addEventListener("click", function () {

            plants = plants.filter(function (plant) {

                return plant.id !== deleteId;

            });

            afficherPlants(plants);
            afficherKPIs(plants);

            deleteModal.close();

            deleteId = null;

            afficherSucces("Plante supprimée avec succès.");

        });

    }
});

cancelDelete.addEventListener("click", function () {

    deleteModal.close();

});

async function init() {

    afficherChargement();

    try {

        const data = await getPlants();

        data.forEach(function (plant) {
            plants.push(plant);
        });

        console.log(plants);
        afficherPlants(plants);
        afficherKPIs(plants);

    } catch (error) {

        afficherErreur(error.message)
        console.log(error.message);

    }

}
init();


