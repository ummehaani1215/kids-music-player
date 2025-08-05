const audioMap = {
  audio1: {
    src: "assets/audio/twinkle.mp3",
    title: "Twinkle Twinkle"
  },
  audio2: {
    src: "assets/audio/rabbit.mp3",
    title: "The Clever Rabbit"
  },
  audio3: {
    src: "assets/audio/raag.mp3",
    title: "Raag Malhar"
  }
};

const audioPlayer = document.getElementById("audio-player");
const nowPlaying = document.getElementById("now-playing");
const playlistEl = document.getElementById("playlist");
const favoritesEl = document.getElementById("favorites-list");

// ✅ Load from localStorage if exists
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let playlist = JSON.parse(localStorage.getItem("playlist")) || [];

// ✅ Save to localStorage
function saveToStorage() {
  localStorage.setItem("favorites", JSON.stringify(favorites));
  localStorage.setItem("playlist", JSON.stringify(playlist));
}

function playAudio(id) {
  const track = audioMap[id];
  audioPlayer.src = track.src;
  audioPlayer.play();
  nowPlaying.textContent = "Now Playing: " + track.title;
}

function toggleFavorite(id) {
  const index = favorites.indexOf(id);
  if (index === -1) {
    favorites.push(id);
  } else {
    favorites.splice(index, 1);
  }
  saveToStorage();
  renderFavorites();
}

function addToPlaylist(id) {
  if (!playlist.includes(id)) {
    playlist.push(id);
    saveToStorage();
    renderPlaylist();
  }
}

function renderPlaylist() {
  playlistEl.innerHTML = "";
  playlist.forEach(id => {
    const li = document.createElement("li");
    li.textContent = audioMap[id].title;
    li.onclick = () => playAudio(id);
    playlistEl.appendChild(li);
  });
}

function renderFavorites() {
  favoritesEl.innerHTML = "";
  favorites.forEach(id => {
    const li = document.createElement("li");
    li.textContent = audioMap[id].title;
    li.onclick = () => playAudio(id);
    favoritesEl.appendChild(li);
  });

  // update star icons
  document.querySelectorAll(".fav-btn").forEach(btn => {
    const id = btn.getAttribute("onclick").match(/'([^']+)'/)[1];
    if (favorites.includes(id)) {
      btn.classList.add("favorited");
    } else {
      btn.classList.remove("favorited");
    }
  });
}

function filterAlbum(category) {
  const allCards = document.querySelectorAll(".track-card");

  allCards.forEach(card => {
    if (category === "all") {
      card.style.display = "block";
    } else {
      const album = card.getAttribute("data-album");
      card.style.display = (album === category) ? "block" : "none";
    }
  });
}

// ✅ Load everything on page load
window.onload = () => {
  renderFavorites();
  renderPlaylist();
  document.querySelectorAll(".fav-btn").forEach(btn => {
    const id = btn.getAttribute("onclick").match(/'([^']+)'/)[1];
    if (favorites.includes(id)) {
      btn.classList.add("favorited");
    }
  });
};
