let aantal = 0;
let aantalPizza = document.getElementById("pizza");
let text = document.getElementById("text")
let button_2 = document.getElementById("playAgain")

function meerPizza(){
    play_Again();
    aantal++;
    aantalPizza.textContent = ("je hebt " + aantal + " pizza ");

    if (aantal > -1){
    aantalPizza.style.color = "green";
    document.body.style.backgroundColor = "white";
    
    }

    if (aantal > 4 ){
    text.textContent = "Dat zijn er best veel…"
    aantalPizza.style.color = "orange";
    text.style.display = "block";
    }

    if (aantal > 6){
    text.textContent = "Pauze?"
    aantalPizza.style.color = "red";
    }
    if (aantal > 9){
        aantal = 0;
        aantalPizza.innerText = "YOU WON";
        aantalPizza.style.color = "green";
        text.style.display = "none";
        document.body.style.backgroundColor = "black";
    }
    
}
function play_Again(){
    if (aantal < 9){
        button_2.style.display = "none"
        document.getElementById("button_1").style.display = "block"
    
    }
    if (aantal >= 9){
        button_2.style.display = "block"
        document.getElementById("button_1").style.display = "none"
    }
}
play_Again() ;

