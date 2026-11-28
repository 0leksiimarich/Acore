// ACORE SERVICE WORKER
// Кеш для офлайн-режиму. Стратегія:
//  - HTML, JS, CSS: Network First (спершу мережа, кеш лише як запасний варіант),
//    щоб після оновлення файлів користувачі одразу бачили нову версію;
//  - зображення та шрифти: Cache First (вони майже не змінюються).
// Щоб примусово оновити всім відвідувачам, підніми номер у CACHE_NAME.

const CACHE_NAME = 'acore4';
const PRECACHE = [
    '/Acore/',
    '/Acore/index.html',
    '/Acore/manifest.webmanifest',
    '/Acore/js/config.js',
    '/Acore/js/core.js',
    '/Acore/js/ai.js',
    '/Acore/js/news.js',
    '/Acore/js/tools.js',
    '/Acore/js/mail.js',
    '/Acore/js/chat.js',
    '/Acore/js/games/manager.js',
    '/Acore/js/boot.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache =>
            // Кешуємо по одному: якщо якийсь файл відсутній, інші все одно збережуться
            Promise.all(PRECACHE.map(url => cache.add(url).catch(() => null)))
        )
    );
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(names => Promise.all(names.filter(n => n !== CACHE_NAME).map(n => caches.delete(n))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const { request } = event;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    // Не кешуємо чужі сервери (ШІ, Supabase, новини, карти): це завжди свіжі дані
    if (url.origin !== self.location.origin) return;

    const isImage = /\.(png|jpe?g|gif|svg|webp|woff2?)$/i.test(url.pathname);
    if (isImage) {
        event.respondWith(
            caches.match(request).then(hit => hit || fetch(request).then(res => {
                const copy = res.clone();
                caches.open(CACHE_NAME).then(c => c.put(request, copy));
                return res;
            }))
        );
        return;
    }

    // HTML, JS, CSS і все інше: спершу мережа
    event.respondWith(
        fetch(request)
            .then(res => {
                const copy = res.clone();
                caches.open(CACHE_NAME).then(c => c.put(request, copy));
                return res;
            })
            .catch(() => caches.match(request).then(hit => hit || caches.match('/Acore/index.html')))
    );
});
