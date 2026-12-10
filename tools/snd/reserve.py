#!/usr/bin/env python3
# The reserve: sounds made now for choosing from later (impacts, robots, people, menus, cards, the flow of a game, the air of each
# arena, speech and war cries). Nothing here goes into the game by itself: the takes are kept OUTSIDE the repository, in ~/SesArsivi,
# with a page to listen to them (index.html there). Whatever is chosen later goes through src.py / build.py like every other sound.
#   python3 reserve.py credits            credits left, and whether the service lets us generate at all
#   python3 reserve.py plan               what would be made, in which order, and what it is expected to cost
#   python3 reserve.py gen [--share 0.7]  make the missing takes in order until the share of the credits is spent (default 70% of
#                                         what was left when the first run started; the figure is kept in state.json, so a second
#                                         run goes on against the same budget and never spends past it)
#   python3 reserve.py page               write the listening page and manifest.json from what is on disk
# The key is read from ~/.elevenlabs_key and is never stored here or printed.
import html, json, os, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

LIB = os.path.expanduser('~/SesArsivi'); STATE = os.path.join(LIB, 'state.json'); API = 'https://api.elevenlabs.io/v1'
Q = ', high quality game sound effect, isolated single sound, close and clean, no music, no voice'
UI = ', polished game user interface sound, short, clean, dry, no voice, no music bed'
MU = ', short cinematic game stinger, no vocals'
AM = ', seamless steady ambience bed, no music, no voices, no sudden loud events'

# id: (label for the page, takes, seconds, text)                                              (sound generation)
SFX = {
 'carpma': ('Çarpma: robot, insan, zırh', {
  'bodyslam':    ('İki zırhlı gövde çarpışması', 3, 1.2, 'Two heavy armored fighters collide at full run, shoulder into chest: one massive dull body impact with rattling steel plates' + Q),
  'robotpunch':  ('Robot yumruğu insana', 3, 1.0, 'A heavy metal robot fist punches a man in padded leather armor: one deep dull thud with a short leather creak, the air knocked out' + Q),
  'humanhit':    ('İnsan vuruşu robota', 3, 1.0, 'A bare fist and forearm slam into the hollow steel chest plate of a robot: one dull resonant metallic bong' + Q),
  'shieldbash':  ('Kalkan darbesi', 3, 1.0, 'A steel shield is rammed hard into an armored body: one heavy flat metallic slam with a short low ring' + Q),
  'kick':        ('Tekme (zırha)', 3, 0.8, 'A hard boot kick into an armored chest: one short heavy thud with a metal plate rattle' + Q),
  'helmet':      ('Miğfere darbe', 3, 1.0, 'A hard blow lands on a steel helmet: one sharp metallic clang that rings like a small bell for a moment' + Q),
  'crit':        ('Kritik vuruş', 3, 1.0, 'A devastating critical sword hit on armor: one extra crunchy metal impact with a deep sub bass punch and a short sharp crack' + Q),
  'knockdown':   ('Yere serilme ve yuvarlanma', 3, 1.5, 'An armored fighter is knocked off his feet and rolls over packed sand: a heavy thud, then tumbling and rattling armor plates' + Q),
  'slash':       ('Deri zırha kesik', 3, 0.8, 'A sharp blade slashes across thick leather armor: one quick tearing rip with a short whoosh' + Q),
  'stab':        ('Hançer saplama', 3, 0.6, 'A quick dagger thrust into a gap between armor plates: one short sharp metallic stab with a tight scrape' + Q),
  'hammer':      ('Çekiç / künt darbe', 3, 1.0, 'A heavy war hammer lands on a steel breastplate: one huge blunt metal impact, the plate caves in with a deep clunk' + Q),
  'cleave':      ('Büyük balta yarması', 3, 1.2, 'A giant two handed axe cleaves down into armor: one brutal heavy chopping impact, thick metal splitting' + Q),
  'scythesw':    ('Tırpan savurma', 3, 1.0, 'A long war scythe swung in a wide arc: one long curved airy whoosh with a thin metallic sing at the end' + Q),
  'scythehit':   ('Tırpan vuruşu', 3, 1.0, 'A war scythe blade hooks and rips across steel armor: a sharp metal bite, then a short screeching drag' + Q),
  'beamsw':      ('Işın kılıcı savurma', 3, 1.0, 'An energy sword swung fast through the air: one humming electric whoosh that rises and falls in pitch' + Q),
  'beamhit':     ('Işın kılıcı vuruşu', 3, 1.0, 'An energy blade strikes metal armor: one searing sizzling impact with a burst of hot sparks and a short electric crackle' + Q),
  'whirl':       ('Dönerek savurma (girdap)', 2, 2.0, 'A fighter spins round three times with a long blade held out: three fast whooshes in a row, each a little faster and higher' + Q),
  'groundpound': ('Yere indirilen silah', 2, 1.2, 'A heavy weapon is slammed down into packed sand: one deep earthy boom with a burst of sand and small stones' + Q),
  'stomp':       ('Dev adım / tepinme', 3, 1.0, 'A giant war machine stamps one foot down: one very deep ground shaking thud with a low metallic groan' + Q),
  'guardbreak':  ('Savunma kırılması', 2, 1.0, 'A raised guard is smashed aside: a loud steel clash, then the blade is knocked away with a harsh ringing scrape' + Q),
  'weaponbreak': ('Silah kırılması', 2, 1.0, 'A steel sword blade snaps in two under a blow: one sharp bright metallic crack and a short ringing ping of the broken piece' + Q),
  'weapondrop':  ('Silahın yere düşmesi', 2, 0.8, 'A steel sword dropped flat onto hard packed sand: one dull metallic clatter that settles at once' + Q),
  'wallslam':    ('Duvara çarpma', 2, 1.2, 'An armored body is thrown against a stone wall: one heavy slam, stone dust and a clatter of plates' + Q),
  'sparkhit':    ('Kıvılcımlı vuruş', 2, 1.0, 'A sword glances off a steel robot arm: a hard scraping clang with a quick spray of sparks' + Q),
  'crush':       ('Metal ezilmesi', 2, 1.5, 'A steel robot limb is crushed in a powerful grip: metal groans, buckles and crunches, a short hydraulic hiss' + Q),
 }),
 'robot': ('Robot', {
  'servo':       ('Servo hareketi', 4, 0.6, 'One short robotic servo motor movement, a quick precise mechanical whirr of a robot arm joint' + Q),
  'boot':        ('Açılış / güç gelmesi', 2, 2.0, 'A combat robot powers on: a rising electric hum, relays clicking in, a short confident power up tone' + Q),
  'shutdown':    ('Kapanış / güç kesilmesi', 2, 2.0, 'A combat robot shuts down: its motors wind down quickly in pitch to silence with a last tired click' + Q),
  'alert':       ('Uyarı bip', 3, 0.6, 'A short urgent robotic alert chirp, two quick synthetic beeps of a war machine noticing an enemy' + Q),
  'chirp':       ('Robot sesi (kelimesiz)', 3, 1.0, 'A robot answers with a short wordless synthetic vocal chirp, a few modulated electronic tones like a small machine talking', ),
  'hiss':        ('Hidrolik tıslama', 2, 1.0, 'One sharp hydraulic piston release, a burst of compressed air from a heavy machine' + Q),
  'stepstone':   ('Robot adımı: taş', 3, 0.5, 'One single footstep of a heavy metal robot on flat stone paving: a hard clack with a small metallic clink' + Q),
  'stepwood':    ('Robot adımı: tahta iskele', 3, 0.5, 'One single footstep of a heavy metal robot on a wooden dock: a hollow wooden thump with a small creak' + Q),
  'stepsnow':    ('Robot adımı: kar', 3, 0.5, 'One single footstep of a heavy metal robot in deep snow: a soft crunching compress with a faint metal clink' + Q),
  'stepgrass':   ('Robot adımı: çimen', 3, 0.5, 'One single footstep of a heavy metal robot on grass and soft earth: a muffled thud with a small rustle' + Q),
  'land':        ('Sıçrayıp konma', 2, 0.8, 'A heavy robot lands from a jump on packed sand: one solid double thud with shock absorbers compressing' + Q),
  'droppod':     ('Gökten inen dost', 3, 1.8, 'A heavy armored warrior drops from the sky and lands: a fast falling whoosh, then a huge ground slam with dust' + Q),
  'short':       ('Kısa devre / hasar', 3, 1.0, 'A damaged robot short circuits: a sharp electric crackle and buzz, a few sparks, a stuttering motor' + Q),
  'explode':     ('Küçük patlama', 2, 1.5, 'A small combat robot blows apart: one tight punchy explosion, then metal pieces raining on the ground' + Q),
  'giantstep':   ('Dev robot adımı', 3, 0.8, 'One footstep of an enormous walking war machine: a very deep heavy thud with a slow hydraulic sigh' + Q),
  'lockon':      ('Hedef kilidi', 2, 0.8, 'A targeting system locks on: quick rising electronic ticks ending in one firm confirmation tone' + UI),
  'repair':      ('Onarım / iyileşme', 2, 1.5, 'A robot is repaired in an instant: a fast ratchet, a warm rising energy hum and a soft click as a plate locks home' + Q),
 }),
 'insan': ('İnsan (ses teli dışı)', {
  'stepsand':    ('İnsan adımı: kum', 2, 0.5, 'One single footstep of a man in leather boots on dry sand: a soft gritty crunch' + Q),
  'stepstoneh':  ('İnsan adımı: taş', 2, 0.5, 'One single footstep of a man in leather boots on stone paving: a firm short tap' + Q),
  'cloth':       ('Kumaş / deri hareketi', 2, 0.6, 'A quick movement of a man in leather and cloth gear: a short rustle and a soft leather creak' + Q),
  'bodyfall':    ('Zırhsız gövde düşmesi', 2, 1.0, 'A man without armor falls heavily onto sand: one soft heavy thud and a short slide' + Q),
  'breath':      ('Yorgun nefes', 2, 2.0, 'A tired fighter breathing hard after a fight, three heavy breaths in and out, close, no words'),
  'heart':       ('Kalp atışı (can az)', 1, 3.0, 'A slow heavy heartbeat, low and close, steady double thumps, tense, no music'),
 }),
 'menu': ('Menü ve arayüz', {
  'click':       ('Düğme tıklama', 4, 0.5, 'A single soft button click, a small solid tick of metal on wood' + UI),
  'hover':       ('Üzerine gelme', 3, 0.5, 'A very soft subtle tick as a cursor moves onto a menu button, light and airy' + UI),
  'confirm':     ('Onay', 3, 0.7, 'A satisfying confirm sound, a short bright metallic chime with a firm low thump under it' + UI),
  'back':        ('Geri', 3, 0.5, 'A soft short back sound, a low muted wooden tap falling slightly in pitch' + UI),
  'error':       ('Olmaz / hata', 2, 0.6, 'A short dull refusal sound, a muted low double knock, not harsh' + UI),
  'open':        ('Panel açılışı', 2, 0.7, 'A panel slides open: a short smooth airy whoosh ending in a soft click' + UI),
  'close':       ('Panel kapanışı', 2, 0.6, 'A panel slides shut: a short soft whoosh falling in pitch and a small thud' + UI),
  'toggle':      ('Aç / kapa', 2, 0.5, 'A small switch flicked, one crisp mechanical click' + UI),
  'start':       ('Oyunu başlat', 3, 1.2, 'A bold game start sound: a sword drawn with a bright ringing shing over one deep drum hit' + UI),
  'pause':       ('Duraklat', 2, 0.7, 'A soft pause sound, two muted falling tones, calm' + UI),
  'resume':      ('Devam', 2, 0.7, 'A soft resume sound, two muted rising tones, calm and ready' + UI),
  'tick':        ('Geri sayım tik', 2, 0.5, 'One countdown tick, a short dry clock like click with a little weight' + UI),
  'go':          ('Geri sayım: başla', 2, 0.8, 'A countdown go signal, one strong bright rising hit that says begin' + UI),
  'notify':      ('Bildirim', 2, 0.8, 'A gentle notification, two soft warm bell tones rising' + UI),
  'unlock':      ('Kilit açılması', 2, 1.2, 'Something is unlocked: a heavy iron lock clicks open, followed by a short bright shimmer' + UI),
  'coin':        ('Ödül / para', 2, 0.8, 'A reward is collected: a few gold coins dropping into a pouch with a bright little ring' + UI),
  'save':        ('Kaydedildi', 2, 0.7, 'A quiet saved sound, a quill scratch and a soft stamp' + UI),
 }),
 'kart': ('Kartlar', {
  'deal':        ('Kartların dağıtılması', 3, 1.0, 'Three large heavy cards dealt quickly onto a wooden table, three crisp flicks in a row' + UI),
  'flip':        ('Kart çevirme', 3, 0.6, 'One large heavy card flipped over, a crisp papery snap with a faint magical shimmer' + UI),
  'cardhover':   ('Karta gelince parıltı', 2, 0.6, 'A soft magical shimmer, a brief sparkle of fine high chimes, gentle' + UI),
  'pickc':       ('Kart seçimi: sıradan', 2, 1.2, 'A card is chosen: a firm low thump and a short warm rising tone' + UI),
  'pickr':       ('Kart seçimi: nadir', 2, 1.5, 'A rare card is chosen: a firm thump, a rising shimmer and a bright clear chime' + UI),
  'picke':       ('Kart seçimi: destansı', 3, 2.0, 'An epic power is granted: a deep impact, a fast rising surge of energy and a brilliant ringing burst of light' + UI),
  'burn':        ('Seçilmeyenlerin sönmesi', 2, 1.0, 'Two cards fade away into embers: a soft airy burn and a few dying sparks' + UI),
  'upgrade':     ('Güçlenme uygulandı', 2, 1.2, 'A warrior grows stronger: a short rising metallic power up with a solid armored clank at the end' + UI),
 }),
 'akis': ('Oyun akışı', {
  'stageclear':  ('Bölüm bitti', 3, 2.0, 'A short triumphant stage clear sting: two bold brass notes rising over one drum hit' + MU),
  'arenaclear':  ('Arena bitti (büyük)', 3, 4.0, 'A grand victory fanfare for a conquered arena: heroic brass and big drums, proud, a clear final chord' + MU),
  'defeat':      ('Düşüş', 3, 3.0, 'A dark defeat sting: one low heavy drum hit and a slow falling brass note that dies away' + MU),
  'record':      ('Yeni rekor', 2, 2.5, 'A bright new record sting: quick rising brass run ending on a shining high chord with a cymbal' + MU),
  'boss':        ('Kaptanlar geliyor', 3, 3.0, 'An ominous arrival: one enormous low drum hit, a dark brass swell, heavy and threatening' + MU),
  'horn':        ('Savaş borusu', 3, 3.0, 'A single long deep war horn blast across an open arena, brassy and commanding, one note, starts at once, no drums'),
  'drums':       ('Savaş davulları', 2, 3.0, 'Big war drums, a short fast pounding roll that ends on one huge hit, starts at once, no melody'),
  'gateopen':    ('Demir kapının açılması', 2, 2.5, 'A huge iron portcullis is winched up: heavy chains rattling and old iron grinding, ends with a solid lock' + Q),
  'gateclose':   ('Demir kapının kapanması', 2, 2.0, 'A huge iron portcullis drops shut: chains running out and one massive iron slam' + Q),
  'portal':      ('Sihirli geçit', 2, 2.5, 'A magical portal tears open: a deep rising hum, a rush of wind and a bright ringing burst' + Q),
  'travel':      ('Arena değişimi geçişi', 2, 2.5, 'A fast journey whoosh: a long rush of wind passing by that swells and ends in a soft deep thump of arrival' + Q),
  'rise':        ('Yeniden kalkış', 2, 2.5, 'A fallen warrior is raised again: a warm rising glow of energy, a deep breath of power and a firm armored stand up clank' + Q),
  'levelup':     ('Dost seviye atladı', 2, 1.2, 'A quick level up: a short bright rising three note chime with a metal ring' + UI),
  'lowhp':       ('Can az uyarısı', 2, 1.0, 'A tense low warning pulse, two dark muted throbs' + UI),
 }),
 'ortam': ('Arena ortamı (döngü)', {
  'forest':      ('Orman kalesi', 1, 8.0, 'A deep old forest in daylight: wind moving through leaves, a few distant birds, calm' + AM),
  'peak':        ('Demir zirve (kar, rüzgâr)', 1, 8.0, 'A high snowy mountain pass: cold wind gusting steadily over rock and iron, lonely' + AM),
  'dunes':       ('Kızıl kum tepeleri', 1, 8.0, 'An open desert: dry warm wind and fine sand hissing over dunes, wide and empty' + AM),
  'harbor':      ('Gece limanı', 1, 8.0, 'A harbor at night: slow waves lapping at wooden docks, ropes and ship timbers creaking, a far gull' + AM),
  'capital':     ('Başkent', 1, 8.0, 'A great marble city square seen from a high terrace: banners flapping in the wind, a distant bell now and then' + AM),
  'torch':       ('Meşaleler', 1, 6.0, 'Several big torches burning close by: steady crackling flames with soft flutter' + AM),
  'thunder':     ('Gök gürültüsü', 2, 3.0, 'One long rolling thunderclap far over the hills, deep, with a slow rumble dying away' + Q),
 }),
 'genel': ('Genel (başka oyunlar için)', {
  'powerup':     ('Güç toplama', 2, 1.0, 'A power up is collected: a quick bright rising synth sweep with a sparkle' + UI),
  'pickup':      ('Eşya toplama', 2, 0.6, 'A small item is picked up: one short bright pop with a tiny chime' + UI),
  'jump':        ('Zıplama', 2, 0.6, 'A character jumps: one short springy whoosh rising in pitch' + UI),
  'explosion':   ('Patlama', 2, 2.0, 'One big cinematic explosion: a hard punch, a deep boom and falling debris' + Q),
  'ballkick':    ('Top vuruşu', 3, 0.6, 'A leather football kicked hard: one tight punchy thump' + Q),
  'ballbounce':  ('Top sekmesi', 2, 0.6, 'A football bouncing once on hard ground: one short hollow rubbery bounce' + Q),
  'whistle':     ('Hakem düdüğü', 2, 1.0, 'One sharp referee whistle blast, short and clear' + Q),
  'engine':      ('Tank motoru (döngü)', 1, 4.0, 'A heavy tank engine idling steadily: a deep diesel rumble with a slow mechanical clatter' + AM),
  'cannon':      ('Top atışı', 2, 1.5, 'One heavy tank cannon shot: a huge sharp blast and a deep rolling boom' + Q),
  'gear':        ('Çark dönmesi', 2, 0.8, 'A brass gear turns one notch: a clean ratcheting mechanical click with a soft ring' + UI),
  'squeak':      ('Fare cıyaklaması', 2, 0.6, 'One tiny cute mouse squeak, short and bright' + Q),
 }),
}
LOOPS = {'forest', 'peak', 'dunes', 'harbor', 'capital', 'torch', 'engine', 'heart'}

# voices already on the account (premade ones and the two made earlier for fighters); the cloned and themed voices of other projects are left alone
VOICES = {'george': 'JBFqnCBsd6RMkjVDRZzb', 'daniel': 'onwK4e9ZLuTAKqWW03F9', 'bill': 'pqHfZKP75CvOlQylNhV4', 'brian': 'nPczCjzI2devNBz1zQrb', 'adam': 'pNInz6obpgDQGcFmaJgB',
          'harry': 'SOYHLrjzK2X1ezoPC6cr', 'callum': 'N2lVS1w4EtoT3dr4eOWO', 'charlie': 'IKne3meq5aSn9XLyUdCD', 'liam': 'TX3LPaxmHKxFdv7VOQHJ', 'lily': 'pFZP5JQG7iQjIQuC4Bku', 'alice': 'Xb7hH8MSUJpSbSDYk0k2'}
# group: (label, voices, {id: (label, text)})      one take for each voice named                (speech, model eleven_v3)
TTS = {
 'spiker': ('Konuşma: spiker', ['george', 'bill', 'lily'], {
  'welcome':   ('Karşılama', '[grand, booming herald] Welcome to the Knight Arena!'),
  'fight':     ('Dövüş!', '[loud, sharp command] Fight!'),
  'next':      ('Sıradaki bölüm', '[announcing loudly] Next stage!'),
  'captains':  ('Kaptanlar geliyor', '[ominous, slow] The captains are coming.'),
  'cleared':   ('Arena temizlendi', '[triumphant, loud] Arena cleared!'),
  'card':      ('Kartını seç', '[warm, inviting] Choose your card.'),
  'newarena':  ('Yeni arena', '[grand] A new arena awaits.'),
  'fell':      ('Düştün', '[grave, low] You fell.'),
  'riseup':    ('Kalk şövalye', '[urgent, loud] Rise, knight!'),
  'record':    ('Yeni rekor', '[excited, loud] A new record!'),
  'lastraise': ('Son kaldırma', '[warning, tense] That was your last raise.'),
  'allies':    ('Dostlar geldi', '[announcing] Your allies have arrived!'),
  'giant':     ('Dev geldi', '[awed, loud] The giant has arrived!'),
  'wellfought':('İyi dövüştün', '[respectful] Well fought.'),
  'again':     ('Bir daha', '[challenging] Again!'),
  'victory':   ('Zafer', '[triumphant roar] Victory!'),
 }),
 'dost': ('Konuşma: dostlar', ['harry', 'callum'], {
  'withyou':   ('Yanındayım', '[shouting over battle] I am with you!'),
  'hold':      ('Hattı tut', '[commanding shout] Hold the line!'),
  'behind':    ('Arkanda', '[urgent warning shout] Behind you!'),
  'getup':     ('Kalk', '[straining, urgent] Get up, knight! Get up!'),
  'gotyou':    ('Tuttum seni', '[firm, close] I have got you.'),
  'push':      ('İleri', '[rallying shout] Push forward!'),
  'together':  ('Birlikteyiz', '[proud shout] We stand together!'),
  'down':      ('Şövalye düştü', '[alarmed shout] The knight is down!'),
  'forarena':  ('Arena için', '[battle cry] For the arena!'),
 }),
 'dusman': ('Konuşma: düşman ve kaptan', ['adam', 'brian'], {
  'fallhere':  ('Burada düşeceksin', '[menacing, deep] You will fall here.'),
  'crush':     ('Ezin onu', '[furious command] Crush him!'),
  'isthatall': ('Hepsi bu mu', '[mocking, cold] Is that all?'),
  'kneel':     ('Diz çök', '[thundering] Kneel!'),
  'noone':     ('Kimse çıkamaz', '[dark, slow] No one leaves this arena.'),
  'finish':    ('Bitirin işini', '[cruel command] Finish him!'),
  'surround':  ('Sarın', '[barking order] Surround him!'),
  'mine':      ('O benim', '[growling] He is mine.'),
 }),
 'nara': ('Savaş narası', ['charlie', 'liam', 'daniel'], {
  'roar':      ('Uzun kükreme', '[roaring war cry, very loud, long] RAAAAAAAAAGH!'),
  'glory':     ('Şan için', '[battle cry, shouting] FOR GLORY!'),
  'charge':    ('Hücum', '[shouting at the top of his lungs] CHAAARGE!'),
  'toarms':    ('Silah başına', '[furious rallying shout] TO ARMS!'),
  'holdlong':  ('Dayanın', '[long strained rallying shout] HOOOOOLD!'),
  'win':       ('Zafer kükremesi', '[triumphant victory roar] YEEEAAAAH!'),
 }),
 'kadin': ('Kadın savaşçı (seçenek)', ['alice'], {
  'fcry':      ('Saldırı çığlığı', '[fierce short battle shout] HAH!'),
  'fwar':      ('Savaş narası', '[furious war cry, loud] RAAAAH!'),
  'fhurt':     ('Acı', '[cries out in pain] Aagh!'),
  'fwithyou':  ('Yanındayım', '[shouting over battle] I am with you!'),
 }),
}

def key(): return open(os.path.expanduser('~/.elevenlabs_key')).read().strip()
class Stop(Exception): pass
def call(path, body=None, timeout=240):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body is not None else None, headers={'xi-api-key': key(), 'Content-Type': 'application/json'})
    try: return urllib.request.urlopen(req, timeout=timeout).read()
    except urllib.error.HTTPError as e:
        t = e.read()[:400].decode('utf-8', 'replace')
        if e.code in (401, 402, 403) or 'quota' in t or 'payment' in t: raise Stop('HTTP %d %s' % (e.code, t))   # no payment, no quota, no access: nothing to retry
        raise RuntimeError('HTTP %d %s' % (e.code, t))
def sub(): d = json.loads(call('/user/subscription', timeout=60)); return d['character_limit'] - d['character_count'], d
def credits():
    left, d = sub(); print('credits left %d / %d   tier %s   status %s' % (left, d['character_limit'], d.get('tier'), d.get('status')))
    if d.get('status') != 'active': print('NOTE: status is not "active": the service refuses to generate until the latest invoice is settled.')
    return left

def jobs():
    """Every take there is to make, in the order to make them: the first take of everything before any second take, the kinds mixed so that no kind waits for the end."""
    J = []
    for cat, (clab, items) in SFX.items():
        for n, it in items.items():
            lab, takes, sec, text = it[0], it[1], it[2], it[3]
            for i in range(takes): J.append({'kind': 'sfx', 'cat': cat, 'id': n, 'take': i, 'label': lab, 'sec': sec, 'text': text, 'loop': n in LOOPS, 'file': os.path.join(cat, '%s_%d.mp3' % (n, i)), 'est': 40 * sec})
    for g, (glab, voices, lines) in TTS.items():
        for n, (lab, text) in lines.items():
            for i, v in enumerate(voices): J.append({'kind': 'tts', 'cat': g, 'id': n, 'take': i, 'label': lab, 'voice': v, 'text': text, 'file': os.path.join(g, '%s_%s.mp3' % (n, v)), 'est': len(text)})
    # What was asked for comes first and whole (impacts, robots, people, menus, war cries, speech), every take of it; then the cards and the flow of a game;
    # the air of the arenas and the sounds for other games only with what is left. Where the budget ends, it ends on the extras.
    TIERS = [['carpma', 'robot', 'insan', 'menu', 'nara', 'spiker', 'dost', 'dusman'], ['kart', 'akis', 'kadin'], ['ortam', 'genel']]; weight = {'carpma': 3, 'robot': 2, 'menu': 2, 'spiker': 2}
    out = []
    for cats in TIERS:
        for take in range(8):
            per = {c: [j for j in J if j['cat'] == c and j['take'] == take] for c in cats}
            while any(per.values()):
                for c in cats:
                    for _ in range(weight.get(c, 1)):
                        if per[c]: out.append(per[c].pop(0))
    assert len(out) == len(J) and {c for t in TIERS for c in t} == set(SFX) | set(TTS)
    return out
def plan():
    J = jobs(); tot = {}; run = 0
    for j in J: a = tot.setdefault((j['kind'], j['cat']), [0, 0, 0.0, 0]); a[0] += 1; a[1] += j['est']; a[2] += j.get('sec', 0); run += j['est']; a[3] = run
    print('%-5s %-8s %5s %8s %7s %12s' % ('kind', 'group', 'takes', 'credits', 'seconds', 'done by'))
    for (k, c), a in tot.items(): print('%-5s %-8s %5d %8d %7.1f %12d' % (k, c, a[0], a[1], a[2], a[3]))
    print('all: %d takes, about %d credits (sound generation counted at 40 a second, speech at 1 a character: the real figures are measured as it runs)' % (len(J), sum(j['est'] for j in J)))
    have = sum(os.path.exists(os.path.join(LIB, j['file'])) for j in J); print('on disk already: %d' % have)
def make(j):
    p = os.path.join(LIB, j['file']); os.makedirs(os.path.dirname(p), exist_ok=True)
    for k in range(3):
        try:
            if j['kind'] == 'sfx':
                body = {'text': j['text'], 'duration_seconds': j['sec'], 'prompt_influence': 0.5}
                if j['loop']: body['loop'] = True
                b = call('/sound-generation?output_format=mp3_44100_128', body)
            else: b = call('/text-to-speech/%s?output_format=mp3_44100_128' % VOICES[j['voice']], {'text': j['text'], 'model_id': 'eleven_v3'})
            open(p + '.part', 'wb').write(b); os.replace(p + '.part', p); return None
        except Stop: raise
        except Exception as e: err = str(e); time.sleep(2 + 3 * k)
    return '%s FAILED %s' % (j['file'], err[:200])
def gen(share):
    os.makedirs(LIB, exist_ok=True); left, d = sub()
    st = json.load(open(STATE)) if os.path.exists(STATE) else {'left_at_start': left, 'share': share, 'budget': int(left * share), 'spent': 0, 'started': time.strftime('%Y-%m-%d %H:%M')}
    print('budget %d credits (%.0f%% of the %d left when the first take was made); spent so far %d; left now %d' % (st['budget'], 100 * st['share'], st['left_at_start'], st['spent'], left))
    todo = [j for j in jobs() if not os.path.exists(os.path.join(LIB, j['file']))]; done = 0; fails = []
    mult = dict(st.get('mult') or {}); calib = [k for k in ('sfx', 'tts') if k not in mult]   # what a take really costs against the estimate: measured on a first batch of each kind
    while todo:
        room = st['budget'] - st['spent']; batch = []; cost = 0; only = calib[0] if calib else None
        for j in list(todo):
            if only and j['kind'] != only: continue
            c = j['est'] * mult.get(j['kind'], 1.5)      # not measured yet: assume half as much again, so the first batch cannot run past the budget
            if cost + c > room: continue                 # does not fit what is left of the budget: a cheaper one further down may
            batch.append(j); todo.remove(j); cost += c
            if len(batch) == (3 if only else 6): break
        if not batch:
            if only: calib.pop(0); continue
            print('budget reached: nothing left that fits in the %d credits that remain of it' % room); break
        stop = None
        with ThreadPoolExecutor(3) as ex: futs = [ex.submit(make, j) for j in batch]
        res = []
        for f in futs:
            try: res.append(f.result())
            except Stop as e: stop = e; res.append('stopped')
        ok = [j for j, r in zip(batch, res) if not r]; fails += [r for r in res if r and r != 'stopped']; done += len(ok)
        time.sleep(1.5); new_left, _ = sub(); used = max(0, left - new_left); left = new_left; st['spent'] += used
        if ok and only and len(ok) == len(batch) and used > 0: mult[only] = used / sum(j['est'] for j in ok); st['mult'] = mult; calib.pop(0); print('measured: %s costs %.2f x the estimate (%s)' % (only, mult[only], '%.1f credits a second' % (40 * mult[only]) if only == 'sfx' else '%.2f credits a character' % mult[only]))
        elif only and not ok and not stop: calib.pop(0)
        if ok: json.dump(st, open(STATE, 'w'), indent=1)
        print('%3d made, %d to go, spent %d of %d  (last batch %d credits: %s)' % (done, len(todo), st['spent'], st['budget'], used, ' '.join(j['id'] for j in batch)), flush=True)
        if stop: print('STOPPED BY THE SERVICE: %s' % stop); break
    for f in fails: print(f)
    print('made %d this run; %d failed; spent %d of the budget of %d; credits left %d' % (done, len(fails), st['spent'], st['budget'], left)); page()
def page():
    os.makedirs(LIB, exist_ok=True); J = jobs(); man = []; H = []
    order = [(c, SFX[c][0]) for c in SFX] + [(g, TTS[g][0]) for g in TTS]
    for cat, clab in order:
        rows = {}
        for j in J:
            if j['cat'] == cat and os.path.exists(os.path.join(LIB, j['file'])): rows.setdefault(j['id'], []).append(j)
        if not rows: continue
        H.append('<h2>%s</h2>' % html.escape(clab))
        for n, L in rows.items():
            b = ''.join('<button data-f="%s" title="%s">%s</button><label><input type="checkbox" data-k="%s">seç</label>' % (html.escape(j['file']), html.escape(j['text']), html.escape(j.get('voice') or str(j['take'] + 1)), html.escape(j['file'])) for j in L)
            H.append('<div class="row"><span class="n">%s<small>%s</small></span>%s</div>' % (html.escape(L[0]['label']), html.escape(n), b)); man += [{k: j[k] for k in ('kind', 'cat', 'id', 'take', 'label', 'text', 'file') if k in j} | ({'voice': j['voice']} if 'voice' in j else {'sec': j['sec']}) for j in L]
    if not man: print('nothing on disk yet: no page written'); return
    json.dump(man, open(os.path.join(LIB, 'manifest.json'), 'w'), ensure_ascii=False, indent=1)
    doc = '''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ses arşivi</title>
<style>body{background:#14161a;color:#e8e6e1;font:15px/1.4 system-ui,sans-serif;margin:24px auto;max-width:980px;padding:0 16px}h1{font-size:20px}h2{font-size:14px;margin:26px 0 6px;color:#c9a55a;letter-spacing:.06em;text-transform:uppercase}.row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:5px 0}.n{width:230px;color:#cfd3da}.n small{display:block;color:#7d8794;font-size:11px}button{background:#262a31;color:#fff;border:1px solid #3b414b;border-radius:6px;padding:6px 11px;font:inherit;cursor:pointer}button:hover{background:#343a44}button.on{border-color:#c9a55a}label{font-size:12px;color:#8a93a0;margin-right:8px}p{color:#99a}textarea{width:100%;height:90px;background:#0e1013;color:#cfe;border:1px solid #333;border-radius:6px;padding:8px;font:12px ui-monospace,monospace}</style>
<h1>Ses arşivi: yedekteki kayıtlar</h1><p>Her düğme bir kaydı çalar (düğmenin üzerinde durunca kaydın tarifi görünür). Beğendiklerinin yanındaki <b>seç</b> kutusunu işaretle; seçtiklerin aşağıdaki kutuda listelenir, o listeyi bana yapıştırman yeter. Hiçbiri oyunun içinde değil: oyunun boyutu değişmedi.</p>
<textarea id="pick" readonly placeholder="Seçtiklerin burada listelenir"></textarea><div id="l">@@ROWS@@</div>
<script>
let cur = null; const K = 'ses-arsivi-secim', S = new Set(JSON.parse(localStorage.getItem(K) || '[]')), out = document.getElementById('pick');
const show = () => { out.value = [...S].sort().join('\\n'); localStorage.setItem(K, JSON.stringify([...S])); };
for (const b of document.querySelectorAll('button[data-f]')) b.onclick = () => { if (cur) { cur.a.pause(); cur.b.classList.remove('on'); } const a = new Audio(b.dataset.f); cur = { a, b }; b.classList.add('on'); a.onended = () => b.classList.remove('on'); a.play(); };
for (const c of document.querySelectorAll('input[data-k]')) { c.checked = S.has(c.dataset.k); c.onchange = () => { c.checked ? S.add(c.dataset.k) : S.delete(c.dataset.k); show(); }; }
show();
</script>
'''.replace('@@ROWS@@', '\n'.join(H))
    open(os.path.join(LIB, 'index.html'), 'w', encoding='utf-8').write(doc); print('page: %s  (%d takes listed)' % (os.path.join(LIB, 'index.html'), len(man)))

if __name__ == '__main__':
    a = sys.argv[1:]; cmd = a[0] if a else 'plan'
    if cmd == 'credits': credits()
    elif cmd == 'plan': plan()
    elif cmd == 'gen': gen(float(a[a.index('--share') + 1]) if '--share' in a else 0.7)
    elif cmd == 'page': page()
    else: print(__doc__ or 'credits | plan | gen | page')
