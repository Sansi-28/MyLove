/* ═══════════════════════════════════════════════════════════
   💕 My Love - Kaju & Santosh | App Logic
   ═══════════════════════════════════════════════════════════ */

// ─── CONFIG ───
const CONFIG = {
  herName: 'Kaju',
  hisName: 'Santosh',
  // Set your relationship start date here (YYYY, Month-1, Day)
  relationshipStart: new Date(2024, 0, 1), // Change to your actual date!
  birthday: { month: 7, day: 29 }, // August 29 (month is 0-indexed)
  notificationIntervalMs: 45 * 60 * 1000, // Random popup every 45 mins
  inAppPopupIntervalMs: 3 * 60 * 1000,    // In-app popup every 3 mins
};

// ─── LOVE NOTES DATABASE ───
const LOVE_NOTES = [
  "Every moment I spend thinking about you is a moment well spent. 💕",
  "You're my favorite notification, Kaju. 🔔💗",
  "Even the stars are jealous of how bright you make my world. ✨",
  "I don't need the whole world — I just need you, Kaju. 🌍💕",
  "If I had a flower for every time I thought of you, I'd walk in a garden forever. 🌸",
  "Kaju, you are my today and all of my tomorrows. 💗",
  "My heart beats your name: Ka-ju, Ka-ju, Ka-ju... 💓",
  "No amount of distance can reduce my love for you. You're always close in my heart. 🤗",
  "I miss your smile, your laugh, everything about you, Kaju. 🥺💕",
  "You make me want to be a better person every day. Thank you for loving me. 🌟",
  "Being in love with you makes every morning worth getting up for. ☀️",
  "I'll cross every ocean and climb every mountain if it means being with you. 🏔️💕",
  "Kaju, you're not just my love — you're my best friend and my soulmate. 💖",
  "Somewhere between hello and goodbye, I fell in love with you. 💘",
  "You are the poem I never knew how to write, and the song I never knew how to sing. 🎵",
  "I carry your heart with me — I carry it in my heart. 💗",
  "Kaju, you turn ordinary moments into extraordinary memories. ✨",
  "Every love story is beautiful, but ours is my favorite. 📖💕",
  "I love you not just for who you are, but for who I am when I'm with you. 🥰",
  "Kaju, my love for you is like the universe — infinite and ever-expanding. 🌌💕",
  "If my love were drops of rain, the world would be flooded. 🌧️💗",
  "You are my sun, my moon, and all my stars. 🌙⭐",
  "The best thing to hold onto in life is each other, Kaju. 🤝💕",
  "You had me at your first smile. 😊💖",
  "In a sea of people, my eyes will always search for you, Kaju. 👀💕",
  "I wish I could hold you right now. Sending the tightest virtual hug. 🤗",
  "You're the reason I believe in magic, Kaju. ✨🪄",
  "I fall in love with you a little more every single day. 📈💕",
  "Kaju, wherever you are is where I call home. 🏠💗",
  "The distance is temporary, but our love is permanent. 💕♾️",
  "I can't wait to close this distance and never let you go. 🏃‍♂️💕",
  "Kaju, you're my forever and always. No questions asked. 💍💕",
  "Good things come to those who love — and we love deeply. 💝",
  "You're the missing piece of my puzzle, Kaju. 🧩💕",
  "I love you to the moon and back... and then some more. 🌙💕",
  "Kaju, just knowing you exist makes every day better. 🌈",
  "You make distance feel like inches, not miles. 💕📏",
  "Counting the days until I can hold your hand again. ✋💗",
  "Kaju, you're my reason to smile. Every. Single. Day. 😊💕",
  "I'm so lucky to call you mine, even from far away. 🍀💕"
];

// ─── DAILY QUOTES ───
const DAILY_QUOTES = [
  "Distance is just a test to see how far love can travel. 🌏💕",
  "True love doesn't mean being inseparable; it means being separated and nothing changes. 💗",
  "Love knows no distance; it hath no continent; its eyes are for the stars. ⭐",
  "Absence sharpens love, presence strengthens it. 💪💕",
  "I exist in two places: here, and where you are. 📍💗",
  "The pain of parting is nothing to the joy of meeting again. 🤗",
  "Ocean separates lands, not souls. 🌊💕",
  "Close together or far apart, you're forever in my heart. ❤️",
  "Love bridges any distance and light can cross any darkness. 🌉✨",
  "Waiting is a sign of true love and patience. 🕰️💕",
  "If love cannot stand the test of time, then it has failed the test of love. 💗",
  "The few hours I spend with you are worth the thousand hours I spend without you. ⏳💕",
  "Love is not about how much you see each other, it's about how much you feel each other. 💓",
  "Every moment we're apart, my love for you grows stronger. 💪💕",
  "Missing someone is your heart's way of reminding you that you love them. 💗",
  "Our love story has no distance, only pages yet to be written. 📝💕",
  "No matter where I am, my heart always leads me to you. 🧭💗",
  "Love stretches your heart and makes you big inside. 💖",
  "I think about you constantly — is that a superpower? 🦸‍♂️💕",
  "The best and most beautiful things cannot be seen — they are felt with the heart. 💗"
];

// ─── GOOD MORNING MESSAGES ───
const MORNING_MESSAGES = [
  "Good morning, my sunshine! ☀️ I hope your day is as beautiful as your smile.",
  "Rise and shine, Kaju! 🌅 The world is brighter because you're in it.",
  "Wake up, sleepyhead! 😴💕 A new day of loving you begins!",
  "Good morning, my love! 🌸 Sending you the warmest hug to start your day.",
  "The sun is up, but you're my real sunshine, Kaju! ☀️💗",
  "Every morning I wake up happy because I know I get to love you one more day. 🌅💕",
  "Good morning, beautiful! 🌷 I'm already missing you today.",
  "Rise and sparkle, Kaju! ✨ Today is going to be amazing!",
  "Morning, my love! 🌻 I hope you dreamed of us being together.",
  "Good morning, gorgeous! 💐 Can't wait for the day I wake up next to you."
];

// ─── GOOD NIGHT MESSAGES ───
const NIGHT_MESSAGES = [
  "Good night, my love! 🌙 Sweet dreams about us. I love you.",
  "Sleep tight, Kaju! 🌟 I'll be here when you wake up.",
  "Good night, my world! 🌙💕 See you in my dreams.",
  "The moon and stars are watching over you tonight, Kaju. 🌙⭐ Sleep well.",
  "Sending you the coziest virtual cuddle for tonight. 🤗🌙 Good night, love.",
  "Close your eyes, Kaju. 😴 Imagine I'm right there beside you. Good night. 💕",
  "Nighty night, my sweetheart! 🌙 Tomorrow is one day closer to being together.",
  "Good night, Kaju! 🌸 You're the last beautiful thought on my mind tonight.",
  "Dream of love, dream of us, dream of forever. Good night, my darling. 🌙💗",
  "Another day of loving you is done, but forever is just beginning. Good night! 🌙💕"
];

// ─── THINKING OF YOU MESSAGES ───
const THINKING_MESSAGES = [
  "Hey Kaju! 💭 Just wanted you to know — you're on my mind right now.",
  "Random thought: I love you, Kaju. That's it. That's the message. 💕",
  "Thinking of your beautiful smile right now, Kaju. 😊💗",
  "I wonder what you're doing right now... whatever it is, I hope you're happy. 💕",
  "Just a reminder: you're the most amazing person I know, Kaju! 🌟",
  "I was looking at the sky and thinking of you. You're more beautiful. 🌸💕",
  "Random love attack! 💗💗💗 Miss you so much right now.",
  "If thoughts were flowers, you'd have a garden from me, Kaju. 🌷💕",
  "Can't stop thinking about you. It's becoming my favorite hobby. 🥰",
  "Sending you a pocket full of love right now, Kaju. 💌💕"
];

// ─── MOOD RESPONSES ───
const MOOD_RESPONSES = {
  love: [
    "Awww Kaju! 🥰 My heart just did a backflip knowing you're feeling love!",
    "I'm blushing! 😊 Knowing you feel love makes my whole day perfect. 💕",
    "Being in love with you is the greatest adventure, Kaju! 💗🌈"
  ],
  happy: [
    "Yay! 🎉 Your happiness is my happiness, Kaju! Keep smiling! 😊",
    "A happy Kaju = a happy Santosh! 💕 What's making you so happy?",
    "Your smile could light up the whole universe! Keep being happy, my love! ✨"
  ],
  cozy: [
    "I wish I could be there to be cozy with you, Kaju! 🤗 Sending virtual warmth!",
    "Cozy mode ON! 🧣 I hope you're wrapped in your favorite blanket! 💕",
    "Being cozy while thinking of you — that's the dream! 🛋️💗"
  ],
  sleepy: [
    "Aww, sleepy Kaju! 😴 Take a nap, I'll be here when you wake up! 💕",
    "Close those beautiful eyes and rest, my love. 🌙 Sweet dreams! 💗",
    "Sleepy head! 😴 Dream of me, okay? I'm dreaming of you! 💕"
  ],
  missing: [
    "I miss you too, Kaju! 🥺💕 So much it hurts. But we'll be together soon!",
    "Every mile between us is a mile I'll happily cross for you, Kaju. 💗🏃‍♂️",
    "Missing you is hard, but knowing you miss me too makes it bearable. 🥺💕"
  ],
  sad: [
    "Oh no, Kaju! 😢 Whatever's wrong, I'm here for you. Sending the biggest hug! 🤗💕",
    "Don't be sad, my love. 💗 Remember — you're the strongest, most beautiful person I know!",
    "I wish I could wipe your tears away right now. You'll get through this, I promise! 💕🌈"
  ],
  angry: [
    "Grumpy Kaju! 😤 Take a deep breath. I love you no matter what! 💕",
    "Even when you're angry, you're adorable, Kaju! 😤💗 Let it out, I'm listening!",
    "Whatever made you angry doesn't deserve your energy. You're too precious! 💕✨"
  ],
  sick: [
    "Oh no, take care of yourself, Kaju! 🤒💕 Rest, drink water, and feel better soon!",
    "I wish I could bring you soup and tuck you in. 🍲 Get well soon, my love! 💗",
    "Being sick is no fun. 🤒 But just know — I'm sending healing vibes your way! 💕✨"
  ],
  excited: [
    "YESSS! 🎉 I love excited Kaju! What's the exciting news?! Tell me everything! 💕",
    "Your excitement is contagious! 🎊 Let's celebrate together! 💗🎉",
    "Excited Kaju is the best Kaju! 🎉💕 I love your energy so much!"
  ]
};

// ─── STATE ───
let currentMood = null;
let deferredPrompt = null;
let notifPopupInterval = null;
let loveCounters = { hug: 0, kiss: 0, thinking: 0 };

// ─── INITIALIZATION ───
document.addEventListener('DOMContentLoaded', () => {
  // Splash screen
  setTimeout(() => {
    document.getElementById('splashScreen').classList.add('hidden');
  }, 2500);

  // Initialize everything
  updateGreeting();
  updateLoveCounter();
  updateBirthdayCountdown();
  loadDailyQuote();
  loadRandomNote();
  loadGallery();
  loadSettings();
  loadMoodHistory();
  loadLoveCounters();
  startInAppNotifications();
  registerServiceWorker();

  // Update love counter every second
  setInterval(updateLoveCounter, 1000);

  // Update greeting every minute
  setInterval(updateGreeting, 60000);

  // PWA install prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('installBtn').style.display = 'flex';
  });
});

// ─── SERVICE WORKER REGISTRATION ───
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(reg => {
        console.log('💕 Service Worker registered!', reg);
        // Request notification permission on load
        if (Notification.permission === 'default') {
          setTimeout(() => {
            requestNotificationPermission();
          }, 5000);
        }
      })
      .catch(err => console.log('SW registration failed:', err));
  }
}

// ─── NOTIFICATION PERMISSION ───
function requestNotificationPermission() {
  if (!('Notification' in window)) {
    showToast('Notifications not supported on this browser 😢');
    return;
  }
  Notification.requestPermission().then(permission => {
    if (permission === 'granted') {
      showToast('Notifications enabled! 💕🔔');
      scheduleNotifications();
    } else {
      showToast('Please enable notifications for love messages! 💌');
    }
  });
}

// ─── SCHEDULE BROWSER NOTIFICATIONS ───
function scheduleNotifications() {
  // Schedule periodic checks using setInterval
  // Good Morning check
  setInterval(() => {
    const now = new Date();
    const settings = getSettings();
    if (settings.morning && now.getHours() === 7 && now.getMinutes() === 0) {
      sendBrowserNotification('Good Morning, Kaju! ☀️', randomFrom(MORNING_MESSAGES), 'images/good_morning.jpg');
    }
    // Good Night check
    if (settings.night && now.getHours() === 22 && now.getMinutes() === 0) {
      sendBrowserNotification('Good Night, Kaju! 🌙', randomFrom(NIGHT_MESSAGES), 'images/good_night.jpg');
    }
    // Random love note (every hour between 9 AM and 9 PM)
    if (settings.random && now.getMinutes() === 30 && now.getHours() >= 9 && now.getHours() <= 21) {
      sendBrowserNotification('💌 Love Note', randomFrom(LOVE_NOTES), 'images/couple_hero.jpg');
    }
    // Thinking of you (twice a day, around 11 AM and 4 PM)
    if (settings.thinking && now.getMinutes() === 0 && (now.getHours() === 11 || now.getHours() === 16)) {
      sendBrowserNotification('💭 Thinking of You', randomFrom(THINKING_MESSAGES), 'images/thinking_of_you.jpg');
    }
    // Daily quote at 2 PM
    if (settings.quote && now.getHours() === 14 && now.getMinutes() === 0) {
      sendBrowserNotification('💝 Daily Love Quote', randomFrom(DAILY_QUOTES), 'images/virtual_kiss.jpg');
    }
    // Birthday special!
    if (now.getMonth() === CONFIG.birthday.month && now.getDate() === CONFIG.birthday.day && now.getHours() === 0 && now.getMinutes() === 0) {
      sendBrowserNotification('🎂 HAPPY BIRTHDAY KAJU! 🎂', 'Today is the most special day because you were born! Happy Birthday, my love! 🎉💕🎀', 'images/couple_hero.jpg');
    }
  }, 60000); // Check every minute
}

// ─── SEND BROWSER NOTIFICATION ───
function sendBrowserNotification(title, body, icon) {
  if (Notification.permission === 'granted') {
    const options = {
      body: body,
      icon: icon || 'images/couple_hero.jpg',
      badge: 'images/couple_hero.jpg',
      vibrate: [200, 100, 200],
      tag: 'love-notification-' + Date.now(),
      requireInteraction: true,
      actions: [
        { action: 'open', title: '💕 Open App' },
        { action: 'love', title: '❤️ Love' }
      ]
    };
    
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.ready.then(reg => {
        reg.showNotification(title, options);
      });
    } else {
      new Notification(title, options);
    }
  }
}

// ─── IN-APP POPUP NOTIFICATIONS ───
function startInAppNotifications() {
  // First popup after 30 seconds
  setTimeout(() => {
    showRandomPopup();
  }, 30000);

  // Then every 3 minutes
  notifPopupInterval = setInterval(() => {
    showRandomPopup();
  }, CONFIG.inAppPopupIntervalMs);
}

function showRandomPopup() {
  const types = [
    { title: '💌 Love Note', texts: LOVE_NOTES, image: 'images/couple_hero.jpg' },
    { title: '💭 Thinking of You', texts: THINKING_MESSAGES, image: 'images/thinking_of_you.jpg' },
    { title: '🤗 Virtual Hug!', texts: ['Santosh just sent you the warmest hug! 🤗💕 Feel it? He misses you so much!', 'A big bear hug coming your way from Santosh! 🐻💕', 'Wrapping you in love from afar! 🤗💗 You mean the world to me, Kaju!'], image: 'images/virtual_hug.jpg' },
    { title: '😘 Flying Kiss!', texts: ['Santosh just blew you a kiss! 😘💕 Catch it!', 'A kiss flew across the miles just for you, Kaju! 💋💕', 'Sending you 1000 kisses right now! 😘💗💗💗'], image: 'images/virtual_kiss.jpg' },
    { title: '☀️ Sunshine Check', texts: ['Hey Kaju! Just checking if you smiled today. If not, here: 😊💕', 'Reminder: You are absolutely amazing, Kaju! 🌟💕', 'Quick update from Santosh: I love you. That is all. 💕'], image: 'images/good_morning.jpg' },
  ];

  const type = randomFrom(types);
  showNotifPopup(type.title, randomFrom(type.texts), type.image);
}

function showNotifPopup(title, text, image) {
  const popup = document.getElementById('notificationPopup');
  document.getElementById('notifTitle').textContent = title;
  document.getElementById('notifText').textContent = text;
  
  if (image) {
    document.getElementById('notifImage').src = image;
    document.getElementById('notifImage').style.display = 'block';
  } else {
    document.getElementById('notifImage').style.display = 'none';
  }

  popup.classList.add('show');

  // Also send browser notification
  sendBrowserNotification(title, text, image);

  // Auto-close after 15 seconds
  setTimeout(() => {
    closeNotifPopup();
  }, 15000);
}

function closeNotifPopup() {
  document.getElementById('notificationPopup').classList.remove('show');
}

// ─── GREETING LOGIC ───
function updateGreeting() {
  const hour = new Date().getHours();
  const el = document.getElementById('heroGreeting');
  const heroCard = document.querySelector('.hero-card');
  let greeting, timeClass;

  if (hour >= 5 && hour < 12) {
    greeting = `Good Morning, ${CONFIG.herName}! ☀️`;
    timeClass = 'greeting-morning';
  } else if (hour >= 12 && hour < 17) {
    greeting = `Good Afternoon, ${CONFIG.herName}! 🌤️`;
    timeClass = 'greeting-afternoon';
  } else if (hour >= 17 && hour < 21) {
    greeting = `Good Evening, ${CONFIG.herName}! 🌅`;
    timeClass = 'greeting-evening';
  } else {
    greeting = `Good Night, ${CONFIG.herName}! 🌙`;
    timeClass = 'greeting-night';
  }

  el.textContent = greeting;
  
  // Update header badge based on time
  const badge = document.getElementById('headerBadge');
  const hour12 = hour % 12 || 12;
  const ampm = hour >= 12 ? 'PM' : 'AM';
  badge.textContent = `${hour12}:${String(new Date().getMinutes()).padStart(2, '0')} ${ampm} 💗`;
}

// ─── LOVE COUNTER (Days together) ───
function updateLoveCounter() {
  const now = new Date();
  const diff = now - CONFIG.relationshipStart;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('counterDays').textContent = days;
  document.getElementById('counterHours').textContent = hours;
  document.getElementById('counterMins').textContent = mins;
  document.getElementById('counterSecs').textContent = secs;
}

// ─── BIRTHDAY COUNTDOWN ───
function updateBirthdayCountdown() {
  const now = new Date();
  let birthday = new Date(now.getFullYear(), CONFIG.birthday.month, CONFIG.birthday.day);
  
  if (now > birthday) {
    birthday = new Date(now.getFullYear() + 1, CONFIG.birthday.month, CONFIG.birthday.day);
  }

  const diff = birthday - now;
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  const el = document.getElementById('birthdayDays');
  el.textContent = days;

  // If today is the birthday!
  if (now.getMonth() === CONFIG.birthday.month && now.getDate() === CONFIG.birthday.day) {
    el.textContent = '🎉';
    document.querySelector('#birthdaySection .birthday-label').textContent = "HAPPY BIRTHDAY, KAJU! 🎂🎀💕";
    document.getElementById('birthdaySection').style.background = 'linear-gradient(135deg, #ff69b4, #ff9a9e, #fecfef)';
  }
}

// ─── DAILY QUOTE ───
function loadDailyQuote() {
  const dayOfYear = getDayOfYear();
  const quote = DAILY_QUOTES[dayOfYear % DAILY_QUOTES.length];
  document.getElementById('dailyQuote').textContent = `"${quote}"`;
}

function getDayOfYear() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now - start;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

// ─── LOVE NOTES ───
function loadRandomNote() {
  const note = randomFrom(LOVE_NOTES);
  document.getElementById('noteText').textContent = `"${note}"`;
}

function getNewNote() {
  const noteCard = document.getElementById('currentNote');
  noteCard.style.opacity = '0';
  noteCard.style.transform = 'translateY(10px)';
  
  setTimeout(() => {
    loadRandomNote();
    noteCard.style.opacity = '1';
    noteCard.style.transform = 'translateY(0)';
  }, 300);
}

function saveNote() {
  const noteText = document.getElementById('noteText').textContent;
  let saved = JSON.parse(localStorage.getItem('savedNotes') || '[]');
  
  if (!saved.includes(noteText)) {
    saved.unshift(noteText);
    if (saved.length > 20) saved = saved.slice(0, 20);
    localStorage.setItem('savedNotes', JSON.stringify(saved));
    showToast('Love note saved! ❤️');
    renderSavedNotes();
  } else {
    showToast('Already saved this one! 💕');
  }
}

function renderSavedNotes() {
  const saved = JSON.parse(localStorage.getItem('savedNotes') || '[]');
  const container = document.getElementById('savedNotesContainer');
  
  if (saved.length === 0) {
    container.innerHTML = '';
    return;
  }

  let html = `<div style="font-family: 'Dancing Script', cursive; font-size: 1.2rem; color: var(--pink-600); margin-bottom: 12px; text-align: center;">❤️ Saved Notes</div>`;
  
  saved.forEach((note, i) => {
    html += `
      <div class="love-note-card" style="padding: 16px 20px; margin-bottom: 10px; font-size: 0.9rem;">
        <div style="font-family: 'Dancing Script', cursive; color: var(--text-primary); line-height: 1.4;">${note}</div>
        <button onclick="deleteSavedNote(${i})" style="background: none; border: none; color: var(--text-light); font-size: 0.75rem; margin-top: 8px; cursor: pointer;">🗑️ Remove</button>
      </div>`;
  });

  container.innerHTML = html;
}

function deleteSavedNote(index) {
  let saved = JSON.parse(localStorage.getItem('savedNotes') || '[]');
  saved.splice(index, 1);
  localStorage.setItem('savedNotes', JSON.stringify(saved));
  renderSavedNotes();
  showToast('Note removed 💔');
}

function shareNote() {
  const noteText = document.getElementById('noteText').textContent;
  if (navigator.share) {
    navigator.share({
      title: '💕 Love Note from Santosh',
      text: noteText,
    }).catch(() => {});
  } else {
    navigator.clipboard.writeText(noteText).then(() => {
      showToast('Copied to clipboard! 📋💕');
    });
  }
}

function addCustomNote() {
  const input = document.getElementById('customNoteInput');
  const text = input.value.trim();
  
  if (!text) {
    showToast('Write something sweet first! 💕');
    return;
  }

  let custom = JSON.parse(localStorage.getItem('customNotes') || '[]');
  custom.unshift({
    text: text,
    date: new Date().toISOString(),
    from: CONFIG.hisName
  });
  localStorage.setItem('customNotes', JSON.stringify(custom));
  
  input.value = '';
  showToast('Love note sent! 💌💕');
  
  // Add to love notes pool for popups
  LOVE_NOTES.push(text);
  
  // Show it immediately
  document.getElementById('noteText').textContent = `"${text}"`;
}

// ─── GALLERY ───
function loadGallery() {
  const defaultImages = [
    { src: 'images/couple_hero.jpg', caption: 'Us 💕', category: 'cute' },
    { src: 'images/virtual_hug.jpg', caption: 'Virtual Hug 🤗', category: 'cute' },
    { src: 'images/virtual_kiss.jpg', caption: 'Flying Kisses 😘', category: 'cute' },
    { src: 'images/good_morning.jpg', caption: 'Good Morning ☀️', category: 'cute' },
    { src: 'images/thinking_of_you.jpg', caption: 'Thinking of You 💭', category: 'cute' },
    { src: 'images/good_night.jpg', caption: 'Good Night 🌙', category: 'cute' },
  ];

  // Get uploaded photos
  const uploaded = JSON.parse(localStorage.getItem('galleryPhotos') || '[]');
  const allImages = [...defaultImages, ...uploaded];

  renderGallery(allImages);
}

function renderGallery(images, filter = 'all') {
  const grid = document.getElementById('galleryGrid');
  const filtered = filter === 'all' ? images : images.filter(img => img.category === filter);

  grid.innerHTML = filtered.map((img, i) => `
    <div class="gallery-item" onclick="openImageViewer('${img.src}')">
      <img src="${img.src}" alt="${img.caption}" loading="lazy">
      <div class="gallery-item-overlay">${img.caption}</div>
    </div>
  `).join('');

  // Store for filtering
  window._galleryImages = images;
}

function filterGallery(category, btn) {
  document.querySelectorAll('.gallery-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderGallery(window._galleryImages || [], category);
}

function handlePhotoUpload(event) {
  const files = event.target.files;
  if (!files.length) return;

  const uploaded = JSON.parse(localStorage.getItem('galleryPhotos') || '[]');

  Array.from(files).forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const photo = {
        src: e.target.result,
        caption: '📷 ' + file.name.replace(/\.[^/.]+$/, ''),
        category: 'us',
        date: new Date().toISOString()
      };
      uploaded.push(photo);
      localStorage.setItem('galleryPhotos', JSON.stringify(uploaded));
      loadGallery();
      showToast('Photo added to gallery! 📸💕');
    };
    reader.readAsDataURL(file);
  });
}

function openImageViewer(src) {
  const viewer = document.getElementById('imageViewer');
  document.getElementById('viewerImage').src = src;
  viewer.classList.add('active');
}

function closeImageViewer() {
  document.getElementById('imageViewer').classList.remove('active');
}

// ─── VIRTUAL LOVE (Hug/Kiss/Thinking) ───
function sendVirtualLove(type) {
  const messages = {
    hug: {
      title: '🤗 Virtual Hug Sent!',
      texts: [
        'The warmest hug just flew across the distance to Kaju! 🤗💕',
        'A big, tight, never-letting-go hug from Santosh! 🤗💗',
        'Feel that warmth? That\'s Santosh hugging you right now! 🤗💕'
      ],
      emoji: '🤗'
    },
    kiss: {
      title: '😘 Virtual Kiss Sent!',
      texts: [
        'A sweet kiss just landed on Kaju\'s cheek! 😘💕',
        'Mwah! 💋 A flying kiss from Santosh has arrived!',
        '1000 kisses sent! 😘💗 Hope you caught them all!'
      ],
      emoji: '😘'
    },
    thinking: {
      title: '💭 You\'re On My Mind!',
      texts: [
        'Santosh can\'t stop thinking about you, Kaju! 💭💕',
        'Right this moment, you\'re all that\'s on his mind! 💭💗',
        'Some thoughts of you just escaped... they\'re flying to you now! 💭✨'
      ],
      emoji: '💭'
    }
  };

  const data = messages[type];
  
  // Update counter
  loveCounters[type]++;
  saveLoveCounters();
  updateLoveCounterDisplay();

  // Trigger heart animation
  triggerLoveAnimation(data.emoji);

  // Show notification
  const image = type === 'hug' ? 'images/virtual_hug.jpg' : 
                type === 'kiss' ? 'images/virtual_kiss.jpg' : 
                'images/thinking_of_you.jpg';
  showNotifPopup(data.title, randomFrom(data.texts), image);

  // Send browser notification too
  sendBrowserNotification(data.title, randomFrom(data.texts), image);

  showToast(`${data.emoji} Sent to Kaju! 💕`);
}

function triggerLoveAnimation(emoji) {
  const container = document.getElementById('loveAnimContainer');
  const count = 30;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = emoji;
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = 80 + Math.random() * 20 + '%';
    heart.style.fontSize = (1 + Math.random() * 2) + 'rem';
    heart.style.animationDuration = (2 + Math.random() * 3) + 's';
    heart.style.animationDelay = Math.random() * 1 + 's';
    container.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }
}

function saveLoveCounters() {
  const today = new Date().toDateString();
  const data = { date: today, counters: loveCounters };
  localStorage.setItem('loveCounters', JSON.stringify(data));
}

function loadLoveCounters() {
  const data = JSON.parse(localStorage.getItem('loveCounters') || '{}');
  const today = new Date().toDateString();
  
  if (data.date === today) {
    loveCounters = data.counters || { hug: 0, kiss: 0, thinking: 0 };
  } else {
    loveCounters = { hug: 0, kiss: 0, thinking: 0 };
  }
  updateLoveCounterDisplay();
}

function updateLoveCounterDisplay() {
  document.getElementById('hugCount').textContent = loveCounters.hug;
  document.getElementById('kissCount').textContent = loveCounters.kiss;
  document.getElementById('thinkCount').textContent = loveCounters.thinking;
}

// ─── MOOD SHARING ───
function selectMood(el, emoji, label) {
  // Remove previous selection
  document.querySelectorAll('.mood-item').forEach(item => item.classList.remove('selected'));
  el.classList.add('selected');
  currentMood = { emoji, label, key: el.dataset.mood };
  
  // Show message box
  document.getElementById('moodMessageBox').style.display = 'block';
  document.getElementById('moodMessageBox').scrollIntoView({ behavior: 'smooth' });
}

function saveMood() {
  if (!currentMood) {
    showToast('Pick a mood first! 😊');
    return;
  }

  const message = document.getElementById('moodMessage').value.trim();
  const mood = {
    emoji: currentMood.emoji,
    label: currentMood.label,
    key: currentMood.key,
    message: message,
    date: new Date().toISOString()
  };

  // Save to history
  let history = JSON.parse(localStorage.getItem('moodHistory') || '[]');
  history.unshift(mood);
  if (history.length > 30) history = history.slice(0, 30);
  localStorage.setItem('moodHistory', JSON.stringify(history));

  // Show response
  const responses = MOOD_RESPONSES[currentMood.key] || MOOD_RESPONSES.happy;
  const response = randomFrom(responses);

  const responseEl = document.getElementById('moodResponse');
  responseEl.innerHTML = `
    <div class="love-note-card" style="margin-top: 16px; text-align: center;">
      <div style="font-size: 3rem; margin-bottom: 10px;">${currentMood.emoji}</div>
      <div class="love-note-text" style="font-size: 1.1rem;">${response}</div>
      <div class="love-note-author">— ${CONFIG.hisName} 💕</div>
    </div>
  `;
  responseEl.style.display = 'block';

  // Send notification about mood
  sendBrowserNotification(`${currentMood.emoji} Kaju is feeling ${currentMood.label}`, message || response, 'images/couple_hero.jpg');

  // Reset
  document.getElementById('moodMessage').value = '';
  document.getElementById('moodMessageBox').style.display = 'none';
  currentMood = null;
  document.querySelectorAll('.mood-item').forEach(item => item.classList.remove('selected'));

  showToast('Mood shared! 💕');
  loadMoodHistory();
}

function loadMoodHistory() {
  const history = JSON.parse(localStorage.getItem('moodHistory') || '[]');
  const container = document.getElementById('moodHistoryList');

  if (history.length === 0) {
    container.innerHTML = '<div style="text-align: center; color: var(--text-light); padding: 20px;">No moods shared yet 🌸</div>';
    return;
  }

  container.innerHTML = history.slice(0, 10).map(mood => {
    const date = new Date(mood.date);
    const timeStr = formatRelativeTime(date);
    return `
      <div class="mood-history-item">
        <span class="mood-history-emoji">${mood.emoji}</span>
        <div class="mood-history-details">
          <div class="mood-history-text">${mood.label}${mood.message ? ' — "' + mood.message + '"' : ''}</div>
          <div class="mood-history-time">${timeStr}</div>
        </div>
      </div>
    `;
  }).join('');
}

function formatRelativeTime(date) {
  const now = new Date();
  const diff = now - date;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

// ─── SETTINGS ───
function getSettings() {
  return JSON.parse(localStorage.getItem('notifSettings') || JSON.stringify({
    morning: true, night: true, random: true, thinking: true, quote: true
  }));
}

function loadSettings() {
  const settings = getSettings();
  document.getElementById('notifMorning').checked = settings.morning;
  document.getElementById('notifNight').checked = settings.night;
  document.getElementById('notifRandom').checked = settings.random;
  document.getElementById('notifThinking').checked = settings.thinking;
  document.getElementById('notifQuote').checked = settings.quote;

  // Load saved notes
  renderSavedNotes();
}

function saveSettings() {
  const settings = {
    morning: document.getElementById('notifMorning').checked,
    night: document.getElementById('notifNight').checked,
    random: document.getElementById('notifRandom').checked,
    thinking: document.getElementById('notifThinking').checked,
    quote: document.getElementById('notifQuote').checked,
  };
  localStorage.setItem('notifSettings', JSON.stringify(settings));
  showToast('Settings saved! ⚙️💕');
}

// ─── INSTALL APP ───
function installApp() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(choice => {
      if (choice.outcome === 'accepted') {
        showToast('App installed! 📱💕');
      }
      deferredPrompt = null;
      document.getElementById('installBtn').style.display = 'none';
    });
  } else {
    showToast('Open in Chrome on Android and tap "Add to Home Screen" 📱');
  }
}

// ─── NAVIGATION ───
function switchTab(tab) {
  // Hide all pages
  document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active'));
  
  // Show selected page
  const pageMap = {
    home: 'pageHome',
    notes: 'pageNotes',
    gallery: 'pageGallery',
    love: 'pageLove',
    mood: 'pageMood',
    settings: 'pageSettings',
  };
  document.getElementById(pageMap[tab]).classList.add('active');

  // Update nav
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelector(`.nav-item[data-tab="${tab}"]`).classList.add('active');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Load section-specific data
  if (tab === 'notes') loadRandomNote();
  if (tab === 'gallery') loadGallery();
  if (tab === 'mood') loadMoodHistory();
}

// ─── TOAST ───
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ─── UTILITY ───
function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
