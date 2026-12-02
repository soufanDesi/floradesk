const regexNom = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/;

export function validerNom(nom) {

    if (!regexNom.test(nom.trim())) {

        return "Le nom doit contenir entre 2 et 40 caractères valides.";

    }

    return "";
}


