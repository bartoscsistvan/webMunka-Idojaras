//Gyapjas Andras 12/C

let linker =`https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_max,temperature_2m_min,sunset,sunrise&hourly=temperature_2m,rain&timezone=Europe%2FBerlin&forecast_days=1`; 

fetch(linker)
.then(response => response.json())
.then(data => {
console.log(data);

let datum = document.getElementById("datu");
let napk = document.getElementById("mapk");
let napny = document.getElementById("napny");
let maxHo = document.getElementById("maxho");

datum.innerHTML = data.daily.time;
napk.innerHTML = data.daily.sunrise.join().split("T")[1];
napny.innerHTML = data.daily.sunset.join().split("T")[1];
maxHo.innerHTML = data.daily.temperature_2m_max;

});







