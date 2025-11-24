import { getClimate } from "../functions/getClimate.js";
import { getForecast } from "../functions/getForecast.js";
import { getAdvice } from "../functions/getadvice.js";
import { Days, Months } from "../constants/constants.js";
const search = document.querySelector("#search");
const city = document.querySelector("#search input");
const climateTempCard = document.querySelector("#climate-temp");
const highlights = document.querySelector("#highlights")
const forecasts = document.querySelector('.forecast-card')
const forecastHeading = document.querySelector("#forecast-heading")
const climateAdvice = document.querySelector("#climate-advice")

search.addEventListener("submit", async (event) => {
  event.preventDefault();

  climateTempCard.innerHTML = "";

  const cityName = city.value.trim();

  const data = await getClimate(cityName);

  const dt = data.dt;
  const timezone = data.timezone;

  const date = new Date((dt + timezone) * 1000);

  const climateReport = `                <div class="upper">
                    <p>${data.name}, ${data.sys.country}</p>
                    <h2>${Days[date.getUTCDay()]}</h2>
                    <p>${date.getUTCDate()} ${
    Months[date.getUTCMonth()]
  } ${date.getUTCFullYear()}</p>
                </div>
                <div class="lower">

                    <!-- weather icon  -->
                    <img id="weather-icon" src="https://openweathermap.org/img/wn/${
                      data.weather[0].icon
                    }@2x.png" alt="">
                    
                    <!-- weather description  -->
                    <div class="temp-details">
                        <h1>${data.main.temp}°C</h1>
                        <p>${data.weather[0].description}</p>
                        <p>Feels like <span>${data.main.feels_like}</span>°c</p>
                    </div>
                </div>
                <img id="location-img" src="shimla.jpeg" alt="location image">`;

  climateTempCard.insertAdjacentHTML("afterbegin", climateReport);

  await loadHighlights(cityName)
  await loadForecasts(cityName)
  await loadAdvice(data.main.temp, data.wind.speed, data.weather[0].description)

});

async function loadHighlights(cityname) {
  const data = await getClimate(cityname);

  highlights.innerHTML = ""

  const sunrise = data.sys.sunrise;
  const sunset = data.sys.sunset;
  const timezone = data.timezone;

  const sunriseTime = new Date((sunrise + timezone) * 1000);
  const sunsetTime = new Date((sunset + timezone) * 1000);

  const highlightCard = `<h3>Today's highlights</h3>
                <div class="highlight-cards" >
                    <div>
                        <p>windspeed</p>
                        <p class="bold" >${data.wind.speed} kp/hr</p>
                    </div>
                    <div>
                        <p>humidity</p>
                        <p class="bold" >${data.main.humidity}%</p>
                    </div>
                    <div class="sunrise">
                        <img src="sunrise.png" alt="">
                        <div>
                            <p>Sunrise</p>
                            <p class="bold" >${sunriseTime.getHours()}:${sunriseTime.getMinutes()} am</p>
                        </div>
                    </div>
                    <div>
                        <p>pressure</p>
                        <p class="bold" >${data.main.pressure} mb</p>
                    </div>
                    <div>
                        <p>Visibility</p>
                        <p class="bold" >${data.visibility}m</p>
                    </div>
                    <div class="sunset" >
                        <img src="sunset.png" alt="">
                        <div>
                            <p>Sunset</p>
                            <p class="bold" >${sunsetTime.getHours()}:${sunsetTime.getMinutes()} pm</p>
                        </div>
                    </div>
                </div>`;

    highlights.insertAdjacentHTML("afterbegin", highlightCard)
}

async function loadForecasts(cityName){

    forecasts.innerHTML = ""
    forecastHeading.style.visibility = "visible"
    const forecastReport = await getForecast(cityName)

    forecastReport.forEach((data) =>{

        const forecastCard = `<div>
                        <p>${`${data.dt_txt}`.split(" ")[1]}</p>
                    <img id="weather-icon" src="https://openweathermap.org/img/wn/${
                      data.weather[0].icon
                    }@2x.png" alt="">
                        <p>${data.weather[0].description}</p>
                    </div>`
                    forecasts.insertAdjacentHTML("beforeend", forecastCard)
    })
}

async function loadAdvice(temp, windspeed, description){
    climateAdvice.innerHTML = ""
    const data = await getAdvice(temp, windspeed, description)

    const adviceCard = `<h3><img src="ai.svg" alt=""> Climate Advice</h3>
                <p>${data}</p>`

    climateAdvice.insertAdjacentHTML("afterbegin", adviceCard)
}
