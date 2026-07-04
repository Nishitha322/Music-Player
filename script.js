/* ----------------------------------------------------
   NISHI ECHO - ELITE SOUND STREAMING SCRIPT
   ---------------------------------------------------- */

// --- 1. SEED-BASED RELATIONAL DATABASE ---

// 20 Verified Artist Profiles
const ARTISTS = [
  { id: "artist-1", name: "Lunar Echo", listeners: "1,240,512", followers: "340,900", genre: "Synthwave", cover: "covers/cover1.jpg", bio: "Cosmic synthwave producer crafting starry retro basslines." },
  { id: "artist-2", name: "Neo Pulse", listeners: "980,240", followers: "210,400", genre: "EDM", cover: "covers/cover6.jpg", bio: "Progressive club house and high-energy modular synthesis." },
  { id: "artist-3", name: "Aura Drift", listeners: "2,410,500", followers: "890,200", genre: "Lo-Fi", cover: "covers/cover11.jpg", bio: "Tape-saturated beats combined with warm ambient field notes." },
  { id: "artist-4", name: "Velvet Keys", listeners: "450,120", followers: "95,000", genre: "Piano", cover: "covers/cover16.jpg", bio: "Emotional neo-classical solo piano keys and acoustic textures." },
  { id: "artist-5", name: "Retro Wave", listeners: "1,150,000", followers: "420,100", genre: "Synthwave", cover: "covers/cover21.jpg", bio: "Retro-futurist cyberpunk grids and heavy overdrive synths." },
  { id: "artist-6", name: "Lofi Dreams", listeners: "3,120,400", followers: "1,250,000", genre: "Lo-Fi", cover: "covers/cover26.jpg", bio: "Chill study collectives crafting relaxed lofi beats." },
  { id: "artist-7", name: "Nova Eclipse", listeners: "1,890,000", followers: "710,000", genre: "Pop", cover: "covers/cover31.jpg", bio: "Electro-pop vocalist blending soaring leads with synth drums." },
  { id: "artist-8", name: "Starlight Acoustic", listeners: "320,150", followers: "88,200", genre: "Acoustic", cover: "covers/cover36.jpg", bio: "Raw acoustic plucks and warm ambient vocal loops." },
  { id: "artist-9", name: "Echo Canyon", listeners: "670,400", followers: "190,500", genre: "Rock", cover: "covers/cover41.jpg", bio: "Slap bass and heavy synth rock guitar recordings." },
  { id: "artist-10", name: "Glitch Heart", listeners: "1,340,900", followers: "510,000", genre: "EDM", cover: "covers/cover46.jpg", bio: "Glitch house and chiptune synth elements." },
  { id: "artist-11", name: "Whispering Wind", listeners: "540,100", followers: "120,400", genre: "Ambient", cover: "covers/cover51.jpg", bio: "Deep meditative drone sheets for relaxation." },
  { id: "artist-12", name: "Sub Zero", listeners: "890,450", followers: "310,200", genre: "Night Drive", cover: "covers/cover56.jpg", bio: "Dark retro cyberpunk scores for neon-lit night driving." },
  { id: "artist-13", name: "Solstice", listeners: "1,670,120", followers: "480,900", genre: "Pop", cover: "covers/cover61.jpg", bio: "Nostalgic summer dream-pop vocals." },
  { id: "artist-14", name: "Zen Beats", listeners: "2,100,500", followers: "920,400", genre: "Chill", cover: "covers/cover66.jpg", bio: "Meditative low frequencies and smooth wooden chimes." },
  { id: "artist-15", name: "Electric Falcon", listeners: "720,100", followers: "240,500", genre: "Rock", cover: "covers/cover71.jpg", bio: "Indie synth rock riffs and progressive tempos." },
  { id: "artist-16", name: "Midnight Rider", listeners: "1,450,200", followers: "610,000", genre: "Night Drive", cover: "covers/cover76.jpg", bio: "Slow moody night drive beats inspired by urban horizons." },
  { id: "artist-17", name: "Satin Strings", listeners: "410,500", followers: "110,400", genre: "Instrumental", cover: "covers/cover81.jpg", bio: "Classical symphonics fused with modern electronics." },
  { id: "artist-18", name: "Chroma", listeners: "2,050,400", followers: "830,200", genre: "Pop", cover: "covers/cover86.jpg", bio: "Future bass melodies and sweeping synthesizer pitch-shifts." },
  { id: "artist-19", name: "Faded Memories", listeners: "1,240,900", followers: "512,000", genre: "Lo-Fi", cover: "covers/cover91.jpg", bio: "Dusty cassette loops and vinyl crackle sequences." },
  { id: "artist-20", name: "Deep Sky", listeners: "810,400", followers: "290,000", genre: "Ambient", cover: "covers/cover96.jpg", bio: "Slow motion interstellar drone waves." }
];

// 10 Relational Albums
const ALBUMS = [
  { id: "album-1", title: "Retro Cosmos", artist: "Lunar Echo", year: 2024, genre: "Synthwave", cover: "covers/cover1.jpg", description: "Cosmic tracks detailing an electronic journey through stellar constellations.", songs: [] },
  { id: "album-2", title: "Binary Heartbeat", artist: "Neo Pulse", year: 2025, genre: "EDM", cover: "covers/cover7.jpg", description: "High-octane club anthems and progressive house sequences.", songs: [] },
  { id: "album-3", title: "Coffee & Rain", artist: "Aura Drift", year: 2023, genre: "Lo-Fi", cover: "covers/cover13.jpg", description: "Relaxed beats for rainy afternoons and warm coffee cups.", songs: [] },
  { id: "album-4", title: "Solitary Reflection", artist: "Velvet Keys", year: 2024, genre: "Piano", cover: "covers/cover19.jpg", description: "Minimalist piano recordings highlighting deep personal expressions.", songs: [] },
  { id: "album-5", title: "Cyber Sunset", artist: "Retro Wave", year: 2025, genre: "Synthwave", cover: "covers/cover25.jpg", description: "Neon melodies outlining a futuristic sunset over cyberpunk cities.", songs: [] },
  { id: "album-6", title: "Late Night Code", artist: "Lofi Dreams", year: 2024, genre: "Lo-Fi", cover: "covers/cover31.jpg", description: "Warm cassettes tapes tracks curated for focused coding.", songs: [] },
  { id: "album-7", title: "Prism Glow", artist: "Nova Eclipse", year: 2025, genre: "Pop", cover: "covers/cover37.jpg", description: "Vibrant synthpop arrangements with catchy energetic tempos.", songs: [] },
  { id: "album-8", title: "Wooden Paths", artist: "Starlight Acoustic", year: 2023, genre: "Acoustic", cover: "covers/cover43.jpg", description: "Relaxing acoustic guitars recorded in intimate mountain cabins.", songs: [] },
  { id: "album-9", title: "Neon Skyline", artist: "Midnight Rider", year: 2025, genre: "Night Drive", cover: "covers/cover77.jpg", description: "Pulsing beats for midnight cruises along coastal highways.", songs: [] },
  { id: "album-10", title: "Quiet Orbit", artist: "Deep Sky", year: 2024, genre: "Ambient", cover: "covers/cover97.jpg", description: "Slow celestial soundscapes for interstellar drifting.", songs: [] }
];

const GENRES = ["Lo-Fi", "Electronic", "Pop", "Chill", "Night Drive", "EDM", "Piano", "Acoustic", "Rock", "Ambient", "Synthwave", "Instrumental"];

// Generate exactly 100 UNIQUE Songs
const SONGS = [];
const songNouns = [
  "Sky", "Pulse", "Night", "Memory", "Rain", "Neon", "City", "Ocean", "Orbit", "Silence", 
  "Dream", "Sun", "Echo", "Wave", "Shadow", "Heart", "Whisper", "Velocity", "Static", "Horizon",
  "Glow", "Tide", "Wind", "Spark", "Dawn", "Breeze", "Flame", "Mist", "Vibe", "Drift",
  "Echoes", "Fever", "Portal", "Flight", "Road", "Mirror", "Strobe", "Creek", "Glimmer", "Forest"
];
const songAdjectives = [
  "Electric", "Quiet", "Deep", "Lofi", "Midnight", "Retro", "Ambient", "Satin", "Golden", "Lunar", 
  "Glitch", "Acoustic", "Warm", "Cyber", "Zen", "Velvet", "Prismatic", "Dark", "Chroma", "Solitary",
  "Cosmic", "Hyper", "Vibrant", "Soft", "Moody", "Nostalgic", "Digital", "Starry", "Slow", "Endless",
  "Cyberpunk", "Fluid", "Glass", "Shining", "Hazy", "Ethereal", "Rustic", "Urban", "Meditation", "Slap"
];

for (let i = 1; i <= 100; i++) {
  const artistObj = ARTISTS[(i - 1) % ARTISTS.length];
  const genre = GENRES[(i - 1) % GENRES.length];
  const albumIndex = (i - 1) % ALBUMS.length;
  const albumObj = ALBUMS[albumIndex];
  
  const adj = songAdjectives[(i - 1) % songAdjectives.length];
  const noun = songNouns[(i + 4) % songNouns.length];
  const title = `${adj} ${noun}`;
  
  const durationSec = 110 + ((i * 23) % 191); 
  const min = Math.floor(durationSec / 60);
  const sec = durationSec % 60;
  const durationStr = `${min}:${sec < 10 ? '0' : ''}${sec}`;

  const song = {
    id: `song-${i}`,
    title: title,
    artist: artistObj.name,
    artistId: artistObj.id,
    album: albumObj.title,
    albumId: albumObj.id,
    duration: durationStr,
    durationSeconds: durationSec,
    genre: genre,
    cover: `covers/cover${i}.jpg`,
    audio: `songs/song${i}.mp3`
  };
  
  SONGS.push(song);
  
  if (!albumObj.songs.includes(song.id)) {
    albumObj.songs.push(song.id);
  }
}

// 14 Curated Playlists
const PLAYLISTS = [
  { id: "pl-1", name: "Top Hits", desc: "The elite billboard charts on NISHI ECHO.", cover: "covers/cover10.jpg", songs: SONGS.filter((s, idx) => idx % 6 === 0).map(s => s.id) },
  { id: "pl-2", name: "Night Drive", desc: "Driving cyberpunk synth beats for urban cruises.", cover: "covers/cover20.jpg", songs: SONGS.filter(s => s.genre === "Night Drive" || s.genre === "Synthwave").map(s => s.id) },
  { id: "pl-3", name: "Coding Beats", desc: "High-octane synth arrays to focus and write clean code.", cover: "covers/cover30.jpg", songs: SONGS.filter(s => s.genre === "Electronic" || s.genre === "Lo-Fi" || s.genre === "Synthwave").map(s => s.id) },
  { id: "pl-4", name: "Lo-Fi Study", desc: "Warm tape saturations and soft keys for deep study.", cover: "covers/cover40.jpg", songs: SONGS.filter(s => s.genre === "Lo-Fi").map(s => s.id) },
  { id: "pl-5", name: "Workout Mix", desc: "Progressive club EDM to push your limits.", cover: "covers/cover50.jpg", songs: SONGS.filter(s => s.genre === "EDM" || s.genre === "Electronic").map(s => s.id) },
  { id: "pl-6", name: "Chill Evening", desc: "Nostalgic pop and acoustic vocal sweeps.", cover: "covers/cover60.jpg", songs: SONGS.filter(s => s.genre === "Chill" || s.genre === "Pop").map(s => s.id) },
  { id: "pl-7", name: "Weekend Party", desc: "Slap bass rock and neon house melodies.", cover: "covers/cover70.jpg", songs: SONGS.filter(s => s.genre === "EDM" || s.genre === "Pop").map(s => s.id) },
  { id: "pl-8", name: "Deep Focus", desc: "Atmospheric meditations and slow spacey chords.", cover: "covers/cover80.jpg", songs: SONGS.filter(s => s.genre === "Ambient" || s.genre === "Instrumental").map(s => s.id) },
  { id: "pl-9", name: "Relax", desc: "Neo-classical piano keys and wooden acoustic tracks.", cover: "covers/cover90.jpg", songs: SONGS.filter(s => s.genre === "Piano" || s.genre === "Acoustic" || s.genre === "Ambient").map(s => s.id) },
  { id: "pl-10", name: "Gaming Mix", desc: "Digital progressive loops for gaming focus.", cover: "covers/cover5.jpg", songs: SONGS.filter(s => s.genre === "Electronic" || s.genre === "Synthwave" || s.genre === "EDM").map(s => s.id) },
  { id: "pl-11", name: "Road Trip", desc: "Sing-along acoustic chords and classic indie rock.", cover: "covers/cover15.jpg", songs: SONGS.filter(s => s.genre === "Rock" || s.genre === "Pop" || s.genre === "Acoustic").map(s => s.id) },
  { id: "pl-12", name: "Rainy Mood", desc: "Slow lo-fi tapes blended with piano arpeggios.", cover: "covers/cover25.jpg", songs: SONGS.filter(s => s.genre === "Lo-Fi" || s.genre === "Piano").map(s => s.id) },
  { id: "pl-13", name: "Morning Energy", desc: "Upbeat pop chords to boost your morning routine.", cover: "covers/cover35.jpg", songs: SONGS.filter(s => s.genre === "Pop" || s.genre === "Acoustic").map(s => s.id) },
  { id: "pl-14", name: "Peaceful Piano", desc: "Unwind with solo keys in minor chord dynamics.", cover: "covers/cover45.jpg", songs: SONGS.filter(s => s.genre === "Piano").map(s => s.id) }
];


// --- 2. GLOBAL STATE ---
let state = {
  currentTrackIndex: 0,
  isPlaying: false,
  isShuffle: false,
  isRepeat: 'off', 
  playbackQueue: [],
  queuePointer: 0,
  likedSongs: [],
  recentlyPlayed: [],
  downloadedSongs: [],
  volume: 0.7,
  accentColor: "#1DB954",
  useSynthFallback: true,
  synthQuality: "high",
  sleepTimerRemaining: 0,
  sleepTimerInterval: null,
  eqPreset: "flat",
  eqBands: { "60": 0, "230": 0, "910": 0, "4k": 0, "14k": 0 }
};

function loadState() {
  const local = localStorage.getItem('nishi_echo_state_v2');
  if (local) {
    try {
      const parsed = JSON.parse(local);
      state = { ...state, ...parsed };
      applyAccentTheme(state.accentColor);
    } catch (e) {
      console.warn("Could not load local memory state.", e);
    }
  }
}

function saveState() {
  const safeState = {
    likedSongs: state.likedSongs,
    recentlyPlayed: state.recentlyPlayed,
    downloadedSongs: state.downloadedSongs,
    volume: state.volume,
    accentColor: state.accentColor,
    useSynthFallback: state.useSynthFallback,
    synthQuality: state.synthQuality,
    eqPreset: state.eqPreset,
    eqBands: state.eqBands,
    currentTrackIndex: state.currentTrackIndex
  };
  localStorage.setItem('nishi_echo_state_v2', JSON.stringify(safeState));
}

function applyAccentTheme(color) {
  document.documentElement.style.setProperty('--accent-color', color);
  
  const hex2Rgb = hex => {
    let c = hex.substring(1);
    let rgb = parseInt(c, 16);
    let r = (rgb >> 16) & 0xff;
    let g = (rgb >> 8) & 0xff;
    let b = rgb & 0xff;
    return `${r}, ${g}, ${b}`;
  };
  document.documentElement.style.setProperty('--accent-glow', `rgba(${hex2Rgb(color)}, 0.45)`);
}


// --- 3. SEED-BASED AUDIO SYNTH ENGINE ---
let audioCtx = null;
let synthInterval = null;
let currentSynthNotes = [];
let sequencerStep = 0;
let synthBpm = 110;
let eqFilters = {};
let masterGainNode = null;
let mainAnalyser = null;
let fsAnalyser = null;

function initAudioEngine() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  
  masterGainNode = audioCtx.createGain();
  masterGainNode.gain.value = state.volume;
  
  const bands = [60, 230, 910, 4000, 14000];
  let lastNode = masterGainNode;
  
  bands.forEach(freq => {
    const filter = audioCtx.createBiquadFilter();
    filter.type = freq === 60 ? 'lowshelf' : freq === 14000 ? 'highshelf' : 'peaking';
    filter.frequency.value = freq;
    filter.Q.value = 1.0;
    const bandName = freq >= 1000 ? `${freq/1000}k` : `${freq}`;
    filter.gain.value = state.eqBands[bandName] || 0;
    
    lastNode.connect(filter);
    eqFilters[bandName] = filter;
    lastNode = filter;
  });
  
  mainAnalyser = audioCtx.createAnalyser();
  mainAnalyser.fftSize = 64;
  lastNode.connect(mainAnalyser);
  
  fsAnalyser = audioCtx.createAnalyser();
  fsAnalyser.fftSize = 256;
  mainAnalyser.connect(fsAnalyser);
  fsAnalyser.connect(audioCtx.destination);
  
  startVisualizers();
}

function startSeededSequencer(track, trackIdx) {
  stopSynthSequencer();
  initAudioEngine();
  
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  sequencerStep = 0;
  
  const seed = (trackIdx + 1) * 997.53;
  const rand = () => {
    const x = Math.sin(seed + sequencerStep * 13.57) * 9999;
    return x - Math.floor(x);
  };
  
  synthBpm = 80 + Math.floor(Math.sin((trackIdx + 2) * 56.78) * 30 + 30); 
  const stepDuration = 60 / synthBpm / 2; 
  
  const scaleRoots = [220, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00]; 
  const scaleRoot = scaleRoots[(trackIdx * 3) % scaleRoots.length];
  const scaleIntervals = [1, 1.122, 1.259, 1.498, 1.681, 2.0];
  const scale = scaleIntervals.map(i => scaleRoot * i);
  
  synthInterval = setInterval(() => {
    scheduleSeededStep(scale, stepDuration, track.genre, rand);
    sequencerStep = (sequencerStep + 1) % 16;
  }, stepDuration * 1000);
}

function stopSynthSequencer() {
  if (synthInterval) {
    clearInterval(synthInterval);
    synthInterval = null;
  }
  currentSynthNotes.forEach(node => {
    try { node.stop(); } catch(e){}
  });
  currentSynthNotes = [];
}

function scheduleSeededStep(scale, stepDuration, genre, rand) {
  const time = audioCtx.currentTime;
  
  if (sequencerStep % 2 === 0) {
    const bassFreq = scale[0] / 2; 
    const waveType = genre === 'Synthwave' || genre === 'Night Drive' || genre === 'EDM' ? 'sawtooth' : 'triangle';
    const volume = genre === 'Lo-Fi' || genre === 'Ambient' ? 0.08 : 0.15;
    playTone(bassFreq, waveType, volume, stepDuration * 0.9, 150 + rand() * 300);
  }
  
  if (sequencerStep === 0 || sequencerStep === 8) {
    const rootIndex = Math.floor(rand() * 3);
    const chord = [scale[rootIndex], scale[rootIndex + 2], scale[rootIndex + 4]].filter(Boolean);
    const vol = genre === 'Lo-Fi' || genre === 'Ambient' ? 0.08 : 0.12;
    const dur = stepDuration * 7.5;
    
    chord.forEach((freq, idx) => {
      const pitchOffset = genre === 'Lo-Fi' ? (Math.sin(time * 10) * 2) : 0;
      playTone(freq + pitchOffset, 'sine', vol, dur, 300 + idx * 200);
    });
    
    if (genre === 'Lo-Fi' || genre === 'Chill') {
      playCrackle();
    }
  }
  
  if (sequencerStep % 4 === 1 || sequencerStep % 4 === 3) {
    const leadSeed = Math.floor(rand() * scale.length);
    const leadFreq = scale[leadSeed] * 2; 
    const type = genre === 'Piano' ? 'triangle' : 'sine';
    const vol = genre === 'EDM' || genre === 'Synthwave' ? 0.06 : 0.035;
    playTone(leadFreq, type, vol, stepDuration * 0.4, 800 + rand() * 1000);
  }
  
  if (sequencerStep % 4 === 2) {
    const hitVol = genre === 'EDM' || genre === 'Pop' || genre === 'Rock' ? 0.025 : 0.01;
    playSnap(hitVol);
  }
}

function playTone(freq, type, volume, duration, filterFreq) {
  if (!masterGainNode) return;
  
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  const filter = audioCtx.createBiquadFilter();
  
  osc.type = type;
  osc.frequency.value = freq;
  
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(filterFreq || 1200, audioCtx.currentTime);
  filter.frequency.exponentialRampToValueAtTime((filterFreq || 1200) * 0.2, audioCtx.currentTime + duration);
  
  gain.gain.setValueAtTime(0, audioCtx.currentTime);
  gain.gain.linearRampToValueAtTime(volume * 0.8, audioCtx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(masterGainNode);
  
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
  
  currentSynthNotes.push(osc);
  setTimeout(() => {
    const idx = currentSynthNotes.indexOf(osc);
    if (idx > -1) currentSynthNotes.splice(idx, 1);
  }, duration * 1000 + 100);
}

function playSnap(volume) {
  if (!masterGainNode) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(5000, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.05);
  
  gain.gain.setValueAtTime(volume, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.05);
  
  osc.connect(gain);
  gain.connect(masterGainNode);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.06);
}

function playCrackle() {
  if (!masterGainNode) return;
  for (let s = 0; s < 4; s++) {
    const delay = Math.random() * 0.35;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(8000 + Math.random() * 4000, audioCtx.currentTime + delay);
    
    gain.gain.setValueAtTime(0.005, audioCtx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + delay + 0.006);
    
    osc.connect(gain);
    gain.connect(masterGainNode);
    osc.start(audioCtx.currentTime + delay);
    osc.stop(audioCtx.currentTime + delay + 0.01);
  }
}


// --- 4. SKELETON LOADER CONTROLLERS ---
function triggerSkeletonLoaders(callback) {
  const currentActivePage = document.querySelector('.app-page.active');
  if (!currentActivePage) return callback();
  
  const originalContainers = currentActivePage.querySelectorAll('.cards-grid, .recommended-tracks-list, .charts-tracks-list');
  originalContainers.forEach(container => {
    container.classList.add('loading-fade');
  });
  
  setTimeout(() => {
    originalContainers.forEach(container => {
      container.classList.remove('loading-fade');
    });
    callback();
  }, 550);
}


// --- 5. CORE MUSIC PLAYER LOGIC ---
const audio = document.getElementById('main-audio-element');
let playbackInterval = null;
let currentLyricsArr = [];

function playTrack(index, rebuildQueue = false) {
  state.currentTrackIndex = index;
  const track = SONGS[index];
  
  if (rebuildQueue || state.playbackQueue.length === 0) {
    state.playbackQueue = [index];
    state.queuePointer = 0;
  }
  
  document.getElementById('player-song-title').innerText = track.title;
  document.getElementById('player-song-artist').innerText = track.artist;
  document.getElementById('player-cover').src = track.cover;
  
  const vinylArt = document.getElementById('player-cover');
  const widgetCover = document.getElementById('widget-cover');
  const widgetTitle = document.getElementById('widget-title');
  const widgetArtist = document.getElementById('widget-artist');
  
  if (widgetCover) widgetCover.src = track.cover;
  if (widgetTitle) widgetTitle.innerText = track.title;
  if (widgetArtist) widgetArtist.innerText = track.artist;
  
  document.getElementById('fs-song-title').innerText = track.title;
  document.getElementById('fs-song-artist').innerText = track.artist;
  document.getElementById('fs-album-art').src = track.cover;
  document.getElementById('fs-vinyl-label-art').src = track.cover;
  document.getElementById('fs-header-album').innerText = track.album;
  
  document.getElementById('time-duration').innerText = track.duration;
  document.getElementById('fs-time-duration').innerText = track.duration;
  
  document.getElementById('progress-bar-fill').style.width = '0%';
  document.getElementById('progress-bar-handle').style.left = '0%';
  document.getElementById('fs-progress-bar-fill').style.width = '0%';
  document.getElementById('fs-progress-bar-handle').style.left = '0%';
  
  document.querySelectorAll('.track-row').forEach(row => {
    row.classList.remove('active');
    if (row.getAttribute('data-song-id') === track.id) {
      row.classList.add('active');
    }
  });
  
  setPlayState(true);
  addToRecentlyPlayed(track.id);
  stopSynthSequencer();
  
  updateFullscreenBlurBackground(index);
  
  if (state.useSynthFallback) {
    triggerSynthFallback(track, index);
  } else {
    audio.src = track.audio;
    audio.load();
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        triggerSynthFallback(track, index);
      });
    }
  }
  
  updateQueuePanelUI();
  generateLyrics(track);
  generateAIRecommendations();
  
  saveState();
}

function triggerSynthFallback(track, index) {
  startSeededSequencer(track, index);
  
  let simulatedSeconds = 0;
  clearInterval(playbackInterval);
  
  playbackInterval = setInterval(() => {
    if (!state.isPlaying) return;
    simulatedSeconds++;
    
    const progressPercent = (simulatedSeconds / track.durationSeconds) * 100;
    
    document.getElementById('progress-bar-fill').style.width = `${progressPercent}%`;
    document.getElementById('progress-bar-handle').style.left = `${progressPercent}%`;
    document.getElementById('fs-progress-bar-fill').style.width = `${progressPercent}%`;
    document.getElementById('fs-progress-bar-handle').style.left = `${progressPercent}%`;
    
    const min = Math.floor(simulatedSeconds / 60);
    const sec = simulatedSeconds % 60;
    const timeStr = `${min}:${sec < 10 ? '0' : ''}${sec}`;
    
    document.getElementById('time-current').innerText = timeStr;
    document.getElementById('fs-time-current').innerText = timeStr;
    
    syncLyricsWithTime(simulatedSeconds);
    
    if (simulatedSeconds >= track.durationSeconds) {
      clearInterval(playbackInterval);
      handleTrackEnded();
    }
  }, 1000);
}

function setPlayState(playing) {
  state.isPlaying = playing;
  
  const playBtn = document.getElementById('control-play');
  const widgetPlay = document.getElementById('widget-play-btn');
  const fsPlay = document.getElementById('fs-control-play');
  const coverImg = document.getElementById('player-cover');
  const vinylRec = document.getElementById('fs-vinyl-record');
  const fsEqIcon = document.getElementById('fs-eq-icon');
  
  const playIcon = playing ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
  
  playBtn.innerHTML = playIcon;
  if (widgetPlay) widgetPlay.innerHTML = playIcon;
  if (fsPlay) fsPlay.innerHTML = playIcon;
  
  if (playing) {
    coverImg.classList.add('playing');
    if (vinylRec) vinylRec.classList.add('playing');
    if (fsEqIcon) fsEqIcon.classList.remove('paused');
    
    if (state.useSynthFallback && audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    } else if (!state.useSynthFallback) {
      audio.play().catch(()=>{});
    }
  } else {
    coverImg.classList.remove('playing');
    if (vinylRec) vinylRec.classList.remove('playing');
    if (fsEqIcon) fsEqIcon.classList.add('paused');
    
    if (!state.useSynthFallback) {
      audio.pause();
    }
  }
}

function handleTrackEnded() {
  if (state.isRepeat === 'one') {
    playTrack(state.currentTrackIndex);
  } else {
    playNextTrack();
  }
}

function playNextTrack() {
  if (state.isShuffle) {
    const randIdx = Math.floor(Math.random() * SONGS.length);
    playTrack(randIdx);
    return;
  }
  
  if (state.playbackQueue.length > 0 && state.queuePointer < state.playbackQueue.length - 1) {
    state.queuePointer++;
    playTrack(state.playbackQueue[state.queuePointer]);
  } else {
    const nextIdx = (state.currentTrackIndex + 1) % SONGS.length;
    playTrack(nextIdx);
  }
}

function playPrevTrack() {
  if (state.playbackQueue.length > 0 && state.queuePointer > 0) {
    state.queuePointer--;
    playTrack(state.playbackQueue[state.queuePointer]);
  } else {
    let prevIdx = state.currentTrackIndex - 1;
    if (prevIdx < 0) prevIdx = SONGS.length - 1;
    playTrack(prevIdx);
  }
}

function seekToProgress(percent) {
  const track = SONGS[state.currentTrackIndex];
  const seekSeconds = Math.floor((percent / 100) * track.durationSeconds);
  
  document.getElementById('progress-bar-fill').style.width = `${percent}%`;
  document.getElementById('progress-bar-handle').style.left = `${percent}%`;
  document.getElementById('fs-progress-bar-fill').style.width = `${percent}%`;
  document.getElementById('fs-progress-bar-handle').style.left = `${percent}%`;
  
  const min = Math.floor(seekSeconds / 60);
  const sec = seekSeconds % 60;
  const timeStr = `${min}:${sec < 10 ? '0' : ''}${sec}`;
  
  document.getElementById('time-current').innerText = timeStr;
  document.getElementById('fs-time-current').innerText = timeStr;
  
  if (!state.useSynthFallback) {
    audio.currentTime = seekSeconds;
  } else {
    triggerSynthFallback(track, state.currentTrackIndex);
    let simulatedSeconds = seekSeconds;
    clearInterval(playbackInterval);
    
    playbackInterval = setInterval(() => {
      if (!state.isPlaying) return;
      simulatedSeconds++;
      
      const progressPercent = (simulatedSeconds / track.durationSeconds) * 100;
      document.getElementById('progress-bar-fill').style.width = `${progressPercent}%`;
      document.getElementById('progress-bar-handle').style.left = `${progressPercent}%`;
      document.getElementById('fs-progress-bar-fill').style.width = `${progressPercent}%`;
      document.getElementById('fs-progress-bar-handle').style.left = `${progressPercent}%`;
      
      const m = Math.floor(simulatedSeconds / 60);
      const s = simulatedSeconds % 60;
      const tStr = `${m}:${s < 10 ? '0' : ''}${s}`;
      
      document.getElementById('time-current').innerText = tStr;
      document.getElementById('fs-time-current').innerText = tStr;
      
      syncLyricsWithTime(simulatedSeconds);
      
      if (simulatedSeconds >= track.durationSeconds) {
        clearInterval(playbackInterval);
        handleTrackEnded();
      }
    }, 1000);
  }
}

function updateFullscreenBlurBackground(index) {
  const hues = [0, 45, 120, 180, 240, 280, 320];
  const h1 = hues[index % hues.length];
  const h2 = (h1 + 140) % 360;
  
  const bg = document.getElementById('fullscreen-blur-bg');
  if (bg) {
    bg.style.background = `radial-gradient(circle at 20% 30%, hsl(${h1}, 80%, 35%) 0%, transparent 60%),
                           radial-gradient(circle at 80% 80%, hsl(${h2}, 80%, 15%) 0%, transparent 60%)`;
  }
}


// --- 6. SYNCHRONIZED LYRICS ENGINE ---
function generateLyrics(track) {
  const sidebarContainer = document.getElementById('lyrics-container');
  const fsContainer = document.getElementById('fs-lyrics-container');
  
  sidebarContainer.innerHTML = '';
  fsContainer.innerHTML = '';
  
  const lofiLines = [
    { time: 0, text: "🎵 (Warm Vinyl crackling hums)" },
    { time: 5, text: "Raindrops sliding down the window glass" },
    { time: 12, text: "Wondering if this late night code will pass" },
    { time: 18, text: "Tapes looping on cassette decks, low-pass filter sweeper" },
    { time: 25, text: "Breathe in, let the focus slide deeper" },
    { time: 32, text: "☕ (Coffee arpeggio solo)" },
    { time: 40, text: "Lost inside premium chill frequencies" },
    { time: 48, text: "Surrounded by quiet digital breeze" },
    { time: 55, text: "Echo canyon reflecting our dreams..." }
  ];
  
  const synthLines = [
    { time: 0, text: "🎵 (Cyberpunk Synthesizer intros)" },
    { time: 6, text: "Neon headlights slicing through cyberpunk streets" },
    { time: 13, text: "Our digital heartbeat synched to retro beats" },
    { time: 20, text: "Driving coastal highways towards neon horizons" },
    { time: 27, text: "Where premium cybernetic energy rises" },
    { time: 34, text: "⚡ (Fat Sawtooth chord drop)" },
    { time: 42, text: "NISHI ECHO, sound waves taking flight" },
    { time: 49, text: "Glowing like a stellar constellation in the night" },
    { time: 56, text: "No speed limits now, just closing your eyes..." }
  ];
  
  const genericLines = [
    { time: 0, text: "🎵 (Intro Melodies Playing)" },
    { time: 5, text: "Welcome to elite sound streaming heights" },
    { time: 12, text: "Feel the audio visualizer dancing in the lights" },
    { time: 19, text: "Every click, every interaction feels so fine" },
    { time: 26, text: "Glassmorphic interfaces glowing in line" },
    { time: 33, text: "✨ (Chorus Harmony Stack)" },
    { time: 41, text: "Elite quality streaming in your hands" },
    { time: 48, text: "Resonating beats across digital lands" },
    { time: 55, text: "Hold onto the rhythm and close your eyes..." }
  ];
  
  currentLyricsArr = (track.genre === "Lo-Fi" || track.genre === "Ambient" || track.genre === "Piano") ? lofiLines : 
                       (track.genre === "Synthwave" || track.genre === "Night Drive" || track.genre === "EDM") ? synthLines : genericLines;
                       
  currentLyricsArr.forEach((line, index) => {
    const p1 = document.createElement('p');
    p1.className = `lyrics-line ${index === 0 ? 'active' : ''}`;
    p1.innerText = line.text;
    p1.setAttribute('data-time', line.time);
    p1.onclick = () => seekToProgress((line.time / track.durationSeconds) * 100);
    sidebarContainer.appendChild(p1);
    
    const p2 = document.createElement('p');
    p2.className = `lyrics-line ${index === 0 ? 'active' : ''}`;
    p2.innerText = line.text;
    p2.setAttribute('data-time', line.time);
    p2.onclick = () => seekToProgress((line.time / track.durationSeconds) * 100);
    fsContainer.appendChild(p2);
  });
}

function syncLyricsWithTime(seconds) {
  let activeIndex = 0;
  for (let i = 0; i < currentLyricsArr.length; i++) {
    if (seconds >= currentLyricsArr[i].time) {
      activeIndex = i;
    }
  }
  
  const syncLines = (containerId) => {
    const lines = document.querySelectorAll(`#${containerId} .lyrics-line`);
    lines.forEach((line, idx) => {
      line.classList.remove('active');
      if (idx === activeIndex) {
        line.classList.add('active');
        line.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      }
    });
  };
  
  syncLines('lyrics-container');
  syncLines('fs-lyrics-container');
}


// --- 7. REAL-TIME CANVAS VISUALIZERS ---
let mainAnimId = null;
let fsAnimId = null;

function startVisualizers() {
  if (mainAnimId) cancelAnimationFrame(mainAnimId);
  if (fsAnimId) cancelAnimationFrame(fsAnimId);
  
  const canvasMain = document.getElementById('player-visualizer-canvas');
  if (!canvasMain) return;
  const ctxMain = canvasMain.getContext('2d');
  const bufferLengthMain = mainAnalyser.frequencyBinCount;
  const dataMain = new Uint8Array(bufferLengthMain);
  
  function drawMain() {
    mainAnimId = requestAnimationFrame(drawMain);
    mainAnalyser.getByteFrequencyData(dataMain);
    
    ctxMain.clearRect(0, 0, canvasMain.width, canvasMain.height);
    const barWidth = (canvasMain.width / bufferLengthMain) * 1.5;
    let barHeight;
    let x = 0;
    
    for (let i = 0; i < bufferLengthMain; i++) {
      barHeight = (dataMain[i] / 255) * canvasMain.height * 1.1;
      
      const gradient = ctxMain.createLinearGradient(0, canvasMain.height, 0, 0);
      gradient.addColorStop(0, '#121212');
      gradient.addColorStop(0.5, state.accentColor);
      gradient.addColorStop(1, '#ffffff');
      
      ctxMain.fillStyle = gradient;
      ctxMain.fillRect(x, canvasMain.height - barHeight, barWidth - 1, barHeight);
      x += barWidth;
    }
  }
  drawMain();
  
  const canvasFs = document.getElementById('fs-wave-canvas');
  if (!canvasFs) return;
  const ctxFs = canvasFs.getContext('2d');
  const bufferLengthFs = fsAnalyser.frequencyBinCount;
  const dataFs = new Uint8Array(bufferLengthFs);
  
  function drawFs() {
    fsAnimId = requestAnimationFrame(drawFs);
    fsAnalyser.getByteTimeDomainData(dataFs);
    
    ctxFs.clearRect(0, 0, canvasFs.width, canvasFs.height);
    
    ctxFs.lineWidth = 3;
    ctxFs.strokeStyle = state.accentColor;
    ctxFs.beginPath();
    
    const sliceWidth = canvasFs.width * 1.0 / bufferLengthFs;
    let x = 0;
    
    for (let i = 0; i < bufferLengthFs; i++) {
      const v = dataFs[i] / 128.0;
      const y = v * canvasFs.height / 2;
      
      if (i === 0) {
        ctxFs.moveTo(x, y);
      } else {
        ctxFs.lineTo(x, y);
      }
      x += sliceWidth;
    }
    
    ctxFs.lineTo(canvasFs.width, canvasFs.height / 2);
    ctxFs.stroke();
  }
  drawFs();
}


// --- 8. AI RECOMMENDATION ENGINE ---
function generateAIRecommendations() {
  const grid = document.getElementById('recommendations-grid');
  if (!grid) return;
  
  let genreSeed = "Synthwave";
  if (state.recentlyPlayed.length > 0) {
    const lastSongId = state.recentlyPlayed[0];
    const lastSong = SONGS.find(s => s.id === lastSongId);
    if (lastSong) genreSeed = lastSong.genre;
  }
  
  const matches = SONGS.filter(s => s.genre === genreSeed && s.id !== SONGS[state.currentTrackIndex].id);
  
  grid.innerHTML = matches.slice(0, 5).map(s => createMusicCardMarkup(s, 'song')).join('');
  bindCardClickEvents();
}


// --- 9. CLIENT-SIDE ROUTER ---
function routePage(targetHash) {
  let cleanHash = targetHash.split('?')[0] || '#home';
  if (cleanHash === '') cleanHash = '#home';
  
  triggerSkeletonLoaders(() => {
    const pages = document.querySelectorAll('.app-page');
    pages.forEach(p => p.classList.remove('active'));
    
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === cleanHash) {
        link.classList.add('active');
      }
    });
    
    if (cleanHash === '#home') {
      document.getElementById('page-home').classList.add('active');
    } 
    else if (cleanHash === '#search') {
      document.getElementById('page-search').classList.add('active');
    } 
    else if (cleanHash === '#library') {
      document.getElementById('page-library').classList.add('active');
      renderLibraryGrid();
    } 
    else if (cleanHash === '#albums') {
      document.getElementById('page-albums').classList.add('active');
      renderAlbumsPage();
    } 
    else if (cleanHash === '#artists') {
      document.getElementById('page-artists').classList.add('active');
      renderArtistsPage();
    } 
    else if (cleanHash === '#playlists') {
      document.getElementById('page-playlists').classList.add('active');
      renderPlaylistsPage();
    } 
    else if (cleanHash === '#liked') {
      document.getElementById('page-liked').classList.add('active');
      renderLikedSongsPage();
    } 
    else if (cleanHash === '#recently') {
      document.getElementById('page-recently').classList.add('active');
      renderRecentlyPlayedPage();
    } 
    else if (cleanHash === '#downloads') {
      document.getElementById('page-downloads').classList.add('active');
      renderDownloadsPage();
    } 
    else if (cleanHash === '#settings') {
      document.getElementById('page-settings').classList.add('active');
    } 
    else if (cleanHash === '#artist-detail') {
      const id = getQueryParam(targetHash, 'id');
      renderArtistDetails(id);
      document.getElementById('page-artist-detail').classList.add('active');
    } 
    else if (cleanHash === '#album-detail') {
      const id = getQueryParam(targetHash, 'id');
      renderAlbumDetails(id);
      document.getElementById('page-album-detail').classList.add('active');
    } 
    else if (cleanHash === '#playlist-detail') {
      const id = getQueryParam(targetHash, 'id');
      renderPlaylistDetails(id);
      document.getElementById('page-playlist-detail').classList.add('active');
    }
    
    document.querySelector('.pages-container').scrollTop = 0;
  });
}

function getQueryParam(hashUrl, param) {
  const queryStr = hashUrl.split('?')[1];
  if (!queryStr) return null;
  const params = new URLSearchParams(queryStr);
  return params.get(param);
}


// --- 10. RENDERING VIEWS ---

function renderHomeGrids() {
  const trendingGrid = document.getElementById('trending-tracks-grid');
  const recentlyCarousel = document.getElementById('recently-played-carousel');
  const recommendedList = document.getElementById('recommended-list');
  const chartsList = document.getElementById('charts-list');
  const albumsGrid = document.getElementById('popular-albums-grid');
  const artistsGrid = document.getElementById('popular-artists-grid');
  const playlistsGrid = document.getElementById('curated-playlists-grid');
  
  trendingGrid.innerHTML = SONGS.slice(0, 5).map(s => createMusicCardMarkup(s, 'song')).join('');
  
  const recentIds = state.recentlyPlayed.length > 0 ? state.recentlyPlayed : SONGS.slice(12, 19).map(s => s.id);
  recentlyCarousel.innerHTML = recentIds.map(id => {
    const s = SONGS.find(song => song.id === id);
    return s ? createMusicCardMarkup(s, 'song') : '';
  }).join('');
  
  recommendedList.innerHTML = SONGS.slice(22, 26).map(s => createTrackRowMarkup(s)).join('');
  chartsList.innerHTML = SONGS.slice(32, 36).map((s, idx) => createTrackRowMarkup(s, idx + 1)).join('');
  
  albumsGrid.innerHTML = ALBUMS.slice(0, 5).map(a => createMusicCardMarkup(a, 'album')).join('');
  artistsGrid.innerHTML = ARTISTS.slice(0, 5).map(art => createMusicCardMarkup(art, 'artist')).join('');
  playlistsGrid.innerHTML = PLAYLISTS.slice(0, 5).map(pl => createMusicCardMarkup(pl, 'playlist')).join('');
  
  bindCardClickEvents();
  generateAIRecommendations();
}

function createMusicCardMarkup(item, type) {
  const coverUrl = item.cover || 'covers/cover1.jpg';
  const title = item.title || item.name;
  const desc = item.artist || item.desc || `${item.listeners || '1M'} Monthly Listeners`;
  const routeHref = type === 'artist' ? `#artist-detail?id=${item.id}` : 
                    type === 'album' ? `#album-detail?id=${item.id}` : 
                    type === 'playlist' ? `#playlist-detail?id=${item.id}` : '#';
  
  return `
    <div class="music-card ripple-btn" data-type="${type}" data-id="${item.id}" data-route="${routeHref}">
      <div class="card-img-wrapper">
        <img src="${coverUrl}" alt="${title}" loading="lazy">
        <div class="card-play-btn"><i class="fa-solid fa-play"></i></div>
      </div>
      <h4 class="card-title">${title}</h4>
      <p class="card-desc">${desc}</p>
    </div>
  `;
}

function createTrackRowMarkup(song, index = null) {
  const isLiked = state.likedSongs.includes(song.id);
  const heartIcon = isLiked ? 'fa-solid fa-heart liked' : 'fa-regular fa-heart';
  
  let leftElement = '';
  if (index !== null) {
    leftElement = `<span class="track-index-num">${index}</span>`;
  }
  
  return `
    <div class="track-row" data-song-id="${song.id}">
      ${leftElement}
      <div class="track-row-art">
        <img src="${song.cover}" alt="cover" loading="lazy">
      </div>
      <div class="track-row-details">
        <div class="track-row-title">${song.title}</div>
        <div class="track-row-artist">${song.artist}</div>
      </div>
      <div class="track-row-album-text">${song.album}</div>
      <div class="track-row-date">${song.genre}</div>
      <div class="track-row-actions">
        <button class="track-action-icon-btn toggle-like-track-btn ${isLiked ? 'liked' : ''}" data-song-id="${song.id}"><i class="${heartIcon}"></i></button>
        <button class="track-action-icon-btn add-to-queue-row-btn" data-song-id="${song.id}"><i class="fa-solid fa-folder-plus"></i></button>
      </div>
      <div class="track-row-duration">${song.duration}</div>
    </div>
  `;
}

function bindCardClickEvents() {
  document.querySelectorAll('.music-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.card-play-btn')) {
        e.stopPropagation();
        const type = card.getAttribute('data-type');
        const id = card.getAttribute('data-id');
        
        if (type === 'song') {
          const songIndex = SONGS.findIndex(s => s.id === id);
          playTrack(songIndex, true);
        } else if (type === 'album') {
          const album = ALBUMS.find(a => a.id === id);
          const songsIndices = album.songs.map(sid => SONGS.findIndex(s => s.id === sid));
          state.playbackQueue = songsIndices;
          state.queuePointer = 0;
          playTrack(songsIndices[0]);
        } else if (type === 'playlist') {
          const playlist = PLAYLISTS.find(p => p.id === id);
          const songsIndices = playlist.songs.map(sid => SONGS.findIndex(s => s.id === sid));
          state.playbackQueue = songsIndices;
          state.queuePointer = 0;
          playTrack(songsIndices[0]);
        }
      } else {
        const route = card.getAttribute('data-route');
        if (route && route !== '#') {
          window.location.hash = route;
        }
      }
    });
  });
}

function renderArtistDetails(artistId) {
  const artist = ARTISTS.find(a => a.id === artistId);
  if (!artist) return;
  
  const artistSongs = SONGS.filter(s => s.artistId === artistId || s.artist === artist.name);
  const content = document.getElementById('artist-detail-content');
  
  content.innerHTML = `
    <div class="details-banner artist-banner" style="background: linear-gradient(135deg, rgba(29, 185, 84, 0.2) 0%, rgba(9,9,9,0.95) 100%);">
      <div class="banner-overlay"></div>
      <div class="banner-content">
        <img src="${artist.cover}" alt="${artist.name}" class="banner-cover artist-avatar-banner">
        <div class="banner-text">
          <span class="banner-type"><i class="fa-solid fa-circle-check"></i> Verified Artist</span>
          <h1 class="banner-title">${artist.name}</h1>
          <p class="banner-desc">${artist.bio}</p>
          <div class="banner-stats">${artist.listeners} monthly listeners • ${artist.followers} followers</div>
        </div>
      </div>
    </div>
    
    <div class="details-actions">
      <button class="btn btn-primary play-artist-songs-btn">
        <i class="fa-solid fa-play"></i> Play Songs
      </button>
      <button class="details-circle-action-btn follow-artist-toggle-btn"><i class="fa-regular fa-bell"></i></button>
    </div>
    
    <div class="section-container">
      <h3 class="section-title">Popular Songs</h3>
      <div class="tracklist-container">
        <div class="tracklist-body">
          ${artistSongs.slice(0, 8).map((s, idx) => createTrackRowMarkup(s, idx + 1)).join('')}
        </div>
      </div>
    </div>
  `;
  
  content.querySelector('.play-artist-songs-btn').addEventListener('click', () => {
    if (artistSongs.length > 0) {
      const idxs = artistSongs.map(s => SONGS.findIndex(song => song.id === s.id));
      state.playbackQueue = idxs;
      state.queuePointer = 0;
      playTrack(idxs[0]);
    }
  });
  
  const followBtn = content.querySelector('.follow-artist-toggle-btn');
  followBtn.addEventListener('click', () => {
    followBtn.classList.toggle('active');
    if (followBtn.classList.contains('active')) {
      followBtn.innerHTML = '<i class="fa-solid fa-bell"></i>';
      showToast(`You followed ${artist.name}`);
    } else {
      followBtn.innerHTML = '<i class="fa-regular fa-bell"></i>';
    }
  });
}

function renderAlbumDetails(albumId) {
  const album = ALBUMS.find(a => a.id === albumId);
  if (!album) return;
  
  const albumSongs = SONGS.filter(s => album.songs.includes(s.id) || s.albumId === albumId);
  const content = document.getElementById('album-detail-content');
  
  content.innerHTML = `
    <div class="details-banner album-banner" style="background: linear-gradient(135deg, rgba(29, 185, 84, 0.25) 0%, rgba(9,9,9,0.95) 100%);">
      <div class="banner-overlay"></div>
      <div class="banner-content">
        <img src="${album.cover}" alt="${album.title}" class="banner-cover">
        <div class="banner-text">
          <span class="banner-type">Album</span>
          <h1 class="banner-title">${album.title}</h1>
          <p class="banner-desc">${album.description}</p>
          <div class="banner-stats">Released ${album.year} • ${album.genre} • ${albumSongs.length} songs</div>
        </div>
      </div>
    </div>
    
    <div class="details-actions">
      <button class="btn btn-primary play-album-songs-btn">
        <i class="fa-solid fa-play"></i> Play Album
      </button>
      <button class="details-circle-action-btn save-album-toggle-btn"><i class="fa-regular fa-bookmark"></i></button>
    </div>
    
    <div class="tracklist-container">
      <div class="tracklist-header">
        <span class="track-number-header">#</span>
        <span class="track-title-header">Title</span>
        <span class="track-album-header">Album</span>
        <span class="track-date-header">Genre</span>
        <span class="track-duration-header"><i class="fa-regular fa-clock"></i></span>
      </div>
      <div class="tracklist-body">
        ${albumSongs.map((s, idx) => createTrackRowMarkup(s, idx + 1)).join('')}
      </div>
    </div>
  `;
  
  content.querySelector('.play-album-songs-btn').addEventListener('click', () => {
    if (albumSongs.length > 0) {
      const idxs = albumSongs.map(s => SONGS.findIndex(song => song.id === s.id));
      state.playbackQueue = idxs;
      state.queuePointer = 0;
      playTrack(idxs[0]);
    }
  });
  
  const saveBtn = content.querySelector('.save-album-toggle-btn');
  saveBtn.addEventListener('click', () => {
    saveBtn.classList.toggle('active');
    if (saveBtn.classList.contains('active')) {
      saveBtn.innerHTML = '<i class="fa-solid fa-bookmark"></i>';
      showToast(`Saved ${album.title} to Library`);
    } else {
      saveBtn.innerHTML = '<i class="fa-regular fa-bookmark"></i>';
    }
  });
}

function renderPlaylistDetails(playlistId) {
  const pl = PLAYLISTS.find(p => p.id === playlistId);
  if (!pl) return;
  
  const plSongs = SONGS.filter(s => pl.songs.includes(s.id));
  const content = document.getElementById('playlist-detail-content');
  
  content.innerHTML = `
    <div class="details-banner playlist-banner" style="background: linear-gradient(135deg, rgba(29, 185, 84, 0.25) 0%, rgba(9,9,9,0.95) 100%);">
      <div class="banner-overlay"></div>
      <div class="banner-content">
        <img src="${pl.cover}" alt="${pl.name}" class="banner-cover">
        <div class="banner-text">
          <span class="banner-type">Playlist</span>
          <h1 class="banner-title">${pl.name}</h1>
          <p class="banner-desc">${pl.desc}</p>
          <div class="banner-stats">${plSongs.length} songs • Curated by NISHI ECHO</div>
        </div>
      </div>
    </div>
    
    <div class="details-actions">
      <button class="btn btn-primary play-pl-songs-btn">
        <i class="fa-solid fa-play"></i> Play Playlist
      </button>
      <button class="details-circle-action-btn pin-pl-toggle-btn"><i class="fa-solid fa-thumbtack"></i></button>
    </div>
    
    <div class="tracklist-container">
      <div class="tracklist-header">
        <span class="track-number-header">#</span>
        <span class="track-title-header">Title</span>
        <span class="track-album-header">Album</span>
        <span class="track-date-header">Genre</span>
        <span class="track-duration-header"><i class="fa-regular fa-clock"></i></span>
      </div>
      <div class="tracklist-body">
        ${plSongs.map((s, idx) => createTrackRowMarkup(s, idx + 1)).join('')}
      </div>
    </div>
  `;
  
  content.querySelector('.play-pl-songs-btn').addEventListener('click', () => {
    if (plSongs.length > 0) {
      const idxs = plSongs.map(s => SONGS.findIndex(song => song.id === s.id));
      state.playbackQueue = idxs;
      state.queuePointer = 0;
      playTrack(idxs[0]);
    }
  });
  
  const pinBtn = content.querySelector('.pin-pl-toggle-btn');
  pinBtn.addEventListener('click', () => {
    pinBtn.classList.toggle('active');
    if (pinBtn.classList.contains('active')) {
      showToast(`Pinned playlist ${pl.name}`);
    }
  });
}

function renderAlbumsPage() {
  document.getElementById('albums-page-grid').innerHTML = ALBUMS.map(a => createMusicCardMarkup(a, 'album')).join('');
  bindCardClickEvents();
}

function renderArtistsPage() {
  document.getElementById('artists-page-grid').innerHTML = ARTISTS.map(art => createMusicCardMarkup(art, 'artist')).join('');
  bindCardClickEvents();
}

function renderPlaylistsPage() {
  document.getElementById('playlists-page-grid').innerHTML = PLAYLISTS.map(pl => createMusicCardMarkup(pl, 'playlist')).join('');
  bindCardClickEvents();
}

function renderLikedSongsPage() {
  const body = document.getElementById('liked-tracks-body');
  const stats = document.getElementById('liked-stats');
  
  if (state.likedSongs.length === 0) {
    body.innerHTML = '<div class="empty-list-placeholder">No liked songs yet. Click heart on any track to favorite!</div>';
    stats.innerText = '0 songs';
    return;
  }
  
  const liked = SONGS.filter(s => state.likedSongs.includes(s.id));
  stats.innerText = `${liked.length} songs`;
  body.innerHTML = liked.map((s, idx) => createTrackRowMarkup(s, idx + 1)).join('');
}

function renderRecentlyPlayedPage() {
  const body = document.getElementById('recently-tracks-body');
  if (state.recentlyPlayed.length === 0) {
    body.innerHTML = '<div class="empty-list-placeholder">History is empty. Stream some songs.</div>';
    return;
  }
  const recent = state.recentlyPlayed.map(id => SONGS.find(s => s.id === id)).filter(Boolean);
  body.innerHTML = recent.map((s, idx) => createTrackRowMarkup(s, idx + 1)).join('');
}

function renderDownloadsPage() {
  const body = document.getElementById('downloads-tracks-body');
  if (state.downloadedSongs.length === 0) {
    body.innerHTML = '<div class="empty-list-placeholder">Downloads folder empty. Hit download on players.</div>';
    return;
  }
  const downloaded = SONGS.filter(s => state.downloadedSongs.includes(s.id));
  body.innerHTML = downloaded.map((s, idx) => createTrackRowMarkup(s, idx + 1)).join('');
}

function renderLibraryGrid() {
  const grid = document.getElementById('library-grid');
  let markup = `
    <div class="music-card ripple-btn" data-route="#liked">
      <div class="card-img-wrapper liked-heart-cover">
        <i class="fa-solid fa-heart"></i>
      </div>
      <h4 class="card-title">Liked Songs</h4>
      <p class="card-desc">${state.likedSongs.length} songs favorited</p>
    </div>
  `;
  markup += PLAYLISTS.slice(0, 4).map(pl => createMusicCardMarkup(pl, 'playlist')).join('');
  grid.innerHTML = markup;
  
  grid.querySelectorAll('.music-card').forEach(card => {
    card.addEventListener('click', () => {
      const route = card.getAttribute('data-route');
      if (route) window.location.hash = route;
    });
  });
}


// --- 11. PLAYBACK QUEUE SIDEBAR MANAGER ---
function updateQueuePanelUI() {
  const activeTrack = SONGS[state.currentTrackIndex];
  
  const nowPlayingBox = document.getElementById('queue-now-playing');
  nowPlayingBox.innerHTML = `
    <img src="${activeTrack.cover}" alt="cover" class="queue-track-row-art">
    <div class="queue-track-row-info">
      <div class="queue-track-row-title accent-text">${activeTrack.title}</div>
      <div class="queue-track-row-artist">${activeTrack.artist}</div>
    </div>
    <span class="badge" style="background-color: var(--accent-color); color: #000; font-size: 0.65rem; padding: 2px 6px; border-radius: 8px;">Active</span>
  `;
  
  const listContainer = document.getElementById('queue-tracks-list');
  listContainer.innerHTML = '';
  
  if (state.playbackQueue.length <= 1) {
    listContainer.innerHTML = '<p class="empty-list-placeholder" style="padding: 10px; font-size: 0.8rem;">Queue is empty.</p>';
    return;
  }
  
  let nextQueueCount = 0;
  for (let i = state.queuePointer + 1; i < state.playbackQueue.length; i++) {
    const trackIndex = state.playbackQueue[i];
    const s = SONGS[trackIndex];
    if (!s) continue;
    nextQueueCount++;
    
    const row = document.createElement('div');
    row.className = 'queue-track-row';
    row.innerHTML = `
      <img src="${s.cover}" alt="cover" class="queue-track-row-art">
      <div class="queue-track-row-info">
        <div class="queue-track-row-title">${s.title}</div>
        <div class="queue-track-row-artist">${s.artist}</div>
      </div>
      <button class="queue-remove-btn" data-index="${i}"><i class="fa-solid fa-xmark"></i></button>
    `;
    
    row.addEventListener('click', (e) => {
      if (e.target.closest('.queue-remove-btn')) {
        e.stopPropagation();
        const removeIdx = parseInt(e.target.closest('.queue-remove-btn').getAttribute('data-index'));
        state.playbackQueue.splice(removeIdx, 1);
        updateQueuePanelUI();
      } else {
        state.queuePointer = i;
        playTrack(trackIndex);
      }
    });
    listContainer.appendChild(row);
  }
  
  if (nextQueueCount === 0) {
    listContainer.innerHTML = '<p class="empty-list-placeholder" style="padding: 10px; font-size: 0.8rem;">No more upcoming tracks.</p>';
  }
}


// --- 12. SEARCH SUGGESTIONS & AUTOCOMPLETE ---
function buildGenreExploreGrid() {
  const exploreGrid = document.getElementById('explore-genres-grid');
  
  const gradients = [
    "linear-gradient(135deg, #e63946 0%, #1d3557 100%)",
    "linear-gradient(135deg, #f72585 0%, #7209b7 100%)",
    "linear-gradient(135deg, #4cc9f0 0%, #4895ef 100%)",
    "linear-gradient(135deg, #ffb703 0%, #fb8500 100%)",
    "linear-gradient(135deg, #06d6a0 0%, #073b4c 100%)",
    "linear-gradient(135deg, #2a9d8f 0%, #264653 100%)",
    "linear-gradient(135deg, #6d597a 0%, #355c7d 100%)"
  ];
  
  exploreGrid.innerHTML = GENRES.slice(0, 8).map((genre, idx) => `
    <div class="genre-card" style="background: ${gradients[idx % gradients.length]}" data-genre="${genre}">
      <span class="genre-card-title">${genre}</span>
      <i class="fa-solid fa-music genre-card-icon"></i>
    </div>
  `).join('');
  
  exploreGrid.querySelectorAll('.genre-card').forEach(card => {
    card.addEventListener('click', () => {
      triggerSearchQuery(card.getAttribute('data-genre'));
    });
  });
}

function triggerSearchQuery(query) {
  const globalInput = document.getElementById('global-search-input');
  globalInput.value = query;
  handleSearch(query);
  window.location.hash = "#search";
}

// Compute Search Suggestions Dropdown matches
function computeSearchSuggestions(query) {
  const dropdown = document.getElementById('search-suggestions-dropdown');
  
  if (!query || query.trim() === '') {
    dropdown.classList.add('hidden');
    dropdown.innerHTML = '';
    return;
  }
  
  const clean = query.toLowerCase().trim();
  
  // Search matches limits
  const matches = [];
  
  // Check songs
  SONGS.forEach(s => {
    if (s.title.toLowerCase().startsWith(clean) && matches.length < 5) {
      matches.push({ title: s.title, subtitle: s.artist, tag: "Song", action: () => playTrack(SONGS.findIndex(song => song.id === s.id), true) });
    }
  });
  
  // Check artists
  ARTISTS.forEach(a => {
    if (a.name.toLowerCase().startsWith(clean) && matches.length < 8) {
      matches.push({ title: a.name, subtitle: `${a.listeners} listeners`, tag: "Artist", action: () => { window.location.hash = `#artist-detail?id=${a.id}`; } });
    }
  });
  
  // Check albums
  ALBUMS.forEach(al => {
    if (al.title.toLowerCase().startsWith(clean) && matches.length < 8) {
      matches.push({ title: al.title, subtitle: al.artist, tag: "Album", action: () => { window.location.hash = `#album-detail?id=${al.id}`; } });
    }
  });
  
  if (matches.length === 0) {
    dropdown.classList.add('hidden');
    dropdown.innerHTML = '';
    return;
  }
  
  dropdown.classList.remove('hidden');
  dropdown.innerHTML = matches.map(m => `
    <div class="suggestion-item">
      <i class="fa-solid fa-magnifying-glass"></i>
      <div class="suggestion-item-text">
        <strong>${m.title}</strong> &bull; <span style="opacity: 0.6;">${m.subtitle}</span>
      </div>
      <span class="suggestion-item-tag">${m.tag}</span>
    </div>
  `).join('');
  
  dropdown.querySelectorAll('.suggestion-item').forEach((item, index) => {
    item.addEventListener('click', () => {
      matches[index].action();
      dropdown.classList.add('hidden');
      document.getElementById('global-search-input').value = '';
    });
  });
}

function handleSearch(query) {
  const resultsSection = document.getElementById('search-results-section');
  const genreExplore = document.getElementById('search-genres-explore');
  const clearBtn = document.getElementById('clear-search-btn');
  
  if (!query || query.trim() === '') {
    resultsSection.classList.add('hidden');
    genreExplore.classList.remove('hidden');
    clearBtn.style.display = 'none';
    return;
  }
  
  clearBtn.style.display = 'block';
  resultsSection.classList.remove('hidden');
  genreExplore.classList.add('hidden');
  
  const cleanQuery = query.toLowerCase().trim();
  document.getElementById('search-query-title').innerText = `Search Results for "${query}"`;
  
  const matchingSongs = SONGS.filter(s => 
    s.title.toLowerCase().includes(cleanQuery) || 
    s.artist.toLowerCase().includes(cleanQuery) || 
    s.album.toLowerCase().includes(cleanQuery) || 
    s.genre.toLowerCase().includes(cleanQuery)
  );
  
  const matchingArtists = ARTISTS.filter(a => a.name.toLowerCase().includes(cleanQuery));
  const matchingAlbums = ALBUMS.filter(al => al.title.toLowerCase().includes(cleanQuery));
  const matchingPlaylists = PLAYLISTS.filter(p => p.name.toLowerCase().includes(cleanQuery));
  
  const totalResults = matchingSongs.length + matchingArtists.length + matchingAlbums.length + matchingPlaylists.length;
  document.getElementById('search-results-count').innerText = `${totalResults} results`;
  
  // Render search layouts
  const topResultCard = document.getElementById('search-top-result-card');
  if (matchingSongs.length > 0) {
    const s = matchingSongs[0];
    topResultCard.innerHTML = `
      <img src="${s.cover}" alt="cover" class="top-result-art">
      <div class="top-result-title">${highlightText(s.title, cleanQuery)}</div>
      <div class="top-result-meta">
        <span class="top-result-tag">Song</span>
        <span class="top-result-subtitle">${highlightText(s.artist, cleanQuery)}</span>
      </div>
    `;
    topResultCard.onclick = () => {
      const idx = SONGS.findIndex(song => song.id === s.id);
      playTrack(idx, true);
    };
  } else if (matchingArtists.length > 0) {
    const a = matchingArtists[0];
    topResultCard.innerHTML = `
      <img src="${a.cover}" alt="cover" class="top-result-art" style="border-radius: 50%;">
      <div class="top-result-title">${highlightText(a.name, cleanQuery)}</div>
      <div class="top-result-meta">
        <span class="top-result-tag">Artist</span>
        <span class="top-result-subtitle">${a.genre} Verified</span>
      </div>
    `;
    topResultCard.onclick = () => { window.location.hash = `#artist-detail?id=${a.id}`; };
  } else {
    topResultCard.innerHTML = '<div class="empty-list-placeholder">No primary match.</div>';
    topResultCard.onclick = null;
  }
  
  const songsResultBody = document.getElementById('search-songs-results');
  if (matchingSongs.length > 0) {
    songsResultBody.innerHTML = matchingSongs.slice(0, 5).map((s, idx) => {
      const isLiked = state.likedSongs.includes(s.id);
      const heartIcon = isLiked ? 'fa-solid fa-heart liked' : 'fa-regular fa-heart';
      
      return `
        <div class="track-row" data-song-id="${s.id}">
          <span class="track-index-num">${idx + 1}</span>
          <div class="track-row-art"><img src="${s.cover}" alt="cover"></div>
          <div class="track-row-details">
            <div class="track-row-title">${highlightText(s.title, cleanQuery)}</div>
            <div class="track-row-artist">${highlightText(s.artist, cleanQuery)}</div>
          </div>
          <div class="track-row-album-text">${highlightText(s.album, cleanQuery)}</div>
          <div class="track-row-date">${highlightText(s.genre, cleanQuery)}</div>
          <div class="track-row-actions">
            <button class="track-action-icon-btn toggle-like-track-btn ${isLiked ? 'liked' : ''}" data-song-id="${s.id}"><i class="${heartIcon}"></i></button>
            <button class="track-action-icon-btn add-to-queue-row-btn" data-song-id="${s.id}"><i class="fa-solid fa-folder-plus"></i></button>
          </div>
          <div class="track-row-duration">${s.duration}</div>
        </div>
      `;
    }).join('');
    
    songsResultBody.querySelectorAll('.track-row').forEach(row => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('.track-action-icon-btn')) return;
        const sid = row.getAttribute('data-song-id');
        playTrack(SONGS.findIndex(song => song.id === sid), true);
      });
    });
  } else {
    songsResultBody.innerHTML = '<p class="empty-list-placeholder">No matching songs found.</p>';
  }
  
  // Extra grids matching
  const renderListToGrid = (sectionId, resultsId, items, type) => {
    const section = document.getElementById(sectionId);
    const grid = document.getElementById(resultsId);
    if (items.length > 0) {
      section.classList.remove('hidden');
      grid.innerHTML = items.map(item => createMusicCardMarkup(item, type)).join('');
    } else {
      section.classList.add('hidden');
    }
  };
  
  renderListToGrid('search-artists-section', 'search-artists-results', matchingArtists, 'artist');
  renderListToGrid('search-albums-section', 'search-albums-results', matchingAlbums, 'album');
  renderListToGrid('search-playlists-section', 'search-playlists-results', matchingPlaylists, 'playlist');
  
  bindCardClickEvents();
}

function highlightText(fullText, query) {
  if (!query) return fullText;
  const index = fullText.toLowerCase().indexOf(query);
  if (index === -1) return fullText;
  const matchStr = fullText.substring(index, index + query.length);
  return `${fullText.substring(0, index)}<span class="search-highlight">${matchStr}</span>${fullText.substring(index + query.length)}`;
}


// --- 13. IMMERSIVE SPACE PARTICLES CANVAS ---
let spaceAnimId = null;

function startFullscreenParticles() {
  const canvas = document.getElementById('fullscreen-particles-canvas');
  const ctx = canvas.getContext('2d');
  
  // Match coordinates to view size
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles = [];
  const particleCount = 60;
  
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 1,
      speed: Math.random() * 0.4 + 0.1,
      opacity: Math.random() * 0.5 + 0.2
    });
  }
  
  function animate() {
    spaceAnimId = requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
      ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      
      // Move particle upwards
      p.y -= p.speed;
      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
    });
  }
  
  if (spaceAnimId) cancelAnimationFrame(spaceAnimId);
  animate();
  
  // Resize handler
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

function stopFullscreenParticles() {
  if (spaceAnimId) cancelAnimationFrame(spaceAnimId);
}


// --- 14. COMPONENT BINDINGS AND LISTENERS ---

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check accent-text"></i> <span>${message}</span>`;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 4000);
}

function setupDropdownToggle(triggerId, dropdownId) {
  const trigger = document.getElementById(triggerId);
  const dropdown = document.getElementById(dropdownId);
  
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    document.querySelectorAll('.dropdown-menu').forEach(d => {
      if (d.id !== dropdownId) d.classList.remove('active');
    });
    dropdown.classList.toggle('active');
  });
  
  window.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target) && e.target !== trigger) {
      dropdown.classList.remove('active');
    }
  });
}

function toggleLikeTrack(songId) {
  const index = state.likedSongs.indexOf(songId);
  const playerLike = document.getElementById('player-like-btn');
  const fsLike = document.getElementById('fs-like-btn');
  
  if (index === -1) {
    state.likedSongs.push(songId);
    showToast("Added song to Liked Songs");
  } else {
    state.likedSongs.splice(index, 1);
    showToast("Removed song from Liked Songs");
  }
  
  document.getElementById('liked-count-badge').innerText = state.likedSongs.length;
  
  const isLikedNow = state.likedSongs.includes(SONGS[state.currentTrackIndex].id);
  
  // Update Player buttons states
  const heartClass = isLikedNow ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
  playerLike.innerHTML = `<i class="${heartClass}"></i>`;
  playerLike.classList.toggle('liked', isLikedNow);
  
  fsLike.innerHTML = `<i class="${heartClass}"></i>`;
  fsLike.classList.toggle('liked', isLikedNow);
  
  if (window.location.hash === '#liked') renderLikedSongsPage();
  if (window.location.hash === '#library') renderLibraryGrid();
  
  document.querySelectorAll(`.track-action-icon-btn[data-song-id="${songId}"]`).forEach(btn => {
    btn.classList.toggle('liked', index === -1);
    const icon = btn.querySelector('i');
    if (icon) icon.className = (index === -1) ? 'fa-solid fa-heart liked' : 'fa-regular fa-heart';
  });
  
  saveState();
}

function toggleDownloadTrack(songId) {
  const index = state.downloadedSongs.indexOf(songId);
  const playerDownload = document.getElementById('player-download-btn');
  const fsDownload = document.getElementById('fs-download-btn');
  
  if (index === -1) {
    state.downloadedSongs.push(songId);
    showToast("Track downloaded offline!");
    playerDownload.classList.add('downloaded');
    fsDownload.classList.add('downloaded');
  } else {
    state.downloadedSongs.splice(index, 1);
    showToast("Removed offline file.");
    playerDownload.classList.remove('downloaded');
    fsDownload.classList.remove('downloaded');
  }
  
  if (window.location.hash === '#downloads') renderDownloadsPage();
  saveState();
}

function addToRecentlyPlayed(songId) {
  let history = [songId, ...state.recentlyPlayed.filter(id => id !== songId)];
  state.recentlyPlayed = history.slice(0, 10);
  saveState();
  
  const recentlyCarousel = document.getElementById('recently-played-carousel');
  if (recentlyCarousel) {
    recentlyCarousel.innerHTML = state.recentlyPlayed.map(id => {
      const s = SONGS.find(song => song.id === id);
      return s ? createMusicCardMarkup(s, 'song') : '';
    }).join('');
    bindCardClickEvents();
  }
}

function applyEQPreset(preset) {
  state.eqPreset = preset;
  const presets = {
    flat: { "60": 0, "230": 0, "910": 0, "4k": 0, "14k": 0 },
    bass: { "60": 8, "230": 4, "910": 0, "4k": -2, "14k": -3 },
    treble: { "60": -4, "230": -2, "910": 1, "4k": 6, "14k": 9 },
    lofi: { "60": 4, "230": 1, "910": -2, "4k": -4, "14k": -6 },
    acoustic: { "60": -2, "230": 2, "910": 4, "4k": 5, "14k": 3 },
    rock: { "60": 6, "230": 3, "910": -1, "4k": 4, "14k": 6 }
  };
  
  const bands = presets[preset] || presets.flat;
  state.eqBands = { ...bands };
  
  const bandsIds = ["60", "230", "910", "4k", "14k"];
  bandsIds.forEach(b => {
    const val = bands[b];
    if (eqFilters[b]) {
      eqFilters[b].gain.value = val;
    }
    const slider = document.getElementById(`eq-band-${b}`);
    if (slider) slider.value = val;
  });
  
  saveState();
  showToast(`EQ Preset '${preset}' applied`);
}

function setSleepTimer(minutes) {
  if (state.sleepTimerInterval) {
    clearInterval(state.sleepTimerInterval);
    state.sleepTimerInterval = null;
  }
  const sleepBtn = document.getElementById('sleep-timer-btn');
  if (minutes === 0) {
    sleepBtn.classList.remove('active');
    showToast("Sleep timer off");
    return;
  }
  state.sleepTimerRemaining = minutes * 60;
  sleepBtn.classList.add('active');
  showToast(`Sleep timer set to ${minutes} mins`);
  
  state.sleepTimerInterval = setInterval(() => {
    state.sleepTimerRemaining--;
    if (state.sleepTimerRemaining <= 0) {
      clearInterval(state.sleepTimerInterval);
      state.sleepTimerInterval = null;
      setPlayState(false);
      sleepBtn.classList.remove('active');
      showToast("Music paused by sleep timer");
    }
  }, 1000);
}

function bindUIEventListeners() {
  
  // Custom cursor movement coordinates
  const cursor = document.getElementById('custom-cursor');
  const dot = document.getElementById('custom-cursor-dot');
  
  let targetX = 0, targetY = 0;
  let cursorX = 0, cursorY = 0;
  
  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    
    // Dot matches cursor coordinate immediately
    dot.style.left = `${targetX}px`;
    dot.style.top = `${targetY}px`;
    
    // Ambient mouse spotlight glow matches
    const glow = document.getElementById('mouse-glow');
    glow.style.left = `${targetX}px`;
    glow.style.top = `${targetY}px`;
  });
  
  // Ring cursor interpolation lag
  function updateCursor() {
    cursorX += (targetX - cursorX) * 0.15;
    cursorY += (targetY - cursorY) * 0.15;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(updateCursor);
  }
  updateCursor();
  
  // Add hover scale class to cursor when on interactive nodes
  document.body.addEventListener('mouseover', (e) => {
    const target = e.target;
    if (target.closest('button') || target.closest('a') || target.closest('.music-card') || target.closest('.track-row') || target.closest('.genre-pill')) {
      cursor.classList.add('hover');
    } else {
      cursor.classList.remove('hover');
    }
  });
  
  // Suggestions Search Inputs
  const searchInput = document.getElementById('global-search-input');
  searchInput.addEventListener('input', (e) => {
    const val = e.target.value;
    computeSearchSuggestions(val);
    handleSearch(val);
  });
  
  document.getElementById('clear-search-btn').addEventListener('click', () => {
    searchInput.value = '';
    computeSearchSuggestions('');
    handleSearch('');
  });
  
  // suggestions blur close
  window.addEventListener('click', (e) => {
    const suggestions = document.getElementById('search-suggestions-dropdown');
    if (!suggestions.contains(e.target) && e.target !== searchInput) {
      suggestions.classList.add('hidden');
    }
  });
  
  // Routing transitions
  window.addEventListener('hashchange', () => {
    routePage(window.location.hash);
  });
  
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      routePage(link.getAttribute('href'));
    });
  });
  
  // Sidebar toggles
  const sidebar = document.getElementById('sidebar');
  document.getElementById('toggle-sidebar-btn').addEventListener('click', () => sidebar.classList.add('active'));
  document.getElementById('close-sidebar-btn').addEventListener('click', () => sidebar.classList.remove('active'));
  
  sidebar.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => sidebar.classList.remove('active'));
  });
  
  // setup dropdowns
  setupDropdownToggle('notification-trigger', 'notification-dropdown');
  setupDropdownToggle('profile-menu-trigger', 'profile-dropdown');
  setupDropdownToggle('sleep-timer-btn', 'sleep-timer-dropdown');
  
  // theme selector buttons
  document.querySelectorAll('.accent-selector').forEach(sel => {
    sel.addEventListener('click', () => {
      document.querySelectorAll('.accent-selector').forEach(s => s.classList.remove('active'));
      sel.classList.add('active');
      const color = sel.getAttribute('data-color');
      state.accentColor = color;
      applyAccentTheme(color);
      showToast("Theme accent updated!");
      saveState();
    });
  });
  
  // engine settings
  const synthToggle = document.getElementById('settings-synth-fallback');
  if (synthToggle) {
    synthToggle.checked = state.useSynthFallback;
    synthToggle.addEventListener('change', (e) => {
      state.useSynthFallback = e.target.checked;
      saveState();
      showToast(state.useSynthFallback ? "Web Audio Synth Engine active" : "Using local audio files source");
    });
  }
  
  // Equalizer presets select
  const eqPresetSelect = document.getElementById('eq-preset-select');
  if (eqPresetSelect) {
    eqPresetSelect.value = state.eqPreset;
    eqPresetSelect.addEventListener('change', (e) => {
      applyEQPreset(e.target.value);
    });
  }
  
  // EQ bands manual slider adjustment
  const eqBandsIds = ["60", "230", "910", "4k", "14k"];
  eqBandsIds.forEach(band => {
    const slider = document.getElementById(`eq-band-${band}`);
    if (slider) {
      slider.value = state.eqBands[band] || 0;
      slider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        state.eqBands[band] = val;
        if (eqFilters[band]) eqFilters[band].gain.value = val;
        state.eqPreset = "custom";
        if (eqPresetSelect) eqPresetSelect.value = "custom";
        saveState();
      });
    }
  });
  
  // Sleep options select
  document.querySelectorAll('.sleep-timer-option').forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.preventDefault();
      setSleepTimer(parseInt(opt.getAttribute('data-time')));
      document.getElementById('sleep-timer-dropdown').classList.remove('active');
    });
  });
  
  // Fullscreen player launcher actions
  const fsPlayer = document.getElementById('fullscreen-player');
  const launchFullscreen = () => {
    fsPlayer.classList.remove('hidden');
    startFullscreenParticles();
  };
  const closeFullscreen = () => {
    fsPlayer.classList.add('hidden');
    stopFullscreenParticles();
  };
  
  document.getElementById('fullscreen-launch-btn').addEventListener('click', launchFullscreen);
  document.getElementById('player-left-trigger').addEventListener('click', launchFullscreen);
  document.getElementById('fullscreen-close-btn').addEventListener('click', closeFullscreen);
  
  // Playback player bar controllers bindings
  const togglePlay = () => setPlayState(!state.isPlaying);
  document.getElementById('control-play').addEventListener('click', togglePlay);
  document.getElementById('fs-control-play').addEventListener('click', togglePlay);
  
  const widgetPlay = document.getElementById('widget-play-btn');
  if (widgetPlay) widgetPlay.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); });
  
  // Next / Prev control clicks mapping
  document.getElementById('control-next').addEventListener('click', playNextTrack);
  document.getElementById('fs-control-next').addEventListener('click', playNextTrack);
  document.getElementById('control-prev').addEventListener('click', playPrevTrack);
  document.getElementById('fs-control-prev').addEventListener('click', playPrevTrack);
  
  // Shuffle / Repeat bindings
  const shuffleBtn = document.getElementById('control-shuffle');
  const fsShuffle = document.getElementById('fs-control-shuffle');
  const toggleShuffle = () => {
    state.isShuffle = !state.isShuffle;
    shuffleBtn.classList.toggle('active', state.isShuffle);
    fsShuffle.classList.toggle('active', state.isShuffle);
    showToast(state.isShuffle ? "Shuffle active" : "Shuffle disabled");
  };
  shuffleBtn.addEventListener('click', toggleShuffle);
  fsShuffle.addEventListener('click', toggleShuffle);
  
  // Repeat logic mapping
  const repeatBtn = document.getElementById('control-repeat');
  const fsRepeat = document.getElementById('fs-control-repeat');
  const toggleRepeat = () => {
    if (state.isRepeat === 'off') {
      state.isRepeat = 'all';
      repeatBtn.className = 'control-btn active';
      fsRepeat.className = 'fs-control-icon active';
      showToast("Repeat All tracks");
    } else if (state.isRepeat === 'all') {
      state.isRepeat = 'one';
      repeatBtn.className = 'control-btn active';
      fsRepeat.className = 'fs-control-icon active';
      showToast("Repeat One track");
    } else {
      state.isRepeat = 'off';
      repeatBtn.className = 'control-btn';
      fsRepeat.className = 'fs-control-icon';
      showToast("Repeat disabled");
    }
  };
  repeatBtn.addEventListener('click', toggleRepeat);
  fsRepeat.addEventListener('click', toggleRepeat);
  
  // Progress Bar Seek actions
  const bindSeekProgress = (containerId) => {
    const bar = document.getElementById(containerId);
    bar.addEventListener('click', (e) => {
      const rect = bar.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      seekToProgress((clickX / rect.width) * 100);
    });
  };
  bindSeekProgress('progress-bar-wrapper');
  bindSeekProgress('fs-progress-bar-wrapper');
  
  // Volume controls slider input binding
  const volSlider = document.getElementById('volume-slider');
  volSlider.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    state.volume = val;
    if (masterGainNode) masterGainNode.gain.value = val;
    if (!state.useSynthFallback) audio.volume = val;
    updateVolumeIcon(val);
    saveState();
  });
  
  document.getElementById('volume-icon-btn').addEventListener('click', () => {
    if (state.volume > 0) {
      document.getElementById('volume-icon-btn').setAttribute('data-memory', state.volume);
      state.volume = 0;
      volSlider.value = 0;
    } else {
      const prev = parseFloat(document.getElementById('volume-icon-btn').getAttribute('data-memory') || 0.7);
      state.volume = prev;
      volSlider.value = prev;
    }
    if (masterGainNode) masterGainNode.gain.value = state.volume;
    if (!state.useSynthFallback) audio.volume = state.volume;
    updateVolumeIcon(state.volume);
    saveState();
  });
  
  // Right panel quote trigger toggle
  document.getElementById('toggle-lyrics-btn').addEventListener('click', () => {
    document.getElementById('right-panel').classList.toggle('active');
  });
  
  document.getElementById('close-right-panel-btn').addEventListener('click', () => {
    document.getElementById('right-panel').classList.remove('active');
  });
  
  document.querySelectorAll('.panel-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.panel-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.panel-content-item').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`panel-content-${tab.getAttribute('data-panel')}`).classList.add('active');
    });
  });
  
  // Song actions clicks mapping
  const toggleCurrentLike = () => toggleLikeTrack(SONGS[state.currentTrackIndex].id);
  document.getElementById('player-like-btn').addEventListener('click', toggleCurrentLike);
  document.getElementById('fs-like-btn').addEventListener('click', toggleCurrentLike);
  
  const toggleCurrentDownload = () => toggleDownloadTrack(SONGS[state.currentTrackIndex].id);
  document.getElementById('player-download-btn').addEventListener('click', toggleCurrentDownload);
  document.getElementById('fs-download-btn').addEventListener('click', toggleCurrentDownload);
  
  // Share song
  const triggerShare = () => {
    const track = SONGS[state.currentTrackIndex];
    navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}#album-detail?id=${track.albumId}`).then(() => {
      showToast("Album share link copied!");
    });
  };
  document.getElementById('player-share-btn').addEventListener('click', triggerShare);
  document.getElementById('fs-share-btn').addEventListener('click', triggerShare);
  
  document.getElementById('clear-queue-btn').addEventListener('click', () => {
    state.playbackQueue = [state.currentTrackIndex];
    state.queuePointer = 0;
    updateQueuePanelUI();
  });
  
  // Table rows actions delegate click handlers
  document.body.addEventListener('click', (e) => {
    const row = e.target.closest('.track-row');
    if (row && !e.target.closest('.track-action-icon-btn')) {
      playTrack(SONGS.findIndex(s => s.id === row.getAttribute('data-song-id')), true);
    }
    
    const likeRowBtn = e.target.closest('.toggle-like-track-btn');
    if (likeRowBtn) {
      e.stopPropagation();
      toggleLikeTrack(likeRowBtn.getAttribute('data-song-id'));
    }
    
    const addQBtn = e.target.closest('.add-to-queue-row-btn');
    if (addQBtn) {
      e.stopPropagation();
      const idx = SONGS.findIndex(s => s.id === addQBtn.getAttribute('data-song-id'));
      state.playbackQueue.push(idx);
      updateQueuePanelUI();
      showToast("Track added to queue");
    }
  });
  
  // Genre Filter Pills Row clicks
  document.querySelectorAll('.genre-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.genre-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      
      const genre = pill.getAttribute('data-genre');
      const grid = document.getElementById('trending-tracks-grid');
      
      if (genre === 'All') {
        grid.innerHTML = SONGS.slice(0, 5).map(s => createMusicCardMarkup(s, 'song')).join('');
      } else {
        grid.innerHTML = SONGS.filter(s => s.genre === genre).slice(0, 5).map(s => createMusicCardMarkup(s, 'song')).join('');
      }
      bindCardClickEvents();
    });
  });
  
  // Hero Play button click trigger
  document.getElementById('hero-play-btn').addEventListener('click', () => {
    // Play Nova Eclipse Pop song (index 6)
    playTrack(6, true);
  });
  
  // Keyboard Shortcuts bindings
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    
    if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
    } else if (e.code === 'ArrowRight') {
      e.preventDefault();
      playNextTrack();
    } else if (e.code === 'ArrowLeft') {
      e.preventDefault();
      playPrevTrack();
    } else if (e.code === 'ArrowUp') {
      e.preventDefault();
      adjustVolume(0.05);
    } else if (e.code === 'ArrowDown') {
      e.preventDefault();
      adjustVolume(-0.05);
    } else if (e.code === 'KeyL') {
      toggleCurrentLike();
    } else if (e.code === 'KeyM') {
      document.getElementById('volume-icon-btn').click();
    } else if (e.code === 'KeyQ') {
      document.getElementById('toggle-lyrics-btn').click();
    }
  });
}

function adjustVolume(amount) {
  let newVol = state.volume + amount;
  if (newVol < 0) newVol = 0;
  if (newVol > 1) newVol = 1;
  state.volume = newVol;
  
  const volSlider = document.getElementById('volume-slider');
  if (volSlider) volSlider.value = newVol;
  if (masterGainNode) masterGainNode.gain.value = newVol;
  if (!state.useSynthFallback) audio.volume = newVol;
  
  updateVolumeIcon(newVol);
  saveState();
}

function updateVolumeIcon(val) {
  const icon = document.getElementById('volume-icon-btn');
  if (val === 0) {
    icon.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
  } else if (val < 0.3) {
    icon.innerHTML = '<i class="fa-solid fa-volume-off"></i>';
  } else if (val < 0.7) {
    icon.innerHTML = '<i class="fa-solid fa-volume-low"></i>';
  } else {
    icon.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
  }
}

// Carousel controls offset sliders
function setupCarouselControls() {
  const carousel = document.getElementById('recently-played-carousel');
  const prevBtn = document.getElementById('recently-prev');
  const nextBtn = document.getElementById('recently-next');
  
  let currentScroll = 0;
  
  nextBtn.addEventListener('click', () => {
    const cardWidth = carousel.querySelector('.music-card').offsetWidth + 24;
    const maxScroll = carousel.scrollWidth - carousel.offsetWidth;
    currentScroll += cardWidth * 2;
    if (currentScroll > maxScroll) currentScroll = maxScroll;
    carousel.style.transform = `translateX(-${currentScroll}px)`;
  });
  
  prevBtn.addEventListener('click', () => {
    const cardWidth = carousel.querySelector('.music-card').offsetWidth + 24;
    currentScroll -= cardWidth * 2;
    if (currentScroll < 0) currentScroll = 0;
    carousel.style.transform = `translateX(-${currentScroll}px)`;
  });
}


// --- 15. INITIALIZATION SEQUENCES ---
function initNISHIECHO() {
  loadState();
  renderHomeGrids();
  buildGenreExploreGrid();
  
  document.getElementById('liked-count-badge').innerText = state.likedSongs.length;
  
  bindUIEventListeners();
  setupCarouselControls();
  
  // Fadeout intro splash screen
  setTimeout(() => {
    const splash = document.getElementById('splash-screen');
    const app = document.getElementById('app-container');
    
    splash.classList.add('fade-out');
    app.classList.remove('hidden');
    
    routePage(window.location.hash);
    
    // Auto-load track metadata
    playTrack(state.currentTrackIndex);
    setPlayState(false);
    
    // Pre-initialize synth engine
    initAudioEngine();
    
    setTimeout(() => {
      splash.style.display = 'none';
    }, 850);
  }, 2200);
}

window.addEventListener('DOMContentLoaded', initNISHIECHO);
window.addEventListener('click', () => {
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
});
