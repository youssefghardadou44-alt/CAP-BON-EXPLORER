let formcontact = document.getElementById("form-contact");
let confirmation = document.getElementById("confirmation-contact");
formcontact.addEventListener("submit", function (event) {
    event.preventDefault();
    confirmation.classList.remove("d-none");
    formcontact.reset();
});