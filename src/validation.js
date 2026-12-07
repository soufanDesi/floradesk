const regexNom = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/;
const regexQuantite = /^\d+$/;
const regexPrix = /^\d+([.,]\d{1,2})?$/;
const regexImage = /^https?:\/\/[^\s]+$/i;;
// /^https?:\/\/\S+\.(jpe?g|png|webp|gif|svg)$/i;

export function validerNom(nom) {

    if (!regexNom.test(nom.trim())) {

        return "Le nom doit contenir entre 2 et 40 caractères valides.";

    }

    return "";
}


export function validerSelect(value) {

    if (value.trim() === "") {

        return "Veuillez sélectionner une option.";

    }

    return "";
}

export function validerQuantite(quantite) {

    if (!regexQuantite.test(quantite.trim())) {

        return "Veuillez saisir une quantité entière positive ou nulle.";

    }

    return "";
}

export function validerPrix(prix) {

    if (!regexPrix.test(prix.trim())) {

        return "Veuillez saisir un prix valide.";

    }

    if (Number(prix.trim().replace(",", ".")) <= 0) {

        return "Le prix doit être supérieur à 0.";

    }

    return "";
}


export function validerImage(image) {

    if (image.trim() === "") {
        return "";
    }

    if (!regexImage.test(image.trim())) {
        return "Veuillez saisir une URL d'image valide.";
    }

    return "";
}


export function validerFormulaire(donnees) {

    const erreurs = {
        name: validerNom(donnees.name),
        scientificName: validerNom(donnees.scientificName),
        category: validerSelect(donnees.category),
        exposition: validerSelect(donnees.exposition),
        watering: validerSelect(donnees.watering),
        quantity: validerQuantite(donnees.quantity),
        price: validerPrix(donnees.price),
        image: validerImage(donnees.image)
    };

    return erreurs;
}