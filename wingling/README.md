# Wingling

Tarayıcıda çalışan açık dünya uçuş oyunu (three.js). Küçük bir ejderha yavrusu büyür, dokuz ada arasında serbestçe uçar ve fırtınanın dağıttığı on kardeş yumurtasını bulur. Son fırtına yılanı yenilince yuvada taşa dönmüş anne uyanır.

Canlı: https://erencakmakhtc-art.github.io/flag-guard/wingling/

## Kontroller
| Tuş | İş |
|---|---|
| WASD / oklar | yürü, uçarken yön ver |
| Space | zıpla; basılı tutunca kanat çırpıp yüksel |
| Shift ya da sağ tık | dalış, hız |
| Sol tık ya da F | ateş |
| Fare | bakış |
| M | harita (yanan fenere tıklayınca oraya gider) |
| P / Esc | menü |

Telefonda sol yarı yön çubuğu, sağda uçma, dalış ve ateş düğmeleri; boş yerde sürükleyince bakış. Oyun kolu da çalışır.

## Klasör
- `src/` oyun kodu, `art/` modelleri ve arazi haritasını üreten kod, `data/` üretilen dosyalar
- `build/build.sh` paketler; `ART=1` ile modelleri ve haritayı da baştan üretir
- Adrese `?dev&q=0..2` eklenince grafik seviyesi sabitlenir ve uyarlama kapanır

## Kaynaklar
- Müzik: Tanner Helland (The Forest Awakes, Find You, Lost Islands, Home, Cyaron's Gate), CC BY 4.0, https://github.com/tannerhelland/free-music. Oyunun giriş ekranındaki ad ve bağlantı kalmalı.
- Sesler: SFX Kit by Wyzowl (CC0, npm `@fastmotion/sfx`) ve Absurd Arena'nın ElevenLabs sesleri; `build/audio.py` bunlardan kesip karıştırır.
- Yazı tipi: Fredoka (OFL)
