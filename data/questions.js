// 60题中医体质自测数据
// 每个题目包含：编号、文本、所属证型ID
const QUESTIONS = [
  // ═══════ 一、脾系统 ═══════
  // 脾气虚 (1-4)
  { id: 1,  text: "饭后腹胀，下午或晚上加重，按揉肚子会舒服些", syndrome: "pi_qi_xu" },
  { id: 2,  text: "大便稀溏，不成形，或者食物没有完全消化", syndrome: "pi_qi_xu" },
  { id: 3,  text: "食欲差，吃得很少就觉得饱了", syndrome: "pi_qi_xu" },
  { id: 4,  text: "肌肉松软，身体没有力气，即使睡够也累", syndrome: "pi_qi_xu" },

  // 脾阳虚 (5-7)
  { id: 5,  text: "腹部怕冷，吃凉东西或喝凉水会腹痛、拉肚子", syndrome: "pi_yang_xu" },
  { id: 6,  text: "手脚不温，尤其冬天很难暖热", syndrome: "pi_yang_xu" },
  { id: 7,  text: "早上起床眼睑或面部浮肿", syndrome: "pi_yang_xu" },

  // 脾虚气陷 (8-9)
  { id: 8,  text: "小腹或肛门有下坠感，总想上厕所但拉不出来", syndrome: "pi_xu_qi_xian" },
  { id: 9,  text: "内脏下垂（如胃下垂、子宫脱垂、脱肛）", syndrome: "pi_xu_qi_xian" },

  // 脾不统血 (10-11)
  { id: 10, text: "皮肤容易出现瘀斑，或者牙龈容易出血", syndrome: "pi_bu_tong_xue" },
  { id: 11, text: "女性月经量多，颜色淡红，经期延长（超过7天）", syndrome: "pi_bu_tong_xue" },

  // 脾虚湿盛 (12-14)
  { id: 12, text: "身体沉重，像裹着湿毛巾，四肢发酸", syndrome: "pi_xu_shi_sheng" },
  { id: 13, text: "舌苔白腻，嘴里发黏，不想喝水", syndrome: "pi_xu_shi_sheng" },
  { id: 14, text: "大便黏马桶，冲不干净", syndrome: "pi_xu_shi_sheng" },

  // ═══════ 二、胃系统 ═══════
  // 胃阴虚 (15-17)
  { id: 15, text: "胃部有饥饿感但不想吃，或者吃一点就胀", syndrome: "wei_yin_xu" },
  { id: 16, text: "口干咽燥，喜欢喝凉水", syndrome: "wei_yin_xu" },
  { id: 17, text: "胃部隐隐灼痛，反酸但不吐", syndrome: "wei_yin_xu" },

  // 胃火亢盛 (18-20)
  { id: 18, text: "容易饿，吃得多，口臭，牙龈肿痛", syndrome: "wei_huo_kang_sheng" },
  { id: 19, text: "喜欢喝冷饮，胃部有灼热感", syndrome: "wei_huo_kang_sheng" },
  { id: 20, text: "大便干结，小便黄", syndrome: "wei_huo_kang_sheng" },

  // ═══════ 三、肺系统 ═══════
  // 肺气虚 (21-23)
  { id: 21, text: "容易感冒，稍微吹风就咳嗽、流鼻涕", syndrome: "fei_qi_xu" },
  { id: 22, text: "说话声音低，气短，活动后更明显", syndrome: "fei_qi_xu" },
  { id: 23, text: "白天容易出汗（自汗），尤其头上和后背", syndrome: "fei_qi_xu" },

  // 肺阴虚 (24-26)
  { id: 24, text: "干咳，痰少而黏，或痰中带血丝", syndrome: "fei_yin_xu" },
  { id: 25, text: "喉咙干痒，声音嘶哑，下午加重", syndrome: "fei_yin_xu" },
  { id: 26, text: "晚上睡着后出汗（盗汗）", syndrome: "fei_yin_xu" },

  // ═══════ 四、心系统 ═══════
  // 心气虚 (27-28)
  { id: 27, text: "心慌，胸闷，活动或劳累后加重", syndrome: "xin_qi_xu" },
  { id: 28, text: "容易受惊吓，听到大声就心砰砰跳", syndrome: "xin_qi_xu" },

  // 心血虚 (29-31)
  { id: 29, text: "失眠多梦，容易醒，醒后难以再睡", syndrome: "xin_xue_xu" },
  { id: 30, text: "记忆力减退，注意力不集中", syndrome: "xin_xue_xu" },
  { id: 31, text: "面色苍白或萎黄，口唇色淡", syndrome: "xin_xue_xu" },

  // 心阴虚 (32-34)
  { id: 32, text: "心烦，心里发热，手心脚心也热", syndrome: "xin_yin_xu" },
  { id: 33, text: "舌尖红，容易长口腔溃疡", syndrome: "xin_yin_xu" },
  { id: 34, text: "晚上盗汗，心跳快且乱", syndrome: "xin_yin_xu" },

  // 心火亢盛 (35-36)
  { id: 35, text: "口舌生疮，小便黄赤，排尿灼痛", syndrome: "xin_huo_kang_sheng" },
  { id: 36, text: "烦躁易怒，严重时神志不清或说胡话", syndrome: "xin_huo_kang_sheng" },

  // ═══════ 五、肝系统 ═══════
  // 肝气郁结 (37-39)
  { id: 37, text: "情绪抑郁，爱叹气，叹完气舒服一些", syndrome: "gan_qi_yu_jie" },
  { id: 38, text: "胸胁或乳房胀痛，位置不固定", syndrome: "gan_qi_yu_jie" },
  { id: 39, text: "喉咙有异物感，吞不下吐不出（梅核气）", syndrome: "gan_qi_yu_jie" },

  // 肝火上炎 (40-42)
  { id: 40, text: "头痛，太阳穴跳痛，面红目赤", syndrome: "gan_huo_shang_yan" },
  { id: 41, text: "口苦，口干，急躁易怒，控制不住发脾气", syndrome: "gan_huo_shang_yan" },
  { id: 42, text: "耳鸣声大如潮，或暴聋", syndrome: "gan_huo_shang_yan" },

  // 肝血虚 (43-45)
  { id: 43, text: "眼睛干涩，视力模糊，夜盲", syndrome: "gan_xue_xu" },
  { id: 44, text: "指甲薄脆，有条纹或凹陷", syndrome: "gan_xue_xu" },
  { id: 45, text: "女性月经量少，色淡，甚至闭经", syndrome: "gan_xue_xu" },

  // 肝阴虚 (46-48)
  { id: 46, text: "头晕目眩，眼干，胁肋隐痛", syndrome: "gan_yin_xu" },
  { id: 47, text: "手脚心热，午后潮热", syndrome: "gan_yin_xu" },
  { id: 48, text: "视物模糊，眼睛容易疲劳", syndrome: "gan_yin_xu" },

  // ═══════ 六、肾系统 ═══════
  // 肾阳虚 (49-51)
  { id: 49, text: "腰膝酸软，怕冷，尤其腰以下冰凉", syndrome: "shen_yang_xu" },
  { id: 50, text: "夜尿多（每晚≥2次），小便清长", syndrome: "shen_yang_xu" },
  { id: 51, text: "男性阳痿，女性宫寒不孕，性欲低下", syndrome: "shen_yang_xu" },

  // 肾阴虚 (52-54)
  { id: 52, text: "腰膝酸痛，头晕耳鸣（声音尖细如蝉鸣）", syndrome: "shen_yin_xu" },
  { id: 53, text: "潮热盗汗，手心脚心烫", syndrome: "shen_yin_xu" },
  { id: 54, text: "口干，咽干，牙齿松动，头发早白", syndrome: "shen_yin_xu" },

  // 肾气虚 (55-57)
  { id: 55, text: "气短，吸气困难，动则喘", syndrome: "shen_qi_xu" },
  { id: 56, text: "小便无力，尿不尽，或遗尿", syndrome: "shen_qi_xu" },
  { id: 57, text: "滑精，早泄，或白带清稀量多", syndrome: "shen_qi_xu" },

  // 肾精不足 (58-60)
  { id: 58, text: "记忆力极差，反应迟钝，健忘", syndrome: "shen_jing_bu_zu" },
  { id: 59, text: "小儿发育迟缓（囟门迟闭、走路晚、说话晚）", syndrome: "shen_jing_bu_zu" },
  { id: 60, text: "成人早衰（脱发、牙齿松动、耳聋、性功能减退）", syndrome: "shen_jing_bu_zu" },
];
