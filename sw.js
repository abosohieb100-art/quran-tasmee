/* يحفظ نسخة من التطبيق ليفتح دون إنترنت. التلاوات والمحرك من مواقع أخرى ولا تمر من هنا. */
const C = 'ihfaz-v1', CORE = ['./', 'privacy.html', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ihfaz-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const home = e.request.mode === 'navigate' && !u.pathname.endsWith('privacy.html');
  const key = home ? './' : e.request;
  // الشبكة أولًا حتى تصل التحديثات، ثم النسخة المحفوظة عند انقطاع الإنترنت
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(key, copy))); }
    return r;
  }).catch(() => caches.match(key, { ignoreSearch: true }).then(r => r || Response.error())));
});
