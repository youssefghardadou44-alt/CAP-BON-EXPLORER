let form = document.getElementById("form-reservation");
let nominput = document.getElementById("nom");
let prenominput = document.getElementById("prenom");
let emailinput = document.getElementById("email");
let telinput = document.getElementById("telephone");
let activiteselect = document.getElementById("activite");
let dateinput = document.getElementById("date-souhaitee");
let participantsinput = document.getElementById("participants");
let acceptationinput = document.getElementById("acceptation");
let btnreset = document.getElementById("btn-reset");

let prixunitaire = document.getElementById("prix-unitaire");
let soustotal = document.getElementById("sous-total");
let remise = document.getElementById("remise");
let total = document.getElementById("total");

let zoneerreur = document.getElementById("zone-erreur");
let zonerecap = document.getElementById("zone-recapitulatif");

function preselectionneractivite() {
    let params = new URLSearchParams(window.location.search);
    let id = params.get("id");
    if (id) {
        let option = activiteselect.querySelector('option[value="' + id + '"]');
        if (option) {
            activiteselect.value = id;
        }
    }
}

function calculermontants() {
    let optionchoisie = activiteselect.options[activiteselect.selectedIndex];
    let prix = Number(optionchoisie.dataset.prix);
    let nb = parseInt(participantsinput.value, 10);
    if (isNaN(nb) || nb < 1) {
        nb = 1;
    }
    let st = prix * nb;
    let rem = nb >= 4 ? st * 0.1 : 0;
    let tot = st - rem;
    prixunitaire.innerText = prix + " TND";
    soustotal.innerText = st + " TND";
    remise.innerText = rem + " TND";
    total.innerText = tot + " TND";
    return {
        titre: optionchoisie.dataset.titre,
        prix: prix,
        nb: nb,
        st: st,
        rem: rem,
        tot: tot
    };
}

function dateestpassee(datestr) {
    if (!datestr) {
        return true;
    }
    let aujourdhui = new Date();
    aujourdhui.setHours(0, 0, 0, 0);
    let parties = datestr.split("-");
    let datechoisie = new Date(parties[0], parties[1] - 1, parties[2]);
    return datechoisie < aujourdhui;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    zonerecap.classList.add("d-none");
    let erreurs = [];
    let nom = nominput.value.trim();
    let prenom = prenominput.value.trim();
    let email = emailinput.value.trim();
    let tel = telinput.value.trim();
    let dateval = dateinput.value;
    let nb = parseInt(participantsinput.value, 10);

    if (nom === "") {
        erreurs.push("Veuillez saisir votre nom.");
    }
    if (prenom === "") {
        erreurs.push("Veuillez saisir votre prénom.");
    }
    if (email === "" || !emailinput.checkValidity()) {
        erreurs.push("Veuillez saisir une adresse e-mail valide.");
    }
    if (tel === "") {
        erreurs.push("Veuillez saisir un numéro de téléphone.");
    }
    if (dateestpassee(dateval)) {
        erreurs.push("La date souhaitée ne doit pas être passée.");
    }
    if (isNaN(nb) || nb < 1 || nb > 6) {
        erreurs.push("Le nombre de participants doit être compris entre 1 et 6.");
    }
    if (!acceptationinput.checked) {
        erreurs.push("Veuillez accepter les conditions de simulation.");
    }
    if (erreurs.length > 0) {
        zoneerreur.innerHTML = erreurs.join("<br>");
        zoneerreur.classList.remove("d-none");
        return;
    }
    zoneerreur.classList.add("d-none");
    let calcul = calculermontants();
    document.getElementById("recap-activite").innerText = calcul.titre;
    document.getElementById("recap-date").innerText = dateval;
    document.getElementById("recap-participants").innerText = calcul.nb;
    document.getElementById("recap-sous-total").innerText = calcul.st + " TND";
    document.getElementById("recap-remise").innerText = calcul.rem + " TND";
    document.getElementById("recap-total").innerText = calcul.tot + " TND";
    zonerecap.classList.remove("d-none");
});

btnreset.addEventListener("click", function () {
    setTimeout(function () {
        zoneerreur.classList.add("d-none");
        zonerecap.classList.add("d-none");
        calculermontants();
    }, 0);
});

activiteselect.addEventListener("change", calculermontants);
participantsinput.addEventListener("input", calculermontants);
participantsinput.addEventListener("change", calculermontants);

preselectionneractivite();
calculermontants();