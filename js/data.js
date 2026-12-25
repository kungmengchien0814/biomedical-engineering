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
masseter:{zh:'咬肌',en:'masseter',n:'把下頜往上拉，是咬合力的主要來源之一。'},
temporalis:{zh:'顳肌',en:'temporalis',n:'從頭側扇形收束到下頜骨，負責閉嘴，也把下頜往後拉。'},
scm:{zh:'胸鎖乳突肌',en:'sternocleidomastoid',n:'從胸骨和鎖骨斜接到耳後。只收縮一側時，臉會轉向另一側。'},
trapezius:{zh:'斜方肌',en:'trapezius',n:'上、中、下三部分，分別把肩胛骨往上、往後、往下拉。'},
deltoid:{zh:'三角肌',en:'deltoid',n:'包住肩膀，是手臂往外抬（外展）的主力。肌肉注射常打在這裡。'},
pecmajor:{zh:'胸大肌',en:'pectoralis major',n:'把手臂往前、往內收，推東西時的主力。'},
serratus:{zh:'前鋸肌',en:'serratus anterior',n:'把肩胛骨貼在胸廓上往前推。它無力時，肩胛骨會像翅膀一樣翹起來。'},
latdorsi:{zh:'闊背肌',en:'latissimus dorsi',n:'背部最寬的肌肉，把手臂往下、往後拉，引體向上靠它。'},
cuff:{zh:'旋轉肌袖',en:'rotator cuff',n:'四條小肌肉包住肱骨頭，把球壓在很淺的窩裡。撕裂是常見的肩部傷害。'},
teresmajor:{zh:'大圓肌',en:'teres major',n:'協助闊背肌把手臂內收、內旋。'},
biceps:{zh:'肱二頭肌',en:'biceps brachii',n:'彎手肘，也把手掌翻向上。遠端肌腱離手肘轉軸只有約 4 公分，力臂很短。',go:'force'},
brachialis:{zh:'肱肌',en:'brachialis',n:'藏在肱二頭肌下面，接在尺骨上，是彎手肘最主要的肌肉。',go:'force'},
triceps:{zh:'肱三頭肌',en:'triceps brachii',n:'伸直手肘，和肱二頭肌是一組拮抗肌。肌肉只能拉不能推，所以關節兩側都要有。'},
forearm_flex:{zh:'前臂屈肌群',en:'forearm flexors',n:'肌腹在前臂，用長肌腱遙控手腕和手指，跟拉線驅動的機械手是同一個想法。'},
forearm_ext:{zh:'前臂伸肌群',en:'forearm extensors',n:'把手腕和手指往背側伸。網球肘的痛點就在它們的起點。'},
rectusabd:{zh:'腹直肌',en:'rectus abdominis',n:'讓軀幹往前彎，也協助提高腹內壓來穩定脊椎。'},
extoblique:{zh:'腹外斜肌',en:'external oblique',n:'纖維斜著走的腹壁肌肉，負責軀幹側彎和旋轉。模型移除了它前方的腱膜，才看得到腹直肌。'},
erector:{zh:'豎脊肌',en:'erector spinae',n:'沿脊椎兩側往上，抵抗軀幹前傾的力矩。它的力臂很短，彎腰搬重物時會用很大的力，椎間盤也跟著受壓。',go:'force'},
iliopsoas:{zh:'髂腰肌',en:'iliopsoas',n:'最強的髖屈肌，跨步、抬腿靠它。'},
glutmax:{zh:'臀大肌',en:'gluteus maximus',n:'臀部最大、最表層的肌肉，負責伸髖，爬樓梯和從椅子站起來時出力。'},
glutmed:{zh:'臀中肌',en:'gluteus medius',n:'單腳站時把骨盆拉平。它的力臂比體重的力臂短，出力會超過體重，髖關節受力因此變大。',go:'force'},
tfl:{zh:'闊筋膜張肌與髂脛束',en:'tensor fasciae latae, iliotibial tract',n:'從骨盆沿大腿外側拉到脛骨，穩定髖和膝的外側。'},
quads:{zh:'股四頭肌',en:'quadriceps femoris',n:'四個頭合成一條肌腱，經過髕骨把膝蓋拉直。'},
sartorius:{zh:'縫匠肌',en:'sartorius',n:'全身最長的肌肉，從骨盆外側斜跨到膝蓋內側。'},
adductors:{zh:'內收肌群',en:'hip adductors',n:'把大腿往中線拉，走路時協助穩定骨盆。'},
hamstrings:{zh:'腿後肌群',en:'hamstrings',n:'大多同時跨過髖和膝：伸髖、屈膝。快跑時容易拉傷。'},
tibant:{zh:'小腿前側肌群',en:'tibialis anterior and toe extensors',n:'把腳尖往上翹，走路擺盪時才不會絆到。垂足的人穿的踝足矯具就是代替它。'},
fibularis:{zh:'腓骨肌群',en:'fibularis muscles',n:'讓腳掌外翻，幫腳踝抵抗扭傷。'},
calf:{zh:'小腿三頭肌',en:'triceps surae',n:'腓腸肌加比目魚肌，踮腳和走路推離地面的主力。'},
achilles:{zh:'阿基里斯腱',en:'Achilles tendon',n:'人體最粗、最強的肌腱，把小腿三頭肌的力傳到跟骨，跑步時像彈簧一樣儲能再釋放。'},
/* 心血管 */
heart:{zh:'心臟',en:'heart',n:'休息時每分鐘推出約 5 公升血。左心室的壁最厚，因為它要把血推到全身。',go:'heart'},
aorta:{zh:'主動脈',en:'aorta',n:'從左心室出來的主管路。管壁有彈性，像蓄壓器一樣把一下一下的血流變得比較平穩。',go:'flow'},
arteries:{zh:'主動脈的大分支',en:'major branches of the aorta',n:'頸總動脈往頭、鎖骨下動脈往手臂、髂動脈往骨盆和腿。',go:'flow'}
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
feedback:[['恆定','homeostasis'],['設定值','set point'],['負回授','negative feedback'],['壓力感受器','baroreceptor'],['延腦','medulla oblongata'],['下視丘','hypothalamus'],['胰島素、升糖素','insulin, glucagon'],['自律神經','autonomic nervous system']],
force:[['自由體圖','free-body diagram'],['力臂','moment arm'],['關節反作用力','joint reaction force'],['地面反作用力','ground reaction force'],['步態、站立期、擺盪期','gait, stance phase, swing phase'],['逆向動力學','inverse dynamics'],['有限元素分析','finite element analysis (FEA)'],['疲勞','fatigue']],
material:[['皮質骨、海綿骨','cortical bone, cancellous bone'],['彈性模數',"elastic modulus, Young's modulus"],['應力遮蔽','stress shielding'],['骨重塑','bone remodeling'],['生物相容性','biocompatibility'],['細胞毒性','cytotoxicity'],['骨整合','osseointegration'],['磨耗碎屑','wear debris'],['無菌性鬆動','aseptic loosening'],['支架（組織工程）','scaffold']],
flow:[['血流動力學','hemodynamics'],['層流、紊流','laminar flow, turbulent flow'],['黏度','viscosity'],['壁面剪應力','wall shear stress (WSS)'],['狹窄','stenosis'],['血管阻力','vascular resistance'],['血管支架','stent'],['溶血','hemolysis']],
rules:[['醫療器材', 'medical device'],['適應症、預期用途', 'indication, intended use'],['設計管制', 'design control'],['驗證、確認', 'verification, validation'],['風險管理', 'risk management'],['不良事件', 'adverse event'],['臨床試驗', 'clinical trial'],['人體試驗委員會', 'institutional review board (IRB)'],['上市前核准', 'premarket approval (PMA)'],['優良製造規範', 'good manufacturing practice (GMP)']]
};

/* 題庫：q 題目、a 正解、w 錯誤選項、e 解釋、c 章節 */
const QUIZ=[
{q:'病人面向你站著，他的左手在你的哪一邊？',a:'你的右邊',w:['你的左邊','看他手掌朝前還是朝後','看他慣用哪隻手'],e:'左右一律以病人自己為準。他面向你時，他的左手在你的右邊，看正面 X 光片也是同一個道理。',c:'structure'},
{q:'「手肘在手腕的＿＿」，該填哪個方位詞？',a:'近端 proximal',w:['遠端 distal','內側 medial','淺層 superficial'],e:'近端是離軀幹比較近的一端。手肘離軀幹比手腕近。',c:'structure'},
{q:'走路時，髖和膝的彎曲伸展主要發生在哪個切面？',a:'矢狀面',w:['冠狀面','橫切面','斜切面'],e:'矢狀面相當於側視圖，屈曲和伸展都在這個面上看得最清楚。',c:'structure'},
{q:'拇指根部的腕掌關節是哪一型？有幾個自由度？',a:'鞍狀關節，2 個',w:['球窩關節，3 個','鉸鏈關節，1 個','車軸關節，1 個'],e:'兩個馬鞍面互相跨坐，可以在兩個方向上擺動，拇指才能對到其他手指。',c:'structure'},
{q:'心率 80 bpm，舒張末期容積 120 mL，收縮末期容積 60 mL。心輸出量是多少？',a:'4.8 L/min',w:['9.6 L/min','7.2 L/min','2.4 L/min'],e:'心搏量是 120 − 60 = 60 mL，乘上 80 下，等於每分鐘 4,800 mL。',c:'heart'},
{q:'只把周邊阻力調高，其他都不動，左心室會怎樣？',a:'壓力變高，每搏推出的血變少',w:['壓力變高，每搏推出的血變多','壓力變低，每搏推出的血變少','壓力和血量都不變'],e:'出口阻力變大，心室要花更多壓力才推得出去，同樣的收縮力就推得比較少。可以回去拉滑桿驗證。',c:'heart'},
{q:'刺激強度從門檻的 1.5 倍加到 2 倍，動作電位的高度會怎樣？',a:'幾乎不變',w:['變成兩倍高','變高約三成','完全消失'],e:'動作電位是全有全無的。神經用發射的頻率表示強弱，高度差不多。',c:'nerve'},
{q:'第一型糖尿病，相當於血糖迴路裡哪個部分壞了？',a:'感測兼控制的 β 細胞',w:['負責執行的肌肉和肝臟','設定值被調高了','迴路從負回授變成正回授'],e:'β 細胞同時負責感測血糖和分泌胰島素。它被破壞以後，兩件事都要靠外部儀器補上。',c:'feedback'},
{q:'手上的書從離手肘 38 cm 移到 19 cm，前臂不變。肱二頭肌要出的力會怎樣？',a:'變小，但還超過一半',w:['剛好變成一半','變成四分之一','完全不變'],e:'書的力矩減半，前臂自己的重量沒變。套例題的數字，力會從 470 N 降到約 284 N，剩六成。',c:'force'},
{q:'把人工髖關節的柄換成比較不硬的材料，旁邊的骨頭分到的力會怎樣？',a:'變多',w:['變少','不變','變成零'],e:'兩根彈簧並聯時，比較硬的那根分到比較多力。柄變軟，骨頭就分到更多，應力遮蔽跟著減輕。',c:'material'},
{q:'血管直徑剩下一半，長度和壓差不變，層流的流量剩多少？',a:'1/16',w:['1/2','1/4','1/8'],e:'流量和半徑的四次方成正比，(1/2)⁴ = 1/16。',c:'flow'},
{q:'以器材作用為主的含藥醫材，在台灣原則上是第幾等級？',a:'第三等級',w:['第二等級','第一等級','依藥品管理，不算醫材'],e:'《醫療器材分類分級管理辦法》第 3 條：除附表另有規定外，以第三等級定之。',c:'rules'}
];
const CH={structure:'構造',heart:'心臟',nerve:'神經',feedback:'回授',force:'受力',material:'材料',flow:'血流',rules:'上市',words:'字根',quiz:'自測'};
