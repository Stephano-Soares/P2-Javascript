let klikMij = document.getElementById("Klik");
let Isgeklikt = false;
klikMij.addEventListener("click", klik);

document.body.style.backgroundColor = "pink"


function klik() {
    klikMij.style.color = "violet"
    if (Isgeklikt === false){
        klikMij.textContent = "hallo";
        Isgeklikt = true;
    }
    else {
        klikMij.textContent = "groet";
        Isgeklikt = false;
    }
}



