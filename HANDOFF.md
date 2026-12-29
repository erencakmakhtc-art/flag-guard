# Absurd Arena: devir notu (11 Aralık 2026)

## 0. ŞU ANKİ DURUM (13 Aralık 2026) — önce bunu oku

Bu dosya oyunu devralan kişi ya da yapay zekâ içindir. Aşağıdaki bölümler (1–17) tarih sırasıyla eklendi; en yenisi en altta (§17). Çelişen yerde **yeni bölüm geçerlidir**.

- **Canlı oyun:** https://erencakmakhtc-art.github.io/flag-guard/ — GitHub Pages `main` dalından yayınlar. 13 Aralık 2026'da `main` bu notun yazıldığı sürüme getirildi; `yeni-dusmanlar-hareketler` dalı aynı yerde.
- **Kaynak:** oyunun tamamı tek dosya, `index.html` (içinde tek `<script type="module">`). three.js `vendor/three/` içinde, modeller `assets/` altında, sesler `assets/sfx/*.m4a`. Derleme adımı yok: dosyayı değiştir, tarayıcıda aç.
- **Yerelde açmak:** depo klasöründe `python3 -m http.server 8765 --bind 127.0.0.1`, sonra http://127.0.0.1:8765/
- **Deneme anahtarları (adres sonuna):** `?nosave` (kayıt tutma), `?dbg=1` (konsolda `window.__fg`), `?nolock` (fareyi kilitleme), `?nosnd`, `?wave=N` (N. bölümden başla), `?cards=a,b,c` (yalnız `nosave` ile, eldeki kartlar), `?mfull` (büyü gücü dolu başlar), `?kind=ad` (bütün rakipler o türden).
- **Sözdizimi denetimi:** `index.html` içindeki modül betiğini bir `.mjs` dosyasına çıkarıp `node --check` ile dene. Tek satırlık kodda `//` yorumu satırın kalanını yutar; `/* */` kullan.
- **Oyunda şu an ne var:** 36 arena (`ARENAS`; 6 eski + 30 yeni, `xq01`–`xq30`), 5. bölümden itibaren her bölümde iki yeni rakip türü (`DUO`, `ladder(w)`), kartlar (`CARDS`; on büyü kartının listesi `KTT.spl`), üç kart yuvası (`SLOTS`), büyüler F ile atılır, Z ve X ile seçilir (`sxCast`, `spList`). Fare vuruşlarının yüzde 5'i FLURRY (yalnız yakında rakip varken), yüzde 25'i ters dönüp vuruş; denemek için `?proc=no|turn|flurry`.
- **Test ekranları:** menüde ve SETTINGS'te CARD TEST (kartları yuvaya koy, o elle dövüş; SPELL sekmesinde on büyü kartı), SETTINGS'te WALK AN ARENA (arena gezintisi; TAB sıradaki arena, T rakip çağırır) ve TEST 2.
- **Yeni sesler (35 adet, `assets/sfx/` içinde, listesi `SNDX`):** 14 Aralık 2026'dan beri oyunun tamamında çalar (kullanıcı "yeni sesler ile birlikte canlıya al" dedi). Eski seslerin yerini alır: karakter sesi, parçalanma, nara ve büyü sesleri. Dosya inene kadar eski ses çalar. Eski seslere dönmek için `sfx()` içindeki `sfxX` çağrısının başına `game.explore &&` koymak yeter.
- **14 Aralık 2026 (canlıda):** kullanıcı naraları beğenmedi ve seslerin robot tarzı olmasını istedi (Transformers'tan ilham, kopya değil). Karakter sesleri `xhurt0-3`, `xatk0-3`, `xcry0-3` robot tarzına çevrildi (`tools/snd/robot.sh`: ses kalınlaştırılır, sabit makine perdesine oturtulur, metalik yankı eklenir; kaynak kayıtlar depoda yok, yalnız bitmiş `.m4a` dosyaları var). Kahramanın narası artık hareketsiz çıkmıyor: `player.cryQ` kuyruğu narayı en çok iki saniye bekletir, kahraman boşa çıkınca `taunt` (kılıç havada) hareketiyle birlikte çalar, boşa çıkmazsa nara atılmaz. Üç yer bu kuyruğu kullanır: üç rakip üst üste düşünce, bölümün son rakibi düşünce (`game.cheer`), arena gezintisinde T ile rakip çağrılınca.
- **14 Aralık 2026 (çalışma dalında, canlıda değil):** `DUO` listesinden derviş, zahit, soytarı ve şifacı (mender) çıkarıldı, yedi ikili kaldı (`KINDS` tanımları duruyor). Ayarlarda WALK AN ARENA satırı gizlendi (`style="display:none"`), CARD TEST ve TEST 2 duruyor. Nara üç hareketten biriyle çıkıyor (`taunt`, `spin`, `rise`; `p.cryI`). Isınmaya karşı: `fpsCap()` 115 Hz üstü ekranlarda her ikinci yenilemede çizer (`?fullfps` kapatır), `LITE.sh` varsayılan açık (gölge haritası iki karede bir, `?lite=0` kapatır), piksel bütçesi 2,2 MP ve 1,5'e kadar ölçekli ekranlarda oran 1 (ayarlarda SHARP eski netliği verir), `crowdShadows` 6'dan fazla savaşçıda yalnız 13 birim yakındakilere gölge attırır. Başkalarının çelik sesleri `nsfx()` üzerinden: tür başına aralık, 16 birimden uzakta yok, dostlarınki 0,4 katı; kahramanın kendi sesleri aynı. Kullanıcının Windows bilgisayarı Intel Iris Xe (dahili kart), 60 Hz: orada kare sınırı devreye girmez, o yüzden dahili kartlarda (`GPU.low`) çizim oranı 0,8, gölge haritası 1024 ve ayarlardaki FAST 0,7 yapıldı.
- **14 Aralık 2026 (çalışma dalında): yeni karakterlerin geliş sırası.** Kullanıcı yeni karakterlerin geç ve parça parça gelmesini istedi ("14. stage gibi", "bazıları 21 gibi", "her ana stage'de"). `ladder(w)`: 1-13. bölümler eski ordu; `NEW0 = 14`'te ilk ikili, her `NEWG = 7` bölümde bir sonraki ikili gelir; iki geliş arasında tek sıradaki bölümler eski ordu, çift sıradakiler o ana kadar gelmiş ikililer (sırayla). `?new0=N` ilk gelişi dener.
- **14 Aralık 2026 (çalışma dalında): yürürken titreme düzeltildi.** Gölge haritasını iki karede bir çizmek (`LITE.sh`) hareket eden herkesin kendi gölgesini bir kare geride bırakıyordu; koşan şövalyenin gövdesinde gölge titriyordu. Artık herkes için kapalı (otomatik açılma da kapalı); yalnız `?lite=1` ile karşılaştırma için açılır. Bu yolu tekrar varsayılan yapma.
- **14 Aralık 2026 (çalışma dalında): uzak savaşçılar gölge atmıyor, gökyüzü resmi küçüldü.** `crowdShadows` artık yalnız şövalyeye en yakın `SHMAX` (4, `?shmax=N`) savaşçıya ve `SHFAR` (9 birim) içindekilere gölge attırıyor; gölge atan 2 birimlik öncelik taşır, gölgeler yanıp sönmez. Gökyüzü `assets/map2/sky_2k.jpg` (aynı fotoğraf, 2048x1024, mipmap yok: ekran kartında 45 MB yerine 8 MB); eski `sky.jpg` depoda duruyor ama kullanılmıyor. 10. bölüm ölçümü (Intel Iris Xe, 14 düşman): karede 404 çizim ve yaklaşık 700 bin üçgen, bunun 343 bini 16 savaşçı, 219 bini gölge geçişi, 94 bini seyirci küreleri. Sıradaki en büyük kazanç uzak savaşçılar için düşük detaylı model.
- **14 Aralık, savaşçılarda üç detay seviyesi (`crowdLod`):** şövalyeye en yakın 4 savaşçı (9 birim içinde) tam model, diğerleri orta kopya (yaklaşık yüzde 28), 17 birimden uzak olanlar hafif kopya (yaklaşık yüzde 8). Kopyalar oyun içinde bir kez, kemiğe göre ayrı kümelenerek yapılır; şövalye ve boss hep tam. `?lod=0` kapatır, `?lod=1` / `?lod=2` herkesi zorlar, `?lodn=N` tam kalan sayısı. Kod testinde 10. bölümde savaşçı üçgeni 301 binden 138 bine indi. Gökyüzü resmi 1024x512 (`sky_1k.jpg`).
- **14 Aralık, seyirciler düz resim:** her seyirci kameraya dönen iki üçgenlik bir kare (`crowdBB`, tek çizim); renkler kıyafet, ten ve saç maskesinden. Gölge `PCFShadowMap`, gölge atan savaşçı 2 + şövalye (`?shmax=N`). `?dbg` ile geç gelen kareler konsola `HITCH` diye yazılıyor. Ölçüm (Windows, Iris Xe, 10. bölüm): uzun karelerde yeni gölgelendirici, resim yüklemesi ya da çöp toplama yok; oyunun kendi işi 5-6 ms, ekran kartı işi ortalama 7-8 ms. Uzun kareler dövüş sürdükçe artıyor, seyirciler gizliyken de. Bölüm geçişinde yeni savaşçıların modelleri yüklenirken iki uzun kare (166 ve 183 ms) var.
- **Bilinen açık işler:** yeni seslerin canlıya alınması (kullanıcı kararı); CrazyGames'e gönderim yapılmadı (kullanıcı "henüz değil" dedi; paket betiği `tools/cg_zip.sh`); tanıtım görselleri ayrı iş.
- **Kullanıcının kuralları (§6'da tamamı):** yalnız yakın dövüş; kamera sarsıntısı, ağır çekim ve vuruş yazısı yok; mevcut kart yazılarına dokunma; menünün kamera açısı değişmez; kullanıcıya Türkçe ve az teknik terimle yaz; `main` dalına yalnız kullanıcı açıkça isteyince yükle.

Yeni oturum önce bunu, sonra kalıcı notu okusun: `~/.claude/projects/-Users-cakmakaliesi/memory/flag-guard.md`.

## 1. Proje ve çalışma düzeni
- Klasör `~/FlagGuard`. Oyun tek dosya: `index.html`. three.js 0.160 artık `vendor/three/` içinde, CDN kullanılmıyor.
- Depo `erencakmakhtc-art/flag-guard`, GitHub Pages `main` dalından yayınlanıyor. Canlı adres: https://erencakmakhtc-art.github.io/flag-guard/
- **Yayın kuralı:** `git push` yalnız kullanıcı o mesajda "yükle" ya da "yayınla" derse yapılır. Yerel commit serbest.
- Yerelde açmak için `cd ~/FlagGuard && python3 -m http.server 8765 --bind 127.0.0.1`, sonra http://127.0.0.1:8765/
- Kullanıcıya Türkçe yazılır, teknik terim az kullanılır.

## 2. GitHub'a gönderilmemiş yerel commit'ler (eskiden yeniye)
`git log --oneline origin/main..HEAD`
| commit | ne |
|---|---|
| 1864a77 | Kart testi: slotlar küçük kart; NEW FOES (sonra kaldırıldı) |
| bc4e268 | **Yeni açılış menüsü**: solda başlık ve butonlar, sağda canlı 3B şövalye ile mor dost |
| b286a87, e29667e | Rakip denemeleri (ikisi de reddedildi) |
| 06c7c00 | Rakip denemeleri tamamen kaldırıldı (revert) |
| 6411fc0 | **Paket açma yenilendi** |
| 0092be6 | **Ayarlar menüsü** ve CrazyGames SDK |
| 7029fee | **CrazyGames hazırlığı** (vendor, tuşlar, safe area, zip betiği) |

**11 Aralık 2026: hepsi GitHub'a yüklendi (92b87bf), canlı sitede hatasız açıldı.**

## 3. Bu oturumda yapılanlar
### Paket açma (`packDeal`, `pkTurn`, `pkFlash`, `pkSpark`, `chapPick`)
- Pakete tıklayınca paket 0,76 sn titriyor, ek yerinden ışık sızıyor, sonra yırtılıyor.
- Yırtılınca beyaz parlama ve kıvılcım çıkıyor, arkada dönen ışınlar beliriyor. Bunların rengi paketteki en iyi kartın rengi.
- Üç kart ters iniyor, oyuncu kartları tek tek çeviriyor. Kart ne kadar nadirse çevirme anı o kadar büyük (ses, kıvılcım, kalkma).
- Çevirilen karta tıklamak onu seçer.
- CSS'te paket kartının sarmalayıcısı `.pkw`. **`.ks` sınıfını kullanma:** o ad slot karolarına ait, çakışınca kartlar 54 piksele eziliyordu.

### Ayarlar (`#setb` butonu, `#setp` paneli; `OPT`, `applyAudio`, `applyQ`, `setDraw`, `setOpen`)
- Ses: ana ses, müzik, efekt ve tümünü sustur. **M** tuşu her yerde sesi açıp kapatıyor.
- Kontroller: fare hassasiyeti 0,3–2,5 ve dikey yönü ters çevirme.
- Görüntü: kalite AUTO / SHARP / FAST (`DR.fix` 0 / dpr≤2 / 1; FAST FXAA'yı zorluyor), FPS göstergesi, tam ekran.
- Ayarlar `localStorage` içinde `ka_opt` anahtarında saklanıyor.
- Ses yolu: efektler `fxB` kazanç düğümüne, oradan `master`'a gidiyor; müzik (`musG`) doğrudan çıkışa gidiyor.

### CrazyGames
- SDK v3 yalnız CrazyGames içinde (referrer veya ancestorOrigins) ya da `?cg=1` ile yükleniyor. GitHub sayfasında hiç yüklenmiyor.
- `SDK.game.settings.muteAudio` açıksa oyun tamamen susuyor (`CG.mute`) ve ayarlarda bir not çıkıyor.
- `loadingStart` ve `loadingStop` modeller yüklenirken çağrılıyor.
- `gameplayStart` ve `gameplayStop` 300 ms'de bir durum kontrolüyle çağrılıyor. Menü, duraklatma, kart ekranı ve ölüm "durdu" sayılıyor.
- Space, ok tuşları, Tab ve Backspace sayfayı kaydırmıyor; ctrl ile tekerlek sayfayı yakınlaştırmıyor; sağ tık menüsü kapalı.
- Sekme gizlenince ses duruyor (`AC.suspend`).
- HUD safe area kenar boşluklarına göre içeride duruyor (`viewport-fit=cover`).
- Dış istek yalnız CrazyGames SDK'sına gidiyor. Fontlar ve three.js oyunla birlikte geliyor.
- **Yükleme zip'i:** `sh tools/cg_zip.sh` → `dist/absurd-arena-crazygames.zip` (≈6 MB, 101 dosya; `dist/` git'e girmiyor). Zip boş bir klasörde açılıp denendi: çalışıyor, yalnız kendi dosyalarını yüklüyor.

## 4. Hata taraması (11 Aralık 2026)
- **Bot oyunu (`?demo=1`, 240 sn):** 12. dalgaya geldi, 0 hata.
  - JS belleği 44–76 MB arasında gidip geliyor, artış eğilimi yok.
  - Geometri sayısı dalgalarla 180–257 arasında oynuyor, dinlenme anlarında düşüyor. Sızıntı yok.
  - Çizim çağrısı 180–530.
- **Akış testi:** başla → öl → tekrar → kart ekranı (paket, çevir, seç) → devam → keşif (`forest`) → çık. 0 hata.
- Ayarlar paneli ve `?cg=1` ile SDK yüklemesi: 0 hata.
- **Denenmedi:** gerçek CrazyGames sayfasında SDK'nın `crazygames` ortamı (yerelde `local` döndü), mobil ve dokunmatik (oyun fare/klavye istiyor), gerçek fareyle pointer lock.

## 5. Kullanıcıdan beklenen kararlar
1. **Kartlar ne kadar geçerli olsun?** Önerim:
   - Kartlar bir tırmanış boyunca geçerli olsun.
   - Her arenada (8 bölüm) bir paket açılsın.
   - Slotlar doluysa (5) yeni kartla eskisinden biri değiştirilsin.
   - Ölünce kartlar sıfırlansın; istenirse kalıcı bir koleksiyon da olabilir.

   Kullanıcı "düşüneceğim" dedi. **Kararını vermeden uygulama.**
2. **Menü için önerilen fikirler** (henüz seçilmedi): TR/EN dil seçeneği, tuşları değiştirme, istatistik sayfası, kart koleksiyonu (bulunmayanlar "?" olarak), erişilebilirlik, zorluk seçimi, ilerlemeyi sıfırlama, nasıl oynanır sayfası.
3. **CrazyGames'e yükleme:** zip hazır. Hesap ve form işlerini kullanıcı yapacak (kapak görseli, açıklama, kategori).

## 6. Kalıcı kurallar (kullanıcının kararları)
- Yalnız yakın dövüş: kılıç ve balta. Hazine, taret, ateşli silah, boğa, fırlatma yok.
- Şunlar hiç olmayacak: kamera sarsıntısı, ağır çekim, vuruş yazısı veya sayısı, elektrik efekti, bağırış ve nara sesleri, seyirci sesi, bacak IK, ayak izi.
- Karakter sesi yalnız iki kayıt: `atk0` ve `hurt0`.
- **Kart yazılarına dokunma.** `CARDS` içeriği, yazı biçimi ve `#chap h1` başlığı değişmez.
- Beğenilen görseli sormadan değiştirme. Yeni tasarım önce örnek olarak gösterilir.
- Yeni ekranlar "CARD TEST" çizgisinde olur: `.qbg` lacivert arka plan, `--qfont` yazı tipi, `.qbt` / `.qsq` butonlar.
- Yeni dosya veya görsel indirme yok. Her şey kodla, CSS ile ya da SVG ile çizilir.
- Rakip denemeleri reddedildi: önce zırhlı renk varyantları ("hep aynı ekip"), sonra iskelet, golem ve hayalet. Yeni rakip istenirse silüeti tamamen farklı olmalı ve önce sorulmalı.
- Büyük değişiklikten önce yedek alınır: `~/FlagGuard-yedek/index_<tarih>_<konu>_oncesi.html`.
- Tek satırlık kodda `//` yorumu satırın geri kalanını yutar. Yorumu `/* */` ile yaz.

## 7. Test araçları
- Adres parametreleri:
  - `?dbg=1` → `window.__fg` (game, player, enemies, renderer, die, chapOpen, explore, leaveExplore…)
  - `?nolock=1` → fare kilidi olmadan çalışır
  - `?demo=1` → bot oynar
  - `?nosave` → kayıt tutulmaz
  - `?cg=1` → CrazyGames SDK'sını zorla yükler
  - `?wave=N`, `?cards=a,b`
- Tarayıcı önbelleği eski sayfayı verebilir; adrese `&v=<zaman>` ekle.
- Başsız Chrome ve CDP betikleri geçici klasörde duruyordu (`cdpbig.mjs` 2240×1028, `soak.mjs`, `flow.mjs`, `set.mjs`, `pk.mjs`). Geçici klasör silinmiş olabilir; gerekirse yeniden yaz.
- **Testten sonra tarayıcıyı mutlaka kapat**, hata olsa bile: `pkill -f remote-debugging-port=93`.
- Ekran görüntüsü alınan testte kare süresi ölçme; görüntü almak takılmaya yol açıyor.
- Kayıt anahtarları: `knight-arena-climb-1` (tırmanış ilerlemesi), `ka_opt` (ayarlar).

## 8. Sonradan eklenenler (11 Aralık 2026, yayında: de750e4)
- **Menü arka planı:** arkada boş arena, kamera yavaşça çevresinde dönüyor (`MENU.spin/rad/hgt/look`; adres `?mspin= ?mrad= ?mhgt= ?mlook= ?mveil=`, eski düz arka plan `?menuflat`). Kullanıcı kamera açısını beğendi: **açıyı değiştirme.** Arena `drawWorld(cam)` ile oyunun kendi çizim yolundan geçmeli; yoksa sis ve renk bozuluyor.
- **CLICK TO PLAY:** altın ışıltı (`#startw` sarmalayıcısında drop-shadow, düğmenin eğik kırpması gölgeyi keser) ve üstünden geçen parıltı.
- **Portal geçişi (`warp()`):** menünün kopyası ortadaki mavi portala dönerek çekiliyor, parlama, portal açılıp arena görünüyor (1,3 sn). Oyun tıklamada hemen başlıyor (fare kilidi aynı tıklamada alınmalı). Testte kare yakalamak için `?wkeep`.
- **Dostlar artık mavi:** zırh bizimkiyle aynı, sorguç açık mavi ve hafif parlıyor (`plumeGlow`); rozet, can çubuğu, portal ve silah çizgileri de mavi. Mor yalnız oyuncunun kendi özel hareketinde (purple whirl) kaldı.

## 9. Beş yeni düşman ve beş yeni özel hareket (12 Aralık 2026, dal: `yeni-dusmanlar-hareketler`, yayında değil)
- **Nerede denenir:** AYARLAR > **TEST 3**. Arena gezintisinin aynısı (`explore(id, true)`, `game.t3`), ama düşmanlar kukla değil, sırayla saldırıyor (`t3Tok`); şövalye yine ölmez. `1-5` hareket seçer, `F` yapar, `6-0` tek düşman çağırır, `T` beşini birden (`t3Call`). Sol paneli `sxBuild()` kurar; liste `sxList()` (`SXN2` ya da eski `SXN`). Eski arena gezintisi ve 14 hareket aynen duruyor.
- **Düşmanlar (`KINDS`, hepsi oyunun kendi zırh iskeleti; yeni parçalar `makeRig` içinde `crest`, `tabard/apron/sash`, `mantle`, `banner`, `tower`, `left`):** `pike` PIKE GUARD (uzun baltalı mızrak, uzaktan düz hat hücumu, ıskalarsa açık kalır), `bulwark` BULWARK (kule kalkan hep önde; ağır vuruş, tekme ya da alttan vuruş açar), `twin` TWIN FANG (çift pala, dört vuruşluk seri, sonra soluklanır), `headsman` HEADSMAN (dev satır, ağır iniş yeri sarsar), `herald` WAR HERALD (sancak; 9-11 saniyede bir çevresindekileri hızlandırır). Davranışlar `foeSig()` içinde, `K.sig` ile. Kart testinde NEW FOES altında da varlar (`FOES`, `EM`, `TINT`). Tırmanışa konmadılar.
- **Hareketler (`SX`, ışıkları `SXR.y`, temizliği `sxYClear`):** `vortex` (çeker, patlar; `sxVortex`), `colossus` (yedi metrelik ışık kılıç, tam tur), `ember` (ateş yelpazesi, yakar), `rampart` (ışık duvarı önündekileri sürükler; `sxWall`), `storm` (işaret edilen yere kesik fırtınası; `sxStorm`).
- **İkinci geçiş (aynı gün, Eren "karakterleri biraz daha geliştir" dedi):** görünüş zenginleşti, iki küçük davranış eklendi. PIKE GUARD: mavi etek şeridi altın kenarlı ve armalı (`tabTrim`), baltanın altında mavi püskül. BULWARK: kalkanın çevresi bronz, haç, taş ve perçin; miğferde ibik; bakır süs, dikenli omuzluk; canı beşte ikinin altına inince kalkanı atar, hızlanır, artık siper almaz (`E.noWall`, kendi `E.K` kopyası). TWIN FANG: uzun altın sorguç, boyunda siyah atkı (`scarf`, uçları koşarken savrulur). HEADSMAN: kızıl kukuleta ve pelerin, tek dikenli omuzluk (`padOne`), geniş deri önlük. WAR HERALD: sancakta güneş arması, saçak ve şeritler, kırmızı etek; arma, hızlandırma sürerken parlar (`R.glow`).
- **Denenen:** mantık Node'da kare kare (iki geçiş de). İlk geçişin görünüşü ve hareketleri Eren'in Mac'indeki Chrome'da oyunun içinde görüldü. İkinci geçişin görünüşü yalnızca yazılım çizicisiyle kontrol edildi (Chrome o sırada bağlı değildi). Denenmeyen: ikinci geçişin gerçek tarayıcıdaki görüntüsü, uzun oyunda kare hızı, telefon.

## 10. TEST 3'te yeni kılıç seti, beş saldırı skill'i ve yeni kart tasarımı (12 Aralık 2026, aynı dal, yayında değil)
Eren'in isteği: "test ortamındaki adamımın kılıç hareketlerine yenisini ekle, sadece yeni hareketleri kullanalım; yeni skiller ekleyelim, onlar büyü değil saldırı hareketi olsun; kartları elden geçir, ikonları ve şekli çok kötü".
- **Yeni kılıç seti (yalnız TEST 3):** `MV3` tablosu; `moveOf(F, kind, o)` oyuncu için TEST 3'te `MV3`'ü, başka her yerde eski `MOVES`'u verir (büyüler `mv0` ile eski hareketlerini korur). Beşli seri (`c2` @1.00, `c2` @1.59, `c3`, `atkD`, `c1`), ağır vuruş (`rise` = `atkD` klibinin tersi, yukarı kesiş), koşu saldırıları (`leap`, `runup`, `slide`), karşı vuruş (`rip`), `C` basılı yüklü vuruş. Bıçağı yana kaçan savuruşlara `yawOff` verildi.
- **Beş saldırı skill'i (`SXN3`, `phys: true`, ışık yok; gerçek çelik: `skSwing`, `skCut`, `SKM`):** `breaker` LINE BREAKER (uzun hamle), `wheel` IRON WHEEL (sıçrayıp dönerek kesiş), `splitter` HELM SPLITTER (yüksek sıçrayış, tepeden vuruş), `flurry` FLURRY (beş hızlı kesik ve tekme), `skybreak` SKY BREAKER (omuz, havaya kaldıran kesik, yere çakan kesik). TEST 3 tuşları: `1-5` skill, `V B N Y U` büyü, `6-0` düşman, `T` beşi birden, `F` kullan (`T3KEY`, `SXL3`).
- **Yeni kart (altıncı geçiş):** kartın yüzü ve arkası artık tek SVG çizim; `kArt(nadirlik, renk, amblem, no, arka)` çizer, renkler `KP`, dış hat ve içe çekilmiş halleri `KS`, CSS'teki `--cut` aynı dış hattın yüzdeli hali. Şekil: üstte nadirlik yazısı için çıkıntı, altta taşlar için sarkıt, alt köşeler kalkan gibi kırık; içinde madalyon, kırlangıç kuyruklu isim bandı; nadir ve epik kartta madalyonun iki yanında kanatlar. **Kart yazıları, yazı tipi ve boyutları aynı** (`.qr`, `.qn`, `.qd`, `.qh` yalnız yer değiştirdi). `.qf`, `.qpt`, `.qi`, `.em`, `.qt2`, `.qbb` ve `LO` kalktı.
- **Amblemler (`EM`):** artık parça listesi `[tür, yol, çizgi kalınlığı, dönüşüm]`; `emSvg(anahtar, metal, renk, sap, koyu, kontur)` çizer (küçük harf dolgu, büyük harf çizgi: m metal, a kartın rengi, w sap, d koyu, h yumuşak ışık, g parlama, s gölge). 17 kart, 10 düşman, kart arkası (`crest`) ve TEST 3'ün 10 hareketi (`breaker` … `bstorm`) yeniden çizildi. TEST 3 panelinde her satır kendi ikonunu gösterir, tuşu köşesinde (`#sxp li i.ic`); eski 14 hareketin paneli harfli kaldı.
- **Denenen:** Node'da kare kare: yeni kılıç setinin her vuruşu hedefi buluyor, beş skill kuklalara ve canlı düşmanlara karşı, eski testlerin hepsi (TEST 3, beş büyü, yeni düşmanlar, arena dalgası, kalkanlı devin ikinci aşaması), TEST 3 dışında eski kılıç setinin kullanıldığı, 27 kartın oyunun kendi `cardEl` koduyla hatasız kurulduğu ve gradyan adlarının çakışmadığı. Kart çizimleri oyunun ürettiği SVG'den resvg ile resme çevrilip gözle kontrol edildi.
- **Denenmeyen:** bu üçüncü geçişin hiçbiri gerçek tarayıcıda görülmedi (Chrome bağlı değildi): kartın üstündeki HTML yazıların yeni şekle oturuşu, paket açma ve çevirme animasyonu, TEST 3 panelinin yeni ikonlarla yüksekliği, `V B N Y U` tuşları, kare hızı, telefon.

## 11. TEST 3'te ikinci kılıç seti, altı saldırı skill'i ve altı darbe alma hareketi (12 Aralık 2026, aynı dal, yayında değil)

Kullanıcının isteği: "yeni kılıçlar, yeni skiller eklemeye devam et, 6 farklı" ve "rakibin hasar alma şekline de yeni hareketler ekle". "Yeni kılıçlar" **yeni kılıç vuruşu** olarak okundu (yeni silah değil). Hepsi yalnız TEST 3'te (`game.t3`); arena, köy ve gezinti aynı. `main` değişmedi.

- **Altı yeni kılıç vuruşu:** kayıtlardaki savuruşların tersten oynatılanı (`REVC`: `hr`←atkH, `br`←atkB, `lr`←low, `cr3`←c3, `cr1`←c1, `sr`←spin). `MV3`'te `b1`–`b5` ikinci bir beşli seri, `spinB` ikinci ağır vuruş. Tıklamada iki seri sırayla gelir (`p.runN`, `t3k`), ağır vuruşta iki ağır vuruş sırayla (`p.hvN`).
- **Altı saldırı skill'i (`SXN4`, `phys: true`):** `chain` CHAIN RUSH (düşmandan düşmana dört geçiş), `cyclone` CYCLONE (yürüyerek üç dönüş), `cross` CROSS CUT (çapraz iniş, çapraz yükseliş), `sweep` LEG SWEEP (bacakları biçer, sonra tepeden vurur), `feint` FALSE RETREAT (geri sıçrar, sonra içlerinden geçer), `ram` IRON SHOULDER (birini omuzlayıp ötekilerin içinden sürer). `SKM`'ye yedi yeni kesik eklendi (`h w v t x y l`). Tuşlar: `1-5` ve `I J K L O P` skill, `V B N Y U` büyü (`T3KEY`, `SXP3`, `SXL3`).
- **Panel:** `#sxp.t3` iki sütun, 322px; isim altındaki açıklama satırı kalktı, seçili hareketin adı ve açıklaması alttaki `.inf` satırında (`sxHud` doldurur). `EM`'ye altı amblem eklendi (`chain` … `ram`).
- **Altı darbe alma hareketi (`RXT`, `rxSet`, `rxPick`, `rxPose`, `rxEnd`; `strike0` içinden, yalnız `game.t3`):** `spin` (yandan ağır vuruşta kendi etrafında tam tur), `knee` (tepeden ağır vuruşta dizlerinin üstüne çöker; `R.ik.kn` kalçayı indirir), `reel` (önden ağır vuruşta ve tekmede üç adım geri sendeler), `trip` (bacağa vuruşta bacağı kayar), `lift` (havaya fırlatılınca sırtı gerilir, çömelerek iner), `daze` (başa gelen ya da sıyıran hafif vuruşta baş savrulur; `R.nk`). Ağır düşmanlar (`poise`) yalnız `knee` ve `daze` alır. Hafif tepkiler sersemleme süresini uzatmaz. Sparta tekmesi ve eski `react` / `flinch` aynı.
- **Denenen:** Node'da kare kare: iki serinin on vuruşu ve iki ağır vuruş hedefi buluyor; altı skill kuklalara karşı (tek düşman, çok düşman, düşmansız, ağır düşman); altı tepki her düşman türünde, tepki bitince gövde eski duruşuna dönüyor; eski testlerin hepsi; TEST 3 dışında eski kılıç seti ve eski tepkiler. Skill ve tepki kareleri resme çevrilip gözle bakıldı.
- **Denenmeyen:** bu dördüncü geçişin hiçbiri gerçek tarayıcıda görülmedi (Chrome bağlı değildi): panelin iki sütunlu hali (yalnız çizimi yapıldı), `I J K L O P` tuşları, tepkilerin akıcılığı ve kare hızı, telefon. Sabit duran kuklada hafif vuruşların çoğu "sıyırma" sayılıyor; canlı dövüşte tepkilerin ne sıklıkta çıktığı görülmedi.

## 12. TEST 3'te otuz yeni büyü, kartsız (12 Aralık 2026, aynı dal, yayında değil)

Kullanıcının isteği: "30 yeni büyü skill yapabilir misin. Kartlarını yapma ama şimdilik, onu sonra en son ben söyledikten sonra yaparsın." **Kart ve amblem yapılmadı; kullanıcı söyleyene kadar yapma.** Hepsi yalnız TEST 3'te (`game.t3`); arena, köy, gezinti ve 27 kart aynı. `main` değişmedi.

- **Liste (`SXN5`, `SXL3`'ün sonunda, sıra 16-45):** ateş `fireball`, `firewall`, `pyre`, `phoenix`, `cinder`; buz `frostnova`, `icelance`, `blizzard`, `frostarmor`; toprak `quake`, `spikes`, `thorns`, `boulder`, `sandstorm`; rüzgâr ve güç `gale`, `tornado`, `levitate`, `weight`, `blink`; ışık `sunbeam`, `prism`, `mend`, `consecrate`; gölge `tar`, `drain`, `curse` (WEAKNESS), `fear` (TERROR), `swap`, `shrink`, `mines`. Her birinin ne yaptığı kodda, kendi satırının üstündeki açıklamada.
- **Nasıl kullanılır:** kendi tuşları yok. `Z` / `X` ile seçilir (TEST 3'te basılı tutulunca liste akar), `F` ile yapılır; fare serbestken panelden tıklanır. Panelde "30 NEW SPELLS" başlığı altında üç sütun, yalnız renk noktası ve ad (`ol.z3`). Panel ekrana sığmazsa kendi içinde kayar ve seçili satır görünür kalır.
- **Ortak parçalar (`sxCast`'in hemen üstünde):** `zT` havuzdan şekil alır (havuz boşsa `ZNIL` döner, büyü yine çalışır), `zW` arenada duran etki (bitince ya da `sxClear`'da şekillerini geri verir, `end` ile düşmana verdiği durumu geri alır), `zSp` olağan büyü kalıbı (öndeki düşmana dön, hareket, bir an sonra bırak), `zBolt` uçan top, `zBoom` patlama, `zSlow` yavaşlatma, `zFreeze`, `zBurn`, `zHold`. Şekiller `SXR.z` (`orb`, `blade`, `spike`, `rock`, `pool`, `dark`, `beam`, `ring`, `fun`, `bird`); temizlik `sxZClear`.
- **Kurallara uyum:** kamera sarsıntısı, ağır çekim, ekrana yazı, elektrik ya da yıldırım, bağırış ve seyirci sesi yok; indirilen dosya yok. `quake` kamerayı sarsmaz.
- **Denenen:** Node'da kare kare: otuzu da kuklalara ve canlı yeni düşmanlara karşı (hata yok, sayı bozulması yok, şekil sızıntısı yok); bitince düşmanın boyu, kilidi ve yüksekliği eski haline dönüyor; ortasında `sxClear` her şeyi temizliyor; düşmansız ve duvar dibinde; `tar` ve `shrink` yavaşlatıyor, `fear` kaçırıyor, `curse` vuruşu ağırlaştırıyor, `frostarmor` yaklaşanı donduruyor. Her büyünün beş karesi yazılım çizicisiyle resme çevrilip bakıldı. Eski testlerin hepsi geçti.
- **Sonradan gerçek tarayıcıda denendi (Mac, Chrome, 12 Aralık):** otuz büyü tek tek yapıldı, hata çıkmadı, oyun saniyede 60 kare aktı; panel listesi ve `Z` / `X` basılı tutma çalışıyor. **Hâlâ denenmeyen:** telefon. `mend`, `consecrate` ve `drain`'in can vermesi TEST 3'te görünmez, çünkü şövalyenin canı orada hep dolu tutulur.

## 13. TEST 3'te on yeni karakter, otuz test arenası ve hızlandırma (12 Aralık 2026, aynı dal, yayında değil)

Kullanıcının isteği: "10 farklı karakter 30 farklı arena ekle işin bitince yine test alanına. [...] bütün yeni eklediklerini kontrol et [...] oyunun takılmasını istemiyorum oyunun girişinden itibaren test yap. Oyunu optimize edebileceğin noktalarda optimize et." Hepsi yalnız TEST 3'te; tırmanış, altı gerçek arena ve 27 kart aynı. `main` değişmedi.

- **On karakter (`T4K`, `T4N`, `KINDS.ronin` … `KINDS.warden`):** ronin, duelist, berserker, crusher, dervish, mender, zealot, hoplite, jester, warden. Her birinin kendi silahı ve bir özel hamlesi var. TEST 3'te `ENTER` sıradakini, `BACKSPACE` onunu birden çağırır (ringde duranlar önce düşer, çünkü ring en çok on kişi alır; rakipler hâlâ gelirken basılırsa bir şey yapmaz); panelde "10 NEW CHARACTERS" listesinden tıklanır. Tırmanışta hiçbiri yok.
- **Otuz arena (`REG.xq01` … `REG.xq30`, `x: true`):** `X(name, sub, renkler, amblem, look, wx, d, o)` ile tanımlı; `DRESSX()` parça listesini (`TH.d`) `XOP` işlemleri ve `SCK` serpme türleriyle kurar. `ARENAS` yalnız altı gerçek arenayı sayar (`!REG[k].x`), `XQS` otuz test arenasını. TEST 3'te `TAB` sıradakine, `SHIFT+TAB` öncekine geçer (`t3Land`, olağan arena geçişiyle); Ayarlar'da "30 TEST ARENAS" satırı (`setxq` + `setxgo`) seçileni TEST 3'te açar. Test arenasından çıkınca önbelleği boşaltılır. Üçgen sayıları 249-375 bin (gerçek arenalar 239-352 bin), her arenada iki ışık.
- **Hızlandırma:** açılıştaki ısıtma artık bir fonksiyon (`warmUp(keys, base)`). On beş test düşmanı (`WARM.lazy`) açılışta değil, ilk istendiklerinde ısıtılır: TEST 3'e girişte hepsi (`warmLazy` `explore` içinde), başka yoldan gelirse (kart testi, `?kind=`) `spawnEnemy` yalnız o türü ısıtır. Açılıştaki uzun iş Mac Chrome'da yaklaşık 870-970 ms'den 750-780 ms'ye indi (yayındaki sürüm 710 ms). TEST 3 paneli kısa ekranda üç sütunlu ve geniş (`@media (max-height: 1010px)` ve altı), alttaki yardım yazısı artık kesilmiyor.
- **Ölçülen ve dokunulmayanlar (yayındaki sürümde de aynı):** START'a basıldığı an tek bir ~120 ms kare (menü geçişi `warp()`: ekranda o sırada donuk menü resmi var); bölüm 8'den 9'a arena değişirken yeni arenanın kurulduğu tek kare (~150 ms, geçiş girdabının başında); kart masası açılırken bir duraksama. Kare başına 4-30 küçük doku yüklemesi kemik dokularıdır (three.js'in olağan işi).
- **Denenen:** Node'da 18 eski test dosyası + arena (`tail_a1`, `tail_a3`) ve ısıtma (`tail_w1`) testleri, hepsi hatasız. Mac Chrome'da: menü, girişten ilk dört bölüm, bölüm 7-9 (kart masası ve arena değişimi dahil), arena gezintisi (TEST 2), TEST 3 girişi, on karakterin çağrılması, otuz arenanın kurulması; konsolda hata yok, dövüşte 60 kare.
- **Denenmeyen:** telefon; otuz arenanın her birinde uzun dövüş (her biri kuruldu ve birkaçında dövüşüldü); arenaların görünüşü tek tek gözle yalnız yazılım çizimiyle ve birkaç gerçek ekran görüntüsüyle kontrol edildi.

## 14. Bütün oyunun denenmesi, hızlandırma ve CrazyGames hazırlığı (12-13 Aralık 2026, aynı dal, yayında değil)

Kullanıcının isteği: "Tüm oyunu test et yapabileceğin optimizasyonları yap ve crazy games için canlıya hazır hale getir performans odaklı çalış". CrazyGames'e yüklemek ve formları doldurmak kullanıcının işi; `main`'e bir şey gitmedi.

- **Sahne yürüyüşü:** görünmeyen parçalar matris yürüyüşüne girmiyor (`?fullwalk` eski yürüyüşü geri getirir). Siperlik ve çok küçük parçalar gölge düşürmüyor.
- **Yavaş işlemci (`LITE`, `cpuLite`):** gölgeler yarı hızda yenilenir. `?lite=1` zorla açar, `?lite=0` kapatır.
- **Bölüm başındaki takılma:** sıradaki bölümün rakipleri dinlenme sırasında birer birer önceden kurulur (`PRE`, `preStep`, `foeBody`; `?nopre` kapatır). `spawnEnemy` havuzda o türden gövde varsa onu alır. `PRE.pool` içindekiler görünmezdir.
- **Bir savaşçının kurulması yarı sürede:** zırh birleşimi görünüş başına bir kez yapılır (`ARMG`, en çok 80 anahtar; `?noarmc` kapatır); her kopya kendi `index` kopyasını alır çünkü `unArm` üçgenleri orada katlar. `makeRig` içindeki küçük şekiller ortaktır (`GQ`, `GQC`; `userData.keep` olan geometriyi `freeOwn` atmaz). `skinArmor` artık parçaları geometriye göre değil mesh'e göre tutar (`e.o`). `mergeG` dizilerden doğrudan okur.
- **Ölçüm (Mac Chrome, 14 ölümsüz rakip, 10. bölüm):** kare başına iş 12,5 ms → 10 ms; yavaş işlemci kipinde 8,5 ms. Savaşçı kurma: soldier 4,1 → 2,1 ms, captain 5,8 → 2,0 ms. Sakin makinede 7. bölümden 9. bölüme: saniyede 60 kare, 25 ms'yi aşan kareler yalnız START anı (~117 ms) ve arena değişimi (~85 ms); bölüm başında uzun kare yok (önce art arda on kare 26-48 ms idi).
- **Görünüş değişmedi:** 22 türün geometri özeti (renkli ve renksiz) öncesiyle birebir aynı (`tail_gh`).
- **CrazyGames:** adres `crazygames` içeriyorsa da SDK yüklenir (çerçevenin kendi adresi). Orada ayarlardaki FULL SCREEN satırı gizli (kendi tam ekran düğmesi yasak). Dar çerçevede (≤ 1300 px) üstteki bölüm şeridi daha az bölüm gösterir, ≤ 1001 px'te yalnız dövüşülen bölüm kalır: can çubuklarının ve dostlar listesinin altına girmez. Menüde ≤ 900 px'te bölüm çizgisinde yalnız bulunulan bölümün adı yazar. Geniş ekranda görünüş aynı.
- **Zip:** `sh tools/cg_zip.sh` → `dist/absurd-arena-crazygames.zip` (≈6 MB, 101 dosya). Oyun yalnız `index.html`, `assets/`, `vendor/` altından dosya yüklüyor (Chrome'da kaynak listesiyle doğrulandı).
- **Denenen:** Node'da 23 test dosyası hatasız. Mac Chrome'da: menü, 3-9. bölümler (18 rakipli bölüm, kart masası, arena değişimi), ölüm ve FIGHT AGAIN, ayarlar, CARD TEST, TEST 2, TEST 3 (on karakter, arena değişimi), arena gezintisi, 30 arena GO, `?lite=1`, `?cg=1`; 821×462 çerçevede menü, ayarlar, dövüş, kart masası, ölüm ekranı; şerit 821-1456 px arasında sekiz genişlikte ölçüldü.
- **Denenmeyen:** CrazyGames'in kendi sayfası ve önizleme aracı (hesap ister), Chromebook ya da zayıf bilgisayar, telefon.
- **Kullanıcının kararı (13 Aralık 2026):** CrazyGames'te test bölümleri (menüdeki CARD TEST, ayarlardaki TEST 2, TEST 3, 30 TEST ARENAS, arena gezintisi) açık kalacak ("Açık kalsın"). Gizlenmedi; zip olduğu gibi.
- **Kullanıcı CrazyGames'e henüz göndermiyor (13 Aralık 2026):** önce kendisi deneyecek. Yükleme zaten onun işi.
- **Test arenalarında silah yıpranmaz (13 Aralık 2026):** kullanıcı "büyüleri kullanamıyorum, elimde silah da kalmıyor" dedi. Sebep: büyünün ateşi büyü bittikten sonra da vurmaya devam ediyor, her vuruş `wear()` ile kılıcı yıpratıyordu; iki üç büyüden sonra kılıç kırılıyor, eli boşken de F hiçbir şey yapmıyor (`!p.un`), test arenalarında silah göstergesi de gizli. Artık `wear()` `game.explore` iken hiç çalışmaz; asıl oyunda yıpranma aynı. "30 NEW SPELLS" başlığına `Z X CHOOSE · F CAST` ipucu eklendi. Node'da 46 hareket iki tur atıldı, kılıç elde kaldı.

## 15. Hızlandırma, vuruş zamanı ve darbe denemesi (13 Aralık 2026, aynı dal, yayında değil)
Kullanıcının isteği: "gerçek bir optimize çalışması yap, yeter ki oyun takılmasın; yeni karakterleri kare kare test et; düzgün kılıç darbeler ve hasar darbeleri görünsün".
- **Canlı sürümün yükleme ve giriş düzeltmeleri bu dala taşındı** (`canli-hizlandirma` dalındakilerle aynı): önceden pişirilmiş kapı halkaları, `modulepreload`/`preload` satırları, seslerin modellerden sonra indirilmesi, `WAR.dur` döngüsü, sıradaki bölümün düşmanlarını önceden kurma beklemesi.
- **İskelet hesabı hafifletildi:** `wmB`, `wqB`, `rotWB`, `solveLeg` hızlı yolu, `legIK`, `R.fch`, `_LT`. Bacak IK'sı için bütün iskeletin dünya matrisi yeniden hesaplanmıyor, yalnız gereken kemik zinciri hesaplanıyor. Duruşlar bit bit aynı (tohumlu koşuda duruş sağlaması eski ve yeni kodda eşit).
- **`mixStep(m, dt)`** `R.mixer.update(dt)` yerine geçti: yalnız ağırlığı olan klipler (`R.hot`) işleniyor. Duruşlar yine bit bit aynı. İkisi birlikte oyunun kare başına mantık işini Node'da 1,34-1,39 ms'den 0,91-1,00 ms'ye indirdi (14 rakipli sahne).
- **Rakibin vuruşu kılıcı bekler (`lateArc`):** `peakHit` animasyon karıştırıcısının içinden çağrıldığı için kemikler bir önceki karenin duruşundadır; ayrıca "yay" kuralı kısa silahlarda (balta, orak) hasarı kılıç değmeden 3-5 kare önce işletiyordu. Artık oyuncu olmayan bir dövüşçünün tekme dışındaki vuruşunda, tepe anında çelik hedefe değmiyorsa (`bd >= T.r + 0.16 + F.hw`) vuruş `a.lt` haritasına yazılır ve `sweep` içinde `lateArc` ile kılıç değdiği, uzaklaşmaya başladığı ya da kesiş bittiği karede işler. Iskalama kuralları aynı (menzil, açı). Tekmeler ve kalkan darbesi eskisi gibi.
- **Değişen vuruş dizileri (`seq`):** derviş `['cr']` → `[2]` (glaive şövalyenin başının üstünden geçiyordu) ve `['sr']` → `[4]` (glaive 0,85 m kuma giriyordu); mızraklı muhafız `[3]` → `['lr']` (teber 1,2 m kuma giriyordu); cellat `['spin']` → `['hr']` (satır 0,6 m kuma giriyordu). Uzun silahlarda kuma giren klipler: 3 (`atkB`), `br`, `spin`, `sr`. Temiz olanlar: 1, 2, 4, `hr`, `lr`, `low`, `od`.
- **Ölçüm (doğal tempoda, karakter başına 4500-5000 kare):** on beş karakterin bütün kılıç vuruşları çelik teması ile işliyor (`sweep`), yay ile işleyen vuruş yok, hasar anında çelik en çok 0,70 m; hiçbir kesişte çelik hedefin 0,45 m'sinden uzak kalmıyor. Yay ile işleyenler yalnız tekmeler (soytarı, çift kılıçlı) ve kalkanlı devin kalkan darbesi.
- **Darbe alma:** on beş karakterde altı tepki (`spin`, `knee`, `reel`, `trip`, `lift`, `daze`) zorla çalıştırıldı ve şövalyenin altı vuruşu (1-5, spin) rakip sabitlenerek denendi: 90 vuruşun 90'ı tuttu, bütün tepkiler bitti, NaN yok, duruş sıfıra döndü, ayak en çok 0,08 m yerin altında. Vuruş karesinde baş 0,4-0,5 m geriye atıyor; bu `reactL` klibinin bilerek anında girmesi (darbe duygusu), hata değil; sonrası yumuşak.
- **Bırakılanlar:** tokmakçının tokmağı `br`, `spin` ve 3'te 0,2-0,3 m kuma gömülüyor (ağır tokmak yere çarpıyor gibi durduğu için bırakıldı); düellocu, koruyucu, sancaktar, ronin 0,1-0,2 m.
- **Denenen:** Node'da 23 test dosyası ve yukarıdaki ölçümler. Mac Chrome'a bu turda ulaşılamadı; resimler test çizimi.

## 16. Test arenalarında yay ve ok (13 Aralık 2026, aynı dal, yayında değil)
Kullanıcının isteği: "Test ortamındaki karaktere yeni silah olarak ok ekler misin, duvarda asılı olsun, bir deneyeyim. İyi bir ok atma deneyimi olsun".
- **Bu, §6'daki "Yalnız yakın dövüş" kuralının kullanıcının kendi isteğiyle yapılmış tek istisnasıdır ve yalnız test arenalarındadır** (`game.explore`). Asıl oyunda yay yok: `HOT7`'ye, kartlara ve bölümlere eklenmedi. Asıl oyuna alınması ayrı bir karar ister.
- **Silah:** `PW.bow` (`bow: true`, dizin 11), `HERO.right` sonuna `'bow'`. Modeller `gear('bow')`, `gear('arrow')`, `gear('quiver')`; hepsi kodla çizildi, yeni dosya yok. Yayın hareketli parçaları `bowSet(w, d, arrow)` ile ayarlanır (iki kol bükülür, kiriş uçlardan oka gider); parçalar `BOWP` WeakMap'inde tutulur, `userData`'da nesne saklanmaz (`clone()` onu JSON ile kopyalar).
- **Duvarda:** `WALLW`'a `[3.05, 'bow']` eklendi (başlangıç bakışının neredeyse tam karşısı). Yay iki askının üstünde yatay durur, R ile alınır, 25 saniye sonra yenisi asılır. Yay eldeyken sırtta sadak görünür (`bits.quiver`, `equip()` içinde).
- **Atış (`bowStep`):** sol tuş basılıyken kiriş gerilir (tam gerilme 0,62 s), bırakınca ok çıkar, sağ tuş atmadan indirir. Gerili iken yürüme hızı 2,3 ile sınırlı. Yay eldeyken kılıç vuruşu, gard, C yüklemesi ve F çalışmaz (F için "TAKE A BLADE FOR THAT" notu çıkar).
- **Nişan (`bowTarget`):** ok, ekranın ortasının baktığı noktaya gider (ilk rakip, yoksa kum ya da duvar). Tam gerilmede düz ve tam isabetli (`BOW_V1` 52 m/s), kısa gerilmede yavaş ve kısa düşer (`BOW_V0` 20 m/s), yerçekimi `BOW_G`.
- **Uçuş ve isabet (`bowFly`, `bowCollide`, `bowHit`):** 28'lik ok havuzu (`ARW`), tek birleşik ağ. Oklar rakibin kemiğine, kuma ve duvara saplanır, bir süre sonra küçülüp kaybolur. Hasar oyunun kendi `strike` yolundan geçer (tepkiler, kıvılcım, ses aynı). Kalkmış gard yarım gerilmiş oku savurur, tam gerilmiş ok gardı deler. Başa isabet 1,3 kat. Vuruş yazısı, kamera sarsıntısı, ağır çekim yok.
- **Duruş (`bowPose`):** gövde hedefe yan döner, sağ kol yayı atış çizgisine uzatır, sol el kirişi yanağa çeker (iki kol için `solveLeg`). Ayarlar `BOWQ` (`?bq=` ile denenebilir).
- **Ekran:** ortada dört çizgili nişan (`#xh`, `bowHud`): gerdikçe kapanır, tam gerilmede sarı, isabette bir an kırmızı. Gerilirken kamera biraz yaklaşır ve yana kayar (`bowK`), görüş açısı daralır. Menü kamerası değişmedi.
- **Sesler:** `bowdraw`, `bowshot`, `thunk`; hepsi `tone()`/`noise()` ile üretilir, yeni kayıt yok.
- **Denenen:** Node'da duvardan alma, tam ve yarım atış, kuma ve duvara saplanma, gard, sağ tuşla iptal, ok havuzu, kılıca geri dönüş, testten çıkış; 22 rakip türünün hepsi okla vuruldu, hata ve NaN yok; 23 eski test yeniden geçti. Mac Chrome'a bu turda da ulaşılamadı; resimler test çizimi, gerçek tarayıcıda görülmedi.

## 17. Deneme notlarından canlıya geçenler ve test bölümünün sadeleşmesi (13 Aralık 2026, dal: `yeni-dusmanlar-hareketler`)

Kullanıcı test bölümünü denedi, neyin kalacağını kendisi seçti ve "canlıya taşıyabilirsin" dedi. Bu turda yapılanlar:

- **Arenalar:** 30 test arenası (`xq01`–`xq30`) canlı sıraya girdi; `ARENAS` artık 36 arena, her eski arenanın ardından beş yenisi gelir. Dokuz karanlık arena aydınlatıldı, dört gece arenası (`NIGHT` görünüşü) karanlık kaldı.
- **Fare vuruşları (`PROC`):** düz vuruşların yüzde 5'i FLURRY (`sxCast(p, 'flurry')`, yalnız 6,5 m içinde rakip varsa), yüzde 25'i ters dönüp vuruş (`MOVES.srq` = `MV3.b5`, hasar 1,6 kat). `?proc=no|turn|flurry` yalnız testler içindir; test betikleri varsayılan olarak `proc=no` ile çalışır.
- **Büyü kartları (`SPK`, `SXLV`, `SXK`):** on kart: COLOSSUS BLADE, PHOENIX, CINDER RINGS, FROST NOVA, ICE LANCES, SANDSTORM, GALE, BLINK, TERROR, SHRINK (her biri en çok bir kez; kart yazısı "NEW SPELL"). `UP.spells` eldeki büyü kartları. F, kırmızı çubuğun bir dolumuyla **seçili** büyüyü atar (`spNow()`); Z ve X seçer (`spList()` = girdap + eldeki büyüler; arena gezintisinde onu birden). Yeni alınan büyü kartı kendiliğinden seçili olur. Seçili büyünün adı çubuğun yanında yazar (`magicHud`).
- **Büyülerde istenen değişiklikler:** PHOENIX ve CINDER RINGS mavi ve yarı saydam, yakması da mavi (`zBurn(..., blue)`, `F.burnB`); SANDSTORM 5 sn yerine 2,6 sn; GALE mavi, en yakın rakibi (kaptan değilse) doğrudan öldürür, ötekilere üç kat vurur; BLINK yalnız kameranın baktığı yöndeki en uzak rakibe gider ve onun **önüne** iner (kamera dönmez); TERROR'da rakipler koşarak kaçar (8,5 m/s, duvarda duvar boyunca).
- **Yeni karakterler (`DUO`, `ladder`):** 5. bölümden itibaren her bölümde eski askerlerin yerine iki yeni tür gelir; dokuz ikili sırayla döner (pike+bulwark, twin+headsman, ronin+herald, duelist+crusher, dervish+zealot, hoplite+mender, jester+warden, berserker+herald, ronin+headsman). Kaptan bölümleri aynı.
- **Test bölümü:** ayarlardan TEST 3 ve 30 TEST ARENAS satırları kalktı. WALK AN ARENA: arena + canlıdaki şövalye; solda SPELLS paneli (girdap + on büyü), F at, Z X seç, T altı kukla çağır. TEST 2 ve CARD TEST (eskiden beri canlıda) duruyor. Silinenler: 10 saldırı skill'i, eski 14 özel hareket, VORTEX/EMBER/RAMPART/BLADE STORM, 21 büyü (`SX` girdileri), `rx*` darbe alma hareketleri, `t3*` işlevleri, `SXN*` listeleri, TEST 3'ün kılıç seti seçimi (`t3k`), duvardaki yay. `MV3` duruyor (yeni karakterlerin vuruşları ve `srq` ondan). Silinen büyülerin ışık havuzları (`SXR`) ve yay kodu (`bow*`) kullanılmıyor ama yerinde; ayrı bir temizlikte kaldırılabilir.
- **Yeni sesler (13 Aralık'ta yalnız arena gezintisindeydi; 14 Aralık'tan beri oyunun tamamında, bkz. bölüm 0):** `assets/sfx/x*.m4a`, 35 dosya (`SNDX`): karakter sesi (`xhurt`, `xatk`), savaş narası (`xcry`), parçalanma (`xshat`), büyü sesleri (`xcast`, `xice`, `xfire`, `xwind`, `xdark`, `xblink`, `xshrink`, `xblade`). Kullanıcının ElevenLabs hesabında, sitenin kendi ses efekti sayfasında üretildi. `sndXFetch()` gezinti ilk açıldığında indirir; `sfxX()` gezintide eski sesin yerine çalar. **Canlı tırmanışta sesler eskisi gibi**; kullanıcı beğenirse canlıya alınacak. (§6'daki "karakter sesi yalnız iki kayıt" kuralı canlı için hâlâ geçerli.)

**Aynı gün sonradan (canlıya alınmadan önce):**
- **Arena gezintisi:** TAB sıradaki arenaya, SHIFT+TAB öncekine geçirir (`xpLand`).
- **Dokuz arena gündüze çevrildi** (kullanıcı: "hava aydınlık olsun"): `xq02`, `xq11`, `xq12`, `xq16`, `xq18`, `xq21`, `xq24`, `xq27`, `xq28`. Yalnız ışık yetmedi; duvar ve kum renkleri koyu olduğundan onlar da açıldı (`hi` 1.6–2.0, `si` 3.3–4.0, `ex` 1.15–1.25, açık `bg`/`fog`/`dome`). Gece kalanlar: `xq08`, `xq13`, `xq20`, `xq30`.
- **Kart testi:** SPELL sekmesi (on büyü kartı, `KTT.spl`), SETTINGS'te CARD TEST satırı (`setkt`), kart testinden başlayan dövüşte MAGIC dolu başlar (`reset()` içinde `ktrun`).

## 18. Fan ve ısınma için hızlandırma (16 Aralık 2026, dal: `perf-fps-menu`)
- **Kare sınırı gerçekten çalışıyor:** eski `fpsCap()` 60 Hz ekranda hiç devreye girmiyordu. Yeni `fpsCap()` zaman biriktirerek 30 FPS'e iner, her bilgisayarda ve her ekranda (`fpsTarget()`). Kullanıcı ayar istemedi ("sadece 30 olsun, başka alternatif sunmayalım"), ayarlarda kare hızı satırı yok. `?fullfps` sınırı kapatır. FPS göstergesi artık çizilen kareyi sayar.
- **Menü:** menüdeyken güneş gölgesi bir kez çizilip dondurulur (`MENU.shd`); START ve AGAIN düğmelerindeki sürekli parlama animasyonu kaldırıldı, parıltı (`swS`) artık `left` yerine `transform` ile kayar.
- **Yükleme:** three.js küçültülmüş sürümden (`vendor/three/build/three.module.min.js`, npm three@0.160.0 ile aynı) yükleniyor; eski `three.module.js` duruyor. Zemin resimleri (`assets/map2/ground_diff.jpg`, `ground_nor.jpg`) aynı boyutta, yaklaşık üçte bir dosya boyutuna sıkıştırıldı. Ekran kartı adı `localStorage.ka_gpu` içinde saklanıyor, her açılışta ayrı WebGL bağlamı açılmıyor. Gölgelendirici hata denetimi yalnız `?dbg` ile açık (`renderer.debug.checkShaderErrors`).
- **Yapılmayanlar (sıradakiler):** arena parçalarını birleştirmek, arena gölgesini resme pişirmek, uzak kopyaları önceden hazırlamak (şimdi dövüş sırasında yapılıyor), tüm gölgelendiricileri yüklemede derlemek, `Soldier.glb` içindeki kullanılmayan UV setlerini atmak.
- **Aynı gün, ikinci yükleme:** menü yine her karede çiziliyor (iki karede bir çizmek 30 sınırında saniyede 15 kare yapıyordu, kullanıcı "menü acayip takılıyor" dedi). Kullanıcı karakterlerde biraz daha detay istedi: şövalyenin gövdesi 6 bin üçgen (2,9 bindi), silahı ve büyük parçaları 1,5 bin (700'dü); en yakın 3 rakip ve boss yüzde 35'lik kopyayı çiziyor (`NEARP` 35, eskiden yüzde 19), orta ve uzaktakiler aynı. 10. bölümde üçgen yaklaşık yüzde 15 arttı, çizim sayısı aynı.
- **Eğitim (TRAINING):** ilk ziyarette (`localStorage.ka_tut` yoksa) menü hiç görünmez: `<body>` başındaki küçük betik TRAINING / CLICK TO START ekranını koyar, tıklama menünün kendi başlatmasını çalıştırır (1. bölüm). Altta dört kısa ipucu: yürü (WASD), saldır (sol tık), ağır vuruş (F), blok (sağ tık); oyuncu yapınca ya da 7 saniyede geçer, dövüşü durdurmaz. Bitince `ka_tut` yazılır, sonraki ziyaretlerde menü gelir. `?tut` yeniden gösterir, `?notut` hiç göstermez; `?demo` ve `?wave` ile kapalı.
- **Üçüncü tur, doğrudan başlama ve yeni eğitim (16 Aralık 2026, `main`'e yüklenmedi):** kullanıcı "oyuna girdiğimizde direk oyun başlasın, ana menüde değil; oyundan çıkınca ana menü gelebilir", "eğitim çok dandik olmuş, daha eğitici yap", "crazy games'e uygun, veriyi kaydedecek" dedi. Yukarıdaki dört ipuçlu eğitim kaldırıldı.
  - **Açılış:** her ziyarette `<body>` başındaki betik `#tutgo` ekranını koyar (ABSURD ARENA, yüklenirken LOADING…, sonra CLICK TO PLAY; alt yazı ilk ziyarette "A SHORT TRAINING FIRST", sonra kayıttaki bölüm). Tıklama menünün kendi START'ını çalıştırır, kayıttaki bölümden devam eder. Menü yalnız pause ekranındaki QUIT ile gelir: `quitb` `sessionStorage.ka_menu` yazıp sayfayı yeniler, betik bunu görünce açılış ekranını koymaz. `?menu` menüyle açar; `?demo`, `?wave` açılış ekranını atlar.
  - **Eğitim (modülün sonunda, BOOT AND TRAINING):** ilk ziyarette (`ka_tut` yok) 8 adım, soldaki panelde (`#tut`): MOVE (altın halkaya yürü), RUN (SHIFT+W), ATTACK (3 isabet), HEAVY CUT (F ile isabet), BLOCK (2 darbe karşıla), DODGE (SPACE), SPELL (G, büyü çubuğu doldurulur), FINISH (askeri gerçekten yen). `reset()` 1. bölümün silah yarışını kurduğu için eğitim önce kumu boşaltır, şövalyenin eline kılıç verir (`bare()`). Eğitim askeri vuruş adımlarında `E.statue` ile yerinde durur, gard kaldırmaz (`E.K` kopyası, guard 0); blok ve kaçma adımlarında saldırır (sahnenin sıra dağıtan kısmı dinlenirken `E.tok` ve `game.gap` eğitimde elle yürür). Son adıma kadar asker düşmez, şövalye canının yarısının altına inmez. ENTER atlar. Bitince `ka_tut` yazılır, 2,4 sn sonra `reset()` ile normal 1. bölüm (silah yarışı) başlar. `?tut` yeniden eğitir, `?notut` hiç.
  - **Kayıt:** `kvSave()` her kaydı `localStorage`'a ve CrazyGames'te `SDK.data`'ya yazar (`knight-arena-climb-1`, `aa_cards`, `ka_opt`, `ka_tut`). SDK açılınca bulut ile yerel karşılaştırılır: bulutta yoksa yerel yüklenir, farklıysa bulut kazanır (kartlarda ikisi birleştirilir).
  - **Denenen:** başsız Chrome'da 8 adımın hepsi gerçek tuşlarla geçti, ardından 1. bölüm başladı; ikinci ziyarette eğitim gelmedi, CLICK TO PLAY doğrudan oyunu açtı; QUIT menüye döndü, yenileme yine açılış ekranını getirdi; sayfa hatası yok. CrazyGames'in kendi sitesinde denenmedi.
- **Genel hata taraması (16 Aralık 2026, aynı tur):** başsız Chrome'da 1., 5. ve 10. bölüm dövüşleri, kart ekranı (8. bölüm sonu), sonraki bölüme geçiş, ölüm ve FIGHT AGAIN denendi. Bulunan hata: kopan zırh ve silah parçalarını tek çizimde toplayan `BatchedMesh` grupları (`dbBatch`) üçgen sınırlayıcılar (`capAll`, `fightCap`, `worldCap`; ortak süzgeç `okMesh`) tarafından ağır model sanılıp küçültülüyordu. Grubun geometrisi küçülünce yeni parçalar kopyalanamıyor, yarım kalan yuva uzunluğu -1 kalıyor ve tarayıcı o grubun çizimini tümden atlıyordu (`GL_INVALID_VALUE: Negative count`): kopan parçalar bir süre sonra görünmez oluyordu. Gruplar artık sınırlayıcıların dışında; ayrıca `dbSlot` yarım kalan yuvayı gizleyip bir daha kullanmıyor, iç içe dokunmuş (glTF) ya da büyük dizideki parçaları gruba hiç koymuyor (`dbOk`). Sonrasında uyarı yok, yuvalar yeniden kullanılıyor.
- **Dördüncü tur, mobil sürüm ve tıklamasız açılış (16 Aralık 2026, kullanıcı onayıyla `main`'e yüklendi):** kullanıcı "açılışta direk oyun açılsın, click to play olmayacak; oyuna sonra geri döndüğünde ana menü karşılasın, ekstra ekran yok" ve "crazy games'e uygun mobil versiyon" dedi.
  - **Açılış:** ilk ziyarette (`ka_tut` yok) `#tutgo` yalnız başlık ve LOADING… gösterir; yükleme bitince eğitim kendiliğinden başlar (`go()`), tıklama beklenmez. Bilgisayarda fare kilidi tarayıcı izni olmadan alınamadığından oyun `SOFT` kilitle başlar: klavye çalışır, altta CLICK TO USE THE MOUSE yazar (`#mh`); ilk tık ya da tuş `grab()` ile gerçek kilidi alır ve sesi açar (`wake`). Dönen oyuncuda (`ka_tut` var) `#tutgo` hiç konmaz, normal ana menü açılır. Yükleme ekranı `#tutgo` varken de kapanır.
  - **Dokunmatik (`TOUCH`):** `(pointer: coarse)` olup ince imleç yoksa ya da `?touch` ile açılır, `?notouch` kapatır; açıkken grafik düşük kalitede (`GPU.low`). Modülün sonundaki TOUCH CONTROLS bloğu: solda yüzen çubuk (WASD, sonuna kadar ileri itince koşu), sağ yarıda kaydırarak bakış, sağ altta ATTACK, HEAVY, BLOCK (basılı tut), DODGE, SPELL (büyü dolunca mor) ve sağ üstte duraklatma. Tuşlar oyunun kendi klavye ve fare olaylarını üretir, oyun kodu değişmedi. Dikey ekranda "TURN YOUR PHONE SIDEWAYS" çıkar ve oyun duraklar; sekme gizlenince de duraklar. Ekranlardaki CLICK yazıları TAP olur (`ROOTS` altındaki metin düğümleri), büyü kartındaki PRESS G gizli, CONTROLS menüde gizli, eğitim paneli küçülüp dokunuşları geçirir, eğitim yazıları dokunmatik tuş adlarıyla.
  - **Eğitim sağlamlaştırma:** ağır vuruş, blok ve kaçma adımlarında dayanıklılık en az 45; ağır vuruş oyun saatiyle ölçülür ve üç ağır savuruş (ıskalasa da) adımı geçirir; dört saniye gard tutmak blok adımını geçirir; büyünün kalan hasarı FINISH adımında askeri ilk 2,5 sn öldürmez (`T.kd`).
  - **Hata ayıklama:** `?dbg=1` ile `__fg.camv` ([yaw, pitch]) ve `__fg.lockedv`.
  - **Denenen (başsız Chrome):** telefon boyutunda (844x390, dokunmatik) eğitimin 8 adımı dokunuşlarla geçti, bakış, duraklatma, devam, dikey uyarı çalıştı; 5. bölüm dokunmatikte hatasız; ölüm ekranında tuşlar gizli; bilgisayarda 8 adım geçti; dönen oyuncu iki cihazda da menüyle açıldı; sayfa hatası yok. Gerçek telefonda ve CrazyGames sitesinde denenmedi.
- **Beşinci tur, sade eğitim (16 Aralık 2026):** kullanıcı "eğitimi beğenmedim, tasarımı menüye yakın ve çok sade olsun", "8 adım çok fazla" dedi. Eğitim üç adım: ATTACK (önde 7,5 m'de duran tek askere yürü, iki isabet), BLOCK (o saldırır, bir darbe karşıla), FINISH (bilgisayarda yalnız F'li ağır vuruş öldürür, `fkill`; telefonda kısa bir dövüş, `kill`, askerin canı yüzde 35). Panel menüdeki koyu düğmeler gibi eğik, altın kenarlı (`#tut .tb`), her adımda tek cümle ve altın tuş. Eğitim yükleme ekranı kalkmadan başlamaz. Telefon algılama artık tarayıcının cihaz adına da bakıyor (Android, iPhone, iPad): bazı Android telefonlar ince imleç bildirdiği için bilgisayar sanılıyordu.

## 2026-12-16, sixth round: training inside stage 1

Eren: "eğitim direk normal raundumuzda başlasın, ilk round 3 kişi; W click'e bastığım an ikinci adıma geçsin, tek kişiye gerek yok."

- No training soldier any more. A first visit (no ka_tut) starts the menu's normal stage 1 (three soldiers, the weapon race) and the TRAINING panel sits over it.
- Steps: FIGHT (W + click, phone: stick + ATTACK), BLOCK (right click / hold block), and on a computer HEAVY CUT (F). Phone has 2 steps, computer 3.
- Each step is done the moment its keys are pressed (keydown / mousedown listeners; touch buttons send the same events). Presses made before the first hint shows still count.
- Nothing in the fight is changed during training (no rest phase, no hp floor). Finish saves ka_tut and shows a short TRAINING COMPLETE toast. ENTER or SKIP TRAINING skips.
- Check: /home/user/tools/tut5.mjs (arg m for phone), both pass with no page errors.

## 2026-12-16, seventh round: CrazyGames ads and release check

Eren: "genel bir bug ve yayına hazırlık yapabilir misin, crazy games sdk'sını kurabiliyorsan bir bak."

- SDK v3 was already in (loaded only on CrazyGames or with ?cg): init, data module saves, their mute switch, loadingStart/Stop, gameplayStart/Stop.
- Added midgame video ads at the two natural breaks: when a stage is cleared (cgGate before chapOpen) and when the death screen shows (cgAd). From the request until adFinished/adError the frame loop stands still, body.cgad blocks clicks, sound goes off only after adStarted. A 10 s watchdog lets the game go on if an ad never starts. gameplayStop is sent during an ad. No rewarded ads yet.
- body CSS now has all user-select prefixes and -webkit-touch-callout: none (CrazyGames mobile rule).
- Checks: tools/cgad.mjs on the dev machine (fake SDK) shows the stage ad freezing the game and both ads finishing; bug.mjs 90 s demo and over.mjs death/again run with no page errors.
- Upload zip: sh tools/cg_zip.sh -> dist/absurd-arena-crazygames.zip (about 5.8 MB, 138 files, 9.8 MB unpacked, relative paths only). Limits are 50 MB initial download (20 MB for the mobile homepage) and 1500 files.

Later the same day (Eren: "reklamlara gerek yok, zaten basic launch'a kabul edilirsek reklam gösteremeyeceğiz"): the midgame ad code (cgAd, cgGate, body.cgad, CG.ad) was taken out again. The game asks CrazyGames for no ads; the SDK is still used for saves, their mute switch and the gameplay/loading events. The user-select CSS stays.

## 2026-12-16, eighth round: the game in six languages

Eren: "varsayılan dilimiz İngilizce, ama yerelleştirme yapabiliyor muyuz?" then "olur tamam öyle yap".

- English stays the language of the code. assets/l10n.js swaps the words once they are on the page (a MutationObserver over the whole document), from the tables in assets/l10n-data.js: TR, ES, PT, DE, FR.
- Numbers count as '#' in a key ('STAGE 12' is looked up as 'STAGE #'). A line with bold words ('CHOOSE <b>ONE</b> CARD') is looked up whole with bare tags, and if it is missing its pieces are looked up one by one.
- Language: ?lang=xx, else the settings choice (LANGUAGE row, saved as ka_lang, the page loads again), else the browser's language, else English. window.TR(s) translates a string for the two canvas texts (the LED board in the stands and the LEVEL badge).
- A new word in the game shows in English until it gets a line in the tables. ?l10nlog collects the lines that have no word in window.__l10nSeen; /home/user/tools/harv.mjs walks the game (training, card screen, menu, settings, cards, pack, death) and writes them to /tmp/seen_*.json.

## 2026-12-17: training that leads by the hand

Eren: "eğitim devam ederken ölmeyeyim; W click'de left click yazsın; ilk görevde kimse hareket etmesin, W click bitirir bitirmez hareket etsinler; düşman tam bize geldiğinde savunma eğitimi için herkes donsun, sağ click'e basalım; sonra düşman yakınsa herkes dursun, F'e basalım."

- `TUT` (declared beside `hitStop`) is the training's hand on the fight: `TUT.on` no death (`die()` returns for the knight, life is kept at 35% or more), `TUT.hold` the soldiers wait (a branch in `enemyStep`), `TUT.f()` is asked every frame and while it answers true the frame is not stepped, only drawn (like the pause).
- Step 1 FIGHT (W + LEFT CLICK): after the weapons are caught the soldiers stand until both are pressed; keys count only once the panel is up.
- Step 2 BLOCK (RIGHT CLICK): the panel is away until a soldier's blow at the knight is about to land (phase -0.34 to -0.15, within 3.2 m). Then the fight stands still, the panel comes with a pulsing key, and the right button lets it go on; the guard is held 0.7 s so the blow is met even on a short press. If the knight already has his guard up, the step is counted without a stop.
- Step 3 HEAVY CUT (F, computer only): with a soldier within 2.5 m the fight stands still until F; the heavy cut is then thrown.
- A soldier out of view: the camera is turned to him two frames before the stop.
- The key reads LEFT CLICK; `assets/l10n-data.js` has it in the five languages (TR "SOL TIK").
- Not run in a browser from the build machine (no browser there); syntax checked with node.

Later the same day (Eren: "bir anda ekran değişiyor gibi, ona gerek yok; savunmayı 2-3 defa yapalım; ekran oynamasın birden yerinden"): the camera is no longer turned to a soldier out of view (the stop only comes when he is in view: within 1.2 rad for the block, 0.9 for the heavy cut). The BLOCK step now asks for three blows met (`T.bn`, three pips on the panel); each one stops the fight and waits for the right button.

Later again the same day (Eren: "3. stage'in başında da shift ile hızlı koşmayı ve boşluk tuşuna basmayı gösterelim"): a second, short lesson the first time stage 3 begins.
The soldiers wait (TUT.hold), the training panel asks for a run (W + SHIFT, half a second of real running) and then a dodge (SPACE), and the fight goes on. No death meanwhile,
ENTER skips, `ka_tut3` keeps it done; `?dev&wave=3&tut3` shows it again. It is its own block just before TOUCH CONTROLS and does not need the first-visit boot screen, so the
`#tut` panel's CSS moved from the boot script into the page's main style. "Stage 3" was read as the game's third stage, not the training's third step; if he meant the
latter, move the two steps into STEPS of the first training.

Later still (Eren: "8. stage'den sonra bir de hızlı koşu ve sol clicki gösterelim"): the stage 3 block became LATER LESSONS, a table by stage. Stage 9 (the first after the
eighth) asks for the running blow, W + SHIFT + LEFT CLICK, known by `leapCd` going to 1.5. `ka_tut9`; test with `?dev&wave=9&tut9`.

## 2026-12-17: the held C blow is out

Eren: "c tuşumuydu böyle basıp bekleyip sonra çok sert vurduğumuz tuş, onu kaldırabilirsin, gerek yok".
- C no longer starts the charged blow (the keydown line); the C row of the controls card and the loading tip about it are gone. The charge code itself stays, unreachable, so a later return is one line.
- Branch `c-vurusu-kaldir`, made on top of `egitim-yonlendirme` (so it carries the training work too); not on main.
## 2026-12-17: lighter arena (branch arena-hafiflet)

Eren asked for the arena to be as light as possible: the crowd matters least, the menu least of all, and the arena shadow drawn once.

- Arena materials: inside buildMap every `new THREE.MeshStandardMaterial(` goes through `arenaMat()`, which makes a MeshLambertMaterial and drops roughness, metalness and bump maps. Metal (metalness > 0.5) keeps the full light. Fighters, weapons and effects are untouched.
- Crowd: a third of the seats (a fifth on a small card), was all of them (0.6 on a small card).
- Stands bowl: drawn from one side only (BackSide: the lathe's inside is its back face), was both sides.
- Static arena shadow (STSH, next to the sun): one pass per map draws only the arena's casters into STSH.rt; their castShadow is then switched off. Every later shadow pass replaces its clear with one blitFramebuffer of STSH.rt (colour and depth) and draws only what moves on top (fighters, spinning mills and wheels, gate bars, anything marked noMerge). setMap asks for a new bake; a change of shadow map size bakes again. WebGL2 only; otherwise the old live shadow.
- Menu: the arena and its veil are drawn into MENU.rt at half size and kept still (drawn again 1.5 s and 4 s after the menu opens, on a size change and on a map change). Each menu frame copies that picture and draws the two knights, every other frame only (about 15 a second).
- `?dev&oldarena` brings back the old arena, crowd, shadow and menu for comparison.
- Measured in the software renderer at 640x360 (main vs this branch, two runs each): menu frame 130 → 24 ms, arena alone 85 → 46 ms, full fight frame 98 → 67 ms (medians). Pictures checked: no shader errors, the arena and the fighters' shadows look the same.

## 2026-12-17: phone pass (branch mobil-inceleme)
This branch is the one test build: c-vurusu-kaldir (C blow out, new training) plus arena-hafiflet (lighter arena).
Phone-only changes (all under `html.touch`, desktop unchanged):
- In-game stage line (`#hot`): full opacity, the current stage sits on a dark pill so it reads over the royal box.
- Big STAGE banner (`#toast`): smaller (scale .58, .5 on screens under 420 px tall) and higher, so it no longer runs into the training card.
- Menu stage ladder (`#tl`): only the current stage's name, 15 px on a dark pill at the right edge, so it no longer lies across the right knight; the title above it is hidden.
- Menu card slot (`#hslots`): moved to the bottom right corner, off the knights' feet.
- Pixel budget on touch devices: 1.2 million pixels instead of 2 (`?mp=` still overrides).
Checked with an emulated iPhone at 844x390 and 667x375: menu, tutorial start and stage banner.

## 2026-12-17: gate bars baked, menu knights every frame, menu freed after start (live: 0a6fb62, 7bf3f8e)
- Gate portcullises (CAGES) fall during the first 0.55 s, so the static shadow (STSH) skipped them; `STSH.cg` now re-bakes once every gate reaches k=0.
- Menu knights are drawn every frame again (the every-other-frame skip made their idle choppy, Eren). The arena behind them stays a cached half-size picture (MENU.rt).
- `menuFree()` runs when the menu turns off after the game has started (the menu never returns; `started` is never reset). It disposes MENU.rt, the copy quad (MENU.cs), the veil scene (MENU.vs) and the menu scene's own geometries, materials, textures and light shadow maps, keeping anything the game scene also uses. In-game: 529 -> 484 geometries, 62 -> 54 textures.
- Hit "dağılma" sound is `assets/sfx/break0-2.m4a` (sfx 'break': sever, die, guard break). An ElevenLabs alternative exists in the user's ElevenLabs history; not wired in.

## 2026-12-17: ice-break sound replaced with armor-break
- assets/sfx/shatter0-2.m4a now hold three armor-break hits Eren generated in ElevenLabs (trimmed to the hit, 0.7-0.9 s, 120 ms fade, AAC 128k). They play where the old ice-break played: frost nova and ice lance (sfx('shatter', v, 9)). The hit "break" sound and the weapon/player "xshat" sound are unchanged.
- Sources and trimmed copies: project files flag-guard/zirh-sesleri/.
- Same day: the big axe hit (axbig) is now one armor-break recording, 1.3 s from the hit (Eren's ElevenLabs take), replacing axbig0-3. SNDN.axbig = 1, SV.axbig 1 -> 1.2 so it sits as loud as the old ones.
- 2026-12-17: training panel moved to the top centre in place of the stage line (line hidden while it shows), bigger, blinking red rim; it waits for the stage word (body.tban) to fold away first.
- **17 Aralık 2026 (canlıda):** emirler. Q saldırı, E savunma (yakında düşmüş dost varsa E onu kaldırır). Emir yazısı ekranın ortasında çıkar, iki emir arasında 15 sn bekleme var (erken basınca "WAIT Ns" notu), emir verilince kahraman elini kaldırır (`gestStep`, `G.cmd`). 7. bölümde emir eğitimi (yalnız bilgisayar, `LES[7]`), koşarak vuruş eğitimi 9. bölümden 5. bölüme alındı. Emir sesleri `vatk0` ("attack"), `vatk1` ("haaa" narası), `vhelp0` ("help"): kullanıcının ElevenLabs'te Brian sesiyle bağırarak ürettiği kayıtlar, `tools/snd/robot.sh` ile `pitch 0.75`, `win 700` ayarında robot sesine çevrildi; `vox()` saldırıda ikisinden birini rastgele çalar. Kaynak mp3'ler depoda yok.
- **17 Aralık 2026 (canlıda):** emir hakkı değişti: her emir (Q saldırı, E savunma) art arda 2 kez verilebilir, ikinci kullanımdan sonra o emir 10 sn bekler (`CMD_USES`, `CMD_WAIT`, `game.cmdN`, `game.cmdT` emir başına). Son genel kontrolde küçük telefonda (667x375) iki çakışma düzeltildi: eğitim paneli can barının üstüne biniyordu (panel artık barların sağında başlar, bilgisayarda da aynı kural), silah adı büyü kartına değiyordu (720 px altı telefonda silah adı biraz sola alındı). Paket yeniden hazırlandı.
- **17 Aralık 2026 (canlıda):** 7. bölüm emir eğitiminde "q" küçük harf; nefes bitince köşe parıltısı hafifledi (56%/.1/.34); düşünce o bölümün başından devam (`SAVE.back = w`); FPS yazısı ve ayar satırı kaldırıldı (`OPT.fps` hep kapalı); can %10 arttı (140 → 154); nefes %10 arttı (`BREATH × 1.1`); duraklatma ekranı tek kare çizip tüm CSS animasyonlarını durdurur (`body.paused`), duraklatmada ana iş parçacığı yaklaşık %31'den %4-7'ye indi (başsız tarayıcı ölçümü).
- **17 Aralık 2026 (canlıda):** ağır haritalar hafifledi: `mergeStatic` sadece rengi farklı küçük parçaları (2000 üçgen altı gruplar, 2000'lik paketler, worldCap bunlara dokunmaz) köşe renkli tek çizimde birleştiriyor. Monastery (xq26) −19, Foundry (xq16) −13, Gardens (xq14) −6 çizim, görüntü aynı. Hiç bölümde çıkmayan beş düşman (wyrm, eye, gel, droid, heavy) ve robot giydirme kodu silindi. Telefonda (TOUCH, iframe dışı, CrazyGames değil) ilk dokunuş tam ekranı açıyor; iPhone için web-app meta'ları eklendi. Girdap ilk atışı zaten warmUp'ta hazırlanıyor, değişmedi. Kontrol: 27 kartın hepsi G ile kullanıldı, 1-288 bölümlerin hepsi oynatıldı, hata yok.
- **17 Aralık 2026 gece (canlıda):** telefonda sağ üstteki dost canı listesi gizli (`teamHud` TOUCH'ta dönüyor, `html.touch #team` display none); telefon çözünürlüğü 0,8 sabit yerine piksel bütçesine göre 1 ile 1,5 kat arası (`prFor`, `?lowpr` eski davranışı verir). Türkçede BLADE = "KILIÇ". Büyüler: Işınlanma hedefe 2,2 kat vurup indiği yerde 3,2 m içindekileri de vuruyor; Terör korkan düşmanlara hasar veriyor ve korkanlar %40 fazla hasar alıyor (`zFr`); Küçültülen düşman %60 fazla hasar alıp yarım vuruyor (`zSh`, strike0); Anka kuşu daha büyük ve belirgin, yolu daha geniş, sonunda 3,2 m patlama. 27 kart ve 1-12. bölümler hatasız.
- **18 Aralık 2026 sabah (canlıda):** Eren'in sözüyle ("mobilde bir önceki çözünürlük okey sen iyileştirince takılmaya başladı") telefon çözünürlüğü dünkü haline döndü: `prFor` telefonda yine 0,8 (GPU.low). Dost canı listesi gizli kalmaya devam ediyor. Yükleme ölçümü (telefon taklidi, 6x yavaş işlemci): dosyalar ~7 sn'de iniyor (~9 MB), kalan süre gölgelendirici derleme (`warmUp`, ilk `menuDraw`); hata yok. Yarım ekran taklitte görülmedi.
- 18 Aralık: telefonda yerdeki silah uyarısı (TAP: ...) ekranın ortasından alta, silah adının hemen üstüne taşındı, biraz küçüldü (Eren'in isteği). Dokununca almak aynen çalışıyor.
- 18 Aralık: telefonda alttaki silah adı yazısı (SWORD) kaldırıldı, silah alma uyarısı onun yerine, en alta geldi. Bilgisayar görünümü aynı (Eren'in isteği).

## 18 Aralık 2026, sabah: nefes, denge, öldürmeden can, dosya temizliği
- **Nefes:** düşman darbesi kalkana gelince ya da tekme yiyince nefesten giden miktar yüzde 60 azaldı (`PBLK = 0.4`, `?pblk=` ile denenebilir). Eren: "çok az alsın".
- **Denge (Eren üçünü de seçti):** düşman canı bölüm başı yüzde 5 yerine yüzde 3 artar (1,5 kata 14 yerine 21. bölümde varır); dost seviye sınırı 5'ten 8'e çıktı (6-8. seviye 5'in kalkanını kendi numarasıyla taşır); düşman vuruş gücü artışı 11 yerine 15. bölümde başlar, 1,6 kata 34. bölümde varır.
- **Öldürmeden gelen can:** yüzde 25 arttı: sıradan düşman 8 → 10, ağır düşman 14 → 18, kaptan 40 → 50.
- **Silinen dosyalar:** `assets/map2/sky.jpg` (kod hiç çağırmıyordu, Eren "silebilirsin" dedi) ve `vendor/three/build/three.module.js` (importmap yalnız `.min.js` dosyasını gösteriyor). Paket bir sonraki yapılışta yaklaşık 1,75 MB küçülür.
- **Silinen büyü sesleri (Eren: "hiç çalmayan büyü seslerini silsene"):** `assets/sfx/` altındaki 20 dosya (`xcast`, `xice`, `xfire`, `xwind`, `xdark`, `xblink`, `xshrink`, `xblade`; ~0,49 MB). `SNDX` içinde olmadıkları için hiç indirilmiyor ve çalmıyordu; `sfxX()` onlar için zaten sentez sese düşüyordu, oyunda duyulan bir şey değişmedi. Dosyalar git geçmişinde (381b1eb).
- **Zemin resimleri (Eren: "512'ye küçült ... sana bırakıyorum"):** `assets/map2/ground_diff.jpg` 1024 → 512, kalite 85 (263 KB → 56 KB); `ground_nor.jpg` 1024 → 512, kalite 92 ve renk alt örneklemesiz (287 KB → 60 KB). Arenada eski ve yeni yan yana bakıldı, fark görünmüyor. Ekran kartında ikisi ~11 MB'tan ~2,8 MB'a iner. Asıllar git geçmişinde (97a4b93).
- **Sıyrıl (Eren: "yarı yarıya daha az nefes harcasın"):** kaçış adımı 20 yerine 10 nefes harcıyor (nefes çarpanıyla ekranda ~18,2 yerine ~9,1).

**Dostlar, oyuncu gücü, öldürmeden can (18 Aralık, Eren'in istekleri):**
- Her yeni bölümde dostlar tam kadroya (3) tamamlanıyor ve hayatta kalanlar tam cana dönüyor (eskiden en az 2'ye tamamlanıyor, %35/%25 iyileşiyordu).
- 12. bölümden sonra oyuncu düşmanla birlikte büyüyor (pScale): vuruşu düşman canı kadar, canı düşman vuruşu kadar, 12. bölüme göre. Düşmanınki durunca duruyor. Dostlar hariç (zaten her bölüm seviye atlıyorlar). ?noscale kapatır. Örnek: 20. bölüm can 182 (154 idi), vuruş %19 fazla.
- Öldürmeden gelen can düşmanın tam canının %13,5'i, en az 12 (sıradan asker 10'dan 12'ye, kaptan 50'den 57'ye; 21. bölümde kaptan 85).
- **Kartlar:** ilk iki kart masasında (8. ve 16. bölüm sonu) hasar veren kartlar (Kızıl Fırtına, büyü kartlarından hasar verenler, Keskin Ağız; DMGK) 3 kat olası. Üç kartta en az bir hasar kartı çıkma olasılığı %67'den %92'ye.
- **Koca dev (dost):** 16, 32, 48 yerine 12, 28, 44'te geliyor. Kadro tamamlanmadan önce iniyor. Ölürse yerine yenisi gelmez, bir sonraki dev bölümünü bekler.
- **Ayarlardan seçilen kart:** iki sebep vardı. (1) Kart odasından seçilen kart oyuna boş kart çubuğuyla giriyordu, sol altta gri (pasif) görünüyordu; artık kart odasında bir kart seçilince oyuna bir kerelik dolu çubukla giriliyor (KT.fresh). (2) Elinde silah yokken (tırmanışın başında, kapıdan silah alınmadan) hiçbir kart kullanılamıyordu; artık yalnızca kılıç isteyen Girdap ve Kızıl Fırtına silah bekliyor.

## 18 Aralık, ikinci inceleme düzeltmeleri
- CrazyGames SDK artık modeller yüklenmeden önce başlıyor (CG.boot); loadingStart hemen çağrılıyor. İlk eğitim, hesabın bulut kaydı gelene kadar (en fazla 10 sn) başlamıyor. Kayıt oyun başladıktan sonra gelirse o oturumda o anahtar buluta yazılmıyor (CG.hold).
- Güvenli alan: --sat/--sar/--sab/--sal değişkenleri env() ve SDK'nın --safe-area-inset-* değerlerinin büyüğü; HUD, dokunmatik kontroller ve kart yuvası kullanıyor.
- iOS ses: AudioContext 'running' değilse dokunuşta resume. Fare tekerleği sayfayı kaydırmıyor (kaydırılabilir listeler hariç).
- Eksik çeviriler eklendi (CLICK TO CONTINUE · STAGE #, YOU START AT <b>STAGE #</b>); es/pt SHARP = NÍTIDO. Günlük paket tarihi 2 haneli. Tam ekran satırı CrazyGames algılanınca gizli. sky_1k.jpg ve ?skyimg silindi. Küçük çerçevede kart sekmeleri küçülüp sarıyor.
- 18 Aralık 08:50 UTC: Eren'in sözüyle telefon çözünürlüğü bir tık yükseldi: 0,8 yerine 1,0 (sayfanın kendi pikseli). 780x360 telefonda 624x288 yerine 780x360 çiziliyor (%56 fazla piksel); takılan 17 Aralık sürümü 1170x540 idi. Kare yavaşlarsa dynRes yine düşürür.
- 18 Aralık 09:10 UTC: Kart odasında Girdap seçilince de dolu çubukla giriliyor (KT.fresh her seçimde). Bölüm 16 ve sonrası: sahada aynı anda en fazla 5 düşman (önce 8), yenisi 1,6 sn arayla tek tek (önce 0,5-1,1 sn). Havai fişekle patlatılan düşman 2 kat can veriyor. Açılıştaki ABSURD ARENA / YÜKLENİYOR perdesi: eğitimi bitmiş oyuncuda hemen kalkıyor, yalnız ilk eğitim bulut kaydını en fazla 6 sn bekliyor; CrazyGames algısı artık başka sayfadan gelen bağlantıyla tetiklenmiyor (yalnız çerçeve içi ya da crazygames alan adı).

- 2026-12-18 (Eren: "öldüğümde kart pasif oluyor"): ölüp aynı bölümü tekrar başlatınca reset() kart çubuğunu sıfırlıyordu. Artık ölümden sonra, ve 1. bölümden ileride kaldığı yerden devam edilen tırmanışta kart dolu başlıyor; yalnızca 1. bölümden yeni tırmanışta savaşarak dolar. Denendi: bölüm 14'te 4 kez ölüp yeniden başlama, menüden dönüş; eski sürümde ölümden sonra çubuk 0, yenisinde hep dolu.

- 2026-12-18 (Eren: "12'de 3 arkadaşım olsa bile dev hakkım mutlaka olsun ... 12'den sonra her ana stage'de gelsin"): dev 12'de gelmiyordu çünkü önceki bölümden 3 arkadaş sağ çıkınca 3 kişilik sınır doluydu. Artık dev bu sınıra sayılmıyor: 3 arkadaş + dev = 4. Dev 12'de ve sonra her arenanın son bölümünde (16, 24, 32, 40...) gelir; sağ kalan dev yeni bir dev çağırmaz, sadece canı dolar; ölen dev bir sonraki ana bölümde geri gelir. Denendi: 11'de 3 arkadaş, 12'de 3 + dev, 13'te yeni dev yok, 16'da 3 + dev.

## 2026-12-18 (öğle): kart her bölümde hazır, tablet düzeltmeleri
- Kızıl bar yalnızca ninjalardan doluyor; 14, 16, 18, 20, 21, 23... bölümlerde ninja yok, bu yüzden bir kez kullanılan kart o bölüm boyunca boş kalıyordu. Artık 2. bölümden itibaren her bölüm kart dolu başlıyor (startWave). Deneme: 13, 14 (ölümle), 15, 16, 16'daki masada seçilen kart (İkinci Nefes) ve 17 (ölümle): her bölüm başında dolu, G ile kullanıldı.
- Tablet (yatay 1024-1280): Türkçe ve Portekizce sekmeler kart odasındaki bilgi düğmesini ekranın dışına itiyordu; dar sekmeler artık 1320'de başlıyor.
- Dikey uyarı "TELEFONU YAN ÇEVİR" yerine "EKRANI YAN ÇEVİR" (tablette de doğru okunsun diye, 6 dilde).

## 2026-12-18 (öğle): 60 fps deneme linki
- Eren ayrı bir linkte 60 fps görmek istedi. `60fps/index.html`, canlı index.html'in kopyası: tek fark `fpsTarget()` 60 döndürüyor ve başta `<base href="../">` var (assets ve vendor ana klasörden yüklenir, kayıt aynı). `sh tools/make_60fps.sh` ile canlıdan yeniden üretilir.
- Paket dışında: cg_zip.sh yalnız index.html, assets ve vendor'u alır. Canlı oyun 30 fps'te kaldı.
- Ölçüm (kare sınırı hesabı): 60 fps kopyası 60/90/120/144 Hz ekranda saniyede 60 kare, canlı 30 kare çiziyor. Telefon gibi zayıf cihazda 60'ı tutamazsa dinamik çözünürlük daha erken düşebilir.
- 12:05 UTC: Eren "60 fps'i yayınlayalım" dedi. Canlı index.html'de `fpsTarget()` artık 60 (144 Hz ekran da 60'ta tutulur). /60fps/ kopyası canlıyla aynı oyunu oynatıyor; paket yeni canlıdan kuruldu.

## Bayrak kapma sürümü (2026-12-18, ayrı adres: /bayrak/)
Eren: "bunun bayrak kapma versiyonunu çıkaralım; 10 saniye bayrak alanında beklediğimizde bayrak bize geçer; harita sade, rakipler akıllı".
- Canlı oyun (index.html) ve CrazyGames paketi değişmedi. Kopya `bayrak/index.html`, `python3 tools/make_bayrak.py` ile index.html'den üretilir: kopyaya `<base href="../">`, noindex ve maç kodu (`tools/bayrak_ctf.js`, modülün sonuna eklenir) girer. index.html değişince bu komut yeniden çalıştırılır; bir eşleşme bulunamazsa script durur ve hangisi olduğunu yazar.
- Kurallar: ilk (sade) arena; şövalye + 3 dost (mavi, güney z=+16) ile 4 düşman (kırmızı, kuzey: soldier, brute, ninja, soldier; ladder(7) gücünde, dostlar seviye 3). Ortada R=4.2 halka ve direk. Halkada tek başına 10 sn duran takım bayrağı alır; iki takım da içerdeyse ilerleme durur, kimse yoksa yavaşça geri gider. Bayrak kimdeyse saniyede 1 puan; 100 puana ilk ulaşan kazanır. Ölen geri gelir: şövalye 5 sn, dost 7 sn, düşman 6 sn (kendi tarafında, kapıdan). Şövalye her dönüşte kartı dolu başlar.
- Düşman aklı (ctfStep, 0.35 sn'de bir): çoğu bayrağa gider; bayrak alınırken uzaktaki kavgayı bırakıp halkaya koşar; bayrak onlardaysa halkanın etrafında bizim tarafa bakarak bekler; ninja şövalyeyi avlar; yakındaki en zayıfı ve halkadakini önce seçer; kalabalığa tek başına girmez, takım arkadaşı gelene kadar bekler; şövalyeye aynı anda en fazla iki kişi vurur. Dostlar Q modunda halkaya gider, bayrak bizdeyse halkayı düşman tarafından korur; E ile şövalyeye gelirler.
- Kopyada eğitim, bölüm dersleri, açılıştaki silah yarışı ve kayıt yazma yok; menü yazısı "CLICK TO PLAY · CAPTURE THE FLAG". Yeni Türkçe yazılar assets/l10n-data.js'te (canlıya zararsız ekleme).

### Bayrak kapmaya özel harita (2026-12-18)
- Eren: "Tek bir Map olsun mapi ayrı çalış". Bayrak sürümü artık yalnız kendi haritasında oynanır: BAYRAK MEYDANI (`REG.bayrak`, sadece `window.CTF_MODE` açıkken tanımlanır; test diyarları listesine ve arena sırasına girmez).
- Görünüm: açık gökyüzü, hava efekti yok; ringin dışında yeşil çayır, uzakta yumuşak tepeler, birkaç bulut, stadın üstünde mavi-beyaz-kırmızı flama. Sahanın mavi yarısı ve kırmızı yarısı hafif renkli, ortada beyaz orta çizgi (tools/bayrak_ctf.js, ctfFlagBuild).
- Bayrak sürümünde `arenaOf` hep 'bayrak' döner, açılış haritası da 'bayrak'. Canlı oyun (index.html) değişmedi; yeniden üretmek için: `python3 tools/make_bayrak.py`.

### Poki paketi (2026-12-19)
- Eren: "bizim oyunumuzu crazy gamese yüklediğimiz oyunu pokiye gönderir misin". `python3 tools/make_poki.py` CrazyGames paketinden (flag-guard/absurd-arena-crazygames.zip) Poki kopyasını üretir: flag-guard/absurd-arena-poki.zip. Canlı oyun ve CrazyGames paketi değişmez.
- Farklar: CrazyGames SDK'sı hiç yüklenmez; Poki SDK'sı (game-cdn.poki.com) başta; init, gameLoadingFinished (savaşçılar yüklenince), gameplayStart/Stop (CrazyGames'teki kuralla), düşüp TEKRAR SAVAŞ'a basınca commercialBreak (reklam süresince ses kapalı). Sahte SDK ile yerelde denendi: olaylar doğru sırada, dış istek yalnız Poki SDK'sı.
- Poki kare kapağı yazısız: flag-guard/absurd-arena-poki-kare-kapak-yazisiz-800x800.png.

## GameDistribution (20 Aralık)
- tools/make_gd.py, CrazyGames paketinden GameDistribution SDK'lı ayrı paket üretir: flag-guard/absurd-arena-gamedistribution.zip. CG SDK kapalı, GD gameId fc5473646c334d9bac6910f9661dc3cb.
- Reklam yalnızca "FIGHT AGAIN" tıklamasında (gdsdk.showAd); SDK_GAME_PAUSE'da ses kapanır, SDK_GAME_START'ta açılır ve oyun yeniden başlar.
- GD panelinde oyun 82931 olarak eklendi, bilgiler ve 5 görsel (gamedistribution-gorseller/) yüklendi. Zip yüklemesi ve Request Activation Eren'de.


## V2 (2026-12-22, Eren: "benim absurd arenayı da geliştir ... v2 olarak belki yükleyebilirim")
- Address: /v2/ . The live game (index.html) is not touched by it. Built by `python3 v2/build.py` from index.html + `v2/src/` (1_core, 2_show, 3_floor, 4_foes, 5_ui, 6_main, v2.css); new words in `v2/l10n2.js`. Never edit `v2/index.html` by hand; after a fix in index.html run the build again.
- Its own saves: `aa2_climb`, `aa2_cards`, `aa2_opt`, `aa2_tut*`, `aa2_meta` (coins, upgrades, looks, stars, champions, tasks). A first visit copies the old records once and never writes them.
- New: crowd meter (5 moods, gift at WILD, 8 golden seconds at ABSURD), coins and ARMORY (6 upgrades, looks, 3 tasks a day), stars per stage, champions at stages 8, 16, 24 ..., fire drums (from stage 2) and spike plates (from 4), a thief (stages 3, 8 step 5, not on champion stages), floor inlay per arena, glint before a blow, arrows for blows from outside the view.
- Test words (with ?dev): `coins=500`, `up=3`, `look=f2,p1,b1`, `nochamp`, `noart`.
- Swap to live and the portal package only when Eren asks: then drop `<base href="../">` and noindex, and decide whether to keep the aa2_ keys (they already carry the old progress over).
## 25 Aralık 2026: Absurd Arena CrazyGames istatistik paketi (Firebase)
- Eren: "oyuncuların ne kadar süre kaldığını nerede koptuğunu anlamam lazım". `python3 tools/make_cg_stats.py [firebase-config.json] [gizlilik-url]` CrazyGames'e gönderilen pakette (flag-guard/absurd-arena-crazygames.zip, 18 Ara, ce1c3b4) Firebase Analytics ölçümü, Ayarlar > PRIVACY satırları, oyun içi gizlilik paneli ve ilk açılışta oyunu durdurmayan küçük not ekler: flag-guard/absurd-arena-crazygames-stats.zip. Canlı oyun ve eski zip değişmez.
- Firebase SDK yerel paket (tools/stats/fb.js, firebase 13.5.1, esbuild ile tools/stats/fb-entry.js'ten). Ayar assets/aa-config.js içinde; config yoksa hiçbir şey gönderilmez. Çerez yerine tarayıcıda rastgele kimlik (ka_cid); oyuncu kapatabilir (ka_stats='0'); ?nostats, ?statsdebug (DebugView).
- Olaylar: aa_loaded, aa_menu, tutorial_begin, training_step (s<bölüm>_<adım>of<toplam>), tutorial_complete / training_end, level_start, level_end (success), aa_death, card_room, card_pick, aa_leave (where: loading, menu, training, fight, fell_screen, card_room, settings, card_test, test), aa_back. Bölüm başlangıcı startWave ve 1. bölümün portal başlangıcından gelir.

## GameDistribution, 2. paket (29 Aralık 2026)
- GD reddetti: ara reklam Replay, Next, Menu düğmelerinde de istenmeli. `ESBUILD=... python3 tools/make_gd.py <açılmış CrazyGames 29 Aralık paketi> <çıktı.zip>` yeni paketi akici sürümünden kurar (dal: aa-gamedistribution). CrazyGames SDK'sı ve Firebase bu pakette yok; canlı oyun ve CrazyGames paketi değişmez.
- Reklam kodu tools/gd.js (GDX.br): ilk açılıştaki ve menüdeki PLAY, düşüş ekranındaki FIGHT AGAIN / CONTINUE, yeni NEXT STAGE paneli (yalnızca bu pakette, her bölüm sonunda), MAIN MENU (bölüm sonu, düşüş, duraklatma). Reklam boyunca oyun durur, ses askıya alınır; reklam gelmezse en çok 8 sn sonra devam eder.
- Deneme sayfası: dal aa-gamedistribution-test, gdtest/ (SDK ve WebGL yerine taklit; sonuçlar ekranda). Gerçek reklam yalnızca GD panelinde denenir.
