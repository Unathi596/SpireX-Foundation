const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const locationBtn = document.getElementById("location-btn");
const message = document.getElementById("message");
const weatherSection = document.getElementById("weather");
const forecastBox = document.getElementById("forecast");

// Counts searches, so a slow old reply can't overwrite a newer one
let latestRequest = 0;

// Turn the API's weather code into a description, icon and background
function describeWeather(code, isDay = true) {
  if (code === 0) {
    return isDay
      ? { text: "Sunny", icon: "☀️", theme: "sunny" }
      : { text: "Clear night", icon: "🌙", theme: "night" };
  }
  if (code <= 2) return { text: "Partly cloudy", icon: isDay ? "⛅" : "☁️", theme: isDay ? "cloudy" : "night" };
  if (code === 3) return { text: "Cloudy", icon: "☁️", theme: "cloudy" };
  if (code <= 48) return { text: "Foggy", icon: "🌫️", theme: "cloudy" };
  if (code <= 67) return { text: "Rainy", icon: "🌧️", theme: "rainy" };
  if (code <= 77) return { text: "Snowy", icon: "❄️", theme: "snowy" };
  if (code <= 82) return { text: "Rain showers", icon: "🌦️", theme: "rainy" };
  if (code <= 86) return { text: "Snow showers", icon: "🌨️", theme: "snowy" };
  return { text: "Thunderstorm", icon: "⛈️", theme: "stormy" };
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

function showError(text) {
  weatherSection.hidden = true;
  document.body.className = "";
  showMessage(text, true);
}

async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Request failed");
  return response.json();
}

// Find the latitude and longitude of a city (null if not found)
async function findCity(name) {
  const params = new URLSearchParams({ name: name, count: 1 });
  const data = await getJSON(`${GEO_URL}?${params}`);
  return data.results ? data.results[0] : null;
}

function getWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: latitude,
    longitude: longitude,
    current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    forecast_days: 4, // today + the next 3 days
    timezone: "auto"
  });
  return getJSON(`${WEATHER_URL}?${params}`);
}

function showWeather(placeName, data) {
  const current = data.current;
  const weather = describeWeather(current.weather_code, current.is_day === 1);

  document.getElementById("city-name").textContent = placeName;
  document.getElementById("icon").textContent = weather.icon;
  document.getElementById("temperature").textContent = `${Math.round(current.temperature_2m)}°C`;
  document.getElementById("condition").textContent = weather.text;
  document.getElementById("humidity").textContent = `${current.relative_humidity_2m}%`;
  document.getElementById("wind").textContent = `${Math.round(current.wind_speed_10m)} km/h`;

  showForecast(data.daily);

  document.body.className = weather.theme;
  weatherSection.hidden = false;
  showMessage("");
}

function showForecast(daily) {
  forecastBox.innerHTML = "";

  // Start at 1 to skip today
  for (let i = 1; i <= 3; i++) {
    const weather = describeWeather(daily.weather_code[i]);
    const date = new Date(`${daily.time[i]}T00:00`);
    const day = date.toLocaleDateString("en-ZA", { weekday: "short" });

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <strong>${day}</strong>
      <div class="icon" title="${weather.text}">${weather.icon}</div>
      <p>${Math.round(daily.temperature_2m_max[i])}° / ${Math.round(daily.temperature_2m_min[i])}°</p>
      <small>${weather.text}</small>
    `;
    forecastBox.appendChild(card);
  }
}

async function searchCity(name) {
  const requestId = ++latestRequest;
  showMessage("Loading...");

  try {
    const city = await findCity(name);
    if (requestId !== latestRequest) return;

    if (!city) {
      showError(`City "${name}" not found. Check the spelling and try again.`);
      return;
    }

    const data = await getWeather(city.latitude, city.longitude);
    if (requestId !== latestRequest) return;

    const placeName = [city.name, city.country].filter(Boolean).join(", ");
    showWeather(placeName, data);
  } catch (error) {
    if (requestId !== latestRequest) return;
    showError("Could not load the weather. Check your internet connection.");
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  const name = cityInput.value.trim();

  if (!name) {
    latestRequest++;
    showError("Please enter a city name.");
    return;
  }
  searchCity(name);
});

locationBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    showError("Your browser does not support location.");
    return;
  }

  const requestId = ++latestRequest;
  showMessage("Getting your location...");

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      if (requestId !== latestRequest) return;
      try {
        const { latitude, longitude } = position.coords;
        const data = await getWeather(latitude, longitude);
        if (requestId !== latestRequest) return;
        showWeather("Your location", data);
      } catch (error) {
        if (requestId !== latestRequest) return;
        showError("Could not load the weather. Check your internet connection.");
      }
    },
    () => {
      if (requestId !== latestRequest) return;
      showError("Location was not available. Search for a city instead.");
    },
    { timeout: 10000 }
  );
});
