const cookieBanner = document.getElementById("cookie-banner");
const acceptBtn = document.getElementById("accept-cookies");
const declineBtn = document.getElementById("decline-cookies");

// Mostra o banner se não houver decisão salva
window.addEventListener("load", () => {
    const cookieDecision = localStorage.getItem("cookie-decision");
    if (!cookieDecision) {
        cookieBanner.classList.add("active");
    }
});

// Aceitar cookies
acceptBtn.addEventListener("click", () => {
    localStorage.setItem("cookie-decision", "accepted");
    cookieBanner.classList.remove("active");
});

// Recusar cookies
declineBtn.addEventListener("click", () => {
    localStorage.setItem("cookie-decision", "declined");
    cookieBanner.classList.remove("active");
});
