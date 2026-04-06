const container = document.getElementById("bhajanContainer");

function displayBhajans(data) {
    container.innerHTML = "";

    data.forEach(b => {
        container.innerHTML += `
      <div class="swiper-slide">
        <img src="${b.img}">
        <h3>${b.name}</h3>
        <a href="${b.link}" target="_blank">Listen</a>
      </div>
    `;
    });

    new Swiper(".mySwiper", {
        slidesPerView: 3,
        spaceBetween: 20,
    });
}

function filterBhajans(type) {
    if (type === "all") {
        displayBhajans(bhajans);
    } else {
        const filtered = bhajans.filter(b => b.type === type);
        displayBhajans(filtered);
    }
}

displayBhajans(bhajans);