
console.log('Lets write the javascript');
let currentSong = new Audio();
let songs;
let currFolder;
async function getSongs(folder) {
    currFolder = folder;
    let a = await fetch(`/${folder}/`);
    let response = await a.text();
    // console.log(response);

    let div = document.createElement("div");
    div.innerHTML = response;

    let as = div.getElementsByTagName("a");
    let songs = [];

    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push({
                name: decodeURIComponent(element.href.split("/").pop()),
                url: element.href
            });
        }
    }

    console.log('Songs: ', songs);

    return songs;
}

function secondsToMinutesSeconds(seconds) {
    // song load hone se pehle duration "NaN" hota hai
    if (isNaN(seconds)) {
        return "00:00";
    }

    let minutes = Math.floor(seconds / 60);   // 125 / 60 = 2.08  -> 2
    let secs = Math.floor(seconds % 60);      // 125 % 60 = 5

    // 5 ko "05" banana
    if (minutes < 10) {
        minutes = "0" + minutes;
    }
    if (secs < 10) {
        secs = "0" + secs;
    }

    return minutes + ":" + secs;              // "02:05"
}

const playMusic = (track, pause = false) => {
    currentSong.src = `/${currFolder}/` + track
    if (!pause) {
        currentSong.play()
        play.src = "img/pause.svg"
    }
    document.querySelector(".songinfo").innerHTML = decodeURI(track)
    document.querySelector(".songtime").innerHTML = "00:00/00:00"
}

async function displayAlbums() {
    console.log("displaying albums")
    let a = await fetch(`/covers/`)
    let response = await a.text();
    let div = document.createElement("div")
    div.innerHTML = response;
    let anchors = div.getElementsByTagName("a")
    let cardContainer = document.querySelector(".cardContainer")
    let array = Array.from(anchors)
    for (let index = 0; index < array.length; index++) {
        const e = array[index];
        if (e.href.includes("/covers/") && !e.href.includes(".htaccess")) {
            let folder = e.href.split("/").slice(-1)[0]
            // Get the metadata of the folder
            let a = await fetch(`/covers/${folder}/info.json`)
            let response = await a.json();
            cardContainer.innerHTML = cardContainer.innerHTML + ` <div data-folder="${folder}" class="card">
            <div class="play">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 20V4L19 12L5 20Z" stroke="#141B34" fill="#000" stroke-width="1.5"
                        stroke-linejoin="round" />
                </svg>
            </div>

            <img src="/covers/${folder}/cover.jpg" alt="">
            <h2>${response.title}</h2>
            <p>${response.description}</p>
        </div>`
        }
    }

    // Load the playlist whenever card is clicked
    Array.from(document.getElementsByClassName("card")).forEach(e => {
        e.addEventListener("click", async item => {
            console.log("Fetching Songs")
            // abhi har album ka alag songs folder nahi hai, isliye sab songs "songs" folder se aate hain
            songs = await getSongs("Songs")
            playMusic(songs[0].name)

        })
    })
}

async function main() {

    songs = await getSongs("Songs");
    playMusic(songs[0].name, true)
    console.log(songs);

    await displayAlbums()

    let songul = document.querySelector(".songlist ul");
    if (!songul) return;

    for (const song of songs) {
        songul.innerHTML += `
            <li class="song-item">
                <div class="song-left">
                    <img src="img/music.svg" alt="">
                    <div class="info">
                        <div class="songname">${song.name.replace(".mp3", "")}</div>
                        <div class="artist">Saloni</div>
                    </div>
                </div>

                <div class="playnow">
                    <img src="img/play.svg" alt="">
                </div>
            </li>`;
    }

    Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".songname").innerHTML)
            playMusic(e.querySelector(".songname").innerHTML.trim() + ".mp3")
        })
    })
}

play.addEventListener("click", () => {
    if (currentSong.paused) {
        currentSong.play()
        play.src = "img/pause.svg"
    }
    else {
        currentSong.pause()
        play.src = "img/play.svg"
    }
})

currentSong.addEventListener("timeupdate", () => {
    console.log(currentSong.currentTime, currentSong.duration);
    document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration)}`
    document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%"
})

document.querySelector(".seekbar").addEventListener("click", e => {
    let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    document.querySelector(".circle").style.left = percent + "%";
    currentSong.currentTime = ((currentSong.duration) * percent) / 100
})

document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".left").style.left = "0 "
})


document.querySelector(".close").addEventListener("click", () => {
    document.querySelector(".left").style.left = "-120%"
})

previous.addEventListener("click", () => {
    console.log('Current Songs: ', currentSong);

    currentSong.pause()
    console.log("previous song")
    console.log(currentSong)
    let index = songs.map(song => song.name).indexOf(currentSong.src.split("/").slice(-1)[0])
    if ((index - 1) >= 0) {
        playMusic(songs[index - 1].name)
    }

})

next.addEventListener("click", () => {
    currentSong.pause()
    console.log("Next song")
    let index = songs.map(song => song.name).indexOf(currentSong.src.split("/").slice(-1)[0])
    if ((index + 1) < songs.length) {
        playMusic(songs[index + 1].name)
    }
    console.log(songs)
})

document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
    console.log("setting volume to ", e.target, e.target.value, "/100")
    currentSong.volume = parseInt(e.target.value) / 100
    if (currentSong.volume > 0) {
        document.querySelector(".volume>img").src = document.querySelector(".volume>img").src.replace("mute.svg", "volume.svg")
    }
})
// Add event listener to mute the track
document.querySelector(".volume>img").addEventListener("click", e => {
    if (e.target.src.includes("volume.svg")) {
        e.target.src = e.target.src.replace("volume.svg", "mute.svg")
        currentSong.volume = 0;
        document.querySelector(".range").getElementsByTagName("input")[0].value = 0;
    }
    else {
        e.target.src = e.target.src.replace("mute.svg", "volume.svg")
        currentSong.volume = .10;
        document.querySelector(".range").getElementsByTagName("input")[0].value = 10;
    }

})


currentSong.addEventListener("loadeddata", () => {
    console.log(currentSong.duration, currentSong.currentSrc, currentSong.currentTime);
})


main();