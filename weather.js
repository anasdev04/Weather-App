const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

  const city = document.getElementById("cityInput").value;

  const temperature = document.getElementById("temperature");
  const cityName = document.getElementById("cityName");
  const weatherCondition = document.getElementById("weatherCondition");
  const windSpeed = document.getElementById("windSpeed");
  const time = document.getElementById("time");
  const weatherIcon = document.getElementById("weatherIcon");
  const error = document.getElementById("error");

  // Empty city validation
  if (city === "") {
    error.innerText = "Please enter a city name";
    return;
  }

  error.innerText = "";

  try {

    // Get latitude & longitude
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    const geoData = await geoResponse.json();

    document.getElementById("cityInput").value = "";

    // City not found
    if (!geoData.results) {
      error.innerText = "City not found";
      return;
    }

    const latitude = geoData.results[0].latitude;
    const longitude = geoData.results[0].longitude;
    const cityRealName = geoData.results[0].name;

    // Get weather data
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

    const weatherData = await weatherResponse.json();

    const weather = weatherData.current_weather;

    // Update weather info
    temperature.innerText = weather.temperature + "°C";
    cityName.innerText = cityRealName;
    windSpeed.innerText = weather.windspeed + " km/h";
    time.innerText = weather.time.split("T")[1];

    // Weather condition & background
    let condition = "Clear";
    let icon = "";
    let bg = "";

    const code = weather.weathercode;

    // Sunny
    if (code === 0) {
      condition = "Sunny";
      icon = "https://cdn-icons-png.flaticon.com/512/869/869869.png";
      bg = "linear-gradient(135deg,#f6d365,#fda085)";
    }

    // Cloudy
    else if (code >= 1 && code <= 3) {
      condition = "Cloudy";
      icon = "https://cdn-icons-png.flaticon.com/512/414/414825.png";
      bg = "linear-gradient(135deg,#757f9a,#d7dde8)";
    }

    // Fog
    else if (code >= 45 && code <= 48) {
      condition = "Foggy";
      icon = "https://cdn-icons-png.flaticon.com/512/4005/4005901.png";
      bg = "linear-gradient(135deg,#606c88,#3f4c6b)";
    }

    // Rain
    else if (code >= 51 && code <= 67) {
      condition = "Rainy";
      icon = "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";
      bg = "linear-gradient(135deg,#4b79a1,#283e51)";
    }

    // Snow
    else if (code >= 71 && code <= 77) {
      condition = "Snow";
      icon = "https://cdn-icons-png.flaticon.com/512/642/642102.png";
      bg = "linear-gradient(135deg,#83a4d4,#b6fbff)";
    }

    // Storm
    else {
      condition = "Storm";
      icon = "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";
      bg = "linear-gradient(135deg,#232526,#414345)";
    }

    // Update UI
    weatherCondition.innerText = condition;
    weatherIcon.src = icon;

    // Change body background dynamically
    document.body.style.background = bg;

  }
  
  catch (err) {
    error.innerText = "Something went wrong";
    console.log(err);
  }

}