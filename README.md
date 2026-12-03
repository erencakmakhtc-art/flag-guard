# Flag Guard

Tarayıcıda çalışan 3B dalga savunma oyunu (three.js, tek dosya: `index.html`).

## Nasıl açılır
1. Bu klasörde: `python3 -m http.server 8000`
2. Tarayıcıda: `http://localhost:8000/`
3. Ekrana tıkla, oyun başlar. (three.js CDN'den yüklenir; internet gerekir.)

## Kontroller
| Tuş | İş |
|---|---|
| WASD | hareket |
| Fare | nişan + ateş |
| Sağ tık | yakınlaştır |
| Shift | koş |
| Space | zıpla / tırman |
| C veya Ctrl | çömel (daha isabetli) |
| 1-5 | tabanca, pompalı, makineli, roketatar, kılıç |
| R | şarjör değiştir |
| E | cephane sandığından doldur |
| M | ses aç / kapa |

## Oynanış
- Canavarlar 4 kapıdan girer, 8 küçük bayrağı çalıp kendi kapılarına kaçmaya çalışır. 8 bayrak da giderse oyun biter.
- Taşıyıcıyı vur, bayrak düşer; üstünden geç, yerine götür.
- Sarı-siyah alanlara basınca taret kurulur (bedelsiz, kalıcı). Taretler yardım eder ama tek başına yetmez.
- Bayrak çalınınca ekranda yönü ve uzaklığı yazar (AHEAD / ON YOUR LEFT / ON YOUR RIGHT / BEHIND YOU). Büyük bayrağın dibindeki halka, bir bayrak taşınırken kırmızı atar.
- Boss gelince üstte can çubuğu, normal dalgada kalan düşman çubuğu görünür. Oyun bitince istatistikler yazılır.
- Türler: scout (hızlı, zikzak), brute (ağır, sersemlemez), leaper (alçak siperlerin üstünden atlar), her 5. dalgada boss.
- Silahların sabit geri tepme deseni var: ilk mermi tam isabet, seri atışta deseni fareyle karşıla. Kafa 2.5 kat, ayak 0.7 kat hasar.
- Cephane dalga arasında kendiliğinden dolmaz; 4 sandıktan E ile alınır.
- Peş peşe öldürmeler seri sayacını büyütür (5 / 10 / 15'te prim).

## Test modları (geliştirici)
Adrese parametre olarak eklenir, örnek: `http://localhost:8000/?demo=7&t=60`

| Parametre | İş |
|---|---|
| `demo=7` | otomatik pilot (bayrak da toplar); `lazy=1` ile zayıf oyuncu; `weapon=1-4` ile pilotun silahı |
| `demo=8` | oyuncu taretleri kurar, sonra bekler |
| `demo=9` | oyuncu boşta: yalnız takım (+ varsa taret) |
| `demo=10` / `12` | sandığa tırmanma / rampaya çıkma |
| `demo=11` / `13` / `14` | çömelip seri atış / kılıç / sandıkta E |
| `t=S` | sabit adımla S saniye ilerlet, o kareyi göster, sayıları sayfa başlığına yaz |
| `wave=N` | N. dalgadan başla |
| `gone=N` | N bayrak kayıpla başla |
| `top=44` | üstten kamera |
| `side=1` | yandan kamera |
| `look=p\|0\|1\|2` | oyuncu / takım arkadaşı yakın plan |
| `look=s\|r\|l\|b` | scout / brute / leaper / en büyük canavar yakın plan |
| `look=t` | ilk taret yakın plan; `dist=M` ile kamera uzaklığı |
| `audio=1` | ses ölçeri (tepe dBFS, çalan ses / 16, uzamsal, atılan); gerçek zamanlı koşuda bir kez tıkla |
| `nolock=1` | fare kilidi olmadan oyna (otomasyon için) |
| `dbg=1` | `window.__fg` (renderer, game, monsters) |
| `pdb=1` | normal açılış, ekran görüntüsü alınabilir |

## Ölçümler (3 Aralık 2026, Chrome)
- Otomatik pilotla (6.-7. dalga): 59,9 FPS, çizim çağrısı ortalama ~209, tepe ~310. 4 taret kuruluyken (3.-6. dalga): 57,7 FPS (en düşük 50), çizim çağrısı ortalama ~292, tepe ~381. Bellek 21-36 MB, artış yok.
- Ses: ana çıkışta tepe -4 dBFS, en çok 16 ses, susturma (M) her şeyi kapatır.
- Otomatik pilot (`demo=7`): 200 sn'de 5.-6. dalga, kayıpsız; 600 sn'de 11. dalga, 0-2 bayrak kaybı.
- Taret kurup bekleyen oyuncu (`demo=8`): 200 sn'de 5. dalga, ortalama 4 bayrak kaybı (8 koşu: 0-6).
- Testler rastlantısaldır; tek koşuya bakıp karar verme, birkaç kez koş.

## Hazır modeller

Canavarlar (ninja, ork, kurbağa, iblis) Quaternius'un "Ultimate Platformer Pack" paketinden; lisansı `assets/License_Monsters.txt` içinde. Modeller yüklenemezse oyun kodla kurulan yedek şekillerle çalışır (`?nopack=1` ile denenebilir).

## İkinci harita ve ejderha

- `?map=2` (ya da başlangıç ekranında 2 tuşu): DEPO haritası. Modeller, zemin dokusu ve gökyüzü Poly Haven'dan (polyhaven.com), CC0 lisanslı; `assets/map2/` içinde.
- Ejderha (Quaternius, CC0): üssün yanındaki mavi halkaya girince binilir. WASD uçar, SPACE yükselir, C alçalır, E iner; 35 saniye sonra yorulur.


## Hazine modu ve hazır asker

- Ortada hazine var: 10 sandık. 5 dakika dayanırsan kazanırsın; hazinenin %80'i (8 sandık) giderse oyun biter.
- Varsayılan harita artık DEPOT (2. harita). Eski saha için `?map=1` ya da başlangıç ekranında 1.
- Takım arkadaşı YAVUZ hazır modelden: `assets/Soldier.glb` (three.js örnek modeli, Mixamo 'Vanguard' karakteri). Kemikleri oyunun kendi yürüyüş/nişan sistemine bağlanır.

## Dev şövalyeler (yakın dövüş)

- Silah yok: herkes dev bir savaşçı. Oyuncu Zeus (kılıç + balta), arkadaşlar çelik zırhlı şövalyeler, düşmanlar koyu zırhlı dev savaşçılar.
- Sol tık: 3 vuruşlu kombo (üçüncüsü ağır). Sağ tık: dönerek vuruş (2,4 sn bekleme). 1 / 2 / Q / tekerlek: kılıç ↔ balta.
- Düşman darbesi can götürmez, geri savurur ve kısa süre sersemletir.
- Devlik hissi: karakterler büyütüldü, depodaki eşyalar küçültüldü, saha genişletildi (yarıçap 125), taretler de büyütüldü.
- Hazine: altın yığını, 620 para, mücevherler, açık büyük sandık, taç, külçeler.
- Modeller: `assets/war/zeus.glb` (kullanıcının kendi Meshy modeli + Mixamo "Pro Melee Axe Pack" hareketleri), şövalyeler `assets/Soldier.glb` gövdesi üzerine çelik doku, pelerin, kalkan, boynuz. Hareketler Zeus iskeletinden şövalye iskeletine dünya uzayında T-poz düzeltmesiyle aktarılır.
- Ayaklar: her karede en alçak ayak kemiği ölçülür, gövde ona göre kaldırılır; karakter zemine girmez.
- Test: `?demo=7&t=310` (bot tam maç), `?demo=8` (taret), `?demo=9` (yalnız arkadaşlar), `&nolock=1&dbg=1` ile `window.__fg`.
