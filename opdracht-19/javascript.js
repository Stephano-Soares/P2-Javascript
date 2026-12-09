let eten = ["pasta", "pizza", "komkommer", "druif", "lasagna"];
let eersteItem = eten[0];
let laatsteItem = eten[eten.length - 1];
let totaalAantal = eten.length;

document.getElementById("resultaat").innerHTML = 
    "Eerste item: " + eersteItem + "<br>" +
    "Laatste item: " + laatsteItem + "<br>" +
    "Totaal aantal: " + totaalAantal;
eten[2] = "pannenkoeken";

    
document.getElementById("nieuwe-lijst").innerHTML = 
"Nieuwe lijst: " + eten.join(", ");