let password = document.getElementById("wachtwoord");
let text = document.getElementById("tekst");
let teller = document.getElementById("teller")
password.addEventListener('input', checkpassword);


function checkpassword(){
    let passwordlength = password.value.length;
    teller.innerText = "je hebt nu " + passwordlength + " tekens ";

    if (password.value.length < 6){
        text.innerText = "wachtwoord te kort"
        text.style.color = "red"
    }
    else{
        text.innerText = "Sterk wachtwoord!"
        text.style.color = "green"
    }
}