function play() {

    var comp = Math.floor(Math.random() * 10) + 1;
    var user = Number(document.querySelector("#num").value);
    var msg = document.querySelector("#msg");

    if (user === comp) {
        msg.innerHTML = " You win! Number was " + comp;
    }
    else if (user === comp - 1 || user === comp + 1) {
        msg.innerHTML = " You were close! Number was " + comp;
    }
    else {
        msg.innerHTML = " You lose! Number was " + comp;
    }
}
