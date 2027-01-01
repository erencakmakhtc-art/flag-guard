// The words that changed when the siege became a battle between two castles. They replace the older lines of the same name.
const KEYS='dayline tx_king tx_giant tbest tonight d_m o_next o_wave o_push s_king s_gate s_wall s_lord s_gate2 s_ram2 goal g_calm k_ord b_taxd b_masond b_rised retry q_night t_push t_push1 t_push2 t_def t_def1 t_goal o_gate'.split(' ');
const S={
en:`Spend your gold, then sound the horn: that starts the battle.
The dragon king comes with a late wave and burns whoever stands on your walls.
A giant comes with a late wave and smashes your walls.
Helps in this battle
In this battle
{n} gold for every wave you break.
Their next attack: {n}
They attack
Our turn
The dragon king!|Aim the great crossbow at his head. It counts double there.
Our gate is broken!|Hold them in the gateway. When it is our turn it gets repaired.
Our wall is broken!|They come in through the hole. When it is our turn it gets repaired.
Their lord!|He guards their fire. Bring him down.
Their gate is broken!|Go in and put out the fire in their yard.
Our ram is rolling!|Walk beside it to their gate and keep them off it.
Put out the great fire in their castle. If they put out yours, you lose.
It is our turn: go down and march to their gate with your men. Our gate opens when you walk up to it.
On our turn: repair, men back, powder kegs, knights, ram
You earn 25% more gold
Our gate and walls repair themselves
Once a battle you stand up at once instead of falling
Try again
Win {n} battles
Our turn!
Storm their gate
Into their yard, put out the fire
They are coming!
Hold our castle
Take their castle
Repair gate and walls`,
tr:`Altınını harca, sonra boruyu çal: savaş böyle başlar.
Ejderha kral son dalgalardan biriyle gelir, surlarındaki herkesi yakar.
Son dalgalardan biriyle bir dev gelir, surlarını yumruğuyla yıkar.
Bu savaşta işe yarar
Bu savaşta
Kırdığın her dalga için {n} altın gelir.
Yeniden saldırmalarına: {n}
Saldırıyorlar
Sıra bizde
Ejderha kral!|Dev yayla kafasına nişan al, orası iki kat sayılır.
Kapımız kırıldı!|Onları kapı ağzında durdur. Sıra bize geçince onarılır.
Surumuz yıkıldı!|Delikten giriyorlar. Sıra bize geçince onarılır.
Kalenin beyi!|Ateşlerini o koruyor. Devir onu.
Kapıları kırıldı!|İçeri gir, avludaki ateşi söndür.
Koçbaşımız yola çıktı!|Yanında yürü, kapılarına kadar koru.
Onların kalesindeki büyük ateşi söndür. Onlar seninkini söndürürse kaybedersin.
Sıra bizde: aşağı in, askerlerinle kapılarına yürü. Yaklaşınca kapımız sana açılır.
Sıra bizdeyken: onarım, askerler, fıçılar, şövalyeler, koçbaşı
%25 daha çok altın kazanırsın
Kapımız ve surlarımız kendini onarır
Savaşta bir kez düşmek yerine hemen ayağa kalkarsın
Tekrar dene
{n} savaş kazan
Sıra bizde!
Kapılarına yüklen
İçeri gir, ateşi söndür
Geliyorlar!
Kalemizi koru
Onların kalesini al
Kapıyı ve surları onar`,
es:`Gasta tu oro y toca el cuerno: así empieza la batalla.
El rey dragón llega con una de las últimas oleadas y quema a quien esté en tus murallas.
Un gigante llega con una de las últimas oleadas y destroza tus murallas.
Ayuda en esta batalla
En esta batalla
{n} de oro por cada oleada que rompas.
Su próximo ataque: {n}
Nos atacan
Nos toca
¡El rey dragón!|Apunta a su cabeza con la gran ballesta. Ahí cuenta doble.
¡Nuestra puerta está rota!|Frénalos en la entrada. Cuando nos toque, se repara.
¡Nuestra muralla está rota!|Entran por el hueco. Cuando nos toque, se repara.
¡Su señor!|Guarda su fuego. Derríbalo.
¡Su puerta está rota!|Entra y apaga el fuego de su patio.
¡Nuestro ariete avanza!|Camina a su lado hasta su puerta y protégelo.
Apaga el gran fuego de su castillo. Si apagan el tuyo, pierdes.
Nos toca: baja y marcha con tus hombres hasta su puerta. La nuestra se abre cuando te acercas.
Cuando nos toca: reparar, hombres, barriles, caballeros, ariete
Ganas un 25% más de oro
Nuestra puerta y murallas se reparan solas
Una vez por batalla te levantas al instante en vez de caer
Intentar de nuevo
Gana {n} batallas
¡Nos toca!
Asalta su puerta
Entra y apaga su fuego
¡Ya vienen!
Defiende nuestro castillo
Toma su castillo
Reparar puerta y murallas`,
pt:`Gaste seu ouro e toque a trompa: assim começa a batalha.
O rei dragão vem com uma das últimas ondas e queima quem estiver nas suas muralhas.
Um gigante vem com uma das últimas ondas e destrói suas muralhas.
Ajuda nesta batalha
Nesta batalha
{n} de ouro por cada onda que você quebrar.
Próximo ataque deles: {n}
Eles atacam
Nossa vez
O rei dragão!|Mire na cabeça dele com a grande besta. Ali conta em dobro.
Nosso portão caiu!|Segure-os na passagem. Na nossa vez ele é consertado.
Nossa muralha caiu!|Eles entram pelo buraco. Na nossa vez ela é consertada.
O senhor deles!|Ele guarda o fogo deles. Derrube-o.
O portão deles caiu!|Entre e apague o fogo no pátio deles.
Nosso aríete está a caminho!|Ande ao lado dele até o portão e proteja-o.
Apague o grande fogo no castelo deles. Se apagarem o seu, você perde.
É a nossa vez: desça e marche com seus homens até o portão deles. O nosso se abre quando você chega perto.
Na nossa vez: consertar, homens, barris, cavaleiros, aríete
Você ganha 25% mais ouro
Nosso portão e muralhas se consertam sozinhos
Uma vez por batalha você se levanta na hora em vez de cair
Tentar de novo
Vença {n} batalhas
Nossa vez!
Ataque o portão deles
Entre e apague o fogo
Eles estão vindo!
Defenda nosso castelo
Tome o castelo deles
Consertar portão e muralhas`,
de:`Gib dein Gold aus und blas dann das Horn: So beginnt die Schlacht.
Der Drachenkönig kommt mit einer späten Welle und verbrennt alle auf deinen Mauern.
Ein Riese kommt mit einer späten Welle und zerschlägt deine Mauern.
Hilft in dieser Schlacht
In dieser Schlacht
{n} Gold für jede Welle, die du brichst.
Ihr nächster Angriff: {n}
Sie greifen an
Wir sind dran
Der Drachenkönig!|Ziel mit der Riesenarmbrust auf seinen Kopf, dort zählt es doppelt.
Unser Tor ist zerstört!|Halt sie im Torbogen auf. Wenn wir dran sind, wird es repariert.
Unsere Mauer ist zerstört!|Sie kommen durch das Loch. Wenn wir dran sind, wird sie repariert.
Ihr Burgherr!|Er bewacht ihr Feuer. Bring ihn zu Fall.
Ihr Tor ist zerstört!|Geh hinein und lösch das Feuer in ihrem Hof.
Unser Rammbock rollt!|Geh neben ihm zu ihrem Tor und beschütze ihn.
Lösch das große Feuer in ihrer Burg. Löschen sie deins, hast du verloren.
Wir sind dran: Geh hinunter und zieh mit deinen Männern zu ihrem Tor. Unseres öffnet sich, wenn du davorstehst.
Wenn wir dran sind: reparieren, Männer, Fässer, Ritter, Rammbock
Du verdienst 25% mehr Gold
Unser Tor und unsere Mauern reparieren sich selbst
Einmal pro Schlacht stehst du sofort auf, statt zu fallen
Noch einmal
Gewinne {n} Schlachten
Wir sind dran!
Stürmt ihr Tor
Hinein und lösch ihr Feuer
Sie kommen!
Halte unsere Burg
Nimm ihre Burg ein
Tor und Mauern reparieren`,
fr:`Dépense ton or puis sonne du cor : la bataille commence.
Le roi dragon arrive avec une des dernières vagues et brûle ceux qui sont sur tes murs.
Un géant arrive avec une des dernières vagues et fracasse tes murs.
Utile dans cette bataille
Dans cette bataille
{n} or pour chaque vague brisée.
Leur prochaine attaque : {n}
Ils attaquent
À nous
Le roi dragon !|Vise sa tête avec la grande arbalète, elle compte double.
Notre porte est brisée !|Retiens-les dans le passage. Elle sera réparée à notre tour.
Notre mur est brisé !|Ils entrent par la brèche. Il sera réparé à notre tour.
Leur seigneur !|Il garde leur feu. Abats-le.
Leur porte est brisée !|Entre et éteins le feu de leur cour.
Notre bélier avance !|Marche à côté jusqu'à leur porte et protège-le.
Éteins le grand feu de leur château. S'ils éteignent le tien, tu perds.
À nous : descends et marche avec tes hommes jusqu'à leur porte. La nôtre s'ouvre quand tu approches.
À notre tour : réparer, hommes, barils, chevaliers, bélier
Tu gagnes 25% d'or en plus
Notre porte et nos murs se réparent seuls
Une fois par bataille, tu te relèves aussitôt au lieu de tomber
Réessayer
Gagne {n} batailles
À nous !
À l'assaut de leur porte
Entre et éteins leur feu
Ils arrivent !
Tiens notre château
Prends leur château
Réparer la porte et les murs`,
it:`Spendi il tuo oro, poi suona il corno: così inizia la battaglia.
Il re drago arriva con una delle ultime ondate e brucia chi sta sulle tue mura.
Un gigante arriva con una delle ultime ondate e distrugge le tue mura.
Aiuta in questa battaglia
In questa battaglia
{n} oro per ogni ondata che spezzi.
Il loro prossimo attacco: {n}
Attaccano loro
Tocca a noi
Il re drago!|Mira alla testa con la grande balestra, lì vale doppio.
Il nostro portone è rotto!|Fermali nel passaggio. Quando tocca a noi viene riparato.
Il nostro muro è rotto!|Entrano dal buco. Quando tocca a noi viene riparato.
Il loro signore!|Protegge il loro fuoco. Abbattilo.
Il loro portone è rotto!|Entra e spegni il fuoco nel loro cortile.
Il nostro ariete è partito!|Cammina al suo fianco fino al loro portone e proteggilo.
Spegni il grande fuoco nel loro castello. Se spengono il tuo, perdi.
Tocca a noi: scendi e marcia con i tuoi uomini fino al loro portone. Il nostro si apre quando ti avvicini.
Quando tocca a noi: riparare, uomini, barili, cavalieri, ariete
Guadagni il 25% di oro in più
Il nostro portone e le mura si riparano da soli
Una volta per battaglia ti rialzi subito invece di cadere
Riprova
Vinci {n} battaglie
Tocca a noi!
Assalta il loro portone
Entra e spegni il loro fuoco
Arrivano!
Difendi il nostro castello
Prendi il loro castello
Ripara portone e mura`};
export const NOW={};for(const l in S){const L=S[l].split('\n');if(L.length!==KEYS.length)console.error('now',l,L.length,KEYS.length);NOW[l]=Object.fromEntries(KEYS.map((k,i)=>[k,L[i]]));NOW[l].g_goal=NOW[l].goal}
