/* ============ TIERRA MEDIA, TERCERA EDAD ============
   Todo se define una sola vez, en las coordenadas del mapa de referencia (787 × 622), y cada mapa es un recorte ampliado.
   Geometría adaptada de "Sketch Map of Middle-earth", "Sketch Map of The Shire", "Battle of the Pelennor Fields" y
   "Elvenking, Erebor, Esgaroth", de Ian Alexander / Chiswick Chap (Wikimedia Commons, CC BY-SA 4.0). */
const TM={
tierra:[[[241,-1000],[241,3],[248,11],[248,15],[244,17],[225,18],[204,14],[193,16],[192,20],[202,23],[206,30],[205,34],[197,38],[178,39],[159,34],[156,28],[160,14],[158,12],[154,11],[128,21],[82,34],[66,41],[50,53],[47,60],[52,67],[66,73],[67,76],[38,87],[24,96],[13,109],[11,116],[12,124],[16,134],[25,146],[35,154],[45,158],[50,158],[53,155],[56,144],[69,145],[101,152],[112,153],[124,149],[132,138],[124,151],[112,160],[95,166],[65,172],[57,175],[50,183],[50,196],[53,204],[59,213],[66,218],[76,223],[81,230],[88,234],[119,243],[136,253],[142,252],[155,245],[150,259],[152,272],[158,278],[166,279],[172,275],[176,264],[180,265],[178,292],[189,305],[195,307],[215,298],[221,299],[223,316],[220,336],[221,342],[226,346],[234,345],[226,353],[224,363],[232,414],[226,425],[202,444],[200,447],[202,451],[252,439],[265,440],[277,445],[285,438],[302,436],[303,426],[311,423],[326,420],[363,418],[382,414],[391,416],[395,420],[392,428],[383,434],[393,454],[400,462],[405,465],[411,464],[419,454],[434,445],[440,445],[447,450],[454,451],[471,452],[492,449],[504,444.5],[488,452],[473,460],[462,470],[455,481],[452,494],[453,506],[447,512],[446,516],[451,523],[468,533],[455,534],[446,538],[421,563],[410,570],[402,572],[376,573],[368,578],[366,584],[366,594],[363,601],[373,597],[388,586],[408,587],[406,593],[424,597],[406,602],[372,607],[362,613],[359,621],[359,1500],[2500,1500],[2500,-1000]],
 [[427,484],[431,476],[436,472],[441,476],[440,486],[434,489]]],
macizo:[
 [1,[[126,158],[137,162],[138,166],[130,176],[129,191],[142,196],[156,196],[171,187],[182,192],[181,196],[159,201],[142,200],[151,210],[152,222],[145,228],[130,228],[111,223],[105,211],[97,205],[97,186],[110,182],[110,172],[118,168],[118,160]]],
 [1,[[143,18],[126,30],[129,34],[118,38],[122,44],[113,57],[118,67],[110,90],[108,101],[115,112],[108,126],[109,136],[121,136],[99,140],[92,144],[76,139],[68,130],[79,126],[74,116],[80,112],[66,102],[64,96],[86,91],[73,71],[86,65],[80,60],[82,56],[69,38],[91,40],[107,30],[125,27]]],
 [1.05,[[353,330],[371,326],[387,333],[393,344],[405,342],[417,348],[410,354],[416,359],[415,364],[429,366],[439,372],[453,373],[463,380],[474,378],[488,382],[513,384],[530,387],[530,391],[517,393],[522,403],[509,398],[500,409],[501,394],[493,396],[496,408],[489,407],[478,394],[473,399],[461,394],[456,403],[454,384],[445,399],[437,401],[439,381],[437,387],[429,378],[413,380],[418,389],[404,390],[390,384],[400,372],[377,372],[382,364],[367,363],[367,371],[358,369],[353,362],[341,375],[319,384],[335,366],[303,368],[297,375],[299,378],[286,380],[277,373],[287,362],[309,363],[342,354],[360,350],[364,337],[353,338]]],
 [1,[[559,340],[578,337],[583,346],[614,349],[630,348],[636,344],[653,347],[665,350],[680,344],[692,346],[717,339],[730,332],[766,334],[739,341],[747,342],[740,348],[722,348],[699,354],[692,369],[677,375],[679,384],[652,392],[655,398],[647,405],[622,401],[643,384],[655,381],[664,367],[677,362],[675,356],[653,362],[626,357],[627,362],[606,368],[610,357],[584,353],[567,352],[572,346],[560,348]]],
 [1.05,[[554,344],[546,345],[541,346],[547,357],[544,361],[548,370],[547,377],[553,392],[549,411],[552,418],[547,429],[545,444],[554,460],[560,473],[568,482],[582,484],[606,480],[634,483],[670,484],[711,479],[734,463],[735,454],[753,452],[751,444],[762,440],[768,430],[745,418],[742,438],[729,448],[713,462],[691,468],[668,461],[656,469],[638,474],[598,469],[566,461],[576,454],[572,443],[576,438],[563,424],[579,420],[614,417],[600,408],[576,408],[565,404],[572,396],[563,384],[565,384],[558,374],[560,363],[561,355]]],
 [.55,[[516,307],[504,310],[494,316],[487,320],[490,329],[492,337],[510,336],[505,331],[509,323],[519,322],[517,319],[520,307]]],
 [.55,[[473,323],[481,326],[483,338],[481,341],[472,340],[475,337],[470,333]]],
 [.8,[[609,87],[619,85],[632,84],[683,82],[704,85],[708,92],[701,96],[672,100],[661,97],[628,100],[611,95]]],
 [.95,[[572,72],[556,73],[549,66],[535,70],[513,68],[497,67],[503,71],[453,70],[451,74],[418,65],[416,55],[433,54],[465,51],[522,58],[545,58],[568,63]]],
 [1.05,[[324,39],[336,33],[372,43],[402,58],[411,56],[413,66],[433,107],[435,130],[434,150],[423,156],[431,162],[425,175],[415,180],[418,186],[407,197],[414,209],[414,212],[409,216],[396,222],[396,231],[383,248],[388,252],[377,286],[373,305],[361,308],[356,298],[343,303],[343,308],[331,309],[330,301],[355,269],[351,263],[368,244],[372,231],[366,220],[377,212],[381,199],[386,190],[375,184],[390,174],[400,155],[405,134],[411,129],[415,111],[415,99],[407,92],[371,90],[354,82],[357,79],[380,84],[403,82],[391,64],[369,51],[324,42]]],
 [.5,[[273,120],[291,118],[290,125],[301,134],[304,143],[291,145],[288,134],[274,126]],1],
 [.4,[[240,144],[246,143],[251,150],[260,153],[259,158],[247,159],[244,151]],1],
 [.5,[[181,117],[176,109],[179,99],[185,88],[179,84],[200,74],[206,86],[193,101],[188,110],[196,115]],1],
 [.75,[[698,237],[690,239],[684,248],[694,254],[685,266],[692,269],[680,278],[705,280],[733,281],[718,265],[706,239]]]],
sierra:[[.7,1,[[477,129],[485,128],[495,127],[506,129]]],[.6,1.2,[[170,143],[176,147],[180,151]],1],[.45,.8,[[157,138],[159,145]],1],[.45,1,[[244,104],[262,100],[272,106]],1]],
pico:[[552.5,86,2.1],[588,373,1.9],[299,140.5,.75],[392,203,1.7],[395,215,1.5],[411,60,1.7],[525,389,1.3],[607,362.5,.9]],
bosque:[
 [[[528,86],[511,80],[478,80],[462,89],[457,98],[458,105],[470,121],[473,128],[472,136],[478,146],[480,166],[490,181],[491,190],[489,196],[492,204],[485,207],[487,213],[472,224],[462,225],[461,231],[494,244],[524,244],[530,236],[549,229],[554,221],[554,209],[531,196],[528,189],[553,186],[545,169],[558,148],[555,132],[562,130],[562,126],[556,118],[545,111]],1.15],
 [[[415,217],[406,219],[402,224],[400,230],[402,235],[424,243],[432,242],[436,240],[441,231],[445,223],[441,216],[428,213.5]],.95],
 [[[391,255],[409,260],[420,261],[426,267],[426,277],[423,284],[422,293],[409,297],[383,299],[375,295],[372,286],[374,278],[379,273],[383,264]],1],
 [[[235,142],[233,142],[227,146],[225,152],[227,157],[237,158],[242,156],[240,153],[237,145]],.8],
 [[[259,137],[266,135],[270,139],[266,142],[261,141]],.8],
 [[[350,127],[368,124],[385,126],[384,139],[366,140],[352,140]],.95,1],
 [[[506,374],[517,373],[523,377],[520,381],[508,380]],.8],
 [[[536,352],[540,350],[545,362],[545,376],[549,395],[543,404],[539,394],[541,376],[537,364]],.8]],
rio:[
 [3,[[205,105],[214,109],[226,110],[230,113],[230,119],[221,129],[220,137],[226,142],[223,151],[224,159],[231,159],[239,171],[239,179],[229,189],[216,193],[208,198],[200,210],[199,220],[170,221],[165,226],[166,232],[164,236],[154,244]]],
 [3,[[408,92],[401,98],[379,99],[366,115],[357,118],[346,146],[346,168],[341,185],[332,188],[317,198],[308,201],[297,220],[263,236],[251,251],[238,266],[224,290],[220,298]]],
 [5,[[415,70],[441,85],[444,103],[450,126],[456,136],[458,146],[461,176],[459,200],[449,214],[447,224],[438,235],[438,242],[449,254],[469,261],[466,270],[474,275],[484,276],[479,284],[490,293],[484,305],[481,320],[484,328],[484,338],[490,346],[496,358],[516,367],[528,369],[536,382],[536,393],[527,401],[529,418],[528,425],[519,436],[506,443]]],
 [2.5,[[363,308],[359,312],[358,320],[355,325],[329,325],[322,329],[301,324],[292,334],[281,340],[269,339],[265,332],[252,329],[243,332],[235,345]]],
 [2.5,[[398,283],[415,295],[430,303],[435,306],[432,330],[434,345],[449,352],[466,357],[480,360],[500,364],[511,367]]],[1,[[466,357],[478,355],[490,350]]],[1,[[474,358],[484,357],[494,357]]],
 [2.5,[[553,88],[555,97]]],[3,[[554,103],[553,115],[561,124],[562,134],[579,145],[582,152],[600,162],[620,159],[652,166],[658,168]]],
 [2.5,[[635,98],[632,102],[638,110],[658,116],[652,133],[664,148],[656,167],[662,179],[663,194],[672,197],[687,198],[696,194],[714,194],[723,202]]],
 [2.5,[[115,81],[122,73],[144,75],[148,86],[154,97],[155,113],[142,124],[132,138]]],[1.8,[[127,35],[126,41],[150,52],[153,59],[147,76]]],[1.8,[[181,96],[160,106],[152,116]]],
 [2,[[414,134],[409,133],[392,135],[388,144],[382,149],[377,161],[354,179],[341,184]]],[1.8,[[364,221],[354,219],[331,224],[319,218],[298,218]]],
 [1.2,[[416,214.5],[420,222],[429,230.5],[438,236.5]]],[1,[[404,221],[410,222],[418,222]]],[1.3,[[424,263],[440,258],[452,255]]],[1.3,[[432,160],[446,163],[460,166]]],
 [1.2,[[409,346],[409.5,336],[418,331],[432,328]]],[1.3,[[402,373],[398,395],[394,415]]],[1.3,[[432,378],[425,392],[410,405],[396,416]]],[1.4,[[455,392],[452,415],[443,430],[441,445]]],[1.3,[[485,400],[490,420],[498,442]]],[1.2,[[515,392],[520,405],[527,412]]],
 [1.4,[[552,440],[535,437],[519,437]]],[1.4,[[552,500],[500,505],[454,506]]],[.8,[[553,386],[545,388.5],[536,389]]],
 [1.4,[[486,92.8],[506.7,96.5],[516.7,97.3],[532,96.8],[542,96],[553.5,100]]],[1,[[493.8,126.8],[485,122],[479,118],[476.2,114.5],[478.5,110],[485,106.5],[492.5,101.8],[506,96.4]]]],
lago:[[[723,202],[724,214],[711,232],[711,242],[718,249],[720,269],[742,250],[753,247],[773,266],[770,247],[781,236],[784,221],[779,214],[778,201],[769,198],[763,208],[748,210],[730,208]],
 [[192,110],[198,109],[207,103],[208,99],[204,93],[199,99],[190,109]],[[484,327],[491,331],[492,337],[488,342],[484,336]],
 [[554,97],[556.5,98],[557,101],[555.5,104],[553.5,102.5],[553,99]],[[612,449],[622,440],[640,432],[648,431],[651,440],[646,450],[630,456],[618,455]],[[414.3,212.6],[416.2,212.8],[416.6,214.6],[414.8,214.8]]],
pantano:[[[544,337],[532,343],[519,345],[512,343],[510,340],[514,330],[522,325],[537,326]],[[272,137],[281,141],[279,145],[273,143]],[[455,165],[462,164],[464,170],[457,171]],[[503,350],[516,349],[520,360],[506,361]],[[534,102],[548,103],[550,110],[540,112]]],
senda:[
 [[132,143],[143,146],[193,145],[226,142],[238,140],[252,142],[260,147],[284,147],[304,146],[318,140],[340,140],[347,143],[370,144],[388,143.5],[396,142]],
 [[396,142],[404,140],[411,138],[420,139.5],[433,144],[445,149],[459,155],[472.5,159],[495,158],[524,153],[564,147]],
 [[258,146],[262,170],[285,200],[297,219],[315,255],[340,295],[357,323],[372,328],[390,331],[407,334],[420,346],[431,358],[453,369],[474,373],[501,377],[518,382],[530,388]],
 [[531,391],[536.5,387],[543,387.5],[550,387]],[[543,387.5],[543,377],[541,366],[542,358],[539,348],[543,341],[556,337]],[[543,387.5],[541,405],[538,425],[530,440],[520,470],[515,510]],
 [[471,121],[479.5,114],[492,106],[503,101],[517,95]],
 [[570,351],[580,354],[590,358],[600,361],[607,364]],[[607,364.5],[598,369],[589,372]],[[553,386],[558,383.4],[563,383]],[[557,352],[564,353.5],[571,352]]]
};
/* recorte: x, y = esquina en el mapa de referencia · e = ampliación · w, h = tamaño en el mapa propio */
const VISTA={},SIN_MAR=[[-4000,-4000],[9000,-4000],[9000,9000],[-4000,9000]];
const recorte=(id,n,x,y,e,w,h,mas={})=>{VISTA[id]=[x,y,e];
 const t=p=>p.map(([a,b])=>[(a-x)*e,(b-y)*e]),ve=p=>{const X=p.map(q=>q[0]),Y=p.map(q=>q[1]);return Math.max(...X)>-300&&Math.min(...X)<w+300&&Math.max(...Y)>-300&&Math.min(...Y)<h+300},
  alto=Math.min(44,13+3.2*e),paso=11+2.6*e,g=Math.sqrt(e/2.5),todo=k=>[...(TM[k]||[]),...(mas[k]||[])];
 MAPAS[id]={n,w,h,tierra:mas.mar?TM.tierra.map(t).filter(ve):[SIN_MAR],
  macizo:todo('macizo').map(([k,p,b])=>[alto*k,t(p),b]).filter(q=>ve(q[1])),
  sierra:[...todo('sierra').map(([k,a,p,b])=>[alto*k,a*e,t(p),b]),...todo('pico').map(([a,b,k])=>[alto*k,0,t([[a,b],[a+.1,b]])])].filter(q=>ve(q[2])),
  bosque:todo('bosque').map(([p,k,pino])=>[t(p),paso*k,pino]).filter(q=>ve(q[0])),
  rio:todo('rio').map(([a,p])=>[a*g,t(p)]).filter(q=>ve(q[1])),lago:todo('lago').map(t).filter(ve),pantano:todo('pantano').map(t).filter(ve),
  senda:todo('senda').map(t).filter(ve),trazo:(mas.trazo||[]).map(([a,p])=>[a,t(p)])}};
const aro=(x,y,r)=>[...Array(13)].map((_,i)=>[x+Math.cos(i/12*6.283)*r,y+Math.sin(i/12*6.283)*r]);
recorte('M','Tierra Media',0,0,2.5,1970,1560,{mar:1});
recorte('R','De Bree a Moria',246,98,10.8,1780,1300);
recorte('L','Rohan y Lórien',340,190,10,1800,1600,{trazo:[[4,aro(352,302,1.5)]]});
recorte('G','Gondor',345,288,6.4,1800,1360,{mar:1,macizo:[[.45,[[534,395],[541,394],[545,400],[540,404],[534,401]]]]});
recorte('N','Mordor',528,331,19.5,1900,1250,{macizo:[[.5,[[563,359],[566,358],[569,372],[568,386],[566,388],[566,374]]]]});
recorte('W','Las Tierras Ásperas',375,40,7.2,1800,1404);

/* ============ REINOS ============
   [libro, lugar que lleva el nombre, quién gobierna, color, puntos en el mapa de referencia]
   quién: «nombre:capítulo» vale hasta ese capítulo inclusive, así ningún cartel cuenta algo antes de tiempo. Sin capítulo vale hasta el final, y «-» es que todavía no está.
   Los límites que da el libro son pocos (ríos y montañas), el resto es aproximado.
   color por raza: 0 hombres · 6 hombres de Rohan · 8 elfos noldor · 4 elfos silvanos · 7 enanos · 1 hobbits · 2 el enemigo · 3 otros */
const REINOS_TM=[
['h a','comarca','Hobbits',1,[[164,140],[172,128],[190,122],[210,124],[222,136],[228,144],[227,156],[232,166],[222,178],[205,182],[186,178],[170,168],[163,155]]],
['h a','rivendel','Elrond',8,[[387,147],[385,136],[393,130],[404,133],[409,141],[403,149],[395,151]]],
['h','reyelfo','Elfos del Bosque',4,[[457,92],[478,78],[511,78],[530,84],[546,106],[560,119],[563,128],[548,131],[530,130],[508,127],[494,123],[476,126],[467,118],[455,104]]],
['a','reyelfo','Thranduil',4,[[457,92],[478,78],[511,78],[530,84],[546,106],[560,119],[563,128],[548,131],[530,130],[508,127],[494,123],[476,126],[467,118],[455,104]]],
['h','dolguldur','Nigromante:18',2,[[461,222],[474,212],[488,207],[506,206],[530,211],[551,215],[548,229],[530,238],[522,246],[495,246],[461,233]]],
['a','dolguldur','Sauron:6-3',2,[[461,222],[474,212],[488,207],[506,206],[530,211],[551,215],[548,229],[530,238],[522,246],[495,246],[461,233]]],
['h','erebor','Smaug:14',2,[[539,79],[552,73],[566,77],[571,88],[562,96],[546,96],[538,89]]],
['h','erebor','-:14 Thorin:18 Dáin',7,[[541,81],[552,74],[564,79],[566,87],[558,89.5],[546,89.5]]],
['h','valle','-:18 Bardo',0,[[545,90.5],[566,89.5],[571,95],[561,97],[548,97]]],
['h','esgaroth','El_Gobernador',0,[[547,98],[561,97.5],[564,104],[555,109],[546,105]]],
['h','hierro','Dáin:18 Enanos',7,[[606,86],[632,80],[684,78],[704,82],[704,92],[698,101],[672,104],[628,104],[607,97]]],
['a','erebor','Dáin:6-3 Enanos:6-9 Thorin_III',7,[[541,81],[552,74],[564,79],[566,87],[558,89.5],[546,89.5]]],
['a','valle','Brand:6-3 Hombres_de_Valle:6-9 Bardo_II',0,[[546,91],[567,88.5],[588,94],[612,104],[634,103],[641,111],[656,117],[651,133],[662,148],[653,164],[620,157],[600,160],[583,150],[566,133],[561,118],[548,107]]],
['a','hierro','Enanos',7,[[606,86],[632,80],[684,78],[704,82],[704,92],[698,101],[672,104],[628,104],[607,97]]],
['a','lindon','Círdan',8,[[122,-20],[126,28],[112,57],[106,90],[112,122],[116,140],[136,136],[142,145],[136,153],[120,172],[112,192],[120,212],[142,226],[156,240],[150,262],[90,262],[30,215],[-30,150],[-30,20]]],
['a','bree','Hombres y hobbits',0,[[247,146],[249,138],[257,134],[267,135],[271,142],[267,150],[258,154],[250,152]]],
['a','lorien','Celeborn y Galadriel',4,[[414,215],[404,218],[399,224],[398,231],[403,238],[424,246],[435,244],[440,239],[446,231],[449,222],[442,214],[428,211]]],
['a','isengard','Saruman:3-10 Ents',3,[[344,311],[343,300],[349,293],[357,295],[362,303],[360,312],[352,316]]],
['a','brunas','Dunlendinos',0,[[316,264],[325,241],[340,228],[353,236],[351,252],[352,268],[342,285],[330,294],[318,286]]],
['a','rohan','Théoden:5-6 Éomer',6,[[299,332],[312,326],[330,327],[354,327],[361,316],[369,311],[377,303],[392,302],[410,300],[425,297],[428,285],[430,272],[425,264],[440,259],[452,256],[466,262],[463,270],[473,277],[481,278],[475,285],[486,293],[481,304],[474,317],[467,328],[469,342],[465,355],[459,364],[452,369],[440,367],[428,361],[418,357],[405,353],[394,348],[384,339],[371,331],[362,336],[356,345],[344,351],[322,361],[306,357]]],
['a','gondor','Denethor:5-7 Senescales:6-5 Aragorn',0,[[461,366],[468,358],[481,362],[500,366],[513,369],[523,371],[532,372],[537,360],[540,352],[544,361],[546,374],[546,385],[545,396],[548,412],[547,428],[545,440],[534,437],[518,438],[510,446],[500,456],[470,472],[446,498],[424,494],[408,470],[392,450],[372,442],[340,436],[312,434],[308,420],[313,406],[317,392],[324,385],[342,377],[360,372],[376,367],[392,361],[405,359],[420,364],[436,372],[452,374]]],
['a','mordor','Sauron:6-3',2,[[541,344],[552,338],[566,335],[590,340],[616,345],[640,342],[668,345],[700,338],[768,331],[774,345],[764,370],[758,400],[770,428],[764,448],[737,470],[711,482],[670,487],[634,486],[606,483],[582,487],[564,484],[551,464],[546,447],[549,430],[551,412],[550,398],[548,386],[548,374],[545,361]]],
['a','umbar','Corsarios:6-3',2,[[398,586],[414,576],[440,578],[456,590],[455,612],[440,628],[412,628],[398,612]]],
['a','harad','Haradrim:6-3',2,[[458,512],[500,508],[552,503],[600,498],[680,504],[728,506],[760,524],[830,530],[830,720],[440,720],[446,632],[460,614],[461,588],[448,574],[450,540]]],
['a','khand','Variags:6-3',2,[[728,478],[748,462],[830,452],[830,522],[764,517],[732,499]]],
['a','rhun','Orientales:6-3',2,[[720,66],[830,50],[830,322],[772,326],[736,318],[712,300],[678,284],[684,262],[680,240],[700,226],[708,206],[694,186],[690,150],[700,110]]]];

/* qué elfos viven en cada reino, para la ficha del lugar: [libros, lugar, texto]. A veces quien gobierna es de otro pueblo */
const ELFOS_TM=[
['h a','rivendel','Viven sobre todo elfos noldor. Elrond es medio elfo.'],
['h','reyelfo','Son elfos silvanos. Su rey es un elfo gris (sindar).'],
['a','reyelfo','Son elfos silvanos. Thranduil es un elfo gris (sindar).'],
['a','lorien','Son elfos silvanos. Celeborn es un elfo gris (sindar) y Galadriel es noldor.'],
['a','lindon','Viven sobre todo elfos noldor, y elfos grises (sindar) en el sur. Círdan es un elfo gris.']];

/* la Comarca y Bree, desde el mapa de la Comarca (× 1.75) */
const ESC=(id,e,o)=>{VISTA[id]=[0,0,e];const t=p=>p.map(([a,b])=>[a*e,b*e]),M={n:o.n,w:o.w*e,h:o.h*e,tierra:[SIN_MAR]};
 for(const k of['lago','pantano','senda'])M[k]=(o[k]||[]).map(t);for(const k of['macizo','rio','trazo'])M[k]=(o[k]||[]).map(([a,p,b])=>[a,t(p),b]);
 M.bosque=(o.bosque||[]).map(([p,s,pino])=>[t(p),s,pino]);M.sierra=(o.sierra||[]).map(([a,w,p])=>[a,w,t(p),o.lomas]);MAPAS[id]=M};
ESC('S',1.75,{n:'La Comarca',lomas:1,w:1060,h:470,
 sierra:[[22,8,[[165,263],[200,264],[250,262]]],[24,12,[[200,292],[250,300],[300,297],[345,298],[400,304],[450,304]]],[22,6,[[260,276],[300,280]]],[26,0,[[284,148],[285,148]]],[22,6,[[455,32],[495,24],[540,30],[590,34]]],[20,0,[[375,14],[376,14]]],[22,4,[[12,222],[45,222]]],[20,4,[[78,282],[112,300]]],[18,0,[[490,366],[491,366]]],[24,3,[[1006,136],[1016,134]]]],
 macizo:[[27,[[835,165],[880,152],[940,166],[985,192],[990,250],[960,312],[900,335],[850,310],[838,255],[826,205]],1]],
 bosque:[[[[692,186],[740,184],[782,188],[806,200],[803,240],[794,290],[786,335],[735,357],[719,345],[718,300],[722,240],[713,215]],17],[[[530,268],[585,262],[600,280],[572,303],[600,325],[600,372],[580,395],[560,375],[540,335],[480,322],[470,310],[520,300]],15],[[[380,278],[450,268],[520,266],[525,285],[460,296],[385,288]],14],[[[180,10],[262,20],[265,48],[215,55],[190,38]],15],[[[1020,98],[1052,86],[1064,130],[1035,144],[1016,128]],16]],
 rio:[[8,[[642,-60],[638,5],[642,20],[639,38],[606,77],[607,89],[620,112],[632,150],[640,158],[635,170],[640,181],[651,209],[661,218],[668,230],[686,254],[693,295],[703,335],[720,358],[727,371],[752,384],[778,391],[787,414],[782,428],[754,448],[730,520]]],
  [2.5,[[139,40],[151,47],[154,78],[160,103],[180,101],[219,108],[227,133],[222,142],[233,162],[251,158],[290,166],[306,177]]],[3.5,[[308,178],[334,186],[374,178],[404,175],[453,160],[487,160],[517,176],[546,166],[586,171],[635,170]]],[2,[[287,13],[288,30],[314,38],[309,51],[324,70],[328,88],[315,112],[320,138],[313,160],[311,177]]],
  [2,[[543,300],[562,308],[599,286],[623,263],[644,244],[668,229]]],[1.8,[[491,329],[510,351],[524,358],[543,376],[573,392],[595,403],[617,396]]],[2.4,[[449,318],[462,343],[456,357],[440,378],[458,401],[474,408],[529,418],[571,429],[612,428],[619,400],[630,378],[660,370],[689,370],[722,361]]],
  [3,[[830,205],[812,208],[796,200],[775,193],[766,206],[756,214],[752,232],[756,248],[748,270],[742,292],[732,312],[735,335],[727,352],[722,361]]]],
 lago:[[[304,176],[312,174],[317,179],[311,184],[304,182]]],pantano:[[[686,374],[735,376],[730,398],[690,396]],[[142,52],[170,56],[166,90],[146,86]]],
 trazo:[[3.2,[[644,187],[651,184],[662,186],[669,197],[696,200],[710,211],[707,226],[718,242],[716,256],[718,263],[714,274],[714,316],[717,332],[712,345]]]],
 senda:[[[-40,262],[5,256],[66,230],[141,210],[225,196],[275,198],[340,211],[458,189],[515,190],[576,189],[617,181],[640,178],[656,174],[670,162],[776,132],[860,128],[930,136],[985,146],[1010,146],[1100,160]],[[306,188],[292,180],[280,167],[234,165],[211,142],[198,118],[136,99],[58,109],[43,89],[3,81]],[[306,184],[311,203]],[[657,224],[623,223],[589,216],[556,231],[539,238],[526,276],[503,283],[475,282],[434,272],[422,255],[386,252],[334,265],[263,263],[227,281]],[[626,181],[635,200],[655,227],[670,251],[673,296],[692,343],[706,353],[673,361],[602,390]],[[406,200],[403,169],[410,148],[388,98],[362,60],[340,4]],[[149,209],[132,266],[139,289],[154,386],[146,430],[164,467]],[[648,176],[656,195],[686,204],[699,209]],[[672,203],[685,248],[700,284],[716,302]],[[551,189],[548,140],[518,68],[497,41],[392,52]],[[985,146],[978,240],[960,330],[930,480]],[[1000,144],[985,60],[960,-40]]]});

/* Minas Tirith y el Pelennor (× 2.3) */
const arco=(R,a=-1.75,b=1.75)=>[...Array(9)].map((_,i)=>{const t=a+(b-a)*i/8;return[131+Math.cos(t)*R*1.1,526+Math.sin(t)*R]});
ESC('P',2.3,{n:'El Pelennor',w:790,h:660,
 macizo:[[58,[[-300,150],[-60,225],[0,255],[34,285],[58,340],[70,400],[88,455],[104,500],[116,522],[116,532],[100,552],[74,575],[48,605],[0,626],[-60,650],[-300,800]]],[44,[[284,662],[300,640],[377,602],[454,559],[486,549],[523,504],[555,475],[587,464],[625,482],[663,535],[677,551],[719,563],[764,608],[788,662],[790,900],[284,900]],1]],
 bosque:[[[[-60,10],[4,30],[30,75],[48,120],[70,175],[40,215],[-10,180],[-80,120]],22],[[[640,300],[720,270],[800,290],[860,380],[800,430],[700,400],[650,360]],24]],
 lago:[[[400,-400],[411,-1],[421,106],[439,202],[440,258],[437,290],[447,354],[442,373],[428,396],[422,440],[409,475],[389,505],[354,527],[304,552],[220,580],[148,615],[138,632],[136,663],[120,1000],[262,1000],[276,662],[278,640],[291,625],[311,615],[350,605],[427,568],[456,541],[470,508],[482,453],[500,411],[508,348],[507,326],[488,242],[490,148],[485,97],[485,31],[480,0],[474,-400]]],
 trazo:[[5,[[46,317],[65,320],[103,299],[136,289],[166,286],[273,278],[300,283],[322,293],[345,320],[363,335],[372,364],[372,431],[349,495],[320,538],[303,548],[247,568],[143,594],[124,594],[80,574]]],...[27,23,19.5,16,12.5,9,5.5].map(R=>[2.4,arco(R)])],
 senda:[[[-40,-60],[2,8],[19,56],[52,99],[67,136],[89,155],[116,267],[126,317],[152,353],[159,385],[164,522]],[[164,526],[187,508],[252,467],[302,422],[337,381],[342,362],[366,338],[389,325],[419,280],[441,268],[490,232],[506,222],[553,164],[613,116],[684,54],[739,0]],[[164,530],[146,565],[112,606],[76,660],[40,760]],[[164,530],[190,552],[228,570]]]});

/* la Montaña Solitaria: dibujo propio según la descripción del libro */
ESC('E',1,{n:'La Montaña Solitaria',w:1400,h:1500,
 sierra:[[40,14,[[690,240],[684,170],[676,90]]],[40,14,[[830,330],[930,280],[1040,250]]],[330,0,[[720,440],[721,440]]],[44,16,[[590,400],[500,360],[400,330]]],[44,16,[[570,500],[480,510],[390,540]]],[48,16,[[650,570],[610,640],[580,720],[560,780]]],[48,16,[[830,560],[910,600],[1000,640],[1090,680]]]],
 rio:[[7,[[724,540],[745,590],[805,630],[835,690],[800,750],[765,800],[790,870],[815,940],[812,1020]]],[8,[[-200,1100],[-100,1110],[150,1135],[350,1170],[540,1180],[704,1200]]],[10,[[792,1398],[800,1470],[830,1560],[850,1800]]]],
 lago:[[[790,1010],[840,1020],[880,1080],[900,1170],[890,1270],[850,1360],[790,1400],[740,1350],[715,1270],[700,1200],[720,1120],[760,1050]]],
 bosque:[[[[-300,1180],[60,1160],[260,1190],[330,1240],[300,1340],[240,1420],[260,1600],[-300,1700]],34],[[[-300,900],[20,960],[160,1080],[120,1110],[-300,1080]],34]],
 senda:[[[690,1190],[660,1060],[680,960],[740,880],[720,790],[735,700]],[[850,690],[1000,760],[1200,790],[1500,800]]]});

/* ============ LUGARES ============
   id|nombre|x|y|tipo|prioridad|otros nombres|qué es|mapas   (prioridad 4: solo se ve en los capítulos que lo usan)
   mapas: letras donde aparece; con @x,y se corre el rótulo en ese mapa. Sin mapas, aparece en todos los recortes que lo contienen. */
`
comarca|La Comarca|188|155|r|1||Tierra de los Hobbits, entre las Quebradas Blancas y el Brandivino.|M
lindon|Lindon|58|190|r|1||Tierra de los Elfos, entre las Montañas Azules y el Mar.|M
eriador|Eriador|285|180|r|1||Todo el oeste, entre las Montañas Azules y las Nubladas.|M
arnor|Arnor|248|75|r|2|El Reino Perdido|Antiguo reino de los Hombres en el norte. Quedan ruinas y pocos descendientes.|M
angmar|Angmar|352|66|r|3||Antiguo reino del Rey Brujo, que destruyó Arnor.|M
rhovanion|Rhovanion|600|205|r|2|Las Tierras Ásperas|Tierras al este de las Montañas Nubladas.|M
acebeda|Acebeda|352|196|r|2|Eregion|Tierra abandonada. Antes vivían ahí herreros elfos.|M R
enedwaith|Enedwaith|285|275|r|3||Tierras casi vacías entre el Agua Gris y el Isen.|M
brunas|Tierras Brunas|335|248|r|3||Tierra de los dunlendinos, enemigos viejos de Rohan.|M
rohan|Rohan|440|312|r|1|La Marca|Reino de los jinetes: llanuras y caballos. Aliado de Gondor.|M L@428,315 G@432,312
gondor|Gondor|450|403|r|1||El reino del sur, entre las Montañas Blancas y el Mar.|M G@462,408
mordor|Mordor|640|395|r|1|La Tierra Tenebrosa|El país de Sauron, cerrado por montañas en tres lados.|M G@600,400 N@606,384
harad|Harad|620|560|r|1||El sur lejano, aliado de Sauron.|M
khand|Khand|748|482|r|3||Tierra al sudeste de Mordor.|M
rhun|Rhûn|735|160|r|1||El este lejano. De ahí vienen los Orientales.|M
harondor|Harondor|520|482|r|3|Gondor del Sur|Tierra desierta que se disputan Gondor y Harad.|M G
umbar|Umbar|425|600|c|2||Puerto de los Corsarios.|M
ithilien|Ithilien|544|405|r|2||La franja de Gondor al este del Anduin, bajo las montañas de Mordor. Está casi vacía.|M G N@539.5,379
bosquenegro|Bosque Negro|512|165|r|1||El bosque más grande de la Tierra Media, oscuro y peligroso.|M W@513,140
lorien|Lothlórien|419|223|r|1|Lórien, el Bosque de Oro|Bosque de los Elfos de Celeborn y Galadriel.|M L@416,236
fangorn|Fangorn|398|268|r|1||Bosque viejísimo, pegado al sur de las Montañas Nubladas.|M L
nubladas|Montañas Nubladas|400|166|g|1|Hithaeglir|La cordillera que parte el mapa en dos, de norte a sur.|M R@396,166 W@415,100 L@372,240
blancas|Montañas Blancas|430|374|g|1|Ered Nimrais|La cordillera que separa Rohan de Gondor.|M G@460,384 L@382,345
azules|Montañas Azules|95|95|g|2|Ered Luin|La cordillera del extremo oeste.|M
grises|Montañas Grises|485|64|g|2|Ered Mithrin|La cordillera del norte, sobre el Bosque Negro.|M W
sombra|Montes de la Sombra|556|430|g|1|Ephel Dúath|El muro oeste y sur de Mordor.|M G N@552,368
ceniza|Montes de Ceniza|640|354|g|2|Ered Lithui|El muro norte de Mordor.|M G@600,352 N@598,349
hierro|Colinas de Hierro|655|92|g|2||Hogar de los enanos de Dáin.|M W@613,92
emynmuil|Emyn Muil|504|313|g|2||Laberinto de colinas de piedra a los dos lados del Anduin.|M L G
anduin|Anduin|457|128|w|1|El Río Grande|El río más largo. Baja de norte a sur y pasa por Lórien, Rauros y Gondor.|M W@452,112 L@446,218 G@521,428
brandivino|Brandivino|228|183|w|3|Baranduin|El río que cierra la Comarca por el este.|M
fontegris|Fontegrís|349|122|w|2|Mitheithel|Río que corta el Camino del Este antes de Rivendel.|M R
sonorona|Sonorona|366|170|w|2|Bruinen|El río de Rivendel.|M R
aguagris|Agua Gris|275|228|w|3|Gwathló|Río ancho del sur de Eriador.|M
isen|Isen|300|326|w|3||Río que nace en Isengard.|M L@344,327
entaguas|Entaguas|433|320|w|2|Onodló|El río de Rohan. Nace en Fangorn.|M L G@462,356
rapido|Río Rápido|590|155|w|2|Celduin|Baja de la Montaña Solitaria y cruza el Lago Largo.|M W@566,132
riobosque|Río del Bosque|528|99|w|2||Pasa por el palacio del Rey Elfo y termina en el Lago Largo.|W
encantado|Río Encantado|486|119|w|2||Arroyo negro que corta la senda. Quien toca el agua se duerme.|W
cauceplata|Cauce de Plata|425|227|w|3|Celebrant|Río que atraviesa Lórien.|L
limclaro|Limclaro|437|259|w|3||Límite norte de Rohan.|L
belegaer|Belegaer|75|345|sea|1|El Gran Mar|El mar del oeste.|M
belfabahia|Bahía de Belfalas|405|490|sea|2||El mar de Gondor.|M G@395,474
hobbiton|Hobbiton|195|145|c|1||El pueblo de Bilbo.|M
puertosgrises|Puertos Grises|133|145|c|1|Mithlond|El puerto de los Elfos, a cargo de Círdan.|M
torres|Colinas de la Torre|158|143|l|3||Colinas con torres élficas muy antiguas, al oeste de la Comarca.|M
cavadagrande|Cavada Grande|175|148|c|3||La ciudad principal de la Comarca, en las Quebradas Blancas.|M
sarn|Vado de Sarn|217|193|f|3||Cruce del Brandivino, al sur de la Comarca.|M
evendim|Lago del Crepúsculo|199|101|a|3|Nenuial|Junto a este lago estuvo la primera capital de Arnor.|M
fornost|Fornost|255|108|c|3|Norburgo de los Reyes|Última capital del reino del norte. Está en ruinas.|M
tharbad|Tharbad|297|220|f|2||Ciudad en ruinas con un vado peligroso, sobre el viejo camino del sur.|M
bree|Bree|258|145|c|1||Pueblo de Hombres y Hobbits, en el cruce de dos caminos.|M R
archet|Archet|261|136.5|c|2||Aldea al borde del Bosque de Chet.|R
moscagua|Pantanos de Moscagua|277|141|l|2||Ciénagas llenas de mosquitos.|M R
colinasviento|Colinas del Viento|284|124|g|2||Colinas con restos de fuertes de Arnor.|R
cimavientos|Cima de los Vientos|299|140|m|1|Amon Sûl|Colina aislada junto al Camino, con las ruinas de una torre.|M R
ultimopuente|El Último Puente|346.5|143|f|2||Puente del Camino del Este sobre el Fontegrís.|M R
bosquetrolls|Bosque de los Trolls|369|128|r|2||Colinas con bosque al norte del Camino.|R
trolls|Claro de los trolls|365|138.5|l|2||Un claro entre los árboles, un poco al norte del Camino.|R
etten|Landas de Etten|386|113|r|3||Tierras altas y frías donde viven los trolls.|M R
vadobruinen|Vado de Bruinen|388|143.8|f|1||El último río antes de Rivendel.|M R
rivendel|Rivendel|396|141|c|1|Imladris|La casa de Elrond, en un valle escondido.|M R W
caradhras|Caradhras|392|201|m|1|El Cuerno Rojo|Montaña con el paso más alto de la zona.|M R L
zirakzigil|Cuerno de Plata|395|214|m|3|Zirakzigil, Celebdil|Una de las tres montañas sobre Moria.|R L
moria|Moria|389|208|c|1|Khazad-dûm|El antiguo reino de los enanos bajo las montañas. Une los dos lados de la cordillera.|M R L
moriaoeste|Puerta Oeste|376|212.5|f|1|Puertas de Durin|Entrada de Moria del lado de Acebeda.|R L
sala21|La gran sala|397|210.8|l|4|Sala Veintiuna|Una de las salas del lado este de Moria.|R L
mazarbul|Cámara de Mazarbul|400.5|209.3|l|4||Donde los enanos guardaban sus libros.|R L
puentekd|Puente de Khazad-dûm|406.2|211.3|f|4||Puente angosto sobre un abismo, cerca de la salida este.|R L
moriaeste|Puertas del Este|411.5|212.8|f|2||Salida de Moria del lado de Lórien.|L
espejo|Lago Espejo|415.5|213.8|a|2|Kheled-zâram|Lago sagrado de los enanos. Refleja estrellas de día.|L
arroyo|Valle del Arroyo Sombrío|413|206|r|3|Azanulbizar|El valle al pie de la salida este de Moria.|L
nimrodel|Nimrodel|410.5|222|a|2||Arroyo a la entrada de Lórien.|L
cerinamroth|Cerin Amroth|429|224|l|1||Colina en el corazón de Lórien.|L
carasgaladhon|Caras Galadon|434.8|230.6|c|1|Caras Galadhon|La ciudad de los Elfos en los árboles.|M L
lengua|La Lengua|438.2|235.2|l|3||Punta donde el Cauce de Plata se une al Anduin.|L
dolguldur|Dol Guldur|480|226|c|2||Fortaleza oscura en el sur del Bosque Negro.|M W
gladios|Campos Gladios|459|168|l|2||Marjales junto al Anduin.|M W
gundabad|Gundabad|411|57|m|2||Montaña sagrada de los enanos, tomada por los orcos.|M W
pasoalto|Paso Alto|411|138|f|1||El paso de las Montañas Nubladas que sale de Rivendel.|W
trasgos|Ciudad de los trasgos|418.5|139|c|2||Túneles bajo el paso.|W
gollum|El lago subterráneo|424|141.5|a|4||Lago oscuro en lo más hondo de los túneles.|W
puertatrasera|La puerta trasera|430.5|143.5|f|4||Salida de los túneles del lado este.|W
lobos|El claro de los lobos|437|147|l|4||Un claro donde se juntan los huargos.|W
aguilas|Nido de las Águilas|431|129|l|2||Cornisa en el lado este de las montañas.|W
carroca|La Carroca|456.8|140|l|2||Roca enorme en medio del Anduin.|W
beorn|Casa de Beorn|465|139.5|c|1||Casa de madera entre campos de flores y colmenas.|W
viejovado|Viejo Vado|459|155|f|3||Donde el camino cruza el Anduin.|W
puertabosque|Puerta del Bosque|471|121|f|2||Entrada oeste de la senda de los Elfos.|W
montesbosque|Montañas del Bosque Negro|495|131|g|3||Montañas en medio del bosque.|W
aranas|Las arañas|501|103|l|4||Parte del bosque llena de telarañas.|W
reyelfo|Palacio del Rey Elfo|517.5|94.5|c|1||Cuevas talladas junto al río, donde vive el rey de los Elfos del Bosque.|M W
almadia|La aldea de las balsas|536|96.8|l|4||Cabañas donde los Elfos atan los barriles.|W
esgaroth|Esgaroth|554.3|101|c|1|Ciudad del Lago|Ciudad de los Hombres construida sobre el agua.|M W
valle|Valle|554.6|91.5|c|2||Ciudad de los Hombres al pie de la Montaña.|M W
erebor|Erebor|552.5|84|m|1|La Montaña Solitaria|Reino de los enanos bajo la montaña.|M W
brezal|Brezal Seco|562|58|l|3||Tierra de dragones, en las Montañas Grises.|W
isengard|Isengard|352|302|c|1|Orthanc|Muralla circular con la torre de Orthanc en el centro. Ahí vive Saruman.|M L G
dolbaran|Dol Baran|363|314|m|2||La última colina al sur de las Montañas Nubladas.|L
vadosisen|Vados del Isen|357|322.5|f|2||El cruce del Isen y la entrada a Rohan por el oeste.|M L G
abismo|Abismo de Helm|355|333|c|1|Cuernavilla|Fortaleza de Rohan en una garganta de las montañas.|M L G
edoras|Edoras|408|336.5|c|1|Meduseld|La capital de Rohan, con el palacio dorado de Théoden.|M L G
sagrario|El Sagrario|409|346.5|l|2||Refugio en lo alto del Valle Sagrado, detrás de Edoras.|M L G
senderos|Senderos de los Muertos|405|357|f|2||Pasaje bajo las montañas. Nadie vuelve de ahí.|M G
erech|Erech|401.5|373|l|2||Colina con una gran piedra negra.|M G
estemnet|Estemnet|457|325|r|2||La llanura de Rohan al este del Entaguas.|L
oestemnet|Oestemnet|408|322|r|2||La llanura de Rohan al oeste del Entaguas.|L
foldeoeste|Folde Oeste|376|324|r|2||El oeste de Rohan.|L
foldeeste|Folde Este|428|352|r|3||El este de Rohan, al pie de las montañas.|G
paramo|Llanura de Rohan|450|286|r|3||La parte alta y vacía del norte de Rohan.|L
bordefangorn|Linde de Fangorn|424|296|l|1||Donde el Entaguas sale del bosque.|L
colinabarbol|La colina de Bárbol|407|286.5|l|2||Una loma de piedra dentro del bosque, cerca del río.|L
salamanantial|Sala del Manantial|383|277|l|2||Una de las casas de Bárbol, cerca de donde nace el Entaguas.|L
valleemboscado|El Valle Emboscado|390|286|l|2||Hondonada redonda donde se reúnen los Ents.|L
pardas|Tierras Pardas|470|247|r|2||Tierra quemada al este del Anduin. No crece nada.|M L
sarngebir|Sarn Gebir|484|304|f|2||Rápidos del Anduin que no se pueden navegar.|M L
argonath|Argonath|482.5|317|l|1|Los Pilares de los Reyes|Dos estatuas gigantes talladas a los lados del río: la entrada norte de Gondor.|M L G
parthgalen|Parth Galen|483|339|l|1||Prado a la orilla del lago, al pie de Amon Hen.|L G
amonhen|Amon Hen|479.5|335|m|2||Colina de la orilla oeste, con un asiento de piedra en la cima.|L
amonlhaw|Amon Lhaw|496.5|337|m|3||Colina de la orilla este.|L
rauros|Rauros|488|344|l|1||La gran cascada del Anduin.|M L G
cienaga|Ciénaga de los Muertos|527|333|l|1||Pantano donde quedaron los caídos de una batalla antigua.|M G
nindalf|Nindalf|511|355|l|3|Cancha Aguada|Pantanos al pie de Rauros.|G
dagorlad|Dagorlad|552|327|l|3|El Llano de la Batalla|Llanura frente a la Puerta Negra.|M G
morannon|Morannon|557|340.5|f|1|La Puerta Negra|La entrada norte de Mordor.|M G N
udun|Udûn|565|346.5|r|2||Valle cerrado detrás de la Puerta Negra.|N
durthang|Durthang|557|351|c|2||Castillo viejo de Gondor, en manos de los orcos.|N
garganta|Garganta de Hierro|571.5|352.5|f|2|Carach Angren|Paso fortificado entre Udûn y Gorgoroth.|N
morgai|El Morgai|567|376|g|2||Cresta más baja, paralela a los Montes de la Sombra.|N
gorgoroth|Gorgoroth|581|364|r|2||Meseta de ceniza en el noroeste de Mordor.|G N
torrecirith|Torre de Cirith Ungol|562|382.6|c|2||Torre que vigila el paso del otro lado de Minas Morgul.|G N
ellalarana|El antro de Ella-Laraña|557|383.6|l|4|Torech Ungol|Túneles bajo el paso.|N
minasmorgul|Minas Morgul|550.5|387|c|1|Minas Ithil|Ciudad de los Nazgûl. Antes fue de Gondor.|M G N
encrucijada|La Encrucijada|543|387.5|f|1||Cruce de caminos en Ithilien, rodeado de árboles.|G N
henneth|Henneth Annûn|538.5|366.5|l|1|La Ventana del Oeste|Refugio secreto de los montaraces de Gondor, detrás de una cascada.|G N
cairandros|Cair Andros|531.3|374.6|c|2||Isla fortificada del Anduin.|G N
cormallen|Campo de Cormallen|536.5|370.5|l|4||Prado de Ithilien, cerca de Cair Andros.|G N
montedestino|Monte del Destino|588|371.5|m|1|Orodruin|El volcán de Mordor.|M G N
baraddur|Barad-dûr|607|362.5|c|1|La Torre Oscura|La fortaleza de Sauron.|M G N
nurnen|Mar de Núrnen|632|444|a|3||Mar interior del sur de Mordor.|M
minastirith|Minas Tirith|529|391.5|c|1||Capital de Gondor: siete murallas sobre la ladera del Mindolluin.|M G
osgiliath|Osgiliath|536.3|386.5|c|1||Antigua capital, en ruinas, a los dos lados del río.|G N
emynarnen|Emyn Arnen|539|399|g|3||Colinas al sur de Ithilien, frente a Minas Tirith.|G
druadan|Bosque de Drúadan|513|377|l|2||Bosque de los Hombres Salvajes, al pie de las montañas.|G
carretas|Pedregal de las Carretas|521|381|l|4||Valle con un camino olvidado que esquiva la ruta principal.|G
minrimmon|Min-Rimmon|468|372|m|2||Una de las almenaras entre Gondor y Rohan.|G
anorien|Anórien|490|369|r|2||La tierra de Gondor al norte de las montañas.|M G
calembel|Calembel|429|390|c|2||Pueblo de Lamedon.|G
lamedon|Lamedon|441|385|r|3||Valles de Gondor al sur de las montañas.|G
linhir|Linhir|441.5|438|c|2||Pueblo con un cruce cerca de la costa.|G
lebennin|Lebennin|475|422|r|2||Llanura verde de cinco ríos.|G
pelargir|Pelargir|502|440|c|1||El gran puerto de Gondor sobre el Anduin.|M G
lossarnach|Lossarnach|512|407|r|3||Valles con flores, al sur de Minas Tirith.|G
dolamroth|Dol Amroth|386|434|c|1||Castillo del príncipe Imrahil, sobre el mar.|M G
belfalas|Belfalas|412|443|r|2||La península del sur de Gondor.|G
tolfalas|Tolfalas|434|481|l|3||Isla frente a las bocas del Anduin.|M G
marrhun|Mar de Rhûn|747|228|a|2||Mar interior del este.|M
`.trim().split('\n').forEach(f=>{const[id,n,x,y,t,p,o,d,m]=f.split('|'),caps=[];
 m.split(' ').forEach(k=>{const[X,Y]=k[1]==='@'?k.slice(2).split(','):[x,y],[vx,vy,e]=VISTA[k[0]];LUG[k[0]+id]={id:k[0]+id,base:id,m:k[0],n,x:(X-vx)*e,y:(Y-vy)*e,t,p:p==='4'?4:k[0]==='M'?+p:Math.max(1,p-1),o,d,caps}})});
const altaE=(m,t)=>{const e=VISTA[m][2];t.trim().split('\n').forEach(f=>{const[id,n,x,y,t,p,o,d]=f.split('|');LUG[m+id]={id:m+id,base:id,m,n,x:x*e,y:y*e,t,p:+p,o,d,caps:[]}})};
altaE('S',`
cuadnorte|Cuaderna del Norte|295|60|r|2||Una de las cuatro partes de la Comarca.
cuadsur|Cuaderna del Sur|270|400|r|2||Donde crece la mejor hierba para pipa.
cuadeste|Cuaderna del Este|480|130|r|2||Desde el centro hasta el Brandivino.
cuadoeste|Cuaderna del Oeste|95|165|r|2||Tiene la capital, Cavada Grande.
hobbiton|Hobbiton|270|168|c|1||El pueblo de Bilbo.
bolson|Bolsón Cerrado|284|146|c|1|La Colina|La casa de Bilbo, excavada en la Colina.
sobremonte|Sobremonte|265|131|c|3||Pueblo al norte de la Colina.
delagua|Delagua|313|189|c|1||Pueblo vecino de Hobbiton. Tiene la posada del Dragón Verde.
piedra|Piedra de las Tres Cuadernas|340|213|l|2||Marca el centro de la Comarca.
elcruce|El Cruce|148|209|c|3||Pueblo sobre el Camino del Este.
cavadagrande|Cavada Grande|12|258|c|2||La capital de la Comarca, un poco más al oeste.
alforzada|Alforzada|233|271|c|2|Alforzaburgo|El pueblo de los Tuk.
colinasverdes|País de las Colinas Verdes|365|318|r|2||Las colinas del centro de la Comarca.
ranales|Los Ranales|463|189|c|2||Pueblo sobre el Camino del Este.
surcos|Surcos Blancos|554|187|c|3||Pueblo sobre el Camino del Este.
bosquecerrado|Bosque Cerrado|548|338|r|2||El bosque del sudeste de la Comarca.
casabosque|Casa del Bosque|586|268|c|2||Aldea en el borde del Bosque Cerrado.
cepeda|Cepeda|652|226|c|2||Pueblo de la orilla oeste, con la posada La Perca Dorada.
marjala|Marjala|632|300|r|2||Tierras bajas junto al río, buenas para cultivar.
maggot|Granja de Maggot|654|263|c|2|Bamfurlong|La casa del granjero Maggot, famoso por sus hongos y sus perros.
puente|Puente del Brandivino|638|178|f|1||La salida de la Comarca hacia el este.
balsadera|Balsadera|670|240|f|2|Balsadera de Gamoburgo|Balsa para cruzar el Brandivino.
gamos|Los Gamos|695|275|r|2||Franja del otro lado del río, tierra de los Brandigamo.
casabrandi|Casa Brandi|693|243|c|3||La casa enorme de los Brandigamo.
cricava|Cricava|702|223|c|1||Casa apartada del camino.
cerca|La Cerca|715|300|l|3|Cerca Alta|Seto que protege Los Gamos del Bosque Viejo.
bosqueviejo|El Bosque Viejo|765|300|r|1||Bosque antiguo donde los árboles están despiertos.
hoguera|Claro de la Hoguera|735|222|l|4||Un claro quemado hace mucho por los Hobbits.
hombresauce|El Viejo Hombre-Sauce|751|262|l|2||Sauce enorme a orillas del Tornasauce.
tornasauce|Tornasauce|740|318|w|2||El río del Bosque Viejo.
bombadil|Casa de Tom Bombadil|813|212|c|1||Entre el bosque y las colinas, junto al río.
tumulos|Quebradas de los Túmulos|915|275|r|1||Colinas con tumbas antiguas de reyes.
piedratumulo|La piedra|880|232|l|4||Piedra alta en la cima de una colina.
tumulo|El túmulo|905|205|l|4||Una de las tumbas.
bree|Bree|1000|146|c|1||Pueblo de Hombres y Hobbits. Ahí está El Poney Pisador.
entibo|Entibo|1022|152|c|3||Aldea de Hobbits al este de Bree.
archet|Archet|1034|107|c|3||Aldea al borde del Bosque de Chet.
chet|Bosque de Chet|1040|122|l|3||Bosque al este de Bree.
brandivino|Brandivino|612|60|w|1|Baranduin|El río que cierra la Comarca por el este.
agua|El Agua|440|172|w|2||El río que pasa por Hobbiton y Delagua.
`);
altaE('P',`
minastirith|Minas Tirith|140|500|c|1||Siete murallas, una arriba de la otra, talladas en la montaña.
puertagrande|La Gran Puerta|161|527|f|2||La entrada de la primera muralla.
ciudadela|La Ciudadela|131|526|c|2||El nivel más alto, con la Torre Blanca y la sala del trono.
casas|Las Casas de Curación|139|541|c|2||El hospital, en el sexto nivel.
rathdinen|Rath Dínen|115|531|l|2|La Calle del Silencio|Las tumbas de los reyes y senescales.
mindolluin|Mindolluin|40|470|m|1||La montaña donde se apoya la ciudad.
pelennor|Campos del Pelennor|250|385|r|1||Campos cultivados entre la ciudad y el río.
rammas|Rammas Echor|270|276|l|2||El muro que rodea los campos.
puertanorte|La muralla norte|123|291|f|3||Donde el camino de Rohan cruza el muro.
fuertes|Fuertes de la Calzada|368|341|c|1||Dos torres que cuidan el camino a Osgiliath.
osgiliath|Osgiliath|463|252|c|1||Ciudad en ruinas a los dos lados del Anduin. El último puente está caído.
harlond|Harlond|229|573|c|1||El puerto de Minas Tirith.
emynarnen|Emyn Arnen|590|575|g|1||Colinas de Ithilien, frente a la ciudad.
anduin|Anduin|455|110|w|1|El Río Grande|Baja del norte y dobla frente a la ciudad.
ithilien|Ithilien|620|440|r|1||La orilla este, camino a Minas Morgul.
anorien|Anórien|290|90|r|1||El camino a Rohan sale por acá.
bosquegris|El Bosque Gris|22|105|l|3||Bosque cerca del camino del norte.
`);
altaE('E',`
erebor|Erebor|720|225|m|1|La Montaña Solitaria|El reino de los enanos. Tiene seis estribaciones, como una estrella.
puertaprincipal|La Puerta Principal|724|535|f|1||La única entrada grande. De ahí nace el Río Rápido.
sala|La gran sala|722|415|l|4||El salón más hondo, donde duerme Smaug sobre el tesoro.
puertasecreta|La puerta secreta|598|385|f|2||Entrada escondida en el lado oeste. Aparece en el mapa de Thorin.
campamento|El valle del oeste|470|440|l|2||Valle angosto y escondido entre dos estribaciones.
primercamp|Primer campamento|480|690|l|4||Al oeste de la gran estribación del sur.
colinacuervo|La Colina del Cuervo|556|790|m|1||La punta de la gran estribación del sur, con un viejo puesto de vigía.
estribsur|Estribación del sur|600|655|l|3||El brazo oeste del valle.
estribeste|Estribación del este|985|635|l|2||El brazo este del valle.
valle|Valle|735|690|c|1||Ciudad de los Hombres en la curva del río. Smaug la destruyó.
campobardo|El campamento|880|680|l|4||Donde acampan los Hombres y los Elfos.
desolacion|La Desolación del Dragón|1040|900|r|1||Tierra quemada alrededor de la Montaña.
rapido|Río Rápido|815|905|w|1|Celduin|Sale de la Montaña, rodea Valle y baja al lago.
desembarco|El desembarco|792|960|l|4||Donde dejan los botes.
lago|El Lago Largo|830|1310|a|2||Lago hondo entre orillas de piedra.
esgaroth|Esgaroth|728|1225|c|1|Ciudad del Lago|Ciudad de madera sobre el agua, unida a la orilla por un puente.
riobosque|Río del Bosque|430|1180|w|1||Viene del palacio del Rey Elfo.
bosquenegro|Bosque Negro|110|1300|r|1||El borde este del bosque.
colinashierro|Hacia las Colinas de Hierro|1160|782|l|2||Por ahí se va a la tierra de los enanos de Dáin.
`);

/* igual que en el Silmarillion, pero con la dirección del capítulo. La clave vale para todos los mapas donde está el lugar */
Object.assign(LUEGO,{hobbiton:[['anillos-prologo','También es el de Frodo.']],bolson:[['anillos-1-1','Después es de Frodo.']],alforzada:[['anillos-prologo','Es la familia de Pippin.']],
 casabrandi:[['anillos-prologo','Es la familia de Merry.']],cricava:[['anillos-1-3','La compra Frodo.']],montedestino:[['anillos-1-2','Ahí forjó Sauron el Anillo.']],acebeda:[['anillos-1-2','Forjaron los Anillos de Poder.']]});
/* otros nombres de la misma tierra, también con la dirección del capítulo. Los que empiezan en El Hobbit valen para los dos libros */
Object.assign(TAMBIEN,{erebor:['hobbit-1','La Montaña Solitaria'],esgaroth:['hobbit-9','Ciudad del Lago'],rhovanion:['hobbit-1','Las Tierras Ásperas'],
 azules:['anillos-prologo','Ered Luin'],puertosgrises:['anillos-6-9','Mithlond'],evendim:['anillos-2-2','Nenuial'],cimavientos:['anillos-1-11','Amon Sûl'],rivendel:['anillos-2-1','Imladris'],acebeda:['anillos-2-2','Eregion'],moria:['anillos-2-2','Khazad-dûm'],
 rohan:['anillos-3-2','La Marca'],blancas:['anillos-2-2','Ered Nimrais'],grises:['anillos-prologo','Ered Mithrin'],sombra:['anillos-4-1','Ephel Dúath'],ceniza:['anillos-4-1','Ered Lithui'],argonath:['anillos-2-9','Los Pilares de los Reyes'],
 minasmorgul:['anillos-2-2','Minas Ithil'],montedestino:['anillos-1-2','Orodruin']});
Object.assign(TRADUCIDO,{mordor:['anillos-1-2','La Tierra Tenebrosa'],baraddur:['anillos-1-2','La Torre Oscura'],harondor:['anillos-4-1','Gondor del Sur'],anduin:['anillos-1-2','El Río Grande'],belegaer:['anillos-prologo','El Gran Mar'],lorien:['anillos-2-6','El Bosque de Oro'],
 brandivino:['anillos-prologo','Baranduin'],fontegris:['anillos-1-12','Mitheithel'],sonorona:['anillos-1-12','Bruinen'],cauceplata:['anillos-2-6','Celebrant'],caradhras:['anillos-2-3','El Cuerno Rojo'],zirakzigil:['anillos-2-3','Zirakzigil'],
 moriaoeste:['anillos-2-4','Puertas de Durin'],espejo:['anillos-2-3','Kheled-zâram'],arroyo:['anillos-2-3','Azanulbizar'],nindalf:['anillos-2-8','Cancha Aguada'],dagorlad:['anillos-2-2','El Llano de la Batalla'],morannon:['anillos-4-3','La Puerta Negra'],
 garganta:['anillos-6-2','Carach Angren'],ellalarana:['anillos-4-9','Torech Ungol'],henneth:['anillos-4-5','La Ventana del Oeste'],rathdinen:['anillos-5-4','La Calle del Silencio']});
['colinabarbol','salamanantial','valleemboscado'].forEach(i=>LUG['L'+i].desde='anillos-3-4');

/* rutas y capítulos de los libros nuevos: los puntos sueltos van en coordenadas de referencia */
const rutas=o=>{for(const[k,r]of Object.entries(o)){const[x,y,e]=VISTA[r.m],t=([a,b])=>[(a-x)*e,(b-y)*e];r.s=r.s.map(([p,n,d,m,v,q])=>[typeof p==='string'?p:t(p),n,d,m,v&&v.map(t),q]);RUTAS[k]=r}};
const ROMANO=['','I','II','III','IV','V','VI'],
 PARTE=['Prólogo','La Comunidad del Anillo · Libro I','La Comunidad del Anillo · Libro II','Las Dos Torres · Libro III','Las Dos Torres · Libro IV','El Retorno del Rey · Libro V','El Retorno del Rey · Libro VI','Apéndices'];
/* b = libro (s, h, a) · c = cómo se nombra el capítulo · num = número en la lista · g = grupo de la lista · h = dirección en la página */
const capitulos=(b,L,l)=>L.forEach((c,i)=>{const n=i+1,suelto=l===0||l===7;c.b=b;
 if(b==='h'){c.h='hobbit-'+n;c.num=n;c.c='Cap. '+n}else{c.g=PARTE[l];c.h=suelto?'anillos-'+(l?'apendices':'prologo'):`anillos-${l}-${n}`;c.num=suelto?0:n;c.c=suelto?PARTE[l]:`Libro ${ROMANO[l]}, ${n}`}
 c.p=c.p.split(' ').map(p=>/^[A-Z]/.test(p)?p:c.m+p).join(' ');CAPS.push(c)});
