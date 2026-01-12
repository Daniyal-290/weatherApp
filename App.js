const container = document.querySelector('.container');
const search = document.querySelector('.search-box button');
const weatherBox = document.querySelector('.weather-box');
const weatherDetails = document.querySelector('.weather-details');
const error404 = document.querySelector('.not-found');
const cityInput = document.getElementById('cityInput');


const getWeatherIcon = (code) => {
    if (code === 0) return 'https://cdn-icons-png.flaticon.com/512/869/869869.png'; 
    if (code >= 1 && code <= 3) return 'https://cdn-icons-png.flaticon.com/512/1163/1163661.png'; 
    if (code >= 51 && code <= 67) return 'https://cdn-icons-png.flaticon.com/512/1163/1163657.png'; 
    if (code >= 71 && code <= 77) return 'https://cdn-icons-png.flaticon.com/512/2315/2315309.png'; 
    if (code >= 95) return 'https://cdn-icons-png.flaticon.com/512/1146/1146860.png'; 

    return 'https://cdn-icons-png.flaticon.com/512/1163/1163661.png'; 
};

const getWeatherDescription = (code) => {
    const codes = {
        0: 'Clear Sky',
        1: 'Mainly Clear',
        2: 'Partly Cloudy',
        3: 'Overcast',
        45: 'Foggy',
        48: 'Depositing Rime Fog',
        51: 'Light Drizzle',
        53: 'Moderate Drizzle',
        55: 'Dense Drizzle',
        61: 'Slight Rain',
        63: 'Moderate Rain',
        65: 'Heavy Rain',
        71: 'Slight Snow',
        73: 'Moderate Snow',
        75: 'Heavy Snow',
        95: 'Thunderstorm'
    };
    return codes[code] || 'Unknown';
};

search.addEventListener('click', async () => {
    const city = document.querySelector('.search-box input').value;

    if (city === '') return;

    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            container.style.height = '400px';
            weatherBox.style.display = 'none';
            weatherDetails.style.display = 'none';
            error404.style.display = 'block';
            error404.classList.add('fadeIn');
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&relativehumidity_2m=true&windspeed_unit=kmh`;

        const weatherUrlV2 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;

        const weatherResponse = await fetch(weatherUrlV2);
        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        error404.style.display = 'none';
        error404.classList.remove('fadeIn');

        const image = document.querySelector('.weather-box img');
        const temperature = document.querySelector('.weather-box .temperature');
        const description = document.querySelector('.weather-box .description');
        const humidity = document.querySelector('.weather-details .humidity span');
        const wind = document.querySelector('.weather-details .wind span');

        image.src = getWeatherIcon(current.weather_code);
        temperature.innerHTML = `${Math.round(current.temperature_2m)}<span>°C</span>`;
        description.innerHTML = getWeatherDescription(current.weather_code);
        humidity.innerHTML = `${current.relative_humidity_2m}%`;
        wind.innerHTML = `${current.wind_speed_10m} km/h`;

        weatherBox.style.display = 'block';
        weatherDetails.style.display = 'flex';
        weatherBox.classList.add('fadeIn');
        weatherDetails.classList.add('fadeIn');

        container.style.height = '590px';

    } catch (error) {
        console.error(error);
    }
});

cityInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        search.click();
    }
});
