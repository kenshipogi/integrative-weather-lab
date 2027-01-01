const locationSelect = document.getElementById("location");
const fetchButton = document.getElementById("fetchBtn");
const output = document.getElementById("output");

function showMessage(message, type = "info") {
  output.textContent = message;
  output.className = type;
}

async function fetchWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current_weather=true`;

  try {
    showMessage("Loading weather...", "loading");

    const response = await fetch(url);

    if (!response.ok) {
      const statusText = response.statusText ? ` ${response.statusText}` : "";
      throw new Error(`Weather request failed: HTTP ${response.status}${statusText}`);
    }

    const data = await response.json();
    const current = data?.current_weather;

    if (
      !current ||
      typeof current.temperature !== "number" ||
      typeof current.windspeed !== "number"
    ) {
      throw new Error(
        "Unexpected weather data format: missing temperature or windspeed."
      );
    }

    showMessage(
      `Temperature: ${current.temperature} °C\nWind speed: ${current.windspeed} km/h`,
      "success"
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    showMessage(`Unable to fetch weather. ${message}`, "error");
  }
}

fetchButton.addEventListener("click", () => {
  const [lat, lon] = locationSelect.value.split(",");
  fetchWeather(lat, lon);
});
