document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("namesContainer");
    const search = document.getElementById("search");

    if (!container) return; // 🔥 prevents error if not found

    function displayNames(data) {
        container.innerHTML = "";

        data.forEach((n) => {
            container.innerHTML += `
          <div class="name-card">
            <h3>${n.num}. ${n.name}</h3>
            <p>${n.meaning}</p>
          </div>
        `;
        });

        animateCards();
    }

    function animateCards() {
        const cards = document.querySelectorAll(".name-card");

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        });

        cards.forEach(card => observer.observe(card));
    }

    // SEARCH SAFE
    if (search) {
        search.addEventListener("input", () => {
            const value = search.value.toLowerCase();

            const filtered = names.filter(n =>
                n.name.toLowerCase().includes(value) ||
                n.meaning.toLowerCase().includes(value)
            );

            displayNames(filtered);
        });
    }

    // INIT
    displayNames(names);

});