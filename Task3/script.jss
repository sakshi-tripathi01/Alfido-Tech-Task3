async function getWeather() {
  let city = document.getElementById("city").value;

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`;

  let res = await fetch(url);
  let data = await res.json();

  if (data.cod === "404") {
    document.getElementById("result").innerText = "City not found";
    return;
  }

  document.getElementById("result").innerHTML =
    `Temp: ${data.main.temp}°C <br> ${data.weather[0].main}`;
}