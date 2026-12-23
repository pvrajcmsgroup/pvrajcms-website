
document.addEventListener("DOMContentLoaded", function () {
    const cardOrbit = document.querySelector(".card-orbit");

    if (!cardOrbit) return;

    // Technology cards rotation is handled by CSS.
    // Pause rotation when the user hovers over the cards.
    cardOrbit.addEventListener("mouseenter", function () {
        cardOrbit.classList.add("paused");
    });

    cardOrbit.addEventListener("mouseleave", function () {
        cardOrbit.classList.remove("paused");
    });
});
