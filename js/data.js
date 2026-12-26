/* 內容資料：部位說明、回授迴路、材料、關節負載、生物相容性、字卡、題庫。改文字改這裡就好。 */

/* 部位：zh 中文名、en 英文名、n 說明、h 考試提示、go 相關章節 */
const PARTS={
skull:{zh:'顱骨',en:'skull',n:'連同下頜骨共 22 塊，大多靠骨縫鎖死，合成一個保護腦的硬殼。',h:'保護腦的硬殼。'},
mandible:{zh:'下頜骨',en:'mandible',n:'頭上唯一會大幅活動的骨頭，靠兩側的顳顎關節開合。',h:'說話和咬東西時會動的那塊。'},
hyoid:{zh:'舌骨',en:'hyoid bone',n:'不和其他骨頭形成關節，靠肌肉和韌帶吊在喉嚨上方。'},
cervical:{zh:'頸椎',en:'cervical vertebrae',n:'C1 到 C7。最上面兩節組成車軸關節，搖頭主要靠它們。',h:'脖子裡的七節。',go:'structure'},
thoracic:{zh:'胸椎',en:'thoracic vertebrae',n:'T1 到 T12，每一節都接一對肋骨，活動度因此比頸椎和腰椎小。',h:'和肋骨相連的十二節。'},
lumbar:{zh:'腰椎',en:'lumbar vertebrae',n:'L1 到 L5。椎體在脊椎裡最大，承受整個上半身的重量，下背痛和椎間融合手術常發生在這段。',h:'肋骨和骨盆之間的五節。'},
disc:{zh:'椎間盤',en:'intervertebral disc',n:'中間是含水的髓核，外圈是一層層交錯的纖維環。功能像避震墊，也讓椎體之間能小幅彎曲。'},
sacrum:{zh:'薦骨',en:'sacrum',n:'五節薦椎癒合成一塊，卡在兩塊髖骨中間，把脊椎的重量傳給骨盆。',h:'脊椎底端，夾在兩塊髖骨中間。'},
sternum:{zh:'胸骨',en:'sternum',n:'由胸骨柄、胸骨體、劍突組成。傳統開心手術會從正中間縱向鋸開它。',h:'胸口正中央的扁骨。'},
ribs:{zh:'肋骨',en:'ribs',n:'12 對。前 7 對各自用肋軟骨接到胸骨，第 11、12 對前端游離。',h:'圍成胸廓的十二對。'},
costal:{zh:'肋軟骨',en:'costal cartilage',n:'連接肋骨和胸骨的透明軟骨，讓胸廓在呼吸時能彈性變形。',h:'模型上淺藍色的那幾段。'},
clavicle:{zh:'鎖骨',en:'clavicle',n:'上肢和軀幹之間唯一的骨性連結，像一根撐桿把肩膀往外頂。跌倒用手撐地時很容易斷。',h:'肩膀前方橫著的細骨。'},
scapula:{zh:'肩胛骨',en:'scapula',n:'貼在胸廓背面，靠肌肉懸吊。外側的關節盂很淺，肩關節因此活動度大、也容易脫臼。',h:'背後三角形的扁骨。轉到背面比較好找。'},
humerus:{zh:'肱骨',en:'humerus',n:'上臂唯一的長骨。上端和肩胛骨組成球窩關節，下端和尺骨組成鉸鏈關節。',h:'上臂的長骨。',go:'force'},
radius:{zh:'橈骨',en:'radius',n:'前臂靠拇指那一側。翻轉手掌時，橈骨會繞著尺骨轉。',h:'前臂兩根裡，靠拇指的那根。'},
ulna:{zh:'尺骨',en:'ulna',n:'前臂靠小指那一側。上端的鷹嘴和肱骨扣成鉸鏈，手肘尖端摸到的就是它。',h:'前臂兩根裡，靠小指的那根。',go:'force'},
carpals:{zh:'腕骨',en:'carpal bones',n:'兩排共 8 塊小骨。彼此滑動一點點，加起來讓手腕能往各方向彎。',h:'手腕那群小骨頭。',go:'structure'},
metacarpals:{zh:'掌骨',en:'metacarpals',n:'5 根，撐起手掌。第一掌骨和大多角骨形成鞍狀關節，拇指才能對掌。',h:'手掌裡的五根。',go:'structure'},
fingers:{zh:'指骨',en:'phalanges of the hand',n:'一隻手 14 節：拇指 2 節，其他手指各 3 節。',h:'手指裡一節一節的骨頭。'},
hip:{zh:'髖骨',en:'hip bone',n:'髂骨、坐骨、恥骨癒合而成。外側的凹窩叫髖臼，人工髖關節的杯就裝在這裡。',h:'骨盆左右兩側的大骨頭。',go:'material'},
femur:{zh:'股骨',en:'femur',n:'全身最長、最強壯的骨頭，長度約是身高的四分之一。人工髖關節的柄就插在它的髓腔裡。',h:'大腿的長骨。',go:'material'},
patella:{zh:'髕骨',en:'patella',n:'包在股四頭肌肌腱裡的種子骨。它把肌腱往前墊高、加長力臂，伸膝比較省力。',h:'膝蓋前面那一小塊。',go:'force'},
tibia:{zh:'脛骨',en:'tibia',n:'小腿承重的主骨。上端的平台和股骨組成膝關節，人工膝關節的下半部裝在這裡。',h:'小腿兩根裡較粗、靠內側的那根。'},
fibula:{zh:'腓骨',en:'fibula',n:'在小腿外側，承重很少，主要給肌肉附著，並穩定踝關節外側。',h:'小腿兩根裡較細、靠外側的那根。'},
talus:{zh:'距骨',en:'talus',n:'夾在小腿和跟骨之間，把體重往下傳到足部。上面沒有肌肉附著，血液供應也比較脆弱。',h:'腳踝裡，脛骨正下方那塊。'},
calcaneus:{zh:'跟骨',en:'calcaneus',n:'最大的跗骨，走路時最先著地。阿基里斯腱接在它的後面。',h:'腳跟。'},
tarsals:{zh:'舟狀骨、骰骨、楔狀骨',en:'navicular, cuboid, cuneiforms',n:'和蹠骨、韌帶一起撐起足弓，落地時足弓會變形吸收衝擊。'},
metatarsals:{zh:'蹠骨',en:'metatarsals',n:'5 根。第二、三蹠骨是疲勞性骨折的常見位置，也叫行軍骨折。',h:'腳掌裡的五根。'},
toes:{zh:'趾骨',en:'phalanges of the foot',n:'一隻腳 14 節：大趾 2 節，其他趾各 3 節。',h:'腳趾裡一節一節的骨頭。'},
/* 肌肉 */
masseter:{zh:'咬肌',en:'masseter',n:'把下頜往上拉，是咬合力的主要來源之一。',h:'咬緊牙時，臉頰後面會鼓起來的那塊。'},
temporalis:{zh:'顳肌',en:'temporalis',n:'從頭側扇形收束到下頜骨，負責閉嘴，也把下頜往後拉。',h:'頭的側面，扇形。咬緊牙時，太陽穴會跟著動。'},
scm:{zh:'胸鎖乳突肌',en:'sternocleidomastoid',n:'從胸骨和鎖骨斜接到耳後。只收縮一側時，臉會轉向另一側。',h:'脖子側面，從胸骨斜斜拉到耳後。'},
trapezius:{zh:'斜方肌',en:'trapezius',n:'上、中、下三部分，分別把肩胛骨往上、往後、往下拉。',h:'上背部的大片菱形，往上連到後腦。'},
deltoid:{zh:'三角肌',en:'deltoid',n:'包住肩膀，是手臂往外抬（外展）的主力。肌肉注射常打在這裡。',h:'包住肩膀的那塊。',go:'muscle'},
pecmajor:{zh:'胸大肌',en:'pectoralis major',n:'把手臂往前、往內收，推東西時的主力。',h:'胸口前面最大的那片。'},
serratus:{zh:'前鋸肌',en:'serratus anterior',n:'把肩胛骨貼在胸廓上往前推。它無力時，肩胛骨會像翅膀一樣翹起來。',h:'胸廓側面，像鋸齒一樣貼著肋骨。'},
latdorsi:{zh:'闊背肌',en:'latissimus dorsi',n:'背部最寬的肌肉，把手臂往下、往後拉，引體向上靠它。',h:'背部下半最寬的那片，往上收到腋下。'},
cuff:{zh:'旋轉肌袖',en:'rotator cuff',n:'四條小肌肉包住肱骨頭，把球壓在很淺的窩裡。撕裂是常見的肩部傷害。',h:'貼在肩胛骨上的幾小塊。'},
teresmajor:{zh:'大圓肌',en:'teres major',n:'協助闊背肌把手臂內收、內旋。',h:'腋下後面，闊背肌上緣的小塊。'},
biceps:{zh:'肱二頭肌',en:'biceps brachii',n:'彎手肘，也把手掌翻向上。遠端肌腱離手肘轉軸只有約 4 公分，力臂很短。',h:'上臂前面，彎手肘時會鼓起來。',go:'force'},
brachialis:{zh:'肱肌',en:'brachialis',n:'藏在肱二頭肌下面，接在尺骨上，是彎手肘最主要的肌肉。',h:'藏在上臂前面那塊的下面，只從外側露出一點。',go:'force'},
triceps:{zh:'肱三頭肌',en:'triceps brachii',n:'伸直手肘，和肱二頭肌是一組拮抗肌。肌肉只能拉不能推，所以關節兩側都要有。',h:'上臂後面，伸直手肘用的。'},
forearm_flex:{zh:'前臂屈肌群',en:'forearm flexors',n:'肌腹在前臂，用長肌腱遙控手腕和手指，跟拉線驅動的機械手是同一個想法。',h:'前臂的手掌側。'},
forearm_ext:{zh:'前臂伸肌群',en:'forearm extensors',n:'把手腕和手指往背側伸。網球肘的痛點就在它們的起點。',h:'前臂的手背側。'},
rectusabd:{zh:'腹直肌',en:'rectus abdominis',n:'讓軀幹往前彎，也協助提高腹內壓來穩定脊椎。',h:'肚子中間直直的一長條，有橫向的分隔。'},
extoblique:{zh:'腹外斜肌',en:'external oblique',n:'纖維斜著走的腹壁肌肉，負責軀幹側彎和旋轉。模型移除了它前方的腱膜，才看得到腹直肌。',h:'肚子側面的大片，纖維斜著走。'},
erector:{zh:'豎脊肌',en:'erector spinae',n:'沿脊椎兩側往上，抵抗軀幹前傾的力矩。它的力臂很短，彎腰搬重物時會用很大的力，椎間盤也跟著受壓。',go:'force'},
iliopsoas:{zh:'髂腰肌',en:'iliopsoas',n:'最強的髖屈肌，跨步、抬腿靠它。'},
glutmax:{zh:'臀大肌',en:'gluteus maximus',n:'臀部最大、最表層的肌肉，負責伸髖，爬樓梯和從椅子站起來時出力。',h:'臀部最大、最表面的那塊。'},
glutmed:{zh:'臀中肌',en:'gluteus medius',n:'單腳站時把骨盆拉平。它的力臂比體重的力臂短，出力會超過體重，髖關節受力因此變大。',h:'臀部上方靠外側，只露出一部分。',go:'force'},
tfl:{zh:'闊筋膜張肌與髂脛束',en:'tensor fasciae latae, iliotibial tract',n:'從骨盆沿大腿外側拉到脛骨，穩定髖和膝的外側。',h:'大腿最外側，從骨盆拉到膝蓋外側的一長條。'},
quads:{zh:'股四頭肌',en:'quadriceps femoris',n:'四個頭合成一條肌腱，經過髕骨把膝蓋拉直。',h:'大腿前面那一大片。',go:'muscle'},
sartorius:{zh:'縫匠肌',en:'sartorius',n:'全身最長的肌肉，從骨盆外側斜跨到膝蓋內側。',h:'從骨盆外側斜跨到膝蓋內側的細長條。'},
adductors:{zh:'內收肌群',en:'hip adductors',n:'把大腿往中線拉，走路時協助穩定骨盆。',h:'大腿內側。'},
hamstrings:{zh:'腿後肌群',en:'hamstrings',n:'大多同時跨過髖和膝：伸髖、屈膝。快跑時容易拉傷。',h:'大腿後面。',go:'muscle'},
tibant:{zh:'小腿前側肌群',en:'tibialis anterior and toe extensors',n:'把腳尖往上翹，走路擺盪時才不會絆到。垂足的人穿的踝足矯具就是代替它。',h:'小腿前面，脛骨的外側。'},
fibularis:{zh:'腓骨肌群',en:'fibularis muscles',n:'讓腳掌外翻，幫腳踝抵抗扭傷。',h:'小腿外側的細長條。'},
calf:{zh:'小腿三頭肌',en:'triceps surae',n:'腓腸肌加比目魚肌，踮腳和走路推離地面的主力。',h:'小腿後面，踮腳用的。',go:'muscle'},
achilles:{zh:'阿基里斯腱',en:'Achilles tendon',n:'人體最粗、最強的肌腱，把小腿三頭肌的力傳到跟骨，跑步時像彈簧一樣儲能再釋放。',h:'腳跟上方那條粗的肌腱。'},
/* 心血管 */
heart:{zh:'心臟',en:'heart',n:'休息時每分鐘推出約 5 公升血。左心室的壁最厚，因為它要把血推到全身。',go:'heart'},
aorta:{zh:'主動脈',en:'aorta',n:'從左心室出來的主管路。管壁有彈性，像蓄壓器一樣把一下一下的血流變得比較平穩。',go:'flow'},
arteries:{zh:'主動脈的大分支',en:'major branches of the aorta',n:'頸總動脈往頭、鎖骨下動脈往手臂、髂動脈往骨盆和腿。',go:'flow'},
/* 內臟 */
lung:{zh:'肺',en:'lung',n:'右肺三葉，左肺兩葉，左邊少一葉是讓位給心臟。肺自己沒有會用力的骨骼肌，靠橫膈和肋骨間的肌肉把它撐開。',go:'lung'},
airway:{zh:'氣管和支氣管',en:'trachea and bronchi',n:'氣管在胸口分成左右兩支，再一路分岔下去。這裡不做氣體交換，裡面大約 150 mL 的空氣就是死腔。',go:'lung'},
diaphragm:{zh:'橫膈',en:'diaphragm',n:'把胸腔和腹腔隔開的圓頂形肌肉。收縮時往下拉平，胸腔變大，空氣就進來。平靜吸氣主要靠它。',go:'lung'},
kidney:{zh:'腎臟',en:'kidney',n:'貼在腰背部，右邊通常比左邊低一點，因為上面有肝臟。每分鐘大約有 1 公升的血流進來。',go:'kidney'},
urinary:{zh:'輸尿管和膀胱',en:'ureters and urinary bladder',n:'輸尿管一段一段地收縮，把尿往下擠，不是只靠重力。膀胱負責存尿。',go:'kidney'}
};

/* 回授迴路 */
const LOOPS={
bp:{set:'平均動脈壓約 93 mmHg',ctl:'延腦的心血管中樞',act:'心臟、小動脈',how:'調心率、收縮力、血管口徑',plant:'動脈血壓',dis:'干擾：突然站起來，血往腿部沉',sen:'頸動脈竇、主動脈弓的壓力感受器',
 say:'反射太慢的人一站起來就頭暈，叫姿勢性低血壓。上面的心臟模型沒有這個迴路，所以阻力一變，血壓就跟著跑掉，沒有人把它拉回來。'},
bg:{set:'空腹血糖約 70–100 mg/dL',ctl:'胰島 β 細胞，分泌胰島素',act:'肌肉、脂肪、肝臟',how:'把葡萄糖收進細胞或存成肝醣',plant:'血糖濃度',dis:'干擾：吃了一碗飯',sen:'同樣是胰島 β 細胞',
 say:'第一型糖尿病是 β 細胞被免疫系統破壞，感測和控制一起失效。連續血糖監測加上胰島素幫浦，再加一個控制演算法，就能把迴路接回去，這叫人工胰臟，是控制背景很能發揮的題目。'},
bt:{set:'核心體溫約 37 °C',ctl:'下視丘',act:'汗腺、皮膚血管、骨骼肌',how:'流汗、擴張或收縮血管、發抖',plant:'核心體溫',dis:'干擾：走進冷氣很強的教室',sen:'皮膚和下視丘的溫度感受器',
 say:'發燒時，設定值被調高了。身體覺得自己太冷，所以會發抖、手腳冰冷，把體溫追到新的設定值；退燒藥做的是把設定值調回來。'}
};

/* 彈性模數 GPa：[名稱, 低, 高, 用在哪, 顏色] */
const MODS=[
['海綿骨',.05,.5,'骨頭內部的蜂巢結構','b'],
['UHMWPE',.9,2.7,'關節襯墊'],
['骨水泥 PMMA',1.88,3.3,'固定人工關節'],
['PEEK',3.5,4,'椎間融合器'],
['皮質骨',15,30,'骨頭外層的硬殼','b'],
['鎂',45,45,'可吸收骨釘'],
['鈦合金 Ti-6Al-4V',101,120,'股骨柄、牙根'],
['不鏽鋼 316L',200,200,'骨板、骨釘'],
['鈷鉻合金',210,253,'球頭、膝關節組件']
];
const STEM={Ti:['鈦合金',110],CoCr:['鈷鉻合金',230],PEEK:['PEEK',3.7]};

/* 髖關節峰值，體重倍數 */
const HIP=[['坐下',1.6],['從椅子站起來',1.9],['正常走路',2.4],['上樓',2.5],['下樓',2.6],['被絆到',8.7]];

/* 生物相容性（FDA 依 ISO 10993-1 整理）：三段時間累加的項目 */
const EP=['細胞毒性','致敏','刺激','急性全身毒性','材料熱原性','亞急性／亞慢性毒性','基因毒性','植入反應','血液相容性','慢性毒性','致癌性'];
const BC=[
['完整的皮膚','電極貼片、義肢套筒',[[0,1,2],[],[]]],
['黏膜','隱形眼鏡、導尿管',[[0,1,2],[3,4,5,7],[6,9]]],
['受傷的皮膚','傷口敷料',[[0,1,2,3,4],[5,7],[6,9,10]]],
['血液，隔著管路間接接觸','輸液套',[[0,1,2,3,4,8],[5],[6,7,9,10]]],
['組織、骨頭或牙本質，從體外伸進去','腹腔鏡器械、補牙材料',[[0,1,2,3,4],[5,6,7],[9,10]]],
['循環中的血液，從體外伸進去','血管導管、透析器',[[0,1,2,3,4,6,8],[5,7],[9,10]]],
['植入：組織或骨頭','人工關節、骨釘',[[0,1,2,3,4],[5,6,7],[9,10]]],
['植入：血液','人工心臟瓣膜、血管支架',[[0,1,2,3,4,6,7,8],[5],[9,10]]]
];

/* 字卡：[單字, [[拆段, 意思]...], 中文] */
const WORDS=[
['osteoarthritis',[['osteo','骨'],['arthr','關節'],['itis','發炎']],'骨關節炎（退化性關節炎）'],
['osteoporosis',[['osteo','骨'],['por','孔隙'],['osis','病變狀態']],'骨質疏鬆症'],
['osteoblast',[['osteo','骨'],['blast','生成、母細胞']],'成骨細胞'],
['osteoclast',[['osteo','骨'],['clast','破壞']],'破骨細胞'],
['osteotomy',[['osteo','骨'],['tomy','切開']],'截骨術'],
['chondrocyte',[['chondro','軟骨'],['cyte','細胞']],'軟骨細胞'],
['arthroplasty',[['arthro','關節'],['plasty','成形、重建']],'關節成形術，常指人工關節置換'],
['arthroscopy',[['arthro','關節'],['scopy','用鏡子看']],'關節鏡檢查'],
['spondylolisthesis',[['spondylo','脊椎'],['listhesis','滑脫']],'脊椎滑脫'],
['laminectomy',[['lamin','椎板'],['ectomy','切除']],'椎板切除術'],
['craniotomy',[['cranio','顱'],['tomy','切開']],'開顱手術'],
['myocardium',[['myo','肌肉'],['card','心'],['ium','組織']],'心肌'],
['pericardium',[['peri','周圍'],['card','心'],['ium','組織']],'心包膜'],
['tachycardia',[['tachy','快'],['card','心'],['ia','狀態']],'心搏過速'],
['bradycardia',[['brady','慢'],['card','心'],['ia','狀態']],'心搏過緩'],
['electrocardiogram',[['electro','電'],['cardio','心'],['gram','紀錄圖']],'心電圖'],
['electromyography',[['electro','電'],['myo','肌肉'],['graphy','記錄的方法']],'肌電圖檢查'],
['electroencephalogram',[['electro','電'],['encephalo','腦'],['gram','紀錄圖']],'腦電圖'],
['hypertension',[['hyper','過高'],['tension','壓力']],'高血壓'],
['hypotension',[['hypo','過低'],['tension','壓力']],'低血壓'],
['hypoxia',[['hyp','過低'],['ox','氧'],['ia','狀態']],'缺氧'],
['atherosclerosis',[['athero','粥樣斑塊'],['scler','變硬'],['osis','病變狀態']],'動脈粥狀硬化'],
['angioplasty',[['angio','血管'],['plasty','成形、重建']],'血管成形術'],
['thrombolysis',[['thrombo','血栓'],['lysis','溶解']],'血栓溶解'],
['hemolysis',[['hemo','血'],['lysis','破裂、溶解']],'溶血'],
['hemostasis',[['hemo','血'],['stasis','停住']],'止血'],
['hemodialysis',[['hemo','血'],['dia','穿過'],['lysis','分離']],'血液透析（洗腎）'],
['neuropathy',[['neuro','神經'],['pathy','病變']],'神經病變'],
['fibroblast',[['fibro','纖維'],['blast','生成、母細胞']],'纖維母細胞'],
['cytotoxicity',[['cyto','細胞'],['toxic','有毒'],['ity','性質']],'細胞毒性'],
['intravenous',[['intra','在裡面'],['ven','靜脈'],['ous','的']],'靜脈內的（IV）'],
['percutaneous',[['per','穿過'],['cutane','皮膚'],['ous','的']],'經皮的'],
['subcutaneous',[['sub','在下面'],['cutane','皮膚'],['ous','的']],'皮下的'],
['endoscope',[['endo','內部'],['scope','觀察的器具']],'內視鏡'],
['biomechanics',[['bio','生物'],['mechanics','力學']],'生物力學'],
['tendinitis',[['tendin','肌腱'],['itis','發炎']],'肌腱炎']
];

/* 各章英文詞彙：[中文, 英文] */
const GLOSS={
structure:[['解剖姿勢','anatomical position'],['關節','joint, articulation'],['軟骨','cartilage'],['韌帶（骨接骨）','ligament'],['肌腱（肌肉接骨）','tendon'],['起點、止點','origin, insertion'],['屈曲、伸展','flexion, extension'],['外展、內收','abduction, adduction'],['自由度','degree of freedom (DOF)'],['關節活動度','range of motion (ROM)']],
heart:[['收縮期、舒張期','systole, diastole'],['左心室','left ventricle (LV)'],['二尖瓣（入口閥）','mitral valve'],['主動脈瓣（出口閥）','aortic valve'],['前負荷、後負荷','preload, afterload'],['收縮力','contractility'],['心搏量','stroke volume (SV)'],['射出分率','ejection fraction (EF)'],['順應性（剛性的倒數）','compliance'],['心室輔助器','ventricular assist device (VAD)']],
nerve:[['膜電位','membrane potential'],['動作電位','action potential'],['門檻','threshold'],['去極化、再極化','depolarization, repolarization'],['不反應期','refractory period'],['離子通道','ion channel'],['突觸','synapse'],['心電圖','electrocardiogram (ECG)'],['肌電圖','electromyogram (EMG)'],['腦電圖','electroencephalogram (EEG)']],
muscle:[['肌節','sarcomere'],['粗肌絲、細肌絲','thick filament (myosin), thin filament (actin)'],['橫橋','cross-bridge'],['運動單位','motor unit'],['徵召','recruitment'],['等長收縮','isometric contraction'],['向心、離心收縮','concentric, eccentric contraction'],['強直','tetanus'],['生理橫截面積','physiological cross-sectional area (PCSA)'],['肌漿網','sarcoplasmic reticulum (SR)']],
lung:[['潮氣量','tidal volume (VT)'],['死腔','dead space'],['肺泡','alveolus, alveoli'],['橫膈','diaphragm'],['順應性','compliance'],['氣道阻力','airway resistance'],['血紅素','hemoglobin (Hb)'],['血氧飽和度','oxygen saturation (SpO₂)'],['呼吸器','mechanical ventilator'],['空氣滯留','air trapping']],
kidney:[['腎元','nephron'],['腎絲球','glomerulus'],['腎絲球過濾率','glomerular filtration rate (GFR)'],['再吸收','reabsorption'],['近曲小管','proximal convoluted tubule (PCT)'],['亨利氏環','loop of Henle'],['集尿管','collecting duct'],['清除率','clearance'],['血液透析','hemodialysis'],['抗利尿激素','antidiuretic hormone (ADH)']],
feedback:[['恆定','homeostasis'],['設定值','set point'],['負回授','negative feedback'],['壓力感受器','baroreceptor'],['延腦','medulla oblongata'],['下視丘','hypothalamus'],['胰島素、升糖素','insulin, glucagon'],['自律神經','autonomic nervous system']],
force:[['自由體圖','free-body diagram'],['力臂','moment arm'],['關節反作用力','joint reaction force'],['地面反作用力','ground reaction force'],['步態、站立期、擺盪期','gait, stance phase, swing phase'],['逆向動力學','inverse dynamics'],['有限元素分析','finite element analysis (FEA)'],['疲勞','fatigue']],
material:[['皮質骨、海綿骨','cortical bone, cancellous bone'],['彈性模數',"elastic modulus, Young's modulus"],['應力遮蔽','stress shielding'],['骨重塑','bone remodeling'],['生物相容性','biocompatibility'],['細胞毒性','cytotoxicity'],['骨整合','osseointegration'],['磨耗碎屑','wear debris'],['無菌性鬆動','aseptic loosening'],['支架（組織工程）','scaffold']],
flow:[['血流動力學','hemodynamics'],['層流、紊流','laminar flow, turbulent flow'],['黏度','viscosity'],['壁面剪應力','wall shear stress (WSS)'],['狹窄','stenosis'],['血管阻力','vascular resistance'],['血管支架','stent'],['溶血','hemolysis']],
chip:[['微流體','microfluidics'],['實驗室晶片','lab-on-a-chip'],['擴散係數','diffusion coefficient, diffusivity'],['毛細作用','capillary action'],['液滴','droplet'],['內皮細胞','endothelial cell'],['單細胞定序','single-cell sequencing'],['軟微影（翻模製程）','soft lithography'],['光罩','photomask'],['聚二甲基矽氧烷','polydimethylsiloxane (PDMS)'],['側流快篩','lateral flow assay (LFA)'],['器官晶片','organ-on-a-chip']],
signal:[['電極','electrode'],['儀表放大器','instrumentation amplifier'],['共模拒斥比','common-mode rejection ratio (CMRR)'],['基線飄移','baseline wander'],['高通、低通濾波器','high-pass filter, low-pass filter'],['取樣率','sampling rate'],['混疊','aliasing'],['整流','rectification'],['線性包絡線','linear envelope'],['漏電流','leakage current']],
neuro:[['神經介面','neural interface'],['腦機介面','brain–computer interface (BCI)'],['人工電子耳','cochlear implant'],['深腦刺激','deep brain stimulation (DBS)'],['脈寬','pulse width'],['時值','chronaxie'],['電荷密度','charge density'],['尖峰（單一神經元的放電）','spike'],['局部場電位','local field potential (LFP)'],['皮質腦電圖','electrocorticography (ECoG)'],['膠細胞疤痕','glial scar'],['光遺傳學','optogenetics']],
image:[['電腦斷層','computed tomography (CT)'],['磁振造影','magnetic resonance imaging (MRI)'],['超音波','ultrasound'],['衰減','attenuation'],['濾波反投影','filtered back projection (FBP)'],['窗寬、窗位','window width, window level'],['假影','artifact'],['顯影劑','contrast agent'],['弛豫時間','relaxation time'],['有效劑量','effective dose']],
rules:[['醫療器材', 'medical device'],['適應症、預期用途', 'indication, intended use'],['設計管制', 'design control'],['驗證、確認', 'verification, validation'],['風險管理', 'risk management'],['不良事件', 'adverse event'],['臨床試驗', 'clinical trial'],['人體試驗委員會', 'institutional review board (IRB)'],['上市前核准', 'premarket approval (PMA)'],['優良製造規範', 'good manufacturing practice (GMP)']]
};

/* 題庫：q 題目、a 正解、w 錯誤選項、e 解釋、c 章節。選項順序每次會打散，解釋裡不要寫「第幾個」。 */
const QUIZ=[
/* 構造 */
{q:'病人面向你站著，他的左手在你的哪一邊？',a:'你的右邊',w:['你的左邊','看他手掌朝前還是朝後','看他慣用哪隻手'],e:'左右一律以病人自己為準。他面向你時，他的左手在你的右邊，看正面 X 光片也是同一個道理。',c:'structure'},
{q:'「手肘在手腕的＿＿」，該填哪個方位詞？',a:'近端 proximal',w:['遠端 distal','內側 medial','淺層 superficial'],e:'近端是離軀幹比較近的一端。手肘離軀幹比手腕近。',c:'structure'},
{q:'走路時，髖和膝的彎曲伸展主要發生在哪個切面？',a:'矢狀面',w:['冠狀面','橫切面','斜切面'],e:'矢狀面相當於側視圖，屈曲和伸展都在這個面上看得最清楚。',c:'structure'},
{q:'拇指根部的腕掌關節是哪一型？有幾個自由度？',a:'鞍狀關節，2 個',w:['球窩關節，3 個','鉸鏈關節，1 個','車軸關節，1 個'],e:'兩個馬鞍面互相跨坐，可以在兩個方向上擺動，拇指才能對到其他手指。',c:'structure'},
{q:'把腿往旁邊抬（側抬腿）叫什麼動作？在哪個切面？',a:'外展，冠狀面',w:['屈曲，矢狀面','外旋，橫切面','內收，冠狀面'],e:'離開身體中線叫外展，靠近中線叫內收，兩個都在冠狀面上。',c:'structure'},
{q:'韌帶和肌腱差在哪裡？',a:'韌帶連骨頭和骨頭，肌腱連肌肉和骨頭',w:['韌帶連肌肉和骨頭，肌腱連骨頭和骨頭','兩個都連骨頭和骨頭，只差在粗細','韌帶會主動收縮出力，肌腱不會'],e:'兩個都不會主動出力。韌帶限制關節的活動範圍，肌腱把肌肉的力傳到骨頭。',c:'structure'},
{q:'手肘的鉸鏈，主要由哪兩塊骨頭扣成？',a:'肱骨和尺骨',w:['肱骨和橈骨','橈骨和尺骨','肩胛骨和肱骨'],e:'尺骨上端的鷹嘴扣住肱骨下端。橈骨負責的是翻轉手掌。',c:'structure'},
/* 心臟 */
{q:'只把周邊阻力調高，其他都不動，左心室會怎樣？',a:'壓力變高，每搏推出的血變少',w:['壓力變高，每搏推出的血變多','壓力變低，每搏推出的血變少','壓力和血量都不變'],e:'出口阻力變大，心室要花更多壓力才推得出去，同樣的收縮力就推得比較少。可以回去拉滑桿驗證。',c:'heart'},
{q:'射出分率（EF）是什麼除以什麼？',a:'心搏量 ÷ 舒張末期容積',w:['心搏量 ÷ 收縮末期容積','收縮末期容積 ÷ 舒張末期容積','心輸出量 ÷ 心率'],e:'意思是裝滿的血有多少比例被推出去。休息時大約 70 ÷ 120，58%。',c:'heart'},
{q:'壓力容積圖圍起來的面積，代表什麼？',a:'這一下心跳對血做的功',w:['這一下推出去的血量','每分鐘的心輸出量','心肌的收縮力'],e:'壓力乘體積的單位就是能量，和引擎的示功圖一樣。推出去的血量是迴圈的寬度。',c:'heart'},
{q:'兩個瓣膜都關著，心室正在用力，這段叫什麼？',a:'等容收縮期',w:['充填期','射血期','等容舒張期'],e:'瓣膜都關著，血進不來也出不去，體積不變，只有壓力快速上升。',c:'heart'},
{q:'回心血量變多，心室被撐得更開。下一次收縮會怎樣？',a:'更有力，推出更多血',w:['變弱，推出更少血','力氣不變，血留在心室裡','力氣不變，心率自動變慢'],e:'這是法蘭克－史塔林機制，在一定範圍內成立。左右心室靠它把流量配平。',c:'heart'},
{q:'收縮力變差的心臟，壓力容積圖最明顯的變化是什麼？',a:'迴圈往右移，而且變窄',w:['迴圈往左移，而且變寬','迴圈變高，寬度不變','迴圈消失，變成一條線'],e:'推不乾淨，留在裡面的血變多，迴圈往大體積的方向移，每一下推出的量也變少。',c:'heart'},
/* 神經 */
{q:'刺激強度從門檻的 1.5 倍加到 2 倍，動作電位的高度會怎樣？',a:'幾乎不變',w:['變成兩倍高','變高約三成','完全消失'],e:'動作電位是全有全無的。神經用發射的頻率表示強弱，高度差不多。',c:'nerve'},
{q:'動作電位往上衝的那一段，主要是哪種離子在動？',a:'鈉離子流進細胞',w:['鉀離子流出細胞','鈉離子流出細胞','氯離子流進細胞'],e:'鈉帶正電，流進去讓膜電位快速上升。後面往下掉，靠的是鉀離子流出去。',c:'nerve'},
{q:'第二次刺激來得太快，同樣的強度卻叫不動神經。為什麼？',a:'鈉通道還沒恢復',w:['鈉離子已經用完了','細胞膜破了要修補','鉀離子還沒流出去'],e:'這段時間叫不反應期。每次動作電位只搬動很少的離子，不會用完。',c:'nerve'},
{q:'在細胞膜的等效電路裡，離子濃度差對應哪個元件？',a:'電池',w:['電容','可變電阻','電感'],e:'濃度差產生平衡電位，像電池。脂質雙層是電容，離子通道是可變電阻。',c:'nerve'},
{q:'靜止膜電位為什麼比較靠近鉀的平衡電位？',a:'平常打開的大多是鉀通道',w:['細胞裡沒有鈉離子','鉀離子比鈉離子重','細胞外的鉀比細胞內多'],e:'哪種離子的通道開得多，膜電位就被拉向哪一種。鉀在細胞裡面比外面多很多。',c:'nerve'},
{q:'心電圖和腦電圖，哪一個的訊號比較小？',a:'腦電圖，微伏等級',w:['心電圖，微伏等級','兩個一樣，都是毫伏等級','腦電圖，伏特等級'],e:'腦電圖要穿過頭骨和頭皮，只剩微伏等級；心電圖大約一毫伏。',c:'nerve'},
/* 肌肉 */
{q:'肌肉縮短時，粗細肌絲本身的長度會怎樣？',a:'都不變，重疊變多',w:['兩種一起變短','只有細肌絲變短','只有粗肌絲變短'],e:'這叫滑動肌絲理論。肌節變短，是因為兩種肌絲往彼此之間滑進去。',c:'muscle'},
{q:'肌節被拉到粗細肌絲完全沒有重疊，主動出力是多少？',a:'零',w:['最大值','大約一半','和長度無關，不變'],e:'橫橋要抓到細肌絲才能出力。沒有重疊就沒有橫橋可以抓。',c:'muscle'},
{q:'鈣離子放出來以後，對肌肉收縮的作用是什麼？',a:'讓細肌絲露出橫橋能抓的接點',w:['直接提供收縮要的能量','讓粗肌絲自己捲起來變短','把橫橋從細肌絲上拆下來'],e:'鈣接上肌鈣蛋白（troponin），把擋住接點的原肌凝蛋白（tropomyosin）移開。能量來自 ATP。',c:'muscle'},
{q:'肌肉在什麼情況下功率最大？',a:'速度和力都大約是最大值的三成',w:['完全不動，力最大的時候','縮得最快，幾乎沒有負載的時候','速度和力都剛好是最大值的一半'],e:'功率是力乘速度，兩端都是零。肌肉的曲線往下凹，所以最高點在三成左右，不像直流馬達在一半。',c:'muscle'},
{q:'手上的東西越來越重，神經會先叫哪一種運動單位？',a:'小的先上，大的後上',w:['大的先上，小的後上','全部同時一起上','每次隨機挑一批'],e:'這叫大小原則。輕的時候用小單位，力氣可以調得很細；重了才加入大單位。',c:'muscle'},
{q:'兩塊體積一樣的肌肉，肌纖維比較短、橫截面積比較大的那塊，擅長什麼？',a:'出力大，但行程短',w:['縮得快，行程也長','出力小，行程也短','出力小，但行程長'],e:'肌節並聯多，力就大；串聯少，速度和行程就小。跟電池並聯、串聯的道理一樣。',c:'muscle'},
/* 呼吸 */
{q:'平靜吸氣時，空氣為什麼會流進肺裡？',a:'胸腔變大，肺裡壓力低於大氣',w:['肺自己收縮，把空氣吸進來','肺裡壓力變得高於大氣','肺泡裡的血把空氣拉進來'],e:'橫膈往下，胸腔體積變大，壓力就下降（波以耳定律）。肺本身沒有會用力的骨骼肌。',c:'lung'},
{q:'氣道阻力變成兩倍，順應性不變。吐氣的時間常數會怎樣？',a:'變成兩倍',w:['變成一半','變成四倍','不變'],e:'時間常數等於阻力乘順應性，和 RC 電路一樣。所以氣道變窄的病人需要更長的吐氣時間。',c:'lung'},
{q:'呼吸器打同樣的壓力，但病人的肺變硬了。每次打進去的氣會怎樣？',a:'變少',w:['變多','不變','先變多再變少'],e:'順應性是每單位壓力能撐開多少體積。肺變硬，順應性變小，氣就進不去。',c:'lung'},
{q:'動脈血的氧分壓從 100 掉到 60 mmHg，血氧飽和度大約剩多少？',a:'90%',w:['60%','75%','98%'],e:'曲線上段很平，所以只掉到 90% 左右。再往下就是陡坡，40 mmHg 時只剩大約 75%。',c:'lung'},
{q:'血液裡的氧，大部分用什麼方式運送？',a:'接在血紅素上',w:['直接溶在血漿裡','變成碳酸氫根','接在白血球上'],e:'直接溶解的只有 1.5% 左右。變成碳酸氫根的是二氧化碳。',c:'lung'},
{q:'每分鐘的總通氣量一樣，哪種呼吸能讓比較多新鮮空氣到肺泡？',a:'慢而深',w:['快而淺','兩種一樣多','要看血壓高低'],e:'每一口都要先填滿大約 150 mL 的死腔。次數越多，浪費在死腔的就越多。',c:'lung'},
/* 腎臟 */
{q:'腎臟一天濾出約 180 公升，尿卻只有一到兩公升。其他的去哪了？',a:'被小管撿回血液裡',w:['從汗腺排掉了','在膀胱裡被濃縮掉','變成膽汁進了腸子'],e:'大約 99% 會被再吸收，其中近曲小管就撿回三分之二左右。',c:'kidney'},
{q:'腎絲球血壓 55、囊內壓 15、膠體滲透壓 30 mmHg。淨過濾壓是多少？',a:'10 mmHg',w:['40 mmHg','70 mmHg','100 mmHg'],e:'55 − 15 − 30 = 10。往外推的只有血壓，另外兩個都往回。',c:'kidney'},
{q:'哪一段小管撿回最多水？',a:'近曲小管',w:['亨利氏環','遠曲小管','集尿管'],e:'近曲小管大約撿回 67%。集尿管撿的不多，但它的量可以調，決定尿要濃還是稀。',c:'kidney'},
{q:'洗腎時，讓血液和透析液反方向流有什麼好處？',a:'整條管子都能保持濃度差',w:['血球比較不容易破掉','透析液可以重複使用','薄膜兩邊的壓力會相等'],e:'順流的話，走到一半兩邊濃度就接近了，後面幾乎沒有作用。和熱交換器用逆流是同一個道理。',c:'kidney'},
{q:'尿裡出現很多蛋白質，最可能是哪裡出了問題？',a:'腎絲球的濾網',w:['集尿管的水通道','膀胱的肌肉','輸尿管的口徑'],e:'蛋白質太大，正常情況下大部分過不了濾網。濾網受損才會大量漏出來。',c:'kidney'},
{q:'抗利尿激素（ADH）變多，尿會怎樣？',a:'變少，變濃',w:['變多，變稀','變少，變稀','變多，變濃'],e:'ADH 打開集尿管的水通道，水被很鹹的腎臟深處吸回去，留在尿裡的水就變少。',c:'kidney'},
/* 回授 */
{q:'第一型糖尿病，相當於血糖迴路裡哪個部分壞了？',a:'感測兼控制的 β 細胞',w:['負責執行的肌肉和肝臟','設定值被調高了','迴路從負回授變成正回授'],e:'β 細胞同時負責感測血糖和分泌胰島素。它被破壞以後，兩件事都要靠外部儀器補上。',c:'feedback'},
{q:'血壓迴路的感測器在哪裡？',a:'頸動脈竇和主動脈弓',w:['延腦的心血管中樞','小動脈的平滑肌','腎臟的集尿管'],e:'那裡有壓力感受器，血管被撐開就發訊號。延腦是控制器，小動脈是致動器。',c:'feedback'},
{q:'剛開始發燒時會發抖。用控制的話來說，是怎麼回事？',a:'設定值被調高，身體在追新的目標',w:['感測器壞了，讀到錯的體溫','迴路變成正回授，停不下來','受控體散熱太快，追不上原本的目標'],e:'身體覺得自己太冷，所以發抖產熱。退燒藥做的事，是把設定值調回來。',c:'feedback'},
{q:'人工胰臟把哪三樣東西接成一個迴路？',a:'連續血糖監測、控制演算法、胰島素幫浦',w:['連續血糖監測、胰島素幫浦、透析器','血壓計、控制演算法、點滴幫浦','血氧機、控制演算法、呼吸器'],e:'剛好對應感測器、控制器、致動器，補上壞掉的 β 細胞。',c:'feedback'},
{q:'負回授的「負」是什麼意思？',a:'輸出偏了，就往反方向修正',w:['輸出偏了，就往同方向推得更遠','只能讓數值下降，不能上升','輸出的數值一定是負的'],e:'高了就壓低，低了就拉高。往同方向推得更遠的是正回授。',c:'feedback'},
{q:'吃完飯血糖上升，把它拉回來的主要是哪個荷爾蒙？',a:'胰島素',w:['升糖素','抗利尿激素','腎上腺素'],e:'胰島素讓肌肉、脂肪、肝臟把葡萄糖收進去。升糖素的作用剛好相反。',c:'feedback'},
/* 受力 */
{q:'手上的書從離手肘 38 cm 移到 19 cm，前臂不變。肱二頭肌要出的力會怎樣？',a:'變小，但還超過一半',w:['剛好變成一半','變成四分之一','完全不變'],e:'書的力矩減半，前臂自己的重量沒變。套例題的數字，力會從 470 N 降到約 284 N，剩六成。',c:'force'},
{q:'肱二頭肌的接點離手肘只有幾公分。這種槓桿換來什麼？',a:'肌肉要出大力，但手動得快',w:['肌肉很省力，但手動得慢','肌肉很省力，手也動得快','肌肉要出大力，手也動得慢'],e:'力臂差十倍，力就要大十倍；反過來，肌肉縮一公分，手可以移動十公分。',c:'force'},
{q:'單腳站的時候，把骨盆拉平的主要是哪塊肌肉？',a:'臀中肌',w:['臀大肌','股四頭肌','豎脊肌'],e:'它在髖關節外側。力臂比體重的力臂短，所以出力要比體重大。',c:'force'},
{q:'正常走路時，髖關節受力的峰值大約是體重的幾倍？',a:'2.4 倍',w:['0.5 倍','1 倍','8.7 倍'],e:'體重加上臀中肌的拉力，一起壓在股骨頭上。8.7 倍是被絆到那一下量到的。',c:'force'},
{q:'量到動作和地面反作用力，反推關節的力矩，叫什麼？',a:'逆向動力學',w:['順向動力學','有限元素分析','模態分析'],e:'從腳往上，一節一節解牛頓－歐拉方程式。順向動力學是反過來，由力去算動作。',c:'force'},
{q:'光靠平衡方程式，為什麼算不出每條肌肉各出多少力？',a:'未知數比方程式還多',w:['肌肉太輕，量不出重量','關節的轉軸會移動','地面反作用力量不準'],e:'跨過一個關節的肌肉有好幾條，這叫靜不定問題。常見做法是加一個目標函數，把它變成最佳化問題。',c:'force'},
/* 材料 */
{q:'把人工髖關節的柄換成比較不硬的材料，旁邊的骨頭分到的力會怎樣？',a:'變多',w:['變少','不變','變成零'],e:'兩根彈簧並聯時，比較硬的那根分到比較多力。柄變軟，骨頭就分到更多，應力遮蔽跟著減輕。',c:'material'},
{q:'沃爾夫定律說的是什麼？',a:'骨頭會照著受到的力重塑',w:['骨頭受力越大越容易斷','骨頭的硬度只由年齡決定','金屬會比骨頭先疲勞'],e:'常受力的地方長厚，沒受力的地方流失。躺床和太空任務都會讓骨量下降。',c:'material'},
{q:'應力遮蔽會讓植入物旁邊的骨頭怎樣？',a:'受力變少，慢慢流失',w:['受力變多，長得更密','受力不變，但會變脆','受力變多，容易斷裂'],e:'大部分的力走了比較硬的金屬，骨頭閒著就變薄，植入物因此容易鬆動。',c:'material'},
{q:'下面哪個材料的彈性模數最接近皮質骨（15 到 30 GPa）？',a:'鎂，約 45 GPa',w:['鈦合金，約 110 GPa','不鏽鋼，約 200 GPa','鈷鉻合金，約 230 GPa'],e:'鎂還會在體內慢慢分解，所以拿來做可吸收的骨釘。剩下三種裡，鈦合金最接近骨頭。',c:'material'},
{q:'生物相容性要評估哪些項目，主要看哪兩件事？',a:'碰到身體哪裡、碰多久',w:['產品多重、多大','手術要做多久、用什麼麻醉','病人幾歲、有沒有慢性病'],e:'ISO 10993-1 用這兩個條件分類。貼在皮膚上一天，和放進血管裡十年，要考慮的項目差很多。',c:'material'},
{q:'骨水泥（PMMA）在人工關節裡的角色，比較像什麼？',a:'填滿空隙的灌漿料',w:['黏性很強的膠水','會長成新骨頭的種子','減少磨耗的潤滑油'],e:'它把柄和骨頭之間的空隙填滿，靠咬合傳力，本身黏性不強。',c:'material'},
/* 血流 */
{q:'血管直徑剩下一半，長度和壓差不變，層流的流量剩多少？',a:'1/16',w:['1/2','1/4','1/8'],e:'流量和半徑的四次方成正比，(1/2)⁴ = 1/16。',c:'flow'},
{q:'雷諾數比的是哪兩種力？',a:'慣性力和黏滯力',w:['重力和黏滯力','慣性力和表面張力','壓力和重力'],e:'慣性力占上風就容易變成紊流，黏滯力占上風就維持層流。',c:'flow'},
{q:'瓣膜狹窄時聽到的心雜音，主要來自什麼？',a:'血流變成紊流',w:['心肌互相摩擦','瓣膜撞到肋骨','血液裡產生氣泡'],e:'血擠過窄口時速度變快，雷諾數升高，流動變亂就會發出聲音。',c:'flow'},
{q:'血管半徑剩下四分之一，阻力變成幾倍？',a:'256 倍',w:['4 倍','16 倍','64 倍'],e:'阻力和半徑的四次方成反比，4 的四次方是 256。',c:'flow'},
{q:'身體平常主要靠哪種血管調整血壓和分配血流？',a:'小動脈',w:['主動脈','微血管','大靜脈'],e:'小動脈壁上有平滑肌，稍微收縮一點，四次方的效果就很明顯。',c:'flow'},
{q:'剪切率很低的時候，血液的黏度會怎樣？',a:'上升，因為紅血球聚在一起',w:['下降，因為紅血球散開','不變，因為血是牛頓流體','下降，因為血漿變稀'],e:'所以算大血管可以把黏度當常數，算微血管或血栓就不行。',c:'flow'},
/* 微流體 */
{q:'兩股水在 0.1 mm 寬的水道裡並排流。它們主要靠什麼混在一起？',a:'分子自己擴散到對面',w:['水流打漩互相捲動','比較重的那股往下沉','水道壁把水來回反彈'],e:'水道這麼小，雷諾數常常不到 1，離紊流的 2000 差很遠，沒有漩渦幫忙攪。',c:'chip'},
{q:'流速不變，水道縮成一半寬。兩股水要流到混勻，距離變成原來的多少？',a:'四分之一',w:['一半','兩倍','八分之一'],e:'擴散要花的時間跟距離的平方成正比。寬度剩一半，時間剩四分之一，流過的距離也剩四分之一。',c:'chip'},
{q:'流量不變，水道的高度縮成一半。水道底的細胞受到的剪應力變幾倍？',a:'4 倍',w:['2 倍','8 倍','一半'],e:'流速變兩倍，水從零加速到最快的距離又只剩一半，2 × 2 = 4。',c:'chip'},
{q:'單細胞實驗故意讓九成的液滴空著。為什麼要這麼浪費？',a:'避免兩顆細胞擠進同一顆液滴',w:['避免液滴在水道裡互相黏在一起','讓細胞可以分到比較多的培養液','讓液滴流過偵測器的時候慢一點'],e:'細胞掉進哪一顆是隨機的。平均每顆液滴只放 0.1 顆，有細胞的液滴裡才只有 5% 擠了兩顆以上。',c:'chip'},
{q:'在 PDMS 晶片裡測一種疏水的小分子藥，最要小心什麼？',a:'藥會被材料吸走，實際濃度變低',w:['材料不透光，看不到細胞的反應','材料不透氣，細胞沒多久就缺氧','材料會溶在水裡，把水道堵起來'],e:'PDMS 透明又透氣，養細胞很方便，缺點是會把小的疏水分子吸進去，劑量就不準了。',c:'chip'},
{q:'驗孕棒沒有幫浦，樣本怎麼會自己往前走？',a:'毛細作用',w:['化學反應的氣泡','手指加熱','紙的重量'],e:'表面張力拉著水往細縫裡爬，縫越細拉得越用力。硝化纖維膜裡滿滿都是這種細縫。',c:'chip'},
{q:'肺晶片中間那片會伸縮的薄膜，在模仿什麼？',a:'呼吸時肺泡壁一伸一縮',w:['心跳時肺動脈一脹一縮','咳嗽時氣管突然變窄','橫膈往下拉開胸腔'],e:'薄膜一面養肺泡細胞、一面養血管內皮細胞。有拉伸的時候，奈米微粒引起的發炎比較嚴重。',c:'chip'},
/* 訊號 */
{q:'兩片電極上同時有 1 V 的 60 Hz，放大器的共模拒斥比是 80 dB。換算回輸入端，剩下多少？',a:'0.1 mV',w:['1 mV','10 mV','0.01 mV'],e:'80 dB 是一萬倍，1 V 除以一萬是 0.1 mV。心電圖只有 1 mV 左右，這樣還看得到毛邊。',c:'signal'},
{q:'心電圖的線跟著呼吸慢慢上下飄。該調哪一個？代價是什麼？',a:'調高高通的截止頻率，ST 段可能失真',w:['調低低通的截止頻率，R 波會變矮','調高放大倍率，電極比較容易飽和','調高取樣率，檔案會變得比較大'],e:'呼吸的飄動不到 0.5 Hz，要靠高通濾掉。即時機器的高通從 0.05 調到 0.5 Hz，就可能做出假的 ST 段偏移。',c:'signal'},
{q:'每秒取樣 100 點，訊號裡混進 60 Hz 的市電。變成數字之後，它看起來是幾 Hz？',a:'40 Hz',w:['60 Hz','50 Hz','10 Hz'],e:'超過取樣率一半（50 Hz）的成分會折回來，100 − 60 = 40 Hz。它混在訊號裡，之後分不出來。',c:'signal'},
{q:'處理肌電圖時，為什麼要先整流，再做低通？',a:'原始訊號正負相抵，直接抹平會變平線',w:['整流會消掉混在裡面的 60 Hz 市電','整流會把微伏等級的訊號放大','低通濾波器只能處理正的電壓'],e:'肌電圖的平均是零。先把負的翻成正的，用力越大平均就越高，抹平之後才看得出來。',c:'signal'},
{q:'做心電圖時，貼在右腳的那片電極在做什麼？',a:'把共模電壓反相送回身體，壓低干擾',w:['量右腿的肌電圖，當作比較的基準','把心臟的訊號送到右腿，避免飽和','量皮膚的電阻，檢查貼片有沒有掉'],e:'這叫右腿驅動，是一個負回授。身體上的 60 Hz 先變小，放大器就比較好做。',c:'signal'},
{q:'0.1 毫安的電流，在哪一種情況可能引發心室顫動？',a:'導線直接碰到心臟',w:['手指碰到機器外殼','貼片貼在胸口皮膚','兩隻手各握一條線'],e:'從皮膚進出要 50 到 100 毫安，直接碰到心臟只要 0.05 到 0.1 毫安，差一千倍。所以會碰到心臟的部分要做成 CF 型。',c:'signal'},
{q:'錄完肌電圖後，把訊號正著濾一次，再倒著濾一次。這是為了什麼？',a:'抵消濾波器造成的時間延遲',w:['讓取樣率變成原來的兩倍','把負的訊號翻成正的訊號','補回被濾掉的高頻成分'],e:'濾波器會讓曲線晚出現，正反各濾一次，延遲剛好抵消。這要等錄完才能做，即時的機器用不了。',c:'signal'},
/* 神經工程 */
{q:'刺激電流加成兩倍，脈寬不變。叫得醒的半徑大約變成幾倍？',a:'1.4 倍',w:['2 倍','4 倍','1.1 倍'],e:'門檻電流跟距離的平方成正比，所以半徑跟著電流的平方根走，√2 大約 1.4。',c:'neuro'},
{q:'電流和脈寬都不變，把電極的接點縮小。哪一個數字會變大？',a:'電荷密度',w:['每下的電荷','叫醒的半徑','電脈衝的頻率'],e:'電荷 = 電流 × 脈寬，沒有變，只是擠在比較小的面積上。密度太高，電極會腐蝕，組織也會受傷。',c:'neuro'},
{q:'植入的刺激器每送一個負脈衝，後面都跟一個正脈衝。為什麼？',a:'把電荷收回來，免得電解水',w:['讓神經元一次放電兩下','抵消牆壁裡的 60 Hz 市電','讓電池可以邊用邊充電'],e:'這叫電荷平衡。只往一個方向送電，電極表面會累積電荷，水會電解，金屬會腐蝕。',c:'neuro'},
{q:'只聽一顆運動皮質的神經元，為什麼猜不準手要往哪裡動？',a:'每顆對很多方向都有反應，只是強弱不同',w:['每顆只在手完全停下來的時候，才會放電','每顆偏好的方向，過幾秒鐘就會整個換掉','每顆放電的電壓高低，代表手移動得多快'],e:'放電率照餘弦曲線慢慢變，偏左一點和偏右一點差不多。把很多顆偏好不同方向的加起來，才指得準。',c:'neuro'},
{q:'想聽單一神經元的放電，電極要放在哪裡？',a:'插進大腦，離它不到 0.14 mm',w:['貼在頭皮上，塗一層厚厚的導電膏','鋪在腦的表面，完全不要插進去','貼在額頭中間，離眼睛越遠越好'],e:'頭皮上聽到的是好幾公分範圍的總和，腦表面是幾毫米。單一神經元的尖峰，離遠一點就聽不到了。',c:'neuro'},
{q:'矽探針插進大腦，訊號常常越來越差。主要的原因是什麼？',a:'矽比腦硬太多，周圍長出疤痕',w:['矽會慢慢溶進旁邊的腦脊髓液裡','神經元被聽久了，就不再放電','腦的溫度太高，讓矽不再導電'],e:'兩者的硬度差了五千多萬倍。腦一晃動，硬的探針就磨到組織，膠細胞疤痕把電極和神經元隔開。',c:'neuro'},
{q:'人工電子耳怎麼讓人聽到聲音？',a:'用電直接刺激聽神經',w:['把聲音放大再送進耳道','讓壞掉的毛細胞長回來','用骨頭把聲音傳進內耳'],e:'毛細胞負責把聲音變成神經訊號。它壞了，聽神經還在，就跳過它，直接用電刺激。',c:'neuro'},
/* 影像 */
{q:'CT 把影子抹回去之前，為什麼要先濾波？',a:'不然每個點都會散成一圈光暈',w:['不然會混進 60 Hz 的市電','不然骨頭會比空氣還要黑','不然病人的左右會顛倒'],e:'斜坡濾波器壓低慢的變化、加強快的變化，各個角度的光暈疊起來剛好互相抵消。這個方法叫濾波反投影。',c:'image'},
{q:'CT 影像上有一格的 HU 值是 0，那裡最可能是什麼？',a:'水',w:['空氣','脂肪','骨頭'],e:'HU 值把水訂成 0，空氣訂成 −1000。脂肪在 −100 上下，骨頭最高到 1000。',c:'image'},
{q:'CT 的劑量降到四分之一，其他都不變。雜訊大約變成幾倍？',a:'2 倍',w:['4 倍','16 倍','1.4 倍'],e:'雜訊跟光子數的平方根成反比，光子剩四分之一，雜訊是 √4 = 2 倍。',c:'image'},
{q:'一張腦部 MRI，裝著腦脊髓液的腦室是整張最亮的地方。它最可能是哪一種？',a:'T2 加權',w:['T1 加權','質子密度加權','打了顯影劑的 T1 加權'],e:'水的訊號散得很慢，等久一點才聽，別的組織都暗了，只剩它還亮。在 T1 加權影像上，腦脊髓液是黑的。',c:'image'},
{q:'要看皮膚下兩公分的血管，超音波探頭選哪一種頻率？',a:'7.5 MHz',w:['3.5 MHz','2 MHz','7.5 kHz'],e:'地方很淺，不怕衰減，就選高頻，看得比較細。3.5 MHz 留給肚子深處。kHz 等級的波長太長，看不出血管。',c:'image'},
{q:'超音波畫面上，膽結石的後面拖著一條黑影。為什麼？',a:'聲音被石頭擋住，後面沒有回音',w:['石頭後面的組織特別稀疏','石頭會發熱，讓探頭聽不見','石頭把血流擋住，後面沒有血'],e:'骨頭和腸子裡的氣也一樣，所以掃心臟要從肋骨中間看進去，掃肚子常被腸氣擋住。',c:'image'},
{q:'哪一種檢查沒有游離輻射？',a:'MRI',w:['PET','CT','X 光'],e:'MRI 用磁場和無線電波，超音波用聲音，兩種都沒有。PET 要打放射性藥物進身體。',c:'image'},
{q:'病人的人工關節標示 MR Conditional。他可以做 MRI 嗎？',a:'可以，要照說明書寫的條件掃',w:['不行，金屬都不能進 MRI 室','可以，任何一台機器都能掃','不行，要先開刀把它拿出來'],e:'MR Conditional 是在指定條件下測過，例如磁場多強、一次掃多久。任何環境都沒有已知危險的，才叫 MR Safe。',c:'image'},
/* 上市 */
{q:'以器材作用為主的含藥醫材，在台灣原則上是第幾等級？',a:'第三等級',w:['第二等級','第一等級','依藥品管理，不算醫材'],e:'《醫療器材分類分級管理辦法》第 3 條：除附表另有規定外，以第三等級定之。',c:'rules'},
{q:'疲勞測試做完沒有斷，符合規格書寫的次數。這是在做什麼？',a:'驗證 verification',w:['確認 validation','上市後監測','臨床需求分析'],e:'驗證問的是「有沒有照規格做對」。',c:'rules'},
{q:'請外科醫師用原型開刀，看是不是真的比較快。這是在做什麼？',a:'確認 validation',w:['驗證 verification','設計輸入','查驗登記'],e:'確認問的是「有沒有解決使用者的問題」。規格全過，也可能沒人想用。',c:'rules'},
{q:'醫療器材的風險管理，看哪一個標準？',a:'ISO 14971',w:['ISO 13485','IEC 62304','ISO 10993'],e:'13485 是品質管理系統，62304 是軟體生命週期，10993 是生物相容性。',c:'rules'},
{q:'你寫的程式會控制胰島素幫浦。軟體開發流程要看哪一個標準？',a:'IEC 62304',w:['IEC 62366-1','ISO 10993','ISO 14155'],e:'62304 管醫材軟體的生命週期。62366-1 管的是可用性工程，也就是好不好用、會不會用錯。',c:'rules'},
{q:'在台灣，醫療器材的主管機關是誰？',a:'衛福部食藥署',w:['經濟部標準檢驗局','衛福部健保署','國科會'],e:'健保署管的是給付，不負責核准上市。',c:'rules'},
/* 字根 */
{q:'arthroplasty 拆開是 arthro 加 plasty，意思是什麼？',a:'關節，加上重建',w:['骨頭，加上切除','動脈，加上擴張','關節，加上切開'],e:'關節成形術，臨床上常指人工關節置換。切開是 -tomy，切除是 -ectomy。',c:'words'},
{q:'字尾 -itis 是什麼意思？',a:'發炎',w:['疼痛','腫瘤','變硬'],e:'arthritis 是關節發炎，tendinitis 是肌腱發炎。',c:'words'},
{q:'tachycardia 是心跳怎麼了？',a:'太快',w:['太慢','停住','忽快忽慢'],e:'tachy 是快，brady 是慢，所以心搏過緩是 bradycardia。',c:'words'},
{q:'osteoblast 和 osteoclast，負責長骨頭的是哪一個？',a:'osteoblast，成骨細胞',w:['osteoclast，成骨細胞','osteoclast，破骨細胞','osteoblast，破骨細胞'],e:'blast 是生成，clast 是破壞。骨頭重塑靠這兩種細胞一拆一建。',c:'words'},
{q:'percutaneous 的意思是什麼？',a:'經皮的',w:['皮下的','靜脈內的','肌肉內的'],e:'per 是穿過，cutane 是皮膚。皮下的是 subcutaneous。',c:'words'},
{q:'字尾 -ectomy 和 -tomy 差在哪裡？',a:'-ectomy 是切除，-tomy 是切開',w:['-ectomy 是切開，-tomy 是切除','-ectomy 是縫合，-tomy 是切開','兩個都是切除，只是部位不同'],e:'laminectomy 是切除椎板，osteotomy 是把骨頭切開再重新對位。',c:'words'}
];

/* 計算題：mk 產生一組數字，回傳題目 q、答案 a、單位 u、算式 s；d 是答案顯示幾位小數 */
const comma=v=>Math.round(v).toLocaleString('en-US');
const pick=(a,b,s)=>a+s*Math.floor(Math.random()*((b-a)/s+1));
const CALC=[
{c:'heart',n:'心輸出量',mk(){const h=pick(60,110,5),d=pick(110,150,5),e=pick(45,70,5),a=h*(d-e)/1000;return{q:`心率 ${h} bpm，舒張末期容積 ${d} mL，收縮末期容積 ${e} mL。心輸出量是多少？`,a,d:2,u:'L/min',s:`心搏量 = ${d} − ${e} = ${d-e} mL。乘上 ${h} 下，是 ${h*(d-e)} mL，換成公升就是 ${a.toFixed(2)}。`}}},
{c:'heart',n:'射出分率',mk(){const d=pick(110,180,5),e=pick(45,Math.min(110,d-25),5),a=(d-e)/d*100;return{q:`舒張末期容積 ${d} mL，收縮末期容積 ${e} mL。射出分率是多少？`,a,d:0,u:'%',s:`(${d} − ${e}) ÷ ${d} = ${(a/100).toFixed(3)}，大約 ${a.toFixed(0)}%。`}}},
{c:'nerve',n:'平衡電位',mk(){const o=pick(3,7,.5),i=pick(120,155,5),a=-61.5*Math.log10(o/i);return{q:`細胞外的鉀是 ${o} mM，細胞內是 ${i} mM。體溫下鉀的平衡電位是負的多少 mV？填正數就好。`,a,d:0,u:'mV',s:`61.5 × log₁₀(${o} ÷ ${i}) = ${(-a).toFixed(1).replace('-','−')} mV。`}}},
{c:'muscle',n:'肌肉的力矩',mk(){const A=pick(8,40,1),r=pick(3,6,.5),a=25*A*r/100;return{q:`一塊肌肉的生理橫截面積是 ${A} cm²，假設每平方公分能出 25 N，力臂是 ${r} cm。它最多能產生多少力矩？`,a,d:1,u:'N·m',s:`力 = 25 × ${A} = ${25*A} N。乘上力臂 ${(r/100).toFixed(3)} m，是 ${a.toFixed(1)} N·m。`}}},
{c:'muscle',n:'希爾方程式',mk(){const v=pick(10,80,5),x=v/100,a=(1-x)/(1+4*x)*100;return{q:`縮短速度是最快速度的 ${v}%。用這一章的希爾方程式，出力是最大等長力的百分之幾？`,a,d:0,u:'%',s:`v = ${x.toFixed(2)}，(1 − ${x.toFixed(2)}) ÷ (1 + 4 × ${x.toFixed(2)}) = ${(a/100).toFixed(3)}。`}}},
{c:'lung',n:'肺泡通氣量',mk(){const t=pick(350,700,25),f=pick(10,24,1),a=(t-150)*f/1000;return{q:`潮氣量 ${t} mL，死腔 150 mL，每分鐘呼吸 ${f} 次。肺泡通氣量是多少？`,a,d:2,u:'L/min',s:`(${t} − 150) × ${f} = ${(t-150)*f} mL，換成公升是 ${a.toFixed(2)}。`}}},
{c:'lung',n:'時間常數',mk(){const R=pick(8,30,1),C=pick(25,80,5),a=R*C/1000;return{q:`氣道阻力 ${R} cmH₂O/(L/s)，順應性 ${C} mL/cmH₂O。時間常數是幾秒？`,a,d:2,u:'秒',s:`順應性先換成 ${(C/1000).toFixed(3)} L/cmH₂O，再乘 ${R}，得到 ${a.toFixed(2)} 秒。`}}},
{c:'kidney',n:'過濾率',mk(){const n=pick(4,14,1),b=pick(13,18,1),o=pick(26,31,1),g=n+b+o,a=12.5*n;return{q:`腎絲球血壓 ${g}、囊內壓 ${b}、膠體滲透壓 ${o} mmHg，過濾係數 12.5 mL/min/mmHg。過濾率是多少？`,a,d:1,u:'mL/min',s:`淨過濾壓 = ${g} − ${b} − ${o} = ${n} mmHg，乘 12.5 是 ${a.toFixed(1)}。`}}},
{c:'kidney',n:'清除率',mk(){const U=pick(80,180,5)/100,V=pick(8,20,1)/10,P=pick(8,24,1)/1000,a=U*V/P;return{q:`尿裡肌酸酐濃度 ${U.toFixed(2)} mg/mL，尿流量 ${V.toFixed(1)} mL/min，血漿濃度 ${P.toFixed(3)} mg/mL。清除率是多少？`,a,d:0,u:'mL/min',s:`U × V ÷ P = ${U.toFixed(2)} × ${V.toFixed(1)} ÷ ${P.toFixed(3)} = ${a.toFixed(0)}。`}}},
{c:'kidney',n:'Kt/V',mk(){const K=pick(180,280,10),t=pick(3,5,.5),V=pick(28,46,2),a=K*t*60/1000/V;return{q:`清除率 ${K} mL/min，洗 ${t} 小時，體內水分 ${V} 公升。Kt/V 是多少？`,a,d:2,u:'',s:`Kt = ${K} × ${t*60} 分 = ${(K*t*60/1000).toFixed(1)} 公升，除以 ${V} 是 ${a.toFixed(2)}。`}}},
{c:'feedback',n:'平均動脈壓',mk(){const s=pick(100,170,5),d=pick(60,Math.min(100,s-30),5),a=d+(s-d)/3;return{q:`血壓 ${s}／${d} mmHg。平均動脈壓大約是多少？`,a,d:0,u:'mmHg',s:`${d} + (${s} − ${d}) ÷ 3 = ${a.toFixed(1)}。`}}},
{c:'force',n:'肱二頭肌力',mk(){const m=pick(1,8,.5),b=pick(24,38,1),r=pick(3,6,.5),a=9.8*(2.5*16+m*b)/r;return{q:`前臂 2.5 kg，重心離手肘 16 cm；手上拿 ${m} kg，離手肘 ${b} cm；肱二頭肌接在離手肘 ${r} cm 處。前臂水平，肌肉要出多少力？重力加速度取 9.8。`,a,d:0,u:'N',s:`力矩平衡：(2.5 × 9.8 × 16 + ${m} × 9.8 × ${b}) ÷ ${r} = ${a.toFixed(0)} N。公分在兩邊會消掉。`}}},
{c:'material',n:'骨頭分到的力',mk(){const d=pick(10,18,1),[n,E]=[['鈦合金',110],['鈷鉻',230],['不鏽鋼',200]][pick(0,2,1)],B=20*(784-d*d),S=E*d*d,a=B/(B+S)*100;return{q:`股骨外徑 28 mm，彈性模數 20 GPa，中間填滿直徑 ${d} mm 的${n}柄，彈性模數 ${E} GPa。軸向受壓時，骨頭分到百分之幾的力？`,a,d:0,u:'%',s:`截面積的 π／4 會消掉。骨頭 20 × (28² − ${d}²) = ${B}，柄 ${E} × ${d}² = ${S}，骨頭占 ${a.toFixed(1)}%。`}}},
{c:'flow',n:'變窄後的流量',mk(){const x=pick(10,70,5),k=1-x/100,a=k**4*100;return{q:`血管直徑減少 ${x}%，長度和壓差不變，流動維持層流。流量剩下原本的百分之幾？`,a,d:1,u:'%',s:`半徑剩 ${k.toFixed(2)} 倍，四次方是 ${(k**4).toFixed(4)}，也就是 ${a.toFixed(1)}%。`}}},
{c:'flow',n:'雷諾數',mk(){const D=pick(4,26,2),v=pick(10,40,5)/100,a=1060*v*D/1000/.0035;return{q:`血液密度 1060 kg/m³，黏度 0.0035 Pa·s，血管直徑 ${D} mm，平均流速 ${v.toFixed(2)} m/s。雷諾數是多少？`,a,d:0,u:'',s:`1060 × ${v.toFixed(2)} × ${(D/1000).toFixed(3)} ÷ 0.0035 = ${a.toFixed(0)}。${a>2000?'超過 2000，容易變成紊流。':'低於 2000，是層流。'}`}}},
{c:'chip',n:'擴散的時間',mk(){const D=[[2000,'離子'],[40,'小的蛋白質'],[2,'病毒']][pick(0,2,1)],x=pick(20,100,10),a=x*x/(2*D[0]);return{q:`${D[1]}在水裡的擴散係數是 ${D[0]} µm²/s。擴散 ${x} µm 大約要幾秒？時間 = 距離² ÷（2 × 擴散係數）。`,a,d:a<10?2:0,u:'秒',s:`${x}² ÷ (2 × ${D[0]}) = ${a.toFixed(a<10?2:0)}。距離加倍，時間要四倍。`}}},
{c:'chip',n:'水道底的剪應力',mk(){const Q=pick(20,300,20),h=pick(50,200,10),a=6*.7e-3*(Q*1e-9/60)/(1e-3*(h*1e-6)**2);return{q:`水道寬 1 mm、高 ${h} µm，流量 ${Q} µL/min，培養液黏度 0.0007 Pa·s。水道底的剪應力是多少？剪應力 = 6 × 黏度 × 流量 ÷（寬 × 高²）。`,a,d:2,u:'Pa',s:`流量先換成 ${(Q*1e-9/60*1e9).toFixed(2)} × 10⁻⁹ m³/s，算出來是 ${a.toFixed(2)} Pa。${a>=1&&a<=7?'跟動脈差不多。':a>=.1&&a<=.6?'跟靜脈差不多。':a>7?'比動脈還高。':a<.1?'比靜脈還緩。':'在靜脈和動脈中間。'}`}}},
{c:'chip',n:'剛好裝一顆',mk(){const l=pick(1,15,1)/10,a=l*Math.exp(-l)*100;return{q:`平均每顆液滴放 ${l.toFixed(1)} 顆細胞，隨機分配。剛好裝到一顆的液滴占百分之幾？機率 = λ × e 的 −λ 次方。`,a,d:1,u:'%',s:`${l.toFixed(1)} × e^(−${l.toFixed(1)}) = ${l.toFixed(1)} × ${Math.exp(-l).toFixed(3)} = ${(a/100).toFixed(3)}。`}}},
{c:'signal',n:'共模雜訊',mk(){const v=pick(5,15,1)/10,c=pick(70,100,5),a=v*1e6/10**(c/20);return{q:`兩片電極上都有 ${v.toFixed(1)} V 的 60 Hz，放大器的共模拒斥比是 ${c} dB。換算回輸入端，剩下多少 µV？`,a,d:1,u:'µV',s:`${c} dB 是 10 的（${c} ÷ 20）次方，大約 ${comma(10**(c/20))} 倍。${comma(v*1e6)} µV 除以它，是 ${a.toFixed(1)} µV。`}}},
{c:'signal',n:'混疊',mk(){const s=pick(100,400,20),f=pick(s/2+10,s-10,5);return{q:`每秒取樣 ${s} 點，訊號裡混進 ${f} Hz 的雜訊。變成數字之後，它看起來是幾 Hz？`,a:s-f,d:0,u:'Hz',s:`${f} Hz 超過取樣率的一半（${s/2} Hz），折回來變成 ${s} − ${f} = ${s-f} Hz。`}}},
{c:'signal',n:'濾波的延遲',mk(){const f=pick(3,20,1),a=Math.SQRT2/(2*Math.PI*f)*1000;return{q:`用二階巴特沃斯低通抹平肌電圖，截止頻率 ${f} Hz。慢慢變化的訊號會晚多少毫秒？延遲 = √2 ÷ (2π × 截止頻率)。`,a,d:0,u:'毫秒',s:`1.414 ÷ (6.283 × ${f}) = ${(a/1000).toFixed(4)} 秒，大約 ${a.toFixed(0)} 毫秒。`}}},
{c:'neuro',n:'電荷密度',mk(){const I=pick(10,45,5)/10,p=pick(60,210,30),A=[.06,.03,.015][pick(0,2,1)],a=I*p/1e3/A;return{q:`刺激電流 ${I.toFixed(1)} mA，脈寬 ${p} 微秒，接點面積 ${A} cm²。電荷密度是多少？`,a,d:1,u:'µC/cm²',s:`每下的電荷 = ${I.toFixed(1)} mA × ${p} µs = ${(I*p/1e3).toFixed(3)} µC，除以 ${A} 是 ${a.toFixed(1)}。${a>30?'超過腦部刺激慣用的 30。':'還在慣用的 30 以內。'}`}}},
{c:'neuro',n:'叫醒的半徑',mk(){const K=pick(300,1200,100),I=pick(10,50,5)/10,a=Math.sqrt(I*1e3/K);return{q:`門檻電流 = K × 距離²，K 是 ${K} µA/mm²。電流 ${I.toFixed(1)} mA，叫得醒多遠的神經元？`,a,d:2,u:'mm',s:`${I.toFixed(1)} mA 是 ${comma(I*1e3)} µA，√(${comma(I*1e3)} ÷ ${K}) = ${a.toFixed(2)}。`}}},
{c:'neuro',n:'Shannon 的公式',mk(){const Q=pick(5,60,5)/10,D=pick(10,90,5),a=Math.log10(D)+Math.log10(Q);return{q:`每下的電荷 ${Q.toFixed(1)} µC，電荷密度 ${D} µC/cm²。Shannon 的 k = log D + log Q 是多少？log 以 10 為底。`,a,d:2,u:'',s:`log ${D} = ${Math.log10(D).toFixed(2)}，log ${Q.toFixed(1)} = ${Math.log10(Q).toFixed(2).replace('-','−')}，加起來是 ${a.toFixed(2)}。${a>1.85?'超過 1.85，組織可能受傷。':'沒有超過 1.85。'}`}}},
{c:'image',n:'HU 值',mk(){const m=pick(195,360,5)/1000,a=1000*(m-.19)/.19;return{q:`水的吸收係數是 0.190 /cm，某一格算出來是 ${m.toFixed(3)} /cm。它的 HU 值是多少？`,a,d:0,u:'HU',s:`1000 × (${m.toFixed(3)} − 0.190) ÷ 0.190 = ${a.toFixed(0)}。${a>300?'這麼高，大概是骨頭或顯影劑。':a<80?'跟肌肉、內臟差不多。':'比一般軟組織高，可能打了顯影劑。'}`}}},
{c:'image',n:'劑量和雜訊',mk(){const p=pick(10,70,5),a=1/Math.sqrt(p/100);return{q:`CT 的劑量降到原來的 ${p}%，其他都不變。雜訊是原來的幾倍？`,a,d:2,u:'倍',s:`雜訊跟劑量的平方根成反比：1 ÷ √${(p/100).toFixed(2)} = ${a.toFixed(2)}。`}}},
{c:'image',n:'MRI 的頻率',mk(){const b=[.5,1,1.5,3,7][pick(0,4,1)],a=42.58*b;return{q:`氫原子核在 1 T 的磁場裡，共振頻率是 42.58 MHz。${b} T 的 MRI 要打幾 MHz 的無線電波？`,a,d:1,u:'MHz',s:`頻率跟磁場成正比：42.58 × ${b} = ${a.toFixed(1)}。`}}},
{c:'image',n:'回音的深度',mk(){const t=pick(20,180,10),a=1540*t*1e-6/2*100;return{q:`超音波送出之後 ${t} 微秒聽到回音，聲速 1540 m/s。反射的地方有多深？`,a,d:1,u:'公分',s:`一來一回走了 1540 × ${t} × 10⁻⁶ = ${(1540*t*1e-6).toFixed(4)} m，除以二是 ${a.toFixed(1)} 公分。`}}}
];
const CH={structure:'構造',heart:'心臟',nerve:'神經',muscle:'肌肉',lung:'呼吸',kidney:'腎臟',feedback:'回授',force:'受力',material:'材料',flow:'血流',chip:'微流體',signal:'訊號',neuro:'神經工程',image:'影像',rules:'上市',words:'字根',quiz:'自測'};

/* 影像那章的三張切面圖：BodyParts3D 的模型切出來的組織分布，灰階除以 25 是組織編號。chest 胸部、head 腦、side 右上腹 */
const CUTS={chest:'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',head:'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',side:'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'};
