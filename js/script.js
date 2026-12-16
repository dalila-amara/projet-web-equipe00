// ===== Menu burger (mobile) =====
const boutonMenu = document.getElementById("boutonMenu");
boutonMenu.addEventListener("click", function () {
  document.getElementById("listeMenu").classList.toggle("ouvert");
});

// ===== Formulaire d'inscription =====
const formulaire = document.getElementById("formContact");
if (formulaire) {
  formulaire.addEventListener("submit", validerFormulaire);
}

// Affiche (ou efface) le message d'erreur et colore le champ en rouge ou en vert
function afficherErreur(idChamp, idErreur, message) {
  const champ = document.getElementById(idChamp);
  document.getElementById(idErreur).textContent = message;
  if (champ) {
    champ.classList.toggle("invalide", message !== "");
    champ.classList.toggle("valide", message === "");
  }
  return message === "";
}

function verifierNom() {
  const nom = document.getElementById("nom").value.trim();
  const prenom = document.getElementById("prenom").value.trim();
  const lettres = /^[A-Za-zÀ-ÿ -]{3,}$/;
  const okNom = afficherErreur("nom", "erreurNom", lettres.test(nom) ? "" : "Nom invalide (3 lettres minimum)");
  const okPrenom = afficherErreur("prenom", "erreurPrenom", lettres.test(prenom) ? "" : "Prénom invalide (3 lettres minimum)");
  return okNom && okPrenom;
}

function verifierEmail() {
  const email = document.getElementById("email").value.trim();
  const valide = email.indexOf("@") > 0 && email.lastIndexOf(".") > email.indexOf("@");
  return afficherErreur("email", "erreurEmail", valide ? "" : "Adresse e-mail invalide");
}

function verifierTelephone() {
  const tel = document.getElementById("telephone").value.trim();
  return afficherErreur("telephone", "erreurTelephone", /^[0-9]{8}$/.test(tel) ? "" : "Le téléphone doit contenir 8 chiffres");
}

function verifierDate() {
  const valeur = document.getElementById("dateNaissance").value;
  let message = "";
  if (valeur === "") {
    message = "Choisissez votre date de naissance";
  } else if (new Date(valeur) > new Date()) {
    message = "La date ne peut pas être dans le futur";
  }
  return afficherErreur("dateNaissance", "erreurDate", message);
}

function verifierGenre() {
  const choix = document.getElementsByName("genre");
  for (let i = 0; i < choix.length; i++) {
    if (choix[i].checked) {
      document.getElementById("erreurGenre").textContent = "";
      return true;
    }
  }
  document.getElementById("erreurGenre").textContent = "Choisissez un genre";
  return false;
}

function verifierInterets() {
  const cases = document.getElementsByName("interets");
  for (let i = 0; i < cases.length; i++) {
    if (cases[i].checked) {
      document.getElementById("erreurInterets").textContent = "";
      return true;
    }
  }
  document.getElementById("erreurInterets").textContent = "Cochez au moins un centre d'intérêt";
  return false;
}

function verifierMessage() {
  const longueur = document.getElementById("message").value.trim().length;
  return afficherErreur("message", "erreurMessage", longueur >= 10 && longueur <= 300 ? "" : "Le message doit contenir entre 10 et 300 caractères");
}

// & (et non &&) : toutes les vérifications s'exécutent, toutes les erreurs s'affichent
function validerFormulaire(event) {
  event.preventDefault();
  const ok = verifierNom() & verifierEmail() & verifierTelephone() & verifierDate()
           & verifierGenre() & verifierInterets() & verifierMessage();
  if (ok) {
    afficherDansTableau();
    viderFormulaire();
  }
}

function valeursCochees(nom) {
  const cases = document.getElementsByName(nom);
  const valeurs = [];
  for (let i = 0; i < cases.length; i++) {
    if (cases[i].checked) valeurs.push(cases[i].value);
  }
  return valeurs.join(", ");
}

function afficherDansTableau() {
  const corps = document.getElementById("tableResultats").getElementsByTagName("tbody")[0];
  const ligne = corps.insertRow(-1);
  ligne.insertCell(0).textContent = document.getElementById("nom").value + " " + document.getElementById("prenom").value;
  ligne.insertCell(1).textContent = document.getElementById("email").value;
  ligne.insertCell(2).textContent = document.getElementById("telephone").value;
  ligne.insertCell(3).textContent = document.getElementById("dateNaissance").value;
  ligne.insertCell(4).textContent = valeursCochees("genre");
  ligne.insertCell(5).textContent = valeursCochees("interets");
  ligne.insertCell(6).textContent = document.getElementById("message").value;
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Supprimer";
  bouton.addEventListener("click", supprimerLigne);
  ligne.insertCell(7).appendChild(bouton);
}

function viderFormulaire() {
  formulaire.reset();
  const champs = formulaire.getElementsByClassName("valide");
  while (champs.length > 0) {
    champs[0].classList.remove("valide");
  }
}

function supprimerLigne(event) {
  const ligne = event.target.parentNode.parentNode;
  ligne.parentNode.removeChild(ligne);
}
