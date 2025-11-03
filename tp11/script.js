function calcul_moyenne() {
    const n1 = parseFloat(prompt("Donner la première note :"));
    const n2 = parseFloat(prompt("Donner la deuxième note :"));
    const n3 = parseFloat(prompt("Donner la troisième note :"));

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        document.getElementById("resultat").innerText = "Veuillez entrer des nombres valides !";
        return;
    }

    const moyenne = (n1 + n2 + n3) / 3;
    document.getElementById("resultat").innerText = `Moyenne : ${moyenne.toFixed(2)}`;
}

function test_age() {
    const age = parseInt(prompt("Quel est votre âge ?"));
    if (isNaN(age)) {
        document.getElementById("resultat").innerText = "Veuillez entrer un âge valide !";
        return;
    }

    if (age < 18) {
        document.body.style.backgroundColor = "red";
        document.getElementById("resultat").innerText = "Vous êtes mineur.";
    } else {
        document.body.style.backgroundColor = "green";
        document.getElementById("resultat").innerText = "Vous êtes majeur.";
    }
}

function simple_affichage() {
    const prenom = prompt("Entrez votre prénom :");
    const nom = prompt("Entrez votre nom :");
    document.getElementById("resultat").innerText = `Bonjour ${prenom} ${nom}`;
}

function test_couleur() {
    const couleur = prompt("Donnez une couleur (rouge, bleu, vert) :").toLowerCase();
    const zone = document.getElementById("resultat");

    switch(couleur) {
        case "rouge":
        case "red":
            document.body.style.backgroundColor = "red";
            zone.innerText = "Couleur rouge appliquée";
            break;
        case "bleu":
        case "blue":
            document.body.style.backgroundColor = "blue";
            zone.innerText = "Couleur bleue appliquée";
            break;
        case "vert":
        case "green":
            document.body.style.backgroundColor = "green";
            zone.innerText = "Couleur verte appliquée";
            break;
        default:
            alert("Couleur non reconnue !");
    }
}



