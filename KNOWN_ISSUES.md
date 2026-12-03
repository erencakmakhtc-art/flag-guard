# Bilinen Sorunlar / Sınırlar (3 Aralık 2026)

## Elle denenmedi
- Otomasyon fare kilidi (pointer lock) alamadığı için **gerçek fareyle nişan alma**, taret pedine yürüme ve tırmanma elle denenmedi. Aynı mekanikler otomatik testlerde (demo=7, 8, 10, 12) geçiyor.
- **Sesleri kimse kulakla dinlemedi.** Seviyeler ölçüldü (tepe -4 dBFS, kırpılma yok, 16 ses sınırı, sızıntı yok) ama tonların hoş olup olmadığı bilinmiyor: adım sesleri, dolum sesleri, boss uğultusu (40 + 60 Hz; küçük hoparlörde duyulmayabilir), bayrak sesleri.
- Kısa süren animasyonların (bayrak kapma hamlesi, düşerken yay, dikilirken yükselme, taretin namlu alevi) tek tek karesi yakalanmadı; kodda var, hatasız çalışıyor, gözle onaylanmadı.
- Oyun sonu ekranındaki sayaçlar gerçek oyunda sayıyor (ölçüldü), ama dolu bir oyun sonu ekranının görüntüsü alınmadı.

## Görsel
- (Giderildi) Taret kameranın önünü kapatıyordu: artık kamera 4 m'den yakınken taret yarı saydamlaşır. Gerçek zamanlı koşuda test kamerasıyla doğrulandı (ilk hali yalnız sabit adımlı testte çalışıyordu, düzeltildi); oyuncu yürürken elle denenmedi.
- Taretin namlu alevi gerçek zamanlı izlemede fazla büyük ve beyaz çıktı, küçültüldü; yeni hali gözle onaylanmadı.
- Canavarların kolu yok; bayrağı "uzanarak" değil gövde hamlesiyle kapar.
- Bayrak taşıyan canavarın gözleri renk değiştirmez (yüzler tür başına tek geometri); taşıyıcı turuncu yanıp söner ve üstünde işaret döner.
- Gölge yumuşatma ayarı etkisiz (PCFSoft), olduğu gibi kaldı.

## Performans
- 57-60 FPS; çizim çağrısı ortalama ~205, yoğun anda (27 canavar) ~450. FPS düşmüyor.
- Son ölçüm (temiz sekme, gerçek zamanlı): otomatik pilot, 6.-7. dalga, 60 sn: 59,9 FPS (en düşük 54,9), çizim çağrısı ortalama 209, tepe 310. Bu, ses ve taret işlerinden önceki ölçümle aynı (ortalama ~205); gerileme yok.
- 4 taret kurulu, oyuncu ortada dururken (3.-6. dalga, 181 sn): 57,7 FPS (en düşük 50,2), çizim çağrısı ortalama 292, tepe 381. Taretli sahne daha ağır; taretin küçük parçalarının ve kovanların gölgesi kapatıldı ama bu sayı değişmedi (kazanç ölçülemedi).
- Bellek (temiz sekme, 181 sn): 21-36 MB arasında, artış eğilimi yok. Aynı gece çok kez yeniden yüklenen sekmede 70-99 MB görüldü.
- (Giderildi) Canavar başına bir geometri sızıyordu (parlayan yüz parçaları malzeme kimliğiyle anahtarlanıyordu): dakikada ~15 artış. Düzeltmeden sonra 60 sn'de 31 canavar doğup ölürken sayı 341 → 343. Son dayanıklılık koşusu (216 sn, ses açık): 59,9 FPS, en düşük 55, hata yok, ses tepe -3,6 dBFS.

## Denge
- Taret kurup bekleyen oyuncu 200 sn'de ortalama 4 bayrak kaybeder. Bu, 13. adım sürümünde de aynıydı (8'er koşu: 3,75 ve 4,0); son eklenen görsel/ses işleri dengeyi değiştirmedi.
- 15 dakikalık hızlı koşu (tek koşu, rastlantısal): iyi otomatik pilot 14. dalga, 3 bayrak kaybı; zayıf pilot 12. dalga, 6-7 bayrak kaybı. İkisinde de oyun bitmedi, hata yok. Daha sonrası ölçülmedi.
- Son bayrak çok zor düşüyor: tek bayrak kalınca aynı anda yalnız bir canavar ona yönelir (bayrak başına tek hırsız kuralı), kalan 20-30 canavar ortada hedefsiz bekler ve üç takım arkadaşı o tek bayrağı korur. 9. dalgada 7 bayrak kayıpla başlayan oyuncusuz koşu 90 sn'de bitmedi; bayrak çalındı, geri alındı, yeniden çalındı. Hata değil ama oyun sonu geç geliyor ve kalabalık boşta duruyor; istersen son bayraklarda birden çok hırsıza izin verilebilir (mekanik değişikliği olduğu için bu gece dokunulmadı).
  - 15 dakikalık oyuncusuz koşular: baştan başlayınca 6-7 kayıpla oyun bitmedi; 5. dalgada 7 kayıpla başlayınca son bayrak 15 dakikada hiç düşmedi; 8. dalgada 6 kayıpla başlayınca oyun bitti. Yani oyun sonu mümkün ama çoğu zaman çok geç.

## Tasarımdan sapmalar
- Takım arkadaşları ve canavarlar beton platformlara çıkmaz; platformlar oyuncuya özel yüksek mevzi.
- Brute "tarete 2 kat hasar" yerine: taret mermileri brute'a yarı hasar verir.
- Takım arkadaşlarının vuruş kutusu yok (dost ateşi yok).
- Çalınan bayrağın yeri pusula yönüyle değil oyuncunun bakışına göre yazılır.
- Asker adım sesleri sabit aralıkla değil, bacak animasyonundaki her basışta çalar.

## Kapsam dışı
- Tek arena, menü yok (istenmedi), kayıt / yüksek skor yok, dokunmatik kontrol yok, yayınlanmadı.
