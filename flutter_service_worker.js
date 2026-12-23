'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".well-known/assetlinks.json": "f97886df6c1ea3716ca06f8185aee5d7",
"assets/AssetManifest.bin": "bd02d4ecd6e46c9f664cd9b9cfe74b11",
"assets/AssetManifest.bin.json": "a1699caac0964cee94890019d55b9635",
"assets/assets/avatar/avatar.png": "1f0a44cdf04e09a8f12bd13812790e7a",
"assets/assets/background.png": "fd83151d01600830d909317b5a51ed60",
"assets/assets/guest.png": "af301358931a3a24127cc65c19b4e338",
"assets/assets/hew.png": "27e0fe030903635eda73ae52e9c02fa2",
"assets/assets/hew_appicon.png": "c8883fae12028513f89bf528edde937f",
"assets/assets/hew_appicon2.png": "91603c5a042abe4e65503463396194c3",
"assets/assets/icon_bod_menu/pyramid.png": "326fb9cea6d510b62278532b9164faa8",
"assets/assets/icon_departemen/bod.png": "b087e8a04e087edfc9684631ca811bd4",
"assets/assets/icon_departemen/eng.png": "ec04833ff57abeb28b2791e62a69ed4c",
"assets/assets/icon_departemen/fin.png": "17e64dc302016302810dc5b6e111fa2c",
"assets/assets/icon_departemen/ga.png": "1392ad24891265a5e240c67919c95fdc",
"assets/assets/icon_departemen/hx.png": "7c7911124b92d6a26698f449130095e1",
"assets/assets/icon_departemen/mr.png": "7cb0940bbc5e97ae792ca54d80f2924e",
"assets/assets/icon_departemen/proc.png": "577ce6c1aed51e23420cd251b7bb8d6b",
"assets/assets/icon_departemen/prod.png": "dd995b187f2f855e714fac42b3f488ca",
"assets/assets/icon_departemen/qc.png": "e012cbae251db4853b24982e5cca4c4b",
"assets/assets/icon_departemen/sc.png": "8013e6e2f436666f768210adb92062a9",
"assets/assets/icon_eng_menu/fjo.png": "e36b61df0186cb1eacfd51e7013568cc",
"assets/assets/icon_eng_menu/objek_kerja.png": "fdb64e3b7181b6ca8e546baa2c055b1a",
"assets/assets/icon_eng_menu/to-do-list.png": "6e64976975e71fb3724be6453b4b61fb",
"assets/assets/icon_ga_menu/booking.png": "e7f20909d194398fbad703f20f4970be",
"assets/assets/icon_ga_menu/edukasi.png": "d7bc29078644a929555d9dd06f57c865",
"assets/assets/icon_ga_menu/ergonomi.png": "498401e54d95e3569a1cda68592d9eb3",
"assets/assets/icon_ga_menu/eticket.png": "a635b55559e6fc929568fe0d96b0dda9",
"assets/assets/icon_ga_menu/fpu.png": "9c817c94cd27d027368e17d12ccff739",
"assets/assets/icon_ga_menu/it_project.png": "42dfbb9a93066d681a2e71d429c6f96b",
"assets/assets/icon_ga_menu/kesehatan.png": "d0502e647f711b5552b60527a63d9ec3",
"assets/assets/icon_ga_menu/p3k.png": "26a7cebc35acc558bc32480cd59de2af",
"assets/assets/icon_ga_menu/pemanasan.png": "eaccddc03bd7230021def4fd103d6e9e",
"assets/assets/icon_ga_menu/sub_ga.png": "4e251c62f75ceab20dd1058e4432a412",
"assets/assets/icon_ga_menu/sub_hse.png": "3e658c4a81155df48bb29eb60eb8c481",
"assets/assets/icon_ga_menu/sub_it.png": "bdbe5d119703eb30e067bb77c0514953",
"assets/assets/icon_ga_menu/warning.png": "9fa2a80740469a2443996f7072bb2239",
"assets/assets/icon_hx_menu/absensi.png": "c686f1d8428fb76bcbb836c41259c801",
"assets/assets/icon_hx_menu/finansial.png": "17e64dc302016302810dc5b6e111fa2c",
"assets/assets/icon_hx_menu/gaji.png": "326d389936f1be48983ccd7a099abeae",
"assets/assets/icon_hx_menu/izincuti.png": "23a954f6c63e71cfcb3308de382a823a",
"assets/assets/icon_hx_menu/karir.png": "d4d4266ee1ae414d8891812f82693685",
"assets/assets/icon_hx_menu/kesehatan.png": "18a0640a8e6fcd116d12e15243a094f8",
"assets/assets/icon_hx_menu/kizuki.png": "168c0ef32c9ed6de94ffd6e4ae74f2bb",
"assets/assets/icon_hx_menu/kompetensi.png": "b258ce8217f423f03bc0e07a61d5e7b5",
"assets/assets/icon_hx_menu/kontrak.png": "2f7a661373de06c1ce71d339acc21ae8",
"assets/assets/icon_hx_menu/pelatihan.png": "00521267d69a2aff65e04651e025040a",
"assets/assets/icon_hx_menu/pembinaan.png": "a4380f5e5784d2befc76fca157679c80",
"assets/assets/icon_hx_menu/penilaian.png": "d7350a0aeff158ad4efa8d25440ec991",
"assets/assets/icon_hx_menu/profil.png": "8c541a832501b8f570fbca81ea90e6a8",
"assets/assets/icon_hx_menu/remunerasi.png": "1f3127d87db8f7862b3152aa16645fdb",
"assets/assets/icon_mr_menu/temu-direktur.png": "0663a7c9caec3c2754bffd51657817d8",
"assets/assets/icon_proc_menu/purchase_req.png": "25eaa9a19ce2f13268b410c84e5948e4",
"assets/assets/icon_qrnd_menu/fpq.png": "147ed19a985ae486b4649cc53fa53460",
"assets/assets/main_screen/dashboard-fill.png": "55f0bd06a45b7e30fee0c1beff95597b",
"assets/assets/main_screen/dashboard-line.png": "e47fbd4920029b4e95fdeabf52b6aa87",
"assets/assets/main_screen/notifikasi-fill.png": "d3d4160c9014049b02372a6435ca9b62",
"assets/assets/main_screen/notifikasi-line.png": "f837cb25f527e93a43d98bbb4f6dbb1c",
"assets/assets/main_screen/presensi-fill.png": "1dadd6ca1b536aee12a91ebc32f3f20f",
"assets/assets/main_screen/presensi-line.png": "59ab572a09ee8701b5c570465c381bda",
"assets/assets/main_screen/profil-fill.png": "a39129cd4f1661fa4b91492155d25646",
"assets/assets/main_screen/profil-line.png": "2938adb5ababf30c547117bc776f75f0",
"assets/assets/main_screen/setting-fill.png": "ac10180f2c4e151285d6743ac3d6a441",
"assets/assets/main_screen/setting-line.png": "861537cd5efffaa2b9dfaa1aa136ba35",
"assets/assets/todolist.png": "00d90879aead33346cb42ca3398bf467",
"assets/FontManifest.json": "78edb7b94f3ec0f4faa82568e50d5066",
"assets/fonts/MaterialIcons-Regular.otf": "ec8bf575b46013de1b0e0369270b055f",
"assets/NOTICES": "ea9e8125891cc6b2b02713b1466e5670",
"assets/packages/awesome_dialog/assets/flare/error.flr": "e3b124665e57682dab45f4ee8a16b3c9",
"assets/packages/awesome_dialog/assets/flare/info.flr": "bc654ba9a96055d7309f0922746fe7a7",
"assets/packages/awesome_dialog/assets/flare/info2.flr": "21af33cb65751b76639d98e106835cfb",
"assets/packages/awesome_dialog/assets/flare/info_without_loop.flr": "cf106e19d7dee9846bbc1ac29296a43f",
"assets/packages/awesome_dialog/assets/flare/question.flr": "1c31ec57688a19de5899338f898290f0",
"assets/packages/awesome_dialog/assets/flare/succes.flr": "ebae20460b624d738bb48269fb492edf",
"assets/packages/awesome_dialog/assets/flare/succes_without_loop.flr": "3d8b3b3552370677bf3fb55d0d56a152",
"assets/packages/awesome_dialog/assets/flare/warning.flr": "68898234dacef62093ae95ff4772509b",
"assets/packages/awesome_dialog/assets/flare/warning_without_loop.flr": "c84f528c7e7afe91a929898988012291",
"assets/packages/awesome_dialog/assets/rive/error.riv": "e74e21f8b53de4b541dd037c667027c1",
"assets/packages/awesome_dialog/assets/rive/info.riv": "2a425920b11404228f613bc51b30b2fb",
"assets/packages/awesome_dialog/assets/rive/info_reverse.riv": "c6e814d66c0e469f1574a2f171a13a76",
"assets/packages/awesome_dialog/assets/rive/question.riv": "00f02da4d08c2960079d4cd8211c930c",
"assets/packages/awesome_dialog/assets/rive/success.riv": "73618ab4166b406e130c2042dc595f42",
"assets/packages/awesome_dialog/assets/rive/warning.riv": "0becf971559a68f9a74c8f0c6e0f8335",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.css": "5a8d0222407e388155d7d1395a75d5b9",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.html": "16911fcc170c8af1c5457940bd0bf055",
"assets/packages/flutter_inappwebview_web/assets/web/web_support.js": "509ae636cfdd93e49b5a6eaf0f06d79f",
"assets/packages/phosphor_flutter/lib/fonts/Phosphor-Bold.ttf": "8fedcf7067a22a2a320214168689b05c",
"assets/packages/phosphor_flutter/lib/fonts/Phosphor-Duotone.ttf": "f244d8cfb2c781c734dbb59f2de11d79",
"assets/packages/phosphor_flutter/lib/fonts/Phosphor-Fill.ttf": "5d304fa130484129be6bf4b79a675638",
"assets/packages/phosphor_flutter/lib/fonts/Phosphor-Light.ttf": "f2dc1cd993671b155e3235044280ba47",
"assets/packages/phosphor_flutter/lib/fonts/Phosphor-Thin.ttf": "f128e0009c7b98aba23cafe9c2a5eb06",
"assets/packages/phosphor_flutter/lib/fonts/Phosphor.ttf": "003d691b53ee8fab57d5db497ddc54db",
"assets/packages/quickalert/assets/confirm.gif": "bdc3e511c73e97fbc5cfb0c2b5f78e00",
"assets/packages/quickalert/assets/error.gif": "c307db003cf53e131f1c704bb16fb9bf",
"assets/packages/quickalert/assets/info.gif": "90d7fface6e2d52554f8614a1f5deb6b",
"assets/packages/quickalert/assets/loading.gif": "ac70f280e4a1b90065fe981eafe8ae13",
"assets/packages/quickalert/assets/success.gif": "dcede9f3064fe66b69f7bbe7b6e3849f",
"assets/packages/quickalert/assets/warning.gif": "f45dfa3b5857b812e0c8227211635cc4",
"assets/packages/youtube_player_flutter/assets/speedometer.webp": "50448630e948b5b3998ae5a5d112622b",
"assets/packages/youtube_player_iframe/assets/player.html": "663ba81294a9f52b1afe96815bb6ecf9",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"face_api_init.js": "4fc012487b3fd14b5a789043b561703e",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"firebase-messaging-sw.js": "f4ff3dd9fac0e6a77d77361632442e5c",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "0faf5c9d987020bdc90e2d0c2010cbfb",
"icons/hew_appicon2.png": "91603c5a042abe4e65503463396194c3",
"index.html": "7358c02e63391d1fba546c34be5b6a2e",
"/": "7358c02e63391d1fba546c34be5b6a2e",
"main.dart.js": "6c5f291b89f52bfdb098ed45fe6ba2ea",
"manifest.json": "d38f637be079ccea5f95547aff35715a",
"models/face_landmark_68_model-shard1": "124304f06e07fcf928290ff776e96141",
"models/face_landmark_68_model-weights_manifest.json": "1d4029763003335bc6921aadeb58706a",
"models/tiny_face_detector_model-shard1": "2e48b20953b0c59df47459d0319843a0",
"models/tiny_face_detector_model-weights_manifest.json": "5bab50532388f5da9b4cd85b15adc11c",
"version.json": "e46a7480288321435ca4938aaed489bf"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
