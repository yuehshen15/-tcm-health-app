// ═══════════════════════════════════════════════
// TCM Guide — Easy Explanation for Foreigners
// ═══════════════════════════════════════════════

const TCM_GUIDE = [
  // ─── 1. Yin & Yang ───
  {
    id: 'yin-yang',
    icon: '☯️',
    title: { en: 'Yin & Yang — The Balance Scale', zh: '阴阳 — 人体平衡秤' },
    explanation: {
      en: 'Human body works like a weighing scale:\n\n• Yang: warm, active, outward (heat, inflammation, over-excitement)\n• Yin: cool, calm, inward (coldness, dehydration, fatigue)\n\nBalanced scale = healthy body. One side overweight = illness: too much Yang causes heatiness; insufficient Yang leads to constant coldness. TCM treatment aims to restore balance.',
      zh: '人体就像一杆秤：\n\n• 阳：温热、活跃、向外（发热、炎症、过度兴奋）\n• 阴：凉爽、安静、向内（发冷、脱水、疲劳）\n\n秤平衡了 = 身体健康。一边过重 = 生病：阳太多会上火；阳不足会一直怕冷。中医治疗就是恢复平衡。'
    },
    quotes: [
      { en: 'When Yin and Yang stay balanced, people stay healthy; once they separate completely, life ends.', zh: '阴平阳秘，精神乃治；阴阳离决，精气乃绝' }
    ]
  },

  // ─── 2. Five Elements ───
  {
    id: 'five-elements',
    icon: '🌳',
    title: { en: 'Five Elements — The Organ Family', zh: '五行 — 五脏大家族' },
    explanation: {
      en: 'Match five elements to five key organs:\nWood→Liver, Fire→Heart, Earth→Spleen & Stomach, Metal→Lung, Water→Kidney\n\n• Generating (nourish): One organ feeds and supports another (e.g., good stomach nourishes heart and lung)\n• Restricting (control): One organ keeps another from overworking.\n\nDysfunction of one organ affects the whole body. Diet and health care follow this rule to nourish organs.',
      zh: '五个元素对应五个关键器官：\n木→肝，火→心，土→脾胃，金→肺，水→肾\n\n• 相生（滋养）：一个器官滋养另一个（如脾胃好能养心养肺）\n• 相克（制约）：一个器官防止另一个过度工作\n\n一个器官出问题会影响全身。饮食养生都遵循这个规律。'
    },
    quotes: [
      { en: 'All five organs connect and influence one another in order.', zh: '五脏相通，移皆有次' }
    ]
  },

  // ─── 3. Qi & Meridians ───
  {
    id: 'qi-meridians',
    icon: '💧',
    title: { en: 'Qi & Meridians — The Body Pipeline System', zh: '气与经络 — 人体管道系统' },
    explanation: {
      en: '• Qi: invisible vital energy / life power flowing all over your body\n• Meridians: invisible body pipeline network linking internal organs and skin\n\nBlocked pipelines → soreness, pain and sickness. Acupuncture, cupping and moxibustion unclog pipelines; smooth Qi brings recovery.',
      zh: '• 气：看不见的生命能量，在全身流动\n• 经络：看不见的人体管道网络，连接内脏和皮肤\n\n管道堵了 → 酸胀、疼痛、生病。针灸、拔罐、艾灸疏通管道；气顺了就恢复。'
    },
    quotes: [
      { en: 'Sickness invades only when your vital Qi is weak.', zh: '邪之所凑，其气必虚' },
      { en: 'Smooth flow brings no pain; blockage causes pain.', zh: '通则不痛，痛则不通' }
    ]
  },

  // ─── 4. Preventive Medicine ───
  {
    id: 'preventive',
    icon: '🛡️',
    title: { en: 'Preventive Medicine — Car Maintenance for Your Body', zh: '治未病 — 给身体做保养' },
    explanation: {
      en: 'Do not wait till severe illness to take medicine. Keep daily health care, cure minor issues early to avoid serious diseases. This is the core TCM preventive idea.',
      zh: '不要等到病重了才吃药。日常保养、小病早治，避免发展成大病。这是中医预防医学的核心。'
    },
    quotes: [
      { en: 'Wise doctors prevent diseases instead of curing developed illnesses.', zh: '圣人不治已病治未病' }
    ]
  },

  // ─── 5. Five TCM Therapies ───
  {
    id: 'therapies',
    icon: '🏥',
    title: { en: 'Five Common TCM Therapies', zh: '五种常用中医疗法' },
    explanation: { en: '', zh: '' },
    subsections: [
      {
        title: { en: '(1) Acupuncture (针灸)', zh: '(1) 针灸' },
        explanation: {
          en: 'Tiny fine needles stimulate body switches (acupoints), unclog blocked meridians and activate self-healing. Great for pain, insomnia and muscle strain.',
          zh: '细小的针刺入身体的开关（穴位），疏通堵住的经络，激活自愈能力。对疼痛、失眠、肌肉劳损效果好。'
        },
        quotes: [
          { en: 'Effective treatment comes when patients feel soreness or distension at acupoints.', zh: '气至而有效' }
        ]
      },
      {
        title: { en: '(2) Cupping Therapy (拔罐)', zh: '(2) 拔罐' },
        explanation: {
          en: 'Fire removes air inside cups; cups suck tightly onto skin to draw out cold and blood stasis. Dark marks mean severe blockage; light pink marks mean mild tiredness.',
          zh: '火把罐子里的空气烧掉，罐子紧紧吸在皮肤上，拔出寒气和瘀血。罐印深代表堵塞严重，浅粉色代表轻度疲劳。'
        },
        quotes: [
          { en: 'Remove stasis and dispel cold-damp.', zh: '瘀散寒湿除' }
        ]
      },
      {
        title: { en: '(3) Moxibustion (艾灸)', zh: '(3) 艾灸' },
        explanation: {
          en: 'Burn mugwort herb to warm acupoints, charge your body with warmth. Great for people with cold hands/feet, cold stomach and cold womb. Used when medicine and acupuncture fail cold-related illnesses.',
          zh: '点燃艾草温热穴位，给身体充电。对手脚冰凉、胃寒、宫寒的人特别好。当药物和针都治不好寒症时用艾灸。'
        },
        quotes: [
          { en: 'Use moxibustion when needles and herbs cannot heal.', zh: '针之不及，药之不到，须灸之' }
        ]
      },
      {
        title: { en: '(4) Gua Sha (刮痧)', zh: '(4) 刮痧' },
        explanation: {
          en: 'Scrape back skin with a special tool to bring out heat and wind-toxins as red marks (sha). Fast relief for cold, heatiness and stiff shoulder/back.',
          zh: '用特制工具刮背部皮肤，把热气和风毒引出来变成红痧。对感冒、上火、肩背僵硬效果快。'
        },
        quotes: [
          { en: 'Sha comes out, sickness leaves.', zh: '痧出邪去' }
        ]
      },
      {
        title: { en: '(5) Tui Na / Bone-setting (推拿正骨)', zh: '(5) 推拿正骨' },
        explanation: {
          en: 'Manual adjustment to reset misplaced bones and tight muscles.',
          zh: '用手法把错位的骨头和紧张的肌肉调回原位。'
        },
        quotes: [
          { en: 'Fix displaced tendons and bones by hand for relief.', zh: '筋出槽，骨错位，手正即安' }
        ]
      }
    ]
  },

  // ─── 6. Body Constitution & Diet ───
  {
    id: 'constitution',
    icon: '🥗',
    title: { en: 'Body Constitution & Dietary Therapy', zh: '体质与食疗' },
    explanation: {
      en: 'Four most common constitutions:\n\n1. Yang deficiency (always cold): cold hands & feet, afraid of wind → eat warm food: mutton, ginger\n2. Yin deficiency (easy to get inflamed): dry mouth, acne, afraid of heat → eat cooling food: pear, tremella, bitter melon\n3. Qi deficiency (easy tired): exhausted easily → nourish with astragalus, goji berry\n4. Damp-heat type (oily skin, bitter mouth, acne): eat winter melon, mung bean to clear dampness & heat\n\nFood is divided into warm, cold and neutral types; match food with your body type.',
      zh: '四种常见体质：\n\n1. 阳虚（总怕冷）：手脚冰凉、怕风 → 吃温热食物：羊肉、生姜\n2. 阴虚（容易上火）：口干、长痘、怕热 → 吃凉性食物：梨、银耳、苦瓜\n3. 气虚（容易累）：没精神 → 用黄芪、枸杞滋补\n4. 湿热（油皮肤、口苦、长痘）：吃冬瓜、绿豆清热祛湿\n\n食物分温性、凉性和平性，根据自己的体质搭配。'
    },
    quotes: [
      { en: 'Diet therapy works better than medicinal tonics.', zh: '药补不如食补' },
      { en: 'Grains are the foundation of daily nourishment.', zh: '五谷为养' }
    ]
  },

  // ─── 7. Four Diagnostic Methods ───
  {
    id: 'diagnosis',
    icon: '🔍',
    title: { en: 'Four Diagnostic Methods — No Device Needed', zh: '四诊 — 不用仪器的体检' },
    explanation: {
      en: '• Look: check face color & tongue; thick tongue coating = excess dampness/indigestion\n• Listen: check voice and body odor\n• Ask: inquire about sleep, diet and bowel movement\n• Pulse-taking: feel wrist pulse; pulse rhythm tells inner organ health',
      zh: '• 望：看面色和舌头；舌苔厚 = 湿气重/消化不良\n• 闻：听声音、闻体味\n• 问：问睡眠、饮食、大小便\n• 切：摸手腕脉象；脉搏的节奏反映内脏健康'
    },
    quotes: [
      { en: 'Top doctors diagnose by observation; skilled doctors diagnose by pulse feeling.', zh: '望而知之谓之神，切而知之谓之巧' }
    ]
  },

  // ─── 8. Four-season Health ───
  {
    id: 'seasonal',
    icon: '🌸',
    title: { en: 'Four-season Health Preservation', zh: '四季养生' },
    explanation: {
      en: '• Spring: control anger to protect liver\n• Summer: avoid over-cold food to protect heart\n• Autumn: eat moist food to nourish lung\n• Winter: keep warm to protect kidney\n\nAdjust daily diet and lifestyle as seasons change.',
      zh: '• 春：控制怒气，保护肝\n• 夏：避免过冷食物，保护心\n• 秋：吃滋润食物，养肺\n• 冬：保暖，保护肾\n\n随季节变化调整饮食起居。'
    },
    quotes: [
      { en: 'Adapt your body to seasonal climate to stay away from illness.', zh: '顺四时而适寒暑' }
    ]
  },

  // ─── 9. Tai Chi & Baduanjin ───
  {
    id: 'exercise',
    icon: '🧘',
    title: { en: 'Tai Chi & Baduanjin — Gentle Internal Exercise', zh: '太极与八段锦 — 温和内功' },
    explanation: {
      en: 'Slow, soft stretching movements to unclog meridians, boost energy and ease anxiety. Gentle inner organ workout.',
      zh: '缓慢、柔和的拉伸动作，疏通经络、提升能量、缓解焦虑。温和的内脏锻炼。'
    },
    quotes: [
      { en: 'Build strong bones and muscles outside; nurture spirit and energy inside.', zh: '内养精气神，外练筋骨身' }
    ]
  },

  // ─── 10. Catchphrases ───
  {
    id: 'catchphrases',
    icon: '💬',
    title: { en: 'Common TCM Sayings', zh: '中医常用谚语' },
    subsections: [
      {
        title: { en: 'Healing & Daily Care', zh: '治病与养生' },
        explanation: {
          en: '',
          zh: ''
        },
        quotes: [
          { en: 'Only 30% of healing relies on medicine; 70% depends on daily care.', zh: '三分治，七分养' },
          { en: 'Cold usually enters your body through feet; sickness often comes from improper diet.', zh: '寒从脚下起，病从口中入' }
        ]
      }
    ]
  },

  // ─── 11. TCM History Timeline ───
  {
    id: 'history',
    icon: '📜',
    title: { en: 'TCM History — 2,000+ Years in 1 Minute', zh: '中医简史 — 两千年一分钟看懂' },
    subsections: [
      {
        title: { en: '~200 BC — The Yellow Emperor\'s Classic (黄帝内经)', zh: '约公元前200年 — 《黄帝内经》' },
        explanation: {
          en: 'The oldest TCM textbook. First proposed Yin-Yang, Five Elements, meridians and preventive medicine. Still studied today after 2,200 years.',
          zh: '最早的中医教科书。首次提出阴阳五行、经络和治未病思想。两千多年后的今天仍在学习。'
        }
      },
      {
        title: { en: '~200 AD — Zhang Zhongjing & Cold Damage (伤寒论)', zh: '约公元200年 — 张仲景《伤寒论》' },
        explanation: {
          en: 'Famous doctor wrote the first clinical manual. His herbal formulas are still widely used today (e.g., Gui Zhi Tang, Xiao Chai Hu Tang).',
          zh: '名医张仲景写了第一本临床手册。他的方剂至今仍广泛使用（如桂枝汤、小柴胡汤）。'
        }
      },
      {
        title: { en: '~250-1600 AD — Continuous Development', zh: '公元250-1600年 — 持续发展' },
        explanation: {
          en: 'Hua Tuo invented anesthesia and surgery. Sun Simiao organized medical ethics. Li Shizhen compiled "Compendium of Materia Medica" listing 1,892 herbs.',
          zh: '华佗发明麻沸散和外科手术。孙思邈整理医德规范。李时珍编撰《本草纲目》收录1892种药材。'
        }
      },
      {
        title: { en: 'Present — Global Recognition', zh: '现代 — 全球认可' },
        explanation: {
          en: 'WHO recognizes TCM as official medicine. Acupuncture accepted in many Western hospitals. TCM and Western medicine are often combined in Chinese hospitals for better results.',
          zh: 'WHO将中医纳入全球医学纲要。针灸被许多西方医院接受。中国医院常中西医结合治疗。'
        }
      }
    ]
  },

  // ─── 12. Famous TCM Doctors ───
  {
    id: 'doctors',
    icon: '👨‍⚕️',
    title: { en: 'Famous TCM Doctors — Legends in 3 Sentences', zh: '名医小传 — 三句话了解' },
    subsections: [
      {
        title: { en: 'Bian Que (扁鹊) — The Eye Guru', zh: '扁鹊 — 望诊大师' },
        explanation: {
          en: 'Could diagnose disease just by looking at someone\'s face. Famous story: He warned the King of Qi that he was sick, the king ignored him three times, and later died of that disease.',
          zh: '仅看面色就能断病。著名故事：他三次提醒齐桓公有病，桓侯不理，后来果然病死。'
        }
      },
      {
        title: { en: 'Hua Tuo (华佗) — The Surgery Pioneer', zh: '华佗 — 外科鼻祖' },
        explanation: {
          en: 'Invented anesthesia (mafeisan) 1,600 years before Western medicine used ether. Performed surgeries, created the "Five Animals Exercise" (Wu Qin Xi) still practiced today.',
          zh: '比西方早1600年发明麻沸散。做手术，创编五禽戏，至今仍有人练习。'
        }
      },
      {
        title: { en: 'Zhang Zhongjing (张仲景) — The Medicine Saint', zh: '张仲景 — 医圣' },
        explanation: {
          en: 'Wrote "Treatise on Cold Damage" (Shang Han Lun) — the most important TCM book ever. His 113 formulas are still prescribed daily in Chinese pharmacies.',
          zh: '写了最重要的中医经典《伤寒论》。他的113个方子至今每天还在中药房开出。'
        }
      },
      {
        title: { en: 'Li Shizhen (李时珍) — The Herb Encyclopedia', zh: '李时珍 — 本草大家' },
        explanation: {
          en: 'Spent 27 years walking through mountains to study herbs. Wrote "Compendium of Materia Medica" — 1,892 herbs, 11,000 formulas. His book is still a reference worldwide.',
          zh: '花27年跋山涉水研究草药。写了《本草纲目》——1892种药，11000个方子，至今全球参考。'
        }
      }
    ]
  },

  // ─── 13. Common Herbs Gallery ───
  {
    id: 'herbs',
    icon: '🌿',
    title: { en: 'Common Herbs — 10 Kitchen Medicines', zh: '常见中药 — 厨房里的十味药' },
    subsections: [
      {
        title: { en: '🍵 Ginger (生姜) — The Natural Warmer', zh: '🍵 生姜 — 天然暖炉' },
        explanation: {
          en: 'Warms the stomach, stops nausea, treats colds. Drink ginger tea when you feel cold or have an upset stomach. Pairs well with brown sugar for period cramps.',
          zh: '暖胃、止呕、治感冒。着凉或胃不舒服时喝姜茶。配红糖对痛经也好。'
        }
      },
      {
        title: { en: '🟤 Goji Berry (枸杞) — The Eye Brightener', zh: '🟤 枸杞 — 明目果' },
        explanation: {
          en: 'Nourishes liver and kidneys, improves eyesight, boosts immunity. Add to tea, soup, or eat raw. Good for office workers staring at screens all day.',
          zh: '滋补肝肾、明目、增强免疫力。泡茶、煲汤或直接吃。对整天看电脑的上班族好。'
        }
      },
      {
        title: { en: '🧅 Astragalus (黄芪) — The Energy Booster', zh: '🧅 黄芪 — 补气之王' },
        explanation: {
          en: 'Strengthens Qi, boosts immune system, reduces fatigue. Often used in soups for people recovering from illness. Safe to cook with chicken or pork bone soup.',
          zh: '补气、增强免疫力、抗疲劳。病后恢复常用来煲汤，配鸡肉或猪骨汤都行。'
        }
      },
      {
        title: { en: '🌱 Licorice Root (甘草) — The Harmonizer', zh: '🌱 甘草 — 和事佬' },
        explanation: {
          en: 'Harmonizes all herbs in a formula — makes them work together. Soothes sore throat, cough. Sweet taste. Called "national elder" in TCM because it mediates conflicts between herbs.',
          zh: '调和所有药材，让它们协同工作。缓解咽喉痛、止咳。味甜，被称为"国老"，因为它调和众药。'
        }
      },
      {
        title: { en: '🍑 Red Date / Jujube (红枣) — The Blood Builder', zh: '🍑 红枣 — 补血佳品' },
        explanation: {
          en: 'Nourishes blood, calms the mind, improves sleep quality. Great for women, especially after menstruation or childbirth. Eat 3-5 dates a day or brew with tea.',
          zh: '补血、安神、改善睡眠。对女性特别好，尤其是经期后或产后。每天吃3-5颗或泡茶。'
        }
      },
      {
        title: { en: '🥕 Ginseng (人参) — The King of Herbs', zh: '🥕 人参 — 百草之王' },
        explanation: {
          en: 'The most famous TCM herb. Boosts overall vitality, improves memory, strengthens lungs. Use in small amounts — too much causes nosebleed and insomnia. Expensive but powerful.',
          zh: '最著名的中药。提升精力、改善记忆、强肺。用量要少——过量会流鼻血、失眠。贵但效果好。'
        }
      },
      {
        title: { en: '🌾 Dang Gui / Angelica (当归) — Woman\'s Herb', zh: '🌾 当归 — 妇科圣药' },
        explanation: {
          en: 'Called "woman\'s ginseng." Regulates menstruation, nourishes blood, improves circulation. Used in many women\'s health formulas. Often cooked with chicken soup.',
          zh: '被称为"女性人参"。调经、补血、改善循环。很多妇科方子里都有，常配鸡汤。'
        }
      },
      {
        title: { en: '🥒 Bitter Melon (苦瓜) — The Heat Clearer', zh: '🥒 苦瓜 — 清火高手' },
        explanation: {
          en: 'Cools the body, clears heat, good for diabetes and oily skin. Drink bitter melon juice or stir-fry with eggs. The bitterness is medicine — don\'t be afraid of it.',
          zh: '清热降火，对糖尿病和油性皮肤好。榨汁喝或炒鸡蛋。苦味就是药——别怕苦。'
        }
      },
      {
        title: { en: '🪷 Lotus Seed (莲子) — The Mind Calmer', zh: '🪷 莲子 — 安神助手' },
        explanation: {
          en: 'Calms the mind, stops diarrhea, improves sleep. Great for people who feel anxious, have trouble sleeping, or have weak digestion. Make soup or porridge.',
          zh: '安神、止泻、改善睡眠。对焦虑、失眠、脾胃虚弱的人好。煲汤煮粥都行。'
        }
      },
      {
        title: { en: '🌰 Chinese Yam (山药) — The Stomach Healer', zh: '🌰 山药 — 健脾高手' },
        explanation: {
          en: 'Strengthens spleen and stomach, nourishes lung and kidney. Great for weak digestion, low appetite, chronic cough. Eat steamed, in soup, or stir-fried.',
          zh: '健脾养胃、补肺益肾。对消化不良、没胃口、慢性咳嗽好。蒸着吃、煲汤或炒菜。'
        }
      }
    ]
  },

  // ─── 14. TCM vs Western Medicine ───
  {
    id: 'comparison',
    icon: '⚖️',
    title: { en: 'TCM vs Western Medicine — 5 Key Differences', zh: '中医 vs 西医 — 五大不同' },
    subsections: [
      {
        title: { en: '🧠 Whole Body vs Local Spot', zh: '🧠 整体 vs 局部' },
        explanation: {
          en: 'TCM: Treats the whole person — your emotions, digestion, sleep all matter. Western: Focuses on the diseased part — if your stomach hurts, check the stomach.',
          zh: '中医：治疗整个人——你的情绪、消化、睡眠都重要。西医：关注病灶——胃疼就查胃。'
        }
      },
      {
        title: { en: '🛡️ Prevention vs Cure', zh: '🛡️ 预防 vs 治疗' },
        explanation: {
          en: 'TCM: "Treat before sickness" — adjust lifestyle, diet, exercise to prevent disease. Western: Wait until disease appears and treat with medicine/surgery.',
          zh: '中医："治未病"——调整生活方式、饮食、运动来防病。西医：等病出现了再用药/手术治。'
        }
      },
      {
        title: { en: '📊 Personalized vs Standardized', zh: '📊 个性化 vs 标准化' },
        explanation: {
          en: 'TCM: Two people with the same cold get different herbs — based on their body constitution. Western: Same antibiotic for everyone with the same bacterial infection.',
          zh: '中医：同样感冒，不同体质的人用不同药。西医：同样细菌感染，所有人用同样的抗生素。'
        }
      },
      {
        title: { en: '⏱️ Slow Foundation vs Quick Fix', zh: '⏱️ 慢调理 vs 快见效' },
        explanation: {
          en: 'TCM: Takes weeks or months to restore balance — slower but builds foundation. Western: Surgery, strong drugs — fast results but may have side effects.',
          zh: '中医：需要几周或几个月来恢复平衡——慢但打基础。西医：手术、强效药——见效快但可能有副作用。'
        }
      },
      {
        title: { en: '🔄 Natural Force vs Outside Force', zh: '🔄 内力 vs 外力' },
        explanation: {
          en: 'TCM: Helps your body heal itself — acupuncture, herbs, massage all activate your own healing power. Western: Uses external tools — drugs kill bacteria, surgery removes tumors.',
          zh: '中医：帮你的身体自愈——针灸、草药、按摩都是激活自愈力。西医：用外部工具——药物杀菌、手术切瘤。'
        }
      }
    ],
    quotes: [
      { en: 'In China, the best approach often combines TCM and Western medicine for maximum benefit.', zh: '在中国，最好的方法往往是中西医结合' }
    ]
  },

  // ─── 15. Finding a Good TCM Practitioner ───
  {
    id: 'finding-doctor',
    icon: '🔎',
    title: { en: 'How to Find a Good TCM Practitioner', zh: '怎么找到靠谱的中医' },
    explanation: { en: '', zh: '' },
    subsections: [
      {
        title: { en: '📋 Check Credentials', zh: '📋 查资质' },
        explanation: {
          en: 'In China: Look for "中医执业医师" (Licensed TCM Doctor). In US/Europe: Check if they are licensed by the state or national acupuncture board. A real TCM doctor has years of formal education, not just a weekend course.',
          zh: '在国内：看有没有"中医执业医师"资格。在国外：查是否有州或国家针灸委员会执照。真正的中医有多年正规学历，不是周末培训班。'
        }
      },
      {
        title: { en: '⭐ Read Reviews & Ask Around', zh: '⭐ 看评价、问人' },
        explanation: {
          en: 'Google reviews, local expat groups, Chinese community recommendations. A good TCM practitioner often has loyal patients who have been seeing them for years.',
          zh: '看谷歌评价、本地外国人社群推荐、华人社区口碑。好的中医往往有跟了几年的老患者。'
        }
      },
      {
        title: { en: '💬 Ask Before Treatment', zh: '💬 治疗前先问清楚' },
        explanation: {
          en: 'What will the treatment involve? How many sessions? How much does it cost? What should I expect? A good doctor explains everything clearly — if they can\'t explain in simple terms, be cautious.',
          zh: '治疗包括什么？需要多少次？多少钱？我应该有什么感觉？好中医会清楚解释——如果他说不清，要小心。'
        }
      },
      {
        title: { en: '🚩 Red Flags to Watch', zh: '🚩 注意这些红旗' },
        explanation: {
          en: 'Promises "cure" for everything (cancer, diabetes overnight). Charges huge upfront fees. Uses only Western-style "diagnosis" without looking at your tongue or pulse. Pushes expensive supplements. A real TCM doctor checks your tongue and pulse.',
          zh: '承诺"能治百病"（癌症、糖尿病一治就好）。一次性收巨额费用。只做西医式"诊断"不看舌苔不把脉。推销昂贵的保健品。真正的TCM医生会看舌把脉。'
        }
      }
    ]
  },

  // ─── 16. Common Misconceptions ───
  {
    id: 'myths',
    icon: '🤔',
    title: { en: 'TCM Myths — What People Get Wrong', zh: '常见误解 — 很多人想错了' },
    subsections: [
      {
        title: { en: '❌ "Herbs are natural so they\'re always safe"', zh: '❌ "中药纯天然所以没副作用"' },
        explanation: {
          en: 'Natural does NOT equal safe. Some herbs are toxic if used wrong (e.g., aconite, croton seed). That\'s why you need a licensed TCM doctor to prescribe the right dose and combination. Self-medicating with herbs is risky.',
          zh: '纯天然 ≠ 安全。有些药材用错了是有毒的（如附子、巴豆）。所以需要执业中医师给你正确的剂量和配伍。自己乱吃中药是有风险的。'
        }
      },
      {
        title: { en: '❌ "Acupuncture is just placebo"', zh: '❌ "针灸就是心理作用"' },
        explanation: {
          en: 'WHO recognizes acupuncture for over 100 conditions. MRI scans show acupuncture actually activates specific brain regions. It releases endorphins (natural painkillers) and reduces inflammation. Not just "in your head."',
          zh: 'WHO认可针灸治疗100多种疾病。MRI扫描显示针灸确实能激活特定脑区。它会释放内啡肽（天然止痛药）并减少炎症。不是心理作用。'
        }
      },
      {
        title: { en: '❌ "TCM is unscientific superstition"', zh: '❌ "中医是迷信、不科学"' },
        explanation: {
          en: 'TCM is an empirical medicine system developed over 2,000 years of observation. While its theory (Qi, meridians) doesn\'t match Western biology, its treatments have proven clinical effects. Many TCM herbs are now studied by modern pharmacology. It is a different framework, not "fake science."',
          zh: '中医是两千多年观察总结的经验医学体系。虽然它的理论（气、经络）不符合西方生物学，但它的治疗效果经过了临床验证。很多中药现在也在被现代药理学研究。它是不同的认知框架，不是"伪科学"。'
        }
      },
      {
        title: { en: '❌ "Chinese medicine tastes bad = works better"', zh: '❌ "越苦越有效"' },
        explanation: {
          en: 'Not true! Bitter taste is just one of five flavors (sour, bitter, sweet, spicy, salty) in TCM. Each flavor enters a different organ. Some medicines are sweet (licorice, dates), some are sour (schisandra). Taste is about organ targeting, not strength.',
          zh: '不对！苦味只是五味（酸苦甘辛咸）之一。每种味入不同的脏腑。有些药是甜的（甘草、大枣），有些是酸的（五味子）。味道对应不同器官，不代表药效强弱。'
        }
      },
      {
        title: { en: '❌ "TCM and Western medicine cannot be combined"', zh: '❌ "中西医不能一起吃"' },
        explanation: {
          en: 'In most Chinese hospitals, patients receive both! Many studies show combining both gives better results for chronic diseases. Just tell your TCM doctor what Western meds you take, and vice versa, to avoid interactions.',
          zh: '中国大部分医院都是中西医结合！很多研究表明中西医结合治疗慢性病效果更好。只要告诉中医师你吃的西药、也告诉西医师你吃的中药，就能避免冲突。'
        }
      }
    ]
  }
];
