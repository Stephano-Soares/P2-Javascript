const leeftijd = 18;
const hoe_oud = prompt(" Hoe oud ben je?");

if (hoe_oud > 17 && hoe_oud < 65){
    document.getElementById("leeftijd").innerText = "Welkom, volwassen bezoeker!";
    document.getElementById("leeftijd").style.color = "green";
}
else if (hoe_oud > 65){
    document.getElementById("leeftijd").innerText = "Welkom, senior bezoeker!";
    document.getElementById("leeftijd").style.color = "green";
}

else{
    document.getElementById("leeftijd").innerText = "Je mag hier nog niet naar binnen.";
    document.getElementById("leeftijd").style.color = "red";
}