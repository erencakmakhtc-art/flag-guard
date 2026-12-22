# Catvalanche

Tarayıcı oyunu (three.js). Oyuncu kırmızı lazer noktasıdır: yüzlerce kedi peşinden koşar, nokta yüksekteyse üst üste yığılıp canlı bir kule kurar.

- Kaynak `src/`, derleme `build/build.sh` (three ve esbuild gerekir, `node_modules` buraya bağlanır). `game.js` ve `index.html` derleme çıktısıdır, elle değiştirme; sayfa `page.html`.
- `build/catmesh.mjs` kedi modelini, `build/audio.py` müziği ve ses sayfasını üretir.
- Denemek için: `?dev&lv=5` (bölüm seç), `?dev&lv=5&bot` (kendi oynar), `?lang=tr`.

## Kaynaklar
- Çalgı kayıtları: FluidR3 GM, gleitz/midi-js-soundfonts, CC BY 3.0.
- Kedi, köpek, cam, tahta, alkış, su, rüzgâr kayıtları: ESC-50 listesinde CC0 olarak işaretli freesound.org klipleri (klip adları `build/audio.py` içinde).
- Yazı tipi: Baloo 2, SIL OFL 1.1.
- Modeller, dokular ve besteler bu oyun için kodla yapıldı.
