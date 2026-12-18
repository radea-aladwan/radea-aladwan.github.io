// عامل الخدمة (يُنشئه tools/build.mjs في dist/sw.js): يحفظ ملفات اللعبة على الجهاز ملفاً ملفاً.
// - كل ملف يُحفظ أول مرة يصل، فإن انقطع الاتصال تكمل الزيارة التالية من الملفات الناقصة فقط.
// - بعد الحفظ تعمل اللعبة بلا إنترنت.
// - عند نسخة جديدة يُحذف من الجهاز ما تغيّرت بصمته فقط، فيُنزَّل وحده.
// - رسالة 'download-all' تنزّل كل الملفات الناقصة (للعب بلا إنترنت) وترسل التقدّم للصفحة.
const VERSION = '0.21.3';
const FILES = [["assets/anim/civ/civ.json","5974e8d73600",545265],["assets/anim/rifle.json","4a8fdf92f794",884379],["assets/chars/adam.glb","c56f5b7ca541",1034384],["assets/chars/pete.glb","118aef69d988",1053964],["assets/chars/steve.glb","0f767bcf4513",627960],["assets/fonts/cairo-arabic-400-normal.woff2","de12b769124c",13292],["assets/fonts/cairo-arabic-700-normal.woff2","2d843a01ca09",13952],["assets/fonts/cairo-latin-400-normal.woff2","1f77ec4258fe",15016],["assets/fonts/cairo-latin-700-normal.woff2","c93f95f05c22",15284],["assets/fonts/lalezar-arabic-400-normal.woff2","c115bb42ec34",52128],["assets/fonts/lalezar-latin-400-normal.woff2","3080e8aefe46",16572],["assets/fonts/OFL-Cairo.txt","677a43cba5b8",4379],["assets/fonts/OFL-Lalezar.txt","37fffc07cb14",4382],["assets/memorials/day01.webp","21c9d9f5c41b",176330],["assets/memorials/day02.webp","308ff614b475",206226],["assets/memorials/day03.webp","15baaf3d72af",178078],["assets/memorials/day04.webp","3595b3faa97d",218378],["assets/memorials/day05.webp","fd04639e099f",157712],["assets/memorials/day06.webp","7a4397f834a1",166636],["assets/memorials/day07.webp","a9f8ef3ed50c",174522],["assets/memorials/day08.webp","eac10ebcd602",188650],["assets/memorials/day09.webp","234ebb61e77c",165272],["assets/memorials/day10.webp","884d6a3af54b",203160],["assets/memorials/day11.webp","958912a623a4",169898],["assets/memorials/day12.webp","a1da60da4d19",157178],["assets/people/k1.glb","629aed5d2769",427644],["assets/people/k2.glb","41d34cd03a84",382232],["assets/people/m1.glb","5f42f2413600",456380],["assets/people/m2.glb","efe7c8c2cb6a",450748],["assets/people/m3.glb","694c93776f81",495320],["assets/people/p1.glb","63685719d665",385252],["assets/people/p2.glb","e742ca658885",338956],["assets/people/p3.glb","d8ef05af5c8f",348376],["assets/people/p4.glb","26369bae3eb7",452908],["assets/people/p5.glb","0f525ae759a5",380904],["assets/people/p6.glb","a2822e0bda1c",472972],["assets/people/w1.glb","cc87c01c1803",379292],["assets/people/w2.glb","53b190941922",385152],["assets/people/w3.glb","1a11d3910f0c",444792],["assets/Soldier.glb","24c7df538263",687112],["assets/sounds/akm_shot.wav","a6be032fb1f1",72044],["assets/sounds/akm_shot2.wav","6c434f0c36eb",72044],["assets/sounds/bolt.wav","b8cc66872f28",45908],["assets/sounds/boom_far1.mp3","835b6bfcb6f9",39274],["assets/sounds/boom_heavy1.mp3","3eb339cde616",116422],["assets/sounds/boom_heavy2.mp3","3ce4a1c0a872",27888],["assets/sounds/boom_heavy3.ogg","6f41a401e591",25714],["assets/sounds/boom_small1.ogg","2e10a0a9331d",43454],["assets/sounds/boom_small2.ogg","bff30f38f38d",45926],["assets/sounds/boom_small3.ogg","0319036755d1",38818],["assets/sounds/cannon1.ogg","09e1b2b0ccc7",40160],["assets/sounds/cannon2.ogg","633203b5f364",69097],["assets/sounds/mag_in.wav","c59805037597",35324],["assets/sounds/mag_out.wav","4baed4999352",37088],["assets/sounds/rpg_load.wav","b28e167367e7",39734],["assets/tex/asphalt_c.jpg","e65a7d1804c3",80060],["assets/tex/asphalt_n.jpg","5af599fb0d19",70714],["assets/tex/concrete_c.jpg","300368857c22",25626],["assets/tex/concrete_n.jpg","b6dddb075bb2",9848],["assets/tex/earth_c.jpg","f7a7e0d728ec",102342],["assets/tex/earth_n.jpg","7d8127eeff3c",145188],["assets/tex/fabric_n.jpg","9817b256e9d5",34689],["assets/tex/fabric_r.jpg","fa2a6f5546b7",82679],["assets/tex/ground_c.jpg","96f4e2b39b56",353337],["assets/tex/ground_n.jpg","a7b9793ff1fc",106856],["assets/tex/metal_d.jpg","d69eba322d29",38194],["assets/tex/metal_r.jpg","6f2a39823a01",13031],["assets/tex/plaster_c.jpg","dd992844df1b",6158],["assets/tex/plaster_n.jpg","945808d83b8b",8856],["assets/tex/rock_c.jpg","c880a56cdc77",60427],["assets/tex/rock_n.jpg","40886c8fdb45",53702],["assets/ui/start-og.jpg","8ea743da67c1",126532],["assets/ui/start.webp","bc930905ba1a",183692],["assets/voice/calls/advance-0.mp3","5f24ebda4d5a",11328],["assets/voice/calls/advance-1.mp3","9bdb35571097",16512],["assets/voice/calls/allyDown-0.mp3","cc782af8a240",24000],["assets/voice/calls/bmpKill-0.mp3","7ec2288d1ccd",23424],["assets/voice/calls/enemyDown-0.mp3","a95bfe48ca7f",21888],["assets/voice/calls/enemyDown-1.mp3","7d014b979cb1",15168],["assets/voice/calls/enemyDown-2.mp3","02628d12880a",18624],["assets/voice/calls/escort-0.mp3","99be3035b882",16704],["assets/voice/calls/escort-1.mp3","0dd3623f400c",16320],["assets/voice/calls/mlrsOut-0.mp3","5fdd478df33d",28608],["assets/voice/calls/mlrsReady-0.mp3","1c2fef26c86c",18048],["assets/voice/calls/nade-0.mp3","1875adfc4968",14208],["assets/voice/calls/nade-1.mp3","398a0b6857b0",16704],["assets/voice/calls/reloading-0.mp3","be3bb4ea9093",15168],["assets/voice/calls/reloading-1.mp3","a7fb40b46060",24000],["assets/voice/calls/rpgFire-0.mp3","67d2a3017133",16896],["assets/voice/calls/rpgFire-1.mp3","769a70d3a3cc",13248],["assets/voice/calls/takbir-0.mp3","dd5e3aea0978",13632],["assets/voice/calls/takbir-1.mp3","a5ff10ae701d",24576],["assets/voice/calls/takbir-2.mp3","ebbb20d82e70",29760],["assets/voice/calls/tankKill-0.mp3","09e3629f2e45",21504],["assets/voice/calls/tankKill-1.mp3","c48b222d2a86",34944],["assets/voice/calls/throwing-0.mp3","4197590ba6d5",10944],["assets/voice/calls/throwing-1.mp3","cac0f9e16105",13824],["assets/voice/calls/turretDown-0.mp3","8bf68a712a1f",23232],["assets/voice/day1/activate_majbina-0.mp3","5ac5836d2c2b",20544],["assets/voice/day1/capture_majbina-0.mp3","0a5594a8019b",26688],["assets/voice/day1/capture_opsroom-0.mp3","ec243d41bc8f",41280],["assets/voice/day1/capture_opsroom-1.mp3","c4c97ddda823",51264],["assets/voice/day1/capture_qubtan-0.mp3","94fbac4e409c",27456],["assets/voice/day1/capture_qubtan-1.mp3","dd94a8290697",58560],["assets/voice/day1/capture_sheikh-aqil-0.mp3","94506038a891",51264],["assets/voice/day1/chant-majbina.mp3","5eaf5001540a",9408],["assets/voice/day1/chant-opsroom.mp3","db5a1ba659f5",12288],["assets/voice/day1/chant-qubtan.mp3","f0b93b23afc1",13824],["assets/voice/day1/chant-sheikh-aqil.mp3","a4090625740d",10368],["assets/voice/day1/epilogue-0.mp3","54ad25403b7e",48384],["assets/voice/day1/minefield-0.mp3","8f582f6ac6ec",62400],["assets/voice/day1/start-0.mp3","bc3863dffb44",32064],["assets/voice/day1/start-1.mp3","8a39ef523756",14016],["assets/voice/day1/start-2.mp3","e36e25a44a10",57984],["assets/voice/day1/start-3.mp3","ff1cee137b66",77952],["assets/voice/day1/start-4.mp3","dae558a16044",35136],["assets/voice/day1/vehicle-0.mp3","44ffe73313ec",24384],["assets/voice/day10/capture_bridge-0.mp3","3a2ad22867f8",39936],["assets/voice/day10/start-0.mp3","a9ae6422c262",48000],["assets/voice/day10/start-1.mp3","f48a390b0afc",86976],["assets/voice/day10/vehicle-0.mp3","44ffe73313ec",24384],["assets/voice/day102/activate_convoy-0.mp3","8ca3b08bd487",50880],["assets/voice/day102/start-0.mp3","9dd2504fc2a7",68160],["assets/voice/day2/activate_m5-0.mp3","474da9677f11",33984],["assets/voice/day2/activate_m5-1.mp3","35962a73d15f",30336],["assets/voice/day2/capture_dadikh-0.mp3","43c20df44ccc",36480],["assets/voice/day2/capture_kafr-batikh-0.mp3","d8b230b38966",37056],["assets/voice/day2/capture_kafr-batikh-1.mp3","3827fc16d158",46464],["assets/voice/day2/capture_m5-0.mp3","cd54b741d0ea",47040],["assets/voice/day2/capture_zarbah-0.mp3","03cae79e9808",29184],["assets/voice/day2/chant-dadikh.mp3","80cae7b37f44",7488],["assets/voice/day2/chant-kafr-batikh.mp3","a642c184f774",9600],["assets/voice/day2/chant-m5.mp3","b5469e23dffa",12288],["assets/voice/day2/chant-zarbah.mp3","d00bdf121dc5",9984],["assets/voice/day2/epilogue-0.mp3","b6865914ddcf",34176],["assets/voice/day2/start-0.mp3","b329aa4d60d8",68160],["assets/voice/day2/start-1.mp3","ef375333ae97",46464],["assets/voice/day2/vehicle-0.mp3","44ffe73313ec",24384],["assets/voice/day3/activate_new-aleppo-0.mp3","15345cef5fa8",37056],["assets/voice/day3/capture_furqan-0.mp3","0e420c26b8b3",41664],["assets/voice/day3/capture_new-aleppo-0.mp3","7743b2c41ff7",43968],["assets/voice/day3/capture_new-aleppo-1.mp3","0ee767db41af",52800],["assets/voice/day3/capture_rashidin-0.mp3","b28aad265f28",59136],["assets/voice/day3/capture_rashidin-1.mp3","8345bb45dd09",28224],["assets/voice/day3/capture_towers-0.mp3","d5e1c9e37da3",37824],["assets/voice/day3/chant-furqan.mp3","09edf5c4796c",9792],["assets/voice/day3/chant-new-aleppo.mp3","d9c412e105a1",17088],["assets/voice/day3/chant-rashidin.mp3","2eea3d328261",13824],["assets/voice/day3/chant-towers.mp3","1f6780405c68",19584],["assets/voice/day3/epilogue-0.mp3","b22aededef46",40512],["assets/voice/day3/start-0.mp3","64a5a473d2b7",54720],["assets/voice/day3/start-1.mp3","98f892ad420d",45888],["assets/voice/day3/tower-0.mp3","37eb225d74e9",20544],["assets/voice/day3/vehicle-0.mp3","44ffe73313ec",24384],["assets/voice/day4/capture_citadel-0.mp3","c2aec9721c54",30144],["assets/voice/day4/capture_citadel-1.mp3","e35b9cfbc584",50304],["assets/voice/day4/capture_depot-0.mp3","225d9d669bae",56640],["assets/voice/day4/capture_depot-1.mp3","da781670e9cf",58176],["assets/voice/day4/capture_governorate-0.mp3","58ccad594149",43008],["assets/voice/day4/capture_governorate-1.mp3","831af1f3f88d",56448],["assets/voice/day4/chant-citadel.mp3","c24c469ba415",13824],["assets/voice/day4/chant-depot.mp3","6c1cf4200b49",10944],["assets/voice/day4/chant-governorate.mp3","e6fe786fbc36",9408],["assets/voice/day4/chant-prison.mp3","4cd238b8cc82",11328],["assets/voice/day4/epilogue-0.mp3","8f1cac7c3701",40704],["assets/voice/day4/flee_prison-0.mp3","cd896f1da5a8",56448],["assets/voice/day4/freed_prison-0.mp3","aad735483d24",48960],["assets/voice/day4/open_prison-0.mp3","eac4abd30467",34944],["assets/voice/day4/start-0.mp3","997ed7078201",57984],["assets/voice/day4/start-1.mp3","f6810b498005",35904],["assets/voice/day4/vehicle-0.mp3","44ffe73313ec",24384],["assets/voice/day5/capture_academy-0.mp3","5c847851ba5d",27264],["assets/voice/day5/capture_academy-1.mp3","0adc2957adf4",50496],["assets/voice/day5/capture_artillery-0.mp3","0b86f777a185",48960],["assets/voice/day5/capture_artillery-1.mp3","c1fb6afd187d",52224],["assets/voice/day5/capture_gate-0.mp3","0ceb1d4b82de",35328],["assets/voice/day5/capture_ramousa-0.mp3","c66bf4020ee9",39552],["assets/voice/day5/chant-academy.mp3","3d549e86ea27",13824],["assets/voice/day5/chant-artillery.mp3","68696dd89f23",14400],["assets/voice/day5/chant-gate.mp3","37e84d95ae0c",11328],["assets/voice/day5/chant-ramousa.mp3","b40e1357b752",13824],["assets/voice/day5/engage-0.mp3","bb7ccd4bc5cf",37248],["assets/voice/day5/epilogue-0.mp3","e20c1f3a5d71",58368],["assets/voice/day5/epilogue-1.mp3","d6663a4f9f4f",54144],["assets/voice/day5/prelude_1-0.mp3","939ac7725d8a",56448],["assets/voice/day5/prelude_2-0.mp3","7113163b3da5",60864],["assets/voice/day5/start-0.mp3","4b3e7099bce1",49728],["assets/voice/day5/vehicle-0.mp3","44ffe73313ec",24384],["assets/voice/day6/activate_ghuroob-0.mp3","88611b708937",42240],["assets/voice/day6/capture_gathering-0.mp3","25a3b39b7853",23424],["assets/voice/day6/capture_gathering-1.mp3","78dde1780d24",36864],["assets/voice/day6/capture_ghuroob-0.mp3","6af4732d3abb",43584],["assets/voice/day6/capture_nuqta-0.mp3","491ed86cba8c",26304],["assets/voice/day6/capture_nuqta-1.mp3","0417fa19aaf8",46464],["assets/voice/day6/chant-gathering.mp3","d4d4a6241975",11712],["assets/voice/day6/chant-ghuroob.mp3","956f715acf0e",10944],["assets/voice/day6/chant-nuqta.mp3","2ebfa8a1675b",14208],["assets/voice/day6/epilogue-0.mp3","85b27da9adee",48960],["assets/voice/day6/epilogue-1.mp3","d10a31b50477",57024],["assets/voice/day6/raid_1-0.mp3","6e6ba3b5abf6",21696],["assets/voice/day6/raid_2-0.mp3","9dcf99c2a43e",28416],["assets/voice/day6/raid_3-0.mp3","83a2681c0f85",23808],["assets/voice/day6/start-0.mp3","dd1ab3b6dfce",63744],["assets/voice/day6/start-1.mp3","bd48efe50456",67008],["assets/voice/day6/start-2.mp3","a815fc0bf314",38592],["assets/voice/day6/vehicle-0.mp3","44ffe73313ec",24384],["assets/voice/day7/activate_hujum-0.mp3","451538334c1d",58368],["assets/voice/day7/capture_hujum-0.mp3","94e3c35ee333",36864],["assets/voice/day7/capture_souran-0.mp3","785224cbcdef",33792],["assets/voice/day7/capture_souran-1.mp3","f5e21fa3f1d7",67584],["assets/voice/day7/capture_taybat-0.mp3","33cc52bddedf",26880],["assets/voice/day7/epilogue-0.mp3","f615b0587fe0",48576],["assets/voice/day7/epilogue-1.mp3","528d46efcc9f",38784],["assets/voice/day7/raid_1-0.mp3","c5219c467cf0",29184],["assets/voice/day7/raid_2-0.mp3","84898105997d",25728],["assets/voice/day7/start-0.mp3","6e50fa2ca518",57792],["assets/voice/day7/start-1.mp3","98b4251fa6f1",43968],["assets/voice/day7/vehicle-0.mp3","44ffe73313ec",24384],["assets/voice/day8/capture_khattab-0.mp3","0445f288e7e6",42624],["assets/voice/day8/capture_khattab-1.mp3","5de7c557aa40",64704],["assets/voice/day8/capture_mubarakat-0.mp3","28a3b66529a8",38016],["assets/voice/day8/capture_rahba-0.mp3","1c58594769ec",33024],["assets/voice/day8/capture_rahba-1.mp3","c0f375c89e07",42624],["assets/voice/day8/capture_rahba-2.mp3","1f2abff51b00",40704],["assets/voice/day8/epilogue-0.mp3","e66e34d35ffd",53184],["assets/voice/day8/epilogue-1.mp3","500d79d2a1f9",31296],["assets/voice/day8/raid_1-0.mp3","b5238fcbcb9b",19200],["assets/voice/day8/raid_2-0.mp3","724f37c2f2c1",22272],["assets/voice/day8/start-0.mp3","82f4891557db",49344],["assets/voice/day8/start-1.mp3","a74e2abf902b",33216],["assets/voice/day8/vehicle-0.mp3","44ffe73313ec",24384],["assets/voice/day9/capture_liwa66-0.mp3","c1a1158fc3af",37056],["assets/voice/day9/capture_liwa66-1.mp3","961a604d64ba",71040],["assets/voice/day9/open_prison-0.mp3","eac4abd30467",34944],["assets/voice/day9/start-0.mp3","d402b0b41227",40128],["assets/voice/day9/start-1.mp3","4731e53bf64f",64320],["assets/voice/day9/vehicle-0.mp3","44ffe73313ec",24384],["assets/voice/memorials/daraa-wall.mp3","3370e602d932",50304],["assets/voice/memorials/detainees.mp3","314c74271c50",28608],["assets/voice/memorials/flag-dawn.mp3","00eba527952e",25920],["assets/voice/memorials/ghiath.mp3","994cbd5dd3e3",48576],["assets/voice/memorials/hamza.mp3","5d89b87f8232",37824],["assets/voice/memorials/sarout.mp3","9d0aee2bf7b7",43584],["assets/voice/memorials/squares.mp3","e947692e60bd",30144],["assets/voice/memorials/unknown.mp3","ad06aba266fd",27456],["CREDITS.txt","cb60e81b68c6",2837],["data/control.json","0b512ffc9ef6",31203],["data/syria.geo.json","41226aba578a",3148],["game.js","43988945e8a8",1283582],["icon-192.png","1cb48f3d974e",3174],["icon-512.png","5943d2446b8d",9290],["index.html","0beb6b3c3ddf",81333],["manifest.webmanifest","d3b876ac0c3c",463]]; // [المسار، البصمة، الحجم]
const CACHE = 'radea-files';
const META = 'radea-meta';
const byPath = new Map(FILES.map((f) => [f[0], f]));
const scope = new URL(self.registration.scope);

const rel = (url) => {
  const u = new URL(url);
  if (u.origin !== scope.origin || !u.pathname.startsWith(scope.pathname)) return null;
  const p = decodeURIComponent(u.pathname.slice(scope.pathname.length));
  return p === '' ? 'index.html' : p;
};
const keyOf = (p) => new URL(p, scope).href;

async function savedHashes() {
  const r = await (await caches.open(META)).match('hashes');
  return r ? r.json() : {};
}
async function saveHashes(h) {
  await (await caches.open(META)).put('hashes', new Response(JSON.stringify(h)));
}

// الأساس أولاً (الصفحة والكود والبيانات، نحو 1.5 ميغابايت): تفتح اللعبة بلا إنترنت ولو لم يكتمل الباقي
const CORE = (p) => !p.startsWith('assets/');
self.addEventListener('install', (e) => e.waitUntil((async () => {
  const h = await savedHashes();
  for (const f of FILES) if (CORE(f[0]) && h[f[0]] !== f[1]) { try { await fetchAndSave(f[0], f); } catch { /* يكمل لاحقاً */ } }
  await self.skipWaiting();
})()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  // يحذف ما تغيّر أو لم يعد في اللعبة
  const cache = await caches.open(CACHE), h = await savedHashes();
  for (const req of await cache.keys()) {
    const p = rel(req.url), f = p && byPath.get(p);
    if (!f || h[p] !== f[1]) { await cache.delete(req); delete h[p]; }
  }
  await saveHashes(h);
  await self.clients.claim();
})()));

let hashWrite = Promise.resolve();
async function fetchAndSave(p, f) {
  const res = await fetch(keyOf(p), { cache: 'no-cache' });
  if (res.ok && res.status === 200) {
    await (await caches.open(CACHE)).put(keyOf(p), res.clone());
    hashWrite = hashWrite.then(async () => { const h = await savedHashes(); h[p] = f[1]; await saveHashes(h); });
    await hashWrite;
  }
  return res;
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const p = rel(e.request.url), f = p && byPath.get(p);
  if (!f) return; // ما ليس من ملفات اللعبة (version.json، روابط خارجية) يذهب للشبكة مباشرة
  e.respondWith((async () => {
    const hit = await (await caches.open(CACHE)).match(keyOf(p));
    if (hit) return hit;
    return fetchAndSave(p, f);
  })());
});

let downloading = null;
async function status() {
  const h = await savedHashes();
  let have = 0, total = 0, n = 0;
  for (const f of FILES) { total += f[2]; if (h[f[0]] === f[1]) { have += f[2]; n++; } }
  return { type: 'status', version: VERSION, have, total, files: n, count: FILES.length, busy: !!downloading };
}
async function tell(msg) { for (const c of await self.clients.matchAll()) c.postMessage(msg); }

async function downloadAll() {
  const h = await savedHashes();
  const todo = FILES.filter((f) => h[f[0]] !== f[1]).sort((x, y) => CORE(y[0]) - CORE(x[0]));
  let i = 0, failed = 0;
  const worker = async () => {
    while (i < todo.length) {
      const f = todo[i++];
      try { const r = await fetchAndSave(f[0], f); if (!r.ok) failed++; } catch { failed++; }
      await tell(await status());
    }
  };
  await Promise.all([worker(), worker()]); // ملفان معاً: لا نخنق الاتصال الضعيف
  return failed;
}

self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.type === 'status') e.waitUntil(status().then((s) => e.source.postMessage(s)));
  if (d.type === 'download-all') {
    if (!downloading) downloading = downloadAll().finally(() => { downloading = null; });
    e.waitUntil(downloading.then(async (failed) => tell({ ...(await status()), done: true, failed })));
  }
});
