const CACHE_NAME = "sameea-ai-offline-v19";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.jpg",
  "./audio_bundle.js",
  "./audio_wasm_internal.js",
  "./audio_wasm_internal.wasm",
  "./yamnet.tflite"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
