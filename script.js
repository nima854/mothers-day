const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");

openBtn.addEventListener("click", () => {

    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {
        openBtn.textContent = "بستن نامه ❤️";
    } else {
        openBtn.textContent = "نامه رو باز کن ❤️";
    }

});