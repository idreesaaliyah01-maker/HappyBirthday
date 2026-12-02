(() => {
    const music = document.getElementById("music") || document.createElement("audio");

    if (!music.id) {
        music.id = "music";
        music.loop = true;
        document.body.appendChild(music);
    }

    if (!music.querySelector('source[src="music/Nights.mp3"]')) {
        music.innerHTML = '<source src="music/Nights.mp3" type="audio/mpeg">';
    }

    const button = document.getElementById("musicButton");

    if (button) {
        button.addEventListener("click", async () => {
            if (music.paused) {
                try {
                    await music.play();
                    button.textContent = "❚❚ Pause music";
                } catch (error) {
                    button.textContent = "Music could not play";
                    alert("Please check that music/Nights.mp3 is uploaded to the GitHub repository.");
                }
            } else {
                music.pause();
                button.textContent = "▶ Play music";
            }
        });
    }
})();
