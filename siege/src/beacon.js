// The words of the fire tower: each castle's fire burns on a stone tower with health of its own. Whoever brings the other's down has won.
// They replace every older line that spoke of a fire going out.
const KEYS='tx_ram d_f s_ram s_gate s_fire l_gate l_wall l_ladder l_ram l_dragon l_cata l_giant goal g_calm b_masond lose n_fire n_fire2 st3 s_lord s_gate2 t_push2 tr_rams tr_stone m_fire2 hit2'.split(' ');
const S={
en:`Hard, fast men run through the gate straight for your beacon. Hold them in the gateway.
If this beacon falls, you lose. It is {n}% stronger, and standing next to it heals you.
A strike party!|They run straight for our beacon. Stop them in the gateway.
They are inside our castle!|Go down and drive them away from the beacon.
They are striking our beacon!|Go down to the yard and drive them off. If it falls, you lose.
They came in through the gate and tore down our beacon.|Go down to the yard as soon as they get in.
They came through the broken wall and tore down our beacon.|Shoot catapults and powder runners first, and improve the Walls.
They climbed over the wall and tore down our beacon.|Kick ladders down with {F} and improve the Garrison.
Their strike party tore down our beacon.|Meet them in the gateway, and hire gate guards on our turn.
A dragon brought down our beacon.|Improve a tower: its archers shoot dragons. The head counts double.
Catapult stones brought down our beacon.|Shoot the catapults with the great crossbow before anything else.
The giant smashed our beacon.|Shoot him from the wall while he is still far away.
Go into their castle with your soldiers and break down their beacon, the tower with the fire. If ours falls, you lose.
It is our turn: leap down, go in together with your soldiers and break down their beacon.
Our beacon and our walls mend by themselves
Our beacon has fallen
Our beacon
Enemy beacon
Keep our beacon above half
Their lord!|While he stands, the beacon breaks slowly. Strike him hard.
We are inside!|Strike the beacon and stay near your soldiers.
Into their yard, break down the beacon
A strike party runs for your beacon with every wave
Its beacon is much stronger, but every kill pays more gold
Strike their beacon {n} times
Beacon half broken!`,
tr:`Sert ve hızlı askerler kapıdan girip dosdoğru ateş kulene koşar. Kapı ağzında durdur.
Bu ateş kulesi yıkılırsa kaybedersin. %{n} daha sağlam, yanında durunca da canın dolar.
Hücum birliği!|Dosdoğru ateş kulemize koşuyorlar. Kapı ağzında durdur.
Kalemize girdiler!|Aşağı in, onları ateş kulesinden uzaklaştır.
Ateş kulemize vuruyorlar!|Avluya in, onları kov. Kule yıkılırsa kaybedersin.
Kapıdan girip ateş kulemizi yıktılar.|İçeri girdiklerinde hemen avluya in.
Yıkılan surdan girip ateş kulemizi yıktılar.|Önce mancınıkları ve barutçuları vur, Surlar'ı geliştir.
Suru aşıp ateş kulemizi yıktılar.|Merdivenleri {F} ile devir, Garnizon'u geliştir.
Hücum birliği ateş kulemizi yıktı.|Onları kapı ağzında karşıla, sıra bizdeyken kapı muhafızı al.
Ateş kulemizi bir ejderha yıktı.|Bir kuleyi geliştir, okçuları ejderhaları vurur. Kafaya gelen ok iki kat sayılır.
Ateş kulemizi mancınık taşları yıktı.|Her şeyden önce mancınıkları dev yayla vur.
Dev, ateş kulemizi parçaladı.|Daha uzaktayken surdan vurmaya başla.
Askerlerinle kalelerine gir, üstünde ateş yanan kuleyi yık. Bizimki yıkılırsa kaybedersin.
Sıra bizde: aşağı atla, askerlerinle birlikte içeri gir ve ateş kulelerini yık.
Ateş kulemiz ve surlarımız kendini onarır
Ateş kulemiz yıkıldı
Ateş kulemiz
Düşmanın ateş kulesi
Ateş kulemizi yarının üstünde tut
Kalenin beyi!|O ayaktayken ateş kulesi zor yıkılır. Güçlü vur.
İçerideyiz!|Ateş kulesine vur, askerlerinden ayrılma.
İçeri gir, ateş kulesini yık
Her dalgada bir hücum birliği ateş kulene koşar
Ateş kulesi çok daha sağlam ama her düşman daha çok altın verir
Ateş kulelerine {n} kez vur
Kulenin yarısı yıkıldı!`,
es:`Hombres duros y rápidos cruzan la puerta y corren a tu torre de fuego. Frénalos en la entrada.
Si esta torre de fuego cae, pierdes. Es un {n}% más fuerte, y a su lado te curas.
¡Un grupo de asalto!|Corren directos a nuestra torre de fuego. Frénalos en la entrada.
¡Están dentro de nuestro castillo!|Baja y aléjalos de la torre de fuego.
¡Golpean nuestra torre de fuego!|Baja al patio y échalos. Si cae, pierdes.
Entraron por la puerta y derribaron nuestra torre de fuego.|Baja al patio en cuanto entren.
Entraron por el muro roto y derribaron nuestra torre de fuego.|Dispara primero a catapultas y barriles, y mejora las Murallas.
Treparon la muralla y derribaron nuestra torre de fuego.|Tira las escaleras con {F} y mejora la Guarnición.
Su grupo de asalto derribó nuestra torre de fuego.|Recíbelos en la entrada y contrata guardias cuando nos toque.
Un dragón derribó nuestra torre de fuego.|Mejora una torre: sus arqueros disparan a dragones. En la cabeza cuenta doble.
Las rocas de las catapultas derribaron nuestra torre de fuego.|Dispara a las catapultas antes que a nada.
El gigante destrozó nuestra torre de fuego.|Dispárale desde la muralla cuando aún esté lejos.
Entra en su castillo con tus soldados y derriba la torre donde arde el fuego. Si cae la nuestra, pierdes.
Nos toca: salta abajo, entra junto a tus soldados y derriba su torre de fuego.
Nuestra torre de fuego y las murallas se reparan solas
Nuestra torre de fuego ha caído
Nuestra torre de fuego
Torre de fuego enemiga
Mantén la torre de fuego sobre la mitad
¡Su señor!|Mientras viva, la torre resiste más. Dale fuerte.
¡Estamos dentro!|Golpea la torre de fuego junto a tus soldados.
Entra y derriba la torre de fuego
Con cada oleada un grupo de asalto corre a tu torre de fuego
Su torre de fuego es mucho más fuerte, pero cada enemigo da más oro
Golpea su torre de fuego {n} veces
¡Torre medio rota!`,
pt:`Homens duros e rápidos passam pelo portão e correm para a sua torre de fogo. Pare-os na entrada.
Se esta torre de fogo cair, você perde. Ela é {n}% mais forte, e ficar ao lado dela cura você.
Um grupo de assalto!|Eles correm direto para a nossa torre de fogo. Pare-os na entrada.
Eles estão dentro do nosso castelo!|Desça e afaste-os da torre de fogo.
Eles atacam nossa torre de fogo!|Desça ao pátio e expulse-os. Se ela cair, você perde.
Entraram pelo portão e derrubaram nossa torre de fogo.|Desça ao pátio assim que eles entrarem.
Entraram pelo muro quebrado e derrubaram nossa torre de fogo.|Acerte primeiro catapultas e barris, e melhore as Muralhas.
Subiram a muralha e derrubaram nossa torre de fogo.|Chute as escadas com {F} e melhore a Guarnição.
O grupo de assalto deles derrubou nossa torre de fogo.|Enfrente-os na entrada e contrate guardas na nossa vez.
Um dragão derrubou nossa torre de fogo.|Melhore uma torre: seus arqueiros atiram em dragões. Na cabeça vale o dobro.
As pedras das catapultas derrubaram nossa torre de fogo.|Atire nas catapultas antes de tudo.
O gigante destruiu nossa torre de fogo.|Atire nele da muralha enquanto está longe.
Entre no castelo deles com seus soldados e derrube a torre onde arde o fogo. Se a nossa cair, você perde.
É a nossa vez: salte, entre junto com seus soldados e derrube a torre de fogo deles.
Nossa torre de fogo e as muralhas se consertam sozinhas
Nossa torre de fogo caiu
Nossa torre de fogo
Torre de fogo inimiga
Mantenha a torre de fogo acima da metade
O senhor deles!|Enquanto ele viver, a torre resiste mais. Bata forte.
Estamos dentro!|Bata na torre de fogo junto com seus soldados.
Entre e derrube a torre de fogo
A cada onda um grupo de assalto corre para a sua torre de fogo
A torre de fogo dele é muito mais forte, mas cada inimigo dá mais ouro
Bata na torre de fogo deles {n} vezes
Torre meio quebrada!`,
de:`Harte, schnelle Männer rennen durch das Tor direkt zu deinem Feuerturm. Halt sie im Torbogen auf.
Fällt dieser Feuerturm, hast du verloren. Er ist {n}% stärker, und neben ihm heilst du.
Ein Stoßtrupp!|Sie rennen direkt zu unserem Feuerturm. Halt sie im Torbogen auf.
Sie sind in unserer Burg!|Geh hinunter und treib sie vom Feuerturm weg.
Sie schlagen auf unseren Feuerturm ein!|Geh in den Hof und vertreib sie. Fällt er, hast du verloren.
Sie kamen durch das Tor und rissen unseren Feuerturm ein.|Geh in den Hof, sobald sie drin sind.
Sie kamen durch die Mauer und rissen unseren Feuerturm ein.|Triff zuerst Katapulte und Pulverträger und bau die Mauern aus.
Sie kletterten über die Mauer und rissen unseren Feuerturm ein.|Tritt Leitern mit {F} um und bau die Besatzung aus.
Ihr Stoßtrupp riss unseren Feuerturm ein.|Empfang sie im Torbogen und hol Torwachen, wenn wir dran sind.
Ein Drache hat unseren Feuerturm zerstört.|Bau einen Turm aus: Seine Schützen treffen Drachen. Der Kopf zählt doppelt.
Katapultsteine haben unseren Feuerturm zerstört.|Beschieß die Katapulte vor allem anderen.
Der Riese hat unseren Feuerturm zerschlagen.|Beschieß ihn von der Mauer, solange er weit weg ist.
Dring mit deinen Soldaten in ihre Burg ein und zerstör den Turm mit dem Feuer. Fällt unserer, verlierst du.
Wir sind dran: Spring hinunter, geh mit deinen Soldaten hinein und zerstör ihren Feuerturm.
Unser Feuerturm und die Mauern reparieren sich selbst
Unser Feuerturm ist gefallen
Unser Feuerturm
Feindlicher Feuerturm
Unseren Feuerturm über der Hälfte halten
Ihr Burgherr!|Solange er steht, hält der Turm mehr aus. Triff ihn hart.
Wir sind drin!|Schlag auf den Feuerturm und bleib bei deinen Männern.
Hinein und den Feuerturm zerstören
Mit jeder Welle rennt ein Stoßtrupp zu deinem Feuerturm
Ihr Feuerturm ist viel stärker, aber jeder Gegner bringt mehr Gold
Schlag {n} Mal auf ihren Feuerturm
Turm halb zerstört!`,
fr:`Des hommes durs et rapides passent la porte et courent vers ta tour de feu. Arrête-les dans le passage.
Si cette tour de feu tombe, tu perds. Elle est {n}% plus solide, et à côté d'elle tu guéris.
Une troupe d'assaut !|Ils courent droit vers notre tour de feu. Arrête-les dans le passage.
Ils sont dans notre château !|Descends et chasse-les loin de la tour de feu.
Ils frappent notre tour de feu !|Descends dans la cour et chasse-les. Si elle tombe, tu perds.
Ils sont entrés par la porte et ont abattu notre tour de feu.|Descends dans la cour dès qu'ils entrent.
Ils sont passés par le mur brisé et ont abattu notre tour de feu.|Vise d'abord catapultes et barils, et améliore les Remparts.
Ils ont franchi le mur et abattu notre tour de feu.|Renverse les échelles avec {F} et améliore la Garnison.
Leur troupe d'assaut a abattu notre tour de feu.|Attends-les dans le passage et prends des gardes à notre tour.
Un dragon a abattu notre tour de feu.|Améliore une tour : ses archers visent les dragons. La tête compte double.
Les pierres des catapultes ont abattu notre tour de feu.|Vise les catapultes avant tout le reste.
Le géant a brisé notre tour de feu.|Tire-lui dessus depuis le mur tant qu'il est loin.
Entre dans leur château avec tes soldats et abats la tour où brûle le feu. Si la nôtre tombe, tu perds.
À nous : saute, entre avec tes soldats et abats leur tour de feu.
Notre tour de feu et nos murs se réparent seuls
Notre tour de feu est tombée
Notre tour de feu
Tour de feu ennemie
Garde la tour de feu au-dessus de la moitié
Leur seigneur !|Tant qu'il tient, la tour résiste mieux. Frappe fort.
On est dedans !|Frappe la tour de feu et reste près de tes soldats.
Entre et abats la tour de feu
À chaque vague, une troupe d'assaut court vers ta tour de feu
Sa tour de feu est bien plus solide, mais chaque ennemi rapporte plus d'or
Frappe leur tour de feu {n} fois
Tour à moitié détruite !`,
it:`Uomini duri e veloci passano il portone e corrono alla tua torre del fuoco. Fermali nel passaggio.
Se questa torre del fuoco cade, perdi. È più forte del {n}%, e starle accanto ti cura.
Una squadra d'assalto!|Corrono dritti alla nostra torre del fuoco. Fermali nel passaggio.
Sono dentro il nostro castello!|Scendi e allontanali dalla torre del fuoco.
Colpiscono la nostra torre del fuoco!|Scendi nel cortile e scacciali. Se cade, perdi.
Sono entrati dal portone e hanno abbattuto la nostra torre del fuoco.|Scendi nel cortile appena entrano.
Sono entrati dal muro rotto e hanno abbattuto la nostra torre del fuoco.|Colpisci prima catapulte e barili, e migliora le Mura.
Hanno scavalcato le mura e abbattuto la nostra torre del fuoco.|Rovescia le scale con {F} e migliora la Guarnigione.
La loro squadra d'assalto ha abbattuto la nostra torre del fuoco.|Affrontali nel passaggio e prendi le guardie quando tocca a noi.
Un drago ha abbattuto la nostra torre del fuoco.|Migliora una torre: i suoi arcieri tirano ai draghi. La testa vale doppio.
I massi delle catapulte hanno abbattuto la nostra torre del fuoco.|Colpisci le catapulte prima di tutto.
Il gigante ha distrutto la nostra torre del fuoco.|Colpiscilo dalle mura finché è lontano.
Entra nel loro castello con i tuoi soldati e abbatti la torre con il fuoco. Se cade la nostra, perdi.
Tocca a noi: salta giù, entra insieme ai tuoi soldati e abbatti la loro torre del fuoco.
La nostra torre del fuoco e le mura si riparano da sole
La nostra torre del fuoco è caduta
La nostra torre del fuoco
Torre del fuoco nemica
Tieni la torre del fuoco sopra la metà
Il loro signore!|Finché è vivo la torre resiste di più. Colpiscilo forte.
Siamo dentro!|Colpisci la torre del fuoco accanto ai tuoi soldati.
Entra e abbatti la torre del fuoco
A ogni ondata una squadra d'assalto corre alla tua torre del fuoco
La sua torre del fuoco è molto più forte, ma ogni nemico dà più oro
Colpisci la loro torre del fuoco {n} volte
Torre mezza distrutta!`};
export const BEACON={};for(const l in S){const L=S[l].split('\n');if(L.length!==KEYS.length)console.error('beacon',l,L.length,KEYS.length);BEACON[l]=Object.fromEntries(KEYS.map((k,i)=>[k,L[i]]));BEACON[l].g_goal=BEACON[l].goal}
