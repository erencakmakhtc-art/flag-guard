# Bilinen Sorunlar / Sınırlar (3 Aralık 2026)

## Elle denenmedi
- Otomasyon fare kilidi (pointer lock) alamadığı için **gerçek fareyle nişan alma**, taret pedine yürüme ve tırmanma elle denenmedi. Aynı mekanikler otomatik testlerde (demo=7, 8, 10, 12) geçiyor.
- **Sesleri kimse kulakla dinlemedi.** Seviyeler ölçüldü (tepe -4 dBFS, kırpılma yok, 16 ses sınırı, sızıntı yok) ama tonların hoş olup olmadığı bilinmiyor: adım sesleri, dolum sesleri, boss uğultusu (40 + 60 Hz; küçük hoparlörde duyulmayabilir), bayrak sesleri.
- Kısa süren animasyonların (bayrak kapma hamlesi, düşerken yay, dikilirken yükselme, taretin namlu alevi) tek tek karesi yakalanmadı; kodda var, hatasız çalışıyor, gözle onaylanmadı.
- Oyun sonu ekranındaki sayaçlar gerçek oyunda sayıyor (ölçüldü), ama dolu bir oyun sonu ekranının görüntüsü alınmadı.

## Görsel
- (Giderildi) Taret kameranın önünü kapatıyordu: artık kamera 4 m'den yakınken taret yarı saydamlaşır. Gerçek oyunda gözle onaylanmadı.
- Canavarların kolu yok; bayrağı "uzanarak" değil gövde hamlesiyle kapar.
- Bayrak taşıyan canavarın gözleri renk değiştirmez (yüzler tür başına tek geometri); taşıyıcı turuncu yanıp söner ve üstünde işaret döner.
- Gölge yumuşatma ayarı etkisiz (PCFSoft), olduğu gibi kaldı.

## Performans
- 57-60 FPS; çizim çağrısı ortalama ~205, yoğun anda (27 canavar) ~450. FPS düşmüyor.
- Ses + 4 taret sonrası yeniden ölçüldü (276 sn, 3.-7. dalga, ses ölçeri açık): ortalama 57 FPS, bir saniyelik en düşük 49; çizim çağrısı ortalama 290, tepe 414. Önceki ölçüme göre (taretsiz: ortalama 205, en düşük 57 FPS) biraz ağır; fark taretlerden geliyor (her biri ~25 parça). Taretlerin küçük parçaları artık gölge düşürmüyor; bu değişiklikten sonra ölçüm yinelenmedi.
- Bellek: aynı koşuda 70-99 MB arasında dalgalandı, artış eğilimi yok. Önceki ölçüm 35-41 MB idi; sekme birçok kez yeniden yüklendiği için iki sayı doğrudan karşılaştırılamaz.

## Denge
- Taret kurup bekleyen oyuncu 200 sn'de ortalama 4 bayrak kaybeder. Bu, 13. adım sürümünde de aynıydı (8'er koşu: 3,75 ve 4,0); son eklenen görsel/ses işleri dengeyi değiştirmedi.
- 11. dalgadan sonrası ölçülmedi.

## Tasarımdan sapmalar
- Takım arkadaşları ve canavarlar beton platformlara çıkmaz; platformlar oyuncuya özel yüksek mevzi.
- Brute "tarete 2 kat hasar" yerine: taret mermileri brute'a yarı hasar verir.
- Takım arkadaşlarının vuruş kutusu yok (dost ateşi yok).
- Çalınan bayrağın yeri pusula yönüyle değil oyuncunun bakışına göre yazılır.
- Asker adım sesleri sabit aralıkla değil, bacak animasyonundaki her basışta çalar.

## Kapsam dışı
- Tek arena, menü yok (istenmedi), kayıt / yüksek skor yok, dokunmatik kontrol yok, yayınlanmadı.
