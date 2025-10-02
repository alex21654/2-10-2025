function canviNom() {

    let nom = prompt("Como quieres llamarte?")
    document.getElementById("nom").innerHTML = nom + " 21/12/1995";



}


function canviFoto() {

    let foto = prompt("Qué quieres ser?")
    document.getElementById("foto").src = foto

}

function harryPotter() {

    if (document.getElementById("foto").hidden == true) {
        document.getElementById("foto").hidden = false;
    } else {

        document.getElementById("foto").hidden = true;

    }

}




