let klikMij = document.getElementById("Klik");
let Isgeklikt = false;
klikMij.addEventListener("click", klik);




function klik() {
    klikMij.style.color = "violet"
    if (Isgeklikt === false){
        klikMij.textContent = "hallo";
        Isgeklikt = true;
        document.body.style.backgroundColor = "pink"
    }
    else {
        klikMij.textContent = "groet";
        Isgeklikt = false;
        document.body.style.backgroundColor = "red"
    }
}



