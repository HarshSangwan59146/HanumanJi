document.addEventListener("DOMContentLoaded", () => {

    const audio = document.getElementById("audio");

    // ⏱️ TIMESTAMPS (adjust later for perfect sync)
    const timings = [
        0, 5, 10, 15, 20, 25, 30, 35, 40
    ];

    // ▶ PLAY AUDIO
    window.playAudio = function() {
        if (audio) audio.play();
    };

    // ⏸ PAUSE AUDIO
    window.pauseAudio = function() {
        if (audio) audio.pause();
    };

    // 🔄 CLEAR ALL HIGHLIGHTS
    function clearHighlight(lines) {
        lines.forEach(line => line.classList.remove("active"));
    }

    // 🎯 SYNC TEXT WITH AUDIO
    if (audio) {
        audio.ontimeupdate = () => {

            // 🔥 Always fetch fresh lines
            const lines = document.querySelectorAll("#chalisaText p");
            const currentTime = audio.currentTime;

            lines.forEach((line, index) => {
                if (
                    currentTime >= timings[index] &&
                    currentTime < (timings[index + 1] || Infinity)
                ) {
                    clearHighlight(lines);
                    line.classList.add("active");

                    // 🔥 AUTO SCROLL
                    line.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
                }
            });
        };
    }

    // ===== 🔄 TOGGLE BETWEEN CHALISA & ASHTAK =====

    window.showChalisa = function() {
        document.getElementById("chalisaSection").style.display = "block";
        document.getElementById("ashtakSection").style.display = "none";

        document.getElementById("chalisaBtn").classList.add("active");
        document.getElementById("ashtakBtn").classList.remove("active");
    };

    window.showAshtak = function() {
        document.getElementById("chalisaSection").style.display = "none";
        document.getElementById("ashtakSection").style.display = "block";

        document.getElementById("chalisaBtn").classList.remove("active");
        document.getElementById("ashtakBtn").classList.add("active");

        // ⛔ STOP AUDIO + RESET
        if (audio) {
            audio.pause();
            audio.currentTime = 0;

            const lines = document.querySelectorAll("#chalisaText p");
            clearHighlight(lines);
        }
    };

});