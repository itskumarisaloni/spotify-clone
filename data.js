// All playlists and songs live here.
// Why a data file? GitHub Pages cannot list folders, so the app cannot "discover" songs by itself.
// To add a song: put the .mp3 in Songs/ and add its file name to a playlist below.

const SONG_FOLDER = "Songs";

const playlists = [
    { folder: "ncs", title: "Sleep Songs", description: "Songs for you", songs: ["Blue-Ribbons.mp3", "alex-morg.mp3", "Love-Song-Baby.mp3"] },
    { folder: "Chill_(mood)", title: "Just Chill", description: "Yes, Just Chill", songs: ["alex-morg.mp3", "Blue-Ribbons.mp3"] },
    { folder: "Love_(mood)", title: "I Love You", description: "Love is in the air", songs: ["Love-Song-Baby.mp3", "despsito.mp3"] },
    { folder: "Bright_(mood)", title: "Bright Songs", description: "Bright Songs for you", songs: ["despsito.mp3", "Abroad-na.mp3"] },
    { folder: "Funky_(mood)", title: "Go Funky", description: "Lets go Funky", songs: ["despsito.mp3", "alex-morg.mp3"] },
    { folder: "Uplifting_(mood)", title: "Get up", description: "You can do it!", songs: ["Abroad-na.mp3", "Blue-Ribbons.mp3"] },
    { folder: "Dark_(mood)", title: "Dark Horse", description: "Dark Songs for you", songs: ["alex-morg.mp3", "Abroad-na.mp3"] },
    { folder: "Diljit", title: "Diljit Dosanjh", description: "Diljit Dosanjh hits", songs: ["Abroad-na.mp3"] },
    { folder: "karan aujla", title: "Karan Aujla", description: "Karan Aujla for you", songs: ["Abroad-na.mp3"] },
    { folder: "cs", title: "Cover Songs", description: "Cover Songs for you", songs: ["Love-Song-Baby.mp3", "despsito.mp3"] }
];
