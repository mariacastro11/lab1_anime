const container = document.getElementById("anime-container");
const state = document.getElementById("state");

async function fetchAnimes() {
  state.innerText = "Loading...";

  try {
    const response = await fetch(
      "https://api.jikan.moe/v4/anime?q=naruto&limit=15",
    );

    const result = await response.json();

    if (!result.data.length) {
      state.innerText = "No results found";
      return;
    }

    state.innerText = "";

    result.data.forEach((anime) => {
      const card = document.createElement("div");

      card.innerHTML = `
        <h3>${anime.title}</h3>
        <img src="${anime.images.jpg.large_image_url}" width="200"/>
        <p>${anime.synopsis?.slice(0, 150)}...</p>
        <button onclick="goToDetail(${anime.mal_id})">
          View More
        </button>
      `;

      container.appendChild(card);
    });
  } catch (error) {
    state.innerText = "Error loading data";
    console.error(error);
  }
}

function goToDetail(id) {
  window.location.href = `detail.html?id=${id}`;
}

fetchAnimes();
