// What the game explains: what comes, what to do about it, with which key and why. One line per key, in the order of KEYS. {E} {Q} {F} {SP} {L} {R} {Z} {X} {C} become the key or the button to press; a | parts a name from what it means.
const KEYS=`dayline tx_ladders tx_ram tx_towers tx_cata tx_dragons tx_sappers tx_giant tx_king tbest d_t1 d_t2 d_g1 d_g2 d_g3 d_w d_b d_c1 d_c2 d_c3 d_s d_f d_m d_full
o_next o_wave o_gate o_men o_kegs s_drake s_king s_ram s_tower s_cata s_bomb s_giant s_ladder s_brute s_gate s_wall s_fire s_dead
l_gate l_wall l_ladder l_ram l_dragon l_cata l_giant l_again goal g_bow g_bal g_walls g_melee g_cata g_ult g_rope g_calm k_jump k_ord strd vitd bowd armyd titand stormd legiond
b_fired b_tripled b_vampd b_slamd b_bootd b_shockd b_windd b_irond b_raged b_captaind b_eagled b_taxd b_masond b_whirld b_rised b_hungerd g_gun k_sp u_bal u_on g_vol k_vol`.split(/\s+/);
const S={
en:`Everything broken has been repaired for free. Spend your gold, then sound the horn: that starts the night.
They lean ladders on your walls. Kick each ladder down with {F}.
A ram is coming for the gate. Break it with the great crossbow on the way.
Wooden towers carry men over your walls. Shoot them while they still roll.
Catapults break your walls from far away. Hit them with the great crossbow.
Dragons burn your men on the walls. Tower archers and the great crossbow stop them.
Men run at your walls with powder kegs. Shoot them on the way and they blow up there.
A giant comes with the last wave. Kill him and the siege is won.
The dragon king comes with the last wave. Kill him and the siege is won.
Good against tonight
{n} archers stand up here. They shoot soldiers and dragons on their own.
{n} archers instead of {m}, and their arrows set foes on fire.
Boiling oil pours on the crowd at the gate every 13 seconds. The gate holds 50% longer.
A second great crossbow shoots rams, towers and dragons on its own. The gate holds twice as long.
A third great crossbow, and the oil pours every 8 seconds.
Stakes slow and wound whoever comes near. The walls hold {n}% longer.
{n} men hold the front wall instead of {m}. They fight whoever climbs over.
Throws a boulder into their ranks every 6 seconds, on its own.
A boulder every 5 seconds, and it burns where it lands.
A boulder every 4 seconds, and it hits a third harder.
Your sword, bow and great crossbow hit {n}% harder.
If this fire goes out, you lose. It lasts {n}% longer, and standing next to it heals you.
{n} more gold every morning.
This is as strong as it gets.
Next wave in {n}
Wave {a} of {b}
Repair gate and walls
Bring back fallen men
Set out powder kegs
Dragon!|Shoot it with the great crossbow on the gate. The head counts double.
The dragon king!|Aim the great crossbow at his head. When he dies, you have won.
Battering ram!|A few blows and the gate is gone. Stop it with the great crossbow.
Siege tower!|At the wall it lets men out. Shoot it before it gets there.
Catapult!|It breaks your walls from afar. Hit it with the great crossbow.
Powder runners!|Shoot them before they blow a hole in the wall.
Giant!|He smashes walls. Shoot him and stay away from his fists.
Ladders!|Stand at the top of a ladder and press {F}. It falls with everyone on it.
Brutes with clubs!|They break the gate quickly. Aim for the head.
The gate is broken!|Hold them in the gateway. In the next calm you can repair it.
The wall is broken!|They come in through the hole. In the next calm you can repair it.
They are at the great fire!|Go down to the yard and drive them off. If it goes out, you lose.
You fell|You are back in {n} seconds. Your men fight on.
They broke the gate and put out the great fire.|Improve the Gate by day and repair it between waves.
They came through the broken wall and put out the great fire.|Shoot catapults and powder runners first, and improve the Walls.
They climbed over the wall and put out the great fire.|Kick ladders down with {F} and improve the Garrison.
The battering ram smashed the great fire.|Shoot the ram with the great crossbow as soon as you see it.
A dragon put out the great fire.|Improve a tower: its archers shoot dragons. The head counts double.
Catapult stones put out the great fire.|Shoot the catapults with the great crossbow before anything else.
The giant smashed the great fire.|Shoot him from the wall while he is still far away.
You start again from this morning with all your gold, so you can build something else.
Keep the great fire in the yard burning. If they put it out, you lose.
{E} takes out the bow. Hold {L} to draw, let go to shoot. A full draw hits three times as hard.
Step into the blue ring and press {SP} for the great crossbow: it goes through a whole row. {SP} again to leave.
Take the stairs up to the wall. From there you hit them before they get in.
{L} strikes, hold it for a heavy blow. {R} holds up the shield.
Press {SP} at the catapult in the yard, aim, press {L}: you fly into their ranks and land with a crash.
Your power is full. Press {Q}:
You are outside the walls. Walk up to a hanging rope to climb back in.
The wave is broken. Gold spent now helps against the next wave, gold you save builds more by day.
Jump, strike in the air to slam. Also takes the great crossbow
Between waves: repair, bring men back, powder kegs
Your blows hit 7% harder with every step
9 more health with every step, and you heal faster
Bow and great crossbow hit 9% harder with every step
Every step: soldiers hit 5% harder and have 6% more health, walls hold 3% longer
For 12 seconds you are a giant and trample everything
Arrows rain on the spot you look at
Nine knights leap to the spot you look at and fight for you
Your arrows set foes on fire: 23 more damage each
Three arrows with every shot, the outer two at half strength
Every sword hit gives you 2 health
A strike from a jump reaches and hits 45% more
One kick throws up to 7 men, and farther
Raise the shield just in time and everyone around you is thrown back
You run 18% faster and jump higher
You take 25% less damage
With less than half your health, your sword hits 50% harder
Your soldiers hit 40% harder and have 40% more health
All your archers shoot 60% faster
25% more gold every morning
Gate and walls repair themselves during the night
A heavy blow hits everyone around you
Once a night you stand up at once instead of falling
Your power fills 50% faster
{L} fires the great crossbow: one bolt goes through a whole row. {SP} steps away from it.
Space
{SP} takes the great crossbow
{L} shoots, {SP} leaves the crossbow
{V} makes every archer on the wall loose at once, where you are looking.
All archers loose together`,
tr:`Kırılan her şey ücretsiz onarıldı. Altınını harca, sonra boruyu çal: gece böyle başlar.
Surlarına merdiven dayıyorlar. Her merdiveni {F} ile tekmeleyip devir.
Kapıya bir koçbaşı geliyor. Yoldayken kapının üstündeki dev yayla parçala.
Tahta kuleler surun üstünden asker geçirir. Daha yoldayken vur.
Mancınıklar surlarını uzaktan yıkar. Dev yayla onları vur.
Ejderhalar surlardaki askerlerini yakar. Kule okçuları ve dev yay onları durdurur.
Adamlar barut fıçısıyla surlarına koşuyor. Yolda vurursan orada patlarlar.
Son dalgayla bir dev geliyor. Onu öldürürsen kuşatmayı kazanırsın.
Ejderha kral son dalgayla geliyor. Onu öldürürsen kuşatmayı kazanırsın.
Bu gece işe yarar
Buraya {n} okçu çıkar. Askerleri ve ejderhaları kendiliğinden vururlar.
{m} yerine {n} okçu olur, okları da düşmanı tutuşturur.
Kapıya yığılanların üstüne 13 saniyede bir kızgın yağ dökülür. Kapı %50 daha uzun dayanır.
İkinci bir dev yay koçbaşını, kuleleri ve ejderhaları kendiliğinden vurur. Kapı iki kat dayanır.
Üçüncü bir dev yay gelir, yağ da 8 saniyede bir dökülür.
Kazıklar yaklaşanı yavaşlatır ve yaralar. Surlar %{n} daha uzun dayanır.
Ön surda {m} yerine {n} asker durur. Tırmanıp geçenlerle dövüşürler.
6 saniyede bir düşman saflarına kendiliğinden kaya fırlatır.
5 saniyede bir fırlatır, kaya düştüğü yeri yakar.
4 saniyede bir fırlatır, kaya üçte bir daha sert vurur.
Kılıcın, yayın ve dev yay %{n} daha sert vurur.
Bu ateş sönerse kaybedersin. %{n} daha uzun dayanır, yanında durunca da canın dolar.
Her sabah {n} altın daha gelir.
Burası en güçlü hâlinde.
Sonraki dalga: {n}
Dalga {a}/{b}
Kapıyı ve surları onar
Düşen askerleri geri getir
Barut fıçıları diz
Ejderha!|Kapının üstündeki dev yayla vur. Kafasına gelen ok iki kat sayılır.
Ejderha kral!|Dev yayla kafasına nişan al. O ölünce kazanırsın.
Koçbaşı!|Birkaç vuruşta kapıyı kırar. Dev yayla durdur.
Kuşatma kulesi!|Sura yanaşınca içinden asker çıkar. Varmadan vur.
Mancınık!|Surlarını uzaktan yıkar. Dev yayla vur.
Barutçular!|Surda delik açmadan önce onları vur.
Dev!|Surları yumruğuyla yıkar. Uzaktan vur, yumruklarından kaç.
Merdivenler!|Merdivenin tepesinde dur, {F} tuşuna bas. Üstündekilerle devrilir.
Sopalı iri askerler!|Kapıyı çabuk kırarlar. Kafalarına nişan al.
Kapı kırıldı!|Onları kapı ağzında durdur. Sonraki molada kapıyı onarabilirsin.
Sur yıkıldı!|Delikten giriyorlar. Sonraki molada onarabilirsin.
Büyük ateşe vardılar!|Avluya in, onları kov. Ateş sönerse kaybedersin.
Düştün|{n} saniye sonra kalkarsın. Askerlerin dövüşmeye devam ediyor.
Kapıyı kırıp büyük ateşi söndürdüler.|Gündüz Kapı'yı geliştir, dalga aralarında onar.
Yıkılan surdan girip büyük ateşi söndürdüler.|Önce mancınıkları ve barutçuları vur, Surlar'ı geliştir.
Suru aşıp büyük ateşi söndürdüler.|Merdivenleri {F} ile devir, Garnizon'u geliştir.
Koçbaşı büyük ateşi parçaladı.|Koçbaşını görür görmez dev yayla vur.
Büyük ateşi bir ejderha söndürdü.|Bir kuleyi geliştir, okçuları ejderhaları vurur. Kafaya gelen ok iki kat sayılır.
Büyük ateşi mancınık taşları söndürdü.|Her şeyden önce mancınıkları dev yayla vur.
Dev, büyük ateşi parçaladı.|Daha uzaktayken surdan vurmaya başla.
Bu sabahtan bütün altınınla yeniden başlarsın, bu kez başka bir şey yapabilirsin.
Avludaki büyük ateşi koru. Söndürürlerse kaybedersin.
{E} yayı çıkarır. {L} basılı tutup ger, bırakınca atar. Tam gerilen ok üç kat sert vurur.
Mavi halkaya girip {SP} ile dev yayın başına geç: oku bütün bir sırayı deler. Bırakmak için yine {SP}.
Merdivenlerden surun üstüne çık. Onları içeri girmeden oradan vurursun.
{L} vurur, basılı tutarsan ağır vurur. {R} kalkanı kaldırır.
Avludaki mancınığa {SP} ile bin, nişan al, {L} bas: düşmanın ortasına uçup yere çakılırsın.
Gücün doldu. {Q} bas:
Surların dışındasın. Sarkan bir ipe yürü, yukarı tırmanırsın.
Dalga kırıldı. Şimdi harcadığın altın sonraki dalgada, sakladığın altın gündüz işine yarar.
Zıpla, havadayken vurursan yere çakılırsın. Dev yayın başına da bununla geçilir
Dalgalar arasında: onarım, düşen askerler, barut fıçıları
Her basamakta vuruşların %7 daha sert olur
Her basamakta 9 can daha, ayrıca daha hızlı iyileşirsin
Her basamakta yay ve dev yay %9 daha sert vurur
Her basamakta askerler %5 daha sert vurur, canları %6 artar, surlar %3 daha uzun dayanır
12 saniye dev olursun, önüne geleni ezersin
Baktığın yere ok yağar
Baktığın yere dokuz şövalye atlar, senin için dövüşür
Okların düşmanı tutuşturur: her biri 23 hasar daha verir
Her atışta üç ok çıkar, kenardaki ikisi yarı güçte
Kılıçla her isabet sana 2 can verir
Havadan indirdiğin vuruş %45 daha geniş ve sert olur
Bir tekme 7 kişiye kadar savurur, daha da uzağa atar
Kalkanı tam zamanında kaldırırsan çevrendeki herkes savrulur
%18 daha hızlı koşar, daha yükseğe zıplarsın
%25 daha az hasar alırsın
Canın yarının altındayken kılıcın %50 daha sert vurur
Askerlerin %40 daha sert vurur, canları %40 artar
Bütün okçuların %60 daha hızlı atar
Her sabah %25 daha çok altın
Kapı ve surlar gece boyunca kendini onarır
Ağır vuruş çevrendeki herkese değer
Gecede bir kez düşmek yerine hemen ayağa kalkarsın
Gücün %50 daha hızlı dolar
{L} dev yayı atar: tek ok bütün bir sırayı deler. Başından kalkmak için {SP}.
Boşluk
{SP} tuşuna bas, dev yayın başına geç
{L} oku atar, {SP} yayı bırakır
{V} surdaki bütün okçulara aynı anda ok attırır, baktığın yere yağar.
Bütün okçular birden atar`,
es:`Todo lo roto se ha reparado gratis. Gasta tu oro y toca el cuerno: así empieza la noche.
Apoyan escaleras en tus murallas. Derriba cada una de una patada con {F}.
Un ariete viene hacia la puerta. Rómpelo por el camino con la gran ballesta.
Torres de madera pasan hombres sobre la muralla. Dispárales mientras aún ruedan.
Las catapultas rompen tus muros desde lejos. Dales con la gran ballesta.
Los dragones queman a tus hombres en la muralla. Los arqueros de las torres y la gran ballesta los paran.
Corren hacia tus muros con barriles de pólvora. Dispárales por el camino y estallarán allí.
Un gigante viene con la última oleada. Mátalo y ganas el asedio.
El rey dragón viene con la última oleada. Mátalo y ganas el asedio.
Útil esta noche
{n} arqueros suben aquí. Disparan solos a soldados y dragones.
{n} arqueros en vez de {m}, y sus flechas prenden fuego.
Aceite hirviendo cae sobre los que se agolpan en la puerta cada 13 segundos. La puerta aguanta un 50% más.
Una segunda gran ballesta dispara sola a arietes, torres y dragones. La puerta aguanta el doble.
Una tercera gran ballesta, y el aceite cae cada 8 segundos.
Las estacas frenan y hieren a quien se acerca. Los muros aguantan un {n}% más.
{n} hombres guardan la muralla en vez de {m}. Luchan contra quien trepe.
Lanza sola una roca a sus filas cada 6 segundos.
Una roca cada 5 segundos, y arde donde cae.
Una roca cada 4 segundos, y pega un tercio más fuerte.
Tu espada, tu arco y la gran ballesta pegan un {n}% más.
Si este fuego se apaga, pierdes. Dura un {n}% más, y a su lado te curas.
{n} de oro más cada mañana.
No se puede mejorar más.
Próxima oleada en {n}
Oleada {a} de {b}
Reparar puerta y muros
Traer de vuelta a los caídos
Colocar barriles de pólvora
¡Dragón!|Dispárale con la gran ballesta de la puerta. En la cabeza cuenta doble.
¡El rey dragón!|Apunta la gran ballesta a su cabeza. Si muere, has ganado.
¡Ariete!|Unos golpes y adiós puerta. Páralo con la gran ballesta.
¡Torre de asedio!|En la muralla suelta hombres. Dispárale antes de que llegue.
¡Catapulta!|Rompe tus muros desde lejos. Dale con la gran ballesta.
¡Llevan pólvora!|Dispárales antes de que abran un agujero en el muro.
¡Gigante!|Destroza los muros. Dispárale y aléjate de sus puños.
¡Escaleras!|Ponte arriba de una escalera y pulsa {F}. Cae con todos encima.
¡Brutos con mazas!|Rompen la puerta deprisa. Apunta a la cabeza.
¡La puerta está rota!|Frénalos en la entrada. En la próxima calma puedes repararla.
¡El muro está roto!|Entran por el agujero. En la próxima calma puedes repararlo.
¡Están en el gran fuego!|Baja al patio y échalos. Si se apaga, pierdes.
Has caído|Vuelves en {n} segundos. Tus hombres siguen luchando.
Rompieron la puerta y apagaron el gran fuego.|Mejora la Puerta de día y repárala entre oleadas.
Entraron por el muro roto y apagaron el gran fuego.|Dispara primero a catapultas y barriles, y mejora las Murallas.
Treparon la muralla y apagaron el gran fuego.|Tira las escaleras con {F} y mejora la Guarnición.
El ariete destrozó el gran fuego.|Dispárale con la gran ballesta en cuanto lo veas.
Un dragón apagó el gran fuego.|Mejora una torre: sus arqueros disparan a dragones. En la cabeza cuenta doble.
Las rocas de las catapultas apagaron el gran fuego.|Dispara a las catapultas antes que a nada.
El gigante destrozó el gran fuego.|Dispárale desde la muralla cuando aún esté lejos.
Empiezas de nuevo desde esta mañana con todo tu oro: puedes construir otra cosa.
Mantén encendido el gran fuego del patio. Si lo apagan, pierdes.
{E} saca el arco. Mantén {L} para tensar y suelta. Tensado del todo pega el triple.
Entra en el aro azul y pulsa {SP} para usar la gran ballesta: atraviesa toda una fila. {SP} otra vez para dejarla.
Sube por las escaleras a la muralla. Desde allí les das antes de que entren.
{L} golpea, mantenlo para un golpe fuerte. {R} levanta el escudo.
Pulsa {SP} en la catapulta del patio, apunta y pulsa {L}: vuelas hasta sus filas y caes con un estruendo.
Tu poder está lleno. Pulsa {Q}:
Estás fuera de la muralla. Camina hasta una cuerda para volver a subir.
Oleada rota. El oro que gastes ahora ayuda contra la próxima; el que guardes construye más de día.
Saltar, golpea en el aire para aplastar. También toma la gran ballesta
Entre oleadas: reparar, traer hombres, barriles
Tus golpes pegan un 7% más con cada paso
9 de vida más con cada paso, y te curas antes
Arco y gran ballesta pegan un 9% más con cada paso
Cada paso: soldados con 5% más de daño y 6% más de vida, muros un 3% más duros
Durante 12 segundos eres un gigante y lo aplastas todo
Llueven flechas donde miras
Nueve caballeros saltan donde miras y luchan por ti
Tus flechas prenden fuego: 23 de daño más cada una
Tres flechas en cada tiro, las dos de fuera a media fuerza
Cada golpe de espada te da 2 de vida
El golpe desde un salto llega y pega un 45% más
Una patada lanza hasta 7 hombres, y más lejos
Levanta el escudo justo a tiempo y todos a tu alrededor salen despedidos
Corres un 18% más y saltas más alto
Recibes un 25% menos de daño
Con menos de media vida, tu espada pega un 50% más
Tus soldados pegan un 40% más y tienen un 40% más de vida
Todos tus arqueros disparan un 60% más rápido
Un 25% más de oro cada mañana
La puerta y los muros se reparan solos durante la noche
El golpe fuerte alcanza a todos a tu alrededor
Una vez por noche te levantas al momento en vez de caer
Tu poder se llena un 50% más rápido
{L} dispara la gran ballesta: una flecha atraviesa toda una fila. {SP} para soltarla.
Espacio
{SP} para usar la gran ballesta
{L} dispara, {SP} suelta la ballesta
{V} hace que todos los arqueros disparen a la vez hacia donde miras.
Todos los arqueros disparan a la vez`,
pt:`Tudo o que quebrou foi consertado de graça. Gaste seu ouro e toque a trompa: assim começa a noite.
Eles encostam escadas nas muralhas. Derrube cada uma com um chute: {F}.
Um aríete vem para o portão. Quebre-o no caminho com a grande besta.
Torres de madeira passam homens por cima do muro. Atire enquanto ainda rolam.
As catapultas quebram seus muros de longe. Acerte-as com a grande besta.
Dragões queimam seus homens na muralha. Os arqueiros das torres e a grande besta os detêm.
Homens correm até seus muros com barris de pólvora. Acerte-os no caminho e eles explodem lá.
Um gigante vem com a última onda. Mate-o e você vence o cerco.
O rei dragão vem com a última onda. Mate-o e você vence o cerco.
Útil esta noite
{n} arqueiros ficam aqui em cima. Atiram sozinhos em soldados e dragões.
{n} arqueiros em vez de {m}, e suas flechas põem fogo.
Óleo fervente cai em quem se junta no portão a cada 13 segundos. O portão aguenta 50% mais.
Uma segunda grande besta atira sozinha em aríetes, torres e dragões. O portão aguenta o dobro.
Uma terceira grande besta, e o óleo cai a cada 8 segundos.
Estacas atrasam e ferem quem chega perto. Os muros aguentam {n}% mais.
{n} homens guardam a muralha em vez de {m}. Eles lutam com quem subir.
Atira sozinha uma rocha nas fileiras deles a cada 6 segundos.
Uma rocha a cada 5 segundos, e ela arde onde cai.
Uma rocha a cada 4 segundos, e bate um terço mais forte.
Sua espada, seu arco e a grande besta batem {n}% mais forte.
Se este fogo apagar, você perde. Dura {n}% mais, e ficar ao lado dele cura você.
{n} de ouro a mais toda manhã.
Já está no máximo.
Próxima onda em {n}
Onda {a} de {b}
Consertar portão e muros
Trazer de volta os caídos
Espalhar barris de pólvora
Dragão!|Atire com a grande besta do portão. Na cabeça vale o dobro.
O rei dragão!|Mire a grande besta na cabeça dele. Se ele morrer, você venceu.
Aríete!|Alguns golpes e o portão cai. Pare-o com a grande besta.
Torre de cerco!|Na muralha ela solta homens. Atire antes que chegue.
Catapulta!|Quebra seus muros de longe. Acerte-a com a grande besta.
Homens com pólvora!|Acerte-os antes que abram um buraco no muro.
Gigante!|Ele destrói muros. Atire nele e fique longe dos punhos.
Escadas!|Fique no topo de uma escada e aperte {F}. Ela cai com todos em cima.
Brutamontes com clavas!|Quebram o portão depressa. Mire na cabeça.
O portão quebrou!|Segure-os na entrada. Na próxima calma você pode consertá-lo.
O muro quebrou!|Entram pelo buraco. Na próxima calma você pode consertá-lo.
Eles chegaram ao grande fogo!|Desça ao pátio e expulse-os. Se apagar, você perde.
Você caiu|Volta em {n} segundos. Seus homens continuam lutando.
Quebraram o portão e apagaram o grande fogo.|Melhore o Portão de dia e conserte-o entre as ondas.
Entraram pelo muro quebrado e apagaram o grande fogo.|Acerte primeiro catapultas e barris, e melhore as Muralhas.
Subiram a muralha e apagaram o grande fogo.|Chute as escadas com {F} e melhore a Guarnição.
O aríete destruiu o grande fogo.|Atire nele com a grande besta assim que o vir.
Um dragão apagou o grande fogo.|Melhore uma torre: seus arqueiros atiram em dragões. Na cabeça vale o dobro.
As pedras das catapultas apagaram o grande fogo.|Atire nas catapultas antes de tudo.
O gigante destruiu o grande fogo.|Atire nele da muralha enquanto está longe.
Você recomeça desta manhã com todo o seu ouro e pode construir outra coisa.
Mantenha aceso o grande fogo do pátio. Se o apagarem, você perde.
{E} pega o arco. Segure {L} para puxar e solte. Puxado até o fim, bate três vezes mais forte.
Entre no anel azul e aperte {SP} para usar a grande besta: ela atravessa uma fila inteira. {SP} de novo para sair.
Suba as escadas até a muralha. De lá você os acerta antes que entrem.
{L} ataca, segure para um golpe forte. {R} ergue o escudo.
Aperte {SP} na catapulta do pátio, mire e aperte {L}: você voa até as fileiras deles e cai com estrondo.
Seu poder está cheio. Aperte {Q}:
Você está fora dos muros. Ande até uma corda para subir de volta.
Onda quebrada. O ouro gasto agora ajuda contra a próxima; o que você guarda constrói mais de dia.
Pular, ataque no ar para esmagar. Também assume a grande besta
Entre ondas: consertar, trazer homens, barris
Seus golpes batem 7% mais forte a cada passo
9 de vida a mais a cada passo, e você se cura mais rápido
Arco e grande besta batem 9% mais forte a cada passo
Cada passo: soldados com 5% mais dano e 6% mais vida, muros 3% mais firmes
Por 12 segundos você é um gigante e esmaga tudo
Chovem flechas onde você olha
Nove cavaleiros saltam onde você olha e lutam por você
Suas flechas põem fogo: 23 de dano a mais cada uma
Três flechas por tiro, as duas de fora com metade da força
Cada golpe de espada lhe dá 2 de vida
O golpe de um salto alcança e bate 45% mais
Um chute joga até 7 homens, e mais longe
Erga o escudo bem na hora e todos à sua volta são lançados para trás
Você corre 18% mais rápido e pula mais alto
Você sofre 25% menos dano
Com menos de meia vida, sua espada bate 50% mais forte
Seus soldados batem 40% mais forte e têm 40% mais vida
Todos os seus arqueiros atiram 60% mais rápido
25% mais ouro toda manhã
Portão e muros se consertam sozinhos durante a noite
O golpe forte acerta todos à sua volta
Uma vez por noite você se ergue na hora em vez de cair
Seu poder enche 50% mais rápido
{L} dispara a grande besta: um tiro atravessa uma fila inteira. {SP} para sair dela.
Espaço
{SP} para usar a grande besta
{L} dispara, {SP} larga a besta
{V} faz todos os arqueiros dispararem juntos para onde você olha.
Todos os arqueiros disparam juntos`,
de:`Alles Zerstörte wurde kostenlos repariert. Gib dein Gold aus und blas dann das Horn: So beginnt die Nacht.
Sie stellen Leitern an deine Mauern. Tritt jede Leiter mit {F} um.
Ein Rammbock kommt zum Tor. Zerschieß ihn unterwegs mit der Riesenarmbrust.
Holztürme bringen Männer über deine Mauern. Beschieß sie, solange sie noch rollen.
Katapulte zerstören deine Mauern aus der Ferne. Triff sie mit der Riesenarmbrust.
Drachen verbrennen deine Männer auf der Mauer. Turmschützen und Riesenarmbrust halten sie auf.
Männer rennen mit Pulverfässern auf deine Mauern zu. Triff sie unterwegs, dann explodieren sie dort.
Mit der letzten Welle kommt ein Riese. Töte ihn und die Belagerung ist gewonnen.
Mit der letzten Welle kommt der Drachenkönig. Töte ihn und die Belagerung ist gewonnen.
Hilft heute Nacht
{n} Bogenschützen stehen hier oben. Sie schießen von selbst auf Soldaten und Drachen.
{n} Bogenschützen statt {m}, und ihre Pfeile setzen Feinde in Brand.
Alle 13 Sekunden trifft siedendes Öl die Menge am Tor. Das Tor hält 50% länger.
Eine zweite Riesenarmbrust schießt von selbst auf Rammböcke, Türme und Drachen. Das Tor hält doppelt so lange.
Eine dritte Riesenarmbrust, und das Öl kommt alle 8 Sekunden.
Pfähle bremsen und verletzen jeden, der näher kommt. Die Mauern halten {n}% länger.
{n} Männer halten die Mauer statt {m}. Sie kämpfen gegen jeden, der herüberklettert.
Schleudert von selbst alle 6 Sekunden einen Felsen in ihre Reihen.
Alle 5 Sekunden ein Felsen, und er brennt, wo er landet.
Alle 4 Sekunden ein Felsen, und er trifft ein Drittel härter.
Schwert, Bogen und Riesenarmbrust treffen {n}% härter.
Geht dieses Feuer aus, hast du verloren. Es hält {n}% länger, und neben ihm heilst du.
{n} Gold mehr an jedem Morgen.
Stärker geht es nicht.
Nächste Welle in {n}
Welle {a} von {b}
Tor und Mauern reparieren
Gefallene zurückholen
Pulverfässer aufstellen
Drache!|Schieß mit der Riesenarmbrust auf dem Tor. Kopftreffer zählen doppelt.
Der Drachenkönig!|Ziel mit der Riesenarmbrust auf seinen Kopf. Stirbt er, hast du gewonnen.
Rammbock!|Nach ein paar Stößen ist das Tor weg. Stopp ihn mit der Riesenarmbrust.
Belagerungsturm!|An der Mauer lässt er Männer heraus. Beschieß ihn vorher.
Katapult!|Es zerstört deine Mauern aus der Ferne. Triff es mit der Riesenarmbrust.
Pulverträger!|Triff sie, bevor sie ein Loch in die Mauer sprengen.
Riese!|Er zerschlägt Mauern. Beschieß ihn und bleib von seinen Fäusten weg.
Leitern!|Stell dich oben an eine Leiter und drücke {F}. Sie fällt mit allen, die darauf sind.
Hünen mit Keulen!|Sie brechen das Tor schnell. Ziel auf den Kopf.
Das Tor ist zerstört!|Halt sie im Torbogen auf. In der nächsten Pause kannst du es reparieren.
Die Mauer ist zerstört!|Sie kommen durch das Loch. In der nächsten Pause kannst du sie reparieren.
Sie sind am großen Feuer!|Geh in den Hof und vertreib sie. Geht es aus, hast du verloren.
Du bist gefallen|In {n} Sekunden stehst du wieder. Deine Männer kämpfen weiter.
Sie haben das Tor zerstört und das große Feuer gelöscht.|Bau am Tag das Tor aus und reparier es zwischen den Wellen.
Sie kamen durch die Mauer und haben das große Feuer gelöscht.|Triff zuerst Katapulte und Pulverträger und bau die Mauern aus.
Sie kletterten über die Mauer und haben das große Feuer gelöscht.|Tritt Leitern mit {F} um und bau die Besatzung aus.
Der Rammbock hat das große Feuer zerschlagen.|Beschieß ihn mit der Riesenarmbrust, sobald du ihn siehst.
Ein Drache hat das große Feuer gelöscht.|Bau einen Turm aus: Seine Schützen treffen Drachen. Der Kopf zählt doppelt.
Katapultsteine haben das große Feuer gelöscht.|Beschieß die Katapulte vor allem anderen.
Der Riese hat das große Feuer zerschlagen.|Beschieß ihn von der Mauer, solange er weit weg ist.
Du beginnst wieder an diesem Morgen mit all deinem Gold und kannst etwas anderes bauen.
Halte das große Feuer im Hof am Brennen. Löschen sie es, hast du verloren.
{E} zieht den Bogen. {L} halten zum Spannen, loslassen zum Schießen. Voll gespannt trifft er dreimal so hart.
Tritt in den blauen Ring und drücke {SP} für die Riesenarmbrust: Sie durchschlägt eine ganze Reihe. Nochmal {SP} zum Verlassen.
Nimm die Treppe auf die Mauer. Von dort triffst du sie, bevor sie drin sind.
{L} schlägt, halten für einen schweren Hieb. {R} hebt den Schild.
Drücke {SP} am Katapult im Hof, ziele, drücke {L}: Du fliegst in ihre Reihen und schlägst krachend auf.
Deine Macht ist voll. Drücke {Q}:
Du bist vor der Mauer. Geh zu einem hängenden Seil, um wieder hochzuklettern.
Welle gebrochen. Gold von jetzt hilft gegen die nächste Welle, gespartes Gold baut am Tag mehr.
Springen, in der Luft zuschlagen. Bedient auch die Riesenarmbrust
Zwischen den Wellen: reparieren, Männer holen, Fässer
Deine Hiebe treffen mit jeder Stufe 7% härter
Mit jeder Stufe 9 Leben mehr, und du heilst schneller
Bogen und Riesenarmbrust treffen mit jeder Stufe 9% härter
Je Stufe: Soldaten treffen 5% härter und haben 6% mehr Leben, Mauern halten 3% länger
Für 12 Sekunden bist du ein Riese und zertrittst alles
Pfeile regnen dorthin, wohin du blickst
Neun Ritter springen dorthin, wohin du blickst, und kämpfen für dich
Deine Pfeile setzen Feinde in Brand: je 23 Schaden mehr
Drei Pfeile pro Schuss, die äußeren zwei mit halber Kraft
Jeder Schwerttreffer gibt dir 2 Leben
Ein Hieb aus dem Sprung reicht weiter und trifft 45% härter
Ein Tritt wirft bis zu 7 Männer, und weiter
Heb den Schild im letzten Moment und alle um dich werden weggeschleudert
Du läufst 18% schneller und springst höher
Du nimmst 25% weniger Schaden
Unter halbem Leben trifft dein Schwert 50% härter
Deine Soldaten treffen 40% härter und haben 40% mehr Leben
Alle deine Schützen schießen 60% schneller
25% mehr Gold an jedem Morgen
Tor und Mauern reparieren sich in der Nacht von selbst
Ein schwerer Hieb trifft alle um dich herum
Einmal pro Nacht stehst du sofort auf, statt zu fallen
Deine Macht füllt sich 50% schneller
{L} schießt die Riesenarmbrust ab: Ein Bolzen durchschlägt eine ganze Reihe. {SP} zum Verlassen.
Leertaste
{SP} übernimmt die Riesenarmbrust
{L} schießt, {SP} verlässt die Armbrust
{V} lässt alle Bogenschützen zugleich dorthin schießen, wohin du blickst.
Alle Bogenschützen schießen zugleich`,
fr:`Tout ce qui était cassé a été réparé gratuitement. Dépensez votre or, puis sonnez du cor : la nuit commence.
Ils posent des échelles contre vos murs. Renversez-les d'un coup de pied : {F}.
Un bélier vient vers la porte. Brisez-le en route avec la grande arbalète.
Des tours de bois font passer des hommes par-dessus vos murs. Tirez tant qu'elles roulent.
Les catapultes cassent vos murs de loin. Touchez-les avec la grande arbalète.
Des dragons brûlent vos hommes sur les murs. Les archers des tours et la grande arbalète les arrêtent.
Des hommes courent vers vos murs avec des barils de poudre. Touchez-les en route, ils explosent sur place.
Un géant vient avec la dernière vague. Tuez-le et le siège est gagné.
Le roi dragon vient avec la dernière vague. Tuez-le et le siège est gagné.
Utile cette nuit
{n} archers se tiennent ici. Ils tirent seuls sur les soldats et les dragons.
{n} archers au lieu de {m}, et leurs flèches mettent le feu.
De l'huile bouillante tombe sur la foule à la porte toutes les 13 secondes. La porte tient 50% de plus.
Une deuxième grande arbalète tire seule sur béliers, tours et dragons. La porte tient deux fois plus.
Une troisième grande arbalète, et l'huile tombe toutes les 8 secondes.
Des pieux ralentissent et blessent ceux qui approchent. Les murs tiennent {n}% de plus.
{n} hommes gardent le mur au lieu de {m}. Ils combattent ceux qui grimpent.
Lance seule un rocher dans leurs rangs toutes les 6 secondes.
Un rocher toutes les 5 secondes, et il brûle où il tombe.
Un rocher toutes les 4 secondes, et il frappe un tiers plus fort.
Épée, arc et grande arbalète frappent {n}% plus fort.
Si ce feu s'éteint, vous perdez. Il tient {n}% de plus, et à côté de lui vous guérissez.
{n} or de plus chaque matin.
C'est au maximum.
Prochaine vague dans {n}
Vague {a} sur {b}
Réparer porte et murs
Ramener les hommes tombés
Poser des barils de poudre
Dragon !|Tirez avec la grande arbalète sur la porte. La tête compte double.
Le roi dragon !|Visez sa tête avec la grande arbalète. S'il meurt, vous avez gagné.
Bélier !|Quelques coups et la porte cède. Arrêtez-le avec la grande arbalète.
Tour de siège !|Au mur, des hommes en sortent. Tirez avant qu'elle n'arrive.
Catapulte !|Elle casse vos murs de loin. Touchez-la avec la grande arbalète.
Porteurs de poudre !|Touchez-les avant qu'ils ne trouent le mur.
Géant !|Il brise les murs. Tirez-lui dessus et évitez ses poings.
Échelles !|En haut d'une échelle, appuyez sur {F}. Elle tombe avec tous ceux qui y sont.
Brutes à massue !|Elles cassent vite la porte. Visez la tête.
La porte est brisée !|Retenez-les dans l'entrée. À la prochaine accalmie, vous pourrez la réparer.
Le mur est brisé !|Ils entrent par le trou. À la prochaine accalmie, vous pourrez le réparer.
Ils sont au grand feu !|Descendez dans la cour et chassez-les. S'il s'éteint, vous perdez.
Vous êtes à terre|Debout dans {n} secondes. Vos hommes continuent le combat.
Ils ont brisé la porte et éteint le grand feu.|Améliorez la Porte le jour et réparez-la entre les vagues.
Ils sont passés par le mur brisé et ont éteint le grand feu.|Visez d'abord catapultes et barils, et améliorez les Remparts.
Ils ont franchi le mur et éteint le grand feu.|Renversez les échelles avec {F} et améliorez la Garnison.
Le bélier a brisé le grand feu.|Tirez dessus avec la grande arbalète dès que vous le voyez.
Un dragon a éteint le grand feu.|Améliorez une tour : ses archers visent les dragons. La tête compte double.
Les pierres des catapultes ont éteint le grand feu.|Visez les catapultes avant tout le reste.
Le géant a brisé le grand feu.|Tirez-lui dessus depuis le mur tant qu'il est loin.
Vous reprenez à ce matin avec tout votre or : vous pouvez construire autre chose.
Gardez allumé le grand feu de la cour. S'ils l'éteignent, vous perdez.
{E} sort l'arc. Maintenez {L} pour bander, relâchez pour tirer. Bandé à fond, il frappe trois fois plus fort.
Entrez dans l'anneau bleu et appuyez sur {SP} pour la grande arbalète : elle traverse tout un rang. {SP} encore pour la quitter.
Prenez l'escalier jusqu'au mur. De là, vous les touchez avant qu'ils n'entrent.
{L} frappe, maintenir pour un coup lourd. {R} lève le bouclier.
Appuyez sur {SP} à la catapulte de la cour, visez, appuyez sur {L} : vous volez dans leurs rangs et retombez avec fracas.
Votre pouvoir est plein. Appuyez sur {Q} :
Vous êtes hors des murs. Marchez jusqu'à une corde pour remonter.
Vague brisée. L'or dépensé ici aide contre la prochaine, l'or gardé construit plus le jour.
Sauter, frapper en l'air pour écraser. Prend aussi la grande arbalète
Entre les vagues : réparer, ramener, barils
Vos coups frappent 7% plus fort à chaque niveau
9 vies de plus à chaque niveau, et vous guérissez plus vite
Arc et grande arbalète frappent 9% plus fort à chaque niveau
Par niveau : soldats 5% plus forts avec 6% de vie en plus, murs 3% plus solides
Pendant 12 secondes, vous êtes un géant et écrasez tout
Une pluie de flèches tombe où vous regardez
Neuf chevaliers sautent où vous regardez et se battent pour vous
Vos flèches enflamment : 23 dégâts de plus chacune
Trois flèches par tir, les deux de côté à moitié de force
Chaque coup d'épée vous rend 2 vies
Le coup sauté porte et frappe 45% de plus
Un coup de pied projette jusqu'à 7 hommes, et plus loin
Levez le bouclier juste à temps et tous ceux qui vous entourent sont projetés
Vous courez 18% plus vite et sautez plus haut
Vous subissez 25% de dégâts en moins
Sous la moitié de votre vie, l'épée frappe 50% plus fort
Vos soldats frappent 40% plus fort et ont 40% de vie en plus
Tous vos archers tirent 60% plus vite
25% d'or en plus chaque matin
Porte et murs se réparent seuls pendant la nuit
Un coup lourd touche tous ceux qui vous entourent
Une fois par nuit, vous vous relevez aussitôt
Votre pouvoir se remplit 50% plus vite
{L} tire à la grande arbalète : un carreau traverse toute une rangée. {SP} pour la quitter.
Espace
{SP} pour utiliser la grande arbalète
{L} tire, {SP} quitte l’arbalète
{V} fait tirer tous les archers ensemble, là où vous regardez.
Tous les archers tirent ensemble`,
it:`Tutto ciò che era rotto è stato riparato gratis. Spendi l'oro, poi suona il corno: così comincia la notte.
Appoggiano scale alle tue mura. Rovescia ogni scala con un calcio: {F}.
Un ariete viene verso il portone. Spezzalo per strada con la grande balestra.
Torri di legno portano uomini oltre le mura. Tira finché sono ancora in cammino.
Le catapulte rompono le mura da lontano. Colpiscile con la grande balestra.
I draghi bruciano i tuoi uomini sulle mura. Gli arcieri delle torri e la grande balestra li fermano.
Corrono verso le mura con barili di polvere. Colpiscili per strada e scoppiano lì.
Un gigante arriva con l'ultima ondata. Uccidilo e l'assedio è vinto.
Il re drago arriva con l'ultima ondata. Uccidilo e l'assedio è vinto.
Utile stanotte
{n} arcieri stanno quassù. Tirano da soli a soldati e draghi.
{n} arcieri invece di {m}, e le loro frecce danno fuoco.
Olio bollente cade sulla folla al portone ogni 13 secondi. Il portone regge il 50% in più.
Una seconda grande balestra tira da sola ad arieti, torri e draghi. Il portone regge il doppio.
Una terza grande balestra, e l'olio cade ogni 8 secondi.
I pali rallentano e feriscono chi si avvicina. Le mura reggono il {n}% in più.
{n} uomini tengono le mura invece di {m}. Combattono chi le scavalca.
Scaglia da sola un masso tra le loro file ogni 6 secondi.
Un masso ogni 5 secondi, e brucia dove cade.
Un masso ogni 4 secondi, e colpisce un terzo più forte.
Spada, arco e grande balestra colpiscono il {n}% più forte.
Se questo fuoco si spegne, perdi. Dura il {n}% in più, e stargli accanto ti cura.
{n} oro in più ogni mattina.
Più forte di così non si può.
Prossima ondata tra {n}
Ondata {a} di {b}
Ripara portone e mura
Riporta gli uomini caduti
Metti barili di polvere
Drago!|Tira con la grande balestra sul portone. La testa vale doppio.
Il re drago!|Mira alla testa con la grande balestra. Se muore, hai vinto.
Ariete!|Pochi colpi e il portone cede. Fermalo con la grande balestra.
Torre d'assedio!|Alle mura fa uscire uomini. Colpiscila prima che arrivi.
Catapulta!|Rompe le mura da lontano. Colpiscila con la grande balestra.
Portano polvere!|Colpiscili prima che aprano un buco nel muro.
Gigante!|Sfonda le mura. Tiragli e sta' lontano dai suoi pugni.
Scale!|Mettiti in cima a una scala e premi {F}. Cade con tutti quelli sopra.
Bruti con le mazze!|Rompono in fretta il portone. Mira alla testa.
Il portone è rotto!|Fermali nel passaggio. Nella prossima pausa puoi ripararlo.
Il muro è rotto!|Entrano dal buco. Nella prossima pausa puoi ripararlo.
Sono al grande fuoco!|Scendi nel cortile e scacciali. Se si spegne, perdi.
Sei caduto|Torni in piedi tra {n} secondi. I tuoi uomini combattono ancora.
Hanno rotto il portone e spento il grande fuoco.|Migliora il Portone di giorno e riparalo tra le ondate.
Sono entrati dal muro rotto e hanno spento il grande fuoco.|Colpisci prima catapulte e barili, e migliora le Mura.
Hanno scavalcato le mura e spento il grande fuoco.|Rovescia le scale con {F} e migliora la Guarnigione.
L'ariete ha distrutto il grande fuoco.|Colpiscilo con la grande balestra appena lo vedi.
Un drago ha spento il grande fuoco.|Migliora una torre: i suoi arcieri tirano ai draghi. La testa vale doppio.
I massi delle catapulte hanno spento il grande fuoco.|Colpisci le catapulte prima di tutto.
Il gigante ha distrutto il grande fuoco.|Colpiscilo dalle mura finché è lontano.
Riparti da questa mattina con tutto il tuo oro: puoi costruire altro.
Tieni acceso il grande fuoco nel cortile. Se lo spengono, perdi.
{E} prende l'arco. Tieni {L} per tendere, lascia per tirare. Teso del tutto colpisce tre volte più forte.
Entra nell'anello blu e premi {SP} per la grande balestra: trapassa una fila intera. Ancora {SP} per lasciarla.
Sali le scale fino alle mura. Da lì li colpisci prima che entrino.
{L} colpisce, tieni premuto per un colpo pesante. {R} alza lo scudo.
Premi {SP} alla catapulta nel cortile, mira, premi {L}: voli tra le loro file e atterri con uno schianto.
Il tuo potere è pieno. Premi {Q}:
Sei fuori dalle mura. Cammina fino a una corda per risalire.
Ondata respinta. L'oro speso ora aiuta contra la prossima, quello risparmiato costruisce di più di giorno.
Salta, colpisci in aria per schiantarti. Prende anche la grande balestra
Tra le ondate: ripara, riporta uomini, barili
A ogni passo i tuoi colpi fanno il 7% in più
9 vita in più a ogni passo, e guarisci più in fretta
A ogni passo arco e grande balestra fanno il 9% in più
Ogni passo: soldati con 5% di danno e 6% di vita in più, mura più solide del 3%
Per 12 secondi sei un gigante e calpesti tutto
Piovono frecce dove guardi
Nove cavalieri balzano dove guardi e combattono per te
Le tue frecce danno fuoco: 23 danni in più ciascuna
Tre frecce a ogni tiro, le due esterne a mezza forza
Ogni colpo di spada ti dà 2 vita
Il colpo dal salto arriva più lontano e fa il 45% in più
Un calcio scaglia fino a 7 uomini, e più lontano
Alza lo scudo appena in tempo e tutti intorno a te vengono scagliati via
Corri il 18% più veloce e salti più in alto
Subisci il 25% di danni in meno
Sotto metà vita la spada colpisce il 50% più forte
I tuoi soldati colpiscono il 40% più forte e hanno il 40% di vita in più
Tutti i tuoi arcieri tirano il 60% più in fretta
25% di oro in più ogni mattina
Portone e mura si riparano da soli durante la notte
Un colpo pesante prende tutti intorno a te
Una volta per notte ti rialzi subito invece di cadere
Il tuo potere si riempie il 50% più in fretta
{L} scocca la grande balestra: un dardo trapassa una fila intera. {SP} per lasciarla.
Spazio
{SP} per usare la grande balestra
{L} scocca, {SP} lascia la balestra
{V} fa tirare tutti gli arcieri insieme, dove stai guardando.
Tutti gli arcieri tirano insieme`};
S.it=S.it.replace('contra la','contro la');
export const SAY={};for(const l in S){const a=S[l].split('\n');if(a.length!==KEYS.length)console.warn('say',l,a.length,KEYS.length);SAY[l]=Object.fromEntries(KEYS.map((k,i)=>[k,a[i]]));SAY[l].g_goal=SAY[l].goal}
