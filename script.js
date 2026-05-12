async function getData(e) {

    e.preventDefault();

    let loadingElem = document.getElementById("loading");

    let textboxElem = document.getElementById("textBox");

    let city = textboxElem.value.trim();

    if (city == "") {

        alert("please enter city name");

        return;
    }

    loadingElem.style.display = "block";

    let api = `http://api.weatherapi.com/v1/forecast.json?key=c7c11abdb4064a26bb695733260205&q=${city}&days=7`;

    try {

        let res = await fetch(api);

        let data = await res.json();

        display(data);

        document.getElementById("mainBox").style.display = "block";

    }

    catch (err) {

        alert("please check city name");

        document.getElementById("mainBox").style.display = "none";

    }

    finally {

        loadingElem.style.display = "none";

    }

}




function display(data) {

    let todayHours = data.forecast.forecastday[0].hour;

    let hourlyForecast = "";



    for (let i = 0; i < todayHours.length; i += 4) {

        hourlyForecast += `

            <div class="col text-center forecast-item">

                <p class="text-gray fw-bold">
                    ${todayHours[i].time.split(" ")[1]}
                </p>

                <img src="${todayHours[i].condition.icon}"
                    class="small-icon my-2">

                <h4>
                    ${todayHours[i].temp_c}°
                </h4>

            </div>

        `;
    }



    let weeklyForecast = "";



    data.forecast.forecastday.forEach((item, index) => {

        let dayName;

        if (index == 0) {

            dayName = "Today";

        }

        else {

            dayName = new Date(item.date).toLocaleDateString("en-US", {
                weekday: "short"
            });

        }



        weeklyForecast += `

            <div class="day-row d-flex justify-content-between align-items-center">

                <span class="text-gray">
                    ${dayName}
                </span>

                <div>

                    <img src="${item.day.condition.icon}"
                        class="small-icon me-2">

                    <span class="fw-bold">
                        ${item.day.condition.text}
                    </span>

                </div>

                <span class="fw-bold">
                    ${item.day.maxtemp_c}/${item.day.mintemp_c}
                </span>

            </div>

        `;
    });




    let htmlCode = `

        <!-- Left Section -->

        <div class="col-lg-8">

            <div class="row align-items-center mb-4">

                <div class="col-md-6">

                    <h1 class="fw-bold display-4">
                        ${data.location.name}
                    </h1>

                    <p class="text-gray">
                        Chance of rain:
                        ${data.forecast.forecastday[0].day.daily_chance_of_rain}%
                    </p>

                    <div class="temp-big">
                        ${data.current.temp_c}°
                    </div>

                </div>



                <div class="col-md-6 text-center">

                    <img src="${data.current.condition.icon}"
                        class="big-icon">

                </div>

            </div>



            <!-- Today Forecast -->

            <div class="card-dark mb-4">

                <h6 class="text-gray fw-bold mb-4">
                    TODAY'S FORECAST
                </h6>

                <div class="row">

                    ${hourlyForecast}

                </div>

            </div>



            <!-- Air Conditions -->

            <div class="card-dark air-box">

                <div class="d-flex justify-content-between mb-4">

                    <h6 class="text-gray fw-bold">
                        AIR CONDITIONS
                    </h6>

                    <button class="blue-btn">
                        See more
                    </button>

                </div>

                <div class="row">

                    <div class="col-md-6 mb-4">

                        <p class="text-gray">

                            <i class="fa-solid fa-temperature-half"></i>

                            Real Feel

                        </p>

                        <h3>
                            ${data.current.feelslike_c}°
                        </h3>

                    </div>



                    <div class="col-md-6 mb-4">

                        <p class="text-gray">

                            <i class="fa-solid fa-wind"></i>

                            Wind

                        </p>

                        <h3>
                            ${data.current.wind_kph} km/h
                        </h3>

                    </div>



                    <div class="col-md-6">

                        <p class="text-gray">

                            <i class="fa-solid fa-droplet"></i>

                            Chance of rain

                        </p>

                        <h3>
                            ${data.forecast.forecastday[0].day.daily_chance_of_rain}%
                        </h3>

                    </div>



                    <div class="col-md-6">

                        <p class="text-gray">

                            <i class="fa-solid fa-sun"></i>

                            UV Index

                        </p>

                        <h3>
                            ${data.current.uv}
                        </h3>

                    </div>

                </div>

            </div>

        </div>




        <!-- Right Section -->

        <div class="col-lg-4 mt-4 mt-lg-0">

            <div class="card-dark h-100">

                <h6 class="text-gray fw-bold mb-4">
                    7-DAY FORECAST
                </h6>

                ${weeklyForecast}

            </div>

        </div>

    `;



    document.getElementById("ref").innerHTML = htmlCode;

}
