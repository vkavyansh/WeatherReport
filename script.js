async function getWeather() {
    var city = document.getElementById("cityInput").value;
    
    if (city === "") return;

    try {
        var response = await fetch("https://wttr.in/" + city + "?format=j1");
        var data = await response.json();

        var current = data.current_condition[0];
        var area = data.nearest_area[0];

        // Update Text
        document.getElementById("cityName").innerText = area.areaName[0].value;
        document.getElementById("temperature").innerText = current.temp_C;
        document.getElementById("humidity").innerText = current.humidity + "%";
        document.getElementById("wind").innerText = current.windspeedKmph + " km/h";
        document.getElementById("description").innerText = current.weatherDesc[0].value;

        // Show result
        document.getElementById("weatherDisplay").style.display = "block";

    } catch (err) {
        alert("City not found");
    }
}