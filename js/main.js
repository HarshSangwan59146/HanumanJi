// ===== WAIT FOR DOM =====
document.addEventListener("DOMContentLoaded", () => {

    const journeyLink = document.getElementById("journey-link");
    const modal = document.getElementById("subscribeModal");
    const lockIcon = document.getElementById("lockIcon");

    // ===== CHECK SUBSCRIPTION =====
    function checkSubscription() {
        const isSubscribed = localStorage.getItem("subscribed");

        if (isSubscribed === "true") {
            if (lockIcon) lockIcon.style.display = "none";

            if (journeyLink) {
                journeyLink.innerHTML = `<a href="journey.html">Life Journey</a>`;
            }
        }
    }

    // ===== OPEN MODAL =====
    window.openModal = function() {
        if (modal) modal.style.display = "flex";
    };

    // ===== CLOSE MODAL =====
    window.closeModal = function() {
        if (modal) modal.style.display = "none";
    };

    // ===== SUBSCRIBE USER =====
    window.subscribeUser = function() {
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;

        if (!name || !email) {
            alert("Please fill all fields");
            return;
        }

        localStorage.setItem("subscribed", "true");

        alert("Welcome " + name + " 🙏");

        closeModal();
        checkSubscription();
    };

    // ===== HANDLE JOURNEY CLICK =====
    window.handleJourney = function() {
        const isSubscribed = localStorage.getItem("subscribed");

        if (isSubscribed === "true") {
            window.location.href = "journey.html";
        } else {
            openModal();
        }
    };

    // ===== SHLOKAS =====
    const shlokas = [
        `मनोजवं मारुततुल्यवेगं
जितेन्द्रियं बुद्धिमतां वरिष्ठम्
वातात्मजं वानरयूथमुख्यं
श्रीरामदूतं शरणं प्रपद्ये`,

        `यत्र यत्र रघुनाथ कीर्तनं
तत्र तत्र कृतमस्तकाञ्जलिम्
बाष्पवारि परिपूर्ण लोचनं
मारुतिं नमत राक्षसान्तकम्`,

        `अतुलितबलधामं हेमशैलाभदेहं
दनुजवनकृशानुं ज्ञानिनामग्रगण्यम्
सकलगुणनिधानं वानराणामधीशं
रघुपतिप्रियभक्तं वातजातं नमामि`
    ];

    function loadShloka() {
        const el = document.getElementById("shloka-text");
        if (!el) return;

        const day = new Date().getDate();
        const shloka = shlokas[day % shlokas.length];

        el.innerText = shloka;
    }

    // ===== PARTICLES =====
    const canvas = document.getElementById("particles");

    if (canvas) {
        const ctx = canvas.getContext("2d");

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let particles = [];

        for (let i = 0; i < 100; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 2,
                dx: Math.random() - 0.5,
                dy: Math.random() - 0.5
            });
        }

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = "#FFD700";
                ctx.fill();

                p.x += p.dx;
                p.y += p.dy;

                if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
            });

            requestAnimationFrame(drawParticles);
        }

        drawParticles();
    }

    // ===== INIT =====
    checkSubscription();
    loadShloka();

});