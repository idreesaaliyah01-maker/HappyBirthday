(() => {
    const music = document.getElementById("music") || document.createElement("audio");

    if (!music.id) {
        music.id = "music";
        music.loop = true;
        music.preload = "metadata";
        music.setAttribute("aria-label", "Birthday soundtrack");
        document.body.appendChild(music);
    }

    if (!music.querySelector('source[src="./music/song.mp3"]')) {
        music.innerHTML = '<source src="./music/song.mp3" type="audio/mpeg">';
        music.load();
    }

    const button = document.getElementById("musicButton");

    if (button) {
        const setPlaybackLabel = () => {
            button.textContent = music.paused ? "▶ Play music" : "❚❚ Pause music";
            button.setAttribute("aria-pressed", music.paused ? "false" : "true");
        };

        button.setAttribute("aria-controls", "music");
        music.addEventListener("play", setPlaybackLabel);
        music.addEventListener("pause", setPlaybackLabel);

        button.addEventListener("click", async () => {
            if (music.paused) {
                try {
                    await music.play();
                } catch (error) {
                    button.textContent = "Music could not play";
                    alert("The audio file music/song.mp3 is missing or could not be decoded.");
                }
            } else {
                music.pause();
            }
        });

        setPlaybackLabel();
    }
})();
