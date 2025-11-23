
var divv = document.querySelector("#like")
var like = document.querySelector("i")

divv.addEventListener("dblclick", function () {
    like.style.transform = "translate(-50%, -50%) scale(1)";
    like.style.opacity = 1;

    setTimeout(function () {
        like.style.transform = "translate(-50%, -50%) scale(0)";
        like.style.opacity = 0;
    }, 700)
    console.log("liked")
})

