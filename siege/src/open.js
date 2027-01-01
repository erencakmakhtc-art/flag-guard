// The words of the open gates: nobody breaks a gate any more, what counts is to get in. They replace the older lines of the same name.
const KEYS='d_g1 d_g2 o_gate s_ram s_brute s_gate s_gate2 s_wall l_gate l_ram g_calm k_ord b_masond t_push1 tr_rams tr_stone m_gate2 hit2 goal tx_ram th_ram'.split(' ');
const S={
en:`Boiling oil pours on the crowd in the gateway every 13 seconds.
A second great crossbow shoots siege towers, catapults and dragons on its own.
Two gate guards
A strike party!|They run straight for our fire. Stop them in the gateway.
Brutes with clubs!|They take many hits. Aim for the head.
They are inside our castle!|Go down and drive them away from the fire.
We are inside!|Fight your way to the fire and put it out.
Our wall is broken!|They come in through the hole. When it is our turn it gets repaired.
They came in through the gate and put out the great fire.|Go down to the yard as soon as they get in.
Their strike party put out the great fire.|Meet them in the gateway, and hire gate guards on our turn.
It is our turn: leap down, go in through their open gate and put out their fire.
On our turn: gate guards, men back, powder kegs, knights
Our great fire and our walls heal by themselves
In through their open gate
A strike party runs for your fire with every wave
Its fire burns much longer, but every kill pays more gold
Get into the enemy castle
Half of their fire is gone!
Both gates stand open. Get into their castle and put out the great fire. If they put out yours, you lose.
Hard, fast men run through the gate straight for your fire. Hold them in the gateway.
A strike party`,
tr:`Kapı ağzında toplananların üstüne 13 saniyede bir kızgın yağ dökülür.
İkinci bir dev yay kuleleri, mancınıkları ve ejderhaları kendiliğinden vurur.
İki kapı muhafızı
Hücum birliği!|Dosdoğru ateşimize koşuyorlar. Kapı ağzında durdur.
Sopalı iri askerler!|Çok vuruşa dayanırlar. Kafalarına nişan al.
Kalemize girdiler!|Aşağı in, onları ateşten uzaklaştır.
İçerideyiz!|Dövüşerek ateşe ulaş ve söndür.
Surumuz yıkıldı!|Delikten giriyorlar. Sıra bize geçince onarılır.
Kapıdan girip büyük ateşi söndürdüler.|İçeri girdiklerinde hemen avluya in.
Hücum birliği büyük ateşi söndürdü.|Onları kapı ağzında karşıla, sıra bizdeyken kapı muhafızı al.
Sıra bizde: aşağı atla, açık kapılarından içeri gir ve ateşlerini söndür.
Sıra bizdeyken: kapı muhafızı, askerler, fıçılar, şövalyeler
Büyük ateşimiz ve surlarımız kendini onarır
Açık kapılarından içeri
Her dalgada bir hücum birliği ateşine koşar
Ateşi çok daha uzun dayanır ama her düşman daha çok altın verir
Düşman kalesinin içine gir
Ateşlerinin yarısı gitti!
İki kapı da açık. Onların kalesine gir ve büyük ateşi söndür. Onlar seninkini söndürürse kaybedersin.
Sert ve hızlı askerler kapıdan girip dosdoğru ateşine koşar. Kapı ağzında durdur.
Hücum birliği`,
es:`Aceite hirviendo cae sobre los que llenan la entrada cada 13 segundos.
Una segunda gran ballesta dispara sola a torres, catapultas y dragones.
Dos guardias en la puerta
¡Un grupo de asalto!|Corren directos a nuestro fuego. Frénalos en la entrada.
¡Brutos con mazas!|Aguantan muchos golpes. Apunta a la cabeza.
¡Están dentro de nuestro castillo!|Baja y aléjalos del fuego.
¡Estamos dentro!|Ábrete paso hasta el fuego y apágalo.
¡Nuestra muralla está rota!|Entran por el hueco. Cuando nos toque, se repara.
Entraron por la puerta y apagaron el gran fuego.|Baja al patio en cuanto entren.
Su grupo de asalto apagó el gran fuego.|Recíbelos en la entrada y contrata guardias cuando nos toque.
Nos toca: salta abajo, entra por su puerta abierta y apaga su fuego.
Cuando nos toca: guardias, hombres, barriles, caballeros
Nuestro gran fuego y las murallas se recuperan solos
Entra por su puerta abierta
Con cada oleada un grupo de asalto corre a tu fuego
Su fuego dura mucho más, pero cada enemigo da más oro
Entra en el castillo enemigo
¡Su fuego va por la mitad!
Las dos puertas están abiertas. Entra en su castillo y apaga el gran fuego. Si apagan el tuyo, pierdes.
Hombres duros y rápidos cruzan la puerta y corren a tu fuego. Frénalos en la entrada.
Grupo de asalto`,
pt:`Óleo fervente cai sobre quem enche a entrada a cada 13 segundos.
Uma segunda grande besta atira sozinha em torres, catapultas e dragões.
Dois guardas no portão
Um grupo de assalto!|Eles correm direto para o nosso fogo. Pare-os na entrada.
Brutamontes com clavas!|Aguentam muitos golpes. Mire na cabeça.
Eles estão dentro do nosso castelo!|Desça e afaste-os do fogo.
Estamos dentro!|Abra caminho até o fogo e apague-o.
Nossa muralha caiu!|Eles entram pelo buraco. Na nossa vez ela é consertada.
Entraram pelo portão e apagaram o grande fogo.|Desça ao pátio assim que eles entrarem.
O grupo de assalto deles apagou o grande fogo.|Enfrente-os na entrada e contrate guardas na nossa vez.
É a nossa vez: salte, entre pelo portão aberto deles e apague o fogo.
Na nossa vez: guardas, homens, barris, cavaleiros
Nosso grande fogo e as muralhas se recuperam sozinhos
Entre pelo portão aberto deles
A cada onda um grupo de assalto corre para o seu fogo
O fogo dele dura muito mais, mas cada inimigo dá mais ouro
Entre no castelo inimigo
Metade do fogo deles se foi!
Os dois portões estão abertos. Entre no castelo deles e apague o grande fogo. Se apagarem o seu, você perde.
Homens duros e rápidos passam pelo portão e correm para o seu fogo. Pare-os na entrada.
Grupo de assalto`,
de:`Alle 13 Sekunden fließt siedendes Öl auf die Menge im Torbogen.
Eine zweite Riesenarmbrust schießt von selbst auf Türme, Katapulte und Drachen.
Zwei Torwachen
Ein Stoßtrupp!|Sie rennen direkt zu unserem Feuer. Halt sie im Torbogen auf.
Schläger mit Keulen!|Sie halten viel aus. Ziel auf den Kopf.
Sie sind in unserer Burg!|Geh hinunter und treib sie vom Feuer weg.
Wir sind drin!|Kämpf dich zum Feuer durch und lösch es.
Unsere Mauer ist zerstört!|Sie kommen durch das Loch. Wenn wir dran sind, wird sie repariert.
Sie kamen durch das Tor und löschten das große Feuer.|Geh in den Hof, sobald sie drin sind.
Ihr Stoßtrupp löschte das große Feuer.|Empfang sie im Torbogen und hol Torwachen, wenn wir dran sind.
Wir sind dran: Spring hinunter, geh durch ihr offenes Tor und lösch ihr Feuer.
Wenn wir dran sind: Torwachen, Männer, Fässer, Ritter
Unser großes Feuer und die Mauern erholen sich von selbst
Hinein durch ihr offenes Tor
Mit jeder Welle rennt ein Stoßtrupp zu deinem Feuer
Ihr Feuer hält viel länger, aber jeder Gegner bringt mehr Gold
Dring in die feindliche Burg ein
Ihr Feuer ist halb gelöscht!
Beide Tore stehen offen. Dring in ihre Burg ein und lösch das große Feuer. Löschen sie deins, hast du verloren.
Harte, schnelle Männer rennen durch das Tor direkt zu deinem Feuer. Halt sie im Torbogen auf.
Ein Stoßtrupp`,
fr:`De l'huile bouillante tombe sur la foule dans le passage toutes les 13 secondes.
Une deuxième grande arbalète tire seule sur les tours, catapultes et dragons.
Deux gardes à la porte
Une troupe d'assaut !|Ils courent droit vers notre feu. Arrête-les dans le passage.
Des brutes à massue !|Ils encaissent beaucoup. Vise la tête.
Ils sont dans notre château !|Descends et chasse-les loin du feu.
On est dedans !|Fraie-toi un chemin jusqu'au feu et éteins-le.
Notre mur est brisé !|Ils entrent par la brèche. Il sera réparé à notre tour.
Ils sont entrés par la porte et ont éteint le grand feu.|Descends dans la cour dès qu'ils entrent.
Leur troupe d'assaut a éteint le grand feu.|Attends-les dans le passage et prends des gardes à notre tour.
À nous : saute, entre par leur porte ouverte et éteins leur feu.
À notre tour : gardes, hommes, barils, chevaliers
Notre grand feu et nos murs se réparent seuls
Entre par leur porte ouverte
À chaque vague, une troupe d'assaut court vers ton feu
Son feu tient bien plus longtemps, mais chaque ennemi rapporte plus d'or
Entre dans le château ennemi
Leur feu est à moitié éteint !
Les deux portes sont ouvertes. Entre dans leur château et éteins le grand feu. S'ils éteignent le tien, tu perds.
Des hommes durs et rapides passent la porte et courent vers ton feu. Arrête-les dans le passage.
Une troupe d'assaut`,
it:`Olio bollente cade sulla folla nel passaggio ogni 13 secondi.
Una seconda grande balestra tira da sola a torri, catapulte e draghi.
Due guardie al portone
Una squadra d'assalto!|Corrono dritti al nostro fuoco. Fermali nel passaggio.
Bruti con la mazza!|Reggono molti colpi. Mira alla testa.
Sono dentro il nostro castello!|Scendi e allontanali dal fuoco.
Siamo dentro!|Fatti strada fino al fuoco e spegnilo.
Il nostro muro è rotto!|Entrano dal buco. Quando tocca a noi viene riparato.
Sono entrati dal portone e hanno spento il grande fuoco.|Scendi nel cortile appena entrano.
La loro squadra d'assalto ha spento il grande fuoco.|Affrontali nel passaggio e prendi le guardie quando tocca a noi.
Tocca a noi: salta giù, entra dal loro portone aperto e spegni il loro fuoco.
Quando tocca a noi: guardie, uomini, barili, cavalieri
Il nostro grande fuoco e le mura si riparano da soli
Entra dal loro portone aperto
A ogni ondata una squadra d'assalto corre al tuo fuoco
Il suo fuoco dura molto di più, ma ogni nemico dà più oro
Entra nel castello nemico
Il loro fuoco è a metà!
I due portoni sono aperti. Entra nel loro castello e spegni il grande fuoco. Se spengono il tuo, perdi.
Uomini duri e veloci passano il portone e corrono al tuo fuoco. Fermali nel passaggio.
Una squadra d'assalto`};
export const OPEN={};for(const l in S){const L=S[l].split('\n');if(L.length!==KEYS.length)console.error('open',l,L.length,KEYS.length);OPEN[l]=Object.fromEntries(KEYS.map((k,i)=>[k,L[i]]));OPEN[l].g_goal=OPEN[l].goal}
