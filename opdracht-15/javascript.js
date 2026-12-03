let aantal = 0;
let aantalElement = document.getElementById("aantal_redbull");
let tekst = document.getElementById("text")


function klik() {
    aantal++;
    aantalElement.textContent = ("je hebt " + aantal + " redbull's ");
    if (aantal > 0){
    aantalElement.style.color = "green";
    }
    if (aantal > 2 ){
    tekst.textContent = "Dat zijn er best veel…"
    aantalElement.style.color = "orange";
    }
    if (aantal > 5){
    tekst.textContent = "Pauze? Water is ook lekker"
    aantalElement.style.color = "red";
    }

}
function reset() {
    aantal = 0;
    aantalElement.textContent = ("je hebt " + aantal + " redbull's ");
    if (aantal > -1){
    aantalElement.style.color = "green";
    }
    if (aantal > 2  ){
    tekst.textContent = "Dat zijn er best veel…"
    aantalElement.style.color = "orange";
    }
    if (aantal > 5){
    tekst.textContent = "Pauze? Water is ook lekker"
    aantalElement.style.color = "red";
    }
}
function min_een(){
    if (aantal > 0) {
    aantal--;
    }
    aantalElement.textContent = ("je hebt " + aantal + " redbull's ");
    if (aantal > 0){
    aantalElement.style.color = "green";
    }
    if (aantal > 2  ){
    tekst.textContent = "Dat zijn er best veel"
    aantalElement.style.color = "orange";
    }
    if (aantal > 5){
    tekst.textContent = "Pauze? Water is ook lekker"
    aantalElement.style.color = "red";
    }
}

