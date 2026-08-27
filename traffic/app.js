/* =========================
   PAGE NAVIGATION
========================= */

function showPage(pageName) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================
   FEATURES SCROLL
========================= */

function scrollToFeatures() {

    showPage("home");

    setTimeout(() => {

        const features =
            document.getElementById("features");

        if (features) {
            features.scrollIntoView({
                behavior: "smooth"
            });
        }

    }, 100);
}


/* =========================
   REGISTER MODAL
========================= */

function openModal() {

    const modal =
        document.getElementById("registerModal");

    modal.classList.add("show");
}


function closeModal() {

    const modal =
        document.getElementById("registerModal");

    modal.classList.remove("show");
}


/* Close when clicking outside */

function closeOutside(event) {

    if (event.target.id === "registerModal") {
        closeModal();
    }
}


/* =========================
   REGISTER HOSPITAL
========================= */

function registerHospital(event) {

    event.preventDefault();

    const hospitalName =
        document.getElementById(
            "registerHospitalName"
        ).value.trim();

    const beds =
        document.getElementById(
            "registerBeds"
        ).value;


    if (!hospitalName) {
        showToast("Please enter hospital name.");
        return;
    }


    /* Update dashboard */

    document.getElementById(
        "hospitalName"
    ).value = hospitalName;


    document.getElementById(
        "bedValue"
    ).textContent =
        String(beds).padStart(2, "0");


    /* Close modal */

    closeModal();


    /* Open dashboard */

    showPage("dashboard");


    showToast(
        "Hospital registered successfully!"
    );
}


/* =========================
   DOCTOR AVAILABILITY
========================= */

let doctorAvailable = true;


function toggleDoctor() {

    doctorAvailable = !doctorAvailable;


    const toggle =
        document.getElementById(
            "doctorToggle"
        );

    const status =
        document.getElementById(
            "doctorStatus"
        );


    if (doctorAvailable) {

        toggle.classList.remove("off");

        status.textContent =
            "● Available";

        status.classList.add("green");

    } else {

        toggle.classList.add("off");

        status.textContent =
            "● Not Available";

        status.classList.remove("green");
    }
}


/* =========================
   UPDATE LIVE AVAILABILITY
========================= */

function updateAvailability() {

    const bedElement =
        document.getElementById(
            "bedValue"
        );

    const icuElement =
        document.getElementById(
            "icuValue"
        );

    const ventilatorElement =
        document.getElementById(
            "ventilatorValue"
        );


    let beds =
        parseInt(
            bedElement.textContent,
            10
        );

    let icu =
        parseInt(
            icuElement.textContent,
            10
        );

    let ventilators =
        parseInt(
            ventilatorElement.textContent,
            10
        );


    /*
       Demo simulation.

       In the real application,
       these values should come
       from your backend/database.
    */

    beds = Math.max(
        0,
        beds + randomNumber(-2, 2)
    );

    icu = Math.max(
        0,
        icu + randomNumber(-1, 1)
    );

    ventilators = Math.max(
        0,
        ventilators + randomNumber(-1, 1)
    );


    bedElement.textContent =
        String(beds).padStart(2, "0");

    icuElement.textContent =
        String(icu).padStart(2, "0");

    ventilatorElement.textContent =
        String(ventilators).padStart(2, "0");


    showToast(
        "Live availability updated!"
    );
}


/* =========================
   RANDOM NUMBER
========================= */

function randomNumber(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;
}


/* =========================
   TOAST
========================= */

function showToast(message) {

    const toast =
        document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");


    clearTimeout(window.toastTimer);


    window.toastTimer =
        setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);
}


/* =========================
   ESCAPE KEY
========================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {
            closeModal();
        }

    }
);


/* =========================
   INITIALIZATION
========================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        showPage("home");

    }
);