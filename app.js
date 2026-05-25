
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

let btn = document.querySelector(".btn");

async function weather(city) {
        const url = apiurl + city + `&appid=${apikey}`;
    console.log("Fetching:", url);  // ← add this
    const response = await fetch(url);

  //  const response = await fetch(apiurl + city + `&apiid=${apikey}`);
     if (response.status == 401) {
        console.log("Invalid API key");
        return; 
    }
    else if (response.status == 404) {
        document.querySelector(".weather").style.display = "none";

        document.querySelector(".error").style.display = "block";
    }
    else {
        let data = await response.json();
        console.log(data);
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + '°C';
        document.querySelector(".humidity").innerHTML = data.main.humidity;
        document.querySelector(".wind").innerHTML = data.wind.speed + "km/hr";
        if (data.weather[0].main == "Clouds") {
            document.querySelector(".image").src = "images/clouds.png";
        }
        else if (data.weather[0].main == "Rain") {
            document.querySelector(".image").src = "images/rain.png";
        }
        else if (data.weather[0].main == "Clear") {
            document.querySelector(".image").src = "images/clear.png";
        }
        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";

    }
}

btn.addEventListener("click",
    () => {
        const search = document.querySelector(".cityname");
        const city = search.value;

        console.log(city);
        weather(city);

    });


