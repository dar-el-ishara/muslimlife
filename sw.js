const C='ml-v4',F=['./', 'index.html', 'style.css', 'app.js', 'azkar.js', 'nawawi.js', 'manifest.json', 'd0.txt', 'd1.txt', 'd2.txt', 'd3.txt', 'd4.txt', 'd5.txt', 'd6.txt', 'd7.txt', 'd8.txt', 'q0.txt', 'q1.txt', 'q2.txt', 'q3.txt', 'q4.txt', 'q5.txt', 'q6.txt', 'q7.txt', 'q8.txt', 'q9.txt', 'q10.txt', 'q11.txt', 'q12.txt', 'q13.txt'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
