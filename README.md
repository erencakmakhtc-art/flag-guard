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
- Sarı-siyah alanlara basınca taret kurulur.
- Türler: scout (hızlı, zikzak), brute (ağır, sersemlemez), leaper (alçak siperlerin üstünden atlar), her 5. dalgada boss.
- Silahların sabit geri tepme deseni var: ilk mermi tam isabet, seri atışta deseni fareyle karşıla. Kafa 2.5 kat, ayak 0.7 kat hasar.
- Cephane dalga arasında kendiliğinden dolmaz; 4 sandıktan E ile alınır.
- Peş peşe öldürmeler seri sayacını büyütür (5 / 10 / 15'te prim).

## Test modları (geliştirici)
Adrese parametre olarak eklenir, örnek: `http://localhost:8000/?demo=7&t=60`

| Parametre | İş |
|---|---|
| `demo=7` | otomatik pilot (bayrak da toplar); `lazy=1` ile zayıf oyuncu |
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
| `nolock=1` | fare kilidi olmadan oyna (otomasyon için) |
| `dbg=1` | `window.__fg` (renderer, game, monsters) |
| `pdb=1` | normal açılış, ekran görüntüsü alınabilir |
