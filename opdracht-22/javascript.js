let naam = document.getElementById("naaminvoer")
let text = document.getElementById("begroet");
let geklikt = document.getElementById("knop");
geklikt.addEventListener("click", knop);


function knop(){
    let naam_value = naaminvoer.value;

    if (naam_value === "") {
    alert("vul een naam in");
    }

    else {
    text.innerHTML = "Hallo " + naam_value + "!";
    }
    naam.value = ""; 
}
