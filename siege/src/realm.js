// The war: twelve castles to take, one after the other. Each has a name, a colour, a habit of its own in battle and something that is yours once it has fallen.
// tr: '' none, bows, horde, rams, drakes, brutes, towers, bombs, stone, king
export const REALM=[
 {n:'Redmoor',c:'#c4231c',w:0,tr:'',rw:['w','falchion']},
 {n:'Ravenholt',c:'#33262c',w:1,tr:'bows',rw:['e',2]},
 {n:'Grimwall',c:'#d0660f',w:2,tr:'rams',rw:['p','storm']},
 {n:'Wyrmrock',c:'#a3195f',w:0,tr:'drakes',rw:['w','axe']},
 {n:'Hordefell',c:'#d9a514',w:1,tr:'horde',rw:['c',3]},
 {n:'Ironcrag',c:'#cfc6b4',w:2,tr:'stone',rw:['p','legion']},
 {n:'Brutegard',c:'#d0660f',w:0,tr:'brutes',rw:['w','great']},
 {n:'Powderhill',c:'#a3195f',w:1,tr:'bombs',rw:['e',6]},
 {n:'Towerwatch',c:'#d9a514',w:2,tr:'towers',rw:['w','hammer']},
 {n:'Blackbow',c:'#33262c',w:0,tr:'bows',rw:['c',5]},
 {n:'Giantsdoor',c:'#c4231c',w:1,tr:'brutes',rw:['w','axe2']},
 {n:'Dragonspire',c:'#2a2030',w:2,tr:'king',rw:['w','dawn']}];
const RN=['','','II','III','IV','V','VI','VII','VIII','IX','X'];
// battle n: after the twelfth the war begins anew, harder
export const castle=n=>{const i=(n-1)%REALM.length,r=(n-1)/REALM.length|0,q=REALM[i];return{...q,i,r,name:q.n+(r?' '+(RN[r+1]||r+1):'')}};
export const TRI={'':'flag',bows:'bow',horde:'sword',rams:'ram',drakes:'dragon',brutes:'hammer2',towers:'stower',bombs:'fire',stone:'wall',king:'dragon'};
// what the player can be asked to do in a battle: how often, what it pays
export const TASKS={bolt:[6,30],kill:[12,40],bow:[6,40],head:[2,45],parry:[2,40],streak:[6,40],vol:[1,25],leap:[1,25],gate2:[10,45],fire2:[8,45],ladder:[2,45],gear:[1,50],dragon:[1,60],ult:[1,35],champ:[1,70]};
const KEYS='tr_ tr_bows tr_horde tr_rams tr_drakes tr_brutes tr_towers tr_bombs tr_stone tr_king m_bolt m_kill m_bow m_head m_parry m_streak m_vol m_leap m_gate2 m_fire2 m_ladder m_gear m_dragon m_ult u_leap taken nextc first2 morrow bonus hit2 hit2s o_squad o_ram s_champ m_champ'.split(' ');
const S={
en:`An easy castle to begin with
Archers crowd its walls: keep your shield up
Far more men, but each one is weaker
Two rams roll at your gate with every wave
Dragons come with almost every wave
Strong hammer men march in front
Siege towers bring men over your walls
Men with powder kegs run at your walls
A gate twice as thick, but every kill pays more gold
The dragon king comes twice
Hit {n} foes with the great crossbow
Fell {n} foes
Fell {n} foes with the bow
Hit {n} heads with the bow
Block {n} blows at the last moment
Fell {n} foes in one streak
Let all archers shoot together: {V}
Leap into the battle
Strike their gate {n} times
Strike their fire {n} times
Kick down {n} ladders: {F}
Destroy a war machine
Bring down the dragon
Use your power: {Q}
{SP} leaps into the battle
is yours!
Next
First win today: double crowns
Daily chest +{a}, tomorrow {b}
Your power is full!
Half of their gate is gone!
Keep striking
Knights charge
New ram
Their champion!|He hits hard and holds out long. Bringing him down fills half your power.
Bring down their champion`,
tr:`Başlangıç için kolay bir kale
Surları okçu dolu, kalkanını kaldır
Çok daha kalabalıklar ama her biri daha zayıf
Her dalgada kapına iki koçbaşı gelir
Neredeyse her dalgada ejderha gelir
Önden güçlü çekiçliler yürür
Kuşatma kuleleri surlarına asker taşır
Barut fıçılı askerler surlarına koşar
Kapısı iki kat kalın ama her düşman daha çok altın verir
Ejderha kral iki kez gelir
Dev yayla {n} düşman vur
{n} düşman devir
Yayla {n} düşman devir
Yayla {n} kafa vuruşu yap
{n} vuruşu son anda savuştur
Tek seride {n} düşman devir
Bütün okçular birden atsın: {V}
Savaşın içine atla
Kapılarına {n} kez vur
Ateşlerine {n} kez vur
{n} merdiveni tekmele: {F}
Bir savaş makinesini parçala
Ejderhayı düşür
Gücünü kullan: {Q}
{SP} ile savaşın içine atla
senin!
Sıradaki
Günün ilk zaferi: iki kat taç
Günlük sandık +{a}, yarın {b}
Gücün doldu!
Kapılarının yarısı gitti!
Vurmaya devam
Şövalye hücumu
Yeni koçbaşı
Şampiyonları geliyor!|Sert vurur, zor düşer. Onu devirmek gücünün yarısını doldurur.
Şampiyonlarını devir`,
es:`Un castillo fácil para empezar
Sus murallas están llenas de arqueros: levanta el escudo
Son muchos más, pero cada uno es más débil
Dos arietes van a tu puerta en cada oleada
Llegan dragones en casi todas las oleadas
Delante marchan hombres fuertes con martillos
Torres de asedio llevan hombres a tus murallas
Hombres con pólvora corren hacia tus murallas
Una puerta el doble de gruesa, pero cada enemigo da más oro
El rey dragón viene dos veces
Acierta a {n} enemigos con la gran ballesta
Derriba a {n} enemigos
Derriba a {n} enemigos con el arco
Acierta {n} cabezas con el arco
Para {n} golpes en el último momento
Derriba a {n} enemigos en una racha
Que tiren todos los arqueros: {V}
Salta a la batalla
Golpea su puerta {n} veces
Golpea su fuego {n} veces
Tira {n} escaleras de una patada: {F}
Destruye una máquina de guerra
Derriba al dragón
Usa tu poder: {Q}
{SP} para saltar a la batalla
es tuyo!
Siguiente
Primera victoria de hoy: doble de coronas
Cofre diario +{a}, mañana {b}
¡Tu poder está lleno!
¡Media puerta ha caído!
Sigue golpeando
Carga de caballeros
Nuevo ariete
¡Su campeón!|Pega fuerte y aguanta mucho. Derribarlo llena la mitad de tu poder.
Derriba a su campeón`,
pt:`Um castelo fácil para começar
Muralhas cheias de arqueiros: levante o escudo
São muito mais, mas cada um é mais fraco
Dois aríetes vão ao seu portão em cada onda
Dragões vêm em quase todas as ondas
Homens fortes com martelos vêm na frente
Torres de cerco levam homens às suas muralhas
Homens com pólvora correm para suas muralhas
Um portão duas vezes mais grosso, mas cada inimigo dá mais ouro
O rei dragão vem duas vezes
Acerte {n} inimigos com a grande besta
Derrube {n} inimigos
Derrube {n} inimigos com o arco
Acerte {n} cabeças com o arco
Apare {n} golpes no último instante
Derrube {n} inimigos em uma sequência
Todos os arqueiros juntos: {V}
Salte para a batalha
Bata no portão deles {n} vezes
Bata no fogo deles {n} vezes
Chute {n} escadas: {F}
Destrua uma máquina de guerra
Derrube o dragão
Use seu poder: {Q}
{SP} para saltar na batalha
é seu!
Próximo
Primeira vitória de hoje: coroas em dobro
Baú diário +{a}, amanhã {b}
Seu poder está cheio!
Metade do portão deles já foi!
Continue batendo
Carga de cavaleiros
Novo aríete
O campeão deles!|Bate forte e aguenta muito. Derrubá-lo enche metade do seu poder.
Derrube o campeão deles`,
de:`Eine leichte Burg zum Anfang
Ihre Mauern sind voller Schützen: Schild hoch
Viel mehr Männer, aber jeder ist schwächer
Mit jeder Welle rollen zwei Rammböcke an dein Tor
Fast jede Welle bringt Drachen
Vorn marschieren starke Hammermänner
Belagerungstürme bringen Männer auf deine Mauern
Männer mit Pulver rennen auf deine Mauern zu
Das Tor ist doppelt so dick, aber jeder Feind bringt mehr Gold
Der Drachenkönig kommt zweimal
Triff {n} Feinde mit der Riesenarmbrust
Besiege {n} Feinde
Besiege {n} Feinde mit dem Bogen
Triff {n} Köpfe mit dem Bogen
Wehre {n} Hiebe im letzten Moment ab
Besiege {n} Feinde in einer Serie
Alle Schützen zugleich: {V}
Spring in die Schlacht
Schlag {n} Mal auf ihr Tor
Schlag {n} Mal auf ihr Feuer
Tritt {n} Leitern um: {F}
Zerstöre eine Kriegsmaschine
Hol den Drachen herunter
Nutze deine Macht: {Q}
{SP}: in die Schlacht springen
gehört dir!
Als Nächstes
Erster Sieg heute: doppelte Kronen
Tägliche Truhe +{a}, morgen {b}
Deine Macht ist voll!
Ihr Tor ist halb zerstört!
Weiter zuschlagen
Ritterangriff
Neuer Rammbock
Ihr Champion!|Er schlägt hart und hält viel aus. Sein Fall füllt deine halbe Macht.
Besiege ihren Champion`,
fr:`Un château facile pour commencer
Ses murs sont pleins d'archers : lève ton bouclier
Ils sont bien plus nombreux, mais plus faibles
Deux béliers foncent sur ta porte à chaque vague
Des dragons arrivent à presque chaque vague
De solides hommes au marteau marchent devant
Des tours de siège amènent des hommes sur tes murs
Des hommes avec de la poudre courent vers tes murs
Une porte deux fois plus épaisse, mais chaque ennemi rapporte plus d'or
Le roi dragon vient deux fois
Touche {n} ennemis avec la grande arbalète
Abats {n} ennemis
Abats {n} ennemis à l'arc
Touche {n} têtes à l'arc
Pare {n} coups au dernier moment
Abats {n} ennemis en une série
Tous les archers ensemble : {V}
Saute dans la bataille
Frappe leur porte {n} fois
Frappe leur feu {n} fois
Renverse {n} échelles : {F}
Détruis une machine de guerre
Abats le dragon
Utilise ton pouvoir : {Q}
{SP} pour sauter dans la bataille
est à toi !
Ensuite
Première victoire du jour : couronnes doublées
Coffre du jour +{a}, demain {b}
Ton pouvoir est plein !
La moitié de leur porte est tombée !
Continue de frapper
Charge de chevaliers
Nouveau bélier
Leur champion !|Il frappe fort et tient longtemps. L'abattre remplit la moitié de ton pouvoir.
Abats leur champion`,
it:`Un castello facile per cominciare
Mura piene di arcieri: alza lo scudo
Sono molti di più, ma ognuno è più debole
A ogni ondata due arieti vanno al tuo portone
I draghi arrivano quasi a ogni ondata
Davanti marciano uomini forti con il martello
Torri d'assedio portano uomini sulle tue mura
Uomini con la polvere corrono verso le tue mura
Un portone spesso il doppio, ma ogni nemico dà più oro
Il re drago viene due volte
Colpisci {n} nemici con la grande balestra
Abbatti {n} nemici
Abbatti {n} nemici con l'arco
Colpisci {n} teste con l'arco
Para {n} colpi all'ultimo momento
Abbatti {n} nemici in una serie
Tutti gli arcieri insieme: {V}
Salta nella battaglia
Colpisci il loro portone {n} volte
Colpisci il loro fuoco {n} volte
Rovescia {n} scale: {F}
Distruggi una macchina da guerra
Abbatti il drago
Usa il tuo potere: {Q}
{SP} per saltare nella battaglia
è tuo!
Prossimo
Prima vittoria di oggi: corone doppie
Forziere del giorno +{a}, domani {b}
Il tuo potere è pieno!
Metà del loro portone è andata!
Continua a colpire
Carica dei cavalieri
Nuovo ariete
Il loro campione!|Colpisce forte e resiste a lungo. Abbatterlo riempie metà del tuo potere.
Abbatti il loro campione`};
export const RWORDS={};for(const l in S){const L=S[l].split('\n');if(L.length!==KEYS.length)console.error('realm',l,L.length,KEYS.length);RWORDS[l]=Object.fromEntries(KEYS.map((k,i)=>[k,L[i]]))}
