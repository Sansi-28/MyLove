/* ═══════════════════════════════════════════════════════════
   💕 My Love - Service Worker
   Handles background notifications & caching
   ═══════════════════════════════════════════════════════════ */

const CACHE_NAME = 'my-love-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './images/couple_hero.jpg',
  './images/virtual_hug.jpg',
  './images/virtual_kiss.jpg',
  './images/good_morning.jpg',
  './images/thinking_of_you.jpg',
  './images/good_night.jpg',
];

// ─── Love Messages for Background Notifications ───
const BG_LOVE_NOTES = [
  "Hey Kaju! 💕 Santosh misses you right now!",
  "Just a reminder: You're loved beyond words, Kaju! 💗",
  "Santosh is thinking about your beautiful smile 😊💕",
  "Random love attack! 💗💗💗 From Santosh with love!",
  "Kaju, you make every day magical! ✨💕",
  "Sending you a virtual hug right now! 🤗💕",
  "Can't wait to see you again, Kaju! 💕",
  "You're the best thing that ever happened to me! 💗",
  "Hey beautiful! Hope you're having an amazing day! 🌸💕",
  "I love you more than yesterday, less than tomorrow! 💕📈",
];

const BG_MORNING = [
  "Good Morning, Kaju! ☀️ Rise and shine, beautiful!",
  "A new day means new reasons to love you! ☀️💕",
  "Wake up, my love! The sun is jealous of your brightness! 🌅💗",
];

const BG_NIGHT = [
  "Good Night, Kaju! 🌙 Sweet dreams, my love!",
  "Sleep tight, beautiful! 🌙 See you in dreamland! 💕",
  "Nighty night! 🌙 The stars will watch over you tonight! ⭐💕",
];

// ─── Install Event ───
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// ─── Activate Event ───
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(names => {
      return Promise.all(
        names.map(name => {
          if (name !== CACHE_NAME) return caches.delete(name);
        })
      );
    })
  );
  self.clients.claim();
  
  // Start periodic notifications
  startPeriodicNotifications();
});

// ─── Fetch Event (Cache Strategy) ───
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request).catch(() => {
        // If offline and requesting HTML, serve index
        if (event.request.headers.get('accept').includes('text/html')) {
          return caches.match('./index.html');
        }
      });
    })
  );
});

// ─── Notification Click ───
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then(clients => {
      // Focus existing window or open new
      for (const client of clients) {
        if (client.url.includes('index.html') && 'focus' in client) {
          return client.focus();
        }
      }
      return self.clients.openWindow('./index.html');
    })
  );
});

// ─── Periodic Notifications ───
function startPeriodicNotifications() {
  // Check every 30 minutes for notification opportunities
  setInterval(() => {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    
    // Good Morning (7:00 AM - 7:30 AM)
    if (hour === 7 && minute < 30) {
      showNotification(
        'Good Morning, Kaju! ☀️',
        randomFrom(BG_MORNING),
        './images/good_morning.jpg'
      );
    }
    
    // Good Night (10:00 PM - 10:30 PM)
    if (hour === 22 && minute < 30) {
      showNotification(
        'Good Night, Kaju! 🌙',
        randomFrom(BG_NIGHT),
        './images/good_night.jpg'
      );
    }
    
    // Random love note (daytime hours)
    if (hour >= 9 && hour <= 20 && Math.random() < 0.3) {
      const images = [
        './images/couple_hero.jpg',
        './images/virtual_hug.jpg',
        './images/virtual_kiss.jpg',
        './images/thinking_of_you.jpg',
      ];
      showNotification(
        '💕 From Santosh',
        randomFrom(BG_LOVE_NOTES),
        randomFrom(images)
      );
    }

    // Birthday check (August 29)
    if (now.getMonth() === 7 && now.getDate() === 29 && hour === 0 && minute < 30) {
      showNotification(
        '🎂🎀 HAPPY BIRTHDAY KAJU! 🎀🎂',
        'Today is the most special day because you were born! I love you so much, Kaju! 💕🎉🎂🌸',
        './images/couple_hero.jpg'
      );
    }
  }, 30 * 60 * 1000); // Every 30 minutes
}

function showNotification(title, body, icon, image) {
  const imgUrl = image || icon || './images/couple_hero.jpg';
  self.registration.showNotification(title, {
    body: body,
    icon: icon || './images/couple_hero.jpg',
    image: imgUrl, // Large Pinterest-style rich preview image
    badge: './images/couple_hero.jpg',
    vibrate: [200, 100, 200, 100, 200],
    tag: 'love-' + Date.now(),
    requireInteraction: true,
    renotify: true,
    data: { url: './index.html', image: imgUrl },
    actions: [
      { action: 'open', title: '💕 Open' },
      { action: 'love', title: '❤️ Love Back' }
    ]
  });
}

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ─── Push Event (for future push notification support) ───
self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || '💕 Love from Santosh';
  const body = data.body || randomFrom(BG_LOVE_NOTES);
  const icon = data.icon || './images/couple_hero.jpg';
  
  event.waitUntil(showNotification(title, body, icon));
});

// ─── Periodic Sync (for supported browsers) ───
self.addEventListener('periodicsync', event => {
  if (event.tag === 'love-notification') {
    event.waitUntil(
      showNotification(
        '💕 Love Update',
        randomFrom(BG_LOVE_NOTES),
        './images/couple_hero.jpg'
      )
    );
  }
});
