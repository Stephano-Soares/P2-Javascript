let emoji  = ["&#128577", "&#128578", "&#128579" , "&#128580", "&#129296", "&#129297"];



function toonEmoji(){
    let willekeurigeIndex = Math.floor(Math.random() * 6);
    let gekozenEmoji = emoji[willekeurigeIndex];

    
    document.getElementById("emoji").innerHTML = "Index " + willekeurigeIndex + ": " + gekozenEmoji;;

}
