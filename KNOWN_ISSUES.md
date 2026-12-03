# Bilinen Sorunlar / Sınırlar

## Elle denenmedi
- Otomasyon fare kilidi (pointer lock) alamadığı için **gerçek fareyle nişan alma**, taret kurmaya yürüme ve tırmanma elle denenmedi. Aynı mekanikler otomatik testlerde (demo=7, 8, 10, 12) geçiyor.
- Sesler yalnız kodda ve hatasız çalıştığı ölçüsünde doğrulandı; kulakla dinlenmedi.

## Performans
- Ölçüm (Chrome, gerçek zamanlı otomatik pilot, 6.-11. dalga): 57-60 FPS, çizim çağrısı ortalama ~205, yoğun anda (27 canavar) tepe ~450. FPS düşmüyor.
- Bellek 8 dakikada şişmiyor (41 MB başlangıç, GC sonrası 35 MB).

## Tasarımdan sapmalar
- Takım arkadaşları ve canavarlar beton platformlara çıkmaz; platformlar oyuncuya özel yüksek mevzi.
- Brute "tarete 2 kat hasar" yerine: taret mermileri brute'a yarı hasar verir.
- Takım arkadaşlarının vuruş kutusu yok (dost ateşi yok).
- Gölge yumuşatma ayarı etkisiz (PCFSoft), olduğu gibi kaldı.
- Boss'un can çubuğu yok.

## Kapsam dışı
- Tek arena, menü yok, kayıt / yüksek skor yok.
