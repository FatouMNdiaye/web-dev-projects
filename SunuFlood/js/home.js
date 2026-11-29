
// 1. ANIMATED STATISTICS

const numbers = document.querySelectorAll("[data-count]");

numbers.forEach(function (number) {
    const target = Number(number.getAttribute("data-count"));
    let current = 0;

    const interval = setInterval(function () {
        current++;

        number.textContent = current;

        if (current >= target) {
            clearInterval(interval);
        }
    }, 100);
});



// 2. BACK TO TOP

const backToTop = document.querySelector("#backToTop");

if (backToTop) {
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            // behavior: "smooth"
        });
    });
}
