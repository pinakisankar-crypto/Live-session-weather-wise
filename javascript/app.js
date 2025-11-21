import { getClimate } from "../functions/getClimate.js";

const search = document.querySelector("#search");
const city = document.querySelector('#search input')
const climateTempCard = document.querySelector('#climate-temp');

search.addEventListener("submit", async (event) => {
  event.preventDefault();

  climateTempCard.innerHTML = ""

  const cityName = city.value.trim()
  
  const data = await getClimate(cityName)

    const climateReport = `                <div class="upper">
                    <p>${data.name}</p>
                    <h2>Day</h2>
                    <p>Date</p>
                </div>
                <div class="lower">

                    <!-- weather icon  -->
                    <img id="weather-icon" src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="">
                    
                    <!-- weather description  -->
                    <div class="temp-details">
                        <h1>${data.main.temp}°C</h1>
                        <p>${data.weather[0].description}</p>
                        <p>Feels like <span>${data.main.feels_like}</span>°c</p>
                    </div>
                </div>
                <img id="location-img" src="shimla.jpeg" alt="location image">`
    
    climateTempCard.insertAdjacentHTML('afterbegin', climateReport)

});

