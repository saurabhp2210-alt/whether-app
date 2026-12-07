async function getWeather() { /*  to use await on it */

    const city = document.getElementById("city").value;

    if (!city.trim()) {
        alert("Please enter a city name");
        return;
    }

    try { /*for api operation*/

        // STEP 1: Find city coordinates

        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

        const geoResponse = await fetch(geoURL);

        const geoData = await geoResponse.json();

        if (!geoData.results) {
            alert("City not found");
            return;
        }

        const latitude = geoData.results[0].latitude;
        const longitude = geoData.results[0].longitude;
        const cityName = geoData.results[0].name;

        // STEP 2: Fetch weather information

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`;

        const weatherResponse = await fetch(weatherURL);

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        // STEP 3: Display information

        document.getElementById("cityName").innerText = cityName;

        document.getElementById("temperature").innerText =
            current.temperature_2m + " °C";

        document.getElementById("humidity").innerText =
            current.relative_humidity_2m;

        document.getElementById("wind").innerText =
            current.wind_speed_10m;

        document.getElementById("feels").innerText =
            current.apparent_temperature;

        document.getElementById("condition").innerText =
            "Weather Code: " + current.weather_code;

    } catch (error) {/* in case of any failure */

        alert("Something went wrong!");

        console.log(error);

    }
}