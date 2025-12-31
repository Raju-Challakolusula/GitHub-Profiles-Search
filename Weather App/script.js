const apiKey = "d56bd84a52cf1a4afff63cdb2aea60d8";
const apiurl= "https://edgecast-img.yahoo.net/mysterio/api/f6874b38c8e81195c387060352cd577b42f3a90348ae3187ec657dcd6eef8b8e/ymweather/resizefill_w1920_h1080;quality_90;format_webp/https://s3.us-east-2.amazonaws.com/weather-flickr-images/farm5/4089/5109543080_c3959c4224_b";
let unit = "metric"; // metric = °C, imperial = °F
let lastCity = "";
let lastLat = null;
let lastLon = null;
let lastType = ""; // "city" or "location"

// ================= WEATHER BY CITY =================
function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) {
    alert("Please enter a city name");
    return;
  }
  lastCity = city;
  lastType = "city";
  fetchWeatherByCity(city);
}

function quickCity(city) {
  document.getElementById("cityInput").value = city;
  lastCity = city;
  lastType = "city";
  fetchWeatherByCity(city);
}

function fetchWeatherByCity(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${apiKey}`;

  fetch(url)
    .then(res => {
      console.log("Status:", res.status);
      return res.json();
    })
    .then(data => {
      console.log("API DATA:", data);

      if (data.cod !== 200) {
        throw new Error(data.message);
      }

      showWeather(data);
    })
    .catch(err => {
      document.getElementById("weatherResult").innerHTML =
        `<p>❌ ${err.message}</p>`;
    });
}


// ================= LOCATION WEATHER =================
function getLocationWeather() {
  navigator.geolocation.getCurrentPosition(pos => {
    lastLat = pos.coords.latitude;
    lastLon = pos.coords.longitude;
    lastType = "location";

    fetchWeatherByLocation(lastLat, lastLon);
  });
}

function fetchWeatherByLocation(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${apiKey}`;

  fetch(url)
    .then(res => res.json())
    .then(data => showWeather(data));
}

// ================= UNIT TOGGLE =================
function toggleUnit() {
  unit = unit === "metric" ? "imperial" : "metric";

  // 🔥 Re-fetch correctly
  if (lastType === "city" && lastCity) {
    fetchWeatherByCity(lastCity);
  } else if (lastType === "location" && lastLat && lastLon) {
    fetchWeatherByLocation(lastLat, lastLon);
  }
}

// ================= THEME TOGGLE =================
function toggleTheme() {
  document.body.classList.toggle("dark");
}

// ================= SHOW WEATHER =================
function showWeather(data) {
  const tempUnit = unit === "metric" ? "°C" : "°F";
  const windUnit = unit === "metric" ? "m/s" : "mph";
  const icon = data.weather[0].icon;

  document.getElementById("weatherResult").innerHTML = `
    <h3>${data.name}, ${data.sys.country}</h3>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
    <p>🌡 Temperature: ${data.main.temp} ${tempUnit}</p>
    <p>${data.weather[0].description}</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>🌬 Wind: ${data.wind.speed} ${windUnit}</p>
    <div id="forecast"></div>
  `;

  fetchForecast(data.coord.lat, data.coord.lon);
}

// ================= 5-DAY FORECAST =================
function fetchForecast(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${unit}&appid=${apiKey}`;

  fetch(url)
    .then(res => res.json())
    .then(data => showForecast(data));
}

function showForecast(data) {
  let html = `<h4>5-Day Forecast</h4><div class="forecast-box">`;

  for (let i = 0; i < data.list.length; i += 8) {
    const day = data.list[i];
    const icon = day.weather[0].icon;

    html += `
      <div class="forecast-day">
        <img src="https://openweathermap.org/img/wn/${icon}.png">
        <p>${day.main.temp}°</p>
      </div>
    `;
  }

  html += `</div>`;
  document.getElementById("forecast").innerHTML = html;
}
