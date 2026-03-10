// Song Database
const songsDatabase = {
  happy_workout: [
    { title: "Walking on Sunshine", artist: "Katrina & The Waves", genre: "Pop", mood: ["Happy", "Energetic"] },
    { title: "Don't Stop Me Now", artist: "Queen", genre: "Rock", mood: ["Happy", "Energetic"] },
    { title: "Good as Hell", artist: "Lizzo", genre: "Pop", mood: ["Happy", "Confident"] },
    { title: "Happy", artist: "Pharrell Williams", genre: "Pop", mood: ["Happy", "Upbeat"] },
    { title: "Can't Stop the Feeling", artist: "Justin Timberlake", genre: "Pop", mood: ["Happy", "Energetic"] }
  ],
  sad_sleep: [
    { title: "Someone Like You", artist: "Adele", genre: "Ballad", mood: ["Sad", "Romantic"] },
    { title: "The Night We Met", artist: "Lord Huron", genre: "Indie", mood: ["Sad", "Melancholic"] },
    { title: "Skinny Love", artist: "Bon Iver", genre: "Indie Folk", mood: ["Sad", "Reflective"] },
    { title: "Let Her Go", artist: "Passenger", genre: "Folk", mood: ["Sad", "Emotional"] }
  ],
  energetic_party: [
    { title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", genre: "Funk", mood: ["Energetic", "Fun"] },
    { title: "Blinding Lights", artist: "The Weeknd", genre: "Synth-pop", mood: ["Energetic", "Upbeat"] },
    { title: "Levitating", artist: "Dua Lipa", genre: "Pop", mood: ["Happy", "Fun"] },
    { title: "Starships", artist: "Nicki Minaj", genre: "Hip-Hop", mood: ["Energetic", "Party"] },
    { title: "Dynamite", artist: "BTS", genre: "Pop", mood: ["Energetic", "Joyful"] }
  ],
  calm_study: [
    { title: "Clair de Lune", artist: "Claude Debussy", genre: "Classical", mood: ["Calm", "Focused"] },
    { title: "Moon River", artist: "Audrey Hepburn", genre: "Jazz", mood: ["Calm", "Peaceful"] },
    { title: "Nuvole Bianche", artist: "Ludovico Einaudi", genre: "Classical", mood: ["Calm", "Meditative"] },
    { title: "Weightless", artist: "Marconi Union", genre: "Ambient", mood: ["Calm", "Relaxing"] }
  ],
  romantic_relax: [
    { title: "Perfect", artist: "Ed Sheeran", genre: "Pop", mood: ["Romantic", "Calm"] },
    { title: "Make You Feel My Love", artist: "Adele", genre: "Ballad", mood: ["Romantic", "Warm"] },
    { title: "All of Me", artist: "John Legend", genre: "R&B", mood: ["Romantic", "Soulful"] },
    { title: "Thinking Out Loud", artist: "Ed Sheeran", genre: "Pop", mood: ["Romantic", "Sweet"] }
  ],
  focused_work: [
    { title: "Productivity Music", artist: "Tycho", genre: "Electronic", mood: ["Focused", "Calm"] },
    { title: "Runaway", artist: "AWOLNATION", genre: "Electronic", mood: ["Focused", "Energetic"] },
    { title: "Focus Flow", artist: "Jon Hopkins", genre: "Electronic", mood: ["Focused", "Meditative"] },
    { title: "Time", artist: "Hans Zimmer", genre: "Cinematic", mood: ["Focused", "Inspiring"] }
  ],
  happy_study: [
    { title: "Three Little Birds", artist: "Bob Marley", genre: "Reggae", mood: ["Happy", "Calm"] },
    { title: "Mr. Blue Sky", artist: "Electric Light Orchestra", genre: "Rock", mood: ["Happy", "Upbeat"] },
    { title: "Here Comes the Sun", artist: "The Beatles", genre: "Rock", mood: ["Happy", "Peaceful"] }
  ],
  sad_workout: [
    { title: "Hurt", artist: "Johnny Cash", genre: "Country", mood: ["Sad", "Powerful"] },
    { title: "Fix You", artist: "Coldplay", genre: "Alternative", mood: ["Sad", "Uplifting"] },
    { title: "The Sound of Silence", artist: "Disturbed", genre: "Rock", mood: ["Sad", "Intense"] }
  ],
  energetic_workout: [
    { title: "Eye of the Tiger", artist: "Survivor", genre: "Rock", mood: ["Energetic", "Motivating"] },
    { title: "Stronger", artist: "Kanye West", genre: "Hip-Hop", mood: ["Energetic", "Confident"] },
    { title: "Till I Collapse", artist: "Eminem", genre: "Hip-Hop", mood: ["Energetic", "Intense"] },
    { title: "Thunderstruck", artist: "AC/DC", genre: "Rock", mood: ["Energetic", "Powerful"] }
  ],
  calm_sleep: [
    { title: "River Flows in You", artist: "Yiruma", genre: "Classical", mood: ["Calm", "Peaceful"] },
    { title: "Gymnopédie No. 1", artist: "Erik Satie", genre: "Classical", mood: ["Calm", "Serene"] },
    { title: "Moonlight Sonata", artist: "Beethoven", genre: "Classical", mood: ["Calm", "Reflective"] }
  ],
  romantic_party: [
    { title: "Shallow", artist: "Lady Gaga & Bradley Cooper", genre: "Pop", mood: ["Romantic", "Powerful"] },
    { title: "Say You Won't Let Go", artist: "James Arthur", genre: "Pop", mood: ["Romantic", "Heartfelt"] },
    { title: "Love On Top", artist: "Beyoncé", genre: "R&B", mood: ["Romantic", "Joyful"] }
  ],
  focused_study: [
    { title: "Lo-Fi Hip Hop Beat", artist: "ChilledCow", genre: "Lo-Fi", mood: ["Focused", "Calm"] },
    { title: "Study Music Alpha Waves", artist: "Various", genre: "Ambient", mood: ["Focused", "Peaceful"] },
    { title: "Piano Concentration", artist: "Various Artists", genre: "Classical", mood: ["Focused", "Serene"] }
  ]
};

// In-memory playlist (not using localStorage due to sandbox restrictions)
let playlist = [];

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const moodSelect = document.getElementById('moodSelect');
const activitySelect = document.getElementById('activitySelect');
const getRecommendationsBtn = document.getElementById('getRecommendations');
const recommendationsResults = document.getElementById('recommendationsResults');
const songsGrid = document.getElementById('songsGrid');
const playlistCount = document.getElementById('playlistCount');
const navPlaylistCount = document.getElementById('navPlaylistCount');
const playlistEmpty = document.getElementById('playlistEmpty');
const playlistContent = document.getElementById('playlistContent');
const playlistSongs = document.getElementById('playlistSongs');
const clearPlaylistBtn = document.getElementById('clearPlaylist');
const playlistSearch = document.getElementById('playlistSearch');
const playlistSearchContainer = document.getElementById('playlistSearchContainer');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Navigation Toggle
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Smooth Scroll
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// Navigation Link Active State
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    if (navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
    }
  });
});

// Get Recommendations
getRecommendationsBtn.addEventListener('click', () => {
  const mood = moodSelect.value;
  const activity = activitySelect.value;

  if (!mood || !activity) {
    showToast('Please select both mood and activity');
    return;
  }

  // Show loading state
  const btnText = getRecommendationsBtn.querySelector('.btn-text');
  const btnLoader = getRecommendationsBtn.querySelector('.btn-loader');
  btnText.style.display = 'none';
  btnLoader.style.display = 'block';
  getRecommendationsBtn.disabled = true;

  // Simulate API call with timeout
  setTimeout(() => {
    const recommendations = getRecommendations(mood, activity);
    displayRecommendations(recommendations);
    
    // Reset button state
    btnText.style.display = 'block';
    btnLoader.style.display = 'none';
    getRecommendationsBtn.disabled = false;

    // Scroll to results
    recommendationsResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 1000);
});

// Get recommendations based on mood and activity
function getRecommendations(mood, activity) {
  const key = `${mood}_${activity}`;
  let songs = songsDatabase[key] || [];

  // If no exact match, try to find similar songs
  if (songs.length === 0) {
    // Try mood-based fallback
    for (let dbKey in songsDatabase) {
      if (dbKey.startsWith(mood)) {
        songs = songsDatabase[dbKey];
        break;
      }
    }
  }

  // Return up to 5 songs
  return songs.slice(0, 5);
}

// Display recommendations
function displayRecommendations(songs) {
  songsGrid.innerHTML = '';

  if (songs.length === 0) {
    songsGrid.innerHTML = '<p style="text-align: center; grid-column: 1 / -1; color: var(--color-text-secondary);">No recommendations found for this combination. Try a different mood or activity!</p>';
    recommendationsResults.style.display = 'block';
    return;
  }

  songs.forEach((song, index) => {
    const songCard = createSongCard(song, index);
    songsGrid.appendChild(songCard);
  });

  recommendationsResults.style.display = 'block';
}

// Create song card element
function createSongCard(song, index) {
  const card = document.createElement('div');
  card.className = 'song-card';
  card.style.animationDelay = `${index * 0.1}s`;

  const isInPlaylist = playlist.some(s => s.title === song.title && s.artist === song.artist);

  card.innerHTML = `
    <h3 class="song-title">${song.title}</h3>
    <p class="song-artist">by ${song.artist}</p>
    <div class="song-details">
      <div class="song-detail">
        <span class="detail-label">Genre:</span>
        <span>${song.genre}</span>
      </div>
    </div>
    <div class="mood-tags">
      ${song.mood.map(m => `<span class="mood-tag">${m}</span>`).join('')}
    </div>
    <button class="btn-add-playlist" onclick="addToPlaylist(${JSON.stringify(song).replace(/"/g, '&quot;')})" ${isInPlaylist ? 'disabled' : ''}>
      ${isInPlaylist ? '✓ In Playlist' : '+ Add to Playlist'}
    </button>
  `;

  return card;
}

// Add to playlist
function addToPlaylist(song) {
  // Check if song already exists
  const exists = playlist.some(s => s.title === song.title && s.artist === song.artist);
  if (exists) {
    showToast('Song already in playlist!');
    return;
  }

  playlist.push(song);
  updatePlaylistUI();
  showToast(`"${song.title}" added to playlist!`);

  // Refresh recommendations to update button states
  const mood = moodSelect.value;
  const activity = activitySelect.value;
  if (mood && activity) {
    const recommendations = getRecommendations(mood, activity);
    displayRecommendations(recommendations);
  }
}

// Remove from playlist
function removeFromPlaylist(index) {
  const song = playlist[index];
  playlist.splice(index, 1);
  updatePlaylistUI();
  showToast(`"${song.title}" removed from playlist`);
}

// Clear playlist
clearPlaylistBtn.addEventListener('click', () => {
  if (confirm('Are you sure you want to clear your entire playlist?')) {
    playlist = [];
    updatePlaylistUI();
    showToast('Playlist cleared');
  }
});

// Update playlist UI
function updatePlaylistUI() {
  const count = playlist.length;
  playlistCount.textContent = count;
  navPlaylistCount.textContent = count;

  if (count === 0) {
    playlistEmpty.style.display = 'block';
    playlistContent.style.display = 'none';
    clearPlaylistBtn.style.display = 'none';
    playlistSearchContainer.style.display = 'none';
  } else {
    playlistEmpty.style.display = 'none';
    playlistContent.style.display = 'block';
    clearPlaylistBtn.style.display = 'inline-flex';
    playlistSearchContainer.style.display = 'block';
    displayPlaylist(playlist);
  }
}

// Display playlist
function displayPlaylist(songs) {
  playlistSongs.innerHTML = '';

  songs.forEach((song, index) => {
    const item = document.createElement('div');
    item.className = 'playlist-item';
    item.innerHTML = `
      <div class="playlist-item-info">
        <div class="playlist-item-title">${song.title}</div>
        <div class="playlist-item-artist">${song.artist}</div>
        <div class="playlist-item-meta">
          <span>🎸 ${song.genre}</span>
          <span>😊 ${song.mood.join(', ')}</span>
        </div>
      </div>
      <button class="btn-remove" onclick="removeFromPlaylist(${index})">Remove</button>
    `;
    playlistSongs.appendChild(item);
  });
}

// Search playlist
playlistSearch.addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filteredSongs = playlist.filter(song => 
    song.title.toLowerCase().includes(searchTerm) ||
    song.artist.toLowerCase().includes(searchTerm) ||
    song.genre.toLowerCase().includes(searchTerm)
  );
  displayPlaylist(filteredSongs);
});

// Show toast notification
function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + K to focus search
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    if (playlistSearch.style.display !== 'none') {
      playlistSearch.focus();
    }
  }
});

// Initialize
updatePlaylistUI();