// Music player logic. Data (playlists, songs) comes from data.js.

const currentSong = new Audio();
let songs = [];        // file names of the playlist that is open now
let currentIndex = 0;  // which song in "songs" is playing

const playBtn = document.getElementById("play");
const previousBtn = document.getElementById("previous");
const nextBtn = document.getElementById("next");
const volumeInput = document.querySelector(".range input");
const volumeIcon = document.querySelector(".volume > img");

// 125 seconds -> "02:05"
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) return "00:00"; // duration is NaN before the song loads
    const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(Math.floor(seconds % 60)).padStart(2, "0");
    return `${minutes}:${secs}`;
}

// "Love-Song-Baby.mp3" -> "Love Song Baby"
function prettyName(fileName) {
    return fileName.replace(".mp3", "").replace(/[-_]/g, " ");
}

// Relative path (no leading "/") so it also works on GitHub Pages under /repo-name/
function songUrl(fileName) {
    return `${SONG_FOLDER}/${encodeURIComponent(fileName)}`;
}

function setPlayIcon(isPlaying) {
    playBtn.src = isPlaying ? "img/pause.svg" : "img/play.svg";
}

function highlightCurrentSong() {
    document.querySelectorAll(".songlist li").forEach((li, i) => {
        li.classList.toggle("active", i === currentIndex);
    });
}

function playMusic(index, pause = false) {
    if (!songs.length) return;
    currentIndex = index;
    currentSong.src = songUrl(songs[index]);
    document.querySelector(".songinfo").textContent = prettyName(songs[index]);
    document.querySelector(".songtime").textContent = "00:00 / 00:00";
    if (pause) {
        setPlayIcon(false);
    } else {
        currentSong.play().then(() => setPlayIcon(true)).catch(err => {
            console.error("Could not play the song:", err);
            setPlayIcon(false);
        });
    }
    highlightCurrentSong();
}

// Fill "Your Library" with the songs of the open playlist
function renderSongList() {
    const songUl = document.querySelector(".songlist ul");
    songUl.innerHTML = "";
    songs.forEach((song, index) => {
        const li = document.createElement("li");
        li.className = "song-item";
        li.innerHTML = `
            <div class="song-left">
                <img src="img/music.svg" alt="">
                <div class="info">
                    <div class="songname"></div>
                    <div class="artist">Song ${index + 1}</div>
                </div>
            </div>
            <div class="playnow"><img src="img/play.svg" alt="Play"></div>`;
        li.querySelector(".songname").textContent = prettyName(song); // textContent = safe, no HTML injection
        li.addEventListener("click", () => playMusic(index));
        songUl.appendChild(li);
    });
}

function openPlaylist(playlist, autoPlay = true) {
    songs = playlist.songs;
    renderSongList();
    playMusic(0, !autoPlay);
}

// Draw one card per playlist
function displayAlbums() {
    const cardContainer = document.querySelector(".cardContainer");
    playlists.forEach(playlist => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div class="play">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 20V4L19 12L5 20Z" stroke="#141B34" fill="#000" stroke-width="1.5" stroke-linejoin="round" />
                </svg>
            </div>
            <img src="covers/${encodeURIComponent(playlist.folder)}/cover.jpg" alt="${playlist.title} cover">
            <h2></h2>
            <p></p>`;
        card.querySelector("h2").textContent = playlist.title;
        card.querySelector("p").textContent = playlist.description;
        card.addEventListener("click", () => openPlaylist(playlist));
        cardContainer.appendChild(card);
    });
}

function main() {
    displayAlbums();
    openPlaylist(playlists[0], false); // load the first playlist, but don't auto-play (browsers block it)
    currentSong.volume = volumeInput.value / 100;
}

// ---------- Controls ----------

playBtn.addEventListener("click", () => {
    if (currentSong.paused) {
        currentSong.play().then(() => setPlayIcon(true));
    } else {
        currentSong.pause();
        setPlayIcon(false);
    }
});

previousBtn.addEventListener("click", () => {
    if (currentIndex > 0) playMusic(currentIndex - 1);
});

nextBtn.addEventListener("click", () => {
    if (currentIndex < songs.length - 1) playMusic(currentIndex + 1);
});

// When a song finishes, play the next one
currentSong.addEventListener("ended", () => {
    if (currentIndex < songs.length - 1) {
        playMusic(currentIndex + 1);
    } else {
        setPlayIcon(false);
    }
});

currentSong.addEventListener("timeupdate", () => {
    document.querySelector(".songtime").textContent =
        `${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration)}`;
    if (currentSong.duration) {
        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
    }
});

// Click on the seekbar to jump. currentTarget = the seekbar itself, even if the circle was clicked.
document.querySelector(".seekbar").addEventListener("click", e => {
    const bar = e.currentTarget.getBoundingClientRect();
    const percent = ((e.clientX - bar.left) / bar.width) * 100;
    document.querySelector(".circle").style.left = percent + "%";
    if (currentSong.duration) currentSong.currentTime = (currentSong.duration * percent) / 100;
});

// Mobile menu
document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".left").style.left = "0";
});
document.querySelector(".close").addEventListener("click", () => {
    document.querySelector(".left").style.left = "-120%";
});

// "input" fires while dragging; "change" only fires when you let go
volumeInput.addEventListener("input", e => {
    currentSong.volume = e.target.value / 100;
    volumeIcon.src = currentSong.volume > 0 ? "img/volume.svg" : "img/mute.svg";
});

volumeIcon.addEventListener("click", () => {
    if (currentSong.volume > 0) {
        currentSong.volume = 0;
        volumeInput.value = 0;
        volumeIcon.src = "img/mute.svg";
    } else {
        currentSong.volume = 0.5;
        volumeInput.value = 50;
        volumeIcon.src = "img/volume.svg";
    }
});

main();
