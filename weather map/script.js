const apiKey = "d56bd84a52cf1a4afff63cdb2aea60d8";
const apiurl= "https://edgecast-img.yahoo.net/mysterio/api/f6874b38c8e81195c387060352cd577b42f3a90348ae3187ec657dcd6eef8b8e/ymweather/resizefill_w1920_h1080;quality_90;format_webp/https://s3.us-east-2.amazonaws.com/weather-flickr-images/farm5/4089/5109543080_c3959c4224_b";
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    position => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      initMap(lat, lon);
      getWeather(lat, lon);
    },
    () => {
      alert("Location access denied!");
    }
  );
} else {
  alert("Geolocation not supported");
}

// Initialize Map
function initMap(lat, lon) {
  const map = L.map("map").setView([lat, lon], 10);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors"
  }).addTo(map);

  L.marker([lat, lon])
    .addTo(map)
    .bindPopup("📍 You are here")
    .openPopup();
}

// Fetch Weather
function getWeather(lat, lon) {
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
  )
    .then(res => res.json())
    .then(data => {
      document.getElementById("weather").innerHTML = `
        <p><b>Location:</b> ${data.name}</p>
        <p>🌡 Temperature: ${data.main.temp} °C</p>
        <p>☁ Weather: ${data.weather[0].description}</p>
        <p>💨 Wind: ${data.wind.speed} m/s</p>
      `;
    })
    .catch(() => {
      document.getElementById("weather").innerHTML = "Unable to fetch weather";
    });
}
