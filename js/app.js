const root = document.documentElement;

function updateTimeTheme() {

    const now = new Date();

    const hour = now.getHours();
    const minutes = now.getMinutes();

    const time = hour + minutes / 60;

    const sun = document.querySelector(".sun");
    const moon = document.querySelector(".moon");
    const stars = document.querySelector(".stars");

    /*
        AMANECER
        5:00 - 7:00
    */

    if (time >= 5 && time < 7) {

        root.style.setProperty("--sky-top", "#d47b8f");
        root.style.setProperty("--sky-bottom", "#f3c27b");

        sun.style.opacity = "0.8";
        sun.style.transform = "translateY(120px)";

        moon.style.opacity = "0";
        stars.style.opacity = "0";
    }

    /*
        MAÑANA
        7:00 - 12:00
    */

    else if (time >= 7 && time < 12) {

        root.style.setProperty("--sky-top", "#62a9e8");
        root.style.setProperty("--sky-bottom", "#c3e2f7");

        sun.style.opacity = "1";
        sun.style.transform = "translateY(0)";

        moon.style.opacity = "0";
        stars.style.opacity = "0";
    }

    /*
        TARDE
        12:00 - 17:00
    */

    else if (time >= 12 && time < 17) {

        root.style.setProperty("--sky-top", "#3d91d4");
        root.style.setProperty("--sky-bottom", "#f0c47c");

        sun.style.opacity = "1";
        sun.style.transform = "translateY(20px)";

        moon.style.opacity = "0";
        stars.style.opacity = "0";
    }

    /*
        ATARDECER
        17:00 - 19:00
    */

    else if (time >= 17 && time < 19) {

        root.style.setProperty("--sky-top", "#7d4b87");
        root.style.setProperty("--sky-bottom", "#ed936b");

        sun.style.opacity = "0.8";
        sun.style.transform = "translateY(120px)";

        moon.style.opacity = "0.15";
        stars.style.opacity = "0";
    }

    /*
        NOCHE
        19:00 - 00:00
    */

    else if (time >= 19 && time < 24) {

        root.style.setProperty("--sky-top", "#111a38");
        root.style.setProperty("--sky-bottom", "#263d68");

        sun.style.opacity = "0";

        moon.style.opacity = "1";
        stars.style.opacity = "1";
    }

    /*
        MADRUGADA
        00:00 - 5:00
    */

    else {

        root.style.setProperty("--sky-top", "#050814");
        root.style.setProperty("--sky-bottom", "#101d3a");

        sun.style.opacity = "0";

        moon.style.opacity = "0.8";
        stars.style.opacity = "1";
    }
}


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


updateTimeTheme();
updateDate();

setInterval(updateTimeTheme, 60000);
setInterval(updateDate, 60000);