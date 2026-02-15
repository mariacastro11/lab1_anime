const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const container = document.getElementById("detail-container");
const state = document.getElementById("state");

async function fetchDetail() {
  state.innerText = "Loading...";

  try {
    const response = await fetch(
      `https://api.jikan.moe/v4/anime/${id}/full`
    );

    const result = await response.json();
    const anime = result.data;

    if (!anime) {
      state.innerText = "Anime not found";
      return;
    }

    state.innerText = "";

    container.innerHTML = `
      <h1>${anime.title}</h1>
      <img src="${anime.images.jpg.large_image_url}" width="300"/>
      <p>${anime.synopsis}</p>
      <p><strong>Started:</strong> ${anime.aired.from}</p>
      <p><strong>Ended:</strong> ${anime.aired.to}</p>
    `;

  } catch (error) {
    state.innerText = "Error loading anime";
    console.error(error);
  }
}

fetchDetail();