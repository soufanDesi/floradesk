


export async function getPlants() {

    const response = await fetch("./data/plants.json");

    if (!response.ok) {
        throw new Error("Impossible de charger les plantes");
    }

    const data = await response.json();

    return data.plants;
}


export async function getCoordinates(city) {

    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&countryCode=MA`);

    if (!response.ok) {

        throw new Error("Impossible de rechercher la ville");

    }
    const data = await response.json();

    if (!data.results || data.results.length === 0) {

        throw new Error("Ville introuvable");

    }

    const latitude = data.results[0].latitude;
    const longitude = data.results[0].longitude;

    return { latitude: latitude, longitude: longitude };

}


export async function getWeather(latitude, longitude) {

    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`);

    if (!response.ok) {

        throw new Error("Impossible de charger la météo");

    }
    
    const data = await response.json();



    return data.current;

}