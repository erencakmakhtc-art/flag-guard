# Flag Guard — Teslim Özeti (3 Aralık 2026)

Bu gece DeepSeek sohbetinin verdiği görevler sırayla uygulandı; her adım otomatik testle doğrulanıp ayrı commit edildi. Yayınlanmadı, klasör dışına çıkılmadı.

## Bu gece eklenenler (son adımlar)
- Silahlar: yeni silah modelleri, namlu alevi, duman, atış başına geri tepme, mermi izleri; pompalıda tek kalın iz + isabet tozu.
- Animasyon: canavarlar vurulunca itilir, ezilir, yana yatar; kafadan vuruşta baş geri gider; ölürken çöker. Askerlerde adım salınımı ve kişiye özel yürüyüş.
- HUD: boss can çubuğu, dalga ilerleme çubuğu, bayrak sayacında kayıp / taşınan / tehlike işaretleri, oyun sonu istatistikleri.
- Ses: karıştırıcı + sıkıştırıcı, 16 ses sınırı, uzamsal adım / taret / takım ateşi, adım sesleri, üç parçalı dolum sesi, boss uğultusu, `?audio=1` ölçer.
- Taret: yeni görünüm, kurulum animasyonu, namlu alevi, kovan; pedlerde nabız ve ok. Kameraya 4 m'den yakınken yarı saydam olur.
- Bayrak: kapma hamlesi, taşırken savrulma ve geriye bakma, yay çizerek düşme, dikilirken yükselme; "FLAG STOLEN" altında yön ve uzaklık.
- Son rötuş: oyun sonu istatistikleri, yerde 5 sn kalan kovanlar, büyük bayrağın dibinde halka, daha okunur bayrak mesajları.
- Daha önceki adımlar (sanat yönü, canavar tasarımı, his katmanı, performans) için: `git log`.

## Nasıl açılır
1. Klasörde: `python3 -m http.server 8000`
2. Tarayıcıda: `http://localhost:8000/`
3. Ekrana tıkla, oyna.

## Senin denemen gerekenler (ben deneyemedim)
1. **Fareyle nişan ve atış hissi** — otomasyon fare kilidi alamıyor.
2. **Sesler** — hiçbirini kulakla dinlemedim. Adım, dolum, boss uğultusu, bayrak sesleri hoş mu, fazla mı?
3. **Taret kurma** — pede yürü, kurulum animasyonunu ve ateşini izle.
4. **Bayrak döngüsü** — kapma, düşme, dikme animasyonları gözle onaylanmadı.
5. **Tırmanma** — sandığa / platforma Space ile.
6. **Oyun sonu ekranı** — istatistik satırları doğru mu.

## Bilerek bırakılanlar
- Menü yok (istemedin).
- 4 taret kuruluyken sahne biraz ağır (ortalama 57,7, en düşük 50 FPS); taretsiz oyunda 60 FPS.
- Taretler tek başına yetmez: taret kurup bekleyen oyuncu 200 sn'de ortalama 4 bayrak kaybediyor.
- Son bayrak çok zor düşüyor (tek hırsız kuralı + üç koruyucu); kalabalık canavar o sırada boşta bekliyor. Karar senin: böyle mi kalsın, son bayraklarda birden çok hırsız mı olsun?
- Ayrıntılar: `KNOWN_ISSUES.md`.
