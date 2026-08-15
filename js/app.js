const root = document.documentElement;


// =====================================================
// CONFIGURACIÓN
// =====================================================

const DEFAULT_CITY = {
    name: "Armenia",
    normalized: "armenia",
    latitude: 4.5339,
    longitude: -75.6811,
    country: "Colombia",
    department: "Quindío"
};


// =====================================================
// ELEMENTOS DEL DOM
// =====================================================

const savedCities = document.getElementById("savedCities");

const addCityButton = document.getElementById("addCityButton");
const cityModal = document.getElementById("cityModal");
const closeModal = document.getElementById("closeModal");

const cityInput = document.getElementById("cityInput");
const searchCityButton = document.getElementById("searchCityButton");
const cityResult = document.getElementById("cityResult");

const mainCity = document.getElementById("city");
const mainTemperature = document.getElementById("temperature");
const mainCondition = document.getElementById("condition");

const humidityElement = document.getElementById("humidity");
const windElement = document.getElementById("wind");
const feelsElement = document.getElementById("feels");
const visibilityElement = document.getElementById("visibility");


// =====================================================
// NORMALIZAR TEXTO
// =====================================================

function normalizeCity(city) {

    return city
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}


// =====================================================
// FECHA
// =====================================================

function updateDate() {

    const now = new Date();

    const dateElement = document.getElementById("date");

    const options = {
        weekday: "long",
        day: "numeric",
        month: "long"
    };

    dateElement.textContent =
        now.toLocaleDateString("es-CO", options);
}


// =====================================================
// TEMA SEGÚN LA HORA
// =====================================================

function updateTimeTheme() {

    const now = new Date();

    const hour = now.getHours();
    const minutes = now.getMinutes();

    const time = hour + minutes / 60;

    const sun = document.querySelector(".sun");
    const moon = document.querySelector(".moon");
    const stars = document.querySelector(".stars");


    // AMANECER

    if (time >= 5 && time < 7) {

        root.style.setProperty("--sky-top", "#d47b8f");
        root.style.setProperty("--sky-bottom", "#f3c27b");

        sun.style.opacity = "0.8";
        sun.style.transform = "translateY(120px)";

        moon.style.opacity = "0";
        stars.style.opacity = "0";
    }


    // MAÑANA

    else if (time >= 7 && time < 12) {

        root.style.setProperty("--sky-top", "#62a9e8");
        root.style.setProperty("--sky-bottom", "#c3e2f7");

        sun.style.opacity = "1";
        sun.style.transform = "translateY(0)";

        moon.style.opacity = "0";
        stars.style.opacity = "0";
    }


    // TARDE

    else if (time >= 12 && time < 17) {

        root.style.setProperty("--sky-top", "#3d91d4");
        root.style.setProperty("--sky-bottom", "#f0c47c");

        sun.style.opacity = "1";
        sun.style.transform = "translateY(20px)";

        moon.style.opacity = "0";
        stars.style.opacity = "0";
    }


    // ATARDECER

    else if (time >= 17 && time < 19) {

        root.style.setProperty("--sky-top", "#7d4b87");
        root.style.setProperty("--sky-bottom", "#ed936b");

        sun.style.opacity = "0.8";
        sun.style.transform = "translateY(120px)";

        moon.style.opacity = "0.15";
        stars.style.opacity = "0";
    }


    // NOCHE

    else if (time >= 19 && time < 24) {

        root.style.setProperty("--sky-top", "#111a38");
        root.style.setProperty("--sky-bottom", "#263d68");

        sun.style.opacity = "0";

        moon.style.opacity = "1";
        stars.style.opacity = "1";
    }


    // MADRUGADA

    else {

        root.style.setProperty("--sky-top", "#050814");
        root.style.setProperty("--sky-bottom", "#101d3a");

        sun.style.opacity = "0";

        moon.style.opacity = "0.8";
        stars.style.opacity = "1";
    }
}


// =====================================================
// DESCRIPCIÓN DEL CLIMA
// =====================================================

function getWeatherDescription(code) {

    if (code === 0) {
        return "Despejado";
    }

    if (code === 1) {
        return "Principalmente despejado";
    }

    if (code === 2) {
        return "Parcialmente nublado";
    }

    if (code === 3) {
        return "Nublado";
    }

    if ([45, 48].includes(code)) {
        return "Niebla";
    }

    if ([51, 53, 55].includes(code)) {
        return "Llovizna";
    }

    if ([56, 57].includes(code)) {
        return "Llovizna helada";
    }

    if ([61, 63, 65].includes(code)) {
        return "Lluvia";
    }

    if ([66, 67].includes(code)) {
        return "Lluvia helada";
    }

    if ([71, 73, 75, 77].includes(code)) {
        return "Nieve";
    }

    if ([80, 81, 82].includes(code)) {
        return "Chubascos";
    }

    if ([85, 86].includes(code)) {
        return "Chubascos de nieve";
    }

    if ([95, 96, 99].includes(code)) {
        return "Tormenta";
    }

    return "Condiciones variables";
}


// =====================================================
// ICONO DEL CLIMA
// =====================================================

function updateWeatherIcon(code) {

    const weatherIcon = document.getElementById("weatherIcon");

    if (!weatherIcon) return;


    let icon = "";


    // DESPEJADO

    if (code === 0 || code === 1) {

        icon = `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round">

                <circle cx="12" cy="12" r="4"/>

                <path d="M12 2v2"/>
                <path d="M12 20v2"/>
                <path d="m4.93 4.93 1.41 1.41"/>
                <path d="m17.66 17.66 1.41 1.41"/>
                <path d="M2 12h2"/>
                <path d="M20 12h2"/>
                <path d="m6.34 17.66-1.41 1.41"/>
                <path d="m19.07 4.93-1.41 1.41"/>
            </svg>
        `;
    }


    // NUBLADO

    else if (code === 2 || code === 3) {

        icon = `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round">

                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
            </svg>
        `;
    }


    // LLUVIA

    else if (
        [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)
    ) {

        icon = `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round">

                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>

                <path d="M8 21v-2"/>
                <path d="M12 21v-2"/>
                <path d="M16 21v-2"/>
            </svg>
        `;
    }


    // TORMENTA

    else if ([95, 96, 99].includes(code)) {

        icon = `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round">

                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>

                <path d="m13 11-3 5h3l-1 4 3-5h-3z"/>
            </svg>
        `;
    }


    else {

        icon = `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round">

                <circle cx="12" cy="12" r="4"/>
            </svg>
        `;
    }


    weatherIcon.innerHTML = icon;
}


// =====================================================
// GUARDAR CIUDADES
// =====================================================

let cities = [];

function saveCities() {

    localStorage.setItem(
        "weatherGlassCities",
        JSON.stringify(cities)
    );
}


function loadCities() {

    const saved = localStorage.getItem("weatherGlassCities");

    if (!saved) {

        cities = [DEFAULT_CITY];

        saveCities();

        return;
    }


    try {

        cities = JSON.parse(saved);

        if (!Array.isArray(cities) || cities.length === 0) {

            cities = [DEFAULT_CITY];

            saveCities();
        }

    } catch (error) {

        console.error("Error cargando ciudades:", error);

        cities = [DEFAULT_CITY];

        saveCities();
    }
}


// =====================================================
// MOSTRAR CIUDADES
// =====================================================

function renderCities() {

    savedCities.innerHTML = "";


    cities.forEach((city) => {

        const card = document.createElement("div");

        card.className = "city-card";


        card.innerHTML = `

            <div class="city-card-info">

                <span class="city-card-name">
                    ${city.name}
                </span>

                <span class="city-card-condition">
                    ${city.condition || "Consultando clima..."}
                </span>

            </div>


            <span class="city-card-temperature">

                ${city.temperature !== undefined
                ? Math.round(city.temperature) + "°"
                : "..."
            }

            </span>
        `;


        // Al hacer clic, convertirla en ciudad principal

        card.addEventListener("click", () => {

            loadMainCity(city);

        });


        savedCities.appendChild(card);
    });
}


// =====================================================
// OBTENER CLIMA DE UNA CIUDAD
// =====================================================

async function getCityWeather(city) {

    try {

        const url =
            `https://api.open-meteo.com/v1/forecast` +
            `?latitude=${encodeURIComponent(city.latitude)}` +
            `&longitude=${encodeURIComponent(city.longitude)}` +
            `&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,visibility,weather_code` +
            `&hourly=temperature_2m,weather_code` +
            `&forecast_days=2` +
            `&temperature_unit=celsius` +
            `&wind_speed_unit=kmh`;


        console.log(
            "Consultando clima:",
            city.name,
            city.latitude,
            city.longitude
        );


        const response = await fetch(url);


        if (!response.ok) {

            throw new Error(
                "No se pudo obtener el clima"
            );
        }


        const data = await response.json();


        console.log(
            "Datos recibidos:",
            city.name,
            data.current
        );


        // ===============================
        // TEMPERATURA ACTUAL
        // ===============================

        city.temperature =
            data.current.temperature_2m;


        // ===============================
        // HUMEDAD
        // ===============================

        city.humidity =
            data.current.relative_humidity_2m;


        // ===============================
        // SENSACIÓN TÉRMICA
        // ===============================

        city.apparentTemperature =
            data.current.apparent_temperature;


        // ===============================
        // VIENTO
        // ===============================

        city.wind =
            data.current.wind_speed_10m;


        // ===============================
        // VISIBILIDAD
        // ===============================

        city.visibility =
            data.current.visibility;


        // ===============================
        // CÓDIGO DEL CLIMA
        // ===============================

        city.weatherCode =
            data.current.weather_code;


        // ===============================
        // DESCRIPCIÓN
        // ===============================

        city.condition =
            getWeatherDescription(
                data.current.weather_code
            );


        // ===============================
        // PRONÓSTICO
        // ===============================

        city.hourly =
            data.hourly;


        // ===============================
        // GUARDAR
        // ===============================

        saveCities();


        // ===============================
        // ACTUALIZAR TARJETAS
        // ===============================

        renderCities();


        // ===============================
        // ACTUALIZAR CIUDAD PRINCIPAL
        // ===============================

        if (
            currentMainCity &&
            currentMainCity.normalized === city.normalized
        ) {

            updateMainWeather(city);
        }


    } catch (error) {

        console.error(
            "Error obteniendo clima de " +
            city.name + ":",
            error
        );


        city.condition =
            "No disponible";

        city.temperature =
            undefined;


        renderCities();
    }
}


// =====================================================
// ACTUALIZAR PANEL PRINCIPAL
// =====================================================

function updateMainWeather(city) {

    currentMainCity = city;


    mainCity.textContent = city.name;


    if (city.temperature !== undefined) {

        mainTemperature.textContent =
            Math.round(city.temperature);

    } else {

        mainTemperature.textContent = "--";
    }


    mainCondition.textContent =
        city.condition || "Consultando clima...";


    if (city.humidity !== undefined) {

        humidityElement.textContent =
            Math.round(city.humidity) + "%";
    }


    if (city.wind !== undefined) {

        windElement.textContent =
            Math.round(city.wind) + " km/h";
    }


    if (city.apparentTemperature !== undefined) {

        feelsElement.textContent =
            Math.round(city.apparentTemperature) + "°";
    }


    if (city.visibility !== undefined) {

        const visibilityKm =
            city.visibility / 1000;

        visibilityElement.textContent =
            Math.round(visibilityKm) + " km";
    }


    if (city.weatherCode !== undefined) {

        updateWeatherIcon(
            city.weatherCode
        );
    }


    updateForecast(city);
}


// =====================================================
// CIUDAD PRINCIPAL ACTUAL
// =====================================================

let currentMainCity = null;


// =====================================================
// CARGAR CIUDAD PRINCIPAL
// =====================================================

async function loadMainCity(city) {

    currentMainCity = city;


    // Mostrar inmediatamente

    mainCity.textContent =
        city.name;


    if (city.temperature !== undefined) {

        mainTemperature.textContent =
            Math.round(city.temperature);

    } else {

        mainTemperature.textContent = "--";
    }


    mainCondition.textContent =
        city.condition || "Consultando clima...";


    // Obtener datos actualizados

    await getCityWeather(city);
}


// =====================================================
// PRONÓSTICO
// =====================================================

function updateForecast(city) {

    if (!city.hourly) {
        return;
    }


    const forecastItems =
        document.querySelectorAll(".forecast-item");


    if (!forecastItems.length) {
        return;
    }


    const times =
        city.hourly.time;

    const temperatures =
        city.hourly.temperature_2m;

    const weatherCodes =
        city.hourly.weather_code;


    const now = new Date();


    let indexes = [];


    // Buscar las próximas horas

    for (let i = 0; i < times.length; i++) {

        const forecastDate =
            new Date(times[i]);


        if (forecastDate >= now) {

            indexes.push(i);

        }


        if (indexes.length >= 5) {
            break;
        }
    }


    indexes.forEach((index, position) => {

        const item =
            forecastItems[position];


        if (!item) {
            return;
        }


        const date =
            new Date(times[index]);


        let hours =
            date.getHours();


        const minutes =
            String(date.getMinutes())
                .padStart(2, "0");


        const ampm =
            hours >= 12
                ? "PM"
                : "AM";


        hours =
            hours % 12 || 12;


        const timeElement =
            item.querySelector(
                "span:first-child"
            );


        const iconElement =
            item.querySelector(
                ".forecast-icon"
            );


        const temperatureElement =
            item.querySelector(
                "strong"
            );


        if (timeElement) {

            timeElement.textContent =
                `${hours}:${minutes} ${ampm}`;
        }


        if (temperatureElement) {

            temperatureElement.textContent =
                Math.round(
                    temperatures[index]
                ) + "°";
        }


        if (iconElement) {

            iconElement.innerHTML =
                getForecastIcon(
                    weatherCodes[index]
                );
        }
    });
}


// =====================================================
// ICONOS DEL PRONÓSTICO
// =====================================================

function getForecastIcon(code) {

    if (code === 0 || code === 1) {

        return `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round">

                <circle cx="12" cy="12" r="4"/>

                <path d="M12 2v2"/>
                <path d="M12 20v2"/>
                <path d="M4.93 4.93l1.41 1.41"/>
                <path d="M17.66 17.66l1.41 1.41"/>
                <path d="M2 12h2"/>
                <path d="M20 12h2"/>
                <path d="M6.34 17.66l-1.41 1.41"/>
                <path d="M19.07 4.93l-1.41 1.41"/>
            </svg>
        `;
    }


    if (code === 2 || code === 3) {

        return `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round">

                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
            </svg>
        `;
    }


    if (
        [51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)
    ) {

        return `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round">

                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>

                <path d="M8 21v-2"/>
                <path d="M12 21v-2"/>
                <path d="M16 21v-2"/>
            </svg>
        `;
    }


    if ([95, 96, 99].includes(code)) {

        return `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round">

                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>

                <path d="m13 11-3 5h3l-1 4 3-5h-3z"/>
            </svg>
        `;
    }


    return `
        <svg xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2">

            <circle cx="12" cy="12" r="4"/>
        </svg>
    `;
}


// =====================================================
// BUSCAR CIUDAD
// =====================================================

searchCityButton.addEventListener(
    "click",
    async () => {

        const city =
            cityInput.value.trim();


        const normalizedCity =
            normalizeCity(city);


        if (!normalizedCity) {

            cityResult.innerHTML = `
                <p class="city-error">
                    Escribe el nombre de una ciudad.
                </p>
            `;

            return;
        }


        cityResult.innerHTML = `
            <p class="city-searching">
                Buscando ciudad...
            </p>
        `;


        try {

            const response =
                await fetch(
                    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&language=es&format=json`
                );


            if (!response.ok) {

                throw new Error(
                    "No se pudo buscar la ciudad"
                );
            }


            const data =
                await response.json();


            if (
                !data.results ||
                data.results.length === 0
            ) {

                cityResult.innerHTML = `
                    <p class="city-error">
                        No encontramos esa ciudad.
                    </p>
                `;

                return;
            }


            // =================================================
            // ELEGIR MEJOR RESULTADO
            // =================================================

            let result =
                data.results.find(
                    item =>
                        item.country_code === "CO"
                );


            // Si es Armenia, buscar específicamente Quindío

            if (
                normalizedCity === "armenia"
            ) {

                result =
                    data.results.find(
                        item =>
                            item.country_code === "CO" &&
                            normalizeCity(
                                item.admin1 || ""
                            ).includes("quindio")
                    ) || result;
            }


            // Si no encontramos uno específico,
            // usamos el primero

            if (!result) {

                result =
                    data.results[0];
            }


            const cityName =
                result.name;


            const latitude =
                result.latitude;


            const longitude =
                result.longitude;


            // =================================================
            // PREVISUALIZACIÓN
            // =================================================

            cityResult.innerHTML = `

                <div class="city-preview">

                    <div>

                        <strong>
                            ${cityName}
                        </strong>

                        <span>
                            ${result.admin1
                    ? result.admin1 + ", "
                    : ""
                }

                            ${result.country || ""}
                        </span>

                    </div>


                    <button id="confirmCity">
                        Añadir
                    </button>

                </div>
            `;


            const confirmCity =
                document.getElementById(
                    "confirmCity"
                );


            confirmCity.addEventListener(
                "click",
                async () => {

                    // Comprobar duplicados

                    const alreadyExists =
                        cities.some(
                            savedCity =>
                                savedCity.normalized ===
                                normalizeCity(cityName)
                        );


                    if (alreadyExists) {

                        cityResult.innerHTML = `
                            <p class="city-error">
                                Esta ciudad ya está guardada.
                            </p>
                        `;

                        return;
                    }


                    // Crear ciudad

                    const newCity = {

                        name: cityName,

                        normalized:
                            normalizeCity(cityName),

                        latitude:
                            latitude,

                        longitude:
                            longitude,

                        country:
                            result.country || "",

                        department:
                            result.admin1 || "",

                        temperature:
                            undefined,

                        condition:
                            "Consultando clima..."
                    };


                    cities.push(
                        newCity
                    );


                    saveCities();

                    renderCities();


                    // Obtener clima real

                    await getCityWeather(
                        newCity
                    );


                    // Limpiar

                    cityInput.value = "";

                    cityResult.innerHTML = "";

                    cityModal.classList.remove(
                        "active"
                    );
                }
            );


        } catch (error) {

            console.error(
                "Error buscando ciudad:",
                error
            );


            cityResult.innerHTML = `
                <p class="city-error">
                    Ocurrió un error al buscar la ciudad.
                </p>
            `;
        }
    }
);


// =====================================================
// ABRIR MODAL
// =====================================================

addCityButton.addEventListener(
    "click",
    () => {

        cityModal.classList.add(
            "active"
        );


        setTimeout(
            () => {
                cityInput.focus();
            },
            300
        );
    }
);


// =====================================================
// CERRAR MODAL
// =====================================================

closeModal.addEventListener(
    "click",
    () => {

        cityModal.classList.remove(
            "active"
        );
    }
);


cityModal.addEventListener(
    "click",
    (event) => {

        if (
            event.target === cityModal
        ) {

            cityModal.classList.remove(
                "active"
            );
        }
    }
);


// =====================================================
// ENTER PARA BUSCAR
// =====================================================

cityInput.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Enter"
        ) {

            searchCityButton.click();
        }
    }
);


// =====================================================
// INICIAR APLICACIÓN
// =====================================================

async function init() {

    updateTimeTheme();

    updateDate();

    loadCities();


    // =================================================
    // ASEGURAR ARMENIA
    // =================================================

    const armeniaExists =
        cities.some(
            city =>
                city.normalized === "armenia"
        );


    if (!armeniaExists) {

        cities.unshift(
            DEFAULT_CITY
        );

        saveCities();
    }


    // =================================================
    // REPARAR CIUDADES ANTIGUAS
    // =================================================

    cities =
        cities.filter(
            city =>
                city.latitude !== undefined &&
                city.longitude !== undefined
        );


    // Si por alguna razón quedó vacío

    if (cities.length === 0) {

        cities = [
            DEFAULT_CITY
        ];

        saveCities();
    }


    renderCities();


    // Armenia como ciudad inicial

    const armenia =
        cities.find(
            city =>
                city.normalized === "armenia"
        );


    await loadMainCity(
        armenia || DEFAULT_CITY
    );


    // =================================================
    // ACTUALIZAR TODAS LAS CIUDADES
    // =================================================

    for (const city of cities) {

        getCityWeather(city);
    }
}



// =====================================================
// ACTUALIZACIONES AUTOMÁTICAS
// =====================================================

setInterval(
    updateTimeTheme,
    60000
);

setInterval(
    updateDate,
    60000
);


// Actualizar clima cada 10 minutos

setInterval(
    () => {

        cities.forEach(
            city => {

                getCityWeather(
                    city
                );
            }
        );

    },
    10 * 60 * 1000
);


// =====================================================
// ARRANCAR
// =====================================================

init();