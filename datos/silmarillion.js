/* ============ TERRENO ============
   Coordenadas propias de cada mapa (w × h). Todo es plano.
   tierra: costas · hielo · bosque: [puntos, paso, pino?] · rio: [ancho, puntos] · lago · sierra: [alto del pico, ancho, puntos]
   desde: número de capítulo a partir del cual se dibuja una isla */
const MAPAS={
A:{n:'Arda',w:1800,h:1130,
 tierra:[
 [[440,30],[425,120],[420,200],[426,300],[418,360],[432,405],[425,440],[408,480],[388,514],[408,548],[425,590],[440,680],[445,770],[425,860],[385,940],[320,1020],[240,1080],[170,1090],[120,1000],[85,850],[70,700],[65,550],[75,400],[110,250],[180,130],[260,60],[340,15],[400,0]],
 [[662,-60],[645,40],[655,110],[640,170],[668,226],[700,234],[662,250],[648,300],[660,350],[690,395],[700,432],[740,418],[768,440],[790,490],[830,520],[850,580],[835,650],[880,720],[930,790],[915,880],[980,960],[1010,1050],[1040,1200],[1040,3000],[4200,3000],[4200,-2000],[662,-2000]],
 [[466,505],[478,490],[490,508],[488,540],[474,552],[464,532]],
 [[722,468],[738,458],[744,470],[728,480]]],
 islas:[[11,[[540,210],[552,262],[536,330],[556,392],[540,452],[562,560],[545,620],[560,690],[542,752],[556,820]]]],
 extra:[[25,[[600,640],[612,625],[640,618],[632,640],[646,662],[622,656],[604,668],[612,650]]]],
 hielo:[[[425,-60],[440,60],[480,84],[540,62],[590,92],[655,80],[660,-60]]],
 bosque:[[[[1160,250],[1215,235],[1235,320],[1225,420],[1190,480],[1155,430],[1150,330]],17],[[[930,360],[990,330],[1010,420],[980,520],[920,560],[900,470]],19],[[[745,290],[790,280],[815,310],[795,345],[750,335]],13]],
 lago:[[[1275,480],[1310,425],[1400,402],[1480,415],[1532,440],[1528,500],[1470,545],[1380,560],[1300,535]]],
 rio:[[3,[[1105,215],[1100,330],[1115,430],[1142,540],[1130,640],[1080,710],[1010,780],[925,812]]],[2,[[735,215],[738,270],[748,340],[752,418]]],[2,[[840,230],[832,320],[828,420],[812,520]]]],
 sierra:[[24,14,[[385,90],[372,190],[380,290],[388,370],[376,440],[360,478]]],[24,14,[[360,552],[384,600],[398,680],[404,770],[385,850],[345,930]]],[26,26,[[690,85],[850,100],[1000,85],[1200,95],[1400,85],[1600,100]]],[20,10,[[880,150],[888,240],[872,330],[882,420],[868,490]]],[24,16,[[1045,170],[1060,270],[1050,380],[1062,480],[1040,560]]],[26,22,[[1600,250],[1640,340],[1610,440],[1640,540],[1610,640]]],[16,6,[[672,140],[690,200],[720,225],[765,205]]]]},
B:{n:'Beleriand',w:1800,h:1560,
 tierra:[
 [[430,-60],[400,30],[300,85],[200,105],[60,120],[14,175],[45,215],[62,258],[112,290],[148,376],[195,395],[240,413],[300,404],[368,392],[372,399],[300,424],[258,440],[262,462],[220,468],[215,492],[182,498],[130,555],[78,608],[118,640],[147,668],[132,720],[120,772],[142,768],[153,800],[145,885],[165,850],[187,848],[193,910],[204,925],[180,965],[260,935],[344,908],[335,935],[295,980],[340,1010],[395,1035],[430,1052],[467,1043],[475,1080],[475,1125],[498,1160],[498,1205],[480,1235],[485,1268],[503,1246],[580,1248],[650,1242],[738,1228],[782,1246],[800,1300],[831,1333],[800,1395],[757,1447],[740,1490],[712,1520],[690,1600],[690,3600],[4200,3600],[4200,-2400],[430,-2400]],
 [[434,1484],[448,1424],[500,1404],[540,1392],[583,1384],[560,1424],[512,1466],[470,1484]]],
 bosque:[[[[692,565],[728,537],[765,545],[785,590],[822,640],[838,690],[820,704],[765,686],[705,668],[680,635]],17],
  [[[880,572],[955,553],[1010,566],[1080,570],[1138,574],[1150,630],[1170,658],[1158,708],[1132,745],[1060,778],[960,800],[880,806],[812,806],[830,770],[862,742],[848,700],[850,662],[870,640]],19],
  [[[1216,625],[1262,606],[1282,622],[1272,655],[1226,656]],13],
  [[[900,1105],[980,1060],[1060,1030],[1130,1035],[1180,1060],[1290,1090],[1305,1140],[1330,1195],[1362,1260],[1330,1320],[1300,1390],[1295,1480],[1250,1580],[1100,1640],[830,1600],[830,1450],[890,1390],[890,1200]],23],
  [[[718,1010],[765,1000],[800,1020],[812,1060],[828,1098],[785,1092],[725,1070]],15],
  [[[605,1145],[680,1142],[660,1172],[610,1202],[566,1196]],14],
  [[[850,372],[960,345],[1105,330],[1205,342],[1250,370],[1230,420],[1160,445],[1040,440],[960,446],[890,455],[884,410]],18,1]],
 lago:[[[562,355],[600,334],[660,330],[655,346],[615,362],[580,362]],[[288,516],[340,502],[388,518],[340,526]],[[1580,574],[1600,540],[1650,510],[1630,548],[1602,566]],[[1116,384],[1130,377],[1142,384],[1129,391]],[[808,806],[824,796],[836,810],[820,824]],[[548,512],[562,506],[570,515],[556,522]]],
 rio:[[6,[[722,300],[745,335],[785,372],[768,415],[748,440],[738,480],[750,520],[775,550],[800,600],[832,650],[845,700],[862,742],[835,785],[822,815],[795,850],[780,880]]],
  [7,[[762,912],[755,945],[770,1000],[785,1060],[810,1108],[795,1150],[775,1180],[780,1244]]],
  [2,[[880,382],[830,375],[787,372]]],[2.5,[[833,508],[850,560],[858,600],[836,650]]],
  [3,[[1000,475],[1010,520],[1003,560],[1020,610],[1000,650],[965,680],[910,692],[880,712],[856,724]]],
  [3.5,[[1118,455],[1135,520],[1142,570],[1155,625],[1175,655],[1165,705],[1140,745],[1080,775],[1000,805],[900,815],[824,815]]],
  [2.5,[[1335,480],[1310,545],[1270,590],[1205,640],[1175,655]]],
  [3,[[1370,466],[1412,495],[1400,545],[1440,598]]],[3,[[1600,488],[1520,520],[1455,555],[1440,598]]],
  [6,[[1440,598],[1438,650],[1445,710],[1480,760],[1505,810],[1505,885],[1488,960],[1440,1010],[1415,1045],[1395,1100],[1376,1140],[1378,1250],[1385,1360],[1385,1400],[1330,1470],[1270,1510],[1250,1620]]],
  [2.5,[[1680,800],[1630,825],[1560,852],[1507,880]]],[2.5,[[1675,922],[1610,915],[1550,945],[1486,968]]],[2.5,[[1680,1012],[1600,1030],[1500,1032],[1420,1042]]],[2.5,[[1710,1090],[1660,1125],[1560,1140],[1435,1135],[1378,1145]]],[2.5,[[1735,1165],[1690,1205],[1560,1225],[1440,1222],[1378,1250]]],
  [2.5,[[1755,1225],[1715,1310],[1610,1332],[1565,1320],[1510,1345],[1388,1368]]],[2,[[1605,1332],[1565,1358],[1512,1345]]],
  [4.5,[[558,518],[540,560],[543,650],[545,740],[560,790],[604,840],[632,910],[638,1010],[700,1043],[760,1050],[788,1068]]],
  [2.5,[[470,580],[490,640],[497,700],[515,748],[546,756]]],[3,[[578,495],[610,525],[640,575],[660,600],[665,645],[705,670],[750,686],[800,700],[843,700]]],
  [3,[[335,645],[360,700],[358,760],[360,830],[346,908]]],[2.5,[[265,720],[245,760],[200,795],[190,848]]],[2,[[624,205],[600,245],[606,290],[594,334]]]],
 sierra:[[46,52,[[-40,-60],[430,60],[700,55],[1000,75],[1260,60],[1500,80],[1740,90],[2100,60]]],[74,8,[[1020,232],[1066,226],[1112,232]]],
  [26,14,[[205,180],[245,240],[262,310],[285,372],[372,378]]],[22,8,[[250,205],[340,180]]],
  [26,12,[[336,416],[368,470],[440,508],[500,532]]],[26,10,[[500,545],[400,568],[290,582],[190,592],[118,600]]],
  [28,14,[[505,525],[570,494],[620,448],[700,415],[738,392],[712,335],[694,285],[712,235],[690,195],[620,182]]],[20,10,[[612,435],[585,400],[542,362]]],
  [30,8,[[760,474],[770,432],[806,412],[846,424],[860,462],[846,500],[806,514],[768,506]]],
  [28,10,[[885,484],[960,466],[1040,458],[1112,448]]],[20,8,[[850,366],[960,338],[1100,322],[1205,336]]],[24,16,[[1225,366],[1200,420],[1150,446]]],
  [24,10,[[1225,458],[1310,448],[1390,460],[1452,464]]],[22,8,[[1540,450],[1620,438],[1690,432]]],[24,10,[[1590,486],[1650,484]]],
  [34,22,[[1748,290],[1732,370],[1708,440],[1712,520],[1722,610],[1715,700],[1722,780],[1705,900],[1705,990],[1720,1070],[1745,1140],[1770,1240]]],[34,10,[[1655,790],[1700,790]]],
  [18,6,[[612,838],[700,852],[770,882],[850,892],[940,917],[1050,932],[1140,947],[1210,965],[1272,982]]],[17,14,[[515,838],[575,842]]],[17,12,[[518,872],[592,880]]],
  [16,8,[[225,712],[305,706]]],[16,8,[[215,862],[298,856]]],[26,0,[[745,728],[746,728]]],[26,0,[[1325,992],[1326,992]]],[18,0,[[645,806],[646,806]]]]},
C:{n:'Númenor',w:1800,h:1220,
 tierra:[[[800,330],[790,200],[830,100],[890,55],[960,90],[1000,190],[1000,310],[1060,400],[1170,410],[1300,370],[1440,320],[1560,330],[1590,400],[1500,480],[1370,540],[1250,590],[1165,650],[1230,700],[1330,800],[1430,930],[1470,1050],[1400,1130],[1280,1110],[1150,1040],[1010,990],[880,985],[760,1000],[620,1070],[480,1140],[380,1130],[350,1050],[430,940],[540,840],[640,740],[655,672],[560,610],[430,540],[335,450],[300,360],[370,300],[500,320],[620,380],[725,415]]],
 bosque:[[[[560,570],[640,650],[640,720],[700,740],[740,660],[700,570]],19],[[[1230,760],[1330,870],[1380,980],[1270,1000],[1160,900],[1150,790]],23],[[[430,980],[560,900],[600,980],[500,1060]],23]],
 rio:[[5,[[868,650],[860,740],[880,830],[866,910],[880,980]]],[4,[[820,610],[760,640],[700,670],[656,684]]]],lago:[[[716,650],[738,636],[752,650],[730,664]]],
 sierra:[[84,0,[[880,628],[881,628]]],[36,10,[[850,120],[890,110],[930,135]]],[22,10,[[850,230],[930,250],[900,320]]],[22,10,[[1400,380],[1500,380]]],[20,10,[[480,390],[400,380]]]]},
D:{n:'Tierra Media',w:1800,h:1330,
 tierra:[
 [[520,-60],[470,120],[430,230],[422,330],[460,392],[540,396],[602,386],[540,410],[470,440],[480,530],[530,610],[590,660],[640,672],[700,700],[768,722],[830,790],[838,850],[812,900],[845,958],[930,932],[1010,960],[1080,992],[1128,1022],[1190,1022],[1240,1088],[1290,1120],[1282,1170],[1230,1210],[1178,1238],[1212,1262],[1160,1290],[1150,1400],[1150,3400],[4200,3400],[4200,-2400],[520,-2400]],
 [[90,820],[128,800],[160,740],[182,800],[258,780],[214,846],[246,910],[178,888],[108,918],[132,866]],
 [[330,190],[352,180],[362,198],[340,206]],[[400,120],[412,112],[420,124],[408,130]],[[292,318],[304,312],[310,324],[298,328]]],
 bosque:[[[[1208,230],[1296,210],[1342,300],[1325,430],[1312,540],[1262,612],[1214,600],[1198,480],[1206,340]],20],[[[1110,585],[1146,574],[1160,604],[1128,622]],14],[[[1040,742],[1080,730],[1100,790],[1060,810]],16]],
 lago:[[[1620,480],[1660,450],[1710,470],[1720,520],[1670,540],[1630,520]],[[720,262],[752,252],[778,268],[748,280]],[[1392,240],[1420,238],[1412,254]],[[1518,930],[1590,930],[1580,962],[1530,960]]],
 rio:[[6,[[1150,190],[1152,330],[1172,450],[1165,540],[1182,620],[1222,690],[1272,740],[1312,790],[1350,860],[1358,930],[1330,980],[1288,1012],[1250,1060],[1242,1090]]],[3.5,[[1070,470],[1010,530],[912,588],[850,660],[770,722]]],[3,[[752,282],[800,360],[770,440],[700,540],[652,670]]],[3,[[560,240],[620,300],[620,380],[602,386]]],[3,[[1410,205],[1400,300],[1470,380],[1560,440],[1640,470]]],[2.5,[[1060,790],[1140,770],[1240,770],[1312,800]]]],
 sierra:[[30,16,[[960,110],[1030,140],[1100,170],[1112,270],[1098,380],[1090,470],[1070,560],[1056,640],[1030,720]]],[22,10,[[1130,165],[1260,150],[1400,160],[1520,150]]],[24,12,[[575,110],[590,200],[575,290]]],[24,12,[[585,450],[605,540],[622,610]]],
  [28,14,[[860,905],[960,850],[1060,840],[1160,865],[1250,905],[1322,936]]],[28,12,[[1400,838],[1396,900],[1408,980],[1450,1060],[1560,1082],[1720,1070]]],[26,10,[[1405,822],[1500,820],[1620,834],[1750,836]]],[44,0,[[1436,902],[1437,902]]],[34,0,[[1400,200],[1401,200]]]]}};

/* ============ REINOS ============
   [lugar que lleva el nombre, [[color, quién gobierna], ...], puntos]
   quién: «nombre:capítulo» vale hasta ese capítulo inclusive, así ningún cartel cuenta algo antes de tiempo. «-» es que no hay nadie.
   Un lugar que cambia de manos tiene más de un color. Son los mismos colores para todo el libro:
   0 Fingolfin y los suyos · 1 Finarfin · 2 Fëanor · 3 sindar · 4 elfos verdes · 5 Morgoth · 6 hombres */
const REINOS=[
['hithlum',[[0,'-:13 Fingolfin:18 Fingon:20'],[5,'-:20 Orientales:24']],[[270,180],[610,170],[700,240],[690,330],[740,400],[640,436],[540,378],[430,398],[290,376],[250,250]]],
['dorlomin',[[0,'-:13 Fingon:17'],[6,'-:17 Hador:18 Húrin:20'],[5,'-:20 Orientales:24']],[[376,402],[540,386],[616,440],[560,506],[500,528],[380,478],[346,430]]],
['nevrast',[[0,'-:13 Turgon:15']],[[336,420],[370,478],[490,540],[420,570],[200,598],[84,608],[130,555],[215,492],[258,440]]],
['gondolin',[[0,'-:15 Turgon:23']],[[776,428],[812,412],[848,424],[862,462],[848,500],[806,516],[772,504],[760,468]]],
['dorthonion',[[1,'-:13 Angrod_y_Aegnor:18'],[5,'-:18 Morgoth:24']],[[850,365],[960,335],[1110,320],[1205,335],[1255,365],[1230,430],[1150,460],[1040,465],[890,488],[878,440]]],
['tolsirion',[[1,'-:13 Finrod_y_Orodreth:18'],[5,'-:18 Sauron:19']],[[748,335],[840,352],[850,405],[770,424],[752,505],[706,480],[745,400]]],
['nargothrond',[[1,'-:13 Finrod_Felagund:19 Orodreth:21']],[[366,650],[480,590],[556,524],[650,600],[662,650],[800,704],[846,740],[815,812],[776,880],[610,900],[470,1040],[395,1032],[345,1008],[350,906],[364,830]]],
['falas',[[3,'-:9 Círdan:20']],[[112,622],[328,640],[354,760],[344,900],[184,960],[148,880],[124,770],[147,668]]],
['balar',[[3,'-:20 Círdan:24']],[[422,1496],[438,1412],[500,1392],[540,1380],[598,1374],[574,1432],[520,1478],[470,1498]]],
['doriath',[[3,'-:9 Thingol_y_Melian:22']],[[876,568],[955,548],[1138,570],[1174,656],[1134,748],[960,806],[806,810],[846,744],[846,662]]],
['brethil',[[6,'-:17 Pueblo_de_Haleth:21']],[[690,566],[728,532],[768,541],[790,590],[826,640],[842,688],[822,700],[765,680],[705,658],[676,632]]],
['himlad',[[2,'-:13 Celegorm_y_Curufin:18']],[[1124,465],[1210,466],[1326,476],[1304,545],[1205,636],[1176,652],[1144,570]]],
['himring',[[2,'-:13 Maedhros:20']],[[1228,440],[1330,398],[1470,392],[1462,470],[1436,590],[1406,540],[1404,496],[1330,472]]],
['hondonada',[[2,'-:13 Maglor:18']],[[1478,392],[1650,395],[1640,440],[1520,516],[1448,590],[1470,470]]],
['thargelion',[[2,'-:13 Caranthir:18']],[[1450,602],[1590,500],[1690,480],[1712,700],[1690,792],[1600,836],[1512,870],[1508,800],[1450,710]]],
['beleste',[[2,'-:13 Amrod_y_Amras:18']],[[1190,680],[1428,604],[1438,712],[1498,810],[1496,900],[1434,1008],[1290,1000],[1100,926],[1000,836],[1142,756]]],
['ossiriand',[[4,'-:9 Elfos_Verdes:24']],[[1516,884],[1600,845],[1690,806],[1700,1000],[1752,1225],[1712,1308],[1560,1318],[1392,1362],[1382,1150],[1440,1014],[1492,966]]],
['angband',[[5,'-:9 Morgoth:24']],[[640,110],[1500,115],[1440,225],[1200,268],[960,258],[740,170]]]];

/* ============ LUGARES ============
   id|nombre|x|y|tipo|prioridad|otros nombres|qué es
   tipo: c ciudad o fortaleza · f vado, paso o puerta · m monte · a agua · l lugar · r región · g cordillera · w río o mar (sea = sobre el mar) */
const LUG={};
const alta=(m,t)=>t.trim().split('\n').forEach(f=>{const[id,n,x,y,t,p,o,d]=f.split('|');LUG[m+id]={id:m+id,m,n,x:+x,y:+y,t,p:+p,o,d,caps:[]}});
alta('A',`
aman|Aman|215|330|r|1|El Reino Bendecido|El continente del extremo occidental, al otro lado del Gran Mar. Los Valar viven ahí desde que perdieron su primera morada.
valinor|Valinor|235|590|r|1||La tierra de los Valar, detrás de las montañas Pelóri que la separan del mar.
valmar|Valmar|300|505|c|1|Valimar|Ciudad de los Valar, en medio de la llanura. Frente a su puerta occidental están los Dos Árboles.
arboles|Los Dos Árboles|278|468|l|2|Ezellohar, Telperion, Laurelin|En la colina verde de Ezellohar crecen Telperion, de luz plateada, y Laurelin, de luz dorada.
taniquetil|Taniquetil|398|600|m|1|Oiolossë|La montaña más alta de Arda, en las Pelóri. En su cima viven Manwë y Varda.
pelori|Pelóri|348|700|g|2||Cordillera que los Valar alzaron a lo largo de la costa oriental de Aman, como muralla frente al mar.
tirion|Tirion|384|515|c|1|Túna|Ciudad de los Noldor, sobre la colina verde de Túna, dentro del paso de Calacirya.
calacirya|Calacirya|352|530|f|3|La Hendedura de la Luz|El único paso abierto en las Pelóri. Por ahí la luz de los Árboles llega al mar.
alqualonde|Alqualondë|424|405|c|1|El Puerto de los Cisnes|Puerto de los Teleri de Olwë, sobre la costa, al norte del Calacirya.
eldamar|Bahía de Eldamar|510|450|sea|2||La bahía frente al Hogar de los Elfos.
eressea|Tol Eressëa|478|522|l|1|La Isla Solitaria|La isla con la que Ulmo cruzó a los Elfos y que quedó anclada frente a la costa.
formenos|Formenos|330|250|c|2||Fortaleza en las colinas del norte de Valinor.
araman|Araman|402|165|r|2||Franja costera desierta y fría entre las Pelóri y el mar, hacia el norte.
avathar|Avathar|432|820|r|2||Franja costera oscura y estrecha al sur de la Bahía de Eldamar, al pie de las Pelóri.
hyarmentir|Hyarmentir|362|905|m|3||La montaña más alta del sur de Aman.
mandos|Estancias de Mandos|105|470|c|2||Las casas de los muertos, en la costa occidental de Valinor, junto al Mar Exterior.
lorien|Jardines de Lórien|215|680|l|3|Irmo, Estë|Los jardines del vala Irmo, donde descansan los Valar y los Elfos.
helcaraxe|Helcaraxë|545|50|r|1|El Hielo Crujiente|El estrecho helado donde Aman y la Tierra Media casi se tocan. Niebla, corrientes y hielos en movimiento.
belegaer|Belegaer|560|700|sea|1|El Gran Mar|El mar que separa Aman de la Tierra Media.
ekkaia|Ekkaia|30|800|sea|3|El Mar Exterior|El océano que rodea Arda.
islas|Islas Encantadas|560|330|sea|2||Cadena de islas de norte a sur que cierra el camino a Aman.
beleriand|Beleriand|760|365|r|1||El noroeste de la Tierra Media, donde transcurre casi todo el Quenta Silmarillion. Tiene su propio mapa, mucho más detallado.
losgar|Losgar|680|240|l|3||En la boca del estuario de Drengist.
angband|Angband|800|128|c|1||Fortaleza occidental de Melkor, pensada para resistir un ataque desde Aman.
utumno|Utumno|1230|112|c|1|Udûn|Primera gran fortaleza subterránea de Melkor, en el norte de la Tierra Media.
hierro|Montañas de Hierro|1430|75|g|2|Ered Engrin|Barrera de montañas del norte, alzada por Melkor.
eredluin|Ered Luin|905|250|g|1|Montañas Azules, Ered Lindon|Las montañas que separan Beleriand del resto de la Tierra Media.
eriador|Eriador|975|300|r|2||Tierras amplias entre las Ered Luin y las Montañas Nubladas.
hithaeglir|Hithaeglir|1052|420|g|1|Montañas Nubladas|La gran cordillera del centro de la Tierra Media. En esta época era más alta.
anduin|Anduin|1120|560|w|1|El Río Grande|El río que corre al este de las Montañas Nubladas.
verde|Gran Bosque Verde|1195|360|r|2|Más tarde, el Bosque Negro|El bosque al este del Anduin.
helcar|Mar de Helcar|1400|485|sea|1||Mar interior del nordeste.
cuivienen|Cuiviénen|1532|462|a|1|Las Aguas del Despertar|Bahía en la costa oriental del Mar de Helcar.
orocarni|Orocarni|1640|400|g|2|Montañas del Este|Las montañas del oriente, detrás de Cuiviénen.
hildorien|Hildórien|1700|700|l|1||La tierra del este donde despiertan los Hombres.
almaren|Almaren|1180|720|l|1||La primera morada de los Valar: una isla en un gran lago, en el centro de la Tierra Media. Ubicación aproximada, porque el mundo cambió de forma después.
illuin|Illuin|1400|440|l|2||La lámpara del norte.
ormal|Ormal|1230|1000|l|2||La lámpara del sur.
numenor|Númenor|622|642|l|1|Elenna, Andor|La isla de los Hombres del Oeste, más cerca de Aman que de la Tierra Media. Tiene su propio mapa.
`);
['almaren','illuin','ormal'].forEach(i=>LUG['A'+i].solo=1);Object.entries({eressea:5,alqualonde:5,tirion:5,formenos:7,losgar:9,islas:11,hildorien:12,numenor:25}).forEach(([i,c])=>LUG['A'+i].desde=c);
alta('B',`
angband|Angband|1066|170|c|1|Los Infiernos de Hierro|Fortaleza de Morgoth, bajo las Montañas de Hierro. Su entrada está al pie de Thangorodrim.
thangorodrim|Thangorodrim|1066|238|m|1||Los tres picos humeantes sobre la puerta de Angband, hechos con la escoria de sus túneles.
engrin|Ered Engrin|640|62|g|2|Montañas de Hierro|La barrera del norte.
dordaedeloth|Dor Daedeloth|1270|190|r|3|Tierra de la Sombra del Horror|Las tierras de Morgoth alrededor de Angband.
ardgalen|Ard-galen|930|285|r|1||La gran llanura verde entre Angband y las tierras altas del sur.
lothlann|Lothlann|1410|320|r|2||Llanura amplia y vacía del nordeste, al norte de Himring.
hithlum|Hithlum|440|275|r|1|Hísilómë, Tierra de la Niebla|Región fría del noroeste, cercada de montañas. Contiene Mithrim y Dor-lómin.
mithrim|Mithrim|640|388|r|2||La parte sudeste de Hithlum, alrededor del lago.
lagomithrim|Lago Mithrim|606|348|a|1||El gran lago de Hithlum.
dorlomin|Dor-lómin|446|440|r|1||El sur de Hithlum.
baradeithel|Eithel Sirion|716|302|c|1|Barad Eithel, Fuentes del Sirion|El nacimiento del Sirion, en la ladera este de las Ered Wethrin, y la fortaleza que lo defiende.
lammoth|Lammoth|172|322|r|2|El Gran Eco|Tierra baldía entre las Ered Lómin y el mar.
losgar|Losgar|212|400|l|2||Lugar de la costa, en la boca del estuario de Drengist.
drengist|Drengist|150|428|sea|2||Estuario largo que atraviesa las Ered Lómin y entra en Hithlum.
cirith|Cirith Ninniach|374|394|f|3|La Grieta del Arcoíris|Garganta por donde un arroyo baja hasta el estuario de Drengist.
annon|Annon-in-Gelydh|418|392|f|3|La Puerta de los Noldor|Túnel antiguo que pasa por debajo de las montañas, en el oeste de Dor-lómin.
androth|Cuevas de Androth|590|408|l|3||Refugio en las montañas de Mithrim.
eredlomin|Ered Lómin|262|290|g|2|Montañas del Eco|El muro occidental de Hithlum.
eredwethrin|Ered Wethrin|600|470|g|1|Montañas de la Sombra|Rodean Hithlum por el este y el sur. Separan a los Noldor de Ard-galen y de Beleriand.
nevrast|Nevrast|225|538|r|1|La Costa de Aquende|Región costera al oeste de Dor-lómin.
vinyamar|Vinyamar|118|588|c|1|Monte Taras|Los palacios de Turgon junto al mar, al pie del monte Taras.
linaewen|Linaewen|340|514|a|3||Laguna y marjales de Nevrast, llena de aves.
dorthonion|Dorthonion|1040|392|r|1|Tierra de los Pinos|Altiplano cubierto de pinos, al sur de Ard-galen. Cae en precipicios hacia Doriath.
ladros|Ladros|1185|392|r|3||El nordeste de Dorthonion.
aeluin|Tarn Aeluin|1129|384|a|2||Lago de montaña en el este de Dorthonion.
rivil|Fuente del Rivil|880|382|a|3||Nacimiento del arroyo que baja de Dorthonion al Marjal de Serech.
serech|Marjal de Serech|788|370|a|2||Pantano donde el Rivil se junta con el Sirion, en la entrada norte del Paso.
tolsirion|Tol Sirion|758|428|c|1||Isla en medio del Paso del Sirion.
gorgoroth|Ered Gorgoroth|1010|476|g|1|Montañas del Terror|Los precipicios donde Dorthonion cae hacia el sur.
nandungortheb|Nan Dungortheb|958|522|r|1|Valle de la Muerte Terrible|Franja siniestra entre las Ered Gorgoroth y Doriath.
anach|Paso de Anach|874|496|f|2||Paso entre las Ered Gorgoroth y las Crissaegrim. Baja de Dorthonion a Dimbar.
gondolin|Gondolin|806|466|c|1|Tumladen, Ondolindë|La ciudad oculta de Turgon, en la llanura de Tumladen, encerrada por las montañas Echoriath.
echoriath|Echoriath|866|440|g|3|Montañas Circundantes|Un anillo de montañas al este del Sirion.
cristhorn|Cristhorn|806|414|f|3|La Grieta de las Águilas|Paso altísimo en las montañas Echoriath.
crissaegrim|Crissaegrim|812|520|m|2||Los picos del sur de las Echoriath, donde anidan las Águilas de Thorondor.
rioseco|Río Seco|762|500|f|3||Cauce de un antiguo afluente del Sirion.
brithiach|Vado de Brithiach|772|548|f|1||El vado del Sirion al norte de Brethil. Casi todos los que cruzan de este a oeste pasan por acá.
dimbar|Dimbar|815|585|r|2||Tierra vacía entre el Sirion y el Mindeb, al sur de las Crissaegrim.
brethil|Brethil|752|588|r|1||Bosque entre el Teiglin y el Sirion.
ephel|Ephel Brandir|745|616|c|3|Amon Obel|Poblado fortificado de los Hombres de Brethil, sobre la colina Amon Obel.
cabed|Cabed-en-Aras|668|640|l|3|Dimrost|Garganta profunda del Teiglin. Cerca está la cascada de Dimrost.
cruces|Cruces del Teiglin|706|672|f|1||El vado por donde el camino de Nargothrond al norte cruza el Teiglin.
doriath|Doriath|1062|742|r|1|El Reino Guardado, Eglador|Los bosques de Neldoreth y Region, en el centro de Beleriand.
neldoreth|Neldoreth|935|600|r|2||Bosque de hayas, el norte de Doriath.
region|Region|1085|660|r|2||Bosque denso, el sur y el este de Doriath.
menegroth|Menegroth|965|688|c|1|Las Mil Cavernas|Palacio subterráneo de Thingol, a orillas del Esgalduin.
iantiaur|Iant Iaur|1003|556|f|3|El Puente Viejo|Puente sobre el Esgalduin, en la frontera norte de Doriath.
arossiach|Arossiach|1141|560|f|2|Vados del Aros|Vado en la esquina nordeste de Doriath, camino a Himlad.
aelinuial|Aelin-uial|822|812|a|1|Lagunas del Crepúsculo|Pantanos y lagunas donde el Aros entra en el Sirion.
puertas|Puertas del Sirion|768|906|f|2|Cascadas del Sirion|El Sirion se hunde bajo la Andram y reaparece tres leguas más al sur, por estas puertas.
andram|Andram|1010|925|g|2|La Muralla Larga|Línea de colinas que cruza Beleriand y separa el norte alto del sur bajo.
nargothrond|Nargothrond|598|830|c|1||Fortaleza subterránea de Finrod Felagund, en la orilla del Narog, bajo Taur-en-Faroth.
faroth|Taur-en-Faroth|535|866|g|3|El Alto Faroth|Colinas boscosas al oeste del Narog.
talath|Talath Dirnen|645|735|r|2|La Planicie Guardada|Llanura entre el Narog y el Teiglin.
amonethir|Amon Ethir|645|806|m|3|La Colina de los Espías|Montículo de vigilancia al este de las puertas de Nargothrond.
amonrudh|Amon Rûdh|745|728|m|2|La Colina Calva|Colina de roca solitaria, al sur del Teiglin.
tumhalad|Tumhalad|522|690|l|3||Campo entre el Ginglith y el Narog.
ivrin|Eithel Ivrin|560|516|a|1|Lagunas de Ivrin|Fuentes del Narog, al pie de las Ered Wethrin. Un lugar bendecido por Ulmo.
falas|Las Falas|262|790|r|1|La Costa|Costas de los marineros de Círdan.
brithombar|Brithombar|192|850|c|1||El puerto norte de las Falas, en la boca del Brithon.
eglarest|Eglarest|346|910|c|1||El puerto sur de las Falas, en la boca del Nenning.
nimras|Barad Nimras|184|962|c|3||Torre de vigía de Finrod sobre el cabo al oeste de Eglarest.
beleo|Beleriand Occidental|462|930|r|2||Las tierras entre el mar y el Sirion.
beleste|Beleriand Oriental|1250|850|r|1||Las tierras entre el Sirion y el Gelion.
aglon|Paso de Aglon|1182|466|f|2||La entrada norte a Himlad, entre Dorthonion y Himring.
himlad|Himlad|1225|528|r|1|La Llanura Fría|Tierra entre el Aros y el Celon.
himring|Himring|1320|452|c|1|La Colina Siempre Fría|Colina alta y fría del nordeste.
frontera|Frontera de Maedhros|1398|408|r|1|Marca de Maedhros|La línea defensiva del nordeste, sin grandes montañas que la protejan.
hondonada|Hondonada de Maglor|1545|412|f|2|Brecha de Maglor|El hueco entre las colinas de Himring y las Ered Luin. Es el punto débil del norte.
rerir|Monte Rerir|1600|482|m|3||Montaña donde nace el brazo mayor del Gelion.
helevorn|Lago Helevorn|1612|548|a|2||Lago oscuro y profundo de Thargelion.
thargelion|Thargelion|1580|690|r|1||Tierra entre el Gelion y las Ered Luin.
nanelmoth|Nan Elmoth|1250|632|r|1||Bosque sombrío al este del Celon, con los árboles más altos de Beleriand.
estolad|Estolad|1300|708|l|1|El Campamento|Campo al sur de Nan Elmoth donde se instalan los primeros Hombres.
sarnathrad|Sarn Athrad|1504|822|f|1|El Vado de Piedras|Vado del Gelion en el camino de los Enanos.
dolmed|Monte Dolmed|1682|796|m|2||Montaña de las Ered Luin junto al camino de los Enanos.
nogrod|Nogrod|1766|836|c|1|Tumunzahar|Ciudad de los Enanos en las Ered Luin.
belegost|Belegost|1766|742|c|1|Gabilgathol|Ciudad de los Enanos en las Ered Luin, al norte de Nogrod.
eredluin|Ered Luin|1735|590|g|1|Montañas Azules, Ered Lindon|El límite oriental de Beleriand.
ossiriand|Ossiriand|1580|1080|r|1|Tierra de los Siete Ríos, Lindon|Tierra boscosa entre el Gelion y las Ered Luin.
tolgalen|Tol Galen|1562|1340|l|1|La Isla Verde|Isla en medio del río Adurant.
amonereb|Amon Ereb|1326|992|m|1|La Colina Solitaria|Colina aislada al este del final de la Andram.
taurim|Taur-im-Duinath|1085|1290|r|2|El Bosque entre Ríos|Bosque enorme y casi vacío entre el Sirion y el Gelion. Nadie lo coloniza.
nantathren|Nan-tathren|762|1046|r|1|Tasarinan, la Tierra de los Sauces|Donde el Narog se une al Sirion.
arvernien|Arvernien|615|1215|r|2||La costa al oeste de las Bocas del Sirion.
nimbrethil|Nimbrethil|622|1168|r|3||Bosques de abedules de Arvernien.
bocas|Bocas del Sirion|776|1228|c|1||El delta del Sirion.
balar|Isla de Balar|512|1438|r|1||Isla frente a las Bocas del Sirion.
belegaer|Belegaer|190|1200|sea|1|El Gran Mar|El mar occidental.
nirnaeth|Haudh-en-Nirnaeth|885|252|l|3|Haudh-en-Ndengin|El túmulo de los caídos en la Quinta Batalla.
sirion|Sirion|806|1130|w|1||El gran río de Beleriand. Separa el oeste del este.
narog|Narog|640|960|w|1||Nace en Ivrin, pasa por Nargothrond y entra en el Sirion en Nan-tathren.
gelion|Gelion|1378|1190|w|1||El gran río del este. Recibe seis afluentes desde las Ered Luin.
teiglin|Teiglin|628|556|w|2||Afluente del Sirion que bordea Brethil.
esgalduin|Esgalduin|1022|618|w|2||El río encantado de Doriath. Pasa por Menegroth.
aros|Aros|1090|776|w|2||Límite sur y este de Doriath.
celon|Celon|1276|582|w|2||Nace en Himring y se une al Aros.
mindeb|Mindeb|852|560|w|3||Límite oriental de Dimbar.
ginglith|Ginglith|494|650|w|3||Afluente del Narog.
nenning|Nenning|360|745|w|3||Río de las Falas. Desemboca en Eglarest.
brithon|Brithon|222|782|w|3||Río de las Falas. Desemboca en Brithombar.
ascar|Ascar|1590|842|w|2||El primero de los seis afluentes orientales del Gelion. A su lado corre el camino de los Enanos.
thalos|Thalos|1610|914|w|3||Segundo afluente del Gelion.
legolin|Legolin|1560|1032|w|3||Tercer afluente del Gelion.
brilthor|Brilthor|1530|1140|w|3||Cuarto afluente del Gelion.
duilwen|Duilwen|1530|1224|w|3||Quinto afluente del Gelion.
adurant|Adurant|1665|1322|w|3||Sexto y último afluente. A mitad de camino se divide y rodea Tol Galen.
`);
/* lugares que existen recién desde un capítulo */
Object.entries({nargothrond:13,vinyamar:13,frontera:13,hondonada:13,amonethir:13,nimras:14,gondolin:15,estolad:17,nirnaeth:20,ephel:21}).forEach(([i,c])=>LUG['B'+i].desde=c);
/* nombres que cambian durante el libro: [desde qué capítulo, nombre nuevo]. Va el capítulo que sigue al cambio, igual que en los reinos */
LUG.Bdorthonion.muda=[19,'Taur-nu-Fuin'];LUG.Bardgalen.muda=[19,'Anfauglith'];LUG.Btolsirion.muda=[19,'Tol-in-Gaurhoth'];LUG.Bascar.muda=[23,'Rathlóriel'];
alta('C',`
meneltarma|Meneltarma|880|612|m|1|El Pilar del Cielo|La montaña del centro de la isla. En la cima está el lugar sagrado de Ilúvatar.
armenelos|Armenelos|985|600|c|1|La Dorada|La ciudad de los Reyes, cerca de Meneltarma.
romenna|Rómenna|1172|645|c|1||El gran puerto del este.
andunie|Andúnië|318|420|c|1||Puerto de la costa oeste y primera ciudad principal. Tierra de los Señores de Andúnië, de quienes desciende Elendil.
eldalonde|Eldalondë|655|690|c|2||Puerto verde de la gran bahía occidental. Lo describen los Cuentos inconclusos.
ondosto|Ondosto|900|355|c|3||Ciudad del norte, de los Cuentos inconclusos.
nindamos|Nindamos|862|975|c|3||Pueblo de pescadores en la boca del Siril, de los Cuentos inconclusos.
noirinan|Noirinan|868|676|l|3|El Valle de las Tumbas|Valle al pie de Meneltarma donde están enterrados los reyes.
mittalmar|Mittalmar|1010|740|r|1||Las tierras centrales.
forostar|Forostar|895|195|r|1||El promontorio norte: alto, pedregoso y ventoso.
andustar|Andustar|470|470|r|1||El promontorio occidental.
hyarnustar|Hyarnustar|560|1010|r|1||El promontorio sudoeste.
hyarrostar|Hyarrostar|1300|960|r|1||El promontorio sudeste.
orrostar|Orrostar|1400|450|r|1||El promontorio oriental.
siril|Siril|872|850|w|2||El río principal de la isla. Corre hacia el sur.
eldanna|Bahía de Eldanna|470|700|sea|2||La gran bahía que mira al oeste.
bahiarom|Bahía de Rómenna|1380|680|sea|2||La gran bahía que mira al este.
belegaer|Belegaer|150|980|sea|1|El Gran Mar|Aman queda al oeste. La Tierra Media queda al este, mucho más lejos.
`);
alta('D',`
numenor|Númenor|180|846|l|1|Elenna|La isla, acá dibujada mucho más cerca de lo que está. Tiene su propio mapa.
belegaer|Belegaer|330|620|sea|1|El Gran Mar|El mar occidental.
lindon|Lindon|505|300|r|1||Lo que quedó de Ossiriand y las tierras vecinas tras la Guerra de la Cólera. Reino de Gil-galad.
mithlond|Mithlond|606|388|c|1|Los Puertos Grises|Puerto de Círdan, en el fondo del Golfo de Lune.
eredluin|Ered Luin|596|500|g|1|Montañas Azules|Las mismas montañas que cierran Beleriand por el este. El mar abrió el Golfo de Lune en el medio.
himling|Himling|410|122|l|3|Himring|La cima de Himring, convertida en isla.
tolfuin|Tol Fuin|346|194|l|3||Lo que quedó de Dorthonion sobre el agua.
tolmorwen|Tol Morwen|300|320|l|3||La isla con la tumba de Túrin y Morwen.
eriador|Eriador|850|470|r|1||Tierras entre las Ered Luin y las Montañas Nubladas.
comarca|La Comarca|762|376|r|2||Tierra de los Hobbits en la Tercera Edad.
arnor|Arnor|880|240|r|1||Reino del Norte, fundado por Elendil.
annuminas|Annúminas|756|274|c|2||Primera capital de Arnor, junto al lago Nenuial.
amonsul|Amon Sûl|932|380|m|2|La Cima de los Vientos|Torre de Arnor.
imladris|Imladris|1068|378|c|1|Rivendel|Refugio fundado por Elrond durante la guerra contra Sauron.
eregion|Eregion|985|500|r|2|Acebeda|Tierra de los Noldor herreros, al oeste de Khazad-dûm.
ostinedhil|Ost-in-Edhil|1012|532|c|1||Ciudad de Eregion.
khazad|Khazad-dûm|1068|540|c|1|Moria|El gran reino de los Enanos bajo las Montañas Nubladas.
lorien|Lórien|1134|598|r|1|Lothlórien|Bosque de Galadriel y Celeborn.
hithaeglir|Hithaeglir|1108|300|g|1|Montañas Nubladas|La cordillera central.
angmar|Angmar|1030|128|r|3||Tierra del norte, junto a las Montañas Nubladas.
verde|Gran Bosque Verde|1268|400|r|1||El bosque al este del Anduin.
dolguldur|Dol Guldur|1236|578|c|2|Amon Lanc|Colina del sur del bosque.
gladios|Campos Gladios|1170|490|l|1|Loeg Ningloron|Marjales junto al Anduin.
erebor|Erebor|1400|200|m|2|La Montaña Solitaria|Reino de los Enanos del nordeste.
dagorlad|Dagorlad|1408|782|l|1|La Llanura de la Batalla|Llanura frente a la puerta de Mordor.
mordor|Mordor|1540|1000|r|1|La Tierra Negra|Tierra elegida por Sauron, cercada por montañas en tres lados.
baraddur|Barad-dûr|1490|874|c|1|La Torre Oscura|Fortaleza de Sauron.
orodruin|Orodruin|1437|904|m|1|Monte del Destino|El volcán de Mordor.
gondor|Gondor|1190|945|r|1||Reino del Sur, fundado por Isildur y Anárion.
osgiliath|Osgiliath|1354|920|c|1||Primera capital de Gondor, sobre el Anduin.
minasanor|Minas Anor|1322|946|c|2|Minas Tirith|La Torre del Sol, de Anárion. Más tarde se llama Minas Tirith.
minasithil|Minas Ithil|1390|940|c|2|Minas Morgul|La Torre de la Luna, de Isildur.
orthanc|Orthanc|1026|736|c|3|Isengard|Torre de los Númenóreanos en el valle de Isengard.
pelargir|Pelargir|1288|1012|c|2||Puerto de los Fieles, sobre el Anduin.
umbar|Umbar|1208|1260|c|1||Gran puerto y fortaleza númenóreana en el sur.
anduin|Anduin|1204|660|w|1|El Río Grande|El río central. Desemboca en la bahía de Belfalas.
rhun|Rhûn|1680|600|r|2||Las tierras del este.
rohan|Rohan|1118|742|r|2||Llanuras entre el Isen y el Anduin.
`);
['himling','tolfuin','tolmorwen'].forEach(i=>LUG['D'+i].desde=25);
LUG.Drohan.desde=26;

/* reinos del último capítulo, que recorre muchos siglos: cambian con la ruta y con el paso.
   [lugar que lleva el nombre, quién gobierna y hasta qué paso, color, puntos, dónde va el nombre si no es en el lugar]
   los pasos van con la letra de la ruta: b4 es el cuarto de la segunda. Un - es que en ese momento no hay reino
   colores: 0 hombres · 6 hombres de Rohan · 8 elfos noldor · 4 silvanos · 7 enanos · 1 hobbits · 2 el enemigo */
const REINOS_D=[
['lindon','Gil-galad:b4 Círdan',8,[[470,-60],[592,-60],[596,90],[612,170],[604,240],[626,300],[626,370],[612,400],[632,440],[640,520],[652,600],[646,690],[560,690],[380,560],[380,60]]],
['eregion','Celebrimbor:a2 -',8,[[908,520],[930,478],[968,452],[1012,446],[1044,458],[1050,486],[1040,520],[1028,546],[1000,556],[958,574],[920,584],[904,556]]],
['imladris','-:a3 Elrond',8,[[1036,384],[1042,360],[1060,346],[1084,350],[1096,370],[1090,396],[1066,408],[1046,402]]],
['khazad','Enanos:c2 -',7,[[1046,506],[1064,490],[1086,494],[1096,520],[1092,556],[1078,584],[1056,586],[1044,562],[1038,534]]],
['lorien','Elfos_silvanos:c2 Celeborn_y_Galadriel',4,[[1104,582],[1124,562],[1152,558],[1172,574],[1184,604],[1196,632],[1172,640],[1140,634],[1112,620],[1100,602]]],
['verde','Elfos_silvanos:a4 -',4,[[1202,226],[1250,210],[1300,204],[1332,244],[1350,300],[1340,370],[1332,440],[1322,520],[1300,570],[1264,618],[1222,612],[1198,560],[1192,480],[1196,400],[1204,320]]],
['verde','-:a4 Elfos_silvanos:c2 -',4,[[1202,226],[1250,210],[1300,204],[1332,244],[1350,300],[1340,370],[1332,430],[1296,452],[1244,456],[1194,448],[1198,390],[1204,320]]],
['verde','-:c2 Elfos_silvanos',4,[[1202,226],[1250,210],[1300,204],[1332,244],[1350,300],[1342,346],[1300,358],[1250,352],[1204,340],[1206,280]],[1274,280]],
['mordor','Sauron:b4 -:c2 Nazgûl:c3 Sauron:c5 -',2,[[1402,812],[1450,806],[1500,804],[1620,818],[1760,820],[1830,860],[1850,960],[1820,1050],[1720,1088],[1560,1100],[1444,1078],[1402,986],[1406,900]]],
['dolguldur','-:c2 Nigromante:c3 Sauron:c5 -',2,[[1196,520],[1230,506],[1280,500],[1320,512],[1316,548],[1292,582],[1264,618],[1222,612],[1200,566]]],
['numenor','Sus_reyes:a4 -',0,[[60,710],[290,710],[290,950],[60,950]]],
['arnor','-:a4 Elendil:b4 Isildur:c1 Valandil:c2 -',0,[[648,120],[740,96],[850,104],[940,140],[1000,196],[1052,240],[1060,300],[1034,344],[1020,384],[986,420],[940,452],[904,500],[884,560],[852,624],[796,690],[700,656],[668,600],[656,520],[648,440],[630,404],[642,360],[642,296],[622,240],[632,180]]],
['gondor','-:a4 Isildur_y_Anárion:b4 Isildur:c1 Meneldil:c2 -',0,[[948,800],[980,744],[1010,706],[1036,716],[1040,800],[1062,826],[1106,806],[1124,742],[1170,706],[1230,716],[1278,758],[1326,800],[1376,812],[1396,850],[1398,920],[1394,980],[1408,1040],[1380,1090],[1290,1150],[1220,1110],[1120,1060],[1000,1000],[900,970],[846,960],[842,912],[880,866],[930,846]]],
['gondor','-:c2 Senescales',0,[[1188,862],[1236,838],[1270,812],[1326,806],[1376,816],[1394,850],[1396,920],[1392,980],[1400,1040],[1370,1084],[1290,1150],[1220,1110],[1120,1060],[1000,1000],[900,970],[846,960],[842,912],[880,890],[960,862],[1060,854],[1130,864]]],
['rohan','-:c2 Rohirrim',6,[[948,824],[966,782],[1000,756],[1032,776],[1040,812],[1066,830],[1104,810],[1120,746],[1162,700],[1206,690],[1240,722],[1262,760],[1262,800],[1230,832],[1186,852],[1130,852],[1060,842],[984,846]]],
['comarca','-:c2 Hobbits',1,[[690,352],[718,330],[760,326],[796,350],[796,386],[776,424],[744,436],[708,420],[686,392]]],
['erebor','-:c3 Enanos',7,[[1368,196],[1380,172],[1406,162],[1430,176],[1436,202],[1420,222],[1392,226],[1372,216]]],
['umbar','-:a4 Númenóreanos_Negros:c2 Corsarios:c5 -',2,[[1130,1240],[1180,1224],[1230,1204],[1268,1226],[1280,1268],[1256,1304],[1200,1318],[1130,1316]]],
['rhun','-:c2 Orientales:c5 -',2,[[1560,460],[1600,400],[1660,380],[1740,360],[1900,350],[1900,780],[1720,772],[1620,744],[1560,690],[1532,610],[1540,530]]]];
/* mapas que cuentan lo que pasa después de Beleriand: la pestaña aparece en el Akallabêth */
MAPAS.C.desde=MAPAS.D.desde=25;
/* lo que la ficha de un lugar suma recién cuando la lectura llega ahí: [capítulo, texto, otro nombre] */
const LUEGO={
Ahelcar:[[2,'Se formó donde se alzaba la lámpara Illuin.']],
Acuivienen:[[3,'Ahí despiertan los primeros Elfos.']],
Ahithaeglir:[[3,'Frena la marcha de los Elfos.']],
Blagomithrim:[[13,'En sus orillas acampan los Noldor cuando llegan.']],
Bdorlomin:[[14,'Primero es de Fingon.'],[17,'Más tarde, de la Casa de Hador.']],
Bnevrast:[[14,'Primer señorío de Turgon.']],
Bladros:[[17,'Tierras de la Casa de Bëor.']],
Btolsirion:[[14,'Finrod levanta ahí la torre de Minas Tirith, que no es la de El Señor de los Anillos.','Minas Tirith']],
Bnandungortheb:[[9,'La puebla la descendencia de Ungoliant.']],
Bechoriath:[[15,'Esconde Gondolin.']],
Brioseco:[[15,'Por ahí empieza la entrada secreta a Gondolin.','El Camino Oculto']],
Bbrethil:[[17,'Tierra del Pueblo de Haleth.']],
Bcabed:[[21,'','Nen Girith']],
Bcruces:[[21,'Al lado está el túmulo Haudh-en-Elleth.','Haudh-en-Elleth']],
Bdoriath:[[4,'Reino de Thingol y Melian.'],[10,'Lo protege la Cintura de Melian.']],
Btalath:[[14,'La vigila Nargothrond.']],
Bbeleste:[[14,'El sudeste es de Amrod y Amras.']],
Bhimring:[[13,'Es la fortaleza de Maedhros.']],
Brerir:[[14,'Los Noldor la fortifican.']],
Bhelevorn:[[14,'Caranthir vive a sus orillas.']],
Bthargelion:[[14,'Es de Caranthir.','Dor Caranthir']],
Bossiriand:[[10,'Ahí viven los Elfos Verdes.']],
Bbocas:[[22,'Refugio de los que escapan de la guerra.','Puertos del Sirion']],
Bbalar:[[5,'Según se cuenta, es un pedazo de Tol Eressëa que se quebró.']],
Dostinedhil:[[26,'Ahí Celebrimbor forja los Anillos.']],
Dorodruin:[[26,'Ahí se forja el Anillo Único.']],
Damonsul:[[26,'Ahí Elendil esperó a Gil-galad.']],
Dangmar:[[26,'Reino del Rey Brujo, enemigo de Arnor.']],
Dverde:[[26,'En la Tercera Edad se oscurece.','Bosque Negro']],
Ddolguldur:[[26,'Una sombra se instala ahí en la Tercera Edad.']]};
/* el otro nombre de la misma tierra, que va entre paréntesis en el mapa si hay lugar: [desde qué capítulo, nombre]. Uno solo por lugar: los demás quedan en la ficha.
   No van acá los nombres de algo que está adentro o al lado, como una torre o un palacio. Los lugares que cambian de nombre no hace falta anotarlos: muestran el anterior */
const TAMBIEN={
Ataniquetil:[1,'Oiolossë'],Averde:[26,'Bosque Negro'],Anumenor:[25,'Elenna'],
Bhithlum:[13,'Hísilómë'],Bdoriath:[10,'Eglador'],Bgondolin:[15,'Ondolindë'],Bossiriand:[14,'Lindon'],Bthargelion:[14,'Dor Caranthir'],Bnogrod:[10,'Tumunzahar'],Bbelegost:[10,'Gabilgathol'],
Bfrontera:[13,'Marca de Maedhros'],Bhondonada:[13,'Brecha de Maglor'],Bnirnaeth:[20,'Haudh-en-Ndengin'],
Dnumenor:[25,'Elenna'],Dmithlond:[25,'Puertos Grises'],Dhimling:[25,'Himring'],Dimladris:[25,'Rivendel'],Deregion:[25,'Acebeda'],Dkhazad:[26,'Moria'],Dlorien:[26,'Lothlórien'],Dverde:[26,'Bosque Negro'],
Ddolguldur:[26,'Amon Lanc'],Dgladios:[26,'Loeg Ningloron'],Derebor:[25,'La Montaña Solitaria'],Dorodruin:[25,'Monte del Destino'],Dminasanor:[26,'Minas Tirith'],Dminasithil:[26,'Minas Morgul']};
/* lo mismo con los nombres traducidos y los apodos de tierras, cordilleras y mares, que son muchos: aparecen recién al acercarse. Los de vados, colinas y palacios quedan en la ficha */
const TRADUCIDO={
Aaman:[1,'El Reino Bendecido'],Aeressea:[5,'La Isla Solitaria'],Ahelcaraxe:[3,'El Hielo Crujiente'],Abelegaer:[1,'El Gran Mar'],Aekkaia:[1,'El Mar Exterior'],Ahierro:[14,'Ered Engrin'],
Aeredluin:[3,'Montañas Azules'],Ahithaeglir:[3,'Montañas Nubladas'],Aanduin:[3,'El Río Grande'],Acuivienen:[3,'Las Aguas del Despertar'],Aorocarni:[3,'Montañas del Este'],
Bengrin:[3,'Montañas de Hierro'],Blammoth:[9,'El Gran Eco'],Beredlomin:[13,'Montañas del Eco'],Beredwethrin:[13,'Montañas de la Sombra'],
Bnevrast:[13,'La Costa de Aquende'],Bdorthonion:[13,'Tierra de los Pinos'],Bgorgoroth:[9,'Montañas del Terror'],Bnandungortheb:[9,'Valle de la Muerte Terrible'],Bechoriath:[15,'Montañas Circundantes'],
Baelinuial:[14,'Lagunas del Crepúsculo'],Bandram:[14,'La Muralla Larga'],Bfaroth:[13,'El Alto Faroth'],Btalath:[14,'La Planicie Guardada'],
Bfalas:[10,'La Costa'],Bhimlad:[14,'La Llanura Fría'],Beredluin:[3,'Montañas Azules'],
Btolgalen:[14,'La Isla Verde'],Btaurim:[14,'El Bosque entre Ríos'],Bnantathren:[14,'Tierra de los Sauces'],Bbelegaer:[1,'El Gran Mar'],
Cbelegaer:[25,'El Gran Mar'],
Dbelegaer:[25,'El Gran Mar'],Deredluin:[25,'Montañas Azules'],Damonsul:[25,'La Cima de los Vientos'],Dhithaeglir:[25,'Montañas Nubladas'],Ddagorlad:[25,'La Llanura de la Batalla'],Dmordor:[25,'La Tierra Negra'],Dbaraddur:[25,'La Torre Oscura'],Danduin:[25,'El Río Grande']};
/* ============ RUTAS ============  pasos: [lugar o [x,y], título, texto, modo, puntos intermedios, título hasta que se lee el paso (solo si el otro cuenta algo)]
   modo: '' por tierra · 's' por mar · 'v' por el aire */
const RUTAS={
r1a:{m:'A',n:'Melkor y las Lámparas',s:[['utumno','Utumno','Melkor construye en secreto su fortaleza del norte.'],['illuin','Cae Illuin','Ataca por sorpresa y tira abajo la lámpara del norte.','',[],'Illuin'],['ormal','Cae Ormal','También la del sur. El fuego y las aguas deforman las tierras.','',[[1320,700]],'Ormal']]},
r1b:{m:'A',n:'Los Valar se mudan a Aman',s:[['almaren','Almaren','La primera morada queda destruida.'],['valmar','Valinor','Los Valar cruzan el mar, alzan las Pelóri y fundan Valinor. Ahí nacen los Dos Árboles.','s',[[1000,640],[720,560],[480,470]]]]},
r3a:{m:'A',n:'Oromë encuentra a los Elfos',s:[['valmar','Valinor','Oromë es el Vala que más cabalga por la Tierra Media.'],[[1320,640],'Hacia el este','Cruza las tierras en una de sus cacerías.','',[[560,590],[900,610]]],['cuivienen','Cuiviénen','Dobla hacia el norte por la orilla del Helcar, bajo las Orocarni, y escucha cantar a los Elfos.','',[[1560,570]]]]},
r3b:{m:'A',n:'La Guerra de los Poderes',s:[['valmar','Valinor','Los Valar deciden proteger a los Elfos.'],['angband','Angband','Primer choque en el noroeste. Las tierras quedan rotas.','',[[540,300]]],['utumno','Utumno','Sitio largo de la fortaleza. Melkor es encadenado y llevado a Valinor.']]},
r3c:{m:'A',n:'La Gran Marcha de los Eldar',s:[['cuivienen','Cuiviénen','Ingwë, Finwë y Elwë, que ya vieron Aman, convencen a la mayoría de partir.'],[[1390,340],'Al norte del Helcar','La marcha rodea el mar interior. Algunos dan la vuelta.','',[[1500,360]]],['verde','El gran bosque','Lo atraviesan y llegan al Anduin.'],['hithaeglir','Montañas Nubladas','Una parte de los Teleri no se anima a cruzarlas y se queda: son los Nandor.','',[[1100,380]]],['eredluin','Ered Luin','Los Vanyar y los Noldor las cruzan primero. Los Teleri vienen muy atrás.','',[[970,330]]],['beleriand','Beleriand','Llegan a la costa y se detienen frente al mar.']]},
r3d:{m:'A',n:'Los Nandor bajan por el Anduin',s:[[[1110,380],'Se separan','Lenwë guía a los que abandonan la marcha.','',[],'Junto al Anduin'],[[1130,660],'Hacia el sur','Siguen el río. Por mucho tiempo no se sabe más de ellos.','',[[1128,480]]]]},
r4a:{m:'B',n:'Elwë se pierde en Nan Elmoth',s:[[[1580,690],'Campamento de los Teleri','Los Teleri descansan al este del Gelion.'],['nanelmoth','Nan Elmoth','Elwë cruza el bosque para visitar a Finwë, oye cantar a Melian y queda hechizado durante años.','',[[1430,660]]],['menegroth','El futuro Doriath','Cuando despierta, reina con Melian sobre los bosques del centro. Menegroth se construye más adelante.','',[[1130,670]],'Menegroth']]},
r4b:{m:'B',n:'Olwë sigue sin Elwë',s:[[[1580,690],'Campamento de los Teleri','Buscan a Elwë en vano. Una parte se queda a esperarlo.'],['bocas','Bocas del Sirion','Olwë lleva al resto a la costa.','',[[1400,830],[1050,900],[850,960]]]]},
r5a:{m:'A',n:'La isla que lleva a los Elfos',s:[[[728,462],'Bahía de Balar','Ulmo arranca una isla y suben los Vanyar y los Noldor.'],[[455,520],'Primer viaje','La isla cruza el mar y llegan a Aman.','s',[[600,480]]],[[735,440],'Vuelta a buscar a los Teleri','Mucho después, Ulmo regresa. Un grupo se queda en las Falas con Círdan, y otro busca a Elwë.','s',[[600,410]]],['eressea','Tol Eressëa','Los Teleri piden quedarse cerca del mar y la isla queda anclada en la bahía.','s',[[610,540]]],['alqualonde','Alqualondë','Más tarde aprenden a hacer barcos y construyen su puerto en la costa.','s',[[455,460]]]]},
r5b:{m:'A',n:'Dónde se instala cada pueblo',s:[['tirion','Tirion','Los Vanyar y los Noldor levantan juntos la ciudad.'],['taniquetil','Taniquetil','Los Vanyar de Ingwë se mudan cerca de Manwë.','',[[375,560]]],]},
r7a:{m:'A',n:'Destierro de Fëanor',s:[['tirion','Tirion','Fëanor amenaza a Fingolfin con la espada.'],['formenos','Formenos','Se va doce años al norte con sus hijos. Finwë lo acompaña y los Silmarils quedan ahí.','',[[340,470],[330,360]]]]},
r7b:{m:'A',n:'Melkor huye hacia el norte',s:[['formenos','Formenos','Melkor intenta tentar a Fëanor, que lo echa.'],['tirion','Calacirya','Lo ven pasar hacia la costa.','',[[352,400]]],['araman','Araman','Sube por la costa hacia el norte. Los Valar lo buscan ahí.','',[[440,360],[436,260]]]]},
r8a:{m:'A',n:'Melkor y Ungoliant',s:[['araman','Falsa pista','Melkor finge ir al norte y vuelve al sur en secreto.','',[],'Araman'],['avathar','Avathar','Busca a Ungoliant, que vive en las sombras al pie de las Pelóri.','',[[520,300],[530,620]]],['hyarmentir','Hyarmentir','Trepan la montaña y ven Valinor en fiesta.'],['arboles','Los Dos Árboles','Hieren y vacían los Árboles. Todo queda a oscuras.','',[[290,760]]],['formenos','Formenos','Melkor mata a Finwë y roba los Silmarils.'],['helcaraxe','Helcaraxë','Escapan por el norte hacia la Tierra Media.','',[[400,130]]]]},
r9a:{m:'A',n:'Fëanor y sus barcos',s:[['tirion','Tirion','Fëanor y sus hijos hacen el Juramento. Casi todos los Noldor se ponen en marcha.'],['alqualonde','Alqualondë','Los Teleri niegan los barcos. Primera Matanza entre Elfos.'],['araman','Araman','Mandos anuncia la condena de los Noldor.','',[[440,300]]],['losgar','Losgar','Fëanor cruza sin avisar a Fingolfin y quema los barcos.','s',[[540,190]]]]},
r9b:{m:'A',n:'Fingolfin cruza el hielo',s:[['araman','Araman','Ve el resplandor de los barcos quemados y entiende la traición.'],['helcaraxe','Helcaraxë','Cruza a pie el Hielo Crujiente. Muchos mueren.','',[[440,90]]],[[668,130],'Tierra Media','Llega con la primera salida de la Luna.']]},
r9c:{m:'A',n:'Finarfin vuelve',s:[['araman','Araman','Tras escuchar a Mandos, Finarfin renuncia al viaje.'],['tirion','Tirion','Los Valar lo perdonan y gobierna a los Noldor que quedaron. Sus hijos siguen con Fingolfin.','',[[436,300],[440,420]]]]},
r9d:{m:'B',n:'Morgoth y Ungoliant se separan',s:[[[150,250],'Lammoth','Ungoliant exige los Silmarils y ataca a Morgoth. Su grito deja el eco en estas tierras.'],['angband','Angband','Los Balrogs lo rescatan. Reconstruye su fortaleza y se hace la corona de hierro.','',[[320,130],[700,140]]]]},
r9e:{m:'B',n:'Ungoliant va hacia el sur',s:[[[150,250],'Lammoth','Huye de los látigos de los Balrogs.'],['nandungortheb','Nan Dungortheb','Vive un tiempo bajo las Ered Gorgoroth y deja su descendencia. Recorrido aproximado.','',[[440,340],[700,480],[840,540]]]]},
r10a:{m:'B',n:'El camino de los Enanos',s:[['nogrod','Nogrod y Belegost','Los Enanos cruzan las montañas y se encuentran con los Elfos.'],['sarnathrad','Sarn Athrad','El camino baja junto al Ascar y cruza el Gelion por este vado.','',[[1682,812]]],['menegroth','Menegroth','Comercian con Thingol y lo ayudan a excavar las Mil Cavernas.','',[[1300,770],[1150,720]]]]},
r10b:{m:'B',n:'Los Nandor de Denethor',s:[[[1790,960],'Desde Eriador','Denethor, hijo de Lenwë, trae a parte de su pueblo por encima de las montañas.'],['ossiriand','Ossiriand','Se instalan en la Tierra de los Siete Ríos. Serán los Elfos Verdes.']]},
r10c:{m:'B',n:'Primera Batalla: ataque por el este',s:[['angband','Angband','Morgoth lanza a los Orcos por los dos lados de Doriath.'],[[1330,680],'Entre el Celon y el Gelion','La hueste oriental acampa y saquea.','',[[1300,300],[1440,440]]],['amonereb','Amon Ereb','Denethor acude en ayuda de Thingol y muere rodeado en la colina.'],['dolmed','Monte Dolmed','Los Orcos son derrotados. A los que huyen los esperan los Enanos.']]},
r10d:{m:'B',n:'Primera Batalla: ataque por el oeste',s:[['angband','Angband','La segunda hueste baja por el Paso del Sirion.'],[[690,720],'Entre el Sirion y el Narog','Saquea las llanuras del oeste.','',[[800,370],[735,500]]],['eglarest','Eglarest','Círdan queda sitiado en sus puertos. Melian levanta entonces su Cintura alrededor de Doriath.','',[[470,850]]]]},
r12:{m:'A',n:'Los Hombres van hacia el oeste',s:[['hildorien','Hildórien','Despiertan con la primera salida del Sol, que ven en el oeste.'],[[1330,650],'Vagabundeo','Se dispersan hacia el oeste, el norte y el sur, sin guía de los Valar.'],['eredluin','Ered Luin','Siglos después, algunos llegan a las puertas de Beleriand. Eso se cuenta en el capítulo 17.','',[[1130,520],[960,380]]]]},
r13a:{m:'B',n:'Fëanor: de Losgar hacia Angband',s:[['losgar','Losgar','Los barcos arden en la orilla.'],['lagomithrim','Lago Mithrim','Entra en Hithlum y acampa en la orilla norte.','',[[320,395],[430,370],[540,325]]],['baradeithel','Dagor-nuin-Giliath','Gana la Batalla bajo las Estrellas y persigue a los Orcos por las montañas.','',[],'Eithel Sirion'],[[960,240],'Cerca de Angband','Se adelanta demasiado. Gothmog y los Balrogs lo hieren.'],[[728,318],'El regreso','Muere al pie del paso, cerca de Eithel Sirion.','',[[850,300]],'Ered Wethrin']]},
r13b:{m:'B',n:'Fingolfin llega con el Sol',s:[[[360,70],'Desde el Helcaraxë','Su pueblo baja del hielo con la Luna.'],['thangorodrim','Puertas de Angband','Golpea las puertas sin respuesta. Los estandartes brillan con el primer sol.','',[[430,190],[700,175],[900,220]]],[[590,325],'Lago Mithrim','Acampa en la orilla norte. Los hijos de Fëanor se corren a la orilla sur.','',[[800,280]]]]},
r13c:{m:'B',n:'Fingon va a buscar a Maedhros',s:[[[590,325],'Lago Mithrim','Fingon parte solo para unir a los dos bandos.'],['thangorodrim','Thangorodrim','Encuentra a Maedhros colgado de la muñeca en el precipicio.','',[[760,300]]],[[600,320],'Vuelta con Thorondor','El Rey de las Águilas los lleva a Mithrim.','v',[[850,140]],'Lago Mithrim']]},
r13d:{m:'B',n:'Los hijos de Fëanor van al este',s:[[[630,372],'Mithrim','Maedhros cede la corona a Fingolfin y decide alejarse para evitar peleas.'],['himring','Himring','Toman la frontera más expuesta. Recorrido aproximado.','',[[740,350],[880,320],[1150,300]]]]},
r13e:{m:'B',n:'Finrod funda Nargothrond',s:[['tolsirion','Valle del Sirion','Finrod y Turgon viajan juntos hacia el sur.'],['aelinuial','Aelin-uial','Ulmo les manda sueños: que preparen un refugio secreto.','',[[715,560],[780,740]]],['menegroth','Menegroth','Finrod admira el palacio de Thingol, que le habla de las cavernas del Narog.'],['nargothrond','Nargothrond','Construye ahí su fortaleza.','',[[840,800],[700,800]]]]},
r14:{m:'B',n:'Recorrido del capítulo',s:[['angband','El norte: Angband','Punto de partida: la fortaleza enemiga y, delante, la llanura de Ard-galen.'],['hithlum','Hithlum','Fingolfin, Alto Rey de los Noldor, con su fortaleza en Eithel Sirion.','v'],['dorlomin','Dor-lómin','Fingon, su hijo mayor.','v'],['nevrast','Nevrast','Turgon, en Vinyamar, junto al mar.','v'],['dorthonion','Dorthonion','Angrod y Aegnor, hermanos de Finrod, vigilan la llanura.','v'],['tolsirion','Tol Sirion','La isla del Paso. Finrod se la encarga a Orodreth.','v'],['nargothrond','Nargothrond','El reino más extenso, el de Finrod Felagund.','v'],['falas','Las Falas','Círdan y sus puertos de Brithombar y Eglarest.','v'],['menegroth','Doriath','En el centro, Thingol y Melian, detrás de la Cintura.','v'],['puertas','Puertas del Sirion','El río se hunde bajo la Andram y vuelve a salir. Desde acá las tierras son más bajas.','v'],['himring','Frontera de Maedhros','Empieza el este: Maedhros en la colina de Himring.','v'],['himlad','Himlad','Celegorm y Curufin, detrás del Paso de Aglon.','v'],['hondonada','Hondonada de Maglor','El hueco sin montañas, cuidado por la caballería.','v'],['thargelion','Thargelion','Caranthir, junto al lago Helevorn. Trata con los Enanos.','v'],['ossiriand','Ossiriand','Los Elfos Verdes, sin rey, entre siete ríos.','v']]},
r15:{m:'B',n:'Turgon deja Nevrast',s:[['vinyamar','Vinyamar','Turgon deja armas en su palacio por consejo de Ulmo y manda partir a su pueblo en grupos.'],[[470,612],'Bajo las Ered Wethrin','Avanzan escondidos a la sombra de las montañas.','',[[300,622]]],['rioseco','Río Seco','Cruzan el Sirion y entran por el camino secreto.','',[[600,520],[700,505]]],['gondolin','Gondolin','La ciudad ya está construida. Nadie de afuera sabe dónde queda.']]},
r16a:{m:'B',n:'Aredhel sale de Gondolin',s:[['gondolin','Gondolin','Aredhel, hermana de Turgon, se cansa del encierro.'],['brithiach','Vado de Brithiach','Cruza hacia Dimbar con su escolta.','',[[766,500]]],[[868,580],'Frontera de Doriath','No le permiten pasar y tiene que rodear el reino.'],['nandungortheb','Nan Dungortheb','Se pierde de sus compañeros entre las sombras.'],['arossiach','Arossiach','Sigue sola y cruza el Esgalduin y el Aros.','',[[1003,552]]],['himlad','Himlad','Busca a Celegorm, que no está, y sale a cabalgar cada vez más lejos.'],['nanelmoth','Nan Elmoth','Entra en el bosque. Los hechizos de Eöl la atraen hasta su casa.','',[[1290,570]]]]},
r16b:{m:'B',n:'Aredhel y Maeglin escapan',s:[['nanelmoth','Nan Elmoth','Aprovechan que Eöl está en una fiesta de los Enanos.'],['arossiach','Arossiach','Pasan por Himlad y siguen al oeste por el borde de Doriath.','',[[1215,580]]],['brithiach','Vado de Brithiach','Dejan los caballos cerca del Sirion.','',[[1003,548],[900,540]]],['gondolin','Gondolin','Entran por el Río Seco. Alguien los sigue.','',[[762,500]]]]},
r16c:{m:'B',n:'Eöl los persigue',s:[['nogrod','Nogrod','Vuelve de la fiesta antes de lo previsto.'],['nanelmoth','Nan Elmoth','Encuentra la casa vacía. Le llevan dos días de ventaja.','',[[1504,822]]],['himlad','Himlad','Curufin lo detiene, lo humilla y lo deja ir.'],['brithiach','Vado de Brithiach','Alcanza a ver adónde van.','',[[1141,562],[960,532]]],['gondolin','Gondolin','La guardia lo captura y lo lleva ante Turgon.','',[[760,498]]]]},
r17a:{m:'B',n:'Finrod encuentra a los Hombres',s:[['himring','Himring','Finrod está de cacería con Maedhros y Maglor y se aparta.'],[[1655,900],'Norte de Ossiriand','Oye cantar a un campamento desconocido cerca del nacimiento del Thalos: es la gente de Bëor.','',[[1470,620],[1540,810]]]]},
r17b:{m:'B',n:'La Casa de Bëor',s:[[[1790,880],'Cruzan las Ered Luin','Son los primeros Hombres en llegar a Beleriand.'],[[1655,900],'Norte de Ossiriand','Los Elfos Verdes no los quieren ahí.'],['estolad','Estolad','Se mudan al otro lado del Gelion.','',[[1500,860]]],['ladros','Dorthonion','Sus descendientes reciben la tierra de Ladros.','',[[1240,560],[1190,470]]]]},
r17c:{m:'B',n:'El Pueblo de Haleth',s:[[[1790,700],'Cruzan las Ered Luin','Vienen después que los de Bëor.'],[[1545,825],'Entre el Ascar y el Gelion','Los Orcos los sitian contra los ríos. Haleth los mantiene unidos hasta que llega Caranthir.','',[[1590,680]]],['estolad','Estolad','Haleth rechaza la oferta de Caranthir y los lleva al oeste.'],['nandungortheb','Nan Dungortheb','Travesía dura. Llegan muchos menos.','',[[1200,590],[1141,560]]],['brethil','Brethil','Cruzan el Brithiach, pasan un tiempo en Talath Dirnen y terminan en este bosque.','',[[772,548],[690,540],[650,700]]]]},
r17d:{m:'B',n:'La Casa de Marach, luego de Hador',s:[['nogrod','Cruzan las Ered Luin','El pueblo más numeroso baja por el camino de los Enanos.'],['estolad','Estolad','Se instalan junto a la gente de Bëor.','',[[1504,822]]],['dorlomin','Dor-lómin','Generaciones después, Hador recibe esta tierra de Fingolfin. Recorrido aproximado.','',[[1141,556],[900,540],[772,548],[620,505]]]]},
r18a:{m:'B',n:'El fuego hacia el oeste y Dorthonion',s:[['angband','Dagor Bragollach','En pleno invierno, ríos de fuego bajan de Thangorodrim. Ard-galen se vuelve un desierto: Anfauglith.','',[],'Angband'],['dorthonion','Dorthonion','Caen Angrod y Aegnor. El bosque se llena de horror.','',[[1040,300]]],['baradeithel','Ered Wethrin','Fingolfin y Fingon resisten en las montañas.','',[[900,320]]],['tolsirion','Tol Sirion','Casi dos años después, Sauron toma la isla. Pasa a llamarse Tol-in-Gaurhoth.','',[[790,350]]]]},
r18b:{m:'B',n:'El fuego hacia el este',s:[['angband','Angband','Glaurung va al frente, ya adulto.'],['hondonada','Hondonada de Maglor','La caballería se quema y el paso queda abierto.','',[[1300,260]]],['thargelion','Thargelion','Los Orcos lo saquean. Caranthir huye al sur con Amrod y Amras.'],['himring','Himring','Maedhros resiste. Es lo único que queda en pie en la frontera.','',[[1450,560]]]]},
r18c:{m:'B',n:'Finrod y Barahir',s:[['nargothrond','Nargothrond','Finrod sube con su ejército.'],['serech','Marjal de Serech','Queda rodeado. Barahir lo salva y recibe su anillo y una promesa.','',[[705,670],[740,480]]],['nargothrond','Nargothrond','Finrod vuelve a su fortaleza. Barahir se queda en Dorthonion.','',[[730,480],[690,670]]]]},
r18d:{m:'B',n:'Celegorm y Curufin',s:[['aglon','Paso de Aglon','La defensa de Himlad se quiebra.'],['nandungortheb','Al norte de Doriath','Escapan hacia el oeste por el borde del reino.','',[[1141,556]]],['nargothrond','Nargothrond','Finrod los recibe.','',[[772,548],[705,670]]]]},
r18e:{m:'B',n:'El duelo de Fingolfin',s:[['baradeithel','Hithlum','Cree que todo está perdido y sale solo a caballo.'],['angband','Puertas de Angband','Desafía a Morgoth, lo hiere siete veces y muere.','',[[880,250]]],['cristhorn','Montañas de Gondolin','Thorondor rescata el cuerpo y lo deja en una cumbre al norte del valle.','v',[[930,300]]]]},
r18f:{m:'B',n:'Húrin y Huor en Gondolin',s:[['brethil','Brethil','Los hermanos pelean contra los Orcos junto a la gente de Haleth.'],['brithiach','Vado de Brithiach','Quedan aislados y cruzan el Sirion.'],['dimbar','Dimbar','Se pierden al pie de las Crissaegrim.'],['gondolin','Gondolin','Las Águilas los llevan. Viven casi un año con Turgon.','v',[[838,530]]],['dorlomin','Dor-lómin','Vuelven por el aire, bajo juramento de silencio.','v',[[640,390]]]]},
r19a:{m:'B',n:'Beren: de Dorthonion a Tol-in-Gaurhoth',s:[['aeluin','Tarn Aeluin','Refugio de Barahir y sus doce. Beren vuelve de una misión y los encuentra muertos.'],['rivil','Fuente del Rivil','Alcanza a los asesinos y recupera el anillo de Barahir. Sigue solo cuatro años.','',[[1000,360]]],['nandungortheb','Nan Dungortheb','Perseguido, cruza las Ered Gorgoroth y el valle de las arañas.','',[[950,440]]],['neldoreth','Neldoreth','Atraviesa la Cintura de Melian y ve bailar a Lúthien.'],['menegroth','Menegroth','Thingol le pide un Silmaril a cambio de la mano de su hija.'],['aelinuial','Aelin-uial','Sale de Doriath por encima de las cascadas del Sirion.','',[[890,760]]],['nargothrond','Nargothrond','Finrod cumple su juramento: deja la corona y parte con él y diez más.','',[[700,790]]],['ivrin','Eithel Ivrin','Suben por el Narog y se disfrazan de Orcos.','',[[575,680]]],['tolsirion','Tol-in-Gaurhoth','Sauron los descubre y los encierra. Finrod muere defendiendo a Beren.','',[[640,498],[728,455]]]]},
r19b:{m:'B',n:'Lúthien va a buscarlo',s:[['menegroth','Menegroth','Thingol la encierra en una casa en lo alto de un haya. Se escapa con un manto de sueño.'],[[838,760],'Borde oeste de Doriath','La encuentra Huan, el perro de Celegorm.'],['nargothrond','Nargothrond','Celegorm y Curufin la retienen. Huan la ayuda a huir.','',[[720,800]]],['tolsirion','Tol-in-Gaurhoth','Huan vence a Sauron. Lúthien derriba la torre y libera a Beren.','',[[690,680],[715,510]]]]},
r19c:{m:'B',n:'Beren y Lúthien, juntos',s:[['tolsirion','Tol Sirion','Entierran a Finrod en la isla.'],[[826,662],'Brethil, cerca de Doriath','Celegorm y Curufin los atacan. Beren queda herido.','',[[765,560]]],[[880,340],'Borde de Anfauglith','Beren se va solo. Lúthien y Huan lo alcanzan con las pieles de lobo y de murciélago.','',[[760,520],[765,390]]],['angband','Angband','Lúthien duerme a Morgoth. Beren saca un Silmaril de la corona.','',[[990,270]]],[[900,640],'Borde de Doriath','Carcharoth le arranca la mano con la joya. Las Águilas los rescatan.','v',[[900,330],[830,440]]],['menegroth','Menegroth','Se presentan ante Thingol. Queda pendiente la caza del Lobo.'],[[1012,600],'Valle del Esgalduin','La Cacería del Lobo, al norte de Menegroth. Muere Carcharoth y también Beren.']]},
r20a:{m:'B',n:'Beren y Lúthien se retiran',s:[['menegroth','Menegroth','Vuelven a la vida como mortales y se despiden de Thingol.'],['tolgalen','Tol Galen','Se van más allá del Gelion y nadie vuelve a hablar con ellos.','',[[1200,840],[1500,900],[1540,1180]]]]},
r20b:{m:'B',n:'Fingon ataca desde el oeste',s:[['baradeithel','Eithel Sirion','Espera la señal de Maedhros. Gwindor ve matar a su hermano y carga antes de tiempo.'],[[1010,238],'Puertas de Angband','La carga llega hasta las puertas y ahí cae en la trampa.','',[[880,240]]],['nirnaeth','Anfauglith','Retroceden rodeados. Gothmog mata a Fingon.']]},
r20c:{m:'B',n:'Otro ejército, desde el sur',s:[['gondolin','Gondolin','Aparece sin aviso con diez mil soldados.'],[[850,300],'Anfauglith','Llega por el Paso del Sirion y se encuentra con Húrin en plena batalla.','',[[760,500],[745,430],[790,345]]],['serech','Marjal de Serech','Húrin y Huor le cubren la retirada con los hombres de Dor-lómin.'],['gondolin','Gondolin','Vuelve sin que descubran el camino.','',[[742,460],[760,505]]]]},
r20d:{m:'B',n:'Maedhros viene del este',s:[['himring','Himring','Uldor lo demora con mentiras.'],[[1130,285],'Anfauglith','Pelea contra Glaurung. Los Orientales de Uldor lo traicionan. Los Enanos de Belegost cubren la retirada.','',[[1260,350]]],['dolmed','Monte Dolmed','Los hijos de Fëanor escapan heridos y vagan por el este.','',[[1370,420],[1500,620]]]]},
r20e:{m:'B',n:'Húrin',s:[['serech','Marjal de Serech','Es el último en pie. Lo capturan vivo.'],['thangorodrim','Thangorodrim','Se niega a decir dónde está Gondolin. Morgoth lo sienta en lo alto y maldice a su familia.','',[[900,310]]]]},
r20f:{m:'B',n:'Los puertos de las Falas',s:[['brithombar','Brithombar','Al año siguiente, Morgoth arrasa la costa.'],['eglarest','Eglarest','También cae el segundo puerto.','',[[262,890]]],['balar','Isla de Balar','Círdan y Gil-galad escapan en barco.','s',[[330,1080],[420,1250]]]]},
r21a:{m:'B',n:'Túrin',s:[['dorlomin','Dor-lómin','Morwen lo manda lejos a los ocho años, para que no lo esclavicen.'],['menegroth','Doriath','Beleg lo encuentra en la frontera. Thingol lo cría como a un hijo.','',[[530,545],[640,545],[772,548],[880,600]]],[[835,575],'Frontera norte','Pelea junto a Beleg contra los Orcos.','',[[900,640]]],[[715,712],'Bosques al sur del Teiglin','Tras la muerte de Saeros se va y vive entre bandidos.','',[[890,700],[800,722]]],['amonrudh','Amon Rûdh','El enano Mîm les da refugio. Beleg vuelve con él.'],[[950,390],'Taur-nu-Fuin','Mîm los traiciona. Los Orcos llevan a Túrin al norte por el Brithiach y Anach. Beleg y Gwindor lo siguen.','',[[706,672],[690,560],[772,548],[874,496]]],[[925,338],'Borde de Anfauglith','Lo liberan de noche. Túrin mata a Beleg sin reconocerlo.'],['ivrin','Eithel Ivrin','Gwindor lo guía hasta las lagunas. Ahí vuelve en sí.','',[[790,395],[735,470],[640,520]]],['nargothrond','Nargothrond','Se vuelve consejero de Orodreth. Impulsa el puente y la guerra abierta.','',[[530,660]]],['tumhalad','Tumhalad','Derrota total. Glaurung saquea Nargothrond y engaña a Túrin.','',[[560,740]]],['dorlomin','Dor-lómin','Corre a buscar a su madre y a su hermana, que ya no están.','',[[560,525]]],['cruces','Cruces del Teiglin','Sigue el rastro de Finduilas y encuentra su túmulo.','',[[560,535],[640,590]]],['ephel','Brethil','Se queda con el Pueblo de Haleth y toma el nombre de Turambar.'],['cabed','Cabed-en-Aras','Mata a Glaurung desde el fondo de la garganta. Ahí termina su historia.']]},
r21b:{m:'B',n:'Morwen y Nienor',s:[['dorlomin','Dor-lómin','Años después que Túrin, se animan a partir.'],['menegroth','Menegroth','Descubren que Túrin ya se había ido.','',[[540,540],[640,560],[772,552],[880,610]]],['aelinuial','Aelin-uial','Salen hacia Nargothrond con Mablung y cruzan en las balsas ocultas.','',[[880,770]]],['amonethir','Amon Ethir','Glaurung las dispersa. Nienor pierde la memoria.'],[[815,745],'Hacia Doriath','Mablung la lleva de vuelta, los atacan Orcos y ella huye.','',[[730,790]]],['cruces','Haudh-en-Elleth','Túrin la encuentra en el túmulo y la llama Níniel.','',[],'Cruces del Teiglin'],['ephel','Ephel Brandir','Vive en Brethil.'],['cabed','Cabed-en-Aras','Recupera la memoria cuando muere el dragón.']]},
r21c:{m:'B',n:'Glaurung',s:[['angband','Angband','Sale con un gran ejército de Orcos.'],['ivrin','Eithel Ivrin','Ensucia las lagunas a su paso.','',[[860,300],[770,400],[720,470]]],['tumhalad','Tumhalad','Destruye al ejército de Nargothrond.'],['nargothrond','Nargothrond','Cruza el puente, saquea la fortaleza y se queda con el tesoro.','',[[560,750]]],['cabed','Cabed-en-Aras','Avanza sobre Brethil y muere al cruzar el Teiglin.','',[[620,740]]]]},
r22a:{m:'B',n:'Húrin, libre',s:[['angband','Angband','Morgoth lo suelta después de veintiocho años.'],[[470,310],'Hithlum','Los suyos desconfían y los Orientales mandan ahí.','',[[850,230],[690,170]]],['dimbar','Dimbar','Busca la entrada a Gondolin. Llama a Turgon a gritos y así revela la zona a los espías.','',[[640,470],[740,520],[772,548]]],['cabed','Cabed-en-Aras','Encuentra a Morwen junto a la piedra de sus hijos. Ella muere esa noche.','',[[720,560]]],['nargothrond','Nargothrond','Mata a Mîm y se lleva el Nauglamír.','',[[650,740]]],['menegroth','Menegroth','Se lo arroja a Thingol. Melian le abre los ojos.','',[[750,810],[880,740]]],[[125,740],'El mar','Se va hacia el oeste. Dicen que se arrojó al agua.','',[[700,760],[430,800],[290,760]]]]},
r22b:{m:'B',n:'Los Enanos de Nogrod',s:[['nogrod','Nogrod','Los artesanos que unieron el Silmaril al Nauglamír mataron a Thingol. Un ejército sale a vengarlos.'],['sarnathrad','Sarn Athrad','Cruza el Gelion. Melian ya se fue y no hay Cintura.','',[[1680,820]]],['menegroth','Menegroth','Saquea las Mil Cavernas y se lleva el tesoro.','',[[1300,770]]],['sarnathrad','Sarn Athrad','Beren y los Elfos Verdes lo emboscan en el vado. El oro termina en el Ascar.','',[[1290,800]]]]},
r22c:{m:'B',n:'El camino del Silmaril',s:[['sarnathrad','Sarn Athrad','Beren recupera el Nauglamír.'],['tolgalen','Tol Galen','Lúthien lo lleva puesto hasta su muerte.','',[[1540,1000],[1520,1200]]],['menegroth','Menegroth','Pasa a su hijo Dior, que reconstruye Doriath. Los hijos de Fëanor atacan: Segunda Matanza.','',[[1440,1180],[1300,900],[1130,770]]],['bocas','Bocas del Sirion','Elwing, la hija de Dior, escapa con la joya.','',[[840,820],[740,900],[745,1080]]]]},
r23a:{m:'B',n:'Tuor',s:[['androth','Cuevas de Androth','Crece con los Elfos de Mithrim, cae esclavo, huye y vive solo.'],['annon','Annon-in-Gelydh','Ulmo lo impulsa a irse. Sale por el túnel bajo las montañas.','',[[500,400]]],['cirith','Cirith Ninniach','La garganta lo lleva hasta el estuario.'],['vinyamar','Vinyamar','Es el primer Hombre en llegar al mar. Encuentra las armas de Turgon y se le aparece Ulmo.','',[[290,436],[240,486],[160,550]]],['ivrin','Eithel Ivrin','Voronwë lo guía. Ven pasar a un hombre apurado hacia el norte: es Túrin.','',[[260,624],[460,606]]],['brithiach','Vado de Brithiach','Cruzan el Sirion en pleno invierno.','',[[660,520]]],['rioseco','Río Seco','Encuentran la entrada escondida.'],['gondolin','Gondolin','Tuor da el mensaje de Ulmo. Turgon decide quedarse.']]},
r23b:{m:'B',n:'La caída y la huida',s:[[[900,330],'Desde el norte','Con la información de Maeglin, Morgoth manda dragones, Balrogs y Orcos por las montañas.'],['gondolin','Gondolin','La ciudad cae durante la fiesta del verano. Tuor e Idril sacan a la gente por un túnel.','',[[862,385]]],['cristhorn','Cristhorn','Glorfindel pelea con un Balrog para salvar a los que huyen.'],['nantathren','Nan-tathren','Bajan por el valle del Sirion y descansan entre los sauces.','',[[762,430],[728,500],[770,590],[815,690],[800,800],[740,890]]],['bocas','Bocas del Sirion','Se unen al pueblo de Elwing junto al mar.','',[[770,1130]]]]},
r24a:{m:'A',n:'El viaje de Eärendil',s:[[[752,425],'Bocas del Sirion','Zarpa en el Vingilot a buscar a sus padres y la costa de Aman.'],[[560,600],'Mares del oeste','No logra pasar. Elwing lo alcanza volando, con el Silmaril.','s',[[690,560]]],['eressea','Tol Eressëa','Con la joya cruza las sombras y las islas.','s',[[520,560]]],['tirion','Tirion','Desembarca. Camina solo por una ciudad vacía, porque es día de fiesta.','s',[[440,524]]],['valmar','Valmar','Pide ayuda por Elfos y Hombres ante los Valar, y lo escuchan.']]},
r24b:{m:'A',n:'La Hueste del Oeste',s:[['valmar','Valinor','Los Valar se preparan para la guerra.'],['alqualonde','Alqualondë','Los Teleri aportan los barcos, sin bajar a tierra.','',[[384,515],[440,460]]],['angband','Angband','La Guerra de la Cólera termina con Morgoth y hunde casi todo Beleriand. Solo sobrevive el extremo este, que después se llama Lindon.','s',[[560,380],[690,290]]]]},
r24c:{m:'B',n:'Los hijos de Fëanor y los Puertos',s:[['amonereb','Desde el este','Los hijos de Fëanor que quedan reclaman el Silmaril.'],['bocas','Bocas del Sirion','Tercera Matanza. Maedhros y Maglor se llevan a Elrond y Elros.','',[[1100,1000],[860,1040]]],[[600,1330],'El mar','Elwing se arroja al agua. Ulmo la convierte en ave y vuela hasta Eärendil.','v']]},
r24d:{m:'B',n:'La Guerra de la Cólera',s:[[[60,700],'Desde el mar','Llega la Hueste de los Valar. El capítulo no detalla el desembarco.'],['ardgalen','Anfauglith','La batalla final. Los dragones alados caen ante Eärendil y las Águilas.','',[[400,760],[690,560],[780,380]]],['angband','Angband','Morgoth es vencido y expulsado. Eönwë guarda los dos Silmarils que quedan.']]},
r25a:{m:'D',n:'Ar-Pharazôn va a la Tierra Media',s:[['numenor','Númenor','El rey quiere ser señor de la Tierra Media.'],['umbar','Umbar','Desembarca con una flota enorme.','s',[[500,1040],[850,1180]]],['mordor','Hacia Mordor','Los siervos de Sauron huyen. Él se entrega.','',[[1300,1230]]],['umbar','Umbar','Lo embarcan como prisionero.','',[[1330,1120]]],['numenor','Númenor','En pocos años pasa de prisionero a consejero del rey.','s',[[800,1270],[420,1090]]]]},
r25b:{m:'C',n:'Los Fieles',s:[['andunie','Andúnië','Los amigos de los Elfos viven en el oeste de la isla.'],['romenna','Rómenna','Los reyes los obligan a mudarse al este, para vigilarlos.','',[[560,470],[760,500],[985,570]]],['armenelos','Armenelos','Isildur roba de noche un fruto de Nimloth, el Árbol Blanco.','',[[1080,600]]],['romenna','Rómenna','Vuelve malherido, pero el fruto se salva.','',[[1090,650]]],[[1330,650],'Frente a Rómenna','Elendil espera en los barcos mientras zarpa la flota del rey.','s']]},
r25c:{m:'A',n:'La Gran Armada',s:[['numenor','Númenor','Ar-Pharazôn, viejo y temeroso de morir, navega contra los Valar.'],['eressea','Tol Eressëa','Sus barcos rodean la isla.','s',[[540,590]]],['tirion','Costa de Aman','Desembarca. Los Valar llaman a Ilúvatar y el mundo cambia de forma: Númenor se hunde y Aman queda fuera de él.','s',[[440,530]]]]},
r25d:{m:'D',n:'El viaje de Elendil',s:[['numenor','Númenor','La tormenta arrastra nueve barcos hacia el este.'],['mithlond','Lindon','Elendil llega al norte y se hace amigo de Gil-galad.','s',[[330,700],[440,500],[470,408]]],['annuminas','Annúminas','Funda Arnor.']]},
r25e:{m:'D',n:'El viaje de Isildur y Anárion',s:[['numenor','Númenor','Los barcos de los hermanos van a parar más al sur.'],['pelargir','Bocas del Anduin','Suben por el río.','s',[[560,980],[1000,1090],[1236,1098]]],['osgiliath','Osgiliath','Fundan Gondor. La sede de los dos tronos queda sobre el río.','',[[1335,975]]]]},
r26a:{m:'D',n:'Los Anillos y la guerra en Eregion',s:[['ostinedhil','Ost-in-Edhil','Sauron, disfrazado, enseña a los herreros Elfos. Celebrimbor hace los Tres sin él.'],['orodruin','Orodruin','Sauron forja el Único y los Elfos lo descubren.','',[[1080,700],[1280,800]]],['ostinedhil','Eregion','Invade y destruye el país. Khazad-dûm cierra sus puertas.','',[[1350,790],[1150,720],[960,640]]],['imladris','Imladris','Elrond funda un refugio en el norte.']]},
r26b:{m:'D',n:'La Última Alianza',s:[['mithlond','Lindon','Gil-galad marcha hacia el este.'],['amonsul','Amon Sûl','Se reúne con Elendil.','',[[780,360]]],['imladris','Imladris','Juntan el ejército.'],['dagorlad','Dagorlad','Cruzan las montañas, bajan por el Anduin y ganan la batalla.','',[[1140,420],[1186,600],[1290,730]]],['baraddur','Barad-dûr','Siete años de sitio. Mueren Gil-galad y Elendil. Isildur corta el Anillo.']]},
r26c:{m:'D',n:'El camino del Anillo Único',s:[['baraddur','Mordor','Isildur se queda con el Anillo.'],['gladios','Campos Gladios','Los Orcos lo emboscan camino al norte. El Anillo cae al Anduin y se pierde.','',[[1370,800],[1240,680]]],['hithaeglir','Montañas Nubladas','Siglos después aparece en el fondo de las montañas.'],['comarca','La Comarca','Termina en manos de un Hobbit.','',[[960,372]]],['imladris','Rivendel','Se decide destruirlo.','',[[930,350]]],['orodruin','Orodruin','Vuelve al fuego donde fue hecho. Fin de la Tercera Edad.','',[[1120,560],[1220,700],[1370,860]]]]}
};
/* ============ CAPÍTULOS ============ h: ancla · t: título · m: mapa inicial · d: orientación · r: rutas · p: lugares */
const CAPS=[
{h:'intro',t:'Ainulindalë y Valaquenta',c:'Ainulindalë y Valaquenta',m:'A',d:'Estos dos textos casi no tienen geografía: cuentan la creación del mundo y presentan a los Valar. Alcanza con saber que Aman está al oeste, la Tierra Media al este y el Gran Mar en el medio.',r:[],p:'Aaman Abelegaer Ataniquetil Amandos Alorien'},
{t:'Del principio de los días',m:'A',d:'El mundo todavía es plano y lo iluminan dos lámparas gigantes. Melkor se instala en el norte. El mapa muestra cómo queda el mundo después del capítulo: Almaren y las lámparas están marcadas donde estuvieron.',r:['r1a','r1b'],p:'Aalmaren Ailluin Autumno Avalinor Avalmar Aarboles Apelori Ataniquetil Amandos'},
{t:'De Aulë y Yavanna',m:'A',d:'No hay viajes en este capítulo. Aulë crea a los Enanos, que quedan dormidos bajo las montañas de la Tierra Media. Yavanna piensa en los bosques, que todavía están a oscuras.',r:[],p:'Avalinor Aeredluin Ahithaeglir'},
{t:'De la llegada de los Elfos y el cautiverio de Melkor',m:'A',d:'La escena se va al otro extremo del mapa: Cuiviénen está muy al este. Desde ahí empieza la Gran Marcha, y en cada obstáculo del camino se separa un grupo. Seguila paso a paso y vas a entender los nombres de los pueblos Elfos.',r:['r3c','r3a','r3b','r3d'],p:'Acuivienen Aorocarni Ahelcar Averde Aanduin Ahithaeglir Aeriador Aeredluin Autumno'},
{t:'De Thingol y Melian',m:'B',d:'Capítulo corto y muy localizado: el bosque de Nan Elmoth, en el este de Beleriand. Los Noldor de Finwë están al oeste y los Teleri de Elwë al este. El bosque queda justo entre los dos campamentos.',r:['r4a','r4b'],p:'Bnanelmoth Bgelion Bdoriath'},
{t:'De Eldamar y los príncipes de los Eldalië',m:'A',d:'Los Elfos cruzan el mar. En Aman, casi todo pasa alrededor de un solo punto: el paso de Calacirya, con Tirion adentro, el puerto de Alqualondë al norte y Tol Eressëa enfrente.',r:['r5a','r5b'],p:'Atirion Acalacirya Aalqualonde Aeressea Aeldamar Ataniquetil Avalmar'},
{t:'De Fëanor y el desencadenamiento de Melkor',m:'A',d:'Todo transcurre en Valinor, sin viajes. Los Noldor viven en Tirion, los Valar en Valmar y Melkor queda libre entre ellos.',r:[],p:'Atirion Avalmar Amandos Alorien Aarboles'},
{t:'De los Silmarils y la inquietud de los Noldor',m:'A',d:'La pelea entre Fëanor y Fingolfin parte en dos a los Noldor. Aparece un lugar nuevo, Formenos, lejos de Tirion, en el norte de Valinor.',r:['r7a','r7b'],p:'Atirion Aformenos Aaraman Avalmar'},
{t:'Del oscurecimiento de Valinor',m:'A',d:'Fijate en la trampa: todos buscan a Melkor en el norte, pero él baja en secreto hasta Avathar, en el sur. El golpe entra por el lado que nadie vigila.',r:['r8a'],p:'Aavathar Ahyarmentir Aarboles Avalmar Ataniquetil Aformenos Aaraman'},
{t:'De la huida de los Noldor',m:'A',d:'Los Noldor suben por la costa de Aman hasta donde el mar se angosta. Ahí se dividen: unos cruzan en barco, otros a pie por el hielo y otros vuelven. En el mapa de Beleriand se ve qué hace Morgoth al llegar.',r:['r9a','r9b','r9c','r9d','r9e'],p:'Atirion Aalqualonde Aaraman Ahelcaraxe Alosgar Blammoth Bangband Bnandungortheb'},
{t:'De los Sindar',m:'B',d:'Volvemos atrás en el tiempo: es lo que pasaba en Beleriand mientras los Noldor vivían en Aman. Doriath está en el centro, los Enanos en las montañas del este y Círdan en la costa. En la Primera Batalla, los Orcos bajan por los dos lados de Doriath.',r:['r10a','r10b','r10d','r10c'],p:'Bdoriath Bmenegroth Bnogrod Bbelegost Bossiriand Bfalas Beglarest Bbrithombar Bamonereb Bnanelmoth'},
{t:'Del Sol y la Luna y el ocultamiento de Valinor',m:'A',d:'Aman se cierra: los Valar levantan todavía más las Pelóri y siembran el mar de islas y sombras. Las Islas Encantadas aparecen en el mapa a partir de este capítulo.',r:[],p:'Aislas Apelori Acalacirya Aeressea Avalmar'},
{t:'De los Hombres',m:'A',d:'Los Hombres despiertan muy lejos, en Hildórien, más allá de Cuiviénen. Todavía falta mucho para que lleguen a Beleriand.',r:['r12'],p:'Ahildorien Aeredluin'},
{t:'Del retorno de los Noldor',m:'B',d:'A partir de acá, casi todo el libro pasa en este mapa. Los Noldor entran por el noroeste, y Hithlum y el lago Mithrim son su primera base. Angband está al nordeste, del otro lado de la llanura de Ard-galen. Al final del capítulo cada familia se instala en una zona distinta.',r:['r13a','r13b','r13c','r13d','r13e'],p:'Blosgar Blagomithrim Bbaradeithel Bthangorodrim Bangband Bardgalen Bhimring Bnargothrond Bvinyamar'},
{t:'De Beleriand y sus reinos',m:'B',rei:1,d:'Es el capítulo más geográfico y el que más cuesta. Regla para ubicarte: las familias de los tres hijos de Finwë se reparten el norte. La de Fingolfin al oeste, la de Finarfin en el centro y la de Fëanor al este. Al sur, detrás de esa línea, están Doriath y Círdan.',r:['r14'],p:'Bhithlum Bdorlomin Bnevrast Bvinyamar Bdorthonion Btolsirion Bnargothrond Bfalas Bdoriath Bmenegroth Baelinuial Bandram Bhimring Bhimlad Bhondonada Bthargelion Bossiriand Bgelion Bsirion'},
{t:'De los Noldor en Beleriand',m:'B',d:'Fijate en dos lugares: Nevrast, en la costa, donde vive Turgon, y un valle escondido entre las montañas, al este del Sirion. Mientras tanto, Galadriel vive en Doriath.',r:['r15'],p:'Bvinyamar Bnevrast Bgondolin Bechoriath Bmenegroth Bnargothrond'},
{t:'De Maeglin',m:'B',d:'Todo ocurre en la franja que va de Gondolin a Nan Elmoth, pasando por el borde norte de Doriath. El mismo camino se recorre tres veces: la ida de Aredhel, la vuelta con su hijo y la persecución de Eöl.',r:['r16a','r16b','r16c'],p:'Bgondolin Bbrithiach Bnandungortheb Barossiach Bhimlad Bnanelmoth'},
{t:'De la llegada de los Hombres al Occidente',m:'B',d:'Tres pueblos cruzan las Ered Luin y paran primero en Estolad. Después se separan: la Casa de Bëor va a Dorthonion, el Pueblo de Haleth a Brethil y la Casa de Hador a Dor-lómin. Conviene retener esos tres destinos.',r:['r17a','r17b','r17c','r17d'],p:'Bestolad Bossiriand Bthargelion Bladros Bdorthonion Bbrethil Bdorlomin'},
{t:'De la ruina de Beleriand y la caída de Fingolfin',m:'B',d:'La Dagor Bragollach rompe la línea del norte. Son seis rutas cortas, casi todas al mismo tiempo. Después de este capítulo, tres lugares del mapa cambian de nombre.',r:['r18a','r18b','r18c','r18d','r18e','r18f'],p:'Bangband Bardgalen Bdorthonion Btolsirion Bserech Bhimring Bhondonada Bbaradeithel Bnargothrond Bbrethil Bgondolin'},
{t:'De Beren y Lúthien',m:'B',d:'La historia arranca en Dorthonion y va y viene entre tres lugares: Doriath, Nargothrond y la isla de Sauron en el Paso del Sirion. Recién al final sube a Angband. Son tres rutas, en orden.',r:['r19a','r19b','r19c'],p:'Baeluin Bdorthonion Bneldoreth Bmenegroth Bnargothrond Btolsirion Bangband Bbrethil'},
{t:'De la Quinta Batalla: Nirnaeth Arnoediad',m:'B',d:'El plan es una pinza sobre Anfauglith: Fingon desde el oeste y Maedhros desde el este. Mirá las rutas de los dos juntas.',r:['r20b','r20d','r20c','r20e','r20f','r20a'],p:'Bardgalen Bbaradeithel Bhimring Bserech Bgondolin Bangband Bnirnaeth Bbalar Btolgalen'},
{t:'De Túrin Turambar',m:'B',d:'Túrin se mueve sobre todo por el oeste, entre el Sirion y el Narog. Cada lugar es una etapa con un nombre nuevo: Doriath, Amon Rûdh, Nargothrond, Brethil. Las Cruces del Teiglin son el nudo por donde pasan todos.',r:['r21a','r21b','r21c'],p:'Bdorlomin Bmenegroth Bamonrudh Bivrin Bnargothrond Btumhalad Bcruces Bbrethil Bcabed Bamonethir'},
{t:'De la ruina de Doriath',m:'B',d:'Húrin recorre los lugares donde vivió su familia. Después la historia va del centro al este, vuelve y termina en la costa sur.',r:['r22a','r22b','r22c'],p:'Bmenegroth Bnargothrond Bcabed Bnogrod Bsarnathrad Btolgalen Bbocas Bascar'},
{t:'De Tuor y la caída de Gondolin',m:'B',d:'Tuor sale de Hithlum hacia la costa y después repite el camino que hizo Turgon en el capítulo 15: de Vinyamar a Gondolin. Al final, el camino sigue el Sirion hasta el mar.',r:['r23a','r23b'],p:'Bandroth Bvinyamar Bivrin Bbrithiach Bgondolin Bcristhorn Bnantathren Bbocas'},
{t:'Del viaje de Eärendil y la Guerra de la Cólera',m:'A',d:'La historia vuelve a cruzar el mar, esta vez hacia el oeste. En Beleriand solo resisten las Bocas del Sirion y la isla de Balar.',r:['r24c','r24a','r24b','r24d'],p:'Aeressea Atirion Avalmar Aislas Bbocas Bbalar Bangband Bossiriand'},
{h:'akallabeth',t:'Akallabêth',c:'Akallabêth',m:'C',d:'Segunda Edad. Los Hombres fieles reciben una isla con forma de estrella en medio del mar. El oeste mira a Aman, que tienen prohibido, y el este mira a la Tierra Media. Esa tensión entre las dos costas explica todo el relato.',r:['r25b','r25a','r25c','r25d','r25e'],p:'Cmeneltarma Carmenelos Cromenna Candunie Dumbar Dlindon Dgondor Darnor Anumenor'},
{h:'anillos',t:'De los Anillos de Poder y la Tercera Edad',c:'De los Anillos de Poder',m:'D',d:'Este es el mapa que quizás ya conocés de El Señor de los Anillos. Beleriand estaba al oeste de las Ered Luin, donde ahora hay mar. La primera parte gira en torno a Eregion y Mordor, y la segunda, a los reinos de Arnor y Gondor.',r:['r26a','r26b','r26c'],p:'Dostinedhil Dmordor Dbaraddur Dorodruin Dlindon Dimladris Dkhazad Dlorien Darnor Dgondor Dosgiliath Dminasanor Dminasithil Dgladios Ddolguldur Derebor'}];
