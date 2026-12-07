# Knight Arena: devir notu (5 Aralık 2026)

## 1. Proje ve çalışma düzeni
- Klasör: `~/FlagGuard`. Oyun tek dosya: `index.html` (three.js). Depo: `erencakmakhtc-art/flag-guard`, GitHub Pages `main` dalından yayınlanır.
- Canlı adres: https://erencakmakhtc-art.github.io/flag-guard/
- **Yayın kuralı:** commit ve push yalnız kullanıcı o mesajda "yayınla" derse yapılır.
- Yerel deneme: `cd ~/FlagGuard && python3 -m http.server 8791 --bind 127.0.0.1`, sonra `http://127.0.0.1:8791/index.html?nolock=1&dbg=1&demo=1&map=<id>&v=<x>` (`demo=1` bot dövüşü, `dbg=1` `window.__fg`).
- Kullanıcıya Türkçe yazılır. Sesleri ben duyamam; kullanıcı kulağıyla değerlendirir, ben yalnız ölçüm yapabilirim.

## 2. Yayınlanmamış yerel değişiklikler (hepsi commit edilmedi)
Canlıdaki sürüm bu oturumdan önceki hâl. Aşağıdakilerin tamamı yalnız bilgisayarda:
- Üç yeni harita ve harita seçici.
- Karakter seslerinin iki kayda indirilmesi.
- Seyirci seslerinin kaldırılması.
- Ses kalabalığı sınırı ve düşen zırh parçalarının susturulması.
- Silahlarda çizik/aşınma dokusu.
- `README.md` (yedinci–onuncu geçiş bölümleri), `sesler.html`, `tools/snd/build.py`, `tools/snd/tts.py` güncellemeleri.

Kullanıcı "yayınla" dediğinde hepsi tek commit olarak gönderilecek.

## 3. Haritalar
- `index.html` içinde `MAPS`, `buildMap(id)`, `world` grubu, `mapTick`.
- Kimlikler: `arena` (eski), `inn` (Köy Han Avlusu), `mill` (Değirmen Meydanı, kanatlar döner), `town` (Kasaba Meydanı).
- Dövüş alanı hepsinde aynı (`ARENA = 24`, dört kapı, içeride engel yok). Dokular canvas ile çizilir, yeni dosya indirilmez.
- Seçim açılış ekranında ve düşme ekranında; `localStorage` anahtarı `ka_map`, `?map=` ile ezilir.
- Tarayıcıda dört harita da açıldı, hata yok, kasabada bot dövüşü 55 FPS.
- Denenmedi: düşme ekranındaki harita düğmeleri ve dövüş ortasında haritanın değişmediği.

## 4. Sesler: kullanıcının kesin kararları
- **Karakter sesi yalnız iki kayıt, alternatifsiz, bizde ve rakipte aynı:** `atk0` (normal insan saldırı sesi) ve `hurt0` ("ah"). Kaynaklar `brian_natk_2`, `brian_nah_1`; ses kalınlaştırılmadı.
- Hamle eforu, zafer narası, kapanma, rakip ölümü, bütün naralar, meydan okuma ve kaptan öfke sesi kalktı. **Geri eklenmeyecek.**
- **Seyirci sesi tamamen kalktı** (alkış ve tribün uğultusu). Geri eklenmeyecek.
- Kılıç, balta, zırh, adım, round ve müzik beğenildi; dokunulmayacak.
- `hurt` seviyesi 0,26. `smp()` içinde kalabalık sınırı var (aynı tür 70 ms içinde tekrar etmez, üst üste binen sesler kısılır, adımlar ilk vazgeçilen).
- Ölen rakipten düşen zırh parçaları ve uzuvlar artık sessiz; yalnız düşen silah bir kez hafifçe tıngırdar.
- `assets/sfx` içinde 78 dosya; `SNDN` tablosu ile dosyalar birebir eşleşiyor.
- ElevenLabs anahtarı `~/.elevenlabs_key` dosyasından okunur, depoya yazılmaz, gösterilmez.

## 5. Doğrulanmamış işler
Son iki turda Chrome eklentisi bağlanmadı; bunlar yalnız sözdizimi ve dosya denetiminden geçti, gözle ya da çalıştırarak bakılmadı:
- Silahlardaki çizik/aşınma dokusu (`WORN`, `worn()`, `gear()` içinde). Seviyesi görülmeden ayarlandı; fazla ya da az olabilir.
- Seyirci sesinin kaldırılmasından sonra oyunun hatasız açıldığı.
- Ses kalabalığı sınırının oyundaki etkisi ve "ah" sesinin yeni seviyesi.

Yeni oturumda ilk iş: oyunu yerelde açıp konsolda hata olmadığına bakmak ve silah dokusunun ekran görüntüsünü almak.

## 6. Açık konular ve bilinen kısıtlar
- Kullanıcı "izler" derken silah üstündeki çizik ve aşınmayı kastetti; havadaki ışık izi değil. Rakip ışık izleri eski hâlinde (yalnız ağır vuruş ve kaptan).
- Kullanıcıdan cevap bekleyen soru: eski `tools/snd/gen.py` silinsin mi?
- `build.py` artık yalnız `atk` ve `hurt` ses tariflerini içeriyor; eski ses tarifleri silindi.
- Kalıcı kurallar: kamera sarsıntısı, ağır çekim, vuruş yazısı/sayı eklemek, elektrik efekti, komik/cüce karakter yok; beğenilen görsel sormadan değiştirilmez.
- Kalıcı not: `~/.claude/projects/-Users-cakmakaliesi/memory/flag-guard.md`.
