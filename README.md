# Knight Arena

Tarayıcıda çalışan 3B yakın dövüş oyunu (three.js, tek dosya: `index.html`). Bir şövalye, bir kılıç, bir balta; arenaya dalga dalga zırhlı savaşçılar girer. Hazine, taret, ateşli silah yok: yalnızca dövüş.

Canlı: https://erencakmakhtc-art.github.io/flag-guard/

## Nasıl açılır
1. Bu klasörde: `python3 -m http.server 8000`
2. Tarayıcıda: `http://localhost:8000/`
3. Ekrana tıkla. (three.js CDN'den yüklenir; internet gerekir.)

## Kontroller
| Tuş | İş |
|---|---|
| WASD | hareket |
| Fare | bakış |
| Sol tık | savurma, art arda üç vuruşluk kombo (üçüncüsü ağır) |
| Sağ tık (basılı) | blok; darbeden hemen önce kaldırırsan savuşturma (parry) |
| F ya da blok tutarken sol tık | dönerek vuruş |
| Space | kaçınma adımı (o an hiçbir darbe değmez) |
| Shift | koş |
| 1 / 2 / Q / tekerlek | kılıç / balta |
| M | ses |

## Dövüş kuralları
- **Kılıç** hızlıdır. **Balta** yavaştır, sert vurur ve kaldırılmış gardı kırar.
- **Dayanıklılık** (sarı çubuk): savurma, blok ve kaçınma harcar. Blokta biterse gardın kırılır.
- **Savuşturma**: bloğu darbeden en çok çeyrek saniye önce kaldır; düşman sersemler ve bir sonraki vuruş iki kat hasar verir.
- **Çarpışma**: düşman savururken sen de savurursan kılıçlar çarpışır, iki taraf da geri itilir.
- Düşmanlar halka olur, aynı anda en çok birkaçı saldırır, darbeleri önceden okunur; bıçağını görünce gard alabilirler. Hafif vuruş garda takılır, ağır vuruş ve balta gardı kırar.
- Türler: soldier (kılıç), brute (balta, hafif vuruşla sersemlemez), her 5. dalgada captain (dev balta).
- Dalga bitince 30 can gelir.

## Nasıl yapıldı
- Gövde: `assets/Soldier.glb` (three.js örnek modeli, Mixamo iskeleti), çelik doku ve zırh parçaları kodla eklenir.
- Hareketler: `assets/war/moves.glb` (Mixamo "Pro Melee Axe Pack" kayıtları, yalnız iskelet + hareket). Yüklenirken şövalye iskeletine aktarılır, her hareket bacak ve gövde olarak ikiye bölünür: yürürken de savrulur.
- Vuruş: kılıcın kendisi havada izlenir (bıçak doğrusu ile gövde arası uzaklık), ayrıca savurmanın en hızlı anında öndeki yay denetlenir.
- Ayaklar her karede ölçülür, karakter zemine girmez.

## Test
- `?demo=1` bot dövüşür, `?demo=2` yalnız blok, `?demo=3` hareketsiz, `?demo=4` hep savuşturur, `?demo=5` hep çarpışır.
- `?nolock=1&dbg=1`: fare kilidi olmadan, `window.__fg` ile. `?wave=N`, `?kind=brute`, `?tok=N`, `?cam=açı,uzaklık,yükseklik`.

## Swing timing and impact

- Each swing has a measured impact time (the moment the blade tip crosses in front of the body), not the moment the hand moves fastest: `atkH` 0.96 s, `atkB` 0.95 s, `c2` 2.66 s, `spin` 1.09 s, `low` 1.03 s.
- The combo is a level cut, a rising cut and a heavy overhead chop; the spin reaches all around. A swing gathers slowly and snaps through the target.
- Blows land where the blade is: the blade segment is tested against the body for the player and for enemies alike.
- A struck fighter flinches to the side the blow came from (`reactL`, `reactR`, `reactG`), rocks on its feet and is thrown along the blade's path. A blocked swing bounces back (`blockhit`). A dying fighter falls the way it was struck.
- With `dbg=1`, `__fg.game.log` lists every landed blow: who, how, swing phase, blade-to-body distance, clip.

## Combo flow

- Four blows that each end where the next begins: level cut (`atkH`), return cut (`c1`, impact 2.97 s), rising cut (`atkB`), heavy chop (`c2`). The next blow takes over only after the follow-through has carried the blade to its start (`MOVES[k].next`), and the clip being left keeps moving while it fades.
- A swing that is not followed plays its follow-through at half speed and eases back to the stance over about 0.8 s; walking, blocking or dodging takes over sooner.
- Swings play at about 1.6x the motion capture through the impact (they used to play at over 2x).
- `?ts=0.1` runs the game in slow motion for frame-by-frame checks.

## More moves

- **E** kick (`kick`, impact 0.64 s): little damage, shoves the target back, breaks a raised guard and leaves it open to a critical hit. Enemies kick a player who keeps the guard up.
- **Shift + left click** while sprinting: leaping strike (`leap`, impact 1.8 s), a heavy blow that carries the knight forward about 4.5 m.
- **S + left click**: low sweep (`low`), which goes under a guard and staggers longer.
- A heavy blow that lands on the player sends the knight skidding back (up to 12.5 m/s, 0.55 s before control returns).

## Reactions and the last blow

- Reactions are not repeated: the clip follows the side of the blow but never plays twice running, its pace, depth and length vary, the body is wrenched round by a side blow (`F.tw` spring), bowed by one from above and thrown sideways by a low one. Blocked blows drive the guard differently each time.
- No health bars over the enemies.
- The last blow: an enemy glows in its own colours for a quarter of a second and bursts into shards that slow, swirl and drift upward (`shatter`, `shardsStep`). The player still falls.
- A blow counts only when the blade is within 0.45 m of the body's surface at the impact (0.7 m before). `__fg.kill(enemy)` triggers a death for testing.

## Enemies: look, moves, and a little light

- **Look.** Enemy visors glow only through an eye slit and a breath slit (shader mask on the visor mesh). Axes are rebuilt: a dark forged cheek flaring into a crescent with a bright ground edge; the brute has its own war axe, the captain a double-headed great axe with ember inlays. Horns are bent cones with a dark root and pale tip. Enemies get bracers and a gorget; the captain has layered, three-spiked pauldrons. Soldiers vary slightly in tint.
- **Moves.** Each kind picks from a weighted list of runs (`KINDS[kind].seq`): single cuts, two- and three-cut runs that chain like the player's, the heavy chop, the spin. A block or parry breaks a run. Against a raised guard they kick or cut low. From 4–7.5 m they may leap; the leap goes where it was aimed, so a side-step makes it land on sand. Soldiers sometimes spring back from a swing instead of guarding. During a swing an enemy steps in only as far as that cut needs (`MOVES[k].rng`).
- **Captain.** At half health he roars, speeds up and leaps more. His chop and leap strike the ground: dust, shake, and a shove to anyone beside the blade.
- **Light.** The player's rarer moves (finisher, spin, leap, low cut) shed small motes from the blade and around the feet; heavy enemy swings leave a faint trail. Motes share the shard pool. Kept sparse on purpose.
- The recorded leap was scaled down (`jump` in `loadWarriors`) to a short heavy bound.
- Test: `?dbg=1&nolock=1&solo=1&demo=3`, spawn with `__fg.spawnEnemy(kind, gate)`, set `e.tok = true` and `game.gap = 0` each tick (waves are off in solo); `game.log` rows start with the attacker's kind.

## Mist, weak points, wounds

- Magic is drawn as soft mist: the shard pool is now camera-facing additive puffs that swell as they fade (`shardsStep`), fewer per body.
- A kill gives life back (soldier 8, brute 14, captain 40); the wave-clear bonus dropped from 30 to 15.
- Below 40 % health the knight runs slower, with an uneven gait, and sprinting costs more stamina (`hurt`, `limp` in `playerStep`).
- Damage varies per cut (×0.75–1.3). A cut can find a weak point: base 6 %, more at head height, from behind, or on an opened enemy. That kills a soldier outright, ×3 on a brute, ×2.4 on the captain.

## Swings that reach, a held blow, bodies that give

- The little lights shed by the blade and around the knight are gone.
- **A swing carries the knight the last step** to the enemy he is cutting at (up to ~1.25 m), and his body, not the camera, turns into the blow (up to ~34°). The overhead chop is turned so it lands in front. Measured against a pinned target at 1.2–2.8 m and −60…+60°: every move now connects in every cell (before: the three combo cuts connected in 8–13 of 20 cells out to 2.4 m).
- **Hold the button**: the swing waits drawn back (`HOLD`, 0.22 s before impact) and gathers weight for up to 0.75 s — up to 2.5× damage, a longer step, more knock-back, guard break past half charge. It costs stamina while held; the right button cancels it. Holding no longer repeats the combo: click for each cut.
- **Being hit**: the chest and head bend with the blade (`R.bend`, a sprung turn of spine and neck), fold forward under an overhead blow or a cut at the legs, the body shivers on impact, a head hit rings on the helmet, heavier blows stagger longer; armoured enemies that keep their feet still flinch from the waist up.

## Four showpiece moves

- **Fifth cut** (`MOVES[5]`, clip `c3`): after the four-cut run one more click whirls the blade overhead and brings it down across everything in front (2.3× damage, wide arc).
- **Dash cut** (`MOVES.dash`): a click within 0.6 s of a dodge shoots the knight forward (11 m/s) and cuts on the way through; he stops at the enemy he is aimed at.
- **Whirl**: hold `F` and the spin goes round again, up to three more turns, each costing stamina and hitting at 0.7×; the clip is re-entered where the blade already is (`pre` 0.32), so the turn is unbroken.
- **Landing shock**: the leap's landing throws back and hurts (0.35×) every enemy within 2.9 m of the blade.

## Thrown bodies, a dropped sword, three ways in at a run

- No slow motion anywhere; hit-stop is capped at 0.05 s. The aiming dot is gone. Enemies break into shards again (the mist version is out).
- **Thrown**: a heavy blow frees the body from the AI for a moment (`E.fly`), it leaves the ground (`F.y`, `F.vy`), skids with dust. Measured on a soldier: light cut 0.9 m, heavy 2.5 m, full charge 3.7 m (brute: 0.4 / 1.15 / 2.2 m). A thrown body that meets another knocks it on (`bump`); thrown into the wall it rebounds, staggers and takes 8.
- **Disarm** (`disarm`, `?dis=` chance, default 0.2): a clash, a blocked cut (×0.4) or a broken guard can knock the weapon from the hand (never the captain's). It spins away and lies in the sand; its owner cannot attack or block and runs to pick it up.
- **Running strike** is one of three, never the same twice running: the leap, a rising cut dragged up from the sand (`runup`, lifts the target), a leg sweep (`slide`, the target pitches forward and is slow to rise). All three now stop at the enemy they are aimed at; the leap used to overshoot.
- Weak-point chance cut to 2.5 % (+3.5 head, +7 from behind, +6 opened); a soldier dies outright only below 70 % health. Bot run: 2 FATAL in 56 hits.
- Held `F` whirl no longer throws its targets out of reach and drifts toward the nearest enemy (4 turns, 4 hits on a standing target).

## The grip, the held blow, the fall, the ring

- **Grip**: the fingers had no animation and hung open; they are now closed round the grip once at build time, and the weapon is laid in the tunnel they make (length along the knuckle line, edge along the forearm). Measured at impact, the edge now leads the cut (0.96–1.0 of 1; it was 0.2: the knight was hitting with the flat). All moves re-measured against a pinned target, 1.2–2.8 m, ±60°: 90 of 90 connect.
- **Held blow**: no bar on screen. Held 0.15 s, any cut turns into the overhead chop and waits with the sword drawn up behind the shoulder (`HOLD` = 0.42 s before impact); letting go brings it down 0.15–0.2 s later. Clicks up to 110 ms are plain cuts (measured). Full charge 68–71 damage against 25–32.
- **Death**: the last blow throws the body (3.3 m for a light cut, about 4.5 m for a heavy one), it turns over in the air, hits the sand, bounces once, skids, and only then breaks into shards (0.67–0.8 s after the blow).
- **No camera shake at all**, no zoom punch.
- **Sparks** fly the way the blade was going, white-hot fading to orange, stretched by their speed; the hit sound deepens and the plate rings with the weight of the blow.
- **Reactions**: a light cut jolts (head drops 0–3 cm, it used to fold the body 37 cm); only heavy blows double an enemy over.
- **The ring**: a synthesised throat (`voice`) for the knight's roar when a wave is cleared (with the `taunt` move), a short cry on a run of three kills, enemy war cries; a low murmur from the stands that swells with each kill.
- Sprinting cancels the tail of a spent light cut.

## Feet that hold the ground, blows that push the way the steel went, four new moves

**Why the knight seemed to slide** (measured, then fixed):
- In a cut that carries him forward he travelled 1.3–1.5 m while the clip kept both feet planted: the planted foot slid 1.6 m over the sand. Now 0.00–0.10 m.
- Walking, the feet covered about half the ground the body did (0.8 of 4.2 m/s at the normal pace, 3.2 of 6.6 sprinting). Now 3.4 and 5.2.
- Stepping sideways, the legs were turned the *wrong* way (away from the direction of travel) and the chest was swung round about 100° with them, an old sign error. The legs now turn into the step and the chest stays on the enemy.

**How**: a small leg solver (`legIK`, two bones and a target) runs after the animation.
- Standing, striking or staggering, a planted foot is locked to the spot (position and heading) and the body moves over it; left more than about 0.25 m behind, it takes a step (0.09–0.2 s, one foot at a time). The hips sink a little when a leg cannot reach.
- Walking and running, the clip's stride is stretched and, sideways, turned until a planted foot goes back as fast as the body goes forward. Walk and run now share one phase, so a blend of the two is one pair of legs.
- A body thrown faster than legs can follow (over 5 m/s) is not made to patter: its feet are dragged through the sand and raise dust.
- Off for anything in the air, a dodge and the spinning cuts; `?ik=0` turns it off altogether.

**How a body takes a blow** (each measured for soldier, brute and captain, nine blows each):
- The push, the twist, the choice of reaction and the bend of the chest now come from the *measured* velocity of the blade's point at the moment it lands. Before, they came from a fixed "side" per move, and for three moves (2, 5, low) the body went the opposite way to the steel.
- The overhead chop no longer counts as landed while the blade is still going up and over.
- The whole body rocks less as one stiff piece (0.46 m at the head for a light cut, now 0.2–0.3 m); the spine gives more instead, the head is left behind for an instant and whips after the chest, and the knees give (most under a chop or a cut at the legs, and on landing after being thrown).
- A body crushed from above folds over its own front even when struck from behind.
- The blade is checked for an instant by what it bites (plate more than mail). Not slow motion: only the swing's own follow-through.
- Brutes and the boss no longer snap their heads 0.76 m aside for a light cut.
- The peak fallback (a hit given without the blade touching) is narrower: 39° either side instead of 45°.

**New moves**
- **Flying kick** (Shift + E at a run): both feet leave the ground; a soldier is thrown 3.2 m and takes the man behind him 1.5 m with him, a brute 2.4 m.
- **Riposte** (click within 1.1 s of a parry, either button): a fast thrust for 140 on a soldier, 95 on a brute.
- **Turning cut** (click after a sideways dodge): the turn of the dodge carried on into a cut all round. Forward and back still give the dash cut.
- **Shoulder bash** (E while blocking): a short drive forward that interrupts a wind-up and staggers; the guard stays up through it and its parry window is not reopened.

**Checked**: hit grid 90 of 90 (six moves, 1.2–2.8 m, ±60°); taps up to 110 ms stay plain cuts; death throw 3.4 / 4.8 m; running strikes 6 of 6, now by the blade itself; disarm, domino and wall as before; bot fights from waves 1, 3 and 5 and the block, parry and clash bots, no errors, no broken legs (no NaN, no knee bent backwards in 15 scripted inputs).

## The fall, the dropped steel, weapons that wear

- A killed enemy bounces, rolls and skids with loose limbs; joints and trunk are kept on top of the sand and it comes to rest flat.
- Its weapon leaves the hand, turns in the air and stays on the ground (the last twelve are kept).
- The knight's weapons wear with every hit, block and clash and break in the end. `R` takes a weapon from the ground (blade → slot 1, axes → slot 2; the one carried is dropped); with a free slot or empty hands, walking over it is enough. Empty hands can only punch and cannot block.
- No words or numbers over a blow; hard blows redden the corners of the screen. The camera starts higher (pitch −0.34).
- Hurt enemies shed shoulder plates; below a third of their strength a heavy blow takes the left forearm off and they fight on without it. The killing blow takes off what it struck (leg, head or sword arm). Pieces fly, lie a while and fade. No electrical effects (tried, rejected).
- Hits follow the steel: the blade is tested between frames as well, the player's fallback "arc" hit is gone (the blade must be within 0.4 m of the body at the peak, and then it only grazes), a cut that merely brushes past is a graze (about half damage, light reaction, quieter). Move 5 (`c3`) was timed 0.055 s late and turned 0.5 rad off; fixed with `pk` and `yawOff`.

## 4 Dec (evening): the knight's own death, the held blow on C, a slower run

- **The knight dies like the others**: `die()` and the dying loop no longer branch on `isPlayer`. He is thrown (measured 2.95 m light, 3.45 m heavy), his weapon flies from his hand (`dropW`), he rolls and comes to rest on the sand (no bone centre lower than 2 cm under it, measured over 8 falls), then breaks into shards and is hidden. The end screen waits 0.9 s after that (`game.goneT`). `reset()` restores the loose limbs (`p.D.L` bases), visibility and height. `playerStep` no longer damps the velocity of a dead knight (it was stopping the throw at 0.36 m).
- **Held blow on C**: the mouse button only cuts. `C` down starts the overhead chop and holds it (`chgTap`, `p.chQ`), letting go strikes (measured: click 24, C tapped 37, C held full 79; 185 ms from release to hit). `__fg.hold()` and the test pilot use C.
- **Held stance** (`R.cw` in `rigStep`): while the blow waits, the clip's legs are let go (he stands and can walk on the ordinary gait), the chest is brought round and up (`CP[6..7]`, shoulders 93 deg -> 65 deg), the head set upright, the free hand held out in front (`CP[0..5]`). `?cp=` and `?cpl=` tune it.
- **Run**: jog 4.2 -> 3.9, sprint 6.6 -> 5.9, back 3.3 -> 3.1 (hurt 3.3 / 4.9 / 2.8); running attacks start at 4.2 m/s.

- **Two more parts come away** (`R.bits`, `shedBit`): the helmet crest (plume or horns) on a blow to the head, a thigh plate on a blow to the legs — on a heavy hit, or any hit once it is under 60% health; a heavy killing blow takes one too. Two 60 s bot fights: crest off 9/12 and 10/14 enemies, thigh plates 1 and 2 (the pilot rarely cuts low).

## The bull (P)

- **What it is**: `P` turns the knight into a bull for 10 s (`BULL_T`), then 15 s before it can be used again (`BULL_CD`; `?bt=`, `?bcd=` for tests). The first version was a separate model built of plain shapes; it was rejected (too big, not our armour, poor change, poor run). Now **the bull is the knight's own body**: the same skinned, textured mesh goes down on four legs.
- **How** (`bullRig`, `bullPose`): for each main bone the rest (T) pose gives a frame (which way the bone runs, which side is its front); each frame the bone is given the way it must point on the beast, in the body's own frame, and is turned there from wherever the fight left it (`slerp` by the change weight). So the change (0.55 s each way) is the man bending over, dropping onto his hands, the back drawing out (`G.spn`, spine offsets x1.35), chest and forelegs thickening (bone scale 1.15, 1.2), horns growing out of the helm and a tail out of the belt (`G.extra`, attached to his own bones), the blade put away. `?bp=` tunes every angle.
- **Size**: the knight's own; shoulder 1.0 m, top of the head 1.38 m (was about 1.75 m at the back for the old model).
- **Gallop**: hind legs drive half a stride before the forelegs reach; the body rocks and bobs once a stride; the head goes down, horns first, above 4.5 m/s; whichever hoof is lowest stands on the sand (`G.lift`): measured, no hand or toe lower than 1 cm under it. Standing, it paws the ground. Top speed 9.5 m/s.
- **Ramming** (`ram`): anything within 0.8 m + its radius of a point 0.5 m ahead, above 3.5 m/s, once per 0.7 s per enemy: 28 + 3.2 x speed damage (about 57; x0.6 on the captain), thrown forward and aside, 1.3 m into the air (soldier), parts shed. Cannot strike, block, dodge or pick up as a bull, and cannot be hurt.
- **Tests**: 10.54 s as a bull (10 + the change back), cooldown 15 s, P ignored during cooldown, other inputs ignored, wall stop, restart as a bull; afterwards the knight is exactly restored (bone scales 1, spine offsets 1, horns hidden, blade back). Three 70 s pilot fights with `?demo=1&bull=1` (waves 1, 3, 6): no errors, no NaN, no frame over 50 ms, 17/34/38 rams, 6/13/9 kills as a bull.
- **Robot bull, third pass** (asked: longer body, bigger hindquarters, more robot, a magical change). `bullRig` now also unfolds, each on the knight's own bone: four lames along the back with lit seams, a housing over the hips with a lit vent grille, hip gears with lit hubs and haunch plates, hooves over fists and toes, a muzzle with lit nostrils and a ring. The spine is drawn out x1.55, the thighs x1.18. Lights: seams and eyes (visor) stay lit, brighter at a charge; the horns glow hot above 4.5 m/s; the vent spits sparks. Parts are built in world space of the rest pose: the source scene is turned 180 deg about y, so building in its local space mirrored them.
- **The change** (0.75 s): a circle of light motes on the sand runs in to him, light winds up round the body, the armour glows from inside, the plates come out one after another from the hips forward (each overshoots and settles, with its own flash), and when it is whole a burst of light shoves back whoever stands within 3 m. Sounds: a servo winding (`servo`), plate locks, metal hoof beats (`hoof`).
- **Measured**: standing, toes 0.08 and knuckles 0.075 m (hoof soles on the sand), hips 0.94, shoulders 1.02, top of the head 1.41 m; galloping, nothing under 0.02. After the change back everything is restored (scales, offsets, lights, parts hidden). Pilot fights with the bull: no errors, no NaN, no slow frames.

