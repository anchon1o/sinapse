/* Datos de Sinapse: textos e niveis (cargado inline no index) */
const NTN={
gl:{sens:"Neurona sensitiva",inter:"Interneurona",motor:"Motoneurona",tronco:"Tronco do encéfalo",tal:"Tálamo",gang:"Retina",cv:"Corteza visual",ca:"Corteza auditiva",cs:"Corteza do tacto",cm:"Corteza motora",pref:"Prefrontal",par:"Corteza parietal",amig:"Amígdala",hipo:"Hipocampo",hipot:"Hipotálamo",cereb:"Cerebelo",olf:"Bulbo olfactorio",ins:"Ínsula",bg:"Ganglios basais",facial:"Nervio facial",vago:"Nervio vago",simp:"Simpático",para:"Parasimpático",coc:"Cóclea",dopa:"Accumbens (dopamina)",lang:"Área da linguaxe",fus:"Área das caras"},
es:{sens:"Neurona sensitiva",inter:"Interneurona",motor:"Motoneurona",tronco:"Tronco del encéfalo",tal:"Tálamo",gang:"Retina",cv:"Corteza visual",ca:"Corteza auditiva",cs:"Corteza del tacto",cm:"Corteza motora",pref:"Prefrontal",par:"Corteza parietal",amig:"Amígdala",hipo:"Hipocampo",hipot:"Hipotálamo",cereb:"Cerebelo",olf:"Bulbo olfatorio",ins:"Ínsula",bg:"Ganglios basales",facial:"Nervio facial",vago:"Nervio vago",simp:"Simpático",para:"Parasimpático",coc:"Cóclea",dopa:"Accumbens (dopamina)",lang:"Área del lenguaje",fus:"Área de las caras"},
ca:{sens:"Neurona sensitiva",inter:"Interneurona",motor:"Motoneurona",tronco:"Tronc de l'encèfal",tal:"Tàlem",gang:"Retina",cv:"Escorça visual",ca:"Escorça auditiva",cs:"Escorça del tacte",cm:"Escorça motora",pref:"Prefrontal",par:"Escorça parietal",amig:"Amígdala",hipo:"Hipocamp",hipot:"Hipotàlem",cereb:"Cerebel",olf:"Bulb olfactori",ins:"Ínsula",bg:"Ganglis basals",facial:"Nervi facial",vago:"Nervi vague",simp:"Simpàtic",para:"Parasimpàtic",coc:"Còclea",dopa:"Accumbens (dopamina)",lang:"Àrea del llenguatge",fus:"Àrea de les cares"},
eu:{sens:"Neurona sentikorra",inter:"Interneurona",motor:"Motoneurona",tronco:"Garun-enborra",tal:"Talamoa",gang:"Erretina",cv:"Ikusmen-kortexa",ca:"Entzumen-kortexa",cs:"Ukimen-kortexa",cm:"Kortex motorra",pref:"Prefrontala",par:"Kortex parietala",amig:"Amigdala",hipo:"Hipokanpoa",hipot:"Hipotalamoa",cereb:"Zerebeloa",olf:"Usaimen-erraboila",ins:"Intsula",bg:"Gongoil basalak",facial:"Aurpegi-nerbioa",vago:"Nerbio bagoa",simp:"Sinpatikoa",para:"Parasinpatikoa",coc:"Koklea",dopa:"Accumbens (dopamina)",lang:"Hizkuntza-eremua",fus:"Aurpegien eremua"}};

const WORLDS={
gl:["Reflexos","Cara e emocións","Vista","Oído e música","Olfacto, gusto e tacto","Movemento","Corpo automático","Memoria","Sentimentos e decisións","Supercerebro"],
es:["Reflejos","Cara y emociones","Vista","Oído y música","Olfato, gusto y tacto","Movimiento","Cuerpo automático","Memoria","Sentimientos y decisiones","Supercerebro"],
ca:["Reflexos","Cara i emocions","Vista","Oïda i música","Olfacte, gust i tacte","Moviment","Cos automàtic","Memòria","Sentiments i decisions","Supercervell"],
eu:["Erreflexuak","Aurpegia eta emozioak","Ikusmena","Entzumena eta musika","Usaimena, dastamena eta ukimena","Mugimendua","Gorputz automatikoa","Memoria","Sentimenduak eta erabakiak","Supergaruna"]};

const CH=["sens,motor","sens,inter,motor","sens,inter,motor","sens,tronco,facial","sens,tronco,motor","vago,tronco,motor","gang,tronco,para","sens,hipot,motor","sens,tronco,cereb,motor","coc,tronco,motor",
"gang,tal,cv,dopa,cm,facial","sens,cereb,tal,cs,facial","amig,hipot,simp","amig,cm,facial","amig,hipot,para","amig,tronco,facial","pref,cm,tronco,motor","pref,cm,facial","olf,ins,facial","gang,cv,pref,tronco",
"gang,tal,cv","gang,cv,cereb,tronco,motor","gang,tal,cv,lang","gang,tal,cv,fus","gang,tal,cv","gang,tal,cv,cm,motor","gang,tronco,motor","gang,tal,cv,cv","gang,cv,tronco,para","gang,tal,cv,pref",
"coc,tronco,tal,ca,pref","coc,tronco,motor","coc,tal,ca,hipo","ca,cm,tronco,vago","coc,ca,bg,cm,motor","coc,ca,bg,cereb,cm,motor","gang,cv,cm,cereb,motor","pref,cm,facial","coc,tal,ca,amig","coc,tal,ca,pref",
"olf,amig,pref","sens,tronco,tal,ins","sens,tronco,tal,cs","sens,tronco,ins,facial","sens,tal,cs","sens,tronco,tal,cs","sens,inter,tal,cs","sens,cereb,cs","olf,amig,hipo","coc,ca,dopa,simp",
"cm,tronco,inter,motor","gang,cv,cm,cereb,motor","cm,bg,tronco,motor","pref,cm,cereb,motor","gang,cv,cm,motor","cereb,bg,cm,motor","gang,cv,par,cm,motor","sens,cereb,tronco,motor","cm,tronco,cereb,motor","pref,cm,motor",
"hipot,tronco,simp","sens,tronco,motor","tronco,motor","sens,tronco,motor","vago,hipot,pref","hipot,pref","sens,hipot,simp","gang,hipot,tronco","tronco,tal,pref","vago,para",
"pref,hipo","ca,lang,hipo","ca,pref","pref,hipo,bg","hipo,pref","ca,hipo,pref","gang,cv,hipo","pref,par","par,pref","hipo,amig,pref",
"gang,tal,amig,hipot,simp","gang,cv,dopa,pref","gang,cv,pref,dopa,cm","pref,bg","pref,amig,simp","pref,tronco,vago","sens,hipot,dopa","ca,lang,pref,dopa,facial","pref,amig,hipot,simp","gang,cv,ins,pref",
"gang,cv,par,cereb,motor","ca,cm,cereb,motor,vago","ca,lang,pref,cm","pref,lang,hipo,cm","gang,cv,par,pref","hipo,cv,par,cm,motor","gang,cv,par,pref,hipo","coc,ca,pref,cm,cereb,motor","pref,hipo,par","pref,par,pref"];

const LT={
gl:`Golpe no xeonllo|Reflexo monosináptico: só 2 neuronas e 1 sinapse na medula.
Pisar unha chincheta|Retiras o pé antes de sentir a dor: decide a medula.
Tixola quente|Os receptores TRPV1 avisan cando algo pasa dos 43 °C.
Algo toca o ollo|O nervio trixémino avisa e o facial pecha a pálpebra en milisegundos.
Esbirrar|O centro do esbirro está no tronco do encéfalo: é case imposible paralo.
Tusir|O nervio vago leva o aviso da gorxa ao tronco do encéfalo.
Pupila e luz|Coa luz forte, o parasimpático fai a pupila máis pequena.
Tremer de frío|O hipotálamo é o termostato: fai tremer os músculos para quentarte.
Tropezar sen caer|O oído interno detecta o desequilibrio e o cerebelo corrixe a postura.
Un ruído forte|O sobresalto empeza en menos de 0,1 segundos.
Sorrir a quen che gusta|Ver a quen che gusta activa o circuíto de recompensa (núcleo accumbens).
Cóxegas|Non te podes facer cóxegas: o cerebelo adiviña o teu propio movemento.
Poñerse vermello|Coa vergonza, o simpático abre os vasos sanguíneos da cara.
Fruncir o cello|O músculo corrugador xunta as cellas; móveo o nervio facial.
Chorar de emoción|O parasimpático activa as glándulas lagrimais.
Cara de sorpresa|O músculo frontal sobe as cellas cando algo te sorprende.
Sacar a lingua|A lingua móvea o nervio hipogloso, o par craneal número XII.
Chiscar un ollo|Chiscar un ollo é voluntario; pestanexar os dous adoita ser automático.
Cara de noxo|A ínsula procesa o noxo e fai que enrugues o nariz.
Bocexo contaxioso|Ver bocexar a alguén dá ganas de bocexar.
Ver o vermello|Os conos L captan sobre todo a luz de onda longa: o vermello.
Seguir a pelota|Os ollos seguen obxectos en movemento coa axuda do cerebelo.
Ler unha palabra|Unha zona do cerebro especialízase en recoñecer letras.
Recoñecer unha cara|A área fusiforme recoñece caras nunha fracción de segundo.
Ver no escuro|Os bastóns ven con moi pouca luz, pero non distinguen cores.
Atrapar unha pelota|Ver e reaccionar leva uns 0,2 segundos.
Esquivar algo|O colículo superior fai que te movas antes de saber que é.
Ver algo moi rápido|A área visual V5 está especializada no movemento.
Enfocar de preto|Para ver de preto, o cristalino ponse máis redondo.
Ilusión óptica|O cerebro adiviña o que ve; as ilusións enganan esas adiviñas.
Oír o teu nome|Oes o teu nome mesmo nunha festa ruidosa: efecto cóctel.
De onde vén o son?|Comparas o son nos dous oídos con diferenzas de microsegundos.
Recoñecer unha melodía|A corteza auditiva ordena os sons por altura, coma un teclado.
Cantar unha nota|As cordas vocais vibran centos de veces por segundo.
Palmas ao ritmo|Os ganglios basais axúdanche a levar o pulso.
Bailar|Bailar xunta oído, ritmo, equilibrio e movemento á vez.
Tocar o piano|Practicar fai medrar a zona do cerebro que move os dedos.
Asubiar|Para asubiar, o nervio facial move os músculos dos beizos.
Recoñecer unha voz|Hai zonas da corteza auditiva que responden sobre todo ás voces.
Algo desafina!|O oído nota diferenzas de afinación moi pequenas.
Cheiro a pan|O olfacto é o único sentido que non pasa primeiro polo tálamo.
Algo doce|A lingua detecta doce, salgado, azedo, amargo e umami.
Pica!|O picante activa os mesmos receptores ca a calor: TRPV1.
Moi azedo|O azedo detecta ácidos e a cara arrúgase sen querer.
Auga fría|Os receptores TRPM8 detectan o frío… e tamén o mentol!
Rugoso ou liso|As xemas dos dedos teñen miles de receptores do tacto.
Picadura de mosquito|O proído viaxa por fibras nerviosas distintas das da dor.
Onde está a túa man?|A propiocepción sabe onde está o teu corpo sen mirar.
Un cheiro, un recordo|O olfacto conecta coa amígdala e co hipocampo.
Arrepío musical|A música que emociona libera dopamina.
Dar un paso|A medula ten circuítos que marcan o ritmo de camiñar.
Chutar e gol!|O cerebelo axusta a forza e a dirección do chute.
Saltar|Para saltar, moitos músculos contraen á vez.
Escribir unha letra|Escribir coordina decenas de músculos da man e o brazo.
Coller un lapis|Temos conexións directas do cerebro ás neuronas dos dedos.
Andar en bici|O que aprende o cerebelo, como andar en bici, non se esquece.
Lanzar un avión de papel|O cerebelo aprende de cada lanzamento.
Nun só pé|O equilibrio mestura oído interno, ollos e músculos.
Nadar|Ao nadar coordinas respiración e movemento á vez.
Dicir adeus|A corteza motora ten un mapa do corpo: o homúnculo.
Corazón a tope|Ao correr, o simpático acelera o corazón.
Respirar durmindo|O tronco do encéfalo marca o ritmo da respiración.
Suspirar|Suspiramos unhas 12 veces por hora sen decatarnos.
Tragar|Tragar empeza voluntario e remata automático.
Ter fame|A grelina do estómago avisa ao hipotálamo.
Ter sede|O hipotálamo nota cando o sangue ten moito sal.
Suar|A suor arrefría ao evaporarse; ordénao o simpático.
Ter sono|A escuridade fai que produzas melatonina.
Espertar|O tronco do encéfalo acende o cerebro ao espertar.
Ruxe a barriga|O intestino ten centos de millóns de neuronas propias.
Onde están as chaves?|O hipocampo é o teu GPS: ten células de lugar.
Unha palabra nova|Ao aprender, as sinapses fanse máis fortes: plasticidade.
Un número de teléfono|A memoria de traballo garda só uns poucos elementos.
Aprender un xogo|Neuronas que disparan xuntas, conéctanse xuntas.
Lembrar un soño|Soñamos moito na fase REM e esquecemos case todo.
Lembrar unha canción|Melodía e letra gárdanse xuntas: a música axuda a memorizar.
O teu cuarto|As células de lugar acéndense en sitios concretos.
Contar ata 10|Hai neuronas que responden a cantidades concretas.
Facer unha suma|Calcular une a corteza parietal e a prefrontal.
Un aniversario|Os recordos con emoción gárdanse mellor.
Medo no escuro|A amígdala dá a alarma antes de que saibas que pasa.
Un agasallo!|Unha boa sorpresa libera dopamina.
Que larpeirada escoller?|A corteza prefrontal compara opcións e decide.
Agardar a quenda|Frear un impulso tamén é traballo do cerebro.
Que vergonza!|A vergonza é social: pensas no que pensan os demais.
Respirar e calmarse|Respirar lento activa o nervio vago e baixa o pulso.
Unha aperta|Unha aperta pode liberar oxitocina, a hormona do vínculo.
Rir cun chiste|Entender un chiste é detectar unha sorpresa.
Nervios dun exame|As bolboretas na barriga son o simpático en acción.
Empatía|Ver alguén triste activa en ti zonas parecidas ás súas.
Malabares|Aprender malabares cambia o cerebro en poucos meses.
Tocar e cantar|Para facer dúas cousas á vez, o cerebelo automatiza unha.
Falar outro idioma|A prefrontal axuda a cambiar dun idioma a outro.
Improvisar unha historia|Ao improvisar, a prefrontal relaxa o autocontrol.
Resolver un crebacabezas|O momento eureka chega cun chispazo de actividade.
Debuxar de memoria|Imaxinar unha imaxe activa a corteza visual.
Xogar ao xadrez|Os mestres de xadrez recoñecen patróns.
Dirixir un coro|Dirixir xunta oído, tempo, xestos e emoción.
Soñar esperto|Sen facer nada, actívase a rede neuronal por defecto.
Pensar no que pensas|Metacognición: o cerebro obsérvase a si mesmo.`,
es:`Golpe en la rodilla|Reflejo monosináptico: solo 2 neuronas y 1 sinapsis en la médula.
Pisar una chincheta|Retiras el pie antes de sentir dolor: decide la médula.
Sartén caliente|Los receptores TRPV1 avisan cuando algo pasa de 43 °C.
Algo toca el ojo|El nervio trigémino avisa y el facial cierra el párpado en milisegundos.
Estornudar|El centro del estornudo está en el tronco del encéfalo: es casi imposible pararlo.
Toser|El nervio vago lleva el aviso de la garganta al tronco del encéfalo.
Pupila y luz|Con luz fuerte, el parasimpático hace la pupila más pequeña.
Temblar de frío|El hipotálamo es el termostato: hace temblar los músculos para calentarte.
Tropezar sin caer|El oído interno detecta el desequilibrio y el cerebelo corrige la postura.
Un ruido fuerte|El sobresalto empieza en menos de 0,1 segundos.
Sonreír a quien te gusta|Ver a quien te gusta activa el circuito de recompensa (núcleo accumbens).
Cosquillas|No puedes hacerte cosquillas: el cerebelo adivina tu propio movimiento.
Ponerse rojo|Con la vergüenza, el simpático abre los vasos sanguíneos de la cara.
Fruncir el ceño|El músculo corrugador junta las cejas; lo mueve el nervio facial.
Llorar de emoción|El parasimpático activa las glándulas lagrimales.
Cara de sorpresa|El músculo frontal sube las cejas cuando algo te sorprende.
Sacar la lengua|La lengua la mueve el nervio hipogloso, el par craneal número XII.
Guiñar un ojo|Guiñar un ojo es voluntario; parpadear con los dos suele ser automático.
Cara de asco|La ínsula procesa el asco y hace que arrugues la nariz.
Bostezo contagioso|Ver bostezar a alguien da ganas de bostezar.
Ver el rojo|Los conos L captan sobre todo la luz de onda larga: el rojo.
Seguir la pelota|Los ojos siguen objetos en movimiento con ayuda del cerebelo.
Leer una palabra|Una zona del cerebro se especializa en reconocer letras.
Reconocer una cara|El área fusiforme reconoce caras en una fracción de segundo.
Ver en la oscuridad|Los bastones ven con muy poca luz, pero no distinguen colores.
Atrapar una pelota|Ver y reaccionar lleva unos 0,2 segundos.
Esquivar algo|El colículo superior hace que te muevas antes de saber qué es.
Ver algo muy rápido|El área visual V5 está especializada en el movimiento.
Enfocar de cerca|Para ver de cerca, el cristalino se vuelve más redondo.
Ilusión óptica|El cerebro adivina lo que ve; las ilusiones engañan esas adivinanzas.
Oír tu nombre|Oyes tu nombre incluso en una fiesta ruidosa: efecto cóctel.
¿De dónde viene el sonido?|Comparas el sonido en los dos oídos con diferencias de microsegundos.
Reconocer una melodía|La corteza auditiva ordena los sonidos por altura, como un teclado.
Cantar una nota|Las cuerdas vocales vibran cientos de veces por segundo.
Palmas al ritmo|Los ganglios basales te ayudan a llevar el pulso.
Bailar|Bailar junta oído, ritmo, equilibrio y movimiento a la vez.
Tocar el piano|Practicar hace crecer la zona del cerebro que mueve los dedos.
Silbar|Para silbar, el nervio facial mueve los músculos de los labios.
Reconocer una voz|Hay zonas de la corteza auditiva que responden sobre todo a voces.
¡Algo desafina!|El oído nota diferencias de afinación muy pequeñas.
Olor a pan|El olfato es el único sentido que no pasa primero por el tálamo.
Algo dulce|La lengua detecta dulce, salado, ácido, amargo y umami.
¡Pica!|El picante activa los mismos receptores que el calor: TRPV1.
Muy ácido|El ácido se detecta y la cara se arruga sin querer.
Agua fría|Los receptores TRPM8 detectan el frío… ¡y también la menta!
Rugoso o liso|Las yemas de los dedos tienen miles de receptores del tacto.
Picadura de mosquito|El picor viaja por fibras nerviosas distintas a las del dolor.
¿Dónde está tu mano?|La propiocepción sabe dónde está tu cuerpo sin mirar.
Un olor, un recuerdo|El olfato conecta con la amígdala y con el hipocampo.
Escalofrío musical|La música que emociona libera dopamina.
Dar un paso|La médula tiene circuitos que marcan el ritmo de caminar.
¡Chutar y gol!|El cerebelo ajusta la fuerza y la dirección del chut.
Saltar|Para saltar, muchos músculos se contraen a la vez.
Escribir una letra|Escribir coordina decenas de músculos de la mano y el brazo.
Coger un lápiz|Tenemos conexiones directas del cerebro a las neuronas de los dedos.
Montar en bici|Lo que aprende el cerebelo, como montar en bici, no se olvida.
Lanzar un avión de papel|El cerebelo aprende de cada lanzamiento.
A la pata coja|El equilibrio mezcla oído interno, ojos y músculos.
Nadar|Al nadar coordinas respiración y movimiento a la vez.
Decir adiós|La corteza motora tiene un mapa del cuerpo: el homúnculo.
Corazón a tope|Al correr, el simpático acelera el corazón.
Respirar durmiendo|El tronco del encéfalo marca el ritmo de la respiración.
Suspirar|Suspiramos unas 12 veces por hora sin darnos cuenta.
Tragar|Tragar empieza voluntario y termina automático.
Tener hambre|La grelina del estómago avisa al hipotálamo.
Tener sed|El hipotálamo nota cuando la sangre tiene mucha sal.
Sudar|El sudor enfría al evaporarse; lo ordena el simpático.
Tener sueño|La oscuridad hace que produzcas melatonina.
Despertar|El tronco del encéfalo enciende el cerebro al despertar.
Ruge la tripa|El intestino tiene cientos de millones de neuronas propias.
¿Dónde están las llaves?|El hipocampo es tu GPS: tiene células de lugar.
Una palabra nueva|Al aprender, las sinapsis se hacen más fuertes: plasticidad.
Un número de teléfono|La memoria de trabajo guarda solo unos pocos elementos.
Aprender un juego|Neuronas que disparan juntas, se conectan juntas.
Recordar un sueño|Soñamos mucho en la fase REM y olvidamos casi todo.
Recordar una canción|Melodía y letra se guardan juntas: la música ayuda a memorizar.
Tu habitación|Las células de lugar se encienden en sitios concretos.
Contar hasta 10|Hay neuronas que responden a cantidades concretas.
Hacer una suma|Calcular une la corteza parietal y la prefrontal.
Un cumpleaños|Los recuerdos con emoción se guardan mejor.
Miedo a oscuras|La amígdala da la alarma antes de que sepas qué pasa.
¡Un regalo!|Una buena sorpresa libera dopamina.
¿Qué golosina elegir?|La corteza prefrontal compara opciones y decide.
Esperar tu turno|Frenar un impulso también es trabajo del cerebro.
¡Qué vergüenza!|La vergüenza es social: piensas en lo que piensan los demás.
Respirar y calmarse|Respirar lento activa el nervio vago y baja el pulso.
Un abrazo|Un abrazo puede liberar oxitocina, la hormona del vínculo.
Reír con un chiste|Entender un chiste es detectar una sorpresa.
Nervios de examen|Las mariposas en la tripa son el simpático en acción.
Empatía|Ver a alguien triste activa en ti zonas parecidas a las suyas.
Malabares|Aprender malabares cambia el cerebro en pocos meses.
Tocar y cantar|Para hacer dos cosas a la vez, el cerebelo automatiza una.
Hablar otro idioma|La prefrontal ayuda a cambiar de un idioma a otro.
Improvisar una historia|Al improvisar, la prefrontal relaja el autocontrol.
Resolver un rompecabezas|El momento eureka llega con un chispazo de actividad.
Dibujar de memoria|Imaginar una imagen activa la corteza visual.
Jugar al ajedrez|Los maestros de ajedrez reconocen patrones.
Dirigir un coro|Dirigir junta oído, tempo, gestos y emoción.
Soñar despierto|Sin hacer nada, se activa la red neuronal por defecto.
Pensar en lo que piensas|Metacognición: el cerebro se observa a sí mismo.`,
ca:`Cop al genoll|Reflex monosinàptic: només 2 neurones i 1 sinapsi a la medul·la.
Trepitjar una xinxeta|Apartes el peu abans de sentir dolor: decideix la medul·la.
Paella calenta|Els receptors TRPV1 avisen quan una cosa passa de 43 °C.
Una cosa toca l'ull|El nervi trigemin avisa i el facial tanca la parpella en mil·lisegons.
Esternudar|El centre de l'esternut és al tronc de l'encèfal: és gairebé impossible aturar-lo.
Tossir|El nervi vague porta l'avís de la gola al tronc de l'encèfal.
Pupil·la i llum|Amb llum forta, el parasimpàtic fa la pupil·la més petita.
Tremolar de fred|L'hipotàlem és el termòstat: fa tremolar els músculs per escalfar-te.
Ensopegar sense caure|L'oïda interna detecta el desequilibri i el cerebel corregeix la postura.
Un soroll fort|L'ensurt comença en menys de 0,1 segons.
Somriure a qui t'agrada|Veure qui t'agrada activa el circuit de recompensa (nucli accumbens).
Pessigolles|No et pots fer pessigolles: el cerebel endevina el teu propi moviment.
Posar-se vermell|Amb la vergonya, el simpàtic obre els vasos sanguinis de la cara.
Arrufar les celles|El múscul corrugador ajunta les celles; el mou el nervi facial.
Plorar d'emoció|El parasimpàtic activa les glàndules lacrimals.
Cara de sorpresa|El múscul frontal aixeca les celles quan alguna cosa et sorprèn.
Treure la llengua|La llengua la mou el nervi hipoglòs, el parell cranial número XII.
Picar l'ullet|Picar l'ullet és voluntari; parpellejar amb els dos sol ser automàtic.
Cara de fàstic|La ínsula processa el fàstic i fa que arrufis el nas.
Badall contagiós|Veure badallar algú fa venir ganes de badallar.
Veure el vermell|Els cons L capten sobretot la llum d'ona llarga: el vermell.
Seguir la pilota|Els ulls segueixen objectes en moviment amb l'ajuda del cerebel.
Llegir una paraula|Una zona del cervell s'especialitza a reconèixer lletres.
Reconèixer una cara|L'àrea fusiforme reconeix cares en una fracció de segon.
Veure a les fosques|Els bastons veuen amb molt poca llum, però no distingeixen colors.
Atrapar una pilota|Veure i reaccionar porta uns 0,2 segons.
Esquivar alguna cosa|El col·licle superior fa que et moguis abans de saber què és.
Veure una cosa molt ràpida|L'àrea visual V5 està especialitzada en el moviment.
Enfocar de prop|Per veure de prop, el cristal·lí es fa més rodó.
Il·lusió òptica|El cervell endevina el que veu; les il·lusions enganyen aquestes endevinalles.
Sentir el teu nom|Sents el teu nom fins i tot en una festa sorollosa: efecte còctel.
D'on ve el so?|Compares el so a les dues orelles amb diferències de microsegons.
Reconèixer una melodia|L'escorça auditiva ordena els sons per altura, com un teclat.
Cantar una nota|Les cordes vocals vibren centenars de vegades per segon.
Picar de mans al ritme|Els ganglis basals t'ajuden a portar el pols.
Ballar|Ballar ajunta oïda, ritme, equilibri i moviment alhora.
Tocar el piano|Practicar fa créixer la zona del cervell que mou els dits.
Xiular|Per xiular, el nervi facial mou els músculs dels llavis.
Reconèixer una veu|Hi ha zones de l'escorça auditiva que responen sobretot a les veus.
Alguna cosa desafina!|L'oïda nota diferències d'afinació molt petites.
Olor de pa|L'olfacte és l'únic sentit que no passa primer pel tàlem.
Una cosa dolça|La llengua detecta dolç, salat, àcid, amarg i umami.
Pica!|El picant activa els mateixos receptors que la calor: TRPV1.
Molt àcid|L'àcid es detecta i la cara s'arrufa sense voler.
Aigua freda|Els receptors TRPM8 detecten el fred… i també la menta!
Rugós o llis|Les puntes dels dits tenen milers de receptors del tacte.
Picada de mosquit|La picor viatja per fibres nervioses diferents de les del dolor.
On és la teva mà?|La propiocepció sap on és el teu cos sense mirar.
Una olor, un record|L'olfacte connecta amb l'amígdala i amb l'hipocamp.
Esgarrifança musical|La música que emociona allibera dopamina.
Fer un pas|La medul·la té circuits que marquen el ritme de caminar.
Xutar i gol!|El cerebel ajusta la força i la direcció del xut.
Saltar|Per saltar, molts músculs es contrauen alhora.
Escriure una lletra|Escriure coordina desenes de músculs de la mà i el braç.
Agafar un llapis|Tenim connexions directes del cervell a les neurones dels dits.
Anar en bici|El que aprèn el cerebel, com anar en bici, no s'oblida.
Llançar un avió de paper|El cerebel aprèn de cada llançament.
A peu coix|L'equilibri barreja oïda interna, ulls i músculs.
Nedar|En nedar coordines respiració i moviment alhora.
Dir adeu|L'escorça motora té un mapa del cos: l'homuncle.
Cor a tope|En córrer, el simpàtic accelera el cor.
Respirar dormint|El tronc de l'encèfal marca el ritme de la respiració.
Sospirar|Sospirem unes 12 vegades per hora sense adonar-nos-en.
Empassar|Empassar comença voluntari i acaba automàtic.
Tenir gana|La grelina de l'estómac avisa l'hipotàlem.
Tenir set|L'hipotàlem nota quan la sang té molta sal.
Suar|La suor refreda en evaporar-se; ho ordena el simpàtic.
Tenir son|La foscor fa que produeixis melatonina.
Despertar-se|El tronc de l'encèfal encén el cervell en despertar.
Remuga la panxa|L'intestí té centenars de milions de neurones pròpies.
On són les claus?|L'hipocamp és el teu GPS: té cèl·lules de lloc.
Una paraula nova|En aprendre, les sinapsis es fan més fortes: plasticitat.
Un número de telèfon|La memòria de treball guarda només uns pocs elements.
Aprendre un joc|Neurones que disparen juntes, es connecten juntes.
Recordar un somni|Somiem molt en la fase REM i ho oblidem gairebé tot.
Recordar una cançó|Melodia i lletra es guarden juntes: la música ajuda a memoritzar.
La teva habitació|Les cèl·lules de lloc s'encenen en llocs concrets.
Comptar fins a 10|Hi ha neurones que responen a quantitats concretes.
Fer una suma|Calcular uneix l'escorça parietal i la prefrontal.
Un aniversari|Els records amb emoció es guarden millor.
Por a les fosques|L'amígdala dona l'alarma abans que sàpigues què passa.
Un regal!|Una bona sorpresa allibera dopamina.
Quina llaminadura triar?|L'escorça prefrontal compara opcions i decideix.
Esperar el torn|Frenar un impuls també és feina del cervell.
Quina vergonya!|La vergonya és social: penses en què pensen els altres.
Respirar i calmar-se|Respirar lent activa el nervi vague i baixa el pols.
Una abraçada|Una abraçada pot alliberar oxitocina, l'hormona del vincle.
Riure amb un acudit|Entendre un acudit és detectar una sorpresa.
Nervis d'examen|Les papallones a la panxa són el simpàtic en acció.
Empatia|Veure algú trist activa en tu zones semblants a les seves.
Malabars|Aprendre malabars canvia el cervell en pocs mesos.
Tocar i cantar|Per fer dues coses alhora, el cerebel n'automatitza una.
Parlar un altre idioma|La prefrontal ajuda a canviar d'un idioma a un altre.
Improvisar una història|En improvisar, la prefrontal relaxa l'autocontrol.
Resoldre un trencaclosques|El moment eureka arriba amb una espurna d'activitat.
Dibuixar de memòria|Imaginar una imatge activa l'escorça visual.
Jugar a escacs|Els mestres d'escacs reconeixen patrons.
Dirigir un cor|Dirigir ajunta oïda, tempo, gestos i emoció.
Somiar despert|Sense fer res, s'activa la xarxa neuronal per defecte.
Pensar en el que penses|Metacognició: el cervell s'observa a si mateix.`,
eu:`Kolpea belaunean|Erreflexu monosinaptikoa: 2 neurona eta sinapsi 1 bizkarrezur-muinean.
Txintxeta bat zapaldu|Oina kentzen duzu mina sentitu aurretik: muinak erabakitzen du.
Zartagin beroa|TRPV1 hartzaileek abisatzen dute zerbait 43 °C-tik gora dagoenean.
Zerbaitek begia ukitu|Trigemino nerbioak abisatzen du eta aurpegi-nerbioak betazala ixten du.
Doministiku egin|Doministikuaren gunea garun-enborrean dago: ia ezinezkoa da gelditzea.
Eztul egin|Nerbio bagoak eztarriko abisua garun-enborrera eramaten du.
Begi-ninia eta argia|Argi handiarekin, parasinpatikoak begi-ninia txikitzen du.
Hotzez dardara|Hipotalamoa termostatoa da: muskuluak dardarazten ditu berotzeko.
Estropezu egin eta ez erori|Barne-belarriak desoreka hautematen du eta zerebeloak jarrera zuzentzen du.
Zarata handi bat|Ikaraldia 0,1 segundo baino gutxiagoan hasten da.
Gustuko duzunari irribarre|Gustuko duzuna ikusteak sari-zirkuitua pizten du (accumbens nukleoa).
Kilimak|Ezin diozu zeure buruari kilimarik egin: zerebeloak zure mugimendua asmatzen du.
Gorritu|Lotsarekin, sinpatikoak aurpegiko odol-hodiak irekitzen ditu.
Bekozkoa jarri|Muskulu korrugatzaileak bekainak elkartzen ditu; aurpegi-nerbioak mugitzen du.
Emozioz negar|Parasinpatikoak malko-guruinak aktibatzen ditu.
Harridura-aurpegia|Muskulu frontalak bekainak igotzen ditu zerbaitek harritzen zaituenean.
Mihia atera|Mihia nerbio hipoglosoak mugitzen du, XII. garezur-nerbioak.
Begi-keinua egin|Begi batekin keinu egitea nahita da; bi begiekin kliska egitea automatikoa.
Nazka-aurpegia|Intsulak nazka prozesatzen du eta sudurra zimurtzen duzu.
Aharrausi kutsakorra|Norbait aharrausika ikusteak aharrausi egiteko gogoa ematen du.
Gorria ikusi|L konoek uhin luzeko argia hartzen dute batez ere: gorria.
Baloiari jarraitu|Begiek mugitzen diren objektuei jarraitzen diete zerebeloaren laguntzaz.
Hitz bat irakurri|Garuneko gune bat letrak ezagutzen espezializatzen da.
Aurpegi bat ezagutu|Eremu fusiformeak aurpegiak segundo-zati batean ezagutzen ditu.
Ilunpetan ikusi|Makilek argi gutxirekin ikusten dute, baina ez dituzte koloreak bereizten.
Baloia harrapatu|Ikusi eta erreakzionatzeak 0,2 segundo inguru behar ditu.
Zerbait saihestu|Kolikulu gorenak zer den jakin aurretik mugiarazten zaitu.
Zerbait oso azkarra ikusi|V5 ikusmen-eremua mugimenduan espezializatuta dago.
Hurbiletik fokatu|Hurbiletik ikusteko, kristalinoa biribilagoa bihurtzen da.
Ilusio optikoa|Garunak ikusten duena asmatzen du; ilusioek asmakizun horiek engainatzen dituzte.
Zure izena entzun|Zure izena entzuten duzu festa zaratatsu batean ere: koktel-efektua.
Nondik dator soinua?|Bi belarrietako soinua alderatzen duzu mikrosegundoko aldeekin.
Melodia bat ezagutu|Entzumen-kortexak soinuak altueraren arabera ordenatzen ditu, teklatu bat bezala.
Nota bat abestu|Ahots-kordek ehunka aldiz bibratzen dute segundoko.
Txaloak erritmoan|Gongoil basalek pultsua eramaten laguntzen dizute.
Dantza egin|Dantzak entzumena, erritmoa, oreka eta mugimendua batzen ditu.
Pianoa jo|Praktikak hatzak mugitzen dituen garun-gunea handitzen du.
Txistu egin|Txistu egiteko, aurpegi-nerbioak ezpainetako muskuluak mugitzen ditu.
Ahots bat ezagutu|Entzumen-kortexeko gune batzuek ahotsei erantzuten diete batez ere.
Zerbait desafinatuta!|Belarriak afinazio-alde oso txikiak hautematen ditu.
Ogi-usaina|Usaimena da lehenik talamotik pasatzen ez den zentzumen bakarra.
Zerbait gozoa|Mihiak gozoa, gazia, garratza, mingotsa eta umamia hautematen ditu.
Pikantea!|Pikanteak beroaren hartzaile berberak aktibatzen ditu: TRPV1.
Oso garratza|Garratza hautematean aurpegia nahi gabe zimurtzen da.
Ur hotza|TRPM8 hartzaileek hotza hautematen dute… eta menda ere!
Zimurra ala leuna|Hatz-puntek milaka ukimen-hartzaile dituzte.
Eltxo-ziztada|Azkura minarenaz bestelako nerbio-zuntzetatik doa.
Non dago zure eskua?|Propiozepzioak badaki non dagoen zure gorputza begiratu gabe.
Usain bat, oroitzapen bat|Usaimena amigdalarekin eta hipokanpoarekin lotzen da.
Musika-zirrara|Hunkitzen zaituen musikak dopamina askatzen du.
Pauso bat eman|Bizkarrezur-muinak oinez ibiltzeko erritmoa markatzen duten zirkuituak ditu.
Jaurti eta gola!|Zerebeloak jaurtiketaren indarra eta norabidea doitzen ditu.
Salto egin|Salto egiteko, muskulu askok batera uzkurtzen dira.
Letra bat idatzi|Idazteak eskuko eta besoko dozenaka muskulu koordinatzen ditu.
Arkatz bat hartu|Garunetik hatzetako neuronetara lotura zuzenak ditugu.
Bizikletan ibili|Zerebeloak ikasten duena, bizikletan ibiltzea bezala, ez da ahazten.
Paperezko hegazkina jaurti|Zerebeloak jaurtiketa bakoitzetik ikasten du.
Hanka batean|Orekak barne-belarria, begiak eta muskuluak nahasten ditu.
Igeri egin|Igerian arnasketa eta mugimendua batera koordinatzen dituzu.
Agur esan|Kortex motorrak gorputzaren mapa bat du: homunkulua.
Bihotza bizi-bizi|Korrika egitean, sinpatikoak bihotza azkartzen du.
Lotan arnasa hartu|Garun-enborrak arnasketaren erritmoa markatzen du.
Hasperen egin|Orduko 12 bat aldiz egiten dugu hasperen konturatu gabe.
Irentsi|Irenstea nahita hasten da eta automatikoki amaitzen.
Gosea izan|Urdaileko grelinak hipotalamoari abisatzen dio.
Egarria izan|Hipotalamoak nabaritzen du odolak gatz asko duenean.
Izerdia bota|Izerdiak hozten du lurruntzean; sinpatikoak agintzen du.
Logura izan|Iluntasunak melatonina sorrarazten dizu.
Esnatu|Garun-enborrak garuna pizten du esnatzean.
Tripak orroka|Hesteak berezko ehunka milioi neurona ditu.
Non daude giltzak?|Hipokanpoa zure GPSa da: leku-zelulak ditu.
Hitz berri bat|Ikastean, sinapsiak indartu egiten dira: plastikotasuna.
Telefono-zenbaki bat|Lan-memoriak elementu gutxi batzuk bakarrik gordetzen ditu.
Joko bat ikasi|Batera pizten diren neuronak batera lotzen dira.
Amets bat gogoratu|REM fasean asko amesten dugu eta ia dena ahazten dugu.
Abesti bat gogoratu|Melodia eta hitzak batera gordetzen dira: musikak buruz ikasten laguntzen du.
Zure gela|Leku-zelulak leku jakinetan pizten dira.
10 arte zenbatu|Kopuru jakinei erantzuten dieten neuronak daude.
Batuketa bat egin|Kalkulatzeak kortex parietala eta prefrontala batzen ditu.
Urtebetetze bat|Emozioa duten oroitzapenak hobeto gordetzen dira.
Beldurra ilunpetan|Amigdalak alarma jotzen du zer gertatzen den jakin aurretik.
Opari bat!|Ezusteko on batek dopamina askatzen du.
Zein gozoki aukeratu?|Kortex prefrontalak aukerak alderatu eta erabakitzen du.
Txanda itxaron|Bulkada bat geldiaraztea ere garunaren lana da.
A ze lotsa!|Lotsa soziala da: besteek zer pentsatzen duten pentsatzen duzu.
Arnasa hartu eta lasaitu|Poliki arnasteak nerbio bagoa aktibatzen du eta pultsua jaisten du.
Besarkada bat|Besarkada batek oxitozina askatu dezake, loturaren hormona.
Txiste batekin barre|Txiste bat ulertzea ezusteko bat hautematea da.
Azterketaren urduritasuna|Tripako tximeletak sinpatikoa lanean dira.
Enpatia|Norbait triste ikusteak haren antzeko guneak pizten ditu zuregan.
Malabarak|Malabarak ikasteak garuna aldatzen du hilabete gutxitan.
Jo eta abestu|Bi gauza batera egiteko, zerebeloak bat automatizatzen du.
Beste hizkuntza bat hitz egin|Prefrontalak hizkuntza batetik bestera aldatzen laguntzen du.
Istorio bat inprobisatu|Inprobisatzean, prefrontalak autokontrola lasaitzen du.
Buru-hausgarri bat ebatzi|Eureka momentua jarduera-txinparta batekin dator.
Oroimenez marraztu|Irudi bat imajinatzeak ikusmen-kortexa pizten du.
Xakean jokatu|Xake-maisuek ereduak ezagutzen dituzte.
Abesbatza zuzendu|Zuzentzeak entzumena, tempoa, keinuak eta emozioa batzen ditu.
Esnatuta amets egin|Ezer egin gabe, lehenetsitako sare neuronala pizten da.
Pentsatzen duzunaz pentsatu|Metakognizioa: garunak bere burua behatzen du.`};

const EL=[["na",1],["nd",1],["gate",1],["bl",2],["enz",3],["gaba",5],["demy",8],["ttx",12],["rec",15],["astro",20]];
const ET={
gl:{na:["Ións de sodio (Na⁺)","Entran pola membrana e empuxan o impulso. Cada un dá un chisco máis de velocidade."],nd:["Nódulo de Ranvier","Oco na mielina cheo de canais de Na⁺. O impulso salta de nódulo en nódulo: TURBO!"],gate:["Receptores","Na sinapse, entra por un receptor VERDE (aberto). Se está vermello (pechado), rebotas."],bl:["Canal pechado","Un canal iónico que non deixa pasar nada. Se chocas, frenas en seco."],enz:["Encima","Na fenda destrúe o neurotransmisor, como a acetilcolinesterase. Empúrrate atrás."],gaba:["Zona GABA","O GABA é o freo do cerebro: abre canais de Cl⁻ e inhibe. Dentro vas lento."],demy:["Tramo sen mielina","Sen a funda de mielina o impulso non salta: vai moito máis lento e sen turbos."],ttx:["Tetrodotoxina (TTX)","Veleno do peixe globo que tapona os canais de Na⁺. Perdes a metade dos teus Na⁺."],rec:["Transportador de recaptación","Recolle o neurotransmisor e devólveo á neurona de antes. Tira de ti cara atrás."],astro:["Astrocito","Célula glial con forma de estrela que coida as neuronas. Dáche un escudo contra un golpe."]},
es:{na:["Iones de sodio (Na⁺)","Entran por la membrana y empujan el impulso. Cada uno da un poquito más de velocidad."],nd:["Nódulo de Ranvier","Hueco en la mielina lleno de canales de Na⁺. El impulso salta de nódulo en nódulo: ¡TURBO!"],gate:["Receptores","En la sinapsis, entra por un receptor VERDE (abierto). Si está rojo (cerrado), rebotas."],bl:["Canal cerrado","Un canal iónico que no deja pasar nada. Si chocas, frenas en seco."],enz:["Enzima","En la hendidura destruye el neurotransmisor, como la acetilcolinesterasa. Te empuja atrás."],gaba:["Zona GABA","El GABA es el freno del cerebro: abre canales de Cl⁻ e inhibe. Dentro vas lento."],demy:["Tramo sin mielina","Sin la funda de mielina el impulso no salta: va mucho más lento y sin turbos."],ttx:["Tetrodotoxina (TTX)","Veneno del pez globo que tapona los canales de Na⁺. Pierdes la mitad de tus Na⁺."],rec:["Transportador de recaptación","Recoge el neurotransmisor y lo devuelve a la neurona de antes. Tira de ti hacia atrás."],astro:["Astrocito","Célula glial con forma de estrella que cuida a las neuronas. Te da un escudo contra un golpe."]},
ca:{na:["Ions de sodi (Na⁺)","Entren per la membrana i empenyen l'impuls. Cadascun dona una mica més de velocitat."],nd:["Nòdul de Ranvier","Forat a la mielina ple de canals de Na⁺. L'impuls salta de nòdul en nòdul: TURBO!"],gate:["Receptors","A la sinapsi, entra per un receptor VERD (obert). Si és vermell (tancat), rebotes."],bl:["Canal tancat","Un canal iònic que no deixa passar res. Si xoques, frenes en sec."],enz:["Enzim","A l'escletxa destrueix el neurotransmissor, com l'acetilcolinesterasa. T'empeny enrere."],gaba:["Zona GABA","El GABA és el fre del cervell: obre canals de Cl⁻ i inhibeix. A dins vas lent."],demy:["Tram sense mielina","Sense la funda de mielina l'impuls no salta: va molt més lent i sense turbos."],ttx:["Tetrodotoxina (TTX)","Verí del peix globus que tapona els canals de Na⁺. Perds la meitat dels teus Na⁺."],rec:["Transportador de recaptació","Recull el neurotransmissor i el torna a la neurona d'abans. T'estira enrere."],astro:["Astròcit","Cèl·lula glial amb forma d'estrella que cuida les neurones. Et dona un escut contra un cop."]},
eu:{na:["Sodio ioiak (Na⁺)","Mintzetik sartu eta bulkada bultzatzen dute. Bakoitzak abiadura apur bat gehiago ematen du."],nd:["Ranvier-en nodoa","Mielinako zulo bat Na⁺ kanalez betea. Bulkadak nodoz nodo egiten du salto: TURBO!"],gate:["Hartzaileak","Sinapsian, sartu hartzaile BERDE (ireki) batetik. Gorria bada (itxia), errebotatzen duzu."],bl:["Kanal itxia","Ezer pasatzen uzten ez duen kanal ionikoa. Jotzen baduzu, bat-batean gelditzen zara."],enz:["Entzima","Zirrikituan neurotransmisorea suntsitzen du, azetilkolinesterasak bezala. Atzera bultzatzen zaitu."],gaba:["GABA eremua","GABA garunaren balazta da: Cl⁻ kanalak ireki eta inhibitzen du. Barruan poliki zoaz."],demy:["Mielinarik gabeko zatia","Mielina-zorrorik gabe bulkadak ez du saltorik egiten: askoz motelago eta turborik gabe."],ttx:["Tetrodotoxina (TTX)","Puzker-arrainaren pozoia, Na⁺ kanalak buxatzen dituena. Zure Na⁺-en erdia galtzen duzu."],rec:["Birxurgatze-garraiatzailea","Neurotransmisorea jaso eta aurreko neuronara itzultzen du. Atzera tiratzen zaitu."],astro:["Astrozitoa","Izar-formako zelula gliala, neuronak zaintzen dituena. Kolpe baten aurkako ezkutua ematen dizu."]}};

const TX={
gl:{pause:"PAUSA",cont:"SEGUIR",pts:"Puntos",combo:"COMBO",bestpts:"Mellor puntuación",drag:"← arrastra →",campaign:"CAMPAÑA",surv:"SUPERVIVENCIA",manual:"MANUAL",level:"Nivel",play:"XOGAR",menu:"MENÚ",again:"REPETIR",next:"SEGUINTE",levels:"NIVEIS",back:"VOLVER",new:"NOVO!",locked:"Descóbreo no nivel",
go:"XA!",cleft:"SINAPSE!<br>Entra nun receptor VERDE",closed:"PECHADO!",inn:"DENTRO!",eat:"ENCIMA!",recap:"RECAPTACIÓN!",ttx:"TTX! Perdes Na⁺",shield:"ESCUDO!",gaba:"GABA: freo!",demy:"SEN MIELINA",
time:"Tempo",best:"Récord",newbest:"Novo récord!",win:"NIVEL SUPERADO!",over:"POTENCIAL ESGOTADO",neurons:"neuronas",
survDesc:"O teu potencial baixa co tempo. Colle Na⁺ para non apagarte. Cada neurona vai máis rápido e aparecen máis perigos.",
control:"Arrastra o dedo para guiar a faísca. Non bates coas paredes.",path:"Camiño da mensaxe",all:"Todos os niveis"},
es:{pause:"PAUSA",cont:"SEGUIR",pts:"Puntos",combo:"COMBO",bestpts:"Mejor puntuación",drag:"← arrastra →",campaign:"CAMPAÑA",surv:"SUPERVIVENCIA",manual:"MANUAL",level:"Nivel",play:"JUGAR",menu:"MENÚ",again:"REPETIR",next:"SIGUIENTE",levels:"NIVELES",back:"VOLVER",new:"¡NUEVO!",locked:"Descúbrelo en el nivel",
go:"¡YA!",cleft:"¡SINAPSIS!<br>Entra en un receptor VERDE",closed:"¡CERRADO!",inn:"¡DENTRO!",eat:"¡ENZIMA!",recap:"¡RECAPTACIÓN!",ttx:"¡TTX! Pierdes Na⁺",shield:"¡ESCUDO!",gaba:"GABA: ¡freno!",demy:"SIN MIELINA",
time:"Tiempo",best:"Récord",newbest:"¡Nuevo récord!",win:"¡NIVEL SUPERADO!",over:"POTENCIAL AGOTADO",neurons:"neuronas",
survDesc:"Tu potencial baja con el tiempo. Coge Na⁺ para no apagarte. Cada neurona va más rápido y aparecen más peligros.",
control:"Arrastra el dedo para guiar la chispa. No choques con las paredes.",path:"Camino del mensaje",all:"Todos los niveles"},
ca:{pause:"PAUSA",cont:"CONTINUAR",pts:"Punts",combo:"COMBO",bestpts:"Millor puntuació",drag:"← arrossega →",campaign:"CAMPANYA",surv:"SUPERVIVÈNCIA",manual:"MANUAL",level:"Nivell",play:"JUGAR",menu:"MENÚ",again:"REPETIR",next:"SEGÜENT",levels:"NIVELLS",back:"TORNAR",new:"NOU!",locked:"Descobreix-ho al nivell",
go:"JA!",cleft:"SINAPSI!<br>Entra en un receptor VERD",closed:"TANCAT!",inn:"DINS!",eat:"ENZIM!",recap:"RECAPTACIÓ!",ttx:"TTX! Perds Na⁺",shield:"ESCUT!",gaba:"GABA: fre!",demy:"SENSE MIELINA",
time:"Temps",best:"Rècord",newbest:"Nou rècord!",win:"NIVELL SUPERAT!",over:"POTENCIAL ESGOTAT",neurons:"neurones",
survDesc:"El teu potencial baixa amb el temps. Agafa Na⁺ per no apagar-te. Cada neurona va més ràpid i apareixen més perills.",
control:"Arrossega el dit per guiar l'espurna. No xoquis amb les parets.",path:"Camí del missatge",all:"Tots els nivells"},
eu:{pause:"ETENALDIA",cont:"JARRAITU",pts:"Puntuak",combo:"KONBOA",bestpts:"Puntuazio onena",drag:"← arrastatu →",campaign:"KANPAINA",surv:"BIZIRAUPENA",manual:"ESKULIBURUA",level:"Maila",play:"JOLASTU",menu:"MENUA",again:"ERREPIKATU",next:"HURRENGOA",levels:"MAILAK",back:"ITZULI",new:"BERRIA!",locked:"Aurkitu maila honetan:",
go:"ORAIN!",cleft:"SINAPSIA!<br>Sartu hartzaile BERDE batean",closed:"ITXITA!",inn:"BARRUAN!",eat:"ENTZIMA!",recap:"BIRXURGATZEA!",ttx:"TTX! Na⁺ galtzen duzu",shield:"EZKUTUA!",gaba:"GABA: balazta!",demy:"MIELINARIK GABE",
time:"Denbora",best:"Errekorra",newbest:"Errekor berria!",win:"MAILA GAINDITUTA!",over:"POTENTZIALA AGORTUTA",neurons:"neurona",
survDesc:"Zure potentziala jaisten doa denborarekin. Hartu Na⁺ ez itzaltzeko. Neurona bakoitza azkarragoa da eta arrisku gehiago agertzen dira.",
control:"Arrastatu hatza txinparta gidatzeko. Ez jo hormen kontra.",path:"Mezuaren bidea",all:"Maila guztiak"}};

/* ---------- HISTORIAS ---------- */
const SC=`hammer,knee,kick,|pin,foot,liftFoot,|pan,hand,withdraw,|fly,eye,blink,|dust,nose,sneeze,|drop,mouth,cough,|sun,eye,squint,|snow,air,shiver,|rock,foot,wobble,|bang,ear,startle,|friend,front,smile,heart|feather,body,laugh,|speech,ear,blush,|toy,front,frown,|tv,front,cry,|party,front,surprise,party|tooth,mouth,tongue,|friend,front,wink,|fish,nose,disgust,|friend,front,yawn,|apple,front,lookSide,apple|ball,air,lookUp,ball|book,front,think,book|friend,front,smile,heart|moon,air,lookSide,moon|ball,hand,armUp,ball|ball,eye,dodge,|bird,air,lookSide,bird|book,hand,armForward,book|spiral,front,surprise,spiral|speech,ear,lookSide,speech|bell,ear,lookSide,|note,ear,smile,note|note,ear,sing,note|note,ear,clap,|note,ear,dance,note|piano,front,armForward,note|bird,ear,whistle,note|speech,ear,smile,heart|note,ear,frown,note|bread,nose,smile,bread|candy,mouth,smile,candy|chili,mouth,spicy,fire|lemon,mouth,squint,|drop,hand,shiver,|rock,hand,armForward,|mosquito,hand,scratch,|none,head,armUp,|flower,nose,think,heart|note,ear,shiver,note|none,front,walk,|ball,foot,kick,ball|drop,front,jump,|pencil,hand,write,|pencil,hand,armForward,pencil|bike,front,smile,bike|plane,hand,armUp,plane|none,front,wobble,|drop,front,swim,|friend,front,wave,|heart,air,walk,heart|moon,air,sleep,|none,front,yawn,|bread,mouth,eat,|none,body,think,bread|sun,air,think,drop|sun,air,sweat,|moon,air,yawn,moon|bell,ear,stretch,|none,body,surprise,|keys,head,think,keys|book,ear,think,book|phone,ear,think,phone|dice,front,smile,dice|moon,head,think,moon|note,ear,sing,note|house,front,smile,house|candy,front,think,candy|card,hand,think,card|cake,head,smile,cake|moon,ear,scared,|gift,hand,jump,gift|candy,front,think,candy|none,front,breathe,|none,foot,blush,|none,air,breathe,|friend,front,hug,heart|speech,ear,laugh,|book,head,sweat,|friend,front,hug,heart|ball,hand,juggle,|note,hand,sing,note|speech,ear,speak,speech|speech,ear,speak,star|puzzle,hand,smile,puzzle|pencil,head,write,pencil|chess,front,think,chess|note,front,conduct,note|cloud,head,think,cloud|none,head,think,brain`.split("|").map(s=>s.split(","));

const STY={
gl:`O médico bate no teu xeonllo co martelo…|PATADA!
Vas descalzo e pisas unha chincheta…|Ai! Pé arriba!
Tocas sen querer a tixola quente…|Man fóra!
Unha mosquiña achégase ao teu ollo…|Pestanexo!
Un raio de sol e po no nariz…|ATCHÍS!
Tragas auga polo buraco equivocado…|Cof, cof!
Saes da casa a un día de sol…|Pupila pequeniña!
Saes do mar e sopra o vento frío…|Brrr! A tremer!
Tropezas cunha pedra na rúa…|Uf! Equilibrio!
Un globo estoupa ás túas costas…|BANG! Que susto!
Ves á persoa que che gusta…|Sorriso!
Alguén che fai cóxegas na barriga…|Ja ja ja!
Dinche diante de todos que es xenial…|Vermello coma un tomate!
O teu irmán rompeu o teu xoguete…|Grrr! Cello fruncido!
Ves o final dunha peli emocionante…|Unha bágoa!
Abres a porta e hai unha festa sorpresa!|Ooooh!
O dentista pídeche que saques a lingua…|Aaaah!
Queres facerlle un sinal secreto a unha amiga…|Chisco!
Abres a neveira e cheira a podre…|Puaj!
Ves a alguén bocexar…|Aaaaah! (bocexo)
Na froitaría hai unha mazá vermella brillante…|Vermella!
O teu amigo lanza a pelota ao aire…|Os ollos seguen a pelota!
Ves un cartel cunha palabra…|Lido!
Entre moita xente aparece a túa avoa…|É ela!
Apágase a luz do cuarto…|Pouco a pouco ves sombras!
Lánzanche unha pelota!|Atrapada!
Unha pelota vén directa á túa cara!|Esquivada!
Un paxaro pasa voando moi rápido…|Viches o paxaro!
Queres ler a etiqueta pequena dun bote…|Enfocado!
Miras un debuxo que parece moverse…|Que raro!
No patio cheo de ruído, alguén di o teu nome…|Eh? Son eu!
Soa un timbre á túa dereita…|Xiro a cabeza!
Na radio soa a túa canción favorita…|Coñézoa!
A profe de coro dá a nota para cantar…|Laaaa!
Empeza unha canción con moito ritmo…|Palmas!
Na festa poñen a túa música favorita…|A bailar!
Tes diante unha partitura no piano…|Tlin tlon!
Oes un paxaro e queres imitalo…|Fiuuu!
Alguén che fala por detrás…|É a miña nai!
A túa compañeira canta unha nota desafinada…|Ui, desafina!
Pasas diante dunha panadaría…|Mmmm, que cheiro!
Probas un caramelo…|Doce!
Comes unha guindilla sen sabelo…|PICA!
Chupas un limón…|Que azedo!
Metes a man na auga xeada…|Que fría!
Pasas os dedos pola cortiza dunha árbore…|Rugosa!
Pícache un mosquito no brazo…|Que proído!
Pechas os ollos e tocas o nariz…|Acertei!
Cheiras unha colonia coma a da túa avoa…|Que recordo!
Soa unha canción que che pon a pel de galiña…|Arrepío!
Queres ir á cociña…|Un paso, outro paso!
A pelota está diante da portería…|GOL!
Hai unha poza no medio do camiño…|Salto!
A profe pide que escribas a letra A…|A!
Hai un lapis na mesa…|Collido!
Subes á bici por primeira vez este ano…|Aínda sei!
Dobraches un avión de papel…|Voa!
A profe de educación física di: nun pé!|Aguanto!
Saltas á piscina…|A nadar!
O teu amigo marcha para casa…|Adeus!
Corres para coller o bus…|Pum pum pum!
Estás durmindo na túa cama…|Inspira, expira…
Levas moito tempo sentado sen moverte…|Haaaa… suspiro!
Mastigaches un bocado de pan…|Glup!
Pasaron moitas horas desde o xantar…|Que fame!
Xogaches moito ao sol…|Auga, por favor!
Fai moita calor no verán…|Suor!
Faise de noite…|Que sono…
Soa o espertador!|Bos días!
Levas tempo sen comer e a barriga…|GRRRR!
Non atopas as chaves da casa…|Estaban no abrigo!
A profe di unha palabra nova en inglés…|Apple! Aprendida!
Dinche un número de teléfono para lembrar…|Repíteo, repíteo!
Os teus amigos explícanche un xogo novo…|Xa o entendín!
Espertas dun soño moi raro…|Que soñei?
Oes o comezo dunha canción…|E sabes como segue!
Abres os ollos nun sitio coñecido…|O meu cuarto!
Hai uns caramelos na mesa…|1, 2, 3… 10!
Tes 3 cromos e dánche 4 máis…|7!
Pregúntanche cando é o teu aniversario…|Lémbroo!
Apágase a luz e oes un ruído…|Que medo!
Dante un agasallo envolto…|Que ilusión!
Podes escoller un xeado ou unha galleta…|Este!
Todos queren o tobogán e hai cola…|Agardo a miña quenda
Esvaras diante de toda a clase…|Que vergonza!
Estás nervioso e respiras fondo tres veces…|Calma…
Ves a túa familia despois dunha viaxe…|Aperta!
Un amigo conta un chiste…|JA JA JA!
Mañá hai exame…|Bolboretas na barriga!
Ves un amigo chorando…|Pobriño, vou axudalo
Tes tres pelotas nas mans…|Malabares!
Collas a guitarra e cantas…|Tocar e cantar á vez!
Un turista pregúntache algo en inglés…|Hello!
No teatro dinche: improvisa unha historia!|Era unha vez…
Fáltalle unha peza ao crebacabezas…|Aquí vai!
Queres debuxar o teu can sen velo…|Feito!
O rival move o cabalo…|Xaque!
O coro agarda en silencio…|E… 1, 2, 3, 4!
Miras pola fiestra sen facer nada…|Imaxinas mil cousas
Pregúntaste por que pensas o que pensas…|Hmm…`,
es:`El médico te da en la rodilla con el martillo…|¡PATADA!
Vas descalzo y pisas una chincheta…|¡Ay! ¡Pie arriba!
Tocas sin querer la sartén caliente…|¡Mano fuera!
Una mosquita se acerca a tu ojo…|¡Parpadeo!
Un rayo de sol y polvo en la nariz…|¡ACHÍS!
Tragas agua por el agujero equivocado…|¡Cof, cof!
Sales de casa a un día de sol…|¡Pupila pequeñita!
Sales del mar y sopla viento frío…|¡Brrr! ¡A temblar!
Tropiezas con una piedra en la calle…|¡Uf! ¡Equilibrio!
Un globo explota a tu espalda…|¡BANG! ¡Qué susto!
Ves a la persona que te gusta…|¡Sonrisa!
Alguien te hace cosquillas en la tripa…|¡Ja ja ja!
Te dicen delante de todos que eres genial…|¡Rojo como un tomate!
Tu hermano rompió tu juguete…|¡Grrr! ¡Ceño fruncido!
Ves el final de una peli emocionante…|¡Una lágrima!
¡Abres la puerta y hay una fiesta sorpresa!|¡Ooooh!
El dentista te pide que saques la lengua…|¡Aaaah!
Quieres hacerle una señal secreta a una amiga…|¡Guiño!
Abres la nevera y huele a podrido…|¡Puaj!
Ves a alguien bostezar…|¡Aaaaah! (bostezo)
En la frutería hay una manzana roja brillante…|¡Roja!
Tu amigo lanza la pelota al aire…|¡Los ojos siguen la pelota!
Ves un cartel con una palabra…|¡Leído!
Entre mucha gente aparece tu abuela…|¡Es ella!
Se apaga la luz de la habitación…|¡Poco a poco ves sombras!
¡Te lanzan una pelota!|¡Atrapada!
¡Una pelota viene directa a tu cara!|¡Esquivada!
Un pájaro pasa volando muy rápido…|¡Viste el pájaro!
Quieres leer la etiqueta pequeña de un bote…|¡Enfocado!
Miras un dibujo que parece moverse…|¡Qué raro!
En el patio lleno de ruido, alguien dice tu nombre…|¿Eh? ¡Soy yo!
Suena un timbre a tu derecha…|¡Giro la cabeza!
En la radio suena tu canción favorita…|¡La conozco!
La profe de coro da la nota para cantar…|¡Laaaa!
Empieza una canción con mucho ritmo…|¡Palmas!
En la fiesta ponen tu música favorita…|¡A bailar!
Tienes delante una partitura en el piano…|¡Tlin tlon!
Oyes un pájaro y quieres imitarlo…|¡Fiuuu!
Alguien te habla por detrás…|¡Es mi madre!
Tu compañera canta una nota desafinada…|¡Uy, desafina!
Pasas delante de una panadería…|¡Mmmm, qué olor!
Pruebas un caramelo…|¡Dulce!
Comes una guindilla sin saberlo…|¡PICA!
Chupas un limón…|¡Qué ácido!
Metes la mano en agua helada…|¡Qué fría!
Pasas los dedos por la corteza de un árbol…|¡Rugosa!
Te pica un mosquito en el brazo…|¡Qué picor!
Cierras los ojos y te tocas la nariz…|¡Acerté!
Hueles una colonia como la de tu abuela…|¡Qué recuerdo!
Suena una canción que te pone la piel de gallina…|¡Escalofrío!
Quieres ir a la cocina…|¡Un paso, otro paso!
La pelota está delante de la portería…|¡GOL!
Hay un charco en medio del camino…|¡Salto!
La profe pide que escribas la letra A…|¡A!
Hay un lápiz en la mesa…|¡Cogido!
Subes a la bici por primera vez este año…|¡Aún sé!
Doblaste un avión de papel…|¡Vuela!
La profe de gimnasia dice: ¡a la pata coja!|¡Aguanto!
Saltas a la piscina…|¡A nadar!
Tu amigo se va a casa…|¡Adiós!
Corres para coger el bus…|¡Pum pum pum!
Estás durmiendo en tu cama…|Inspira, espira…
Llevas mucho rato sentado sin moverte…|¡Haaaa… suspiro!
Masticaste un bocado de pan…|¡Glup!
Pasaron muchas horas desde la comida…|¡Qué hambre!
Jugaste mucho al sol…|¡Agua, por favor!
Hace mucho calor en verano…|¡Sudor!
Se hace de noche…|Qué sueño…
¡Suena el despertador!|¡Buenos días!
Llevas rato sin comer y la tripa…|¡GRRRR!
No encuentras las llaves de casa…|¡Estaban en el abrigo!
La profe dice una palabra nueva en inglés…|¡Apple! ¡Aprendida!
Te dicen un número de teléfono para recordar…|¡Repítelo, repítelo!
Tus amigos te explican un juego nuevo…|¡Ya lo entendí!
Despiertas de un sueño muy raro…|¿Qué soñé?
Oyes el principio de una canción…|¡Y sabes cómo sigue!
Abres los ojos en un sitio conocido…|¡Mi habitación!
Hay unos caramelos en la mesa…|¡1, 2, 3… 10!
Tienes 3 cromos y te dan 4 más…|¡7!
Te preguntan cuándo es tu cumpleaños…|¡Lo recuerdo!
Se apaga la luz y oyes un ruido…|¡Qué miedo!
Te dan un regalo envuelto…|¡Qué ilusión!
Puedes elegir un helado o una galleta…|¡Este!
Todos quieren el tobogán y hay cola…|Espero mi turno
Resbalas delante de toda la clase…|¡Qué vergüenza!
Estás nervioso y respiras hondo tres veces…|Calma…
Ves a tu familia después de un viaje…|¡Abrazo!
Un amigo cuenta un chiste…|¡JA JA JA!
Mañana hay examen…|¡Mariposas en la tripa!
Ves a un amigo llorando…|Pobre, voy a ayudarle
Tienes tres pelotas en las manos…|¡Malabares!
Coges la guitarra y cantas…|¡Tocar y cantar a la vez!
Un turista te pregunta algo en inglés…|Hello!
En el teatro te dicen: ¡improvisa una historia!|Érase una vez…
Le falta una pieza al rompecabezas…|¡Aquí va!
Quieres dibujar a tu perro sin verlo…|¡Hecho!
El rival mueve el caballo…|¡Jaque!
El coro espera en silencio…|Y… ¡1, 2, 3, 4!
Miras por la ventana sin hacer nada…|Imaginas mil cosas
Te preguntas por qué piensas lo que piensas…|Hmm…`,
ca:`El metge et pica el genoll amb el martell…|PUNTADA!
Vas descalç i trepitges una xinxeta…|Ai! Peu amunt!
Toques sense voler la paella calenta…|Mà fora!
Una mosqueta s'acosta al teu ull…|Parpelleig!
Un raig de sol i pols al nas…|ATXIM!
Empasses aigua pel forat equivocat…|Cof, cof!
Surts de casa a un dia de sol…|Pupil·la petitona!
Surts del mar i bufa vent fred…|Brrr! A tremolar!
Ensopegues amb una pedra al carrer…|Uf! Equilibri!
Un globus esclata a la teva esquena…|BANG! Quin ensurt!
Veus la persona que t'agrada…|Somriure!
Algú et fa pessigolles a la panxa…|Ha ha ha!
Et diuen davant de tothom que ets genial…|Vermell com un tomàquet!
El teu germà ha trencat la teva joguina…|Grrr! Celles arrufades!
Veus el final d'una peli emocionant…|Una llàgrima!
Obres la porta i hi ha una festa sorpresa!|Ooooh!
El dentista et demana que treguis la llengua…|Aaaah!
Vols fer un senyal secret a una amiga…|Ullet!
Obres la nevera i fa pudor de podrit…|Ecs!
Veus algú badallar…|Aaaaah! (badall)
A la fruiteria hi ha una poma vermella brillant…|Vermella!
El teu amic llança la pilota enlaire…|Els ulls segueixen la pilota!
Veus un cartell amb una paraula…|Llegit!
Entre molta gent apareix la teva àvia…|És ella!
S'apaga el llum de l'habitació…|A poc a poc veus ombres!
T'han llançat una pilota!|Atrapada!
Una pilota ve directa a la teva cara!|Esquivada!
Un ocell passa volant molt ràpid…|Has vist l'ocell!
Vols llegir l'etiqueta petita d'un pot…|Enfocat!
Mires un dibuix que sembla que es mou…|Que estrany!
Al pati ple de soroll, algú diu el teu nom…|Eh? Soc jo!
Sona un timbre a la teva dreta…|Giro el cap!
A la ràdio sona la teva cançó preferida…|La conec!
La profe de cor dona la nota per cantar…|Laaaa!
Comença una cançó amb molt de ritme…|Picar de mans!
A la festa posen la teva música preferida…|A ballar!
Tens davant una partitura al piano…|Tling tlong!
Sents un ocell i el vols imitar…|Fiuuu!
Algú et parla per darrere…|És la meva mare!
La teva companya canta una nota desafinada…|Uix, desafina!
Passes davant d'una fleca…|Mmmm, quina olor!
Tastes un caramel…|Dolç!
Et menges un bitxo sense saber-ho…|PICA!
Xucles una llimona…|Que àcid!
Fiques la mà a l'aigua gelada…|Que freda!
Passes els dits per l'escorça d'un arbre…|Rugosa!
Un mosquit et pica al braç…|Quina picor!
Tanques els ulls i et toques el nas…|Encertat!
Olores una colònia com la de la teva àvia…|Quin record!
Sona una cançó que et posa la pell de gallina…|Esgarrifança!
Vols anar a la cuina…|Un pas, un altre pas!
La pilota és davant de la porteria…|GOL!
Hi ha un bassal al mig del camí…|Salt!
La profe et demana que escriguis la lletra A…|A!
Hi ha un llapis a la taula…|Agafat!
Puges a la bici per primera vegada aquest any…|Encara en sé!
Has plegat un avió de paper…|Vola!
La profe d'educació física diu: a peu coix!|Aguanto!
Salts a la piscina…|A nedar!
El teu amic se'n va a casa…|Adeu!
Corres per agafar l'autobús…|Pum pum pum!
Dorms al teu llit…|Inspira, expira…
Fa molta estona que seus sense moure't…|Haaaa… sospir!
Has mastegat un mos de pa…|Glups!
Han passat moltes hores des del dinar…|Quina gana!
Has jugat molt al sol…|Aigua, si us plau!
Fa molta calor a l'estiu…|Suor!
Es fa de nit…|Quina son…
Sona el despertador!|Bon dia!
Fa estona que no menges i la panxa…|GRRRR!
No trobes les claus de casa…|Eren a l'abric!
La profe diu una paraula nova en anglès…|Apple! Apresa!
Et diuen un número de telèfon per recordar…|Repeteix-lo, repeteix-lo!
Els teus amics t'expliquen un joc nou…|Ja l'entenc!
Et despertes d'un somni molt estrany…|Què he somiat?
Sents el començament d'una cançó…|I saps com continua!
Obres els ulls en un lloc conegut…|La meva habitació!
Hi ha uns caramels a la taula…|1, 2, 3… 10!
Tens 3 cromos i te'n donen 4 més…|7!
Et pregunten quan és el teu aniversari…|Me'n recordo!
S'apaga el llum i sents un soroll…|Quina por!
Et donen un regal embolicat…|Quina il·lusió!
Pots triar un gelat o una galeta…|Aquest!
Tothom vol el tobogan i hi ha cua…|Espero el meu torn
Rellisques davant de tota la classe…|Quina vergonya!
Estàs nerviós i respires fondo tres vegades…|Calma…
Veus la teva família després d'un viatge…|Abraçada!
Un amic explica un acudit…|HA HA HA!
Demà hi ha examen…|Papallones a la panxa!
Veus un amic plorant…|Pobret, l'ajudaré
Tens tres pilotes a les mans…|Malabars!
Agafes la guitarra i cantes…|Tocar i cantar alhora!
Un turista et pregunta una cosa en anglès…|Hello!
Al teatre et diuen: improvisa una història!|Hi havia una vegada…
Falta una peça al trencaclosques…|Aquí va!
Vols dibuixar el teu gos sense veure'l…|Fet!
El rival mou el cavall…|Escac!
El cor espera en silenci…|I… 1, 2, 3, 4!
Mires per la finestra sense fer res…|Imagines mil coses
Et preguntes per què penses el que penses…|Hmm…`,
eu:`Medikuak mailuarekin belaunean jotzen dizu…|OSTIKOA!
Oinutsik zoaz eta txintxeta bat zapaltzen duzu…|Ai! Oina gora!
Nahi gabe zartagin beroa ukitzen duzu…|Eskua kanpora!
Euli txiki bat zure begira hurbiltzen da…|Kliska!
Eguzki-izpi bat eta hautsa sudurrean…|ATXIS!
Ura zulo okerretik irensten duzu…|Eztul, eztul!
Etxetik eguzki-egun batera irteten zara…|Begi-nini txikia!
Itsasotik irten eta haize hotza dabil…|Brrr! Dardaraka!
Kalean harri batekin estropezu egiten duzu…|Uf! Oreka!
Puxika bat lehertzen da zure atzean…|BANG! Zer ikara!
Gustuko duzun pertsona ikusten duzu…|Irribarrea!
Norbaitek kilimak egiten dizkizu sabelean…|Ja ja ja!
Denen aurrean esaten dizute bikaina zarela…|Tomatea bezain gorri!
Zure anaiak zure jostailua hautsi du…|Grrr! Bekozkoa!
Film hunkigarri baten amaiera ikusten duzu…|Malko bat!
Atea ireki eta ezusteko festa bat dago!|Ooooh!
Dentistak mihia ateratzeko eskatzen dizu…|Aaaah!
Lagun bati seinale sekretu bat egin nahi diozu…|Keinua!
Hozkailua ireki eta usain ustela dago…|Puaj!
Norbait aharrausika ikusten duzu…|Aaaaah! (aharrausia)
Frutadendan sagar gorri distiratsu bat dago…|Gorria!
Zure lagunak baloia airera botatzen du…|Begiek baloiari jarraitzen diote!
Hitz bat duen kartel bat ikusten duzu…|Irakurrita!
Jende artean zure amona agertzen da…|Bera da!
Gelako argia itzaltzen da…|Pixkanaka itzalak ikusten dituzu!
Baloi bat botatzen dizute!|Harrapatuta!
Baloi bat zuzenean dator zure aurpegira!|Saihestuta!
Txori bat oso azkar pasatzen da hegan…|Txoria ikusi duzu!
Pote baten etiketa txikia irakurri nahi duzu…|Fokatuta!
Mugitzen dela dirudien marrazki bat begiratzen duzu…|Zer arraroa!
Patio zaratatsuan, norbaitek zure izena esaten du…|E? Ni naiz!
Txirrin batek jotzen du zure eskuinean…|Burua biratzen dut!
Irratian zure abesti gogokoena dago…|Ezagutzen dut!
Abesbatzako irakasleak nota ematen du…|Laaaa!
Erritmo handiko abesti bat hasten da…|Txaloak!
Festan zure musika gogokoena jartzen dute…|Dantzara!
Pianoan partitura bat duzu aurrean…|Tlin tlon!
Txori bat entzun eta imitatu nahi duzu…|Fiuuu!
Norbaitek atzetik hitz egiten dizu…|Nire ama da!
Zure lagunak nota desafinatu bat abesten du…|Ui, desafinatuta!
Okindegi baten aurretik pasatzen zara…|Mmmm, zer usaina!
Gozoki bat dastatzen duzu…|Gozoa!
Piper min bat jaten duzu jakin gabe…|MIN EMATEN DU!
Limoi bat zurrupatzen duzu…|Zer garratza!
Eskua ur izoztuan sartzen duzu…|Zer hotza!
Hatzak zuhaitz baten azalean pasatzen dituzu…|Zimurra!
Eltxo batek besoan ziztatzen zaitu…|Zer azkura!
Begiak itxi eta sudurra ukitzen duzu…|Asmatu dut!
Zure amonarenaren antzeko kolonia bat usaintzen duzu…|Zer oroitzapena!
Oilo-ipurdia jartzen dizun abesti bat entzuten da…|Zirrara!
Sukaldera joan nahi duzu…|Pauso bat, beste pauso bat!
Baloia atearen aurrean dago…|GOLA!
Bidearen erdian putzu bat dago…|Salto!
Irakasleak A letra idazteko eskatzen dizu…|A!
Mahai gainean arkatz bat dago…|Hartuta!
Aurten lehen aldiz igotzen zara bizikletara…|Oraindik badakit!
Paperezko hegazkin bat tolestu duzu…|Hegan!
Gorputz-hezkuntzako irakasleak dio: hanka batean!|Eusten diot!
Igerilekura salto egiten duzu…|Igerira!
Zure laguna etxera doa…|Agur!
Korrika zoaz autobusa hartzeko…|Pun pun pun!
Zure ohean lo zaude…|Arnasa hartu, bota…
Denbora luzea daramazu eserita mugitu gabe…|Haaaa… hasperena!
Ogi-ahokada bat mastekatu duzu…|Glup!
Ordu asko pasatu dira bazkalorduaz geroztik…|Zer gosea!
Asko jolastu duzu eguzkitan…|Ura, mesedez!
Udan bero handia egiten du…|Izerdia!
Gaua iristen da…|Zer logura…
Iratzargailuak jotzen du!|Egun on!
Denbora daramazu jan gabe eta tripak…|GRRRR!
Ez dituzu etxeko giltzak aurkitzen…|Berokian zeuden!
Irakasleak ingelesezko hitz berri bat esaten du…|Apple! Ikasita!
Gogoratzeko telefono-zenbaki bat esaten dizute…|Errepikatu, errepikatu!
Lagunek joko berri bat azaltzen dizute…|Ulertu dut!
Amets oso arraro batetik esnatzen zara…|Zer amestu dut?
Abesti baten hasiera entzuten duzu…|Eta badakizu nola jarraitzen duen!
Leku ezagun batean irekitzen dituzu begiak…|Nire gela!
Mahai gainean gozoki batzuk daude…|1, 2, 3… 10!
3 kromo dituzu eta beste 4 ematen dizkizute…|7!
Noiz den zure urtebetetzea galdetzen dizute…|Gogoratzen dut!
Argia itzali eta zarata bat entzuten duzu…|Zer beldurra!
Bildutako opari bat ematen dizute…|Zer ilusioa!
Izozki bat edo gaileta bat aukera dezakezu…|Hau!
Denek nahi dute txirrista eta ilara dago…|Nire txanda itxaroten dut
Gelako guztien aurrean irristatzen zara…|Zer lotsa!
Urduri zaude eta hiru aldiz arnasa sakon hartzen duzu…|Lasai…
Bidaia baten ondoren zure familia ikusten duzu…|Besarkada!
Lagun batek txiste bat kontatzen du…|JA JA JA!
Bihar azterketa dago…|Tximeletak tripan!
Lagun bat negarrez ikusten duzu…|Gaixoa, lagunduko diot
Hiru baloi dituzu eskuetan…|Malabarak!
Gitarra hartu eta abesten duzu…|Jo eta abestu batera!
Turista batek zerbait galdetzen dizu ingelesez…|Hello!
Antzokian esaten dizute: inprobisatu istorio bat!|Bazen behin…
Buru-hausgarriari pieza bat falta zaio…|Hemen doa!
Zure txakurra marraztu nahi duzu hura ikusi gabe…|Eginda!
Aurkariak zaldia mugitzen du…|Xake!
Abesbatzak isilik itxaroten du…|Eta… 1, 2, 3, 4!
Leihotik begira zaude ezer egin gabe…|Mila gauza imajinatzen dituzu
Zergatik pentsatzen duzun pentsatzen duzuna galdetzen diozu zeure buruari…|Hmm…`};

const TP={
gl:{sens:"Leva o aviso desde o corpo",inter:"Fai de ponte entre neuronas",motor:"Dálle a orde ao músculo",tronco:"Funcións automáticas: sen pensar",tal:"A porta: reparte a información",gang:"A luz convértese en sinais",cv:"Aquí recoñeces o que ves",ca:"Aquí recoñeces o que oes",cs:"Aquí sentes o tacto",cm:"Prepara o movemento",pref:"Pensa e decide",par:"Calcula onde está cada cousa",amig:"Emocións: medo, alegría…",hipo:"Garda e busca recordos",hipot:"Controla fame, sede e temperatura",cereb:"Afina e coordina",olf:"Recibe os cheiros",ins:"Sente o corpo por dentro",bg:"Arranca e frea accións",facial:"Move a cara",vago:"Une o cerebro cos órganos",simp:"Modo acción: acelera!",para:"Modo calma: relaxa",coc:"O son convértese en sinais",dopa:"Recompensa: que gusto!",lang:"Entende e crea palabras",fus:"Recoñece caras"},
es:{sens:"Lleva el aviso desde el cuerpo",inter:"Hace de puente entre neuronas",motor:"Da la orden al músculo",tronco:"Funciones automáticas: sin pensar",tal:"La puerta: reparte la información",gang:"La luz se convierte en señales",cv:"Aquí reconoces lo que ves",ca:"Aquí reconoces lo que oyes",cs:"Aquí sientes el tacto",cm:"Prepara el movimiento",pref:"Piensa y decide",par:"Calcula dónde está cada cosa",amig:"Emociones: miedo, alegría…",hipo:"Guarda y busca recuerdos",hipot:"Controla hambre, sed y temperatura",cereb:"Afina y coordina",olf:"Recibe los olores",ins:"Siente el cuerpo por dentro",bg:"Arranca y frena acciones",facial:"Mueve la cara",vago:"Une el cerebro con los órganos",simp:"Modo acción: ¡acelera!",para:"Modo calma: relaja",coc:"El sonido se convierte en señales",dopa:"Recompensa: ¡qué gusto!",lang:"Entiende y crea palabras",fus:"Reconoce caras"},
ca:{sens:"Porta l'avís des del cos",inter:"Fa de pont entre neurones",motor:"Dona l'ordre al múscul",tronco:"Funcions automàtiques: sense pensar",tal:"La porta: reparteix la informació",gang:"La llum es converteix en senyals",cv:"Aquí reconeixes el que veus",ca:"Aquí reconeixes el que sents",cs:"Aquí notes el tacte",cm:"Prepara el moviment",pref:"Pensa i decideix",par:"Calcula on és cada cosa",amig:"Emocions: por, alegria…",hipo:"Guarda i busca records",hipot:"Controla gana, set i temperatura",cereb:"Afina i coordina",olf:"Rep les olors",ins:"Sent el cos per dins",bg:"Engega i frena accions",facial:"Mou la cara",vago:"Uneix el cervell amb els òrgans",simp:"Mode acció: accelera!",para:"Mode calma: relaxa",coc:"El so es converteix en senyals",dopa:"Recompensa: quin gust!",lang:"Entén i crea paraules",fus:"Reconeix cares"},
eu:{sens:"Gorputzetik dakar abisua",inter:"Neuronen arteko zubia da",motor:"Muskuluari agindua ematen dio",tronco:"Funtzio automatikoak: pentsatu gabe",tal:"Atea: informazioa banatzen du",gang:"Argia seinale bihurtzen da",cv:"Hemen ikusten duzuna ezagutzen duzu",ca:"Hemen entzuten duzuna ezagutzen duzu",cs:"Hemen ukimena sentitzen duzu",cm:"Mugimendua prestatzen du",pref:"Pentsatu eta erabakitzen du",par:"Gauza bakoitza non dagoen kalkulatzen du",amig:"Emozioak: beldurra, poza…",hipo:"Oroitzapenak gorde eta bilatzen ditu",hipot:"Gosea, egarria eta tenperatura kontrolatzen ditu",cereb:"Doitu eta koordinatzen du",olf:"Usainak jasotzen ditu",ins:"Gorputza barrutik sentitzen du",bg:"Ekintzak abiarazi eta gelditzen ditu",facial:"Aurpegia mugitzen du",vago:"Garuna organoekin lotzen du",simp:"Ekintza modua: azkartu!",para:"Lasaitasun modua: lasaitu",coc:"Soinua seinale bihurtzen da",dopa:"Saria: zer gustura!",lang:"Hitzak ulertu eta sortzen ditu",fus:"Aurpegiak ezagutzen ditu"}};

const TAPK={gl:"toca para seguir",es:"toca para seguir",ca:"toca per seguir",eu:"ukitu jarraitzeko"};

const ICO={
hammer:["eeeee..","eeeee..","..n....","..n....","..n....","..n....","..n...."],
pin:["..eee..","..eee..","...e...","...e...","...e...","...w...","......."],
pan:[".......","r.r.r..",".r.r...","eeeee..","eeeeenn",".eee...","......."],
fly:[".c...c.","..c.c..","...e...","..eee..","...e...",".......","......."],
dust:["e..e..e",".......","..e..e.","e......","...e..e",".e.....","....e.."],
drop:["...b...","..bbb..",".bbbbb.",".bbwbb.",".bbbbb.","..bbb..","......."],
sun:["y..y..y",".yyyyy.",".yyyyy.","yyyyyyy",".yyyyy.",".yyyyy.","y..y..y"],
snow:["w..w..w",".w.w.w.","..www..","wwwwwww","..www..",".w.w.w.","w..w..w"],
rock:[".......",".......","..eee..",".eeeee.","eeeeeee","eeeeeee","......."],
bang:["y..o..y",".yoooy.","ooyyyoo",".oyyyo.","ooyyyoo",".yoooy.","y..o..y"],
heart:[".......",".rr.rr.","rrrrrrr","rrrrrrr",".rrrrr.","..rrr..","...r..."],
feather:[".....wc","....wwc","...ww..","..ww...",".ww....","e......","......."],
speech:["wwwwwww","wkwkwkw","wwwwwww","..ww...",".w.....",".......","......."],
toy:["n.....n","nnnnnnn","nknnnkn","nnnmnnn",".nnnnn.","nnnnnnn","n.....n"],
tv:["..e.e..","...e...","eeeeeee","ebbbbbe","ebcbbbe","eeeeeee","e.....e"],
party:["r..y..g",".b...p.","y..r..c","..g..y.","p..c..r",".y..b..","g..p..y"],
tooth:["wwwwwww","wwwwwww","wwwwwww","wwwwwww","ww...ww","ww...ww","w.....w"],
fish:[".......","g.ggg..","gggkgg.","ggggggg","g.ggg..","...g.g.","..g.g.."],
apple:["...n...","...gg..",".rr.rr.","rrrrrrr","rrrrwrr",".rrrrr.","..r.r.."],
ball:["..www..",".wkwww.","wwwwkww","wkwwwww","wwwkwww",".wwwkw.","..www.."],
book:[".......","bbbbbbb","bwwbwwb","bwwbwwb","bwwbwwb","bbbbbbb","......."],
moon:["..yyy..",".yy....","yy.....","yy.....","yy.....",".yy....","..yyy.."],
bird:[".......",".......","y.....y",".y...y.","..yoy..","...y...","......."],
spiral:["vvvvvvv","v.....v","v.vvv.v","v.v.v.v","v.v...v","v.vvvvv","v......"],
bell:["...y...","..yyy..",".yyyyy.",".yyyyy.","yyyyyyy","...o...","......."],
note:["...cc..","...c.c.","...c..c","...c...",".ccc...","cccc...",".cc...."],
piano:["wkwkwkw","wkwkwkw","wkwkwkw","wwwwwww","wwwwwww","eeeeeee","......."],
bread:[".......",".nnnnn.","nmnmnmn","nnnnnnn","nnnnnnn",".nnnnn.","......."],
candy:[".......","p.rrr.p","pprwrpp","pprrrpp","p.rrr.p",".......","......."],
chili:["....g..","...gr..","...rr..","..rrr..",".rrr...","rrr....","r......"],
fire:["...o...","..oo...","..ooo.o",".oyooo.","oyyyoo.","oyyyyo.",".oyyo.."],
lemon:[".......","..yyy..",".yyyyy.","yyywyyy",".yyyyy.","..yyy..","......."],
mosquito:["e.....e",".e...e.","..eee..","eeeeeee","..eee..",".e...e.","e.....e"],
flower:["..p.p..",".ppypp.","..ppp..","...g...",".g.g...","..gg...","...g..."],
pencil:["......y",".....yy","....yy.","...yy..","..yy...",".mm....","e......"],
bike:[".......","....w..","...www.",".ww..w.","w..ww.w","w..ww.w",".ww..w."],
plane:["......w","....www","..wwww.","wwwww..","..www..","...ww..","....w.."],
keys:["..yyy..",".y...y.","..yyy..","...y...","...yy..","...y...","...yy.."],
phone:[".eeeee.",".ebbbe.",".ebbbe.",".ebbbe.",".ebbbe.",".eeeee.",".eewee."],
dice:["wwwwwww","wkwwwkw","wwwwwww","wwwkwww","wwwwwww","wkwwwkw","wwwwwww"],
house:["...r...","..rrr..",".rrrrr.","rrrrrrr",".wwwww.",".wbwnw.",".wwwnw."],
card:["ccccc..","cwwwc..","cwywc..","cwwwc..","cwwwc..","ccccc..","......."],
cake:["..y.y..","..w.w..","ppppppp","wwwwwww","ppppppp","nnnnnnn","......."],
gift:["..r.r..","...r...","cccrccc","cccrccc","rrrrrrr","cccrccc","cccrccc"],
puzzle:["..gg...","ggggg..","gggggg.",".gggggg","gggggg.","ggggg..","..g...."],
chess:["..ww...",".wwww..","wwkww..","...ww..","..www..",".wwwww.","wwwwwww"],
cloud:[".......","..www..",".wwwww.","wwwwwww","wwwwwww",".......","......."],
brain:[".ppppp.","pp.p.pp","ppp.ppp","pp.p.pp",".ppppp.","...pp..","......."],
star:["...y...","...y...","yyyyyyy",".yyyyy.","..yyy..",".yy.yy.","y.....y"]};

/* ---------- XEFES ---------- */
const BOSS={
gl:["Mega-AChE|Unha encima xigante que devora acetilcolina.","Botox|A toxina botulínica impide soltar acetilcolina: a cara non se move.","Escintileo|Unha luz cegadora que satura os fotorreceptores.","Acúfeno|Un pitido fantasma que tapa os sons de verdade.","Lidocaína|Anestésico que bloquea os canais de Na⁺: adeus sensacións.","Curare|Veleno de frechas que bloquea os receptores do músculo.","Adenosina|Acumúlase co cansazo e dá sono. A cafeína bloquéaa.","Cortisol|O estrés moi longo dificulta gardar recordos.","Alarma falsa|A amígdala dispara medo sen motivo.","Distracción|Mil estímulos á vez: a atención é limitada."],
es:["Mega-AChE|Una enzima gigante que devora acetilcolina.","Botox|La toxina botulínica impide soltar acetilcolina: la cara no se mueve.","Destello|Una luz cegadora que satura los fotorreceptores.","Acúfeno|Un pitido fantasma que tapa los sonidos de verdad.","Lidocaína|Anestésico que bloquea los canales de Na⁺: adiós sensaciones.","Curare|Veneno de flechas que bloquea los receptores del músculo.","Adenosina|Se acumula con el cansancio y da sueño. La cafeína la bloquea.","Cortisol|El estrés muy largo dificulta guardar recuerdos.","Falsa alarma|La amígdala dispara miedo sin motivo.","Distracción|Mil estímulos a la vez: la atención es limitada."],
ca:["Mega-AChE|Un enzim gegant que devora acetilcolina.","Botox|La toxina botulínica impedeix alliberar acetilcolina: la cara no es mou.","Llampec|Una llum enlluernadora que satura els fotoreceptors.","Acúfen|Un xiulet fantasma que tapa els sons de veritat.","Lidocaïna|Anestèsic que bloqueja els canals de Na⁺: adeu sensacions.","Curare|Verí de fletxes que bloqueja els receptors del múscul.","Adenosina|S'acumula amb el cansament i fa son. La cafeïna la bloqueja.","Cortisol|L'estrès molt llarg dificulta guardar records.","Falsa alarma|L'amígdala dispara por sense motiu.","Distracció|Mil estímuls alhora: l'atenció és limitada."],
eu:["Mega-AChE|Azetilkolina irensten duen entzima erraldoia.","Botox|Toxina botulinikoak azetilkolina askatzea eragozten du: aurpegia ez da mugitzen.","Distira|Fotohartzaileak asetzen dituen argi itsugarria.","Tinnitusa|Benetako soinuak estaltzen dituen txistu mamua.","Lidokaina|Na⁺ kanalak blokeatzen dituen anestesikoa: agur sentsazioak.","Kurarea|Muskuluaren hartzaileak blokeatzen dituen gezi-pozoia.","Adenosina|Nekearekin metatzen da eta logura ematen du. Kafeinak blokeatzen du.","Kortisola|Estres luzeak oroitzapenak gordetzea zailtzen du.","Alarma faltsua|Amigdalak beldurra pizten du arrazoirik gabe.","Distrakzioa|Mila estimulu batera: arreta mugatua da."]};
const BOSSK={gl:"XEFE FINAL",es:"JEFE FINAL",ca:"CAP FINAL",eu:"AZKEN ETSAIA"};
