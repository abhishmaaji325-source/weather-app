async function getWeather() {
  const city = document.getElementById("city").value;
  const resultBox = document.getElementById("result");

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const apiKey = "b29105c7180a2e3ed7c282a8439d5a61";  
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);

    if (response.status === 401) {
      alert("❗ Invalid API key — wait for activation or check your key");
      return;
    }

    const data = await response.json();

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temperature").innerText = data.main.temp + "°C";
    document.getElementById("description").innerText = data.weather[0].description;

    const iconCode = data.weather[0].icon;
    document.getElementById("icon").src =
      `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    resultBox.style.display = "block";

  } catch (error) {
    alert("Error fetching weather data");
  }
}
