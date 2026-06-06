// ═══════════════════════════════════════════════════════
// 中医时辰养生闹钟数据
// 12时辰 × 21证型个性化映射
// ═══════════════════════════════════════════════════════

const TCM_ALARMS = {

  // ─── 时辰列表 ───
  timeSlots: [
    {
      id: 'maoshi',
      period: '卯时',
      timeRange: { zh: '05:00 — 07:00', en: '05:00 — 07:00' },
      meridian: { zh: '大肠经', en: 'Large Intestine' },
      icon: '🌅',
      defaultEnabled: true,

      // 通用建议
      general: {
        zh: '起床 · 喝 300ml 温水（可加少许盐），开窗通风，轻揉腹部促进排便',
        en: 'Wake up · Drink 300ml warm water (add a pinch of salt), open windows, gently massage abdomen'
      },

      // 个性化建议（会员专属）
      personalized: {
        pi_yang_xu:   { zh: '晨起喝一杯生姜红糖水（生姜3片+红糖1勺）温阳散寒', en: 'Drink ginger brown sugar water (3 slices ginger + 1 spoon brown sugar) to warm Yang' },
        pi_xu_shi_sheng: { zh: '晨起喝温水，加一小片陈皮理气化湿', en: 'Add a small piece of dried tangerine peel to warm water to resolve dampness' },
        wei_yin_xu:   { zh: '空腹喝一小杯温蜂蜜水润胃养阴', en: 'Drink a small cup of warm honey water to nourish stomach Yin' },
        wei_huo_kang_sheng: { zh: '晨起喝温的淡盐水，不要喝蜂蜜水', en: 'Drink warm light salt water, avoid honey water' },
        fei_qi_xu:    { zh: '晨起做5分钟腹式呼吸再下床，喝黄芪水', en: 'Do 5 min diaphragmatic breathing before getting up, drink astragalus water' },
        fei_yin_xu:   { zh: '喝温的麦冬百合水润肺，避免开窗吹冷风', en: 'Drink warm liriope-lily water, avoid cold wind from windows' },
      }
    },

    {
      id: 'chenshi',
      period: '辰时',
      timeRange: { zh: '07:00 — 09:00', en: '07:00 — 09:00' },
      meridian: { zh: '胃经', en: 'Stomach' },
      icon: '🍚',
      defaultEnabled: true,

      general: {
        zh: '吃温热早餐 · 胃经当令，早餐要吃饱吃好，推荐小米粥、山药、包子',
        en: 'Eat a warm breakfast · Stomach meridian active, eat well — millet porridge, Chinese yam, steamed buns'
      },

      personalized: {
        pi_qi_xu:     { zh: '早餐吃小米山药粥 + 一个煮鸡蛋，补脾益气', en: 'Millet yam porridge + boiled egg to tonify spleen Qi' },
        pi_yang_xu:   { zh: '早餐吃热的小米南瓜粥 + 姜丝，忌牛奶酸奶', en: 'Warm millet pumpkin porridge + ginger shreds, avoid cold milk/yogurt' },
        pi_xu_qi_xian:{ zh: '早餐吃黄芪小米粥（黄芪10g煮水熬粥）升提中气', en: 'Astragalus millet porridge (10g astragalus boiled into porridge) to lift Qi' },
        wei_yin_xu:   { zh: '早餐吃银耳小米粥 + 蒸山药，忌干硬食物', en: 'Tremella millet porridge + steamed yam, avoid dry hard foods' },
        wei_huo_kang_sheng: { zh: '早餐吃绿豆粥 + 清淡小菜，忌油炸面食', en: 'Mung bean porridge + light pickles, avoid fried breads' },
        fei_qi_xu:    { zh: '早餐加一碗鸡汤面（加黄芪），补肺固表', en: 'Add astragalus chicken noodle soup to tonify Lung Qi' },
        pi_xu_shi_sheng: { zh: '早餐吃薏米芡实粥，忌牛奶、酸奶等生冷', en: 'Pearl barley gorgon fruit porridge, avoid cold dairy' },
        gan_qi_yu_jie:{ zh: '早餐喝一杯玫瑰花茶，疏肝解郁开启好心情', en: 'Drink rose tea with breakfast to soothe Liver Qi stagnation' },
      }
    },

    {
      id: 'sishi',
      period: '巳时',
      timeRange: { zh: '09:00 — 11:00', en: '09:00 — 11:00' },
      meridian: { zh: '脾经', en: 'Spleen' },
      icon: '🍵',
      defaultEnabled: true,

      general: {
        zh: '工作效率高 · 每45分钟起身活动，喝养生茶，避免久坐伤脾',
        en: 'Peak work efficiency · Stand every 45 min, drink herbal tea, avoid prolonged sitting'
      },

      personalized: {
        pi_qi_xu:     { zh: '喝黄芪红枣茶（黄芪10g+红枣3枚泡水），补中益气', en: 'Astragalus red date tea (10g astragalus + 3 dates) to tonify middle Qi' },
        pi_yang_xu:   { zh: '喝姜枣茶（生姜3片+红枣3枚），温脾散寒', en: 'Ginger date tea (3 slices ginger + 3 dates) to warm Spleen' },
        pi_xu_shi_sheng: { zh: '喝薏米陈皮茶（炒薏米10g+陈皮3g），健脾祛湿', en: 'Pearl barley tangerine peel tea to strengthen Spleen and resolve dampness' },
        pi_xu_qi_xian:{ zh: '喝黄芪升麻茶（黄芪10g+升麻3g），升提阳气', en: 'Astragalus cimicifuga tea to lift Spleen Qi' },
        pi_bu_tong_xue:{ zh: '喝桂圆红枣茶（桂圆5颗+红枣3枚），补气摄血', en: 'Longan red date tea to tonify Qi and control blood' },
        pi_xu_shi_sheng: { zh: '喝陈皮茯苓茶（陈皮3g+茯苓10g），理气化湿', en: 'Tangerine peel poria tea to regulate Qi and resolve dampness' },
        wei_yin_xu:   { zh: '喝石斛麦冬茶（石斛5g+麦冬5g），养胃生津', en: 'Dendrobium liriope tea to nourish Stomach and generate fluids' },
        wei_huo_kang_sheng: { zh: '喝菊花金银花茶清胃火，顺时针揉腹助消化', en: 'Chrysanthemum honeysuckle tea to clear Stomach fire, clockwise abdomen rub' },
        fei_qi_xu:    { zh: '做腹式呼吸5分钟：鼻吸鼓腹→口呼收腹，培土生金', en: '5 min diaphragmatic breathing: inhale belly out → exhale belly in' },
        fei_yin_xu:   { zh: '喝麦冬百合茶（麦冬5g+百合10g），滋阴润肺', en: 'Liriope lily tea to nourish Lung Yin' },
        gan_qi_yu_jie:{ zh: '喝玫瑰佛手茶（玫瑰花5朵+佛手3g），疏肝理气', en: 'Rose bergamot tea to soothe Liver and regulate Qi' },
        gan_xue_xu:   { zh: '喝枸杞桑葚茶（枸杞15g+桑葚10g），养肝血、明目', en: 'Goji mulberry tea to nourish Liver blood and brighten eyes' },
        xin_qi_xu:    { zh: '喝人参红枣茶（人参片2g+红枣3枚），大补心气', en: 'Ginseng red date tea to greatly tonify Heart Qi' },
        xin_xue_xu:   { zh: '喝桂圆红枣枸杞茶，养心血、安心神', en: 'Longan date goji tea to nourish Heart blood and calm spirit' },
        xin_yin_xu:   { zh: '喝百合麦冬茶安神，闭目养神5分钟', en: 'Lily liriope tea to calm spirit, close eyes and rest 5 min' },
        xin_huo_kang_sheng: { zh: '喝淡竹叶莲子心茶清心火，按揉内关穴', en: 'Bamboo leaf lotus plumule tea to clear Heart fire, massage Neiguan' },
      }
    },

    {
      id: 'wushi',
      period: '午时',
      timeRange: { zh: '11:00 — 13:00', en: '11:00 — 13:00' },
      meridian: { zh: '心经', en: 'Heart' },
      icon: '😴',
      defaultEnabled: true,

      general: {
        zh: '午餐七分饱 · 午睡15-30分钟（养心），饭后散步10分钟',
        en: 'Lunch at 70% fullness · Nap 15-30 min (nourishes Heart), walk 10 min after lunch'
      },

      personalized: {
        pi_qi_xu:     { zh: '午餐主食吃米饭/馒头，搭配温性菜，饭后小睡养脾', en: 'Rice/steamed buns with warm dishes, short nap after to nourish Spleen' },
        pi_yang_xu:   { zh: '午餐吃羊肉汤面或牛肉生姜煲，忌生冷', en: 'Lamb noodle soup or beef ginger pot, avoid cold foods' },
        pi_xu_shi_sheng: { zh: '午餐清淡少油，餐后喝一小杯普洱茶助化湿', en: 'Light low-oil lunch, small cup of Pu\'er tea after to resolve dampness' },
        wei_yin_xu:   { zh: '午餐喝点汤（山药排骨汤），饭后不要立刻躺下', en: 'Drink soup (yam rib soup), don\'t lie down immediately after' },
        wei_huo_kang_sheng: { zh: '午餐吃苦瓜炒蛋 + 绿豆汤清胃火', en: 'Bitter melon scrambled eggs + mung bean soup to clear Stomach fire' },
        xin_qi_xu:    { zh: '午餐吃桂圆红枣蒸瘦肉，午睡30分钟养心神', en: 'Steamed lean pork with longan dates, 30 min nap to nourish Heart Qi' },
        xin_xue_xu:   { zh: '午餐吃菠菜猪肝汤或红苋菜补心血', en: 'Spinach pork liver soup or red amaranth to tonify Heart blood' },
        xin_yin_xu:   { zh: '午餐后喝百合莲子汤，午睡20分钟降心火', en: 'Lily lotus seed soup after lunch, 20 min nap to reduce Heart fire' },
        xin_huo_kang_sheng: { zh: '午餐吃苦瓜、黄瓜等清淡食材，忌辣忌酒', en: 'Bitter melon, cucumber and light foods, avoid spicy and alcohol' },
        fei_qi_xu:    { zh: '午餐后散步晒太阳15分钟，增强卫气', en: 'Walk in the sun 15 min after lunch to strengthen defensive Qi' },
        gan_qi_yu_jie:{ zh: '午餐后散步10分钟疏肝，不要闷坐', en: 'Walk 10 min after lunch to soothe Liver, don\'t sit brooding' },
        gan_huo_shang_yan: { zh: '午餐吃芹菜炒百合 + 菊花茶，清肝明目', en: 'Celery stir-fried lily + chrysanthemum tea to clear Liver fire' },
        gan_xue_xu:   { zh: '午餐吃枸杞猪肝汤补肝血，闭眼休息10分钟', en: 'Goji pork liver soup to nourish Liver blood, close eyes to rest 10 min' },
        shen_yin_xu:  { zh: '午餐吃黑豆排骨汤，饭后小睡养阴', en: 'Black bean rib soup, short nap after to nourish Yin' },
      }
    },

    {
      id: 'weishi',
      period: '未时',
      timeRange: { zh: '13:00 — 15:00', en: '13:00 — 15:00' },
      meridian: { zh: '小肠经', en: 'Small Intestine' },
      icon: '🏃',
      defaultEnabled: true,

      general: {
        zh: '最佳运动时间 · 练五禽戏、八段锦、太极拳，微微出汗为度',
        en: 'Best exercise time · Practice Five Animals Qigong, Baduanjin, Tai Chi — mild sweat is ideal'
      },

      personalized: {
        pi_qi_xu:     { zh: '练八段锦之「调理脾胃须单举」，左右各做8次', en: 'Baduanjin "Regulate Spleen & Stomach" movement, 8 reps each side' },
        pi_yang_xu:   { zh: '练五禽戏之熊戏（健脾温阳）+ 艾灸足三里', en: 'Bear play of Five Animals (strengthen Spleen) + moxa at ST36' },
        pi_xu_shi_sheng: { zh: '快步走30分钟至微微出汗，助脾运化湿气', en: 'Brisk walk 30 min to mild sweat, helps Spleen transform dampness' },
        fei_qi_xu:    { zh: '练五禽戏之鸟戏（展翅扩胸）+ 腹式呼吸10次', en: 'Bird play of Five Animals (wing spreading) + 10 diaphragmatic breaths' },
        fei_yin_xu:   { zh: '练八段锦之「左右开弓似射雕」，舒展肺经', en: 'Baduanjin "Draw Bow Like Shooting Eagle" to stretch Lung meridian' },
        gan_qi_yu_jie:{ zh: '练五禽戏之虎戏（疏肝理气最佳）+ 快步走', en: 'Tiger play of Five Animals (best for Liver) + brisk walking' },
        gan_huo_shang_yan: { zh: '练五禽戏之鹿戏（舒筋活络）+ 推太冲100次', en: 'Deer play of Five Animals (stretch sinews) + push Taichong 100 times' },
        gan_xue_xu:   { zh: '练五禽戏之鹿戏养肝血，避免剧烈出汗', en: 'Deer play of Five Animals to nourish Liver blood, avoid heavy sweating' },
        xin_xue_xu:   { zh: '练八段锦之「摇头摆尾去心火」，动作徐缓', en: 'Baduanjin "Shake Head & Wag Tail" to clear Heart fire, slow movements' },
        xin_yin_xu:   { zh: '练习太极拳起势+云手，心率保持在120以下', en: 'Tai Chi Opening + Cloud Hands, keep heart rate under 120' },
        shen_yang_xu: { zh: '练五禽戏之熊戏固肾 + 搓腰眼100次', en: 'Bear play of Five Animals (fortify Kidney) + rub lower back 100 times' },
        shen_yin_xu:  { zh: '练八段锦之「两手攀足固肾腰」，动作柔和', en: 'Baduanjin "Hold Feet to Fortify Kidneys", gentle movements' },
        gan_yin_xu:   { zh: '练太极拳慢动作，避免剧烈运动耗阴', en: 'Slow Tai Chi movements, avoid intense exercise that depletes Yin' },
      }
    },

    {
      id: 'shenshi',
      period: '申时',
      timeRange: { zh: '15:00 — 17:00', en: '15:00 — 17:00' },
      meridian: { zh: '膀胱经', en: 'Urinary Bladder' },
      icon: '💧',
      defaultEnabled: true,

      general: {
        zh: '饮水排毒 · 多喝温水（少量多次），可吃适量水果，忌憋尿',
        en: 'Hydrate & detox · Drink warm water (small amounts frequently), eat moderate fruit, don\'t hold urine'
      },

      personalized: {
        pi_xu_shi_sheng: { zh: '喝冬瓜皮薏米水（冬瓜皮10g+生薏米15g煮水）加强利湿', en: 'Winter melon peel barley water to enhance dampness draining' },
        wei_huo_kang_sheng: { zh: '喝绿豆汤或吃一根黄瓜，清热利尿', en: 'Mung bean soup or cucumber to clear heat and promote urination' },
        fei_yin_xu:   { zh: '吃一个梨或荸荠，喝麦冬茶润肺生津', en: 'Eat a pear or water chestnut, drink liriope tea to moisten Lung' },
        shen_yang_xu: { zh: '喝核桃桂圆水 + 按揉腰部膀胱经（搓热为止）', en: 'Walnut longan drink + rub lower back Bladder meridian until warm' },
        shen_yin_xu:  { zh: '喝桑葚枸杞茶（桑葚15g+枸杞10g），滋阴补肾', en: 'Mulberry goji tea (15g mulberry + 10g goji) to nourish Kidney Yin' },
        shen_jing_kui_sun: { zh: '喝核桃黑芝麻糊（2勺冲水），补肾填精', en: 'Walnut black sesame paste (2 spoons with water) to tonify Kidney essence' },
        xin_huo_kang_sheng: { zh: '喝淡竹叶茶 + 按揉小海穴（肘内侧），清心导热', en: 'Bamboo leaf tea + massage Xiaohai point to clear Heart heat' },
        gan_huo_shang_yan: { zh: '喝菊花决明子茶（菊花10g+决明子15g）清肝明目', en: 'Chrysanthemum cassia seed tea to clear Liver and brighten eyes' },
        pi_qi_xu:     { zh: '吃几颗红枣或一小把花生，补充能量', en: 'Eat a few red dates or a handful of peanuts for energy' },
      }
    },

    {
      id: 'youshi',
      period: '酉时',
      timeRange: { zh: '17:00 — 19:00', en: '17:00 — 19:00' },
      meridian: { zh: '肾经', en: 'Kidney' },
      icon: '🦶',
      defaultEnabled: true,

      general: {
        zh: '清淡晚餐 · 温水泡脚（15-20分钟），轻按涌泉穴',
        en: 'Light dinner · Warm foot bath (15-20 min), gently press Yongquan point'
      },

      personalized: {
        shen_yang_xu: { zh: '泡脚加艾叶30g + 花椒10g，按揉涌泉+太溪各3分钟', en: 'Foot bath with mugwort 30g + Sichuan pepper 10g, press Yongquan + Taixi 3 min each' },
        shen_yin_xu:  { zh: '温水泡脚（40°C），按太溪穴3分钟，晚餐吃黑豆黑芝麻', en: 'Warm foot bath (40°C), press Taixi 3 min, dinner with black beans and sesame' },
        shen_jing_kui_sun: { zh: '泡脚加盐15g，按揉太溪+复溜各3分钟，晚餐吃核桃炖蛋', en: 'Foot bath with 15g salt, press Taixi + Fuliu 3 min each, walnut steamed egg for dinner' },
        pi_yang_xu:   { zh: '热水泡脚（可加生姜5片）至微汗，搓热腰部', en: 'Hot foot bath with 5 slices ginger until mild sweat, rub lower back warm' },
        pi_xu_shi_sheng: { zh: '晚餐清淡少盐，忌油腻、甜食加重湿气', en: 'Light low-salt dinner, avoid greasy and sweet foods that worsen dampness' },
        wei_yin_xu:   { zh: '晚餐吃银耳羹或山药粥养胃阴，忌干硬', en: 'Tremella soup or yam porridge to nourish Stomach Yin, avoid dry hard foods' },
        gan_xue_xu:   { zh: '晚餐吃猪肝菠菜汤或蒸桑葚，按揉太冲3分钟', en: 'Pork liver spinach soup or steamed mulberry, press Taichong 3 min' },
        xin_xue_xu:   { zh: '晚餐吃桂圆红枣蒸蛋，按神门穴安神', en: 'Longan date steamed egg, press Shenmen to calm spirit' },
        fei_qi_xu:    { zh: '泡脚后按揉太渊穴2分钟，补肺气', en: 'After foot bath, press Taiyuan 2 min to tonify Lung Qi' },
      }
    },

    {
      id: 'xushi',
      period: '戌时',
      timeRange: { zh: '19:00 — 21:00', en: '19:00 — 21:00' },
      meridian: { zh: '心包经', en: 'Pericardium' },
      icon: '🚶',
      defaultEnabled: true,

      general: {
        zh: '舒缓放松 · 散步、听轻音乐、按摩内关穴，避免剧烈运动',
        en: 'Relax · Walk, listen to calming music, massage Neiguan point, avoid intense activity'
      },

      personalized: {
        xin_qi_xu:    { zh: '按揉内关+膻中各3分钟，喝参须红枣茶安定心神', en: 'Press Neiguan + Danzhong 3 min each, drink ginseng root date tea to calm Heart' },
        xin_xue_xu:   { zh: '按揉神门+内关（各3分钟），喝酸枣仁百合茶助眠', en: 'Press Shenmen + Neiguan 3 min each, drink sour jujube lily tea for sleep' },
        xin_yin_xu:   { zh: '听轻音乐、冥想15分钟，按内关+神门降心火', en: 'Listen to soft music, meditate 15 min, press Neiguan + Shenmen to reduce Heart fire' },
        xin_huo_kang_sheng: { zh: '按揉少府+大陵（各2分钟），喝莲子心茶', en: 'Press Shaofu + Daling 2 min each, drink lotus plumule tea' },
        gan_qi_yu_jie:{ zh: '散步30分钟+深呼吸，按太冲+合谷各3分钟疏肝', en: 'Walk 30 min + deep breathing, press Taichong + Hegu 3 min each to soothe Liver' },
        gan_huo_shang_yan: { zh: '推太冲至行间100次（方向：太冲→行间），听舒缓音乐', en: 'Push from Taichong to Xingjian 100 times, listen to calming music' },
        gan_xue_xu:   { zh: '热敷眼睛10分钟 + 按揉肝俞穴，减少屏幕时间', en: 'Warm compress eyes 10 min + press Liver Shu point, reduce screen time' },
        fei_qi_xu:    { zh: '做腹式呼吸10分钟：吸鼓呼收，不要走太快', en: '10 min diaphragmatic breathing: inhale belly out, exhale belly in, walk slowly' },
        fei_yin_xu:   { zh: '喝百合麦冬水，用加湿器保持房间湿润', en: 'Drink lily liriope water, use humidifier to keep room moist' },
        shen_yang_xu: { zh: '泡脚后搓热腰部（命门+肾俞），早休息', en: 'After foot bath, rub lower back warm (Mingmen + Shenshu), rest early' },
        pi_xu_shi_sheng: { zh: '饭后散步30分钟助消化，不要立即坐下躺', en: 'Walk 30 min after dinner to aid digestion, don\'t sit or lie down immediately' },
      }
    },

    {
      id: 'haishi',
      period: '亥时',
      timeRange: { zh: '21:00 — 22:30', en: '21:00 — 22:30' },
      meridian: { zh: '三焦经', en: 'Triple Burner' },
      icon: '🌙',
      defaultEnabled: true,

      general: {
        zh: '准备入睡 · 放下手机，深呼吸10次，喝一小杯温水，调暗灯光',
        en: 'Prepare for sleep · Put down phone, 10 deep breaths, small cup of warm water, dim the lights'
      },

      personalized: {
        xin_xue_xu:   { zh: '喝酸枣仁汤（炒酸枣仁15g煮水），按神门+三阴交助眠', en: 'Drink sour jujube seed tea, press Shenmen + Sanyinjiao for sleep' },
        xin_yin_xu:   { zh: '冥想10分钟 + 百合莲子羹，按少府穴清心除烦', en: '10 min meditation + lily lotus seed soup, press Shaofu to clear Heart' },
        xin_huo_kang_sheng: { zh: '按揉涌泉穴（引火下行）100次，忌看手机', en: 'Press Yongquan (guide fire downward) 100 times, avoid phone' },
        gan_qi_yu_jie:{ zh: '听轻音乐或白噪音，按太冲+行间各2分钟疏肝助眠', en: 'Listen to soft music or white noise, press Taichong + Xingjian 2 min each' },
        gan_huo_shang_yan: { zh: '按揉太冲+风池各3分钟，忌睡前争论或回想不愉快', en: 'Press Taichong + Fengchi 3 min each, avoid arguments or negative thoughts' },
        gan_xue_xu:   { zh: '闭目养神养肝血，热敷眼睛5分钟', en: 'Close eyes to nourish Liver blood, warm compress eyes 5 min' },
        gan_yin_xu:   { zh: '喝桑葚枸杞水，按太溪穴（滋阴）3分钟', en: 'Drink mulberry goji water, press Taixi 3 min to nourish Yin' },
        shen_yin_xu:  { zh: '温水泡脚（勿太热），按太溪+复溜各3分钟', en: 'Warm foot bath (not too hot), press Taixi + Fuliu 3 min each' },
        shen_jing_kui_sun: { zh: '睡前按关元+命门各3分钟（温补），忌房事', en: 'Press Guanyuan + Mingmen 3 min each (warm tonify), avoid intercourse' },
        xin_qi_xu:    { zh: '睡前按膻中+内关各2分钟，缓缓深呼吸10次', en: 'Press Danzhong + Neiguan 2 min each, 10 slow deep breaths' },
        pi_xu_shi_sheng: { zh: '睡前顺时针揉腹50次助运化，忌夜宵', en: 'Clockwise abdomen rub 50 times to aid digestion, avoid late-night snack' },
        xin_xue_xu:   { zh: '睡前喝一小杯温牛奶（或桂圆水）+ 按神门', en: 'Small cup warm milk (or longan water) + press Shenmen before bed' },
      }
    },

    {
      id: 'zishi',
      period: '子时',
      timeRange: { zh: '23:00 — 01:00', en: '23:00 — 01:00' },
      meridian: { zh: '胆经', en: 'Gallbladder' },
      icon: '💤',
      defaultEnabled: true,

      general: {
        zh: '必须已入睡 · 胆经当令，深度睡眠养胆气，忌熬夜',
        en: 'Must be asleep · Gallbladder meridian active, deep sleep nourishes Gallbladder Qi, no staying up late'
      },

      personalized: {
        gan_qi_yu_jie:{ zh: '胆经当令——务必已入睡！熬夜加重肝郁，明天早起散步疏肝', en: 'Must sleep! Staying up worsens Liver stagnation, wake early for a walk tomorrow' },
        gan_huo_shang_yan: { zh: '子时前必须入睡！熬夜上火，明晨喝菊花茶降火', en: 'Sleep before Zishi! Staying up stokes fire, drink chrysanthemum tea tomorrow morning' },
        gan_xue_xu:   { zh: '肝血在子时收藏——务必23点前入睡，错过等于透支', en: 'Liver blood stores at Zishi — must sleep before 11 PM, or you\'re depleting reserves' },
        gan_yin_xu:   { zh: '23点前入睡养肝阴，熬夜会加重头晕目眩', en: 'Sleep before 11 PM to nourish Liver Yin, staying up worsens dizziness' },
        xin_yin_xu:   { zh: '子时需深睡养阴，如失眠心烦躁可按内关+涌泉', en: 'Deep sleep needed to nourish Yin, if insomnia press Neiguan + Yongquan' },
        xin_huo_kang_sheng: { zh: '忌熬夜！心火旺需早睡，睡不着按涌泉引火下行', en: 'No staying up! Heart fire needs early sleep, press Yongquan to guide fire down' },
        shen_yin_xu:  { zh: '子时深睡养肾阴，熬夜消耗肾精——这是最重要的养生习惯', en: 'Deep sleep at Zishi nourishes Kidney Yin — the most important health habit' },
        pi_xu_shi_sheng: { zh: '忌夜宵+熬夜！脾虚湿盛更需要规律作息', en: 'No late meals or staying up! Spleen dampness needs regular sleep most' },
      }
    },

    {
      id: 'choushi',
      period: '丑时',
      timeRange: { zh: '01:00 — 03:00', en: '01:00 — 03:00' },
      meridian: { zh: '肝经', en: 'Liver' },
      icon: '💤',
      defaultEnabled: false,

      general: {
        zh: '深睡阶段 · 肝经当令，肝藏血、解毒排毒，务必处于深睡中',
        en: 'Deep sleep phase · Liver meridian active — Liver stores blood and detoxifies, must be in deep sleep'
      },

      personalized: {
        gan_xue_xu:   { zh: '肝血正在回藏——被打扰醒来是肝血不足的信号，要调整作息', en: 'Liver blood is returning — waking up at this time signals Liver blood deficiency' },
        gan_yin_xu:   { zh: '丑时易醒说明肝阴不足，可白天按太溪、三阴交调理', en: 'Waking at this hour indicates Liver Yin deficiency, massage Taixi and Sanyinjiao during day' },
        gan_huo_shang_yan: { zh: '丑时易醒+多梦提示肝火旺，白天忌怒、喝菊花决明子茶', en: 'Waking + vivid dreams at this hour indicates Liver fire, avoid anger, drink chrysanthemum tea' },
        gan_qi_yu_jie:{ zh: '丑时1-3点醒伴叹息提示肝郁，白天多按太冲+散步', en: 'Waking with sighing indicates Liver stagnation, press Taichong + walk during day' },
        shen_yin_xu:  { zh: '如果夜间盗汗醒，是肾阴虚的典型表现，需要滋补肾阴', en: 'Night sweats waking at this hour is classic Kidney Yin deficiency, nourish Kidney Yin' },
      }
    },

    {
      id: 'yinshi',
      period: '寅时',
      timeRange: { zh: '03:00 — 05:00', en: '03:00 — 05:00' },
      meridian: { zh: '肺经', en: 'Lung' },
      icon: '💤',
      defaultEnabled: false,

      general: {
        zh: '深睡阶段 · 肺经当令，肺朝百脉、宣发肃降，忌早起运动',
        en: 'Deep sleep phase · Lung meridian active — Lung governs Qi, avoid early exercise'
      },

      personalized: {
        fei_qi_xu:    { zh: '寅时容易醒+怕冷说明肺气虚，注意保暖避免着凉', en: 'Waking + feeling cold at this hour indicates Lung Qi deficiency, stay warm' },
        fei_yin_xu:   { zh: '寅时咳嗽+口干提示肺阴虚，加湿器+麦冬调理', en: 'Coughing + dry mouth at this hour indicates Lung Yin deficiency, use humidifier + liriope' },
        pi_qi_xu:     { zh: '寅时醒后难再睡？培土生金——白天重点调脾胃', en: 'Can\'t fall back asleep? Strengthen Spleen to nourish Lung — focus on digestion during the day' },
        shen_yang_xu: { zh: '寅时被冷醒说明肾阳不足，注意下肢保暖', en: 'Waking up cold indicates Kidney Yang deficiency, keep lower body warm' },
      }
    },
  ],

  // ─── 辅助函数：获取当前时辰 ───
  getCurrentSlot() {
    const hour = new Date().getHours();
    const minute = new Date().getMinutes();
    const decimal = hour + minute / 60;
    if (decimal >= 5 && decimal < 7) return this.timeSlots[0];   // 卯时
    if (decimal >= 7 && decimal < 9) return this.timeSlots[1];   // 辰时
    if (decimal >= 9 && decimal < 11) return this.timeSlots[2];  // 巳时
    if (decimal >= 11 && decimal < 13) return this.timeSlots[3]; // 午时
    if (decimal >= 13 && decimal < 15) return this.timeSlots[4]; // 未时
    if (decimal >= 15 && decimal < 17) return this.timeSlots[5]; // 申时
    if (decimal >= 17 && decimal < 19) return this.timeSlots[6]; // 酉时
    if (decimal >= 19 && decimal < 21) return this.timeSlots[7]; // 戌时
    if (decimal >= 21 || decimal < 23) return this.timeSlots[8]; // 亥时
    if (decimal >= 23 || decimal < 1) return this.timeSlots[9];  // 子时
    if (decimal >= 1 && decimal < 3) return this.timeSlots[10];  // 丑时
    return this.timeSlots[11]; // 寅时
  },

  // ─── 获取时辰的中文名称（用于i18n） ───
  getPeriodLabel(slot, lang) {
    return lang === 'en' ? slot.timeRange.en : `${slot.period} (${slot.timeRange.zh})`;
  },

  // ─── 获取个性化的建议 ───
  getPersonalizedAdvice(slot, syndromeId) {
    if (!slot.personalized || !slot.personalized[syndromeId]) return null;
    return slot.personalized[syndromeId];
  },

  // ─── 获取用户体质的个性化建议集 ───
  getAllPersonalizedForUser(slot, topSyndromeIds) {
    if (!topSyndromeIds || topSyndromeIds.length === 0) return [];
    const results = [];
    for (const sid of topSyndromeIds) {
      const advice = this.getPersonalizedAdvice(slot, sid);
      if (advice) {
        results.push({ syndromeId: sid, advice });
      }
    }
    return results;
  }
};
