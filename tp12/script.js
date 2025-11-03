function calcul_moyenne(){
    var n1= prompt("Donner la premiere note :");
    var n2= prompt("Donner la deuxieme note :");
    var n3= prompt("Donner la troisieme note :");

    var somme = Number(n1) + Number(n2) + Number(n3);

    document.write("Voici la somme : " + somme + "<br>");
    var moyenne = somme/3;

    document.write("Voici la moyenne : " + moyenne + "<br>");

    if (moyenne < 10){
        document.write("Vous n'etes pas admis");
    }
    else{
        document.write("Vous etes admis")
    }
}
function test_age(){
    let age = prompt("Quelleest votre age ?")
    if (age <18) {
        document.write("vous etes mineur");
        document.bgcolor="red"
    }
    else {
        document.write("vous etes majeur");
        documents.bgcolor="green"
    }
}
function simple_affichage() {
    let name = prompt ("Donner votre nom"); 
    let prenom = prompt ("Donner votre prenom");

    document.write('<div style= margin:auto; width:300px; border:2px solid blue;">');
    document.write("Bonjour" + prénom + "" + name);
    document.write('</div>'); 
}
