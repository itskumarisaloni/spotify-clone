# Spotify Clone: Music Player

A music player web app inspired by the Spotify web player, built with plain HTML, CSS and JavaScript
(no frameworks). I built it to practise DOM manipulation, events, the HTML5 Audio API and responsive layouts.

> Learning project only. Not affiliated with Spotify.

## Features

- **Playlists as cards:** each card has a cover, title and description. Clicking a card loads its
  songs into "Your Library" and starts playing.
- **Player controls:** play/pause, previous, next, and auto-play of the next song when one ends.
- **Seekbar:** shows progress and lets you click anywhere to jump in the song.
- **Time display:** current time and total duration in `mm:ss`.
- **Volume:** live slider and a mute/unmute button.
- **Now-playing highlight** in the song list.
- **Responsive:** the sidebar becomes a slide-in menu (hamburger) on tablets and phones.

## How it works

| File | What it does |
|---|---|
| `index.html` | Layout: sidebar (library), playlist cards, playbar |
| `styles.css`, `utility.css` | Dark theme, cards, playbar, media queries for mobile |
| `data.js` | All playlists and their songs (one place to add new music) |
| `script.js` | Player logic: builds cards and song list, controls the `Audio` object |

Key ideas in the code:

- One shared `Audio` object. The app keeps `currentIndex` (which song is playing) instead of reading the song name back from the URL.
- Events: `timeupdate` moves the seekbar, `ended` plays the next song, `input` on the slider changes the volume while dragging.
- Text from data is set with `textContent`, not `innerHTML`, so it can't inject HTML.
- Relative paths (`Songs/...`, not `/Songs/...`) so it works on GitHub Pages inside a sub-folder.

## What I fixed and learned

The first version found songs by reading the server's folder listing (`fetch('/Songs/')`). That works
on VS Code Live Server but not on GitHub Pages, which does not list folders. I moved the playlists
into `data.js`, so the app works on any static host and even when `index.html` is opened directly.
I also fixed every card playing the same songs, and made previous/next work for song names with spaces.

## Run it

Open `index.html` in a browser, or use the VS Code **Live Server** extension.

## Add a song

1. Put the `.mp3` file in `Songs/`.
2. Add its file name to a playlist in `data.js`.

## Tech

HTML5, CSS3 (Flexbox, media queries), JavaScript (ES6, DOM, Audio API).
