
// ========================================
// SUNUFLOOD - REPORT A FLOOD
// ========================================

const reportForm = document.querySelector("#report-form");

// PHOTO UPLOAD
const photoInput = document.querySelector("#photo");

photoInput.addEventListener("change", function () {
    const file = photoInput.files[0];

    if (file && file.size <= 10 * 1024 * 1024) {
        document.querySelector("#photo-name").textContent = file.name;
    } else {
        document.querySelector("#photo-error").textContent = "The photo must not exceed 10 MB.";
        photoInput.value = "";
    }
});

// FORM VALIDATION
reportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const place = document.querySelector("#place");
    const details = document.querySelector("#details");

    if (!place.value.trim() || details.value.trim().length < 10 ||
        !document.querySelector("#check1").checked ||
        !document.querySelector("#check2").checked) {
        alert("Please complete all required fields.");
        return;
    }
document.querySelector("#success").hidden = false;
document.querySelector("#success").textContent =
    "Your report has been prepared successfully. This is a demo.";
    reportForm.reset();
});
