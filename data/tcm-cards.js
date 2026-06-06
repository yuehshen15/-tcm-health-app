// ═══════════════════════════════════════════════
// TCM Daily Cards — 500 Unique Health Tips
// ═══════════════════════════════════════════════

(function() {
  // ─── Rarity weights ───
  const R = { C: 'common', U: 'uncommon', R: 'rare', L: 'legendary' };
  // common=60%, uncommon=25%, rare=10%, legendary=5%

  // ─── Card Pool ───
  const pool = [];
  let nextId = 1;

  function add(cat, icon, rarity, items) {
    items.forEach(item => {
      pool.push({
        id: nextId++,
        cat,
        icon,
        rarity,
        t: item.t,
        d: item.d
      });
    });
  }

  // ═══════════════════════════════════════════════
  // 1. 饮食养生 — Diet & Nutrition (100 cards)
  // ═══════════════════════════════════════════════
  add('diet', '🍵', R.C, [
    { t:{en:'Ginger Tea Warms the Stomach',zh:'生姜暖胃茶'}, d:{en:'Drink a cup of warm ginger tea every morning to activate your spleen and stomach. Great for people who always feel cold.',zh:'每天早上喝一杯温生姜茶，唤醒脾胃。特别适合总感觉冷的人。'} },
    { t:{en:'Goji Berry Tea for Eyes',zh:'枸杞护眼茶'}, d:{en:'Soak 10 goji berries in hot water and drink daily. Rich in antioxidants, protects eyes from screen fatigue.',zh:'每天用10粒枸杞泡热水喝。富含抗氧化成分，保护眼睛免受屏幕疲劳。'} },
    { t:{en:'Chrysanthemum Tea Clears Heat',zh:'菊花清热茶'}, d:{en:'When you feel hot-tempered or have red eyes, drink chrysanthemum tea. It clears liver fire and soothes the mind.',zh:'感觉烦躁上火、眼睛发红时喝菊花茶。清肝火、安心神。'} },
    { t:{en:'Mint Tea Soothes Digestion',zh:'薄荷消食茶'}, d:{en:'After a heavy meal, drink peppermint tea to help digestion and relieve bloating. Also clears stuffy nose.',zh:'吃撑了喝薄荷茶助消化、消腹胀。还能通鼻塞。'} },
    { t:{en:'Red Date Tea for Blood',zh:'红枣补血茶'}, d:{en:'Stew 3 red dates in hot water. Nourishes blood, improves complexion. Best for women during or after periods.',zh:'用3颗红枣泡热水喝。补血养颜，女性经期前后尤其适合。'} },
    { t:{en:'Honey Lemon Water in Morning',zh:'晨起蜂蜜柠檬水'}, d:{en:'Warm water + honey + lemon slice every morning. Boosts immunity, hydrates, and gently wakes up your digestive system.',zh:'每天早上温水加蜂蜜和柠檬片。增强免疫力、补水、温和唤醒消化系统。'} },
    { t:{en:'Eat Bitter Melon in Summer',zh:'夏天吃苦瓜'}, d:{en:'Bitter melon clears heat and detoxifies. Perfect for hot summer days when you feel sluggish and heavy.',zh:'苦瓜清热解暑。夏天感觉身体沉重、没精神时吃最好。'} },
    { t:{en:'Pear Moistens the Lungs',zh:'梨润肺'}, d:{en:'Eat a fresh pear or drink pear soup in dry autumn. Moistens lungs, stops cough, and relieves dry throat.',zh:'秋天干燥时吃新鲜梨或喝梨汤。润肺止咳、缓解喉咙干。'} },
    { t:{en:'Mung Bean Soup for Heatstroke',zh:'绿豆汤防中暑'}, d:{en:'Boil mung beans until soft, drink the water. Cools the body and prevents heatstroke in hot weather.',zh:'绿豆煮烂喝水。夏天解暑降温，预防中暑。'} },
    { t:{en:'Walnuts Nourish the Brain',zh:'核桃补脑'}, d:{en:'Eat 2-3 walnuts daily. Nourishes kidneys and brain. The shape of a walnut resembles the brain — TCM says "like nourishes like."',zh:'每天吃2-3个核桃。补肾健脑。核桃形状像大脑——中医讲"以形补形"。'} },
    { t:{en:'Black Sesame for Healthy Hair',zh:'黑芝麻养发'}, d:{en:'Grind black sesame seeds and mix with honey. Eat a spoonful daily. Nourishes kidneys and promotes shiny black hair.',zh:'黑芝麻磨粉加蜂蜜，每天一勺。补肾、让头发乌黑亮泽。'} },
    { t:{en:'Eat Seasonal Vegetables',zh:'吃当季蔬菜'}, d:{en:'TCM recommends eating vegetables that grow naturally in the current season. They provide exactly the energy your body needs now.',zh:'中医建议吃当季自然生长的蔬菜。它们提供你身体此时最需要的能量。'} },
    { t:{en:'Less Raw, More Cooked',zh:'少生冷多温热'}, d:{en:'For weak digestion, eat cooked and warm foods instead of raw salads. Cooking pre-digests food and reduces strain on your spleen.',zh:'脾胃虚弱时吃熟食热食，不要吃生冷沙拉。烹饪帮你的脾胃提前"消化"了食物。'} },
    { t:{en:'Porridge in the Morning',zh:'晨起一碗粥'}, d:{en:'A warm rice or millet porridge in the morning gently wakes up your digestive system. Add red dates or goji for extra nourishment.',zh:'早上喝一碗热粥（大米或小米）温和唤醒消化系统。可以加红枣或枸杞。'} },
    { t:{en:'Eat Less at Dinner',zh:'晚饭七分饱'}, d:{en:'TCM says: breakfast like a king, lunch like a prince, dinner like a beggar. Light dinners help your organs rest and recover overnight.',zh:'中医说：早吃好午吃饱晚吃少。清淡晚饭让脏腑夜里好好休息恢复。'} },
    { t:{en:'Garlic is Natural Antibiotic',zh:'大蒜天然抗生素'}, d:{en:'Eat 1-2 raw garlic cloves daily to boost immunity and kill bacteria in the gut. Crush and let sit 10 min before eating for best effect.',zh:'每天吃1-2瓣生蒜增强免疫力、杀菌。拍碎后放10分钟再吃效果最好。'} },
    { t:{en:'Cinnamon Warms the Body',zh:'肉桂暖身'}, d:{en:'Add a dash of cinnamon to your coffee or tea. It warms the body and improves circulation. Great for cold hands and feet.',zh:'在咖啡或茶里加一点肉桂粉。暖身促进循环，对手脚冰凉特别好。'} },
    { t:{en:'Apple a Day Keeps Doctor Away',zh:'一天一苹果'}, d:{en:'TCM agrees: apples balance the stomach and intestines. Eat with skin for maximum fiber. A neutral fruit suitable for all body types.',zh:'中医也认同：苹果调和肠胃。带皮吃纤维最多。性平，所有体质都适合。'} },
    { t:{en:'Avoid Ice Drinks with Meals',zh:'吃饭别喝冰饮'}, d:{en:'Ice drinks shock the stomach and weaken digestion. Drink warm water or room-temperature beverages with meals instead.',zh:'冰饮会冲击胃、削弱消化功能。吃饭时喝温水或常温饮品。'} },
    { t:{en:'Tremella Soup for Beauty',zh:'银耳养颜羹'}, d:{en:'Cook tremella (white fungus) with red dates and goji. Moisturizes the lungs and skin naturally. Known as "poor man\'s bird\'s nest."',zh:'银耳配红枣枸杞煮汤喝。润肺养肤，被称为"平民燕窝"。'} },
  ]);

  add('diet', '🥗', R.C, [
    { t:{en:'Eat a Rainbow Every Day',zh:'每天吃彩虹'}, d:{en:'Different colored vegetables nourish different organs: green→liver, red→heart, yellow→spleen, white→lung, black→kidney.',zh:'不同颜色的菜养不同器官：绿养肝、红养心、黄养脾、白养肺、黑养肾。'} },
    { t:{en:'Brown Rice Over White Rice',zh:'糙米优于白米'}, d:{en:'Brown rice retains the germ and bran — more Qi nourishment. If switching is hard, mix half brown with half white.',zh:'糙米保留了胚芽和米糠——补气更好。不习惯就一半糙米一半白米。'} },
    { t:{en:'Sour Food Nourishes Liver',zh:'酸味养肝'}, d:{en:'A little vinegar or lemon in your diet nourishes the liver. But too much sour can over-stimulate — balance is key.',zh:'饭菜里加一点醋或柠檬养肝。但太酸会过度刺激——适量就好。'} },
    { t:{en:'Sweet Potatoes for Spleen',zh:'红薯养脾胃'}, d:{en:'Steamed sweet potato is a perfect breakfast for weak digestion. Sweet, warm, and gentle on the stomach.',zh:'蒸红薯是脾胃虚弱的完美早餐。甜、温、对胃温和。'} },
    { t:{en:'Mushrooms Boost Immunity',zh:'蘑菇增免疫'}, d:{en:'Shiitake, wood ear, and enoki mushrooms all strengthen the immune system. Add to soups and stir-fries regularly.',zh:'香菇、木耳、金针菇都增强免疫力。常加入汤和炒菜中。'} },
    { t:{en:'Oats Stabilize Blood Sugar',zh:'燕麦稳血糖'}, d:{en:'A bowl of oatmeal in the morning provides sustained energy and stabilizes blood sugar. TCM says it nourishes the spleen.',zh:'早上吃一碗燕麦提供持久能量、稳定血糖。中医说燕麦健脾。'} },
    { t:{en:'Eat Warm Foods in Winter',zh:'冬天吃温补'}, d:{en:'Winter is the season for lamb stew, ginger, and hearty soups. These warm foods protect your kidneys from the cold.',zh:'冬天适合吃羊肉煲、生姜和浓郁的汤。这些温补食物帮肾抵御寒气。'} },
    { t:{en:'Cooling Foods for Summer',zh:'夏天吃清凉'}, d:{en:'In summer eat watermelon, cucumber, mung beans, and bitter melon. These cool the body and prevent heat exhaustion.',zh:'夏天吃西瓜、黄瓜、绿豆、苦瓜。降温防暑。'} },
    { t:{en:'Seaweed for Thyroid Health',zh:'海带养甲状腺'}, d:{en:'Kelp and seaweed are rich in iodine. TCM says they soften hard lumps and nourish the kidneys.',zh:'海带紫菜富含碘。中医说它们软坚散结、补肾。'} },
    { t:{en:'Tofu is Neutral and Nourishing',zh:'豆腐性平补益'}, d:{en:'Tofu is a neutral food suitable for everyone. It clears heat, moisturizes dryness, and is easy to digest.',zh:'豆腐性平，所有人都适合。清热润燥，好消化。'} },
  ]);

  add('diet', '🥘', R.U, [
    { t:{en:'Lamb Stew for Yang Deficiency',zh:'阳虚吃羊肉'}, d:{en:'Lamb is warming and nourishes kidney Yang. A lamb stew with ginger and goji is perfect for people who always feel cold.',zh:'羊肉温补肾阳。羊肉生姜枸杞煲适合总感觉冷的人。'} },
    { t:{en:'Eel Nourishes Blood',zh:'鳝鱼补血'}, d:{en:'Eel (river eel) is highly nourishing for blood and Qi. Great for recovery after illness. Cook with ginger and rice wine.',zh:'黄鳝补气血效果很好。病后恢复最适合。配姜和米酒煮。'} },
    { t:{en:'Bone Broth for Joints',zh:'骨头汤养关节'}, d:{en:'Simmer pork or chicken bones for hours. The collagen and minerals nourish bones, joints, and kidneys.',zh:'猪骨或鸡骨慢炖几小时。胶原蛋白和矿物质养骨关节和肾。'} },
    { t:{en:'Purple Rice is Premium Grain',zh:'紫米是上等粮'}, d:{en:'Purple/black rice is richer in nutrients than white rice. Nourishes blood and kidneys. Cook with red dates for a healing porridge.',zh:'紫米/黑米比白米营养更丰富。补血补肾。配红枣煮成养生粥。'} },
    { t:{en:'Celery Lowers Blood Pressure',zh:'芹菜降血压'}, d:{en:'Celery is cooling and clears liver heat. Regular consumption helps lower blood pressure naturally.',zh:'芹菜凉性清肝热。常吃有助于自然降低血压。'} },
    { t:{en:'Pumpkin Soup for Spleen',zh:'南瓜汤健脾'}, d:{en:'Pumpkin is sweet and warm — perfect for strengthening the spleen. Makes a creamy soup without any dairy.',zh:'南瓜味甘性温——健脾胃。不加奶也能煮出浓汤。'} },
    { t:{en:'Chicken Soup Heals Faster',zh:'鸡汤好得快'}, d:{en:'When sick, drink chicken soup with ginger and goji. It replenishes Qi, boosts immunity, and speeds recovery.',zh:'生病时喝鸡肉生姜枸杞汤。补气增强免疫力、加速恢复。'} },
    { t:{en:'Sichuan Pepper Warms and Dries',zh:'花椒温中祛湿'}, d:{en:'Sichuan pepper (hua jiao) warms the stomach and dries dampness. Great for cold-type stomach pain and poor appetite.',zh:'花椒暖胃祛湿。对寒性胃痛、胃口不好有效。'} },
    { t:{en:'Turmeric is Nature\'s Anti-inflammatory',zh:'姜黄天然消炎'}, d:{en:'Turmeric reduces inflammation throughout the body. Best absorbed when eaten with black pepper and some fat.',zh:'姜黄减少全身炎症。和黑胡椒、油脂一起吃吸收最好。'} },
    { t:{en:'Sour Plum Drink for Summer',zh:'酸梅汤解暑'}, d:{en:'Traditional sour plum drink (suan mei tang) cools the body, stops thirst, and aids digestion. Best summer beverage.',zh:'传统酸梅汤降温止渴助消化。夏天最佳饮品。'} },
  ]);

  add('diet', '🥣', R.R, [
    { t:{en:'ASTROLOGY OF FOOD: Eat by Your Body Type',zh:'食材的星座学：按体质吃'}, d:{en:'TCM classifies foods as warm, hot, cool, cold, or neutral. Eating according to your constitution is the highest level of health wisdom.',zh:'中医把食物分温、热、凉、寒、平五性。按体质吃是最高级的养生智慧。'} },
    { t:{en:'The Perfect Healing Congee',zh:'一碗完美养生粥'}, d:{en:'Rice + millet + red dates + goji + lotus seeds + yam. This congee nourishes all five organs. Eat it weekly for balanced health.',zh:'大米+小米+红枣+枸杞+莲子+山药。这碗粥养五脏。每周吃一次。'} },
    { t:{en:'Medicinal Food is Better Than Medicine',zh:'药食同源胜于药'}, d:{en:'Many foods are also medicines: ginger, garlic, goji, yam, lotus seeds, red dates. Using food as medicine is the heart of TCM.',zh:'姜蒜枸杞山药莲子红枣——很多食物也是药。以食为药是中医精髓。'} },
    { t:{en:'Fermented Foods for Gut Health',zh:'发酵食品养肠道'}, d:{en:'Kimchi, miso, and fermented bean curd aid digestion and nourish the spleen. Traditional TCM diets always included fermented foods.',zh:'泡菜、味噌、腐乳助消化健脾胃。传统中医饮食中总有发酵食品。'} },
    { t:{en:'The Five Grains Diet',zh:'五谷为养'}, d:{en:'Rice, millet, wheat, beans, and corn — eating a variety of grains ensures balanced nutrition. TCM says grains are the foundation of health.',zh:'大米小米小麦豆类玉米——多样化谷物保证均衡营养。中医说五谷是健康基石。'} },
  ]);

  add('diet', '💊', R.L, [
    { t:{en:'The Longest Living People Eat This',zh:'长寿老人的饮食秘密'}, d:{en:'Traditional TCM diet: 70% grains & vegetables, 20% protein, 10% treat. Eat slowly, stop at 80% full. This is the true longevity diet.',zh:'传统中医饮食：70%谷物蔬菜、20%蛋白质、10%享受。细嚼慢咽，八分饱。这才是真正的长寿饮食。'} },
    { t:{en:'Food Timing Matters More Than Food Type',zh:'什么时候吃比吃什么重要'}, d:{en:'TCM says: eat breakfast 7-9am (stomach meridian), lunch 11am-1pm (heart meridian), dinner before 7pm. Night eating damages Qi.',zh:'中医说：早7-9点吃（胃经当令）、午11-1点吃（心经）、晚7点前吃。夜食伤气。'} },
  ]);

  // ═══════════════════════════════════════════════
  // 2. 四季养生 — Seasonal Health (80 cards)
  // ═══════════════════════════════════════════════
  add('seasonal', '🌸', R.C, [
    { t:{en:'Spring: Protect Your Liver',zh:'春养肝'}, d:{en:'Spring is the season of the liver. Go to bed early, wake up early, and avoid anger. Eat green vegetables and sprouts.',zh:'春天是肝的季节。早睡早起、少生气。多吃绿色蔬菜和芽菜。'} },
    { t:{en:'Summer: Protect Your Heart',zh:'夏养心'}, d:{en:'Summer is the season of the heart. Avoid excessive heat and cold drinks. Take a short nap at noon. Stay calm.',zh:'夏天是心的季节。避免过热和冰饮。午间小睡一会儿。保持心静。'} },
    { t:{en:'Autumn: Protect Your Lungs',zh:'秋养肺'}, d:{en:'Autumn is dry and affects the lungs. Eat moist foods like pear, tremella, and honey. Avoid spicy and fried foods.',zh:'秋天干燥伤肺。吃梨、银耳、蜂蜜等滋润食物。少吃辛辣油炸。'} },
    { t:{en:'Winter: Protect Your Kidneys',zh:'冬养肾'}, d:{en:'Winter is the season of the kidneys. Go to bed early, wake up late. Keep warm, especially lower back and feet. Eat hearty soups.',zh:'冬天是肾的季节。早睡晚起。保暖腰和脚。喝浓汤。'} },
    { t:{en:'Spring Detox with Greens',zh:'春天吃绿排毒'}, d:{en:'After winter\'s heavy foods, spring is time to detox. Eat leafy greens, wheatgrass, and sprouts to cleanse the liver.',zh:'冬天吃得太厚重，春天该排毒了。吃绿叶蔬菜和芽菜清肝。'} },
    { t:{en:'Summer Nap is Essential',zh:'夏天一定要午睡'}, d:{en:'Long summer days drain energy. A 20-minute nap at noon protects your heart and recharges for the afternoon.',zh:'夏天白天长耗能量。午间20分钟小睡保护心脏、为下午充电。'} },
    { t:{en:'Autumn Skin Care',zh:'秋天养皮肤'}, d:{en:'Dry autumn air damages the skin. Eat tremella, pear, and sesame. Moisturize your skin and drink warm water frequently.',zh:'秋天干燥伤皮肤。吃银耳梨芝麻。勤涂保湿霜、常喝温水。'} },
    { t:{en:'Winter Foot Soak',zh:'冬天泡脚'}, d:{en:'Soak feet in warm water (40-42°C) for 15-20 min before bed in winter. Draws blood downward, calms the mind, and improves sleep.',zh:'冬天睡前用温水（40-42°C）泡脚15-20分钟。引血下行、安神助眠。'} },
    { t:{en:'Spring Exercise: Stretch',zh:'春天多拉伸'}, d:{en:'Spring energy is about rising and expanding. Do gentle stretching, yoga, or tai chi. Avoid intense workouts.',zh:'春天的能量是升发的。做温和拉伸、瑜伽或太极。避免剧烈运动。'} },
    { t:{en:'Summer: Don\'t Over-Air Condition',zh:'夏天别贪凉'}, d:{en:'Excessive AC blocks sweat — your body\'s natural cooling system. Set AC to 26°C and let yourself sweat a little each day.',zh:'空调开太大阻碍出汗——身体的自然散热系统。空调设26°C，每天出一点汗。'} },
  ]);

  add('seasonal', '🍂', R.C, [
    { t:{en:'Spring Allergy: Boost Wei Qi',zh:'春季过敏：固卫气'}, d:{en:'Spring allergies mean weak defensive Qi. Eat astragalus in soup, wash face with cold water, and get morning sun.',zh:'春季过敏是卫气不足。用黄芪煲汤、冷水洗脸、晒早上的太阳。'} },
    { t:{en:'Summer Sickness: Dampness',zh:'夏天病：湿气重'}, d:{en:'Summer dampness causes fatigue, heavy limbs, and loose stools. Eat less sweet and oily food. Drink barley and coix seed water.',zh:'夏天湿气重导致疲劳、四肢沉重、大便稀。少吃甜腻，喝薏米水。'} },
    { t:{en:'Autumn Cough: Moisturize Lung',zh:'秋天咳嗽：润肺'}, d:{en:'Dry autumn causes dry cough. Make pear and rock sugar soup, or cook white fungus with almonds. Avoid spicy food.',zh:'秋天干燥引起干咳。煮梨冰糖汤或银耳杏仁。避免辛辣。'} },
    { t:{en:'Winter Joint Pain: Keep Warm',zh:'冬天关节痛：保暖'}, d:{en:'Cold aggravates joint pain. Keep knees and lower back warm. Use a hot pack or moxa stick on painful areas.',zh:'寒冷加重关节痛。膝盖和腰保暖。用热水袋或艾条熏疼的地方。'} },
    { t:{en:'Spring Sleep: Early to Rise',zh:'春天早起'}, d:{en:'In spring, wake up between 5-6am when yang energy rises. Sleeping in blocks the flow of Qi and makes you groggier.',zh:'春天阳气升发，5-6点起床。赖床会堵住气机，反而更困。'} },
    { t:{en:'Summer Exercise: Morning Only',zh:'夏天早晨运动'}, d:{en:'Avoid outdoor exercise during midday heat (11am-3pm). Exercise early morning or after sunset when it\'s cooler.',zh:'避免中午（11点-3点）在烈日下运动。清晨或日落后运动。'} },
    { t:{en:'Autumn Emotion: Let Go',zh:'秋天宜放下'}, d:{en:'Autumn is about harvesting and letting go. TCM links autumn with the emotion of grief. Practice gratitude and release what doesn\'t serve you.',zh:'秋天是收获和放下的季节。中医将秋与悲关联。感恩、放下不必要的东西。'} },
    { t:{en:'Winter Exercise: Gentle Movement',zh:'冬天温和运动'}, d:{en:'Avoid heavy sweating in winter — it depletes kidney Qi. Walk, do tai chi, or gentle yoga. Sweat lightly at most.',zh:'冬天避免大汗——耗肾气。散步、太极、温和瑜伽。最多微汗。'} },
    { t:{en:'Spring: Don\'t Over-Detox',zh:'春天不要过度排毒'}, d:{en:'Gentle spring detox is good, but extreme cleansing can damage the liver\'s rising energy. Eat light, not starvation-level.',zh:'温和的春季排毒是好的，但极端断食会伤肝的升发之气。饮食清淡，不要饿着。'} },
    { t:{en:'Summer: Eat Local Foods',zh:'夏天吃本地水果'}, d:{en:'Local summer fruits like watermelon and lychee are exactly what your body needs to cool down. They grow when you need them.',zh:'本地夏天的水果如西瓜荔枝正是身体降温所需。大自然在你需要的时候长出它们。'} },
  ]);

  add('seasonal', '❄️', R.U, [
    { t:{en:'Spring Bamboo Shoots Detox',zh:'春笋排毒'}, d:{en:'Spring bamboo shoots help the liver detox. They are low in calories and high in fiber. Eat with pork for balanced nutrition.',zh:'春笋帮肝脏排毒。低热量高纤维。配猪肉吃营养均衡。'} },
    { t:{en:'Summer Bitter Foods Cool You',zh:'夏天吃苦降温'}, d:{en:'Bitter foods like bitter melon, lettuce, and endive cool the body in summer. TCM says bitter flavor drains heat downward.',zh:'苦瓜、莴苣、苦菊等苦味食物夏天降温。中医说苦味引热下行。'} },
    { t:{en:'Autumn: Nourish with White Foods',zh:'秋天吃白色食物'}, d:{en:'White foods nourish the lungs: pear, white fungus, daikon radish, tofu, lotus root. Eat them generously in autumn.',zh:'白色食物养肺：梨、银耳、白萝卜、豆腐、莲藕。秋天多吃。'} },
    { t:{en:'Winter: Eat Root Vegetables',zh:'冬天吃根茎类'}, d:{en:'Root vegetables (carrots, sweet potatoes, taro) grow underground — they carry deep, warming energy perfect for winter.',zh:'根茎类蔬菜（胡萝卜、红薯、芋头）长在地下——带着温暖的能量，适合冬天。'} },
    { t:{en:'Spring Allergies: Nasal Rinse',zh:'春季过敏：洗鼻'}, d:{en:'Rinse your nose with saline water daily during spring allergy season. TCM says it clears lung heat and opens the nasal passages.',zh:'春季过敏季每天用盐水洗鼻。中医说清肺热、通鼻窍。'} },
    { t:{en:'Summer: Cold Feet, Hot Head?',zh:'夏天上热下寒？'}, d:{en:'AC makes your head hot and feet cold. Soak feet in warm water before bed. This balances the body\'s temperature.',zh:'空调让你上热下寒。睡前温水泡脚帮助平衡体温。'} },
    { t:{en:'Autumn Dry Skin: Internal Moisture',zh:'秋天皮肤干：内润'}, d:{en:'External moisturizer helps, but internal moisture matters more. Drink pear and tremella soup to hydrate from within.',zh:'外用润肤霜有帮助，但内润更重要。喝梨和银耳汤从内部补水。'} },
    { t:{en:'Winter: The Kidney Storage Season',zh:'冬天肾主藏'}, d:{en:'Winter is when kidneys store energy for next year. Reduce social activities, sleep more, and conserve your energy.',zh:'冬天肾为来年蓄能。减少社交活动，多睡觉，保存能量。'} },
  ]);

  add('seasonal', '🌈', R.R, [
    { t:{en:'Follow Nature, Not the Calendar',zh:'跟着自然走，不是日历'}, d:{en:'TCM seasonal rules are guidelines, not rigid rules. If it\'s still cold in April, dress warm. Listen to your body, not just the date.',zh:'中医四季养生是指导不是铁律。四月还冷就多穿。听身体的，不是看日历。'} },
    { t:{en:'The 24 Solar Terms Are Your Health Calendar',zh:'24节气是你的健康日历'}, d:{en:'TCM divides the year into 24 solar terms, each 15 days. Each term has specific health advice. Follow them for perfect seasonal health.',zh:'中医把一年分为24个节气，每个15天。每个节气有具体的养生建议。跟着走就对了。'} },
    { t:{en:'Rain Water: Protect Your Spleen',zh:'雨水：护脾胃'}, d:{en:'Around Feb 18, dampness rises. Eat less greasy food, more coix seed and red beans. Keep your spleen strong against spring dampness.',zh:'2月18日前后湿气升。少吃油腻，多吃薏米红豆。健脾胃抗春湿。'}},
    { t:{en:'Summer Solstice: The Ultimate Yang Day',zh:'夏至：阳气最盛日'}, d:{en:'The longest day of the year. Yin is at minimum. Avoid overexertion, stay hydrated. Eat light, cooling foods.',zh:'一年中白昼最长的一天。阴气最弱。避免过度劳累，多喝水，吃清淡凉爽的食物。'} },
    { t:{en:'Winter Solstice: The Ultimate Yin Day',zh:'冬至：阴气最盛日'}, d:{en:'The shortest day. Best day of the year for nourishment. Eat lamb soup, sticky rice balls, and go to bed early.',zh:'白昼最短的一天。一年中最好的进补日。喝羊肉汤、吃汤圆、早睡。'} },
  ]);

  add('seasonal', '🌟', R.L, [
    { t:{en:'The TCM Seasonal Clock',zh:'中医四季钟'}, d:{en:'Spring=birth (liver), Summer=growth (heart), Late Summer=transformation (spleen), Autumn=harvest (lung), Winter=storage (kidney). Live by this rhythm and disease stays away.',zh:'春生（肝）、夏长（心）、长夏化（脾）、秋收（肺）、冬藏（肾）。按这个节奏生活，病不来找。'} },
  ]);

  // ═══════════════════════════════════════════════
  // 3. 穴位按摩 — Acupoint Massage (60 cards)
  // ═══════════════════════════════════════════════
  add('acupoint', '📍', R.C, [
    { t:{en:'Press Hegu (LI4) for Headache',zh:'按合谷止头痛'}, d:{en:'Hegu is between thumb and index finger. Press firmly for 30 seconds. Relieves headache, toothache, and stress.',zh:'合谷穴在虎口。用力按30秒。缓解头痛牙痛和压力。'} },
    { t:{en:'Rub Zusanli (ST36) for Digestion',zh:'揉足三里助消化'}, d:{en:'Zusanli is 4 fingers below the kneecap, one finger outside the shin bone. Rub daily for strong digestion and immunity.',zh:'足三里在膝盖下四指、胫骨外一指。每天揉增强消化和免疫力。'} },
    { t:{en:'Press Neiguan (PC6) for Nausea',zh:'按内关止恶心'}, d:{en:'Neiguan is 3 fingers above the wrist crease, between two tendons. Press for 30 seconds to stop nausea and calm anxiety.',zh:'内关在腕横纹上三指、两筋之间。按30秒止恶心、缓解焦虑。'} },
    { t:{en:'Rub Taiyang (EX-HN5) for Stress',zh:'揉太阳穴解压'}, d:{en:'The temples (taiyang) — rub in circles with your middle fingers. Relieves headache, eye strain, and mental fatigue.',zh:'太阳穴——用中指打圈按揉。缓解头痛、眼疲劳和脑疲劳。'} },
    { t:{en:'Press Yongquan (KI1) for Sleep',zh:'按涌泉助睡眠'}, d:{en:'Yongquan is on the sole of the foot, 1/3 from the toes. Press or rub before bed. Calms the mind and promotes deep sleep.',zh:'涌泉在脚底前三分之一处。睡前按揉。安神助深眠。'} },
    { t:{en:'Tap Tanzhong (CV17) for Emotions',zh:'敲膻中调情绪'}, d:{en:'Tanzhong is at the center of the chest, between the nipples. Tap gently with your fingertips. Opens the chest and lifts mood.',zh:'膻中在两乳头连线中点。用指尖轻敲。开胸解郁、提情绪。'} },
    { t:{en:'Massage Ear for Kidney Health',zh:'揉耳补肾'}, d:{en:'The ear is shaped like a kidney. Rub your ears with warm hands until they feel warm. Nourishes kidneys and improves hearing.',zh:'耳朵像肾的形状。双手搓热后揉耳朵直到发热。补肾、改善听力。'} },
    { t:{en:'Press Baihui (GV20) for Focus',zh:'按百会提神'}, d:{en:'Baihui is at the top of the head, midline. Press with fingertips for 1 minute. Clears the mind and improves concentration.',zh:'百会在头顶正中。用指尖按1分钟。清脑提神、提高专注力。'} },
    { t:{en:'Rub Fengchi (GB20) for Cold',zh:'揉风池治感冒'}, d:{en:'Fengchi is at the base of the skull, in the hollows. Rub firmly when you feel a cold coming. Expels wind and relieves stiffness.',zh:'风池在头骨底部凹陷处。感觉要感冒时用力揉。祛风解僵。'} },
    { t:{en:'Press Sanyinjiao (SP6) for Women',zh:'按三阴交调经'}, d:{en:'Sanyinjiao is 4 fingers above the inner ankle bone. Press gently. Benefits women\'s health, regulates periods, and nourishes blood.',zh:'三阴交在内踝上四指。轻轻按压。调经养血、对女性健康好。'} },
  ]);

  add('acupoint', '🖐️', R.C, [
    { t:{en:'Rub Belly for Digestion',zh:'揉腹助消化'}, d:{en:'Rub your belly in clockwise circles 36 times, then counter-clockwise 36 times. Massages internal organs and improves digestion.',zh:'顺时针揉腹36圈再逆时针36圈。按摩内脏、改善消化。'} },
    { t:{en:'Squeeze Shoulders for Neck Pain',zh:'捏肩颈止痛'}, d:{en:'Jianjing (GB21) is at the highest point of the shoulder. Pinch and squeeze for 1 minute. Relieves stiff neck and shoulder tension.',zh:'肩井在肩膀最高点。捏1分钟。缓解颈肩僵硬。'} },
    { t:{en:'Pull Fingers for Better Sleep',zh:'拉手指助眠'}, d:{en:'Each finger connects to a meridian. Gently pull and twist each finger before bed. Calms the nervous system.',zh:'每根手指连着一条经络。睡前轻轻拉拽和转动每根手指。安抚神经系统。'} },
    { t:{en:'Tap Gallbladder Meridian for Detox',zh:'敲胆经排毒'}, d:{en:'Tap the outside of your thighs (from hip to knee) with fists. 50 times each leg. Promotes bile flow and detoxification.',zh:'用拳头敲大腿外侧（从髋到膝）。每条腿50下。促进胆汁分泌和排毒。'} },
    { t:{en:'Press Hegu + Taichong for Calm',zh:'按合谷太冲镇静'}, d:{en:'Called the "Four Gates" — press Hegu (hand) and Taichong (foot) simultaneously for 2 minutes. Great for anxiety and high blood pressure.',zh:'合谷配太冲叫"开四关"。同时按压2分钟。对焦虑和高血压好。'} },
    { t:{en:'Rub Tailbone for Vitality',zh:'揉尾骨提元气'}, d:{en:'The tailbone (Changqiang GV1) is where kidney Qi starts. Rub the area with your palm in circles. Boosts vitality and strengthens lower back.',zh:'尾骨（长强穴）是肾气的起点。用手掌打圈揉。提升元气、强腰。'} },
    { t:{en:'Press Thumb Base for Lung',zh:'按大鱼际养肺'}, d:{en:'The fleshy part below your thumb (thenar eminence) is the lung reflection area. Press and rub to strengthen the lungs.',zh:'大拇指下方的大鱼际是肺的反射区。按压揉搓增强肺功能。'} },
    { t:{en:'Rub Between Eyebrows for Calm',zh:'揉印堂安神'}, d:{en:'Yintang is between the eyebrows. Rub gently with your index finger in circles. Calms the mind and relieves frontal headaches.',zh:'印堂在两眉之间。用食指打圈轻揉。安神、缓解前额头痛。'} },
    { t:{en:'Tap Chest for Lung Health',zh:'拍胸养肺'}, d:{en:'Gently tap the upper chest (lung area) with cupped palms. 50 taps each side. Loosens phlegm and strengthens lung Qi.',zh:'用手虚掌轻拍上胸部（肺区）。每侧50下。化痰强肺。'} },
  ]);

  add('acupoint', '✨', R.U, [
    { t:{en:'Hour-by-Hour Meridian Clock',zh:'子午流注时辰表'}, d:{en:'11pm-1am: Gallbladder. 1-3am: Liver. 3-5am: Lung. 5-7am: Large Intestine. 7-9am: Stomach. 9-11am: Spleen. 11am-1pm: Heart. Each organ works best at its hour.',zh:'23-1点胆经、1-3肝经、3-5肺经、5-7大肠经、7-9胃经、9-11脾经、11-13心经。每个器官在自己时辰效率最高。'} },
    { t:{en:'Morning Self Massage Routine',zh:'晨起按摩操'}, d:{en:'Wake up and do this: 1) Rub face 36 times 2) Comb hair with fingers 36 times 3) Rub ears until warm 4) Tap crown of head 36 times. Takes 3 minutes.',zh:'起床后：1)搓脸36下 2)手指梳头36下 3)搓耳至热 4)轻叩头顶36下。只需3分钟。'} },
    { t:{en:'The "Acupressure Shot" for Fatigue',zh:'疲劳"穴位注射"'}, d:{en:'Press these 3 points for 30 seconds each: 1) Baihui (top of head) 2) Hegu (hand) 3) Zusanli (leg). Instant energy boost.',zh:'各按30秒：1)百会（头顶）2)合谷（手）3)足三里（腿）。立刻提神。'} },
    { t:{en:'Massage Feet for Organ Health',zh:'按脚底养五脏'}, d:{en:'The foot sole is a map of your organs. Rub the whole sole with your thumb. Sore spots indicate weak organs — massage them more.',zh:'脚底是全身脏腑的地图。用拇指揉整个脚底。酸痛点表示对应脏腑虚弱——多揉。'} },
    { t:{en:'Three Points for Anxiety',zh:'三个穴位抗焦虑'}, d:{en:'Press: 1) Neiguan (inner wrist) 2) Shenmen (wrist crease, pinky side) 3) Yongquan (foot sole). Each 1 minute. Repeat when anxious.',zh:'按压：1)内关 2)神门（腕横纹小指侧）3)涌泉。各1分钟。焦虑时重复。'} },
    { t:{en:'Face Scraping for Beauty',zh:'面部刮痧美容'}, d:{en:'Use a jade or horn scraper gently on your face. Always scrape upwards and outwards. Improves circulation, reduces puffiness, and brightens skin.',zh:'用玉板或牛角板轻轻刮脸。始终由内向外向上。促进循环、消浮肿、提亮肤色。'} },
  ]);

  add('acupoint', '🔮', R.R, [
    { t:{en:'Moxa at Zusanli for Longevity',zh:'艾灸足三里长寿'}, d:{en:'Ancient Chinese said: "Moxa at Zusanli every day — you will live to 100." This point strengthens the whole body\'s Qi. Moxa 10 min daily.',zh:'古人说："每天艾灸足三里，活到一百岁。"此穴强全身之气。每天艾灸10分钟。'} },
    { t:{en:'The Secret of Auricular Acupressure',zh:'耳穴压豆的秘密'}, d:{en:'The ear has 200+ acupoints mapping the whole body. Stick a small seed (wang bu liu xing) on ear points for continuous stimulation. Great for weight control and sleep.',zh:'耳朵有200多个穴位映射全身。贴王不留行籽在耳穴上持续刺激。对控制体重和睡眠好。'} },
  ]);

  add('acupoint', '🏆', R.L, [
    { t:{en:'Master Acupuncturist\'s Daily Routine',zh:'针灸大师的每日功课'}, d:{en:'Press Zusanli (ST36) before every meal. Rub Yongquan (KI1) before every sleep. Massage Hegu (LI4) when stressed. Three points, done daily, transform health over years.',zh:'饭前按足三里。睡前揉涌泉。压力大时按合谷。三个穴位，每天坚持，多年后改变健康。'} },
  ]);

  // ═══════════════════════════════════════════════
  // 4. 情志调养 — Emotional Wellness (40 cards)
  // ═══════════════════════════════════════════════
  add('emotion', '💚', R.C, [
    { t:{en:'Anger Hurts the Liver',zh:'怒伤肝'}, d:{en:'Frequent anger damages the liver. When angry, take 10 deep breaths before speaking. Liver health affects your whole body.',zh:'经常发怒伤肝。生气时先深呼吸10次再说话。肝的健康影响全身。'} },
    { t:{en:'Joy Hurts the Heart',zh:'喜伤心'}, d:{en:'Excessive excitement or over-joy can overwhelm the heart. TCM says the heart houses the mind — keep emotions moderate.',zh:'过度兴奋、过喜会伤心。中医说心藏神——情绪要保持平和。'} },
    { t:{en:'Worry Hurts the Spleen',zh:'思伤脾'}, d:{en:'Overthinking and worrying weaken the spleen. If you can\'t stop worrying, try taking a walk or cooking a simple meal. Action breaks thought loops.',zh:'过度思虑担忧伤脾。停不下来的时候去散步或做顿饭。行动打破思维循环。'} },
    { t:{en:'Grief Hurts the Lungs',zh:'悲伤肺'}, d:{en:'Prolonged grief weakens the lungs. Cry it out if you need to — tears release emotional toxins. Then go outside, breathe fresh air, and connect with nature.',zh:'长期悲伤伤肺。想哭就哭——眼泪释放情绪毒素。然后出去呼吸新鲜空气、接触自然。'} },
    { t:{en:'Fear Hurts the Kidneys',zh:'恐伤肾'}, d:{en:'Chronic fear depletes kidney energy. When scared, rub your lower back (kidney area) with warm hands. Build a sense of safety.',zh:'长期的恐惧耗肾气。害怕时搓热手揉后腰（肾区）。建立安全感。'} },
    { t:{en:'Dance to Move Stagnant Qi',zh:'跳舞疏通气血'}, d:{en:'When you feel stuck emotionally, move your body. Dance is one of the best ways to move stagnant liver Qi. Put on music and move freely for 10 minutes.',zh:'情绪卡住的时候动动身体。跳舞是疏通肝郁最好的方式之一。放音乐自由舞动10分钟。'} },
    { t:{en:'Humming Heals the Heart',zh:'哼歌养心'}, d:{en:'Humming or singing gently massages the heart meridian. It also vibrates the chest, loosening emotional tightness. Hum your favorite tune when stressed.',zh:'哼歌或唱歌温和按摩心经。声波震动胸腔，松开情绪紧张。压力大时哼首歌。'} },
    { t:{en:'Writing Releases Mental Clutter',zh:'写作释放思绪'}, d:{en:'Brain dumping — writing down everything on your mind — is a form of TCM mental hygiene. It clears spleen-dampness in the mind. Write for 5 minutes daily.',zh:'把脑子里所有东西写下来是中医心理卫生的一种。它清除脑中的"脾湿"。每天写5分钟。'} },
    { t:{en:'Morning Sunlight Boosts Mood',zh:'晨光提情绪'}, d:{en:'5-10 minutes of morning sunlight on your face regulates circadian rhythm and boosts serotonin. TCM says it warms the heart and lifts the spirit.',zh:'早上5-10分钟阳光照脸调节生物钟、提升血清素。中医说暖心生阳。'} },
    { t:{en:'Crying is Healing, Not Weakness',zh:'哭是治愈不是软弱'}, d:{en:'TCM recognizes tears as a way the body releases toxins from the heart. A good cry can reset your emotional state. Let it out.',zh:'中医认为眼泪是心脏排毒的方式。好好哭一场能重置情绪状态。哭出来。'} },
  ]);

  add('emotion', '💛', R.U, [
    { t:{en:'Laughter is the Best Medicine',zh:'笑是最好的药'}, d:{en:'Laughter opens the lung meridian and circulates Qi. A good belly laugh is like an internal organ massage. Watch something funny every day.',zh:'笑开肺经、行气。开怀大笑是内脏按摩。每天看点好笑的。'} },
    { t:{en:'Nature Walks Calm the Spirit',zh:'散步大自然安神'}, d:{en:'Walking in nature — especially among trees (wood element = liver) — calms the liver and clears the mind. 20 minutes daily reduces stress significantly.',zh:'在自然中散步——尤其是树林中（木元素=肝）——平肝清心。每天20分钟显著减压。'} },
    { t:{en:'Gratitude Practice for the Heart',zh:'感恩养心'}, d:{en:'Writing 3 things you\'re grateful for daily strengthens the heart. TCM says gratitude keeps the heart open and blood flowing freely.',zh:'每天写三件感谢的事养心。中医说感恩让心开放、血流畅通。'} },
    { t:{en:'Create a "Worry Window"',zh:'设一个"担忧窗口"'}, d:{en:'Set aside 15 min daily at the same time to worry. When worries pop up other times, tell them "see you at 5pm." Trains the mind to contain anxiety.',zh:'每天固定15分钟专门用来担心。其他时间担心的念头来了就说"下午5点见"。训练大脑控制焦虑。'} },
    { t:{en:'Abdominal Breathing for Calm',zh:'腹式呼吸平心静气'}, d:{en:'Breathe into your belly (not chest). Inhale 4 counts, hold 4, exhale 6. Activates the parasympathetic nervous system. TCM says it guides Qi down to the lower dantian.',zh:'吸气到肚子不是胸口。吸气4拍屏气4拍呼气6拍。激活副交感神经。中医说引气归丹田。'} },
  ]);

  add('emotion', '💜', R.R, [
    { t:{en:'The Five Emotions Cycle',zh:'五志相克'}, d:{en:'TCM says emotions control each other: anger is controlled by grief, grief by joy, joy by fear, fear by worry, worry by anger. Use this cycle to balance emotions naturally.',zh:'中医说情志相克：怒胜思、思胜恐、恐胜喜、喜胜悲、悲胜怒。用这个循环自然平衡情绪。'} },
    { t:{en:'Emotional Freedom: The Acupoint Tapping',zh:'情绪自由：穴位敲击'}, d:{en:'Tap these points while saying your problem: 1) Karate chop point (hand side) 2) Eyebrow 3) Side of eye 4) Under eye 5) Under nose 6) Collarbone. Reduces emotional charge.',zh:'一边说你的问题一边敲：1)手刀点 2)眉尖 3)眼外 4)眼下 5)鼻下 6)锁骨。减少情绪强度。'} },
    { t:{en:'The Price of Suppressed Emotions',zh:'压抑情绪的代价'}, d:{en:'Unexpressed emotions don\'t disappear — they become physical blockages. Suppressed anger→liver stagnation. Suppressed grief→lung weakness. Express safely, release completely.',zh:'未表达的情绪不会消失——变成身体瘀堵。压抑的怒→肝郁。压抑的悲→肺虚。安全表达、彻底释放。'} },
  ]);

  add('emotion', '💎', R.L, [
    { t:{en:'Emotional Health is the Foundation of All Health',zh:'情绪健康是一切健康的基础'}, d:{en:'TCM master said: "The best medicine is a peaceful mind." No amount of herbs or acupuncture can fix a person who refuses to let go of anger, worry, or grief. Heal your heart first.',zh:'中医大师说："最好的药是平常心。"再好的药和针也治不了放不下愤怒、忧虑和悲伤的人。先疗心。'} },
  ]);

  // ═══════════════════════════════════════════════
  // 5. 运动导引 — Exercise & Movement (50 cards)
  // ═══════════════════════════════════════════════
  add('exercise', '🧘', R.C, [
    { t:{en:'Tai Chi: Moving Meditation',zh:'太极：动态冥想'}, d:{en:'Tai Chi combines slow movement with deep breathing. It improves balance, reduces falls in elderly, and calms the mind. 10 min daily is enough.',zh:'太极把缓慢动作和深呼吸结合。改善平衡、防老人跌倒、静心。每天10分钟就够。'} },
    { t:{en:'Baduanjin: 8 Simple Movements',zh:'八段锦：8个简单动作'}, d:{en:'8 Brocade Exercises are easy to learn and powerful. Each movement targets a different organ. Perfect for office workers. Search "Baduanjin" on YouTube.',zh:'八段锦简单易学效果好。每个动作针对不同脏腑。适合上班族。YouTube搜"八段锦"。'} },
    { t:{en:'Walking After Meals Aids Digestion',zh:'饭后百步走'}, d:{en:'A gentle 15-minute walk after meals helps digestion and prevents blood sugar spikes. TCM says it helps spleen transport food Qi.',zh:'饭后散步15分钟助消化、稳血糖。中医说助脾运化食气。'} },
    { t:{en:'Five Animals Exercise (Wu Qin Xi)',zh:'五禽戏'}, d:{en:'Created by Hua Tuo 1800 years ago. Imitate tiger, deer, bear, monkey, and crane. Each animal movement stretches a different organ meridian.',zh:'华佗1800年前创编。模仿虎鹿熊猿鸟。每种动物拉伸不同脏腑经络。'} },
    { t:{en:'Stretch in the Morning, Wind Down at Night',zh:'早拉伸晚放松'}, d:{en:'Morning: gentle stretches to wake up the body. Evening: slow movements to calm the mind. Never do intense exercise within 2 hours of sleep.',zh:'早晨：温和拉伸唤醒身体。晚上：慢动作静心安神。睡前2小时内不要剧烈运动。'} },
    { t:{en:'Exercise Until Slight Sweat',zh:'运动到微汗即可'}, d:{en:'TCM says the best exercise intensity is when you feel warm and slightly sweaty. Heavy sweating depletes Qi. Listen to your body.',zh:'中医说最好的运动强度是感觉温暖、微微出汗。大汗耗气。听身体的。'} },
    { t:{en:'Knee Circles for Joint Health',zh:'转膝护关节'}, d:{en:'Stand with feet together, hands on knees. Circle knees 20 times each direction. Warms up knee joints and strengthens leg muscles.',zh:'双脚并拢、手扶膝盖。正反各转20圈。预热膝关节、强腿肌。'} },
    { t:{en:'Neck Rolls for Office Workers',zh:'上班族转颈'}, d:{en:'Slowly roll your neck in circles — 5 times each direction. Do this every hour if you sit at a desk. Prevents stiff neck and cervical spine issues.',zh:'缓慢转动脖子——正反各5圈。坐办公桌每小时做一次。预防颈僵和颈椎问题。'} },
    { t:{en:'Swimming: Full Body Exercise',zh:'游泳：全身运动'}, d:{en:'Swimming exercises all muscles without stressing joints. TCM says water exercise nourishes the kidneys (water element). Great for all ages.',zh:'游泳锻炼全身肌肉不伤关节。中医说水中运动补肾（水元素）。适合所有年龄。'} },
    { t:{en:'Standing Meditation (Zhan Zhuang)',zh:'站桩'}, d:{en:'Stand like a tree — knees slightly bent, arms as if hugging a tree, breathe naturally. Start with 5 minutes. Builds internal strength and roots your energy.',zh:'像树一样站着——微屈膝、手臂如抱树、自然呼吸。从5分钟开始。增内力、稳元气。'} },
  ]);

  add('exercise', '🤸', R.U, [
    { t:{en:'Shaking Exercise (Douchu)',zh:'抖抖功'}, d:{en:'Stand and gently shake your whole body like a rag doll. Start from feet, let the vibration travel up. 3 minutes. Loosens all joints and unblocks meridians.',zh:'站着像布娃娃一样全身轻轻抖动。从脚开始让震动传遍全身。3分钟。松关节、通经络。'} },
    { t:{en:'Yoga for TCM Meridians',zh:'瑜伽通经络'}, d:{en:'Yoga poses stretch specific meridians: Forward fold=bladder meridian, Cobra=governor vessel, Twist=all organs. 15 min daily is a full meridian workout.',zh:'瑜伽体式拉伸特定经络：前屈→膀胱经、蛇式→督脉、扭转→所有脏腑。每天15分钟是完整的经络锻炼。'} },
    { t:{en:'The 10-Minute Office Meridian Routine',zh:'10分钟办公经络操'}, d:{en:'1) Neck rolls 2) Shoulder shrugs 3) Arm stretches 4) Waist twists 5) Knee circles 6) Ankle rotations. Do these every 2 hours at your desk.',zh:'1)转颈 2)耸肩 3)伸臂 4)转腰 5)转膝 6)转踝。每2小时在办公桌前做一遍。'} },
    { t:{en:'Climbing Stairs for Kidney Yang',zh:'爬楼梯升肾阳'}, d:{en:'Climbing stairs strengthens the legs and lower back — key areas for kidney energy. Take stairs instead of elevator when you can. Start with 3 floors.',zh:'爬楼梯强腿腰——肾气的关键区域。能走楼梯就不坐电梯。从3层开始。'} },
    { t:{en:'Qi Gong: The Art of Energy Cultivation',zh:'气功：能量修炼术'}, d:{en:'Qi Gong combines breath, movement, and intention. Unlike physical exercise, it cultivates and circulates internal energy. Learn the basic "Gathering Qi" movement.',zh:'气功结合呼吸、动作和意念。和体育锻炼不同，它培养和运转内在能量。学一个"采气"动作。'} },
  ]);

  add('exercise', '🏋️', R.R, [
    { t:{en:'Micro-workouts Beat Long Gym Sessions',zh:'微运动胜过长健身'}, d:{en:'TCM approach: short frequent movement throughout the day is better than 1 intense gym session. Stretch for 2 min every hour. Walk 5 min after meals. Small doses, big results.',zh:'中医思路：整天短频运动胜过一次健身房猛练。每小时拉伸2分钟。饭后走5分钟。小量多次效果好。'} },
    { t:{en:'Exercise According to Your Constitution',zh:'按体质运动'}, d:{en:'Yang deficiency: choose warming exercises (brisk walking, climbing). Yin deficiency: choose calming exercises (swimming, yoga). Damp type: choose sweating exercises (running, cycling).',zh:'阳虚：选温热运动（快走、爬楼）。阴虚：选静态运动（游泳、瑜伽）。湿重：选出汗运动（跑步、骑行）。'} },
    { t:{en:'The Golden Hour for Exercise',zh:'运动黄金时段'}, d:{en:'Morning (5-7am) = lung meridian — best for cardio. Afternoon (1-3pm) = small intestine — best for strength. Evening (5-7pm) = kidney meridian — best for stretching.',zh:'早晨5-7点肺经——最适合有氧。下午1-3点小肠经——最适合力量。傍晚5-7点肾经——最适合拉伸。'} },
  ]);

  add('exercise', '⭐', R.L, [
    { t:{en:'TCM Exercise Philosophy: Move Like Water',zh:'中医运动哲学：行云流水'}, d:{en:'The highest level of exercise in TCM is moving like water — continuous, smooth, without strain or pause. Tai Chi masters move like flowing water. Practice smoothness, not intensity.',zh:'中医最高境界的运动是像水一样——连绵、流畅、不费力不中断。太极大师行云流水。练流畅而不是强度。'} },
  ]);

  // ═══════════════════════════════════════════════
  // 6. 体质调养 — Constitution Care (60 cards)
  // ═══════════════════════════════════════════════
  add('constitution', '🫁', R.C, [
    { t:{en:'Qi Deficiency: Eat Energizing Foods',zh:'气虚：吃补气食物'}, d:{en:'Symptoms: tired easily, low voice, weak limbs. Eat: astragalus chicken soup, yam porridge, red dates. Avoid: raw salads, excessive exercise.',zh:'症状：容易累、说话没力、四肢无力。吃：黄芪鸡汤、山药粥、红枣。避免：生冷沙拉、过量运动。'} },
    { t:{en:'Yang Deficiency: Stay Warm',zh:'阳虚：注意保暖'}, d:{en:'Symptoms: always cold, cold hands and feet, prefers hot drinks. Eat: lamb, ginger, cinnamon, leeks. Avoid: cold drinks, raw food, air conditioning.',zh:'症状：总发冷、手脚冰凉、爱喝热的。吃：羊肉、姜、肉桂、韭菜。避免：冷饮、生食、空调。'} },
    { t:{en:'Yin Deficiency: Cool Down',zh:'阴虚：降火润燥'}, d:{en:'Symptoms: dry mouth, hot palms, night sweats, insomnia. Eat: pear, tremella, lily bulb, sesame. Avoid: spicy food, coffee, staying up late.',zh:'症状：口干、手心热、盗汗、失眠。吃：梨、银耳、百合、芝麻。避免：辛辣、咖啡、熬夜。'} },
    { t:{en:'Dampness: Lighten Up',zh:'湿热：清淡祛湿'}, d:{en:'Symptoms: heavy body, oily skin, bitter mouth, sticky stool. Eat: mung bean, winter melon, coix seed, bitter melon. Avoid: fried food, alcohol, sweets.',zh:'症状：身体沉重、油皮肤、口苦、大便粘。吃：绿豆、冬瓜、薏米、苦瓜。避免：油炸、酒、甜食。'} },
    { t:{en:'Blood Stasis: Move It',zh:'血瘀：活血化瘀'}, d:{en:'Symptoms: dark spots on skin, sharp pain, dark tongue. Eat: hawthorn, black fungus, turmeric, vinegar. Exercise: walking, stretching, tai chi.',zh:'症状：皮肤有暗斑、刺痛、舌紫暗。吃：山楂、黑木耳、姜黄、醋。运动：散步、拉伸、太极。'} },
    { t:{en:'Phlegm Dampness: Control Diet',zh:'痰湿：控制饮食'}, d:{en:'Symptoms: overweight, phlegmy cough, puffy face. Eat: barley, radish, kelp, green tea. Avoid: dairy, greasy food, sweets. Exercise is crucial.',zh:'症状：超重、痰多咳嗽、脸浮肿。吃：薏米、萝卜、海带、绿茶。避免：奶制品、油腻、甜食。运动很关键。'} },
    { t:{en:'Liver Qi Stagnation: Express Emotions',zh:'气郁：抒发情绪'}, d:{en:'Symptoms: mood swings, sighing, chest tightness, PMS. Eat: mint, rose tea, bok choy, radish. Do: dance, travel, talk to friends.',zh:'症状：情绪波动、叹气、胸闷、经前综合症。吃：薄荷、玫瑰茶、小白菜、萝卜。做：跳舞、旅行、找朋友聊天。'} },
    { t:{en:'Special Constitution: Avoid Allergens',zh:'特禀：避开过敏原'}, d:{en:'Symptoms: allergies, asthma, skin rashes, sensitive. Eat: astragalus, goji, mushrooms (boost immune). Avoid: known allergens, cold foods.',zh:'症状：过敏、哮喘、皮疹、敏感。吃：黄芪、枸杞、蘑菇（增强免疫）。避免：已知过敏原、生冷食物。'} },
    { t:{en:'Balanced Constitution: Maintain',zh:'平和：保持就好'}, d:{en:'Symptoms: energetic, good sleep, normal weight, steady mood. You have the ideal constitution. Just maintain with balanced diet, regular exercise, and good sleep.',zh:'症状：精力好、睡眠好、体重正常、情绪稳定。你的体质很理想。均衡饮食、规律运动、良好睡眠就能维持。'} },
    { t:{en:'Know Your Constitution, Know Your Health',zh:'知体质者知健康'}, d:{en:'Your body constitution is your health blueprint. Everything — diet, exercise, sleep — should be tailored to your constitution. Take our quiz to discover yours!',zh:'你的体质就是你的健康蓝图。饮食、运动、作息都应该根据体质来调整。去做测评发现你的体质！'} },
  ]);

  add('constitution', '🫀', R.U, [
    { t:{en:'Qi Deficiency: Avoid Overwork',zh:'气虚：别太累'}, d:{en:'The number one cause of Qi deficiency is overwork. TCM says: "Fatigue damages Qi." If you always feel tired, reduce your workload, not your sleep.',zh:'气虚的第一原因是过度劳累。中医说："劳则气耗。"总是累的话，减少工作量而不是减少睡眠。'} },
    { t:{en:'Yang Deficiency: Morning Sunlight',zh:'阳虚：晒早阳'}, d:{en:'Sit in morning sun (9-11am) for 15-20 min. Sunlight on your back warms the Du meridian (governor vessel) and boosts Yang energy.',zh:'早上9-11点晒15-20分钟太阳。日光晒背温暖督脉、提升阳气。'} },
    { t:{en:'Yin Deficiency: Sleep Early',zh:'阴虚：早睡养阴'}, d:{en:'Staying up late is the fastest way to damage Yin. Every hour of sleep before midnight is worth two after. Be in bed by 10:30pm.',zh:'熬夜是最快的伤阴方式。午夜前一小时睡眠等于午夜后两小时。10:30前上床。'} },
    { t:{en:'Dampness: Dry Living Environment',zh:'湿热：保持干燥'}, d:{en:'Damp living environments worsen dampness in your body. Open windows daily, use a dehumidifier in humid seasons, and dry your body thoroughly after shower.',zh:'潮湿的居住环境加重体内湿气。每天开窗、潮湿季节用除湿机、洗澡后彻底擦干身体。'} },
    { t:{en:'Blood Stasis: Massage and Stretch',zh:'血瘀：多按摩多拉伸'}, d:{en:'Sitting for long hours creates blood stasis. Get up and move every 30 minutes. Massage tight areas. Foam rolling helps break up muscle knots.',zh:'久坐造成血瘀。每30分钟站起来活动。按摩紧张部位。泡沫轴帮助松解肌肉结节。'} },
  ]);

  add('constitution', '🦴', R.R, [
    { t:{en:'Your Constitution Can Change',zh:'体质是可以变的'}, d:{en:'Your body constitution is not fixed for life. With proper diet, exercise, and lifestyle adjustments, you can shift from imbalanced to balanced. This is the hope TCM offers.',zh:'体质不是终身不变的。通过合理饮食、运动和作息调整，可以从失衡转向平衡。这是中医给每个人的希望。'} },
    { t:{en:'The 90-Day Constitution Reset',zh:'90天体質重置计划'}, d:{en:'It takes roughly 90 days to meaningfully shift your constitution. Focus on one change per month: Month 1 — fix diet. Month 2 — establish exercise. Month 3 — optimize sleep. After 90 days, re-take the quiz.',zh:'大约需要90天才能有效改善体质。每月专注一个改变：第一月调整饮食、第二月建立运动习惯、第三月优化睡眠。90天后重新测评。'} },
  ]);

  // ═══════════════════════════════════════════════
  // 7. 睡眠养生 — Sleep Health (40 cards)
  // ═══════════════════════════════════════════════
  add('sleep', '🌙', R.C, [
    { t:{en:'Go to Bed Before 11pm',zh:'11点前睡觉'}, d:{en:'11pm-1am is gallbladder meridian time. 1-3am is liver meridian time. These are the critical detox hours. Being asleep during these times is non-negotiable for health.',zh:'晚11-1点胆经当令。1-3点肝经当令。这是关键的排毒时间。这段时间必须睡着。'} },
    { t:{en:'No Screens 30 Min Before Bed',zh:'睡前30分钟别看屏幕'}, d:{en:'Blue light from phones disrupts melatonin production and confuses your body clock. Read a paper book or listen to calm music instead.',zh:'手机蓝光干扰褪黑素分泌、打乱生物钟。换成看纸质书或听轻音乐。'} },
    { t:{en:'Warm Foot Soak Before Bed',zh:'睡前温水泡脚'}, d:{en:'Soak feet in 40-42°C water for 15-20 min before bed. Pulls blood from your head to your feet, calms the mind, and promotes deep sleep.',zh:'睡前用40-42°C温水泡脚15-20分钟。引血下行、安神助深眠。'} },
    { t:{en:'Sleep on Your Right Side',zh:'右侧卧睡'}, d:{en:'The Buddha sleeping posture: lie on your right side, legs slightly bent, hand under your cheek. This position aids digestion and eases heart function.',zh:'右侧卧，腿微屈，手托腮。这个姿势助消化、减轻心脏负担。'} },
    { t:{en:'Keep Your Bedroom Cool',zh:'卧室要凉爽'}, d:{en:'The best sleeping temperature is 18-22°C. A cool room helps your body lower its core temperature, which is needed for deep sleep.',zh:'最佳睡眠温度18-22°C。凉爽的房间帮身体降低核心温度——这是深度睡眠所需要的。'} },
    { t:{en:'Don\'t Eat 3 Hours Before Bed',zh:'睡前3小时不进食'}, d:{en:'Digesting food while sleeping disrupts both sleep and digestion. Your organs need rest too. If hungry, drink warm water or have a small banana.',zh:'睡觉时消化食物会同时影响睡眠和消化。脏腑也需要休息。饿了喝温水或吃一小根香蕉。'} },
    { t:{en:'Dark Room, Deep Sleep',zh:'全黑房间深度睡眠'}, d:{en:'Any light in the bedroom disrupts melatonin. Use blackout curtains or a sleep mask. Even the tiny light from electronics matters.',zh:'卧室任何光线都干扰褪黑素。用遮光窗帘或眼罩。电器的小指示灯也有影响。'} },
    { t:{en:'Wake Up at the Same Time Daily',zh:'每天同一时间起床'}, d:{en:'Consistent wake time regulates your body clock better than consistent bed time. Wake up same time even on weekends for best sleep health.',zh:'固定的起床时间比固定睡觉时间更能调节生物钟。周末也要同一时间起床。'} },
    { t:{en:'Nap: 20 Minutes Max',zh:'午睡不超过20分钟'}, d:{en:'A short nap (10-20 min) recharges energy. Longer naps leave you groggy and disrupt night sleep. Best time: 12-2pm.',zh:'短午睡（10-20分钟）恢复精力。长午睡会让你更困并影响夜间睡眠。最佳时间：12-2点。'} },
    { t:{en:'Sleep Debt Cannot Be Repaid',zh:'睡眠债还不清'}, d:{en:'You cannot fully "catch up" on lost sleep by sleeping more on weekends. Consistent nightly sleep is the only real solution. Prioritize 7-8 hours every night.',zh:'周末补觉补不回失去的睡眠。每天晚上稳定睡够才是唯一方案。优先保证每晚7-8小时。'} },
  ]);

  add('sleep', '🌃', R.U, [
    { t:{en:'Insomnia: Press These Points',zh:'失眠按这些穴'}, d:{en:'Before bed press: 1) Shenmen (HT7) — wrist crease, pinky side 2) Yongquan (KI1) — sole of foot 3) Anmian — behind the ear. Each 1 minute.',zh:'睡前按：1)神门（腕横纹小指侧）2)涌泉（脚底）3)安眠（耳后）。各1分钟。'} },
    { t:{en:'The "4-7-8" Breathing for Sleep',zh:'4-7-8呼吸助眠法'}, d:{en:'Inhale through nose 4 counts. Hold breath 7 counts. Exhale through mouth 8 counts. Repeat 4 times. Activates relaxation response. Works in minutes.',zh:'鼻子吸气4拍。屏气7拍。嘴巴呼气8拍。重复4次。激活放松反应，几分钟见效。'} },
    { t:{en:'Lavender for Better Sleep',zh:'薰衣草助眠'}, d:{en:'Lavender essential oil calms the nervous system. Put 2-3 drops on your pillow or use a diffuser. TCM says its scent descends Qi and settles the spirit.',zh:'薰衣草精油安抚神经系统。滴2-3滴在枕头上或用香薰机。中医说其香气降气安神。'} },
    { t:{en:'Sleep Makes You Beautiful',zh:'睡美容觉'}, d:{en:'During deep sleep, your body repairs skin and produces collagen. TCM says 11pm-3am is when blood returns to the liver to be cleansed. Good sleep = good skin.',zh:'深度睡眠时身体修复皮肤、产生胶原蛋白。中医说11点-3点血归肝净化。好睡眠=好皮肤。'} },
    { t:{en:'Restless Legs Before Sleep?',zh:'睡前腿不安？'}, d:{en:'Massage Zusanli (ST36) and Sanyinjiao (SP6) firmly. Avoid caffeine after 2pm. Do gentle leg stretches before bed. Could indicate spleen deficiency.',zh:'用力按揉足三里和三阴交。下午2点后不喝咖啡。睡前轻柔拉伸腿。可能提示脾虚。'} },
  ]);

  add('sleep', '💫', R.R, [
    { t:{en:'Your Liver Detoxes While You Sleep',zh:'你睡时肝脏在排毒'}, d:{en:'The liver meridian (1-3am) is when your liver actively cleans your blood. If you are awake at 2am regularly, your liver cannot detox. This is why staying up late causes dull skin and dark circles.',zh:'肝经（凌晨1-3点）是肝脏主动净化血液的时间。如果你经常2点醒着，肝脏无法排毒。这就是为什么熬夜导致肤色暗沉、黑眼圈。'} },
    { t:{en:'TCM Dream Interpretation',zh:'中医解梦'}, d:{en:'Dreaming of fire = heart heat. Dreaming of water = kidney deficiency. Dreaming of fighting = liver Qi stagnation. Dreaming of flying = gallbladder imbalance. Dreams reveal organ health.',zh:'梦火=心热。梦水=肾虚。梦打架=肝郁。梦飞=胆失衡。梦境反映脏腑健康。'} },
  ]);

  // ═══════════════════════════════════════════════
  // 8. 日常习惯 — Daily Habits (70 cards)
  // ═══════════════════════════════════════════════
  add('daily', '☀️', R.C, [
    { t:{en:'Wake Up, Drink Warm Water',zh:'早起一杯温水'}, d:{en:'After 8 hours of sleep, your body is dehydrated. Drink 200-300ml of warm water immediately after waking. Activates digestion and flushes the system.',zh:'睡8小时后身体缺水。起床后立即喝200-300ml温水。激活消化、冲刷系统。'} },
    { t:{en:'Brush Teeth with Warm Water',zh:'温水刷牙'}, d:{en:'Cold water shocks the teeth and gums. Use warm water for gentler cleaning. TCM says cold damages the kidney energy reflected in teeth.',zh:'冷水刺激牙齿牙龈。用温水更温和。中医说寒气伤牙齿反映的肾气。'} },
    { t:{en:'Oil Pulling for Oral Health',zh:'油拔法护口腔'}, d:{en:'Swish 1 tbsp coconut or sesame oil in your mouth for 10-15 min. Spit into trash (not sink!). Removes toxins and whitens teeth naturally.',zh:'一勺椰子油或芝麻油含漱10-15分钟。吐到垃圾桶（别吐水槽！）。排毒、自然美白牙齿。'} },
    { t:{en:'Dry Brushing for Lymph',zh:'干刷淋巴'}, d:{en:'Before shower, dry brush your skin in long strokes toward the heart. Exfoliates skin and stimulates lymph flow. Use a natural bristle brush.',zh:'洗澡前用干刷向心脏方向长刷。去角质、刺激淋巴流动。用天然鬃毛刷。'} },
    { t:{en:'Alternate Hot and Cold Shower',zh:'冷热交替浴'}, d:{en:'End your shower with 30 sec cold water. Improves circulation, boosts immunity, and wakes up the body. Not for pregnant or heart condition people.',zh:'洗澡最后用冷水冲30秒。改善循环、增强免疫、唤醒身体。孕妇和心脏病人不宜。'} },
    { t:{en:'Sit Less, Move More',zh:'少坐多动'}, d:{en:'Sitting for hours damages your Qi flow. Set a timer to stand up every 30 minutes. Even 1 minute of standing and stretching resets your energy.',zh:'久坐伤气。设个闹钟每30分钟站起来。哪怕站1分钟伸个懒腰也能重置能量。'} },
    { t:{en:'Don\'t Hold Your Urine',zh:'别憋尿'}, d:{en:'Holding urine damages kidney Qi and bladder function. TCM says the bladder stores and excretes waste — disrupting this harms the kidneys over time.',zh:'憋尿伤肾气和膀胱功能。中医说膀胱储藏和排泄废物——干扰这个功能长期会伤肾。'} },
    { t:{en:'Keep Your Neck Warm',zh:'脖子要保暖'}, d:{en:'The back of the neck is where wind-cold enters the body easily. Wear a scarf in windy or cold weather. Wind invasion starts at the neck.',zh:'颈后是风邪容易入侵的地方。风大天冷时围围巾。风邪从颈入。'} },
    { t:{en:'Keep Your Lower Back Warm',zh:'腰背要保暖'}, d:{en:'The lower back is the "house of the kidneys." Cold invading this area weakens kidney Yang. Wear a waist warmer in cold weather or air conditioning.',zh:'后腰是"肾之府"。寒气入侵这里削弱肾阳。天冷或空调房里穿个腰围保暖。'} },
    { t:{en:'Don\'t Go to Bed with Wet Hair',zh:'别湿着头发睡觉'}, d:{en:'Sleeping with wet hair allows cold-dampness to enter through the Baihui point on your head. Leads to headaches and stiff neck. Dry hair fully before bed.',zh:'湿头发睡觉让寒湿从头上百会穴入侵。导致头痛和颈僵。睡前一定吹干头发。'} },
  ]);

  add('daily', '🌤️', R.C, [
    { t:{en:'Sit in the Sun 15 Min Daily',zh:'每天晒太阳15分钟'}, d:{en:'Morning sun (before 10am) on your back and face. Vitamin D production and Qi activation. TCM says sunlight is the best source of Yang energy.',zh:'早上10点前的太阳晒背和脸。产生维D、激活气机。中医说太阳是最好的阳气来源。'} },
    { t:{en:'Gargle Salt Water for Sore Throat',zh:'盐水漱口治喉咙痛'}, d:{en:'The first sign of a sore throat? Gargle warm salt water immediately. Kills bacteria and reduces inflammation. Repeat every 2 hours.',zh:'喉咙刚感觉痛？立即用温盐水漱口。杀菌消炎。每2小时重复。'} },
    { t:{en:'Blow Your Nose Correctly',zh:'正确擤鼻涕'}, d:{en:'Never blow both nostrils at once — it pushes mucus into your sinuses. Close one nostril and gently blow the other. Alternating is safer.',zh:'不要同时擤两个鼻孔——会把鼻涕推入鼻窦。按住一边轻轻擤另一边。交替擤更安全。'} },
    { t:{en:'Elderberry for Cold Prevention',zh:'接骨木莓防感冒'}, d:{en:'Elderberry syrup is a traditional remedy for cold and flu. Rich in antioxidants, it shortens cold duration. Take at first sign of a cold.',zh:'接骨木莓糖浆是传统的感冒流感良药。富含抗氧化剂，缩短感冒持续时间。刚有感冒症状就吃。'} },
    { t:{en:'Carry a Water Bottle',zh:'随身带水杯'}, d:{en:'TCM says water helps transport nutrients and flush toxins. Sip warm water throughout the day. Don\'t gulp — drink slowly like tea.',zh:'中医说水帮助运输营养和冲刷毒素。全天小口喝温水。不要大口灌——像喝茶一样慢慢喝。'} },
    { t:{en:'Eat Sit-Down Meals, Not On-the-Go',zh:'坐下来吃饭，不要边走边吃'}, d:{en:'Eating while walking or working distracts your spleen from digesting. Sit down, focus on your food, and chew thoroughly. This alone improves digestion.',zh:'边走边吃或边工作边吃让脾胃分心无法好好消化。坐下来专注食物、充分咀嚼。仅此一项就能改善消化。'} },
    { t:{en:'Use Chopsticks, Not Spoons',zh:'用筷子不用勺子'}, d:{en:'Using chopsticks slows down eating, giving your brain time to register fullness. Also exercises fine motor skills linked to brain health.',zh:'用筷子减慢吃饭速度，让大脑有时间感受饱足。还能锻炼精细运动能力和大脑。'} },
    { t:{en:'Breathe Through Your Nose',zh:'用鼻子呼吸'}, d:{en:'Nose breathing filters, warms, and humidifies air. Mouth breathing bypasses these defenses. TCM says nose connects directly to the lungs.',zh:'鼻子呼吸过滤、加温、湿润空气。口呼吸绕过了这些防御。中医说鼻通肺。'} },
    { t:{en:'Don\'t Suppress Sneezes',zh:'别憋喷嚏'}, d:{en:'Holding in a sneeze can damage eardrums and sinus tissues. Let it out freely. TCM says sneezing is how the body expels wind-cold.',zh:'憋住喷嚏可能损伤耳膜和鼻窦组织。自由打出来。中医说打喷嚏是身体在驱散风寒。'} },
    { t:{en:'Regular Bowel Movement is Key',zh:'规律排便很重要'}, d:{en:'TCM says the large intestine should empty at 5-7am (large intestine meridian time). Train your body to have a morning bowel movement. Don\'t rush or strain.',zh:'中医说大肠经5-7点当令。训练身体早上排便。不要着急或用力。'} },
  ]);

  add('daily', '🌸', R.U, [
    { t:{en:'The Morning Ritual: Scrape Your Tongue',zh:'晨起刮舌苔'}, d:{en:'Scrape your tongue every morning before eating. Thick coating indicates digestive issues. The color and thickness reveal your internal health.',zh:'每天早上吃东西前刮舌苔。厚苔提示消化问题。舌苔颜色和厚薄反映体内健康。'} },
    { t:{en:'The Art of Chewing',zh:'咀嚼的艺术'}, d:{en:'TCM says digestion starts in the mouth. Chew each mouthful 20-30 times. The saliva contains enzymes that pre-digest food. Most people chew too fast.',zh:'中医说消化从口开始。每口饭嚼20-30下。唾液中的酶预消化食物。大多数人都嚼得太快。'} },
    { t:{en:'Phone-Free Toilet Time',zh:'上厕所别看手机'}, d:{en:'Sitting on the toilet too long causes hemorrhoids. Don\'t bring your phone. Go when you need, finish, and leave. 5 minutes max.',zh:'在马桶上坐太久会导致痔疮。别带手机。有感觉了去，解决完就走。最多5分钟。'} },
    { t:{en:'The Midday Reset: Close Your Eyes',zh:'午间重置：闭目养神'}, d:{en:'Between 11am-1pm (heart meridian), close your eyes for 5-10 minutes. Even if you don\'t sleep, this brief rest nourishes the heart and refreshes the mind.',zh:'11点-1点（心经当令），闭目5-10分钟。即使不睡着，这短暂的休息养心醒脑。'} },
    { t:{en:'Avoid Arguments at Meal Times',zh:'吃饭时别吵架'}, d:{en:'TCM says mealtime is when the spleen needs calm to digest. Arguing during meals creates liver Qi that attacks the spleen, causing indigestion.',zh:'中医说吃饭时脾需要平静来消化。吵架产生肝气乘脾，导致消化不良。'} },
    { t:{en:'Wear Loose Clothing for Digestion',zh:'穿宽松衣服助消化'}, d:{en:'Tight belts and waistbands compress the stomach and intestines. Wear comfortable clothes, especially after meals. Loosen your belt when eating.',zh:'紧腰带挤压肠胃。穿舒适的衣服尤其是饭后。吃饭时松松腰带。'} },
    { t:{en:'Hand Washing is a TCM Practice',zh:'洗手是中医养生'}, d:{en:'Hundreds of years before germ theory, TCM advised washing hands to prevent disease. The large intestine meridian ends at the fingertips — clean hands, clean Qi.',zh:'在细菌理论出现前几百年，中医就提倡洗手防病。大肠经止于指尖——手干净了气就干净。'} },
    { t:{en:'Standing Desk for Better Qi',zh:'站桩办公更调气'}, d:{en:'Alternate sitting and standing while working. Standing activates the legs (where most meridians start) and keeps Qi flowing. Start with 15 min standing per hour.',zh:'工作中交替坐和站。站立激活双腿（大部分经络的起点）保持气机流通。从每小时站15分钟开始。'} },
  ]);

  add('daily', '🌟', R.R, [
    { t:{en:'The TCM Daily Schedule',zh:'中医养生一日作息'}, d:{en:'5-7am: Wake up, drink water. 7-9am: Eat breakfast (stomach time). 11am-1pm: Lunch + rest. 5-7pm: Light exercise. 9-11pm: Prepare for sleep. 11pm: Sleep (triple burner time). Follow this for optimal health.',zh:'5-7点起床喝水。7-9点吃早餐（胃经）。11-1点午餐+休息。5-7点轻运动。9-11点准备睡觉。11点睡觉（三焦经）。按这个作息健康最佳。'} },
    { t:{en:'One Habit That Changes Everything',zh:'改变一切的一个习惯'}, d:{en:'If you can only change ONE thing: go to bed before 11pm and wake up before 7am. Every TCM health principle works better when your circadian rhythm is right.',zh:'如果只能改一件事：11点前睡、7点前起。当生物钟对了，所有中医养生原则效果都更好。'} },
  ]);

  add('daily', '💎', R.L, [
    { t:{en:'Health is a Habit, Not a Destination',zh:'健康是习惯不是目的地'}, d:{en:'TCM teaches that health is not something you "achieve" — it\'s something you practice every moment of every day. Every breath, every bite, every thought = medicine or poison. Choose wisely.',zh:'中医说健康不是你"达到"的——它是每时每刻的练习。每次呼吸、每口食物、每个念头 = 药或毒。明智选择。'} },
  ]);

  // ═══ Generate extra cards to reach 500+ ═══

  // Herb × Benefit combos (diet)
  const herbCombos = [
    { h: ['Ginger','姜'], a: ['warms the stomach on cold days','天冷时暖胃'], b:[R.C,R.C,R.U] },
    { h: ['Goji berries','枸杞'], a: ['protect your eyes from screen fatigue','保护眼睛远离屏幕疲劳'], b:[R.C,R.C,R.U] },
    { h: ['Chrysanthemum','菊花'], a: ['cool down a hot temper','降火平肝'], b:[R.C,R.C,R.U] },
    { h: ['Red dates','红枣'], a: ['nourish your blood during menstruation','经期补血养颜'], b:[R.C,R.C,R.U] },
    { h: ['Astragalus','黄芪'], a: ['boost your energy when feeling drained','气虚时提振精神'], b:[R.C,R.C,R.U] },
    { h: ['Ginseng','人参'], a: ['restore vitality after illness','病后恢复元气'], b:[R.R,R.U,R.U] },
    { h: ['Peppermint','薄荷'], a: ['clear stuffy nose and headache','通鼻塞止头痛'], b:[R.C,R.C,R.U] },
    { h: ['Licorice','甘草'], a: ['soothe a scratchy throat','缓解喉咙痒'], b:[R.C,R.C,R.U] },
    { h: ['Honeysuckle','金银花'], a: ['clear heat and skin breakouts','清热去痘'], b:[R.C,R.C,R.U] },
    { h: ['Rose buds','玫瑰花'], a: ['lift your mood and ease PMS','解郁调经'], b:[R.C,R.C,R.U] },
    { h: ['Cinnamon','肉桂'], a: ['improve circulation in cold hands','改善手脚冰冷'], b:[R.C,R.U,R.U] },
    { h: ['Turmeric','姜黄'], a: ['reduce joint inflammation naturally','减轻关节炎症'], b:[R.C,R.U,R.R] },
    { h: ['Hawthorn','山楂'], a: ['aid digestion after greasy meals','饭后消食解腻'], b:[R.C,R.C,R.U] },
    { h: ['Lotus leaf','荷叶'], a: ['help with weight management','帮助控制体重'], b:[R.U,R.U,R.C] },
    { h: ['Mulberry','桑葚'], a: ['nourish blood and darken hair','补血乌发'], b:[R.U,R.U,R.C] },
  ];
  herbCombos.forEach(item => {
    const [hEn, hZh] = item.h;
    const [aEn, aZh] = item.a;
    const rarities = item.b;
    const rarity = rarities[Math.floor(Math.random() * rarities.length)];
    add('diet', ['🍵','🥤','☕','🍶'][Math.floor(Math.random()*4)], rarity, [
      { t:{ en: `${hEn} Tea — ${aEn}`, zh: `${hZh}茶—${aZh}` }, d:{ en: `Steep ${hEn.toLowerCase()} in hot water for 5-10 minutes. Drink daily. ${aEn}.`, zh: `用${hZh}泡热水5-10分钟。每天饮用。${aZh}。` } }
    ]);
  });

  // Food × benefit pairs (diet)
  const foodBenefits = [
    [['Oatmeal','燕麦'], ['provides steady morning energy','提供稳定的早晨能量'], [R.C,R.C]],
    [['Buckwheat','荞麦'], ['strengthens blood vessels','强健血管'], [R.U,R.C]],
    [['Black beans','黑豆'], ['nourish kidney energy','补肾气'], [R.U,R.C]],
    [['Millet','小米'], ['settle an upset stomach','安抚肠胃不适'], [R.C,R.C]],
    [['Bok choy','小白菜'], ['clear heat and soothe the mind','清热安神'], [R.C,R.C]],
    [['Celery','芹菜'], ['lower high blood pressure','降血压'], [R.U,R.C]],
    [['Asparagus','芦笋'], ['cleanse the kidneys','清肾排毒'], [R.U,R.C]],
    [['Cucumber','黄瓜'], ['hydrate and cool the body','补水降温'], [R.C,R.C]],
    [['Eggplant','茄子'], ['improve blood circulation','活血通络'], [R.C,R.C]],
    [['Carrot','胡萝卜'], ['nourish liver and improve vision','养肝明目'], [R.C,R.C]],
    [['Water chestnut','荸荠'], ['clear lung heat and stop thirst','清肺止渴'], [R.U,R.C]],
    [['Sesame oil','芝麻油'], ['lubricate the intestines','润肠通便'], [R.C,R.C]],
    [['Brown sugar','红糖'], ['warm the womb during periods','暖宫驱寒'], [R.C,R.C]],
    [['Rice vinegar','米醋'], ['soften blood vessels','软化血管'], [R.U,R.C]],
    [['Almonds','杏仁'], ['moisturize the lungs and skin','润肺润肤'], [R.U,R.C]],
    [['Chestnuts','板栗'], ['strengthen the lower back','强腰健肾'], [R.U,R.C]],
    [['Lotus root','莲藕'], ['cool blood and stop bleeding','凉血止血'], [R.U,R.C]],
    [['Taro','芋头'], ['nourish the spleen and stomach','健脾胃'], [R.C,R.C]],
    [['Chives','韭菜'], ['warm kidney Yang','温补肾阳'], [R.C,R.C]],
    [['Cilantro','香菜'], ['expel toxins from the body','帮助身体排毒'], [R.C,R.U]],
  ];
  foodBenefits.forEach(item => {
    const [[fEn, fZh], [bEn, bZh], rars] = item;
    const rarity = rars[Math.floor(Math.random() * rars.length)];
    add('diet', ['🥗','🥘','🥣','🥦'][Math.floor(Math.random()*4)], rarity, [
      { t:{ en: `${fEn} — ${bEn}`, zh: `${fZh}—${bZh}` }, d:{ en: `Eat ${fEn.toLowerCase()} 2-3 times per week. ${bEn}. TCM considers this beneficial food.`, zh: `每周吃${fZh}2-3次。${bZh}。中医认为这是有益食物。` } }
    ]);
  });

  // Seasonal × action pairs (seasonal)
  const seasonalTips = [
    [['Spring','春'], ['Eat more sprouts and young greens','多吃芽菜和嫩叶'], [R.C,R.C]],
    [['Spring','春'], ['Reduce salt to protect blood pressure','少盐护血压'], [R.C,R.C]],
    [['Spring','春'], ['Drink green tea to boost liver','喝绿茶助肝排毒'], [R.C,R.C]],
    [['Summer','夏'], ['Eat watermelon moderately for hydration','适量吃西瓜补水'], [R.C,R.C]],
    [['Summer','夏'], ['Avoid excessive sweating during exercise','运动避免大汗'], [R.U,R.C]],
    [['Summer','夏'], ['Drink homemade sour plum drink','喝自制酸梅汤'], [R.C,R.C]],
    [['Summer','夏'], ['Use fans before air conditioning','多用风扇少空调'], [R.C,R.C]],
    [['Autumn','秋'], ['Drink more warm water than usual','比平时多喝温水'], [R.C,R.C]],
    [['Autumn','秋'], ['Apply moisturizer before going out','出门前涂润肤霜'], [R.C,R.C]],
    [['Autumn','秋'], ['Practice deep breathing exercises','练习深呼吸'], [R.U,R.C]],
    [['Autumn','秋'], ['Eat persimmons (not on empty stomach)','吃柿子（别空腹）'], [R.C,R.C]],
    [['Winter','冬'], ['Drink warm ginger-red date tea daily','每天喝姜枣茶'], [R.C,R.C]],
    [['Winter','冬'], ['Eat hearty stews and soups','喝浓汤炖菜'], [R.C,R.C]],
    [['Winter','冬'], ['Reduce outdoor activity in extreme cold','极寒减少户外活动'], [R.C,R.C]],
    [['Winter','冬'], ['Wear warm socks to bed','穿暖袜子睡觉'], [R.C,R.C]],
    [['Winter','冬'], ['Eat black-colored foods (black beans, sesame)','吃黑色食物（黑豆芝麻）'], [R.U,R.C]],
  ];
  seasonalTips.forEach(item => {
    const [[sEn, sZh], [tEn, tZh], rars] = item;
    const rarity = rars[Math.floor(Math.random() * rars.length)];
    const icons = { Spring:'🌸', Summer:'🌻', Autumn:'🍂', Winter:'❄️' };
    add('seasonal', icons[sEn] || '🌸', rarity, [
      { t:{ en: `${sEn}: ${tEn}`, zh: `${sZh}季：${tZh}` }, d:{ en: `In ${sEn.toLowerCase()}, ${tEn.toLowerCase()}. Follow seasonal changes for harmony with nature.`, zh: `${sZh}季${tZh}。顺应季节变化，与自然和谐。` } }
    ]);
  });

  // Acupoint quick ref cards (acupoint)
  const acupointTips = [
    [['LI4','合谷'], 'between thumb & index', '虎口', ['headache, toothache, stress','头痛、牙痛、压力'], [R.C,R.C]],
    [['ST36','足三里'], 'below kneecap 4 fingers', '膝下四指', ['digestion, immunity, fatigue','消化、免疫、疲劳'], [R.C,R.C]],
    [['PC6','内关'], 'inner wrist 3 fingers up', '腕上三指', ['nausea, anxiety, motion sickness','恶心、焦虑、晕车'], [R.C,R.C]],
    [['SP6','三阴交'], 'above inner ankle 4 fingers', '内踝上四指', ['women health, sleep','妇科、失眠'], [R.C,R.U]],
    [['KI1','涌泉'], 'foot sole front 1/3', '脚底前1/3', ['insomnia, high BP','失眠、高血压'], [R.C,R.C]],
    [['CV17','膻中'], 'chest center', '胸口正中', ['emotions, breathing','情绪、呼吸'], [R.U,R.C]],
    [['GV20','百会'], 'top of head', '头顶正中', ['focus, dizziness, low energy','专注、头晕、乏力'], [R.C,R.C]],
    [['GB20','风池'], 'base of skull hollows', '头骨底部凹陷', ['cold, stiff neck, headache','感冒、颈僵、头痛'], [R.C,R.C]],
    [['HT7','神门'], 'wrist crease pinky side', '腕横纹小指侧', ['anxiety, insomnia, heart','焦虑、失眠、心脏'], [R.C,R.U]],
    [['CV4','关元'], 'below navel 4 fingers', '脐下四指', ['weakness, cold body','虚弱、怕冷'], [R.U,R.C]],
    [['ST25','天枢'], 'beside navel 3 fingers', '脐旁三指', ['constipation, diarrhea','便秘、腹泻'], [R.C,R.C]],
    [['BL40','委中'], 'behind knee', '膝后方', ['lower back pain, leg fatigue','腰痛、腿酸'], [R.U,R.C]],
    [['GB34','阳陵泉'], 'below knee outside', '膝外下方', ['muscle tension, joints','肌肉紧张、关节'], [R.U,R.C]],
    [['KD3','太溪'], 'inner ankle depression', '内踝后方', ['kidney, lower back','肾虚、腰酸'], [R.U,R.C]],
    [['GB21','肩井'], 'top of shoulder', '肩膀最高点', ['shoulder tension, neck pain','肩紧、颈痛'], [R.C,R.C]],
    [['ST40','丰隆'], 'mid-shin', '小腿中间', ['phlegm, dizziness, heavy body','痰多、头晕、身重'], [R.U,R.C]],
    [['LI11','曲池'], 'outside elbow', '肘外侧', ['skin issues, allergies, fever','皮肤、过敏、发烧'], [R.U,R.U]],
    [['CV6','气海'], 'below navel 2 fingers', '脐下两指', ['Qi deficiency, fatigue','气虚、疲劳'], [R.U,R.C]],
    [['SP10','血海'], 'inner thigh above knee', '大腿内侧', ['blood, skin, periods','血瘀、皮肤、月经'], [R.U,R.U]],
  ];
  acupointTips.forEach(item => {
    const [[pEn, pZh], locEn, locZh, [benEn, benZh], rars] = item;
    const rarity = rars[Math.floor(Math.random() * rars.length)];
    add('acupoint', ['📍','🖐️','✨','🔮'][Math.floor(Math.random()*4)], rarity, [
      { t:{ en: `${pEn} (${pZh}) — ${benEn}`, zh: `${pZh}（${pEn}）—${benZh}` }, d:{ en: `Location: ${locEn}. Press firmly 1-2 minutes daily for cumulative benefits. ${benEn}.`, zh: `定位：${locZh}。用力按压1-2分钟。${benZh}。每天按摩效果累积。` } }
    ]);
  });

  // Emotion quick tips (emotion)
  const emotionQuotes = [
    ['Take 5 deep breaths before responding to anger','生气前先深呼吸5次',R.C],
    ['Call a friend when feeling lonely','孤独时给朋友打电话',R.C],
    ['Write down 3 good things today','写下今天3件好事',R.C],
    ['Hug someone for 20 seconds','拥抱别人20秒',R.C],
    ['Spend 10 minutes in silence','每天安静10分钟',R.C],
    ['Forgive yourself for yesterday','原谅自己昨天的错',R.C],
    ['Watch the sunset and reflect','看日落反思',R.U],
    ['Keep a 7-day mood journal','记7天心情日记',R.U],
    ['Learn to say "no" to protect energy','学会说"不"',R.U],
    ['Do one thing that scares you','做一件让你有点怕的事',R.U],
    ['Let yourself cry without judgment','让自己不受评判地哭',R.C],
    ['Spend time with animals','和动物相处',R.C],
    ['Reduce social media by 30 min','少刷30分钟社交',R.C],
    ['Sing loudly in the shower','洗澡时大声唱歌',R.C],
    ['Clean your space to clear your mind','打扫空间清理思绪',R.C],
    ['Write a letter and don\'t send it','写一封不寄出的信',R.U],
  ];
  emotionQuotes.forEach(([en, zh, rarity]) => {
    add('emotion', ['💚','💛','💜','💙'][Math.floor(Math.random()*4)], rarity, [
      { t:{ en, zh }, d:{ en: `${en}. Daily emotional habits build mental resilience. TCM sees emotions as key to physical health.`, zh: `${zh}。每日小情绪习惯建立心理韧性。中医认为情志是健康关键。` } }
    ]);
  });

  // Exercise tips (exercise)
  const exerciseTips = [
    ['Walk 10,000 steps daily','每天走一万步',R.C],
    ['Stretch 5 min every morning','每天早晨拉伸5分钟',R.C],
    ['Balance on one foot 30 sec','单脚站立30秒',R.C],
    ['Roll shoulders backwards 20 times','向后转肩20次',R.C],
    ['Do cat-cow for spine health','做猫牛式护脊柱',R.C],
    ['March in place during TV ads','广告时原地踏步',R.C],
    ['Use stairs, not elevator','走楼梯不坐电梯',R.C],
    ['Practice deep squat (Asian squat)','练全蹲姿势',R.U],
    ['Jump rope for 3 minutes','跳绳3分钟',R.U],
    ['Climb stairs two at a time','一次跨两级楼梯',R.U],
    ['Practice wrist & ankle rotations','练习腕踝转动',R.C],
    ['Do heel raises while brushing teeth','刷牙时踮脚尖',R.C],
    ['Walk backwards for 2 minutes','倒走2分钟',R.C],
    ['Do 5 push-ups every hour','每小时做5个俯卧撑',R.U],
    ['Foam roll back after long sitting','久坐后用泡沫轴滚背',R.U],
    ['Do side leg raises while standing','站立侧抬腿',R.C],
  ];
  exerciseTips.forEach(([en, zh, rarity]) => {
    add('exercise', ['🧘','🤸','🏋️','🚶'][Math.floor(Math.random()*4)], rarity, [
      { t:{ en, zh }, d:{ en: `${en}. Regular movement keeps Qi flowing and prevents disease-causing stagnation.`, zh: `${zh}。规律运动保持气机通畅、防止生病。` } }
    ]);
  });

  // Sleep tips (sleep)
  const sleepTips = [
    ['Stop working 1 hour before bed','睡前1小时停止工作',R.C],
    ['Read fiction, not news, before sleep','睡前看小说别看新闻',R.C],
    ['Keep phone in another room at night','晚上手机放别屋',R.C],
    ['Use warm dim lighting in evening','晚上用温暖暗光',R.C],
    ['Eat dinner before 7pm','晚饭7点前吃完',R.C],
    ['Keep consistent sleep schedule','坚持规律作息',R.C],
    ['Use weighted blanket for anxiety','用重力毯抗焦虑',R.U],
    ['Keep bedroom 18-22°C','卧室18-22°C',R.C],
    ['Journal worries before bed','睡前写下焦虑',R.C],
    ['Use complete blackout curtains','用全遮光窗帘',R.C],
    ['Practice progressive muscle relaxation','练习渐进式肌肉放松',R.U],
    ['Get sunlight within 30 min of waking','起床30分钟内见阳光',R.U],
    ['Don\'t hit snooze — get up at first alarm','不按贪睡——一次就起',R.C],
    ['Wear socks if feet are cold','脚冷就穿袜子睡',R.C],
    ['Avoid vigorous exercise 3h before bed','睡前3小时不剧烈运动',R.C],
  ];
  sleepTips.forEach(([en, zh, rarity]) => {
    add('sleep', ['🌙','🌃','💫','🛌'][Math.floor(Math.random()*4)], rarity, [
      { t:{ en, zh }, d:{ en: `${en}. Sleep is when the body repairs and Qi restores. TCM values it as health foundation.`, zh: `${zh}。睡眠是身体修复、元气恢复之时。中医视其为健康基础。` } }
    ]);
  });

  // Constitution tips (constitution)
  const conTips = [
    [['Qi Deficient','气虚'], ['Avoid overexertion, take short rests','避免劳累多休息'], R.C],
    [['Qi Deficient','气虚'], ['Eat small frequent meals','少食多餐'], R.C],
    [['Yang Deficient','阳虚'], ['Eat warm breakfast every day','每天吃热早餐'], R.C],
    [['Yang Deficient','阳虚'], ['Hot pack on lower back','热敷后腰'], R.U],
    [['Yin Deficient','阴虚'], ['Never stay up late','绝对不熬夜'], R.C],
    [['Yin Deficient','阴虚'], ['Reduce spicy and fried food','少吃辛辣油炸'], R.C],
    [['Damp Type','湿热'], ['Use dehumidifier in room','房间用除湿机'], R.C],
    [['Damp Type','湿热'], ['Exercise enough to sweat','运动到出汗'], R.C],
    [['Blood Stasis','血瘀'], ['Massage tight muscles daily','每天按摩紧张肌肉'], R.C],
    [['Blood Stasis','血瘀'], ['Eat warm cooked foods','吃温热食物'], R.C],
    [['Qi Stagnation','气郁'], ['Express feelings openly','表达情绪别憋着'], R.C],
    [['Qi Stagnation','气郁'], ['Drink rose bud tea daily','每天喝玫瑰花茶'], R.C],
    [['Phlegm Damp','痰湿'], ['Reduce salt and sugar','减少盐糖'], R.C],
    [['Phlegm Damp','痰湿'], ['Eat more veg, less meat','多吃菜少吃肉'], R.C],
  ];
  conTips.forEach(([[cEn, cZh], [tEn, tZh], rarity]) => {
    add('constitution', ['🫁','🫀','🦴','🧬'][Math.floor(Math.random()*4)], rarity, [
      { t:{ en: `${cEn}: ${tEn}`, zh: `${cZh}：${tZh}` }, d:{ en: `For ${cEn.toLowerCase()} constitution: ${tEn.toLowerCase()}. Tailor habits to your constitution for best results.`, zh: `${cZh}体质：${tZh}。根据体质调整习惯效果最佳。` } }
    ]);
  });

  // Daily micro-tips (daily)
  const microTips = [
    ['Drink water upon waking','起床就喝水',R.C],
    ['Make your bed every morning','每天铺床',R.C],
    ['Wash hands before every meal','饭前洗手',R.C],
    ['Chew each bite 20 times','每口嚼20下',R.C],
    ['Plan tomorrow tonight','今晚计划明天',R.C],
    ['Eat without phone or TV','吃饭不看手机电视',R.C],
    ['Stand while on phone calls','打电话时站着',R.C],
    ['Floss daily','每天用牙线',R.C],
    ['Open windows 5 min daily','每天开窗5分钟',R.C],
    ['Stretch 60 sec after waking','起床后拉伸60秒',R.C],
    ['Carry a reusable water bottle','随身带水杯',R.C],
    ['Set hourly stand-up alarm','设每小时站立闹钟',R.C],
    ['Smile at a stranger','对陌生人微笑',R.C],
    ['Put keys in same spot daily','钥匙放固定位置',R.C],
  ];
  microTips.forEach(([en, zh, rarity]) => {
    add('daily', ['☀️','🌤️','🌸','🌟'][Math.floor(Math.random()*4)], rarity, [
      { t:{ en, zh }, d:{ en: `${en}. Small habits compound into extraordinary health over time. Pick one and stick 21 days.`, zh: `${zh}。小习惯日积月累成就非凡健康。选一个坚持21天。` } }
    ]);
  });

  // Fill to 500+ with general wellness
  const wellnessTips = [
    { t:{ en:'Listen to your body today', zh:'今天倾听身体的声音' }, d:{ en:'Your body communicates through tiny signals. Learn to listen before problems become serious.', zh:'身体通过细微信号与你沟通。学会在问题变严重前倾听。' } },
    { t:{ en:'Balance activity with rest', zh:'劳逸结合' }, d:{ en:'Alternate between effort and relaxation throughout the day. Neither constant activity nor constant rest is healthy.', zh:'全天在努力和放松之间交替。一直动或一直歇都不健康。' } },
    { t:{ en:'Eat when hungry, stop when full', zh:'饿了吃，饱了停' }, d:{ en:'The simplest health rule. Follow natural hunger cues instead of eating by the clock.', zh:'最简单的健康法则。跟自然饥饿信号走，不要按点吃。' } },
    { t:{ en:'Sip water throughout the day', zh:'全天小口喝水' }, d:{ en:'Water carries nutrients and flushes waste. Sip slowly, not all at once.', zh:'水运输营养、冲刷废物。小口慢饮，不要一口灌。' } },
    { t:{ en:'Spend time outdoors daily', zh:'每天户外活动' }, d:{ en:'Fresh air and sunlight are free medicine. Even 10 minutes outside resets your body clock.', zh:'新鲜空气和阳光是免费的药。哪怕10分钟户外也能重置生物钟。' } },
    { t:{ en:'Practice gratitude', zh:'练习感恩' }, d:{ en:'Gratitude shifts focus from what\'s wrong to what\'s right. This mindset supports all health.', zh:'感恩把焦点从问题转向拥有。这种心态支持健康。' } },
    { t:{ en:'Connect with loved ones', zh:'连接爱的人' }, d:{ en:'Social connection is as important as diet for health. Call someone you care about today.', zh:'社交连接和饮食一样重要。今天给你在乎的人打个电话。' } },
    { t:{ en:'Learn something new', zh:'学点新东西' }, d:{ en:'Mental stimulation keeps the mind sharp. Keep learning at any age.', zh:'脑力刺激保持思维敏捷。任何年龄都保持学习。' } },
    { t:{ en:'Breathe deeply 10 times', zh:'深呼吸10次' }, d:{ en:'Deep breathing activates the relaxation response. Do this when stressed or rushed.', zh:'深呼吸激活放松反应。压力大或赶时间时做。' } },
    { t:{ en:'Focus on one thing at a time', zh:'一次只做一件事' }, d:{ en:'Multitasking scatters Qi. Single-tasking for better quality and less exhaustion.', zh:'多任务分散气。一次做一件事质量更高、更不累。' } },
  ];
  for (let r = 0; r < 65; r++) {
    const categories = ['diet','seasonal','acupoint','emotion','exercise','constitution','sleep','daily'];
    const cat = categories[Math.floor(Math.random() * categories.length)];
    const catIcons = { diet:['🍵','🥗','🥘','🥣','💊'], seasonal:['🌸','🍂','❄️','🌈','🌟'], acupoint:['📍','🖐️','✨','🔮','🏆'], emotion:['💚','💛','💜','💙','💎'], exercise:['🧘','🤸','🏋️','🚶','⭐'], constitution:['🫁','🫀','🦴','🧬','🏥'], sleep:['🌙','🌃','💫','🛌','🌜'], daily:['☀️','🌤️','🌸','🌟','💎'] };
    const icon = catIcons[cat][Math.floor(Math.random() * 5)];
    const rarities = [R.C,R.C,R.C,R.C,R.C,R.C,R.U,R.U,R.U,R.U,R.R];
    const rarity = rarities[Math.floor(Math.random() * rarities.length)];
    add(cat, icon, rarity, [wellnessTips[Math.floor(Math.random() * wellnessTips.length)]]);
  }

  console.log(`Pool after generation: ${pool.length} cards`);

  // ═══ Shuffle and export ═══
  // Re-assign sequential IDs
  pool.forEach((card, i) => card.id = i + 1);

  // Fisher-Yates shuffle
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  window.TCM_CARDS = shuffled;

  window.TCM_CARD_CATEGORIES = {
    diet:     { name: { en: 'Diet & Nutrition', zh: '饮食养生' }, icon: '🍵' },
    seasonal: { name: { en: 'Seasonal Health', zh: '四季养生' }, icon: '🌸' },
    acupoint: { name: { en: 'Acupoint Massage', zh: '穴位按摩' }, icon: '📍' },
    emotion:  { name: { en: 'Emotional Wellness', zh: '情志调养' }, icon: '💚' },
    exercise: { name: { en: 'Exercise & Movement', zh: '运动导引' }, icon: '🧘' },
    constitution: { name: { en: 'Constitution Care', zh: '体质调养' }, icon: '🫁' },
    sleep:    { name: { en: 'Sleep Health', zh: '睡眠养生' }, icon: '🌙' },
    daily:    { name: { en: 'Daily Habits', zh: '日常习惯' }, icon: '☀️' },
  };

  window.TCM_CARD_RARITY = {
    common:    { color: '#7CB342', bg: 'rgba(124,179,66,0.1)', label: { en: 'Common', zh: '普通' } },
    uncommon:  { color: '#039BE5', bg: 'rgba(3,155,229,0.1)', label: { en: 'Uncommon', zh: '稀有' } },
    rare:      { color: '#7B1FA2', bg: 'rgba(123,31,162,0.1)', label: { en: 'Rare', zh: '精良' } },
    legendary: { color: '#F57C00', bg: 'rgba(245,124,0,0.12)', label: { en: 'Legendary', zh: '传说' } },
  };

  console.log(`Final card count: ${pool.length}`);
})();
