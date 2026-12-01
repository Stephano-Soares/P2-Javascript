const budget = 100
const product = prompt("Hoeveel kost het product dat je wilt kopen?");

if (budget >= Number(product)){
    document.getElementById("title").innerText = "U heeft genoeg geld!";
    document.getElementById("title").style.color = "green";
}
else {
    document.getElementById("title").innerText = "Helaas, te weinig geld";
    document.getElementById("title").style.color = "red";
}
