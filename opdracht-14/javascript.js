const drank = prompt("wat wilt u drinken. cola, water, of koffie");

if (drank === "cola"){
    document.getElementById("drink").innerText = "Je krijgt een blikje cola ";
    document.getElementById("drink").style.color = "red"
}
else if (drank === "water"){
    document.getElementById("drink").innerText = "Goed bezig, lekker gezond";
    document.getElementById("drink").style.color = "blue"
}
else if (drank === "koffie"){
    document.getElementById("drink").innerText = "Energie incoming";
    document.getElementById("drink").style.color = "brown"
}
else{
    document.getElementById("drink").innerText = "Dat drankje is helaas op";

}