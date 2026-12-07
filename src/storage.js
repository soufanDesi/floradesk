export function savePlants(plants) {

    localStorage.setItem("plants", JSON.stringify(plants));

}

export function getSavedPlants() {

    const data = localStorage.getItem("plants");

    return JSON.parse(data);

}

export function saveCity(city) {

    localStorage.setItem("city", city);

}

export function getSavedCity() {

    return localStorage.getItem("city");

}