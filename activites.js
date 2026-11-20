let recherche = document.getElementById("recherche-activite");
let categorieselect = document.getElementById("filtre-categorie");
let cartes = document.querySelectorAll(".carte-col");
let compteur = document.getElementById("compteur-activites");
let msgvide = document.getElementById("aucun-resultat");

function miseajouractivites() {
    let motcle = recherche.value.trim().toLowerCase();
    let cat = categorieselect.value;
    let visibles = 0;
    for (let i = 0; i < cartes.length; i++) {
        let carte = cartes[i];
        let catcarte = carte.dataset.categorie;
        let titrelieu = carte.querySelector(".card-title").innerText.toLowerCase();
        let okcat = (cat === "Toutes") || (catcarte === cat);
        let okrecherche = titrelieu.includes(motcle);
        if (okcat && okrecherche) {
            carte.classList.remove("d-none");
            visibles++;
        } else {
            carte.classList.add("d-none");
        }
    }
    if (visibles > 1) {
        compteur.innerText = visibles + " activités affichées";
    } else {
        compteur.innerText = visibles + " activité affichée";
    }

    if (visibles > 0) {
        msgvide.classList.add("d-none");
    } else {
        msgvide.classList.remove("d-none");
    }
}

recherche.addEventListener("input", miseajouractivites);
categorieselect.addEventListener("change", miseajouractivites);

//modal bootstrap//
let titreModal = document.getElementById("titreModalActivite");
let infosModal = document.getElementById("infosModalActivite");
let descModal = document.getElementById("descModalActivite");
let boutonsDetails = document.querySelectorAll(".btn-details");
for (let i = 0; i < boutonsDetails.length; i++) {
    boutonsDetails[i].addEventListener("click", function () {
        titreModal.innerText = this.dataset.titre;
        infosModal.innerText = this.dataset.infos;
        descModal.innerText = this.dataset.description;
    });
}