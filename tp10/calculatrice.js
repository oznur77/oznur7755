function somme()
{
    var a = document.getElementById("t1").ariaValueMax;
    var b = document.getElementById("t2").ariaValueMax;
    var c = Number(a) + Number(b);
    document.getElementById("resultat").value = c;
}