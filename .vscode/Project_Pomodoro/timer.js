let time = 60;
let timer = null;

let display = document.getElementById("display");

document.getElementById("start").onclick = function () {

    if (timer != null) return;

    timer = setInterval(function () {

        let min = Math.floor(time / 60);
        let sec = time % 60;

        display.innerHTML =
            (min < 10 ? "0" + min : min) + ":" +
            (sec < 10 ? "0" + sec : sec);

        time--;

        if (time < 0) {
            clearInterval(timer);
            timer = null;
            alert("Time's Up!");
        }

    }, 1000);
};

document.getElementById("reset").onclick = function () {
    clearInterval(timer);
    timer = null;
    time = 60;
    display.innerHTML = "01:00";
};