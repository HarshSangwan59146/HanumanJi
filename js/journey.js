// ===== RUN AFTER PAGE LOAD =====
window.onload = function() {

    // ===== PROTECT PAGE =====
    const isSubscribed = localStorage.getItem("subscribed");

    if (!isSubscribed || isSubscribed !== "true") {
        alert("Access Denied 🔒 Please subscribe first");
        window.location.href = "index.html";
        return;
    }

    // ===== INIT MAP =====
    const map = L.map('map').setView([20.5937, 78.9629], 5);

    // ===== TILE =====
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
    }).addTo(map);

    // ===== LOCATIONS =====
    const locations = [{
            name: "Anjana Hill (Birth)",
            coords: [15.3350, 76.4600],
            desc: "Birthplace of Lord Hanuman"
        },
        {
            name: "Ayodhya",
            coords: [26.7990, 82.2040],
            desc: "Hanuman meets Lord Ram"
        },
        {
            name: "Chitrakoot",
            coords: [25.2000, 80.8500],
            desc: "Ram's exile journey"
        },
        {
            name: "Panchavati (Nashik)",
            coords: [19.9975, 73.7898],
            desc: "Sita was abducted here"
        },
        {
            name: "Kishkindha (Hampi)",
            coords: [15.3350, 76.4600],
            desc: "Alliance with Sugreev"
        },
        {
            name: "Rameshwaram",
            coords: [9.2881, 79.3129],
            desc: "Rama Setu was built"
        },
        {
            name: "Lanka (Sri Lanka)",
            coords: [7.8731, 80.7718],
            desc: "Hanuman finds Sita"
        }
    ];

    // ===== MARKERS =====
    locations.forEach(loc => {
        L.marker(loc.coords)
            .addTo(map)
            .bindPopup(`<b>${loc.name}</b><br>${loc.desc}`);
    });

    // ===== ROUTE =====
    const routeCoords = locations.map(loc => loc.coords);

    const routeLine = L.polyline(routeCoords, {
        color: '#FFD700',
        weight: 4
    }).addTo(map);

    map.fitBounds(routeLine.getBounds());

    // ===== MAKE GLOBAL =====
    window.locations = locations;
    window.mapInstance = map;
};

// ===== TIMELINE CLICK FUNCTION =====
function focusLocation(index) {
    const loc = window.locations[index];

    // ===== MAP MOVE =====
    window.mapInstance.setView(loc.coords, 7);

    L.popup()
        .setLatLng(loc.coords)
        .setContent(`<b>${loc.name}</b><br>${loc.desc}`)
        .openOn(window.mapInstance);

    // ===== HIGHLIGHT LOGIC =====
    const items = document.querySelectorAll(".timeline-item");

    items.forEach(item => item.classList.remove("active"));

    items[index].classList.add("active");
}