// ===============================
// Pothole Detection - Main Script
// ===============================

// Global variables
let map;
let userMarker;
let userLatitude = null;
let userLongitude = null;


// ===============================
// 1. INITIALIZE MAP
// ===============================

function initializeMap() {

    // Hyderabad as default location
    map = L.map("map").setView([17.3850, 78.4867], 12);

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(map);

    // Example pothole locations
    addPothole(
        17.3850,
        78.4867,
        "Sample pothole - Hyderabad"
    );

    addPothole(
        17.4100,
        78.4500,
        "Road damage reported"
    );
}


// ===============================
// 2. ADD POTHOLE TO MAP
// ===============================

function addPothole(latitude, longitude, description) {

    L.marker([latitude, longitude])
        .addTo(map)
        .bindPopup(
            `<b>🚧 Pothole Report</b><br>${description}`
        );
}


// ===============================
// 3. GET USER LOCATION
// ===============================

function getLocation() {

    const locationText = document.getElementById("location");

    if (!navigator.geolocation) {

        locationText.textContent =
            "❌ Geolocation is not supported by your browser.";

        return;
    }

    locationText.textContent =
        "📍 Detecting your location...";

    navigator.geolocation.getCurrentPosition(

        function (position) {

            userLatitude = position.coords.latitude;
            userLongitude = position.coords.longitude;

            locationText.innerHTML =
                `📍 Latitude: ${userLatitude.toFixed(6)}
                <br>
                📍 Longitude: ${userLongitude.toFixed(6)}`;

            // Move map to user
            map.setView(
                [userLatitude, userLongitude],
                16
            );

            // Remove old marker
            if (userMarker) {
                map.removeLayer(userMarker);
            }

            // Add user marker
            userMarker = L.marker(
                [userLatitude, userLongitude]
            )
            .addTo(map)
            .bindPopup("📍 You are here")
            .openPopup();
        },

        function (error) {

            let message;

            switch (error.code) {

                case error.PERMISSION_DENIED:
                    message =
                        "❌ Location permission was denied.";
                    break;

                case error.POSITION_UNAVAILABLE:
                    message =
                        "❌ Location information is unavailable.";
                    break;

                case error.TIMEOUT:
                    message =
                        "❌ Location request timed out.";
                    break;

                default:
                    message =
                        "❌ Unable to detect your location.";
            }

            locationText.textContent = message;
        },

        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}


// ===============================
// 4. VOICE INPUT
// ===============================

function startVoice() {

    const description =
        document.getElementById("description");

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

        alert(
            "❌ Voice recognition is not supported in this browser."
        );

        return;
    }

    const recognition =
        new SpeechRecognition();

    const language =
        document.getElementById("language").value;

    recognition.lang = language;

    recognition.continuous = false;

    recognition.interimResults = false;


    recognition.onstart = function () {

        alert(
            "🎤 Listening... Please describe the pothole."
        );
    };


    recognition.onresult = function (event) {

        const spokenText =
            event.results[0][0].transcript;

        description.value = spokenText;
    };


    recognition.onerror = function (event) {

        console.log(
            "Speech recognition error:",
            event.error
        );

        alert(
            "❌ Voice recognition failed. Please try again."
        );
    };


    recognition.start();
}


// ===============================
// 5. SUBMIT POTHOLE REPORT
// ===============================

async function submitReport() {

    const road =
        document.getElementById("road").value.trim();

    const description =
        document.getElementById("description").value.trim();

    const photo =
        document.getElementById("photo").files[0];

    const status =
        document.getElementById("status");


    // Validate road
    if (!road) {

        alert(
            "⚠️ Please enter the road name."
        );

        return;
    }


    // Validate description
    if (!description) {

        alert(
            "⚠️ Please describe the pothole."
        );

        return;
    }


    // Validate location
    if (
        userLatitude === null ||
        userLongitude === null
    ) {

        alert(
            "📍 Please click 'Get My Location' before submitting."
        );

        return;
    }


    // Show submitting status
    status.textContent =
        "⏳ Submitting your report...";


    // Report object
    const report = {

        road: road,

        description: description,

        latitude: userLatitude,

        longitude: userLongitude,

        photoName: photo
            ? photo.name
            : null,

        createdAt:
            new Date().toISOString()
    };


    console.log(
        "Report:",
        report
    );


    // =================================
    // Send report to backend
    // =================================

    try {

        const response =
            await fetch(
                "http://localhost:3000/report",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(report)
                }
            );


        if (!response.ok) {

            throw new Error(
                "Server returned an error."
            );
        }


        const data =
            await response.json();


        console.log(
            "Server response:",
            data
        );


        // Add new pothole to map
        addPothole(
            userLatitude,
            userLongitude,
            `${road}: ${description}`
        );


        status.innerHTML =
            "✅ <b>Report submitted successfully!</b><br>" +
            `📍 Location: ${userLatitude.toFixed(6)}, ${userLongitude.toFixed(6)}`;


        // Clear form
        document.getElementById("road").value =
            "";

        document.getElementById("description").value =
            "";

        document.getElementById("photo").value =
            "";


    } catch (error) {

        console.error(
            "Submission error:",
            error
        );


        // For frontend testing
        // show the report on the map
        addPothole(
            userLatitude,
            userLongitude,
            `${road}: ${description}`
        );


        status.innerHTML =
            "⚠️ Report created locally, but the backend server is not connected yet.<br>" +
            "Start your Node.js server to save the report permanently.";
    }
}


// ===============================
// 6. PAGE LOAD
// ===============================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        initializeMap();

        console.log(
            "🚧 Pothole Detection App Loaded Successfully!"
        );
    }
);