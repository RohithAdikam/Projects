const apiKey = "YOUR_API_KEY";

async function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "6b158339a5757a2ebf7fac83842b4072";
    const apikey = "4b9fb00f7b833aca7df91b48589f06b2"
    if(city === ""){
        alert("Please enter a city name");
        return;
    }
    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{
        const response = await fetch(url);
        const data = await response.json();

        if(data.cod !== 200){
            alert("City not found");
            return;
        }

        document.getElementById("cityName").innerText =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temp").innerText =
            `🌡 Temperature: ${data.main.temp}°C`;

        document.getElementById("desc").innerText =
            `☁ Condition: ${data.weather[0].description}`;

        document.getElementById("humidity").innerText =
            `💧 Humidity: ${data.main.humidity}%`;

        document.getElementById("wind").innerText =
            `🌬 Wind Speed: ${data.wind.speed} m/s`;

    } catch(error){
        console.log(error);
        alert("Something went wrong");
    }
}