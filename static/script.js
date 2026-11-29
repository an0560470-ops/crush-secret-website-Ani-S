const envelope = document.getElementById("envelope");
const button = document.getElementById("openButton");
const audio = document.getElementById("shayariAudio");

let isOpen = false;

button.addEventListener("click", () => {

    isOpen = !isOpen;

    envelope.classList.toggle("open");

    button.textContent = isOpen
        ? "Close Letter 💌"
        : "Open Your Letter 💌";

    if (!isOpen) {
        audio.pause();
        audio.currentTime = 0;
    }

});

// Floating hearts

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.textContent = "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (4 + Math.random() * 5) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 600);
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const indicator = document.getElementById("musicIndicator");

musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
        } catch (error) {
            console.error("Music error:", error);
        }
    } else {
        music.pause();
    }
});

music.addEventListener("play", () => {
    indicator.classList.add("playing");
    musicButton.textContent = "⏸ Pause Music";
});

music.addEventListener("pause", () => {
    indicator.classList.remove("playing");
    musicButton.textContent = "🎵 Play Background Music";
});

const welcomeScreen = document.getElementById("welcomeScreen");
const startButton = document.getElementById("startButton");

startButton.addEventListener("click", () => {
    welcomeScreen.classList.add("hide");

});

