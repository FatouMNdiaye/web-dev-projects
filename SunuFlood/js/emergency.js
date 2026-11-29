
// SUNUFLOOD - EMERGENCY CONTACTS

// REGIONS AND COMMUNES
const communes = {
    "Dakar": ["Keur Massar", "Pikine", "Guédiawaye", "Rufisque", "Dakar", "Dalifort"],
    "Thiès": ["Thiès", "Mbour", "Tivaouane"],
    "Saint-Louis": ["Saint-Louis", "Dagana", "Podor"],
    "Diourbel": ["Diourbel", "Bambey", "Mbacké"]
};

// SERVICES AND PHONE NUMBERS
const services = [
    ["Sapeurs-pompiers", "priority", "18"],
    ["Urgences médicales (SAMU)", "health", "1515"],
    ["Police / Gendarmerie", "security", "17"],
    ["Mairie", "communal", "Contact not verified"],
    ["Assainissement (ONAS)", "water", "81 800 10 12"],
    ["Électricité (SENELEC)", "network", "33 867 66 66"]
];

// HTML ELEMENTS
const region = document.querySelector("#region");
const commune = document.querySelector("#commune");
const type = document.querySelector("#type");
const servicesContainer = document.querySelector("#services");

// DISPLAY SERVICES
function updateServices() {
    servicesContainer.innerHTML = "";

    services.forEach(function (service) {
        if (type.value === "all" || type.value === service[1]) {
            servicesContainer.innerHTML += `
                <article class="service">
                    <h3>${service[0]}</h3>
                    <p class="sector">${commune.value} · ${region.value}</p>
                    <div class="number-box">
                        <strong>${service[2]}</strong>
                        <span>Contact information</span>
                    </div>
                </article>
            `;
        }
    });

    document.querySelector("#count").textContent =
        servicesContainer.children.length;

    document.querySelector("#empty").hidden =
        servicesContainer.children.length > 0;
}

// UPDATE COMMUNES
function updateCommunes() {
    commune.innerHTML = "";

    communes[region.value].forEach(function (name) {
        commune.innerHTML += `<option>${name}</option>`;
    });

    updateServices();
}

// EVENTS
region.addEventListener("change", updateCommunes);
commune.addEventListener("change", updateServices);
type.addEventListener("change", updateServices);

// START
updateCommunes();
