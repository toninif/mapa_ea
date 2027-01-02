/* ============ FAMILIAS ============
   De dónde salen: El Silmarillion publicado, El Hobbit y El Señor de los Anillos con sus apéndices. Cuando Tolkien dejó más de una versión, manda la del libro publicado y la ficha lo aclara.
   Los pocos eslabones que esos libros no nombran vienen de textos póstumos, y también lo dicen en su ficha.

   Cada familia empieza con #
   # id|pueblo|color|nombre|de quiénes son|apellido
   Y sigue una persona por línea
   id|nombres|padres|desde|pareja|nota

   nombres   separados por /. Se muestra el primero que ya se conoce
   padres    padre+madre. El primero es la rama de la que cuelga en el árbol general
             ~id es descendiente o pariente sin que el libro diga los pasos del medio. ~ solo, pariente de la casa
   desde     en qué capítulo se conoce a esta persona y su lugar en la familia, para no adelantar nada:
             s5 El Silmarillion, capítulo 5 · h3 El Hobbit, capítulo 3 · a2-8 El Señor de los Anillos, libro II, capítulo 8 · aA apéndices
             lo que pasa dentro de un capítulo se anota en el siguiente. Un libro sin marca: esa persona solo está en el árbol completo
   Nombres, parejas, casas y notas pueden llevar su propia marca con @, por ejemplo Thingol@s4
   .id       de paso: si hay tres o más seguidos se pliegan en «12 en el medio»
   =id       solo aparece al lado de su pareja, no abre rama propia */
const PUEBLOS={
ainur:['Ainur','Nacidos del pensamiento de Ilúvatar','s0'],
elfos:['Elfos','Los Primeros Nacidos','s0'],
hombres:['Hombres','Los Nacidos Después','s0'],
enanos:['Enanos','Los hizo Aulë e Ilúvatar les dio vida','s2'],
hobbits:['Hobbits','Parientes de los Hombres','']};

const FAMILIAS=`
# valar|ainur|t|Valar y Maiar|Ainur que entraron en el mundo
manwe|Manwë||s0|varda
=varda|Varda/Elbereth||s0
melkor|Morgoth@s9/Melkor||s0||Hermano de Manwë en el pensamiento de Ilúvatar. Ya no se lo cuenta entre los Valar.
ulmo|Ulmo||s0
aule|Aulë||s0|yavanna
=yavanna|Yavanna||s0
orome|Oromë||s0|vana
=vana|Vána||s0
mandos|Mandos/Námo||s0|vaire
=vaire|Vairë||s0
lorien|Lórien/Irmo||s0|este
=este|Estë||s0
nienna|Nienna||s0
tulkas|Tulkas||s0|nessa
=nessa|Nessa||s0
melian|Melian||s0 aA||Es una Maia, del pueblo de los Valar pero de menor rango.
osse|Ossë||s0|uinen|Es un Maia, del pueblo de los Valar pero de menor rango.
=uinen|Uinen||s0||Es una Maia, del pueblo de los Valar pero de menor rango.

# vanyar|elfos|t|Casa de Ingwë|Vanyar
ingwe|Ingwë||s3
indis|Indis|~ingwe|s5||Parienta cercana de Ingwë. El Silmarillion no dice más. En otros textos es su hermana, su hija o su sobrina.

# finwe|elfos|8|Casa de Finwë@s3/Altos Elfos|Noldor
finwe|Finwë||s3|miriel@s5,indis@s5
=miriel|Míriel/Serindë||s5
feanor:2|Fëanor/Curufinwë|finwe+miriel|s5|nerdanel
=nerdanel|Nerdanel||s6||Hija de Mahtan, un gran herrero de los Noldor.
maedhros|Maedhros|feanor+nerdanel|s5
maglor|Maglor|feanor+nerdanel|s5
celegorm|Celegorm|feanor+nerdanel|s5
caranthir|Caranthir|feanor+nerdanel|s5
curufin|Curufin|feanor+nerdanel|s5
celebrimbor|Celebrimbor|curufin|s20||Así está en El Silmarillion publicado. En otros apuntes Tolkien le dio otro origen.
amrod|Amrod|feanor+nerdanel|s5
amras|Amras|feanor+nerdanel|s5
fingolfin:0|Fingolfin|finwe+indis|s5
fingon|Fingon|fingolfin|s5
gilgalad|Gil-galad/Ereinion|fingon|s19||Así está en El Silmarillion publicado. En sus últimos apuntes Tolkien lo hizo hijo de Orodreth.
turgon|Turgon|fingolfin|s5 aA|elenwe
=elenwe|Elenwë||s9
idril|Idril/Celebrindal|turgon+elenwe|s15 aA|tuor@s24 aA
aredhel|Aredhel|fingolfin|s5|eol@s17
maeglin|Maeglin|aredhel+eol|s17
finarfin:1|Finarfin|finwe+indis|s5|earwen
finrod|Finrod/Felagund@s14|finarfin+earwen|s5
orodreth|Orodreth|finarfin+earwen|s5||Así está en El Silmarillion publicado. En sus últimos apuntes Tolkien lo bajó una generación.
finduilas|Finduilas|orodreth|s21
angrod|Angrod|finarfin+earwen|s5
aegnor|Aegnor|finarfin+earwen|s5
galadriel|Galadriel|finarfin+earwen|s5 a2-8|celeborn
celebrian|Celebrían|galadriel+celeborn|a2-8|elrond

# elwe|elfos|3|Casa de Elwë y Olwë@s3/Casa de Thingol|Teleri y Sindar
elwe|Thingol@s4 a1-12/Elwë||s3 a1-12|melian@s4 aA
luthien|Lúthien/Tinúviel|elwe+melian|s10 a1-12|beren@s20 a1-12
dior|Dior|luthien+beren|s21 a1-12|nimloth
=nimloth|Nimloth||s23||Parienta de Celeborn. No es el árbol del mismo nombre.
elured|Eluréd|dior+nimloth|s23
elurin|Elurín|dior+nimloth|s23
elwing|Elwing|dior+nimloth|s23 a1-12|earendil@s24 a1-12
celeborn|Celeborn|~|s14 a2-8||Pariente de Thingol. De su origen exacto Tolkien dejó varias versiones.
eol|Eöl|~|s17||Pariente de Thingol.
olwe|Olwë||s3
earwen|Eärwen|olwe|s5

# nandor|elfos|4|Casa de Lenwë|Nandor y Elfos Verdes
lenwe|Lenwë||s3
denethorn|Denethor|lenwe|s10||No es el Denethor de El Señor de los Anillos.

# medio|elfos|8|Casa de Eärendil|Medio Elfos
earendil|Eärendil|tuor+idril|s24 a1-12
elros|Elros/Tar-Minyatur@s25 aA|earendil+elwing|s24 aA
elrond|Elrond|earendil+elwing|s24 a2-2
elladan|Elladan|elrond+celebrian|a2-2
elrohir|Elrohir|elrond+celebrian|a2-2
arwen|Arwen/Undómiel|elrond+celebrian|a2-2|aragorn@a6-6

# bosque|elfos|4|Casa de Thranduil|Bosque Negro
thranduil|Thranduil||a2-2
legolas|Legolas|thranduil|a2-2

# beor|hombres|6|Casa de Bëor@s17/Casa de Barahir|Primera casa de los Edain
beor|Bëor/Balan||s17
baran|Baran|beor|s17
boron|Boron|baran|s17
boromirl|Boromir|boron|s17||Señor de Ladros. No es el Boromir de El Señor de los Anillos.
bregor|Bregor|boromirl|s17
bregolas|Bregolas|bregor|s18
baragund|Baragund|bregolas|s18
morwen|Morwen/Eledhwen|baragund|s18|hurin@s20
belegund|Belegund|bregolas|s18
rian|Rían|belegund|s18|huor@s20
barahir|Barahir|bregor|s18 a1-12|emeldir
=emeldir|Emeldir||s18
beren|Beren/Erchamion@s21|barahir+emeldir|s18 a1-12
bereg|Bereg|~beor|s17||De la casa de Bëor. El libro no dice de quién era hijo.

# haleth|hombres|6|Casa de Haleth|Segunda casa de los Edain
haldad|Haldad||s17
haleth|Haleth|haldad|s17
haldar|Haldar|haldad|s17
haldan|Haldan|haldar|s17
halmir|Halmir|haldan|s18
haldir|Haldir|halmir|s18|gloredhel
handir|Handir|haldir+gloredhel|s21
brandir|Brandir|handir|s21
hareth|Hareth|halmir|s18|galdor

# hador|hombres|6|Casa de Hador|Tercera casa de los Edain
marach|Marach||s17
malach|Malach/Aradan|marach|s17
magor|Magor|malach|s17
hathol|Hathol|magor|s17
hador|Hador/Lórindol|hathol|s17
gloredhel|Glóredhel|hador|s18
galdor|Galdor|hador|s18
hurin|Húrin/Thalion|galdor+hareth|s18
turin|Túrin|hurin+morwen|s21
lalaith|Lalaith/Urwen|hurin+morwen|s21
nienor|Nienor|hurin+morwen|s21
huor|Huor|galdor+hareth|s18 aA
tuor|Tuor|huor+rian|s23 aA
gundor|Gundor|hador|s18
imlach|Imlach|marach|s17
amlach|Amlach|imlach|s17

# orientales|hombres|6|Casas de Bór y Ulfang|Orientales
bor|Bór||s19
borlad|Borlad|bor|s19
borlach|Borlach|bor|s19
borthand|Borthand|bor|s19
ulfang|Ulfang||s19
ulfast|Ulfast|ulfang|s19
ulwarth|Ulwarth|ulfang|s19
uldor|Uldor|ulfang|s19

# numenor|hombres|0|Reyes de Númenor@s25 aA/Casa de Elendil|Línea de Elros y Señores de Andúnië
.vardamir|Vardamir|elros|aA
.tamandil|Tar-Amandil|vardamir|aA
telendil|Tar-Elendil|tamandil|s25 aA
silmarien|Silmariën|telendil|s25 aA
valandila|Valandil|silmarien|s25 aA||Primer Señor de Andúnië. Hay otro Valandil, mucho después.
amandil|Amandil|~valandila|s25 aA||Último Señor de Andúnië.
elendil|Elendil|amandil|s25 a1-2
meneldur|Tar-Meneldur|telendil|aA
.aldarion|Tar-Aldarion|meneldur|aA
.ancalime|Tar-Ancalimë|aldarion|aA||Primera reina de Númenor.
.tanarion|Tar-Anárion|ancalime|aA
surion|Tar-Súrion|tanarion|aA
telperien|Tar-Telperiën|surion|aA||Reina de Númenor. No tuvo hijos y la siguió su sobrino.
isilmo|Isilmo|surion|aA||Los apéndices no lo nombran. El nombre viene de los Cuentos inconclusos.
.minastir|Tar-Minastir|isilmo|aA||Sobrino de la reina Tar-Telperiën.
.ciryatan|Tar-Ciryatan|minastir|s25 aA
.atanamir|Tar-Atanamir|ciryatan|s25 aA
.ancalimon|Tar-Ancalimon|atanamir|s25 aA
.telemmaite|Tar-Telemmaitë|ancalimon|aA
.vanimelde|Tar-Vanimeldë|telemmaite|aA||Reina de Númenor.
.alcarin|Tar-Alcarin|vanimelde|aA
.tcalmacil|Tar-Calmacil|alcarin|aA
.ardamin|Tar-Ardamin|tcalmacil|aA
.adunakhor|Ar-Adûnakhôr|ardamin|s25 aA
.zimrathon|Ar-Zimrathôn|adunakhor|aA
.sakalthor|Ar-Sakalthôr|zimrathon|aA
gimilzor|Ar-Gimilzôr|sakalthor|s25 aA|inzilbeth
=inzilbeth|Inzilbêth||s25||De la familia de los Señores de Andúnië.
palantir|Tar-Palantir/Ar-Inziladûn|gimilzor+inzilbeth|s25 aA
tmiriel|Tar-Míriel|palantir|s25 aA
gimilkhad|Gimilkhâd|gimilzor+inzilbeth|s25 aA
pharazon|Ar-Pharazôn|gimilkhad|s25 aA|tmiriel@s26 aA

# arnor|hombres|0|Casa de Isildur|Reyes de Arnor y Montaraces
isildur|Isildur|elendil|s25 a1-2
valandil|Valandil|isildur|s26 a2-3
.eldacara|Eldacar|valandil|aA
.arantar|Arantar|eldacara|aA
.tarcil|Tarcil|arantar|aA
.tarondora|Tarondor|tarcil|aA
.valandur|Valandur|tarondora|aA
.elendur|Elendur|valandur|aA
.earendur|Eärendur|elendur|aA||Último rey de Arnor antes de que el reino se dividiera.
.amlaith|Amlaith|earendur|aA||Primer rey de Arthedain.
.beleg|Beleg|amlaith|aA
.mallor|Mallor|beleg|aA
.celepharn|Celepharn|mallor|aA
.celebrindor|Celebrindor|celepharn|aA
.malvegil|Malvegil|celebrindor|aA
.argeleb1|Argeleb I|malvegil|aA
.arveleg1|Arveleg I|argeleb1|aA
.araphor|Araphor|arveleg1|aA
.argeleb2|Argeleb II|araphor|aA
.arvegil|Arvegil|argeleb2|aA
.arveleg2|Arveleg II|arvegil|aA
.araval|Araval|arveleg2|aA
.araphant|Araphant|araval|aA
arvedui|Arvedui|araphant|aA|firiel|Último rey de Arthedain.
.aranarth|Aranarth|arvedui+firiel|aA||Primer capitán de los Montaraces.
.arahael|Arahael|aranarth|aA
.aranuir|Aranuir|arahael|aA
.aravir|Aravir|aranuir|aA
.aragorn1|Aragorn I|aravir|aA
.araglas|Araglas|aragorn1|aA
.arahad1|Arahad I|araglas|aA
.aragost|Aragost|arahad1|aA
.aravorn|Aravorn|aragost|aA
.arahad2|Arahad II|aravorn|aA
.arassuil|Arassuil|arahad2|aA
.arathorn1|Arathorn I|arassuil|aA
.argonui|Argonui|arathorn1|aA
.arador|Arador|argonui|aA
arathorn2|Arathorn II|arador|a2-3|gilraen
=gilraen|Gilraen||aA
aragorn|Aragorn/Elessar@aA|arathorn2+gilraen|a2-3
eldarion|Eldarion|aragorn+arwen|aA||También tuvieron hijas, que el libro no nombra.

# gondor|hombres|0|Casa de Anárion|Reyes de Gondor
anarion|Anárion|elendil|s25 a2-2
meneldil|Meneldil|anarion|s26 a2-3
.cemendur|Cemendur|meneldil|aA
.earendilg|Eärendil|cemendur|aA||Rey de Gondor. No es el padre de Elrond.
.anardil|Anardil|earendilg|aA
.ostoher|Ostoher|anardil|aA
.romendacil1|Rómendacil I/Tarostar|ostoher|aA
.turambarg|Turambar|romendacil1|aA
.atanatar1|Atanatar I|turambarg|aA
siriondil|Siriondil|atanatar1|aA
tarannon|Tarannon/Falastur|siriondil|aA||No tuvo hijos y lo siguió su sobrino.
tarciryan|Tarciryan|siriondil|aA
.earnil1|Eärnil I|tarciryan|aA||Sobrino del rey Tarannon.
.ciryandil|Ciryandil|earnil1|aA
.hyarmendacil1|Hyarmendacil I/Ciryaher|ciryandil|aA
atanatar2|Atanatar II/Alcarin|hyarmendacil1|aA
narmacil1|Narmacil I|atanatar2|aA||No tuvo hijos y lo siguió su hermano.
calmacil|Calmacil|atanatar2|aA
romendacil2|Rómendacil II/Minalcar|calmacil|aA
valacar|Valacar|romendacil2|aA|vidumavi
=vidumavi|Vidumavi||aA||Hija de Vidugavia, un príncipe de Rhovanion.
eldacarg|Eldacar/Vinitharya|valacar+vidumavi|aA
ornendil|Ornendil|eldacarg|aA
aldamir|Aldamir|eldacarg|aA
.hyarmendacil2|Hyarmendacil II/Vinyarion|aldamir|aA
minardil|Minardil|hyarmendacil2|aA
telemnar|Telemnar|minardil|aA||Lo siguió su sobrino.
minastan|Minastan|minardil|aA
.tarondorg|Tarondor|minastan|aA||Sobrino del rey Telemnar.
telumehtar|Telumehtar/Umbardacil|tarondorg|aA
narmacil2|Narmacil II|telumehtar|aA
.calimehtar|Calimehtar|narmacil2|aA
ondoher|Ondoher|calimehtar|aA
artamir|Artamir|ondoher|aA
faramiro|Faramir|ondoher|aA||Príncipe de Gondor. No es el Faramir de la Guerra del Anillo.
firiel|Fíriel|ondoher|aA
arciryas|Arciryas|telumehtar|aA
.calimmacil|Calimmacil|arciryas|aA
.siriondil2|Siriondil|calimmacil|aA
earnil2|Eärnil II|siriondil2|aA
earnur|Eärnur|earnil2|aA||Último rey de la línea de Anárion.
calimehtarp|Calimehtar|calmacil|aA
castamir|Castamir|~calimehtarp|aA||Nieto de Calimehtar. El libro no nombra a su padre.

# senescales|hombres|0|Casa de Húrin|Senescales de Gondor
hurine|Húrin de Emyn Arnen||aA
pelendur|Pelendur|~hurine|aA
.vorondil|Vorondil|pelendur|aA
.mardil|Mardil/Voronwë|vorondil|aA||Primer Senescal Regente.
.eradan|Eradan|mardil|aA
.herion|Herion|eradan|aA
.belegorn|Belegorn|herion|aA
.hurin1|Húrin I|belegorn|aA
.turin1|Túrin I|hurin1|aA
.hadors|Hador|turin1|aA
barahirs|Barahir|hadors|aA
diors|Dior|barahirs|aA||No tuvo hijos y lo siguió su sobrino.
rians|Rían|barahirs|aA||Los apéndices no la nombran. El dato viene de Los pueblos de la Tierra Media.
.denethor1|Denethor I|rians|aA||Sobrino de Dior según Los pueblos de la Tierra Media. Otro apunte lo hace su hijo.
.boromirs|Boromir|denethor1|aA
.cirion|Cirion|boromirs|aA
.hallas|Hallas|cirion|aA
.hurin2|Húrin II|hallas|aA
belecthor1|Belecthor I|hurin2|aA
orodreths|Orodreth|belecthor1|aA
.ecthelion1|Ecthelion I|orodreths|aA
morwens|Morwen|belecthor1|aA||Los apéndices no la nombran. El dato viene de Los pueblos de la Tierra Media.
.egalmoth|Egalmoth|~morwens|aA||Nieto de Morwen.
.berens|Beren|egalmoth|aA
.beregond|Beregond|berens|aA
.belecthor2|Belecthor II|beregond|aA
.thorondir|Thorondir|belecthor2|aA
.turin2|Túrin II|thorondir|aA
.turgons|Turgon|turin2|aA
ecthelion2|Ecthelion II|turgons|a5-2
denethor2|Denethor II|ecthelion2|a2-3|finduilasd
boromir|Boromir|denethor2+finduilasd|a2-3
faramir|Faramir|denethor2+finduilasd|a2-3|eowyn@a6-6
barahirf|Barahir|~faramir|aA||Nieto de Faramir.

# dolamroth|hombres|0|Casa de Dol Amroth|Príncipes de Dol Amroth
adrahil|Adrahil||a5-2
finduilasd|Finduilas|adrahil|a5-2
imrahil|Imrahil|adrahil|a5-2
lothiriel|Lothíriel|imrahil|aA|eomer

# rohan|hombres|6|Casa de Eorl|Reyes de Rohan
leod|Léod||aA
eorl|Eorl|leod|a3-3
brego|Brego|eorl|aA
baldor|Baldor|brego|aA
.aldor|Aldor|brego|aA
.frea|Fréa|aldor|aA
.freawine|Fréawine|frea|aA
.goldwine|Goldwine|freawine|aA
.deor|Déor|goldwine|aA
gram|Gram|deor|aA
helm|Helm/Manomartillo|gram|aA
halethr|Haleth|helm|aA
hama|Háma|helm|aA
hild|Hild|gram|aA
.frealaf|Fréaláf|hild|aA||Sobrino del rey Helm.
.brytta|Brytta|frealaf|aA
.walda|Walda|brytta|aA
.folca|Folca|walda|aA
folcwine|Folcwine|folca|aA
folcred|Folcred|folcwine|aA
fastred|Fastred|folcwine|aA
.fengel|Fengel|folcwine|aA
thengel|Thengel|fengel|a3-7|morwenl
=morwenl|Morwen de Lossarnach||aA
theoden|Théoden|thengel+morwenl|a3-7|elfhild
=elfhild|Elfhild||aA
theodred|Théodred|theoden+elfhild|a3-7
theodwyn|Théodwyn|thengel+morwenl|a3-7|eomund
=eomund|Éomund||a3-7||Descendía de Eofor, el hijo menor del rey Brego.@aA
eomer|Éomer|theodwyn+eomund|a3-7
elfwine|Elfwine|eomer+lothiriel|aA
eowyn|Éowyn|theodwyn+eomund|a3-7

# valle|hombres|0|Casa de Girion|Señores y reyes de Valle
girion|Girion||h15 aA
bardo|Bardo|~girion|h15 a2-2
bain|Bain|bardo|a2-2
brand|Brand|bain|a2-2
bardo2|Bardo II|brand|aA

# beorn|hombres|0|Casa de Beorn|Beórnidas
beorn|Beorn||a2-2
grimbeorn|Grimbeorn|beorn|a2-2

# durin|enanos|7|Casa de Durin|Barbiluengos
durin|Durin||s2 h3 a2-5||El mayor de los Siete Padres de los Enanos.
durin6|Durin VI|~durin|aA
.nain1|Náin I|durin6|aA
.thrain1|Thráin I|nain1|aA
.thorin1|Thorin I|thrain1|aA
.gloin1|Glóin|thorin1|aA
.oin1|Óin|gloin1|aA
nain2|Náin II|oin1|a2-3
dain1|Dáin I|nain2|h16 a2-3
thror|Thrór|dain1|h1 a2-3
thrain2|Thráin II|thror|h1 a2-3
thorin|Thorin II/Escudo de Roble|thrain2|h1 a2-3
frerin|Frerin|thrain2|aA
dis|Dís|thrain2|h10 aA
fili|Fíli|dis|h10 aA
kili|Kíli|dis|h10 aA
fror|Frór|dain1|aA
gror|Grór|dain1|h16 a2-3
nain3|Náin|gror|h16 a2-3
dain2|Dáin II/Pie de Hierro|nain3|h16 a2-2
thorin3|Thorin III|dain2|aA
borin|Borin|nain2|a2-3
farin|Farin|borin|a2-3
fundin|Fundin|farin|a2-3
balin|Balin|fundin|a2-2
dwalin|Dwalin|fundin|a2-3
groin|Gróin|farin|a2-3
oin|Óin|groin|a2-3
gloin|Glóin|groin|a2-2
gimli|Gimli|gloin|a2-2

# bolson|hobbits|1|Familia Bolsón|Hobbiton|Bolsón
balbo|Balbo||a1-1|berilia
=berilia|Berilia Boffin||a1-1
mungo|Mungo|balbo+berilia|a1-1
bungo|Bungo|mungo|h1 a1-1|belladonna
bilbo|Bilbo|bungo+belladonna|h1 a1-1
longo|Longo|mungo|a1-1|camelia
=camelia|Camelia Sacovilla||a1-1
otho|Otho Sacovilla-Bolsón|longo+camelia|a1-1|lobelia
=lobelia|Lobelia Ciñatiesa||a1-1
lotho|Lotho Sacovilla-Bolsón|otho+lobelia|a1-3
ponto|Ponto|balbo+berilia|a1-1
rosab|Rosa|ponto|a1-1|hildigrim
polo|Polo|ponto|a1-1
posco|Posco|polo|a1-1
ponto2|Ponto II|posco|a1-1
angelica|Angélica|ponto2|a1-1
largo|Largo|balbo+berilia|a1-1
fosco|Fosco|largo|a1-1
dora|Dora|fosco|a1-1
drogo|Drogo|fosco|a1-1|primula
frodo|Frodo|drogo+primula|a1-1
dudo|Dudo|fosco|a1-1
margaritab|Margarita|dudo|a1-1

# tuk|hobbits|1|Familia Tuk|Grandes Smials|Tuk
isengrim2|Isengrim II||a1-1
isumbras3|Isumbras III|isengrim2|a1-1
ferumbras2|Ferumbras II|isumbras3|a1-1
fortinbras1|Fortinbras I|ferumbras2|a1-1
gerontius|Viejo Tuk/Gerontius|fortinbras1|h1 a1-1|adamanta
=adamanta|Adamanta Redondo||a1-1
isengrim3|Isengrim III|gerontius+adamanta|a1-1
hildigard|Hildigard|gerontius+adamanta|a1-1
isumbras4|Isumbras IV|gerontius+adamanta|a1-1
fortinbras2|Fortinbras II|isumbras4|a1-1
ferumbras3|Ferumbras III|fortinbras2|a1-1
hildigrim|Hildigrim|gerontius+adamanta|a1-1
adalgrim|Adalgrim|hildigrim+rosab|a1-1
paladin|Paladin II|adalgrim|a1-1|eglantina
=eglantina|Eglantina||a1-1
perla|Perla|paladin+eglantina|a1-1
pimpinela|Pimpinela|paladin+eglantina|a1-1
pervinca|Pervinca|paladin+eglantina|a1-1
pippin|Pippin/Peregrin|paladin+eglantina|a1-1|diamante
=diamante|Diamante||aA
faramirt|Faramir|pippin+diamante|aA|rizos
esmeralda|Esmeralda|adalgrim|a1-1|saradoc
isembold|Isembold|gerontius+adamanta|a1-1
hildifons|Hildifons|gerontius+adamanta|a1-1
isembard|Isembard|gerontius+adamanta|a1-1
flambard|Flambard|isembard|a1-1
adelard|Adelard|flambard|a1-1
reginard|Reginard|adelard|a1-1
everard|Everard|adelard|a1-1
hildibrand|Hildibrand|gerontius+adamanta|a1-1
sigismond|Sigismond|hildibrand|a1-1
rosamunda|Rosamunda|sigismond|a1-1|odovacar
=odovacar|Odovacar Bolger||a1-1
fredegar|Gordo Bolger/Fredegar|rosamunda+odovacar|a1-1
estella|Estella Bolger|rosamunda+odovacar|a1-1|merry@aA
ferdinand|Ferdinand|sigismond|a1-1
ferdibrand|Ferdibrand|ferdinand|a1-1
belladonna|Belladonna|gerontius+adamanta|h1 a1-1
donnamira|Donnamira|gerontius+adamanta|a1-1|hugo
=hugo|Hugo Boffin||a1-1
mirabella|Mirabella|gerontius+adamanta|a1-1|gorbadoc
isengar|Isengar|gerontius+adamanta|a1-1
bandobras|Bandobras/Toro Bramador|isumbras3|a1-1

# brandigamo|hobbits|1|Familia Brandigamo|Los Gamos|Brandigamo
gorhendad|Gorhendad Gamoviejo||a1-1||Cruzó el río y fundó la familia en Los Gamos.
gormadoc|Gormadoc|~gorhendad|a1-1|malva
=malva|Malva Cabezón||a1-1
madoc|Madoc|gormadoc+malva|a1-1|hanna
=hanna|Hanna Valeoro||a1-1
marmadoc|Marmadoc|madoc+hanna|a1-1|adaldrida
=adaldrida|Adaldrida Bolger||a1-1
gorbadoc|Gorbadoc|marmadoc+adaldrida|a1-1
rorimac|Viejo Rory/Rorimac|gorbadoc+mirabella|a1-1|menegilda
=menegilda|Menegilda Ororo||a1-1
saradoc|Saradoc|rorimac+menegilda|a1-1
merry|Merry/Meriadoc|saradoc+esmeralda|a1-1
merimac|Merimac|rorimac+menegilda|a1-1
berilac|Berilac|merimac|a1-1
amaranta|Amaranta|gorbadoc+mirabella|a1-1
saradas|Saradas|gorbadoc+mirabella|a1-1
seredic|Seredic|saradas|a1-1|hilda
=hilda|Hilda Ciñatiesa||a1-1
doderic|Doderic|seredic+hilda|a1-1
ilberic|Ilberic|seredic+hilda|a1-1
celandina|Celandine|seredic+hilda|a1-1
dodinas|Dodinas|gorbadoc+mirabella|a1-1
asfodela|Asfodela|gorbadoc+mirabella|a1-1|rufus
=rufus|Rufus Madriguera||a1-1
milo|Milo Madriguera|asfodela+rufus|a1-1
dinodas|Dinodas|gorbadoc+mirabella|a1-1
primula|Prímula|gorbadoc+mirabella|a1-1
orgulas|Orgulas|marmadoc+adaldrida|a1-1
gorbulas|Gorbulas|orgulas|a1-1
marmadas|Marmadas|gorbulas|a1-1
merimas|Merimas|marmadas|a1-1
menta|Menta|marmadas|a1-1
melilot|Melilot|marmadas|a1-1
sadoc|Sadoc|gormadoc+malva|a1-1
salvia|Salvia|sadoc|a1-1
marroc|Marroc|gormadoc+malva|a1-1

# gamyi|hobbits|1|Familias Gamyi y Coto|Hobbiton y Delagua
hobson|Hobson Gamyi||a1-1
andisagaz|Andisagaz Gamyi|hobson|a1-1
hamfast|Hamfast Gamyi/El Tío|hobson|a1-1|campanilla
=campanilla|Campanilla Buenchico||a1-1
hamson|Hamson Gamyi|hamfast+campanilla|a1-1
halfred|Halfred Gamyi|hamfast+campanilla|a1-1
margaritag|Margarita Gamyi|hamfast+campanilla|a1-1
may|May Gamyi|hamfast+campanilla|a1-1
sam|Sam Gamyi/Samsagaz|hamfast+campanilla|a1-1|rosa@aA
elanor|Elanor|sam+rosa|aA|fastredh
=fastredh|Fastred||aA
frodog|Frodo|sam+rosa|aA
rosag|Rosa|sam+rosa|aA
merryg|Merry|sam+rosa|aA
pipping|Pippin|sam+rosa|aA
rizos|Rizos de Oro|sam+rosa|aA
hamfastg|Hamfast|sam+rosa|aA
margaritah|Margarita|sam+rosa|aA
primulag|Prímula|sam+rosa|aA
bilbog|Bilbo|sam+rosa|aA
rubi|Rubí|sam+rosa|aA
robin|Robin|sam+rosa|aA
tolmang|Tolman|sam+rosa|aA
calendula|Caléndula Gamyi|hamfast+campanilla|a1-1|tolman2@aA
tolman|Tolman Coto||a6-9
tolman2|Tolman Coto, hijo|tolman|a6-9
rosa|Rosa Coto|tolman|a6-9
wilcome|Wilcome Coto|tolman|a6-9
bowman|Bowman Coto|tolman|a6-9
carl|Carl Coto|tolman|a6-9`;

/* hermanos que el libro da como tales sin nombrar a sus padres */
const HERMANOS=['manwe melkor','mandos lorien nienna','yavanna vana','orome nessa','elwe olwe'];
/* para decir madre, hija o hermana en la ficha */
const ELLAS='varda yavanna vana vaire este nienna nessa melian uinen indis miriel nerdanel elenwe idril aredhel finduilas galadriel celebrian luthien nimloth elwing earwen arwen morwen rian emeldir haleth hareth gloredhel lalaith nienor silmarien ancalime telperien vanimelde inzilbeth tmiriel gilraen vidumavi firiel rians morwens finduilasd lothiriel hild morwenl elfhild theodwyn eowyn dis berilia belladonna camelia lobelia rosab angelica dora margaritab adamanta eglantina perla pimpinela pervinca diamante esmeralda rosamunda estella donnamira mirabella malva hanna adaldrida menegilda amaranta hilda celandina asfodela primula menta melilot salvia campanilla margaritag may calendula elanor rosag rizos margaritah primulag rubi rosa';
