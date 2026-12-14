let advertentie = ["wandelen", "mediteren", "een dutje doen"];
let voorwerp = ["een kop thee", "je favoriete boek", "je telefoon uitzetten"];
function geklikt() {
    let ad = Math.floor(Math.random() * 3);
    let werp = Math.floor(Math.random() * 3);
    let gekozen = advertentie[ad];
    let gekozen2 = voorwerp[werp];

    document.getElementById("zin").innerHTML = "Vandaag moet jij " +  gekozen + " met" + gekozen2 ;

}