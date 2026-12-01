const modal = document.querySelector("#plant-modal");
const addPlant = document.querySelector("#add-plant");
const closeModal = document.querySelector("#close-modal");
const cancelModal = document.querySelector("#cancel-modal");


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