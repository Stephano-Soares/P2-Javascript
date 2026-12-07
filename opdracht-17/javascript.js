let box = document.getElementById("doos");
let IsBlauw = false;
let text = document.getElementById("tekst");
box.style.width = "200px";
box.style.height = "200px";
box.style.backgroundColor = "red";
box.addEventListener("mouseover", doos);
box.addEventListener("mouseout", doos);
function doos() {
    if (IsBlauw === false) {
        box.style.backgroundColor = "blue";
        IsBlauw = true;
        text.innerText = "Nice hover!"
        box.style.borderRadius = "2em"
    }
    else {
        box.style.backgroundColor = "red";
        IsBlauw = false;
        text.innerText = ""
        box.style.borderRadius = ""
    }
}