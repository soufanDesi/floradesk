import { getPlants } from "./api.js";
import { afficherPlants, afficherKPIs, afficherChargement, afficherErreur, afficherErreurInput } from "./ui.js";
import { validerNom } from "./validation.js"

const plants = [];

const modal = document.querySelector("#plant-modal");
const addPlant = document.querySelector("#add-plant");
const closeModal = document.querySelector("#close-modal");
const cancelModal = document.querySelector("#cancel-modal");

const plantName = document.querySelector("#plant-name");
const scientificName = document.querySelector("#scientific-name");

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

scientificName.addEventListener("blur", function () {

    const nom = scientificName.value;

    const erreur = validerNom(nom);

    console.log(erreur);
    afficherErreurInput(scientificName, erreur);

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


