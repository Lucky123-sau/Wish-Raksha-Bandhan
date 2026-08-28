const wishBtn = document.getElementById("wishBtn");
const surprise = document.getElementById("surprise");

wishBtn.addEventListener("click", function () {

    surprise.classList.toggle("show");

    if (surprise.classList.contains("show")) {

        wishBtn.innerHTML = "💖 Lots of Love, Sister!";

        createHearts();

    } else {

        wishBtn.innerHTML = "💝 Open My Wish";

    }

});


function createHearts() {

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("div");

        heart.innerHTML =
            ["❤️", "💖", "💕", "✨", "🌸"][Math.floor(Math.random() * 5)];

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "-30px";
        heart.style.fontSize = (15 + Math.random() * 25) + "px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "999";

        document.body.appendChild(heart);

        const duration = 3 + Math.random() * 3;

        heart.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        `translateY(-${window.innerHeight + 100}px)
                         rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration * 1000,
                easing: "ease-out"
            }
        );

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }
}