'use strict';

const CACHE = 'routine-board-v16';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './drive.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './assets/mascot-normal.png',
  './assets/mascot-wave.png',
  './assets/mascot-cheer.png',
  './assets/mascot-pig.png',
  './assets/icons/office.png',
  './assets/icons/calendar.png',
  './assets/icons/stretch.png',
  './assets/icons/toilet.png',
  './assets/icons/broom.png',
  './assets/icons/bottle.png',
  './assets/icons/bath.png',
  './assets/icons/bed.png',
  './assets/icons/clock.png',
  './assets/icons/pill.png',
  './assets/icons/coffee.png',
  './assets/icons/book.png',
  './assets/icons/shoes.png',
  './assets/icons/tooth.png',
  './assets/icons/laundry.png',
  './assets/icons/tomato.png',
  './assets/farm/balcony.png',
  './assets/farm/garden.png',
  './assets/farm/field.png',
  './assets/farm/rainshelter.png',
  './assets/farm/greenhouse.png',
  './assets/farm/multihouse.png',
  './assets/farm/smart.png',
  './assets/farm/stand.png',
  './assets/farm/bighouse.png',
  './assets/farm/tourism.png',
  './assets/challenge/cake.png',
  './assets/challenge/cake-party.png',
  './assets/dragon/fire.png',
  './assets/dragon/water.png',
  './assets/dragon/leaf.png',
  './assets/dragon/wind.png',
  './assets/dragon/thunder.png',
  './assets/dragon/ice.png',
  './assets/dragon/moon.png',
  './assets/dragon/sun.png',
  './assets/dragon/flowerd.png',
  './assets/dragon/star.png',
  './assets/dragon/rainbow.png',
  './assets/dragon/tomatod.png',
  './assets/veggie/cucumber.png',
  './assets/veggie/eggplant.png',
  './assets/veggie/carrot.png',
  './assets/veggie/corn.png',
  './assets/veggie/pumpkin.png',
  './assets/veggie/pepper.png',
  './assets/veggie/radish.png',
  './assets/veggie/onion.png',
  './assets/veggie/broccoli.png',
  './assets/veggie/potato.png',
  './assets/veggie/sweetpotato.png',
  './assets/veggie/lettuce.png',
  './assets/tomato-zoo/t_dog.png',
  './assets/tomato-zoo/t_cat.png',
  './assets/tomato-zoo/t_rabbit.png',
  './assets/tomato-zoo/t_bear.png',
  './assets/tomato-zoo/t_panda.png',
  './assets/tomato-zoo/t_penguin.png',
  './assets/tomato-zoo/t_squirrel.png',
  './assets/tomato-zoo/t_hedgehog.png',
  './assets/tomato-zoo/t_frog.png',
  './assets/tomato-zoo/t_sheep.png',
  './assets/tomato-zoo/t_bird.png',
  './assets/tomato-zoo/t_mouse.png',
  './assets/bg/meadow.png',
  './assets/bg/flower.png',
  './assets/bg/forest.png',
  './assets/bg/beach.png',
  './assets/bg/river.png',
  './assets/bg/hill.png',
  './assets/bg/garden.png',
  './assets/bg/farm.png',
  './assets/bg/night.png',
  './assets/bg/sunset.png',
  './assets/bg/rain.png',
  './assets/bg/snow.png',
  './assets/bg/sakura.png',
  './assets/bg/autumn.png',
  './assets/bg/room.png',
  './assets/zoo/dog.png',
  './assets/zoo/cat.png',
  './assets/zoo/rabbit.png',
  './assets/zoo/bear.png',
  './assets/zoo/panda.png',
  './assets/zoo/fox.png',
  './assets/zoo/tanuki.png',
  './assets/zoo/squirrel.png',
  './assets/zoo/hedgehog.png',
  './assets/zoo/penguin.png',
  './assets/zoo/bird.png',
  './assets/zoo/owl.png',
  './assets/zoo/frog.png',
  './assets/zoo/turtle.png',
  './assets/zoo/sheep.png',
  './assets/zoo/goat.png',
  './assets/zoo/cow.png',
  './assets/zoo/chicken.png',
  './assets/zoo/duck.png',
  './assets/zoo/mouse.png',
  './assets/zoo/capybara.png',
  './assets/zoo/seal.png',
  './assets/zoo/koala.png',
  './assets/zoo/otter.png',
  './assets/zoo/redpanda.png',
  './assets/zoo/elephant.png',
  './assets/zoo/alpaca.png',
  './assets/zoo/axolotl.png',
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(
          keys.filter(function (k) { return k.indexOf('routine-board') === 0 && k !== CACHE; })
              .map(function (k) { return caches.delete(k); })
        );
      })
      .then(function () { return self.clients.claim(); })
  );
});

// ネットワーク優先・失敗時にキャッシュ（更新が即座に届き、オフラインでも開ける）
// cache: 'no-cache' でHTTPキャッシュ(max-age=600)を素通りし、毎回サーバーに更新確認する
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(function (res) {
        if (res.ok && e.request.url.indexOf(self.location.origin) === 0) {
          const copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      })
      .catch(function () {
        return caches.match(e.request, { ignoreSearch: true });
      })
  );
});
