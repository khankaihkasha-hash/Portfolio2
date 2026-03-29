document.getElementById("toggle").onclick = function () {
    document.body.classList.toggle("light");
};

var typed = new Typed("#typing", {
    strings: ["Frontend Developer", "Creative Designer", "Tech Enthusiast"],
    typeSpeed: 50,
    backSpeed: 30,
    loop: true
});