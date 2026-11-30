const budget = 100
const product = 60

if (budget >= product){
    document.getElementById("titel").innerText = "U heeft genoeg geld!";
    document.getElementById("titel").style.color = "green";
}
else {
    document.getElementById("titel").innerText = "Helaas, te weinig geld";
    document.getElementById("titel").style.color = "red";
}

