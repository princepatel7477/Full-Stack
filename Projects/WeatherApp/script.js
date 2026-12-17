
const API_KEY = "5bbb3768d232c952913c56d5597d6c37";

let weatherData = null;
let forecastData = null;
let currentUnit = "C";

const BASE_URL = "https://api.openweathermap.org/data/2.5";

async function GetWeather() {

    const city = document.getElementById("city").value.trim();

    if (!city) {
        showMessage("Please enter your city name!");
        return;
    }

    try {

        setLoading(true);
        showMessage("");

        const Location = await getGeoLocation(city);

        if (!Location) {
            throw new Error("City not found!");
        }

        await getWeatherByCoordinates(Location.lat, Location.lon);

    } catch (error) {

        showMessage(error.message);

    } finally {

        setLoading(false);

    }
}


async function getGeoLocation(city) {

    const API_URL = `${BASE_URL.replace("/data/2.5", "")}/weather?appid=${API_KEY}`;

    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`;

    const res = await fetch(url);

    if (!res.ok) {
        throw new Error("Location search failed. Check API key.");
    }

    const data = await res.json();

    if (!data.length) {
        return null;
    }

    return {
        lat: data[0].lat,
        lon: data[0].lon,
        name: data[0].name,
        country: data[0].country
    };
}

async function getWeatherByCoordinates(lat, lon) {

    const params = `lat=${lat}&lon=${lon}&appid=${API_KEY}`;

    const [weatherRes, forecastRes] = await Promise.all([

        fetch(`${BASE_URL}/weather?${params}`),

        fetch(`${BASE_URL}/forecast?${params}`)

    ]);

    if (!weatherRes.ok || !forecastRes.ok) {
        throw new Error("Weather data could not be loaded. Check API access.");
    }

    weatherData = await weatherRes.json();
    forecastData = await forecastRes.json();

    displayWeather(weatherData);
    displayHourlyForecast(forecastData);
    displayDailyForecast(forecastData);
}


// Generate complete weather dashboard
function generateWeatherUI() {

    document.getElementById("weatherContent").innerHTML = `

        <div class="weather-dashboard">

            <div class="weather-main glass-card">

                <div class="weather-heading">
                    <div>
                        <p class="section-label">CURRENT WEATHER</p>
                        <h2 id="cityName">--</h2>
                        <p id="currentDate" style="color:#a8b9d8"></p>
                    </div>
                    <span class="weather-tag">● LIVE</span>
                </div>

                <div class="temperature-section">

                    <div>
                        <div class="temperature">
                            <h1 id="temp">--</h1>
                            <span id="tempUnit">°C</span>
                        </div>

                        <h3 id="weatherDescription" class="weather-description">--</h3>

                        <p class="feels-like">
                            Feels like <strong id="feelsLike">--</strong>
                        </p>
                    </div>

                    <div class="weather-visual">
                        <img id="weatherIcon" src="" alt="Weather">
                    </div>

                </div>

                <div class="unit-toggle">
                    <button id="celsiusBtn" class="active" onclick="changeUnit('C')">°C</button>
                    <button id="fahrenheitBtn" onclick="changeUnit('F')">°F</button>
                </div>

            </div>


            <div class="details-card glass-card">

                <p class="section-label">WEATHER DETAILS</p>
                <h2>Today's Highlights</h2>

                <div class="details-grid">

                    ${createDetail("droplet-half", "Humidity", "humidity", "%")}

                    ${createDetail("wind", "Wind Speed", "wind", " m/s")}

                    ${createDetail("speedometer2", "Pressure", "pressure", " hPa")}

                    ${createDetail("eye", "Visibility", "visibility", " km")}

                    ${createDetail("sunrise", "Sunrise", "sunrise", "")}

                    ${createDetail("sunset", "Sunset", "sunset", "")}

                </div>

            </div>

        </div>


        <div class="forecast-section glass-card">

            <div class="section-heading">
                <div>
                    <p class="section-label">NEXT FEW HOURS</p>
                    <h2>Hourly Forecast</h2>
                </div>
                <i class="bi bi-clock-history"></i>
            </div>

            <div class="hourly-list" id="hourlyForecast"></div>

        </div>


        <div class="forecast-section glass-card">

            <div class="section-heading">
                <div>
                    <p class="section-label">UPCOMING WEATHER</p>
                    <h2>5-Day Forecast</h2>
                </div>
                <i class="bi bi-calendar-week"></i>
            </div>

            <div class="daily-list" id="dailyForecast"></div>

        </div>


        <footer>
            Made with <i class="bi bi-heart-fill"></i> by Mausam Ka Haal
            <p>Powered by OpenWeather</p>
        </footer>

    `;
}


function createDetail(icon, label, id, unit) {

    return `
        <div class="detail-item">
            <div class="detail-icon">
                <i class="bi bi-${icon}"></i>
            </div>

            <div>
                <p>${label}</p>
                <h3 id="${id}">--${unit}</h3>
            </div>
        </div>
    `;
}


function displayWeather(data) {

    if (!document.getElementById("temp")) {
        generateWeatherUI();
    }

    document.getElementById("cityName").innerText =
        `${data.name}, ${data.sys.country}`;

    document.getElementById("currentDate").innerText =
        new Date((data.dt + data.timezone) * 1000)
            .toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                timeZone: "UTC"
            });

    document.getElementById("temp").innerText =
        convertTemp(data.main.temp);

    document.getElementById("tempUnit").innerText =
        `°${currentUnit}`;

    document.getElementById("feelsLike").innerText =
        `${convertTemp(data.main.feels_like)}°${currentUnit}`;

    document.getElementById("weatherDescription").innerText =
        data.weather[0].description;

    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    document.getElementById("humidity").innerText =
        `${data.main.humidity}%`;

    document.getElementById("wind").innerText =
        `${data.wind.speed} m/s`;

    document.getElementById("pressure").innerText =
        `${data.main.pressure} hPa`;

    document.getElementById("visibility").innerText =
        `${(data.visibility / 1000).toFixed(1)} km`;

    document.getElementById("sunrise").innerText =
        formatTime(data.sys.sunrise, data.timezone);

    document.getElementById("sunset").innerText =
        formatTime(data.sys.sunset, data.timezone);

}


function convertTemp(kelvin) {

    const celsius = kelvin - 273.15;

    if (currentUnit === "F") {
        return Math.round((celsius * 9 / 5) + 32);
    }

    return Math.round(celsius);
}


// Celsius / Fahrenheit
function changeUnit(unit) {

    currentUnit = unit;

    document.getElementById("celsiusBtn")
        .classList.toggle("active", unit === "C");

    document.getElementById("fahrenheitBtn")
        .classList.toggle("active", unit === "F");

    if (weatherData) {

        displayWeather(weatherData);
        displayHourlyForecast(forecastData);
        displayDailyForecast(forecastData);

    }
}

function displayHourlyForecast(data) {

    const container = document.getElementById("hourlyForecast");

    if (!container) return;

    container.innerHTML = "";

    data.list.slice(0, 6).forEach(item => {

        const time = new Date(item.dt_txt.replace(" ", "T") + "Z");

        const hour = time.toLocaleTimeString("en-IN", {
            hour: "numeric",
            minute: "2-digit",
            timeZone: "UTC"
        });

        const temp = convertTemp(item.main.temp);
        const icon = item.weather[0].icon;

        container.innerHTML += `

            <div class="hour-card">

                <p>${hour}</p>

                <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather">

                <h3>${temp}°${currentUnit}</h3>

            </div>

        `;

    });

}
function displayDailyForecast(data) {

    const container = document.getElementById("dailyForecast");

    if (!container) return;

    container.innerHTML = "";

    const days = {};

    data.list.forEach(item => {

        const date = item.dt_txt.split(" ")[0];

        if (!days[date]) {
            days[date] = [];
        }

        days[date].push(item);

    });

    Object.values(days).slice(0, 5).forEach((items, index) => {

        const selected = items.reduce((best, item) => {

            const hour = Number(item.dt_txt.slice(11, 13));
            const bestHour = Number(best.dt_txt.slice(11, 13));

            return Math.abs(hour - 12) < Math.abs(bestHour - 12)
                ? item
                : best;

        });

        const date = new Date(selected.dt * 1000);

        const day = index === 0
            ? "Today"
            : date.toLocaleDateString("en-US", {
                weekday: "long"
            });

        const temps = items.map(item => item.main.temp);

        const max = convertTemp(Math.max(...temps));
        const min = convertTemp(Math.min(...temps));

        const icon = selected.weather[0].icon;
        const description = selected.weather[0].description;

        container.innerHTML += `

            <div class="day-card">

                <h3>${day}</h3>

                <img
                    src="https://openweathermap.org/img/wn/${icon}@2x.png"
                    alt="weather"
                >

                <p class="day-description">${description}</p>

                <p class="day-temp">
                    ${max}° <span>${min}°</span>
                </p>

            </div>

        `;

    });

}


// Current GPS location
function getCurrentLocation() {

    if (!navigator.geolocation) {
        showMessage("Location is not supported by your browser.");
        return;
    }

    showMessage("Getting your current location...");

    navigator.geolocation.getCurrentPosition(

        async position => {

            try {

                setLoading(true);

                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                await getWeatherByCoordinates(lat, lon);

                const url = `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`;

                const response = await fetch(url);
                const location = await response.json();

                if (location.length) {
                    document.getElementById("city").value = location[0].name;
                }

                showMessage("");

            } catch (error) {

                showMessage(error.message);

            } finally {

                setLoading(false);

            }

        },

        error => {

            showMessage(
                error.code === 1
                    ? "Please allow location permission."
                    : "Unable to get your current location."
            );

        }

    );

}

function formatTime(timestamp, timezone) {

    const date = new Date((timestamp + timezone) * 1000);

    return date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC"
    });

}

function showMessage(text) {
    document.getElementById("message").innerText = text;
}

function setLoading(loading) {

    const btn = document.getElementById("searchBtn");

    btn.disabled = loading;

    btn.innerText = loading ? "Loading..." : "Search";

}

GetWeather("Bhopal");
