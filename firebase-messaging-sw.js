self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {}

  const title = data.notification?.title ||
    "激辛地獄倶楽部";

  const body = data.notification?.body ||
    "新しい注文が入りました";

  event.waitUntil(
    self.registration.showNotification(title, {
      body: body
    })
  );
});
