
// SUNUFLOOD - ALERTS

const searchInput = document.querySelector("#search");
const levelSelect = document.querySelector("#level");
const bulletins = document.querySelectorAll(".bulletin");

// FILTER ALERTS
function applyFilters() {
    bulletins.forEach(function (bulletin) {
        const search = bulletin.textContent.toLowerCase().includes(searchInput.value.toLowerCase());
        const level = levelSelect.value === "all" || bulletin.dataset.level === levelSelect.value;

        bulletin.hidden = !(search && level);
    });
}

searchInput.addEventListener("input", applyFilters);
levelSelect.addEventListener("change", applyFilters);

// STATISTICS
document.querySelectorAll(".stat").forEach(function (stat) {
    stat.addEventListener("click", function () {
        levelSelect.value = stat.dataset.level;
        applyFilters();
    });
});

// EMAIL / SMS
const contactInput = document.querySelector("#contact");
const contactLabel = document.querySelector("#contact-label");

document.querySelectorAll(".mode").forEach(function (button) {
    button.addEventListener("click", function () {
        const sms = button.dataset.mode === "sms";

        contactInput.type = sms ? "tel" : "email";
        contactLabel.textContent = sms ? "Phone number" : "Email address";
        contactInput.placeholder = sms ? "Enter your phone number" : "Enter your email address";
    });
});

// SUBSCRIPTION
const subscriptionForm = document.querySelector("#sub-form");

subscriptionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const contact = contactInput.value;
    const consent = document.querySelector("#consent").checked;
    const success = document.querySelector("#sub-ok");
    const error = document.querySelector("#sub-error");

    if (!contact || !consent) {
        error.textContent = "Please enter your contact and accept the conditions.";
        return;
    }

    error.textContent = "";
    success.textContent = "Subscription successful! This is a demonstration only.";
    subscriptionForm.reset();
});

// INITIAL DISPLAY
applyFilters();
