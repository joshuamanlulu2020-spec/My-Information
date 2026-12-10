const video = document.getElementById("bg-video");
const soundBtn = document.getElementById("soundBtn");

// Automatically play video
video.muted = true;

video.play().catch(error => {
    console.log("Video autoplay blocked:", error);
});

// Try automatic sound
async function enableSound() {
    try {
        video.muted = false;
        await video.play();

        soundBtn.style.display = "none";

    } catch (error) {
        video.muted = true;

        soundBtn.style.display = "block";

        soundBtn.innerHTML =
            '<i class="fa-solid fa-volume-high"></i> TAP TO ENABLE SOUND';
    }
}

// Try when video is ready
video.addEventListener("canplay", enableSound, { once: true });

// Enable sound after visitor taps
soundBtn.addEventListener("click", async function () {
    try {
        video.muted = false;
        await video.play();

        soundBtn.style.display = "none";

    } catch (error) {
        video.muted = true;
        console.log("Sound could not be enabled:", error);
    }
});