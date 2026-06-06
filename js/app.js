/* ═══════════════════════════════════════════════
   中医体质自测 App — 主应用逻辑
   ═══════════════════════════════════════════════ */

// ─── 用户管理 ───
const Auth = {
  _getUsers() {
    try { return JSON.parse(localStorage.getItem('tcm_users')) || {}; }
    catch { return {}; }
  },
  _saveUsers(users) {
    localStorage.setItem('tcm_users', JSON.stringify(users));
  },

  register(username, password) {
    const users = this._getUsers();
    const e = I18N.lang === 'en';
    if (users[username]) return { ok: false, msg: e ? 'Username already exists' : '用户名已存在' };
    if (username.length < 2) return { ok: false, msg: e ? 'Username needs at least 2 characters' : '用户名至少2个字符' };
    if (password.length < 4) return { ok: false, msg: e ? 'Password needs at least 4 characters' : '密码至少4个字符' };
    users[username] = { password, created: Date.now(), history: [] };
    this._saveUsers(users);
    this.login(username, password);
    return { ok: true };
  },

  login(username, password) {
    const users = this._getUsers();
    const e = I18N.lang === 'en';
    if (!users[username]) return { ok: false, msg: e ? 'Username not found' : '用户名不存在' };
    if (users[username].password !== password) return { ok: false, msg: e ? 'Wrong password' : '密码错误' };
    sessionStorage.setItem('tcm_current_user', username);
    return { ok: true };
  },

  logout() {
    sessionStorage.removeItem('tcm_current_user');
  },

  getCurrentUser() {
    return sessionStorage.getItem('tcm_current_user');
  },

  isLoggedIn() {
    return !!this.getCurrentUser();
  },

  getHistory() {
    const users = this._getUsers();
    const user = users[this.getCurrentUser()];
    return user ? (user.history || []) : [];
  },

  saveResult(result) {
    const users = this._getUsers();
    const username = this.getCurrentUser();
    if (!users[username]) return;
    if (!users[username].history) users[username].history = [];
    users[username].history.unshift(result);
    this._saveUsers(users);
  },

  deleteResult(index) {
    const users = this._getUsers();
    const username = this.getCurrentUser();
    if (!users[username]) return;
    users[username].history.splice(index, 1);
    this._saveUsers(users);
  },

  isMember() {
    const users = this._getUsers();
    const user = users[this.getCurrentUser()];
    return !!(user && user.isMember);
  },

  becomeMember() {
    const users = this._getUsers();
    const username = this.getCurrentUser();
    if (!users[username]) return false;
    users[username].isMember = true;
    users[username].memberSince = Date.now();
    this._saveUsers(users);
    return true;
  },

  getMemberSince() {
    const users = this._getUsers();
    const user = users[this.getCurrentUser()];
    return user ? (user.memberSince || null) : null;
  },

  getProfile() {
    const users = this._getUsers();
    return users[this.getCurrentUser()] || null;
  },
};

// ─── 评分引擎 ───
const Scoring = {
  calculate(answers) {
    // answers: { questionId: score }
    const syndromeScores = {};

    // Group answers by syndrome
    QUESTIONS.forEach(q => {
      const score = answers[q.id];
      if (!score || score < 1 || score > 5) return;
      if (!syndromeScores[q.syndrome]) {
        syndromeScores[q.syndrome] = { total: 0, count: 0 };
      }
      syndromeScores[q.syndrome].total += score;
      syndromeScores[q.syndrome].count += 1;
    });

    // Calculate averages
    const results = [];
    for (const [id, data] of Object.entries(syndromeScores)) {
      if (data.count === 0) continue;
      const avg = Math.round((data.total / data.count) * 10) / 10;
      const syndrome = I18N.syndrome(id);
      if (!syndrome) continue;
      let level = 'normal';
      let levelText = I18N.t('Normal', '基本正常');
      if (avg >= 3.5) { level = 'high'; levelText = I18N.t('Significant', '明显'); }
      else if (avg >= 2.5) { level = 'medium'; levelText = I18N.t('Tendency', '有倾向'); }
      results.push({
        id,
        name: syndrome.name,
        category: syndrome.category,
        icon: syndrome.icon,
        avg,
        level,
        levelText,
        description: syndrome.description,
        consequences: syndrome.consequences,
        diet: syndrome.diet,
        acupoints: syndrome.acupoints,
        lifestyle: syndrome.lifestyle,
        herbs: syndrome.herbs,
      });
    }

    // Sort by avg descending
    results.sort((a, b) => b.avg - a.avg);

    // Top 3
    const top3 = results.filter(r => r.avg >= 2.5).slice(0, 3);

    return { all: results, top3 };
  },
};

// ─── 路由（带页面历史追踪）───
const Router = {
  currentPage: null,
  history: [],       // 页面访问历史栈

  // 不需要返回按钮的顶层页面
  _topPages: ['login', 'register', 'menu', ''],

  go(page, data) {
    // 记录前一个页面到历史（不重复记录同一页面）
    if (this.currentPage && this.currentPage !== page) {
      this.history.push(this.currentPage);
    }
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    // Show target
    const el = document.getElementById(`page-${page}`);
    if (el) {
      el.classList.add('active');
      this.currentPage = page;
    }
    window.scrollTo(0, 0);
    // Call page init — handle hyphenated page names
    const pageFns = {
      'card-collection': renderCardCollection,
      'alarms': () => Alarms.render()
    };
    const fnName = pageFns[page] || `render${page.charAt(0).toUpperCase() + page.slice(1)}`;
    if (typeof fnName === 'function') {
      fnName(data);
    } else if (typeof window[fnName] === 'function') {
      window[fnName](data);
    }
    // 更新返回按钮显示
    this._updateBackButton();
  },

  back() {
    if (this.history.length === 0) return;
    const prev = this.history.pop();
    if (prev && prev !== this.currentPage) {
      this.go(prev);
      // go 会 push 当前页到 history，需要去掉这个重复
      if (this.history.length > 0 && this.history[this.history.length - 1] === this.currentPage) {
        this.history.pop();
      }
    }
  },

  _updateBackButton() {
    // 返回按钮始终可见，不需要隐藏逻辑
  },

  // 从外部跳转时重置历史（如登录后）
  resetHistory() {
    this.history = [];
    this._updateBackButton();
  },
};

// ─── 工具 ───
function formatDate(ts) {
  const d = new Date(ts);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2000);
}

// ─── 病症关键词高亮 ───
const DISEASE_KEYWORDS = [
  '营养不良', '贫血', '高血脂', '脂肪肝', '抑郁症', '焦虑症',
  '乳腺增生', '月经不调', '甲状腺结节', '高血压', '慢性胃炎',
  '萎缩性胃炎', '便秘', '痔疮', '牙周炎', '口腔溃疡',
  '慢性支气管炎', '哮喘', '心律失常', '骨质疏松', '更年期综合征',
  '糖尿病', '神经官能症', '心肾不交', '心衰', '阳痿', '不孕',
  '滑精', '早泄', '尿路感染', '感冒', '气管炎', '水肿',
  '肿瘤', '结节', '囊肿', '骨折', '缺铁性贫血',
];

function highlightDiseases(text) {
  let result = text;
  const sorted = [...DISEASE_KEYWORDS].sort((a, b) => b.length - a.length);
  for (const kw of sorted) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(escaped, 'g');
    result = result.replace(re, `<span style="color:#D32F2F;font-weight:700;">${kw}</span>`);
  }
  return result;
}

// ─── 导航栏 ───
function setupNav() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const page = item.dataset.page;
      if (page === 'quiz') {
        // Nav quiz button should start the quiz if done, or prompt if in progress
        if (AppState.isQuizDone) {
          startQuiz();
        } else {
          showToast(I18N.t('Please finish the current assessment first', '请先完成当前测评'));
        }
        return;
      }
      Router.go(page);
    });
  });
}

function updateNav(page) {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.page === page);
  });
}

// ─── 应用状态 ───
const AppState = {
  answers: {},        // { questionId: score }
  currentIndex: 0,    // Current question index in shuffled list
  isQuizDone: true,   // Whether quiz is completed
  lastResult: null,   // Last calculated result
  shuffledQuestions: null, // Shuffled question order for current session
};

// ═══════════════════════════════════════════════
// 页面渲染函数
// ═══════════════════════════════════════════════

// ─── 登录页 ───
function renderLogin() {
  document.querySelector('.header').style.display = 'none';
  document.querySelector('.nav-bar').style.display = 'none';
  updateNav('login');
  updateAuthLang();

  document.getElementById('login-form').onsubmit = function(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    const errEl = this.querySelector('.error-text');

    const result = Auth.login(username, password);
    if (result.ok) {
      afterLogin();
    } else {
      errEl.textContent = result.msg;
      errEl.style.display = 'block';
    }
  };

  document.getElementById('login-to-register').onclick = (e) => {
    e.preventDefault();
    Router.go('register');
  };
}

// ─── 注册页 ───
function renderRegister() {
  document.querySelector('.header').style.display = 'none';
  document.querySelector('.nav-bar').style.display = 'none';
  updateNav('register');
  updateAuthLang();

  document.getElementById('register-form').onsubmit = function(e) {
    e.preventDefault();
    const username = document.getElementById('register-username').value.trim();
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;
    const errEl = this.querySelector('.error-text');

    if (password !== confirm) {
      errEl.textContent = I18N.lang === 'en' ? 'Passwords do not match' : '两次密码不一致';
      errEl.style.display = 'block';
      return;
    }
    const result = Auth.register(username, password);
    if (result.ok) {
      showToast(I18N.t('Registration successful!', '注册成功！'));
      afterLogin();
    } else {
      errEl.textContent = result.msg;
      errEl.style.display = 'block';
    }
  };

  document.getElementById('register-to-login').onclick = (e) => {
    e.preventDefault();
    Router.go('login');
  };
}

// ─── 注册转登录 ───
function setupAuthTabs() {
  document.getElementById('register-to-login').addEventListener('click', (e) => {
    e.preventDefault();
    Router.go('login');
  });
  document.getElementById('login-to-register').addEventListener('click', (e) => {
    e.preventDefault();
    Router.go('register');
  });
}

// Called after login
function afterLogin() {
  document.querySelector('.header').style.display = 'block';
  document.querySelector('.nav-bar').style.display = 'flex';
  AppState.isQuizDone = true;
  updateHeaderLang();
  // 重置页面历史，避免菜单页显示返回按钮
  Router.resetHistory();
  // Start alarm polling + request notification permission
  Alarms.requestNotificationPermission();
  Alarms.startPolling();
  Router.go('menu');
}

// Safe element text setter — won't crash if element doesn't exist
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// ─── 主菜单 ───
// ═══════════════════════════════════════════════
// 时辰养生闹钟系统
// ═══════════════════════════════════════════════

const Alarms = {
  CONFIG_KEY: 'tcm_alarms_config',

  // ─── 读取闹钟配置 ───
  getConfig() {
    try {
      const raw = localStorage.getItem(this.CONFIG_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* ignore */ }
    // 默认：每个时辰按 defaultEnabled 初始化
    const cfg = { masterOn: true, slots: {} };
    TCM_ALARMS.timeSlots.forEach(s => {
      cfg.slots[s.id] = { enabled: s.defaultEnabled };
    });
    return cfg;
  },

  // ─── 保存闹钟配置 ───
  saveConfig(cfg) {
    localStorage.setItem(this.CONFIG_KEY, JSON.stringify(cfg));
  },

  // ─── 切换单个闹钟 ───
  toggleSlot(slotId) {
    const cfg = this.getConfig();
    cfg.slots[slotId] = cfg.slots[slotId] || { enabled: true };
    cfg.slots[slotId].enabled = !cfg.slots[slotId].enabled;
    this.saveConfig(cfg);
    this.render();
  },

  // ─── 切换总开关 ───
  toggleMaster() {
    const cfg = this.getConfig();
    cfg.masterOn = !cfg.masterOn;
    this.saveConfig(cfg);
    this.render();
  },

  // ─── 获取最近一次测评的 top3 证型 ID ───
  getTopSyndromeIds() {
    const history = Auth.getHistory();
    if (history.length === 0) return [];
    const latest = history[0];
    if (latest && latest.top3 && Array.isArray(latest.top3)) {
      return latest.top3.map(r => r.id).filter(Boolean);
    }
    return [];
  },

  // ─── 获取当前生效的 top3 证型名称（用于UI显示） ───
  getTopSyndromeNames() {
    const ids = this.getTopSyndromeIds();
    return ids.map(id => {
      const syn = I18N.syndrome(id);
      return syn ? syn.name : id;
    });
  },

  // ─── 请求通知权限 ───
  requestNotificationPermission() {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
  },

  // ─── 发送系统通知 ───
  sendNotification(title, body) {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'granted') {
      try {
        const n = new Notification(title, {
          body,
          icon: '/favicon.ico',
          tag: 'tcm-alarm',
          silent: false,
        });
        setTimeout(() => n.close(), 10000);
      } catch(e) { /* fallback: show toast */ }
    }
    // Always show in-app toast too
    this.showToast(title, body);
  },

  // ─── 显示应用内通知 ───
  showToast(title, body) {
    const toast = document.getElementById('alarm-toast');
    if (!toast) return;
    document.getElementById('alarm-toast-header').textContent = `⏰ ${title}`;
    document.getElementById('alarm-toast-body').textContent = body;
    toast.classList.add('show');
    clearTimeout(toast._dismissTimer);
    toast._dismissTimer = setTimeout(() => toast.classList.remove('show'), 12000);
  },

  // ─── 关闭通知 ───
  dismissToast() {
    const toast = document.getElementById('alarm-toast');
    if (toast) toast.classList.remove('show');
  },

  // ─── 轮询检查当前时辰 ───
  _lastNotifiedSlot: null,
  _pollTimer: null,

  startPolling() {
    this.stopPolling();
    this._pollTimer = setInterval(() => {
      this.checkCurrentSlot();
    }, 30000); // 每30秒检查一次
    // 立即检查一次
    this.checkCurrentSlot();
  },

  stopPolling() {
    if (this._pollTimer) {
      clearInterval(this._pollTimer);
      this._pollTimer = null;
    }
  },

  checkCurrentSlot() {
    const cfg = this.getConfig();
    if (!cfg.masterOn) return;

    const current = TCM_ALARMS.getCurrentSlot();
    if (!current) return;

    const slotCfg = cfg.slots[current.id];
    if (!slotCfg || !slotCfg.enabled) return;

    // 避免重复通知同一时辰
    if (this._lastNotifiedSlot === current.id) return;
    this._lastNotifiedSlot = current.id;

    const en = I18N.lang === 'en';
    const title = en
      ? `${current.icon} ${current.period} - ${current.meridian.en}`
      : `${current.icon} ${current.period} - ${current.meridian.zh}`;

    let body = en ? current.general.en : current.general.zh;

    // 个性化（仅会员）
    if (Auth.isMember()) {
      const topIds = this.getTopSyndromeIds();
      const adviceList = TCM_ALARMS.getAllPersonalizedForUser(current, topIds);
      if (adviceList.length > 0) {
        const extra = adviceList.map(a => {
          return en ? a.advice.en : a.advice.zh;
        }).filter(Boolean).join('；');
        if (extra) {
          body += '\n🎯 ' + (en ? 'For you: ' : '根据体质：') + extra;
        }
      }
    }

    this.sendNotification(title, body);
    // 更新菜单小红点
    this.updateMenuDot(true);
  },

  // ─── 更新主菜单小红点 ───
  updateMenuDot(active) {
    const dot = document.querySelector('#card-alarms .alarm-dot');
    if (dot) {
      dot.classList.toggle('active', active);
    }
  },

  // ─── 渲染闹钟页面 ───
  render() {
    const container = document.getElementById('alarms-content');
    if (!container) return;

    document.querySelector('.header').style.display = 'block';
    document.querySelector('.nav-bar').style.display = 'flex';
    updateNav('menu');

    // 更新header文字
    setText('header-title', I18N.t('TCM Health Alarm', '时辰养生闹钟'));
    setText('header-sub', I18N.t('Follow the Meridian Clock', '循子午流注 · 定时养生'));

    const en = I18N.lang === 'en';
    const cfg = this.getConfig();
    const current = TCM_ALARMS.getCurrentSlot();
    const topIds = this.getTopSyndromeIds();
    const topNames = this.getTopSyndromeNames();
    const isMember = Auth.isMember();

    // 更新菜单小红点
    this.updateMenuDot(false);

    let html = '';

    // ─── 体质标签 ───
    if (topIds.length > 0) {
      if (isMember) {
        const tags = topNames.map(n => `<span class="body-tag">${n}</span>`).join('');
        html += `<div class="alarm-body-label">🎯 ${en ? 'Based on your assessment' : '基于你的测评结果'}：${tags}</div>`;
      } else {
        html += `<div class="vip-gate-compact">
          <span class="vip-gc-icon">👑</span>
          <span class="vip-gc-text">${en
            ? '<strong>Personalized alarms</strong> based on your constitution — exclusive to Premium members'
            : '<strong>体质个性化闹钟</strong>——根据你的测评结果定制养生提醒，仅限会员'}
          </span>
          <button class="btn btn-sm btn-secondary" onclick="Router.go('vip')">
            ${en ? 'Upgrade $3/mo' : '开通会员 $3/月'}
          </button>
        </div>`;
      }
    }

    // ─── 当前时辰大卡 ───
    if (current) {
      const slotCfg = cfg.slots[current.id] || { enabled: true };
      const currentAdvice = en ? current.general.en : current.general.zh;
      let personalizedExtra = '';
      if (isMember && topIds.length > 0) {
        const adviceList = TCM_ALARMS.getAllPersonalizedForUser(current, topIds);
        if (adviceList.length > 0) {
          const extraTexts = adviceList.map(a => en ? a.advice.en : a.advice.zh).filter(Boolean);
          if (extraTexts.length > 0) {
            personalizedExtra = `<div class="alarm-personalized-tag">🎯 ${en ? 'Personalized' : '个性化'}：${extraTexts.join('；')}</div>`;
          }
        }
      }

      html += `<div class="current-alarm-card">
        <div class="alarm-clock-display">
          <div class="alarm-clock-icon">${current.icon}</div>
          <div class="alarm-current-info">
            <div class="alarm-period-name">${current.period} ${en ? current.meridian.en : current.meridian.zh}</div>
            <div class="alarm-meridian-name">${en ? current.timeRange.en : `${current.period} (${current.timeRange.zh})`}</div>
            <div class="alarm-time-range">${en
              ? `Now: ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`
              : `当前：${new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`}
            </div>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" ${slotCfg.enabled ? 'checked' : ''} onchange="Alarms.toggleSlot('${current.id}')">
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div class="alarm-current-desc">${currentAdvice}</div>
        ${personalizedExtra}
      </div>`;
    }

    // ─── 总开关 ───
    const enabledCount = Object.values(cfg.slots).filter(s => s.enabled).length;
    html += `<div class="alarm-master-toggle">
      <div>
        <div class="alarm-master-label">
          <span>🔔 ${en ? 'All Alarms' : '全部闹钟'}</span>
        </div>
        <div class="alarm-master-sub">${en
          ? `${enabledCount}/12 enabled`
          : `已开启 ${enabledCount}/12 个`}
        </div>
      </div>
      <label class="toggle-switch">
        <input type="checkbox" ${cfg.masterOn ? 'checked' : ''} onchange="Alarms.toggleMaster()">
        <span class="toggle-slider"></span>
      </label>
    </div>`;

    // ─── 时辰时间线（默认收起，点击展开，手风琴式）───
    html += `<div class="alarm-timeline">`;
    TCM_ALARMS.timeSlots.forEach((slot, i) => {
      const slotCfg = cfg.slots[slot.id] || { enabled: true };
      const isActive = current && current.id === slot.id;
      const advice = en ? slot.general.en : slot.general.zh;
      const timeLabel = en ? slot.timeRange.en : `${slot.period} (${slot.timeRange.zh})`;

      // 个性化标签
      let badgeHtml = '';
      let detailHtml = '';
      if (topIds.length > 0) {
        const adviceList = TCM_ALARMS.getAllPersonalizedForUser(slot, topIds);
        if (adviceList.length > 0) {
          if (isMember) {
            badgeHtml = `<div class="alarm-personalized-badge" onclick="Alarms.toggleDetail(this)">
              🎯 ${en ? 'For you' : '个性化'}
            </div>`;
            const detailItems = adviceList.map(a => {
              const t = en ? a.advice.en : a.advice.zh;
              return `<div>• ${t}</div>`;
            }).join('');
            detailHtml = `<div class="alarm-personalized-detail">${detailItems}</div>`;
          } else {
            badgeHtml = `<div class="alarm-personalized-badge" style="opacity:0.5;cursor:default;">
              👑 ${en ? 'Members only' : '仅会员可见'}
            </div>`;
          }
        }
      }

      const slotId = slot.id.replace(/[^a-zA-Z0-9_-]/g, '');
      html += `<div class="alarm-timeline-item ${isActive ? 'active' : ''}" data-alarm-id="${slotId}">
        <div class="timeline-dot ${slotCfg.enabled ? '' : 'muted'}"></div>
        <div class="alarm-item-header" onclick="Alarms.accordionToggle('${slotId}')">
          <div class="alarm-item-icon">${slot.icon}</div>
          <div class="alarm-item-info">
            <div class="alarm-item-period">${slot.period} · ${en ? slot.meridian.en : slot.meridian.zh}</div>
            <div class="alarm-item-meridian">${timeLabel}</div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="alarm-chevron">▾</span>
            <label class="toggle-switch" onclick="event.stopPropagation()">
              <input type="checkbox" ${slotCfg.enabled ? 'checked' : ''} onchange="Alarms.toggleSlot('${slot.id}')">
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
        <div class="alarm-item-body" style="display:none;">
          <div class="alarm-item-advice">${advice}</div>
          ${badgeHtml}
          ${detailHtml}
        </div>
      </div>`;
    });
    html += `</div>`;

    container.innerHTML = html;
  },

  // ─── 展开/收起个性化详情 ───
  toggleDetail(el) {
    const detail = el.nextElementSibling;
    if (detail) {
      detail.classList.toggle('show');
    }
  },

  // ─── 手风琴式展开/收起时辰详情 ───
  accordionToggle(slotId) {
    const items = document.querySelectorAll('.alarm-timeline-item');
    items.forEach(item => {
      const body = item.querySelector('.alarm-item-body');
      if (!body) return;
      if (item.dataset.alarmId === slotId) {
        const isOpen = body.style.display !== 'none';
        body.style.display = isOpen ? 'none' : 'block';
        item.classList.toggle('expanded', !isOpen);
        const chevron = item.querySelector('.alarm-chevron');
        if (chevron) chevron.textContent = isOpen ? '▾' : '▴';
      } else {
        body.style.display = 'none';
        item.classList.remove('expanded');
        const chevron = item.querySelector('.alarm-chevron');
        if (chevron) chevron.textContent = '▾';
      }
    });
  },
};

function renderMenu() {
  document.querySelector('.header').style.display = 'block';
  document.querySelector('.nav-bar').style.display = 'flex';
  updateNav('menu');

  const user = Auth.getCurrentUser();
  setText('greeting-name', user);
  setText('greeting-sub', I18N.lang === 'en'
    ? "How do you feel today? Let's check your constitution."
    : '今天感觉如何？来测测你的体质吧');

  // History count
  const history = Auth.getHistory();
  setText('history-count', history.length > 0
    ? I18N.lang === 'en' ? `${history.length} records` : `${history.length}次记录`
    : I18N.lang === 'en' ? 'No records yet' : '暂无记录');

  // VIP card state
  const isMember = Auth.isMember();
  const isEn = I18N.lang === 'en';
  setText('vip-card-title', isMember
    ? (isEn ? '👑 Premium Member' : '👑 至尊会员')
    : (isEn ? '👑 Membership' : '👑 会员中心'));
  setText('vip-card-desc', isMember
    ? (isEn ? 'All content unlocked' : '已解锁全部内容')
    : (isEn ? 'Acupoints · Lifestyle · \$3/mo' : '解锁穴位按摩 · 生活建议 · \$3/月'));

  // Menu card i18n (safe: won't crash if elements missing from cached HTML)
  setText('menu-card-alarms-title', I18N.t('Health Alarm', '时辰养生'));
  setText('menu-card-alarms-desc', I18N.t('TCM Meridian Clock · Timed Reminders', '中医子午流注 · 定时养生提醒'));
  setText('menu-card-quiz-title', I18N.t('Start Assessment', '开始测评'));
  setText('menu-card-quiz-desc', I18N.t('60 Questions · Full Assessment · ~15 min', '60题全面自测 · 约15分钟'));
  setText('menu-card-daily-title', I18N.t('Daily Card', '每日一课'));
  const remaining = getDailyDrawsRemaining();
  setText('menu-card-daily-desc', `${I18N.t('Draw a daily health tip', '抽卡得养生小贴士')} · ${I18N.t('Today', '今日')}：${remaining}/${DAILY_FREE_DRAWS}`);
  setText('menu-card-collection-title', I18N.t('My Cards', '我的卡集'));
  setText('menu-card-collection-desc', I18N.t('View your collected health tips', '查看已收藏的养生小贴士'));
  setText('menu-card-history-title', I18N.t('History', '历史记录'));
  setText('menu-card-profile-title', I18N.t('Profile', '个人中心'));
  setText('menu-card-profile-desc', I18N.t('Settings · Data Management', '账号设置 · 数据管理'));
  setText('menu-card-tcm-title', I18N.t('TCM Guide', '中医指南'));
  setText('menu-card-tcm-desc', I18N.t('16 Topics · Herbs · Myths · Full Guide', '16个主题 · 中药 · 误解 · 完整指南'));

  // Nav bar i18n
  updateNavLang();

  // Card clicks — event delegation on .menu-cards container
  const menuContainer = document.querySelector('.menu-cards');
  if (menuContainer) {
    const oldHandler = menuContainer._clickHandler;
    if (oldHandler) menuContainer.removeEventListener('click', oldHandler);
    const handler = (e) => {
      const card = e.target.closest('.menu-card');
      if (!card) return;
      const id = card.id;
      if (id === 'card-alarms') Router.go('alarms');
      else if (id === 'card-daily') Router.go('cards');
      else if (id === 'card-collection-menu') Router.go('card-collection');
      else if (id === 'card-quiz') startQuiz();
      else if (id === 'card-history') Router.go('history');
      else if (id === 'card-vip') Router.go('vip');
      else if (id === 'card-tcm') Router.go('tcm');
      else if (id === 'card-profile') Router.go('profile');
    };
    menuContainer.addEventListener('click', handler);
    menuContainer._clickHandler = handler;
  }
}

// ─── 答题页 ───
function startQuiz() {
  AppState.answers = {};
  AppState.currentIndex = 0;
  AppState.isQuizDone = false;
  // Shuffle questions for this session
  const shuffled = [...QUESTIONS];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  AppState.shuffledQuestions = shuffled;
  Router.go('quiz');
}

function renderQuiz() {
  document.querySelector('.header').style.display = 'block';
  document.querySelector('.nav-bar').style.display = 'flex';
  updateNav('quiz');

  if (AppState.currentIndex >= QUESTIONS.length) {
    finishQuiz();
    return;
  }

  const questions = AppState.shuffledQuestions || QUESTIONS;
  const q = questions[AppState.currentIndex];
  const progress = ((AppState.currentIndex) / QUESTIONS.length) * 100;

  document.getElementById('quiz-progress-fill').style.width = `${progress}%`;
  document.getElementById('quiz-progress-text').textContent = `${AppState.currentIndex + 1} / ${QUESTIONS.length}`;
  document.getElementById('quiz-category').textContent = '';
  document.getElementById('quiz-number').textContent = I18N.lang === 'en' ? `Q ${q.id}` : `第 ${q.id} 题`;
  document.getElementById('quiz-question').textContent = I18N.questionText(q.id);

  // Render rating options
  const container = document.getElementById('quiz-ratings');
  container.innerHTML = '';
  const levels = I18N.lang === 'en' ? [
    { score: 1, label: 'Never — not at all' },
    { score: 2, label: 'Rarely — occasionally, not obvious' },
    { score: 3, label: 'Sometimes — happens often enough to notice' },
    { score: 4, label: 'Often — frequent, bothersome' },
    { score: 5, label: 'Always — almost all the time' },
  ] : [
    { score: 1, label: '从不 — 完全没有这种情况' },
    { score: 2, label: '很少 — 偶尔有，但不明显' },
    { score: 3, label: '有时 — 时有发生，能感觉到' },
    { score: 4, label: '经常 — 频繁出现，困扰生活' },
    { score: 5, label: '总是 — 几乎一直是这样' },
  ];

  const selectedScore = AppState.answers[q.id];
  levels.forEach(({ score, label }) => {
    const div = document.createElement('div');
    div.className = `rating-option${selectedScore === score ? ' selected' : ''}`;
    div.innerHTML = `
      <div class="score s${score}">${score}</div>
      <span class="label-text">${label}</span>
    `;
    div.addEventListener('click', () => selectRating(score));
    container.appendChild(div);
  });

  // Nav buttons
  const prevBtn = document.getElementById('quiz-prev');
  const nextBtn = document.getElementById('quiz-next');
  prevBtn.textContent = I18N.t('← Previous', '← 上一题');
  document.getElementById('quiz-prev').style.visibility = AppState.currentIndex === 0 ? 'hidden' : 'visible';
  nextBtn.textContent = AppState.currentIndex === QUESTIONS.length - 1
    ? I18N.t('View Results', '查看结果')
    : I18N.t('Next →', '下一题');
  nextBtn.disabled = !AppState.answers[q.id];

  prevBtn.onclick = () => {
    AppState.currentIndex--;
    Router.go('quiz');
  };
  nextBtn.onclick = () => {
    if (AppState.currentIndex === QUESTIONS.length - 1) {
      finishQuiz();
    } else {
      AppState.currentIndex++;
      Router.go('quiz');
    }
  };
}

function selectRating(score) {
  const questions = AppState.shuffledQuestions || QUESTIONS;
  const q = questions[AppState.currentIndex];
  AppState.answers[q.id] = score;
  document.getElementById('quiz-next').disabled = false;
  Router.go('quiz');
}

function finishQuiz() {
  AppState.isQuizDone = true;
  const result = Scoring.calculate(AppState.answers);
  AppState.lastResult = result;
  Auth.saveResult({
    date: Date.now(),
    answers: { ...AppState.answers },
    top3: result.top3.map(r => ({ id: r.id, name: r.name, avg: r.avg, level: r.level })),
    all: result.all.map(r => ({ id: r.id, name: r.name, avg: r.avg, level: r.level })),
  });
  Router.go('result');
}

// ─── 结果页 ───
function renderResult() {
  document.querySelector('.header').style.display = 'block';
  document.querySelector('.nav-bar').style.display = 'flex';
  updateNav('result');

  const result = AppState.lastResult;
  if (!result) { Router.go('menu'); return; }

  // Summary
  document.getElementById('result-date').textContent = formatDate(Date.now());
  const highCount = result.all.filter(r => r.level === 'high').length;
  const midCount = result.all.filter(r => r.level === 'medium').length;
  document.getElementById('result-title-h2').textContent = I18N.t('📋 Constitution Assessment Report', '📋 体质测评报告');
  document.getElementById('result-heading-top').textContent = I18N.t('🏆 Key Concerns', '🏆 重点关注');
  document.getElementById('result-heading-scores').textContent = I18N.t('📈 All Syndrome Scores', '📈 全部证型评分');
  document.getElementById('result-heading-plans').textContent = I18N.t('💡 Improvement Plans', '💡 改善方案');
  document.getElementById('result-summary-text').textContent = I18N.lang === 'en'
    ? `Assessed 21 syndromes: ${highCount} significant (≥3.5), ${midCount} with tendency (2.5-3.4)`
    : `共测评21个证型，其中明显（≥3.5分）${highCount}个，有倾向（2.5-3.4分）${midCount}个`;

  // Top 3
  const topContainer = document.getElementById('result-top');
  topContainer.innerHTML = '';
  if (result.top3.length === 0) {
    topContainer.innerHTML = '<p style="color: var(--ink-light); text-align: center; padding: 20px;">所有证型均在正常范围，继续保持！</p>';
  } else {
    result.top3.forEach((r, i) => {
      const div = document.createElement('div');
      div.className = 'top-card';
      const scoreColor = r.level === 'high' ? '#D32F2F' : r.level === 'medium' ? '#E65100' : '#388E3C';
      div.innerHTML = `
        <div class="top-card-header">
          <span class="name">${r.icon} ${r.name}</span>
          <span class="score-badge ${r.level}">${r.avg.toFixed(1)}分 · ${r.levelText}</span>
        </div>
        <div class="score-bar">
          <div class="score-bar-fill" style="width: ${(r.avg/5)*100}%; background: ${scoreColor};"></div>
        </div>
        <div style="margin-top:8px;font-size:0.85rem;color:var(--ink-light);opacity:0.7;">${r.description}</div>
      `;
      topContainer.appendChild(div);
    });
  }

  // All scores grid
  const grid = document.getElementById('result-scores-grid');
  grid.innerHTML = '';
  result.all.forEach(r => {
    const div = document.createElement('div');
    div.className = `scores-item${r.avg >= 2.5 ? ' highlight' : ''}`;
    div.innerHTML = `
      <span>${r.icon} ${r.name}</span>
      <span class="score-val" style="color: ${r.avg >= 3.5 ? '#D32F2F' : r.avg >= 2.5 ? '#E65100' : '#388E3C'}">${r.avg.toFixed(1)}</span>
    `;
    grid.appendChild(div);
  });

  // Detail sections (top 3)
  const detailContainer = document.getElementById('result-details');
  detailContainer.innerHTML = '';
  const isMember = Auth.isMember();
  result.top3.forEach((r, i) => {
    const section = document.createElement('div');
    const consequencesHtml = r.consequences
      ? `<strong style="color:var(--clay-red);font-size:0.9rem;">⚠️ ${I18N.t('Consequences & Risks', '后果与危害')}</strong>
         <ul>${r.consequences.map(c => `<li>${highlightDiseases(c)}</li>`).join('')}</ul>`
      : '';
    const dietHtml = r.diet
      ? `<strong style="color:var(--gold-dark);font-size:0.9rem;margin-top:12px;display:block;">🥗 ${I18N.t('Diet Therapy', '饮食调理')}</strong>
         <ul>${r.diet.map(d => `<li>${d}</li>`).join('')}</ul>`
      : '';
    const acupointsHtml = r.acupoints
      ? `<strong style="color:var(--gold-dark);font-size:0.9rem;margin-top:12px;display:block;">📍 ${I18N.t('Acupoints', '穴位按摩')}</strong>
         <ul>${r.acupoints.map(a => `<li>${a}</li>`).join('')}</ul>`
      : '';
    const lifestyleHtml = r.lifestyle
      ? `<strong style="color:var(--gold-dark);font-size:0.9rem;margin-top:12px;display:block;">🏃 ${I18N.t('Lifestyle Advice', '生活建议')}</strong>
         <ul>${r.lifestyle.map(l => `<li>${l}</li>`).join('')}</ul>`
      : '';
    const herbsHtml = r.herbs
      ? `<div class="herb-box">🌿 ${I18N.t('Herbal Reference', '中药参考')}：${r.herbs}</div>`
      : '';

    // Gate content
    let gatedContent = consequencesHtml + dietHtml;
    if (isMember) {
      gatedContent += acupointsHtml + lifestyleHtml + herbsHtml;
    } else {
      gatedContent += `
        <div class="vip-gate">
          <div class="vip-gate-icon">🔒</div>
          <div class="vip-gate-text">
            <strong>${I18N.t('Acupoints + Lifestyle Advice + Herbal Reference', '穴位按摩 + 生活建议 + 中药参考')}</strong> ${I18N.t('exclusive to members', '仅限会员查看')}
          </div>
          <button class="btn btn-sm btn-secondary" onclick="Router.go('vip')" style="width:auto;">
            ${I18N.t('Upgrade · \$3/mo', '升级会员 · \$3/月')}
          </button>
        </div>
      `;
    }

    section.innerHTML = `
      <button class="section-toggle${i === 0 ? ' open' : ''}" onclick="toggleSection(this)">
        <span>${r.icon} ${r.name} — ${I18N.t('Improvement Plan', '改善方案')}</span>
        <span class="arrow">▼</span>
      </button>
      <div class="section-content${i === 0 ? ' open' : ''}">
        ${gatedContent}
      </div>
    `;
    detailContainer.appendChild(section);
  });

  // Button to re-quiz
  document.getElementById('btn-retry').textContent = I18N.t('🔄 Retake Assessment', '🔄 重新测评');
  document.getElementById('btn-back-menu').textContent = I18N.t('Back to Home', '返回主页');
  document.getElementById('btn-retry').onclick = () => startQuiz();
  document.getElementById('btn-back-menu').onclick = () => Router.go('menu');
}

function toggleSection(btn) {
  btn.classList.toggle('open');
  const content = btn.nextElementSibling;
  content.classList.toggle('open');
}

// ─── 历史记录 ───
function renderHistory() {
  document.querySelector('.header').style.display = 'block';
  document.querySelector('.nav-bar').style.display = 'flex';
  updateNav('history');

  // i18n heading
  const historyTitle = document.getElementById('history-page-title');
  if (historyTitle) historyTitle.textContent = I18N.t('📊 History', '📊 历史记录');

  const history = Auth.getHistory();
  const container = document.getElementById('history-list');
  container.innerHTML = '';

  if (history.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="icon">📋</div>
        <p>${I18N.t('No assessment records yet', '还没有测评记录')}</p>
        <p style="margin-top:4px;">${I18N.t('Take your first TCM constitution assessment', '开始第一次中医体质测评吧')}</p>
        <button class="btn btn-primary" style="margin-top:20px;width:auto;" onclick="startQuiz()">${I18N.t('Start Assessment', '开始测评')}</button>
      </div>
    `;
    return;
  }

  history.forEach((h, index) => {
    const div = document.createElement('div');
    div.className = 'history-item';
    div.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div class="date">${formatDate(h.date)}</div>
          <div class="top-syndromes">
            ${h.top3.map((r, i) => `
              <span class="tag${i === 0 ? ' first' : ''}">${r.name} ${r.avg.toFixed(1)}</span>
            `).join('')}
          </div>
        </div>
        <button class="delete-btn" onclick="event.stopPropagation();deleteHistory(${index})">🗑️</button>
      </div>
    `;
    div.addEventListener('click', () => showHistoryDetail(index));
    container.appendChild(div);
  });
}

function showHistoryDetail(index) {
  const history = Auth.getHistory();
  const h = history[index];
  if (!h) return;

  // Rebuild full result from saved data
  const allSyndromes = Object.values(SYNDROMES).map(s => {
    const saved = h.all.find(a => a.id === s.id);
    const avg = saved ? saved.avg : 0;
    const level = avg >= 3.5 ? 'high' : avg >= 2.5 ? 'medium' : 'normal';
    const levelText = avg >= 3.5 ? I18N.t('Significant', '明显') : avg >= 2.5 ? I18N.t('Tendency', '有倾向') : I18N.t('Normal', '基本正常');
    return { ...s, avg, level, levelText };
  });
  const top3 = allSyndromes.filter(s => s.avg >= 2.5).sort((a, b) => b.avg - a.avg).slice(0, 3);

  AppState.lastResult = { all: allSyndromes, top3 };
  Router.go('result');
}

function deleteHistory(index) {
  if (!confirm(I18N.t('Delete this record?', '确定删除这条记录？'))) return;
  Auth.deleteResult(index);
  Router.go('history');
}

// ─── 个人中心 ───
function renderProfile() {
  document.querySelector('.header').style.display = 'block';
  document.querySelector('.nav-bar').style.display = 'flex';
  updateNav('profile');

  const user = Auth.getCurrentUser();
  const profile = Auth.getProfile();
  const history = Auth.getHistory();

  document.getElementById('profile-username').textContent = user;
  if (profile) {
    document.getElementById('profile-created').textContent = formatDate(profile.created);
  }
  document.getElementById('profile-count').textContent = I18N.lang === 'en' ? `${history.length} assessments` : `${history.length}次测评`;
  document.getElementById('profile-created-label').textContent = I18N.t('Registered:', '注册时间：');
  document.getElementById('profile-count-label').textContent = I18N.t('Assessments:', '测评次数：');
  const clearBtnText = document.getElementById('btn-clear-all-text');
  if (clearBtnText) clearBtnText.textContent = I18N.t('🗑️ Clear All History', '🗑️ 清除所有历史记录');
  const logoutBtnText = document.getElementById('btn-logout-text');
  if (logoutBtnText) logoutBtnText.textContent = I18N.t('🚪 Log Out', '🚪 退出登录');

  document.getElementById('btn-logout').onclick = () => {
    if (confirm(I18N.t('Confirm logout?', '确定退出登录？'))) {
      Auth.logout();
      showToast(I18N.t('Logged out', '已退出'));
      document.querySelector('.header').style.display = 'none';
      document.querySelector('.nav-bar').style.display = 'none';
      Router.resetHistory();
      Router.go('login');
    }
  };

  document.getElementById('btn-clear-all').onclick = () => {
    if (confirm(I18N.t('Clear all history? This cannot be undone!', '确定清除所有历史记录？该操作不可撤销！'))) {
      const users = JSON.parse(localStorage.getItem('tcm_users')) || {};
      const username = Auth.getCurrentUser();
      if (users[username]) {
        users[username].history = [];
        localStorage.setItem('tcm_users', JSON.stringify(users));
      }
      Router.go('profile');
      showToast(I18N.t('History cleared', '历史记录已清除'));
    }
  };
}

// ─── 会员升级页 ───
function renderVip() {
  document.querySelector('.header').style.display = 'block';
  document.querySelector('.nav-bar').style.display = 'flex';
  updateNav('vip');

  const isMember = Auth.isMember();
  const container = document.getElementById('vip-content');
  const en = I18N.lang === 'en';

  if (isMember) {
    container.innerHTML = `
      <div style="text-align:center;padding:40px 20px;">
        <div style="font-size:4rem;margin-bottom:12px;">👑</div>
        <h2 style="color:var(--gold);font-size:1.3rem;">${en ? 'Premium Member' : '至尊会员'}</h2>
        <p style="color:var(--ink-light);margin-top:8px;">${en ? 'All content unlocked' : '已解锁全部内容'}</p>
        <p style="font-size:0.8rem;color:var(--ink-light);opacity:0.6;margin-top:4px;">
          ${en ? 'Member since' : '会员自'} ${formatDate(Auth.getMemberSince())}
        </p>
        <div style="margin-top:24px;display:flex;flex-direction:column;gap:12px;text-align:left;">
          <div style="display:flex;align-items:center;gap:10px;padding:12px;background:var(--paper);border-radius:8px;">
            <span style="font-size:1.5rem;">✅</span>
            <span>${en ? 'Acupoint massage guides with precise locations' : '穴位按摩详细图解 + 精准定位'}</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;padding:12px;background:var(--paper);border-radius:8px;">
            <span style="font-size:1.5rem;">✅</span>
            <span>${en ? 'Customized lifestyle advice' : '生活方式定制建议'}</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;padding:12px;background:var(--paper);border-radius:8px;">
            <span style="font-size:1.5rem;">✅</span>
            <span>${en ? 'Herbal formula reference' : '中药方剂参考'}</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;padding:12px;background:var(--paper);border-radius:8px;">
            <span style="font-size:1.5rem;">✅</span>
            <span>${en ? 'Constitution change tracking' : '体质变化追踪对比'}</span>
          </div>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <!-- Hero -->
    <div style="text-align:center;padding:30px 20px 20px;">
      <div style="font-size:3rem;">👑</div>
      <h2 style="color:var(--gold);font-size:1.5rem;margin-top:8px;">${en ? 'Upgrade to Premium' : '升级会员'}</h2>
      <p style="color:var(--ink-light);margin-top:6px;font-size:0.9rem;">
        ${en ? 'Unlock all TCM health improvement content' : '解锁全部中医调理方案'}
      </p>
    </div>

    <!-- Benefits -->
    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
      <div style="display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--white);border:1px solid var(--paper-dark);border-radius:8px;">
        <span style="font-size:1.5rem;">📍</span>
        <div><strong>${en ? 'Acupoint Massage Guide' : '穴位按摩详解'}</strong><br><span style="font-size:0.8rem;color:var(--ink-light);opacity:0.7;">${en ? 'Points + techniques for each syndrome' : '每个证型对应穴位 + 按揉手法'}</span></div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--white);border:1px solid var(--paper-dark);border-radius:8px;">
        <span style="font-size:1.5rem;">🏃</span>
        <div><strong>${en ? 'Lifestyle Plans' : '生活调理方案'}</strong><br><span style="font-size:0.8rem;color:var(--ink-light);opacity:0.7;">${en ? 'Custom exercise & rest routines' : '针对体质定制的运动 + 作息建议'}</span></div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--white);border:1px solid var(--paper-dark);border-radius:8px;">
        <span style="font-size:1.5rem;">🌿</span>
        <div><strong>${en ? 'Herbal Reference' : '中药方剂参考'}</strong><br><span style="font-size:0.8rem;color:var(--ink-light);opacity:0.7;">${en ? 'Classic formulas & ingredients' : '经典方剂名称与组成'}</span></div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--white);border:1px solid var(--paper-dark);border-radius:8px;">
        <span style="font-size:1.5rem;">📊</span>
        <div><strong>${en ? 'Progress Tracking' : '体质追踪'}</strong><br><span style="font-size:0.8rem;color:var(--ink-light);opacity:0.7;">${en ? 'Compare results over time' : '历史测评对比，观察改善趋势'}</span></div>
      </div>
    </div>

    <!-- Pricing -->
    <div style="background:linear-gradient(135deg,rgba(200,169,81,0.1),rgba(139,47,47,0.08));border:2px solid var(--gold);border-radius:12px;padding:20px;text-align:center;margin-bottom:20px;">
      <div style="font-size:2rem;font-weight:700;color:var(--clay-red);">$3 <span style="font-size:1rem;font-weight:400;color:var(--ink-light);">${en ? '/ month' : '/ 月'}</span></div>
      <p style="font-size:0.85rem;color:var(--ink-light);margin-top:4px;">${en ? 'Monthly subscription · Cancel anytime' : '按月订阅 · 随时取消'}</p>
      <button class="btn btn-secondary" id="btn-pay" style="margin-top:20px;width:80%;max-width:260px;">${en ? '💳 Subscribe Now' : '💳 立即开通'}</button>
    </div>

    <!-- Payment note -->
    <div style="text-align:center;">
      <p style="font-size:0.75rem;color:var(--ink-light);opacity:0.5;">
        ${en ? 'PayPal: real payment · Credit card: simulated (MVP)' : 'PayPal: 真实付款 · 银行卡: 模拟支付（MVP阶段）'}
      </p>
    </div>
  `;

  document.getElementById('btn-pay').onclick = () => {
    Router.go('payment');
  };
}

// ─── 支付页 ───
const PLANS = [
  { id: 'monthly', price: 3, label: { en: 'Monthly', zh: '月付' }, detail: { en: '$3/mo, cancel anytime', zh: '$3/月，随时取消' }, badge: '' },
  { id: 'quarterly', price: 7.50, label: { en: 'Quarterly', zh: '季付' }, detail: { en: '$7.50/quarter — save 17%', zh: '$7.50/季 — 省17%' }, badge: { en: 'POPULAR', zh: '推荐' } },
  { id: 'yearly', price: 24, label: { en: 'Yearly', zh: '年付' }, detail: { en: '$24/year — save 33%', zh: '$24/年 — 省33%' }, badge: { en: 'BEST VALUE', zh: '最划算' } },
];

function renderPayment() {
  document.querySelector('.header').style.display = 'block';
  document.querySelector('.nav-bar').style.display = 'flex';
  updateNav('vip');

  const en = I18N.lang === 'en';
  const container = document.getElementById('payment-content');

  container.innerHTML = `
    <!-- Header -->
    <div style="text-align:center;padding:20px 20px 10px;">
      <div style="font-size:1.2rem;font-weight:600;color:var(--clay-red);">💳 ${en ? 'Complete Payment' : '完成支付'}</div>
      <p style="color:var(--ink-light);opacity:0.7;font-size:0.85rem;margin-top:4px;">
        ${en ? 'Choose your plan to unlock premium features' : '选择方案解锁会员功能'}
      </p>
    </div>

    <!-- Plan Selection -->
    <div id="payment-plans" style="display:flex;flex-direction:column;gap:10px;margin:16px 0;">
      ${PLANS.map((plan, i) => {
        const selected = i === 0 ? 'true' : 'false';
        return `
          <div class="payment-plan ${i === 0 ? 'selected' : ''}" data-plan="${plan.id}" data-price="${plan.price}" style="border:2px solid ${i === 0 ? 'var(--gold)' : 'var(--paper-dark)'};border-radius:12px;padding:16px;position:relative;cursor:pointer;transition:all 0.2s;background:${i === 0 ? 'rgba(200,169,81,0.06)' : 'var(--white)'};">
            ${plan.badge ? `<div style="position:absolute;top:-10px;right:12px;background:var(--clay-red);color:var(--gold-light);font-size:0.65rem;font-weight:700;padding:2px 10px;border-radius:8px;letter-spacing:1px;">${plan.badge[en ? 'en' : 'zh']}</div>` : ''}
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div style="font-weight:600;font-size:1rem;">${plan.label[en ? 'en' : 'zh']}</div>
                <div style="font-size:0.8rem;color:var(--ink-light);opacity:0.7;margin-top:2px;">${plan.detail[en ? 'en' : 'zh']}</div>
              </div>
              <div style="font-size:1.5rem;font-weight:700;color:var(--clay-red);">$${plan.price}</div>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <!-- Card Form -->
    <div style="background:var(--white);border:1px solid var(--paper-dark);border-radius:12px;padding:20px;margin-bottom:16px;">
      <div style="font-weight:600;margin-bottom:16px;font-size:0.9rem;">${en ? '💳 Card Details' : '💳 卡信息'}</div>
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div>
          <label style="font-size:0.8rem;color:var(--ink-light);display:block;margin-bottom:4px;">${en ? 'Card Number' : '卡号'}</label>
          <input type="text" class="form-input" id="payment-card" placeholder="4242 4242 4242 4242" maxlength="19" style="font-family:monospace;letter-spacing:1px;" value="4242 4242 4242 4242">
        </div>
        <div style="display:flex;gap:12px;">
          <div style="flex:1;">
            <label style="font-size:0.8rem;color:var(--ink-light);display:block;margin-bottom:4px;">${en ? 'Expiry' : '有效期'}</label>
            <input type="text" class="form-input" id="payment-expiry" placeholder="MM/YY" maxlength="5" value="12/28">
          </div>
          <div style="flex:1;">
            <label style="font-size:0.8rem;color:var(--ink-light);display:block;margin-bottom:4px;">CVC</label>
            <input type="text" class="form-input" id="payment-cvc" placeholder="123" maxlength="4" value="123">
          </div>
        </div>
        <div>
          <label style="font-size:0.8rem;color:var(--ink-light);display:block;margin-bottom:4px;">${en ? 'Name on Card' : '持卡人姓名'}</label>
          <input type="text" class="form-input" id="payment-name" placeholder="John Doe" value="Test User">
        </div>
      </div>
    </div>

    <!-- PayPal & Apple Pay -->
    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
      <div style="position:relative;text-align:center;margin:4px 0;">
        <span style="background:var(--white);padding:0 12px;position:relative;z-index:1;color:var(--ink-light);font-size:0.75rem;opacity:0.6;">${en ? 'OR' : '或'}</span>
        <div style="border-top:1px solid var(--paper-dark);margin-top:-9px;"></div>
      </div>
      <button class="btn btn-paypal" id="btn-paypal" style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:14px;border-radius:8px;border:none;font-size:1rem;font-weight:600;cursor:pointer;background:#0070BA;color:white;">
        <span style="font-size:1.2rem;font-style:italic;font-weight:700;">Pay</span><span style="font-size:1.5rem;font-style:italic;font-weight:700;color:#009cde;">Pal</span>
        <span style="font-size:0.65rem;background:var(--gold);color:var(--clay-red);padding:2px 8px;border-radius:4px;font-weight:700;">${en ? 'REAL' : '真实付款'}</span>
      </button>
      <button class="btn btn-applepay" id="btn-applepay" style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:14px;border-radius:8px;border:none;font-size:1rem;font-weight:600;cursor:pointer;background:#000;color:white;">
        <span style="font-size:0.9rem;"></span> <span>${en ? 'Apple Pay' : 'Apple Pay'}</span>
        <span style="font-size:0.65rem;background:var(--paper-dark);color:var(--ink-light);padding:2px 8px;border-radius:4px;">${en ? 'MOCK' : '模拟'}</span>
      </button>
    </div>

    <!-- Security Badges -->
    <div style="display:flex;justify-content:center;gap:20px;margin:16px 0;flex-wrap:wrap;">
      <div style="display:flex;align-items:center;gap:6px;font-size:0.75rem;color:var(--ink-light);opacity:0.6;">
        🔒 ${en ? 'SSL Encrypted' : 'SSL加密'}
      </div>
      <div style="display:flex;align-items:center;gap:6px;font-size:0.75rem;color:var(--ink-light);opacity:0.6;">
        ✅ ${en ? '30-Day Guarantee' : '30天退款保证'}
      </div>
      <div style="display:flex;align-items:center;gap:6px;font-size:0.75rem;color:var(--ink-light);opacity:0.6;">
        🛡️ PCI ${en ? 'Compliant' : '合规'}
      </div>
    </div>

    <!-- Pay Button -->
    <button class="btn btn-secondary" id="btn-pay-now" style="width:100%;padding:16px;font-size:1.1rem;font-weight:600;margin-top:8px;">
      💳 ${en ? 'Pay $3' : '支付 $3'}
    </button>

    <!-- Cancel -->
    <div style="text-align:center;margin-top:16px;">
      <button class="btn btn-ghost" id="btn-payment-back" style="font-size:0.85rem;">${en ? '← Back' : '← 返回'}</button>
    </div>
  `;

  // ─── Plan selection ───
  document.querySelectorAll('.payment-plan').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.payment-plan').forEach(p => {
        p.style.borderColor = 'var(--paper-dark)';
        p.style.background = 'var(--white)';
      });
      el.style.borderColor = 'var(--gold)';
      el.style.background = 'rgba(200,169,81,0.06)';
      const price = parseFloat(el.dataset.price);
      document.getElementById('btn-pay-now').innerHTML = `💳 ${en ? 'Pay $' + price : '支付 $' + price}`;
    });
  });

  // ─── Card Pay ───
  document.getElementById('btn-pay-now').onclick = () => mockPay();

  // ─── PayPal ─── 真实 PayPal 收款
  document.getElementById('btn-paypal').onclick = () => paypalPay();

  // ─── Apple Pay ───（当前暂用 mock）
  document.getElementById('btn-applepay').onclick = () => mockPay();

  // ─── Back ───
  document.getElementById('btn-payment-back').onclick = () => Router.go('vip');
}

function mockPay() {
  const en = I18N.lang === 'en';
  Auth.becomeMember();

  // Show success state in the same container
  const container = document.getElementById('payment-content');
  container.innerHTML = `
    <div style="text-align:center;padding:60px 20px;animation:fadeIn 0.5s ease;">
      <div style="font-size:4rem;margin-bottom:16px;">🎉</div>
      <h2 style="color:var(--gold);font-size:1.5rem;">${en ? 'Payment Successful!' : '支付成功！'}</h2>
      <p style="color:var(--ink-light);margin-top:8px;font-size:0.9rem;">
        ${en ? 'Welcome to Premium! All content is now unlocked.' : '欢迎成为至尊会员！所有内容已解锁。'}
      </p>
      <div style="display:flex;flex-direction:column;gap:12px;max-width:200px;margin:24px auto 0;">
        <button class="btn btn-primary" onclick="Router.go('vip')" style="width:100%;">
          ${en ? '👑 View Membership' : '👑 查看会员'}
        </button>
        <button class="btn btn-ghost" onclick="Router.go('menu')" style="width:100%;">
          ${en ? '🏠 Back to Home' : '🏠 返回首页'}
        </button>
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════════
//  真实 PayPal 支付流程
// ═══════════════════════════════════════════════

let _currentPayPalOrderId = null;

async function paypalPay() {
  const en = I18N.lang === 'en';
  const username = Auth.getCurrentUser();
  if (!username) {
    alert(en ? 'Please login first' : '请先登录');
    return;
  }

  // 获取选中的套餐价格
  const selectedPlan = document.querySelector('.payment-plan.selected');
  const price = selectedPlan ? parseFloat(selectedPlan.dataset.price) : 3;
  const planId = selectedPlan ? selectedPlan.dataset.plan : 'monthly';

  // 显示加载状态
  showPaymentModal(
    en ? '⏳ Creating PayPal order...' : '⏳ 正在创建 PayPal 订单...',
    en ? 'Connecting to PayPal...' : '正在连接 PayPal...'
  );

  try {
    // Step 1: 调用 API 创建 PayPal 订单
    const res = await fetch('/api/payments/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username,
        amount: price,
        description: `TCM Premium - ${planId} (${username})`,
      }),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Create order failed');
    }

    const data = await res.json();
    _currentPayPalOrderId = data.orderId;

    if (!data.approvalUrl) {
      throw new Error(en ? 'No PayPal approval URL returned' : '未获取到 PayPal 付款链接');
    }

    // Step 2: 在弹窗中显示 PayPal 付款说明
    showPaymentModal(
      en ? '💰 Redirecting to PayPal...' : '💰 正在跳转到 PayPal...',
      en
        ? 'A new window will open. Complete payment there, then click "Verify" below.'
        : '新窗口已打开，请在 PayPal 完成支付后，点击下方"验证支付"按钮。',
      data.orderId,
      price,
      data.approvalUrl
    );

    // Step 3: 在新窗口打开 PayPal 付款页面
    window.open(data.approvalUrl, 'paypal_payment', 'width=600,height=700');

  } catch (err) {
    console.error('[PayPal Error]', err);
    showPaymentModal(
      en ? '❌ Payment Failed' : '❌ 支付失败',
      err.message,
      null,
      null,
      null,
      true
    );
  }
}

/**
 * 验证 PayPal 支付（用户从 PayPal 返回后调用）
 */
async function verifyPayPalPayment() {
  const en = I18N.lang === 'en';
  if (!_currentPayPalOrderId) return;

  showPaymentModal(
    en ? '⏳ Verifying payment...' : '⏳ 正在验证支付...',
    en ? 'Capturing payment from PayPal...' : '正在从 PayPal 确认收款...'
  );

  try {
    const res = await fetch(`/api/payments/capture/${_currentPayPalOrderId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: Auth.getCurrentUser() }),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Capture failed');
    }

    const data = await res.json();

    if (data.success) {
      // 支付成功，激活会员
      Auth.becomeMember();
      closePaymentModal();

      // 显示成功界面
      const container = document.getElementById('payment-content');
      container.innerHTML = `
        <div style="text-align:center;padding:60px 20px;animation:fadeIn 0.5s ease;">
          <div style="font-size:4rem;margin-bottom:16px;">🎉</div>
          <h2 style="color:var(--gold);font-size:1.5rem;">${en ? 'Payment Successful!' : '支付成功！'}</h2>
          <p style="color:var(--ink-light);margin-top:8px;font-size:0.9rem;">
            ${en ? 'Welcome to Premium! PayPal payment confirmed.' : '欢迎成为至尊会员！PayPal 支付已确认。'}
          </p>
          <p style="font-size:0.8rem;color:var(--ink-light);opacity:0.6;margin-top:4px;">
            ${en ? 'Order: ' : '订单号: '}${data.orderId}
          </p>
          <div style="display:flex;flex-direction:column;gap:12px;max-width:200px;margin:24px auto 0;">
            <button class="btn btn-primary" onclick="Router.go('vip')" style="width:100%;">
              ${en ? '👑 View Membership' : '👑 查看会员'}
            </button>
            <button class="btn btn-ghost" onclick="Router.go('menu')" style="width:100%;">
              ${en ? '🏠 Back to Home' : '🏠 返回首页'}
            </button>
          </div>
        </div>
      `;
    } else {
      showPaymentModal(
        en ? '❌ Payment Not Completed' : '❌ 支付未完成',
        en
          ? `Status: ${data.status}. Please complete the payment on PayPal first.`
          : `状态: ${data.status}。请先在 PayPal 完成支付。`,
        _currentPayPalOrderId,
        null,
        null,
        true
      );
    }
  } catch (err) {
    console.error('[Verify Error]', err);
    showPaymentModal(
      en ? '❌ Verification Failed' : '❌ 验证失败',
      err.message,
      _currentPayPalOrderId,
      null,
      null,
      true
    );
  }
}

/**
 * 显示支付弹窗
 */
function showPaymentModal(title, message, orderId, price, approvalUrl, isError) {
  const en = I18N.lang === 'en';

  // 移除旧弹窗
  const old = document.getElementById('pay-modal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'pay-modal';
  modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);z-index:1001;display:flex;align-items:center;justify-content:center;animation:fadeIn 0.2s ease;';

  let bodyHtml = `
    <div style="background:var(--white);border-radius:16px;padding:32px 24px;max-width:360px;width:90%;text-align:center;box-shadow:0 8px 32px rgba(0,0,0,0.15);">
      <div style="font-size:2.5rem;margin-bottom:12px;">${isError ? '❌' : '💳'}</div>
      <div style="font-weight:700;font-size:1.1rem;color:var(--clay-red);">${title}</div>
      <p style="font-size:0.85rem;color:var(--ink-light);margin-top:8px;line-height:1.5;">${message}</p>
  `;

  if (orderId && !isError) {
    bodyHtml += `
      <div style="background:var(--paper);padding:10px;border-radius:8px;margin:12px 0;font-size:0.75rem;color:var(--ink-light);word-break:break-all;">
        ${en ? 'Order ID' : '订单号'}: <code>${orderId}</code>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:16px;">
        <button class="btn btn-primary" onclick="verifyPayPalPayment()" style="width:100%;padding:12px;font-size:0.9rem;">
          ✅ ${en ? 'Verify Payment' : '验证支付'}
        </button>
        <button class="btn btn-ghost" onclick="window.open('${approvalUrl}', 'paypal_payment', 'width=600,height=700')" style="width:100%;font-size:0.85rem;">
          🔄 ${en ? 'Reopen PayPal' : '重新打开 PayPal'}
        </button>
      </div>
    `;
  }

  if (isError && orderId) {
    bodyHtml += `
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:16px;">
        <button class="btn btn-primary" onclick="closePaymentModal();paypalPay()" style="width:100%;padding:12px;font-size:0.9rem;">
          🔄 ${en ? 'Retry' : '重试'}
        </button>
      </div>
    `;
  }

  bodyHtml += `
      <button class="btn btn-ghost" onclick="closePaymentModal()" style="margin-top:12px;width:100%;font-size:0.85rem;">
        ${en ? 'Close' : '关闭'}
      </button>
    </div>
  `;

  modal.innerHTML = bodyHtml;
  document.body.appendChild(modal);
}

function closePaymentModal() {
  const modal = document.getElementById('pay-modal');
  if (modal) modal.remove();
}

// ─── TCM 指南页 ───
function renderTcm() {
  document.querySelector('.header').style.display = 'block';
  document.querySelector('.nav-bar').style.display = 'flex';
  updateNav('tcm');

  const en = I18N.lang === 'en';
  const container = document.getElementById('tcm-content');
  const sections = TCM_GUIDE;

  let html = `
    <div style="padding:20px 0 60px;">
      <div style="text-align:center;margin-bottom:24px;">
        <div style="font-size:2.5rem;">☯️</div>
        <h2 style="color:var(--clay-red);font-size:1.2rem;margin-top:8px;">${en ? 'TCM Guide — Easy English' : '中医指南 — 通俗解读'}</h2>
        <p style="color:var(--ink-light);opacity:0.7;font-size:0.8rem;margin-top:4px;">
          ${en ? 'Simple explanations for beginners · Classic quotes included' : '初学者友好 · 含经典原文'}
        </p>
      </div>
  `;

  sections.forEach((section, idx) => {
    const title = en ? section.title.en : section.title.zh;
    html += `
      <div class="tcm-section" data-idx="${idx}" style="background:var(--white);border:1px solid var(--paper-dark);border-radius:12px;margin-bottom:12px;overflow:hidden;">
        <div class="tcm-section-header" style="display:flex;align-items:center;gap:12px;padding:16px 18px;cursor:pointer;user-select:none;">
          <span style="font-size:1.5rem;">${section.icon}</span>
          <span style="flex:1;font-weight:600;font-size:0.95rem;color:var(--ink);">${title}</span>
          <span class="tcm-arrow" style="transition:transform 0.3s;color:var(--gold);font-size:1.2rem;transform:${idx === 0 ? 'rotate(90deg)' : 'rotate(0deg)'};">▸</span>
        </div>
        <div class="tcm-section-body" style="display:${idx === 0 ? 'block' : 'none'};padding:0 18px 16px;border-top:1px solid var(--paper-dark);">
    `;

    // Explanation (for sections without subsections)
    if (section.explanation && (en ? section.explanation.en : section.explanation.zh)) {
      const text = en ? section.explanation.en : section.explanation.zh;
      html += `<div style="padding:12px 0 8px;font-size:0.85rem;line-height:1.7;white-space:pre-line;color:var(--ink-light);">${text}</div>`;
    }

    // Subsections (for therapies & catchphrases)
    if (section.subsections) {
      section.subsections.forEach(sub => {
        const subTitle = en ? sub.title.en : sub.title.zh;
        const subText = en ? sub.explanation.en : sub.explanation.zh;
        html += `<div style="padding:10px 0 4px;">`;
        html += `<div style="font-weight:600;font-size:0.85rem;color:var(--clay-red);">${subTitle}</div>`;
        if (subText) {
          html += `<div style="padding:6px 0 4px;font-size:0.85rem;line-height:1.7;white-space:pre-line;color:var(--ink-light);">${subText}</div>`;
        }
        if (sub.quotes) {
          sub.quotes.forEach(q => {
            html += `<div style="background:var(--paper);border-left:3px solid var(--gold);padding:10px 14px;margin:8px 0;border-radius:0 6px 6px 0;">
              <div style="font-style:italic;font-size:0.85rem;color:var(--ink);">“${en ? q.en : q.zh}”</div>
            </div>`;
          });
        }
        html += `</div>`;
      });
    }

    // Quotes for main section
    if (section.quotes) {
      html += `<div style="padding:8px 0 4px;">`;
      section.quotes.forEach(q => {
        const quoteText = en ? q.en : q.zh;
        const originalText = !en ? q.en : q.zh;  // show original as subtitle
        html += `<div style="background:var(--paper);border-left:3px solid var(--gold);padding:10px 14px;margin:8px 0;border-radius:0 6px 6px 0;">
          <div style="font-style:italic;font-size:0.85rem;color:var(--ink);">“${quoteText}”</div>
          <div style="font-size:0.75rem;color:var(--ink-light);opacity:0.6;margin-top:2px;">${originalText}</div>
        </div>`;
      });
      html += `</div>`;
    }

    html += `
        </div>
      </div>
    `;
  });

  html += `</div>`;
  container.innerHTML = html;

  // ─── Toggle sections ───
  container.querySelectorAll('.tcm-section-header').forEach(header => {
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      const arrow = header.querySelector('.tcm-arrow');
      const isOpen = body.style.display === 'block';
      body.style.display = isOpen ? 'none' : 'block';
      arrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(90deg)';
    });
  });
}

// ─── 卡片收藏 ───
function getCardCollection() {
  try {
    return JSON.parse(localStorage.getItem('tcm_cards_collected')) || {};
  } catch(e) { return {}; }
}
function saveCardCollection(col) {
  localStorage.setItem('tcm_cards_collected', JSON.stringify(col));
}
function addCardToCollection(cardId) {
  const col = getCardCollection();
  col[cardId] = (col[cardId] || 0) + 1;
  saveCardCollection(col);
}

// ─── 每日抽卡计数 ───
function getDailyDraws() {
  const today = new Date().toDateString();
  try {
    const data = JSON.parse(localStorage.getItem('tcm_daily_draws'));
    if (data && data.date === today) return data.count;
  } catch(e) {}
  return 0;
}
function incrementDailyDraws() {
  const today = new Date().toDateString();
  localStorage.setItem('tcm_daily_draws', JSON.stringify({ date: today, count: getDailyDraws() + 1 }));
}
function getDailyDrawsRemaining() {
  return Math.max(0, DAILY_FREE_DRAWS - getDailyDraws());
}

// ─── 付费抽卡代币 ───
const DAILY_FREE_DRAWS = 2;
const DRAW_PACKS = [
  { id: 'draw1', draws: 1, price: 0.50, badge: '' },
  { id: 'draw6', draws: 6, price: 2.50, badge: { en: 'SAVE 17%', zh: '省17%' } },
  { id: 'draw12', draws: 12, price: 4.00, badge: { en: 'BEST VALUE', zh: '最划算' } },
];

function getPaidDraws() {
  try { return parseInt(localStorage.getItem('tcm_paid_draws')) || 0; } catch(e) { return 0; }
}
function addPaidDraws(n) {
  localStorage.setItem('tcm_paid_draws', String(getPaidDraws() + n));
}
function consumePaidDraw() {
  const cur = getPaidDraws();
  if (cur <= 0) return false;
  localStorage.setItem('tcm_paid_draws', String(cur - 1));
  return true;
}

// ─── 付费抽卡弹窗 ───
function showCardPurchasePopup() {
  const en = I18N.lang === 'en';
  const overlay = document.createElement('div');
  overlay.id = 'purchase-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);z-index:999;display:flex;align-items:center;justify-content:center;animation:fadeIn 0.2s ease;';
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

  overlay.innerHTML = `
    <div style="background:var(--white);border-radius:20px;padding:24px;width:90%;max-width:340px;box-shadow:0 16px 48px rgba(0,0,0,0.3);animation:slideUp 0.3s ease;">
      <div style="text-align:center;margin-bottom:16px;">
        <div style="font-size:2.5rem;">💎</div>
        <div style="font-weight:700;font-size:1.1rem;color:var(--clay-red);margin-top:8px;">${en ? 'Purchase Extra Draws' : '购买额外抽卡'}</div>
        <p style="font-size:0.8rem;color:var(--ink-light);opacity:0.7;margin-top:4px;">${en ? 'Buy draw tokens. Each token = one extra daily draw.' : '购买抽卡代币，每次额外抽卡消耗一个代币。'}</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
        ${DRAW_PACKS.map(p => `
          <div class="payment-plan" onclick="purchaseDrawPack('${p.id}')" style="border:2px solid var(--paper-dark);border-radius:12px;padding:14px 16px;cursor:pointer;transition:all 0.2s;background:var(--white);display:flex;justify-content:space-between;align-items:center;">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:1.5rem;">🎴</span>
              <div>
                <div style="font-weight:600;font-size:0.95rem;">${p.draws} ${en ? 'Draws' : '次抽卡'}</div>
                <div style="font-size:0.75rem;color:var(--ink-light);opacity:0.6;">${(p.price / p.draws).toFixed(2)} ${en ? 'per draw' : '美元/次'}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              ${p.badge ? `<span style="font-size:0.55rem;background:var(--clay-red);color:var(--gold-light);padding:2px 6px;border-radius:6px;font-weight:700;">${p.badge[en?'en':'zh']}</span>` : ''}
              <span style="font-size:1.3rem;font-weight:700;color:var(--clay-red);">$${p.price.toFixed(2)}</span>
            </div>
          </div>
        `).join('')}
      </div>
      <button class="btn btn-ghost" onclick="document.getElementById('purchase-overlay').remove()" style="width:100%;font-size:0.85rem;">${en ? 'Cancel' : '取消'}</button>
    </div>
  `;
  document.body.appendChild(overlay);
}

function purchaseDrawPack(packId) {
  const pack = DRAW_PACKS.find(p => p.id === packId);
  if (!pack) return;
  const en = I18N.lang === 'en';
  const username = Auth.getCurrentUser();
  if (!username) {
    alert(en ? 'Please login first' : '请先登录');
    return;
  }

  // Close purchase popup
  const overlay = document.getElementById('purchase-overlay');
  if (overlay) overlay.remove();

  // Show PayPal payment modal
  showPaymentModal(
    en ? 'Creating PayPal order...' : '正在创建 PayPal 订单...',
    `${pack.draws} ${en ? 'draws' : '次抽卡'} — $${pack.price.toFixed(2)}`
  );

  (async () => {
    try {
      // Create PayPal order
      const res = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          amount: pack.price,
          description: `Card Draws x${pack.draws} (${username})`,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || 'Create order failed');
      }

      const data = await res.json();
      _currentPayPalOrderId = data.orderId;

      if (!data.approvalUrl) {
        throw new Error(en ? 'No PayPal approval URL' : '未获取到 PayPal 付款链接');
      }

      // Update modal: show PayPal instructions + verify button
      closePaymentModal();
      showPaymentModal(
        en ? '💰 Redirecting to PayPal...' : '💰 正在跳转到 PayPal...',
        en
          ? 'A new window will open. Complete payment there, then click "Verify" below.'
          : '新窗口已打开，请在 PayPal 完成支付后，点击下方"验证支付"按钮。',
        data.orderId,
        pack.price,
        data.approvalUrl
      );

      // Open PayPal in new window
      window.open(data.approvalUrl, 'paypal_payment', 'width=600,height=700');

      // Override verifyPayPalPayment to handle draw pack purchase
      const originalVerify = window._verifyAfterPaypal;
      window._verifyAfterPaypal = async () => {
        try {
          showPaymentModal(
            en ? 'Verifying payment...' : '正在验证支付...',
            en ? 'Capturing payment from PayPal...' : '正在从 PayPal 确认收款...'
          );

          const capRes = await fetch(`/api/payments/capture/${_currentPayPalOrderId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username }),
          });

          if (!capRes.ok) {
            const err = await capRes.json();
            throw new Error(err.detail || 'Capture failed');
          }

          const capData = await capRes.json();

          if (capData.success) {
            // Payment success — add draw tokens
            addPaidDraws(pack.draws);
            closePaymentModal();

            // Show success overlay
            const successOverlay = document.createElement('div');
            successOverlay.id = 'draw-pay-success';
            successOverlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);z-index:1002;display:flex;align-items:center;justify-content:center;animation:fadeIn 0.2s ease;';
            successOverlay.innerHTML = `
              <div style="background:var(--white);border-radius:20px;padding:24px;width:85%;max-width:300px;box-shadow:0 16px 48px rgba(0,0,0,0.3);animation:slideUp 0.3s ease;text-align:center;">
                <div style="font-size:3rem;margin-bottom:8px;">✅</div>
                <div style="font-weight:700;font-size:1.1rem;color:var(--gold);">${en ? 'Purchase Successful!' : '购买成功！'}</div>
                <p style="font-size:0.85rem;color:var(--ink-light);margin-top:8px;">${pack.draws} ${en ? 'draw tokens added' : '个抽卡代币已到账'}</p>
                <div style="font-size:0.75rem;color:var(--ink-light);opacity:0.6;margin-top:4px;">${en ? 'Balance: ' + getPaidDraws() + ' tokens' : '余额：' + getPaidDraws() + ' 个代币'}</div>
                <button class="btn btn-primary" onclick="this.closest('div[style]').parentElement.remove();renderCards();setTimeout(()=>flipCard(),400)" style="width:100%;margin-top:16px;">🎴 ${en ? 'Start Drawing!' : '开始抽卡！'}</button>
              </div>
            `;
            document.body.appendChild(successOverlay);

            // Restore original verify handler
            window._verifyAfterPaypal = originalVerify;
          } else {
            showPaymentModal(
              en ? 'Payment Not Completed' : '支付未完成',
              en ? `Status: ${capData.status}. Please complete payment on PayPal first.` : `状态: ${capData.status}。请先在 PayPal 完成支付。`,
              _currentPayPalOrderId,
              pack.price,
              data.approvalUrl,
              true
            );
          }
        } catch (err) {
          console.error('[Draw Pay Verify Error]', err);
          showPaymentModal(
            en ? 'Verification Failed' : '验证失败',
            err.message,
            _currentPayPalOrderId,
            pack.price,
            data.approvalUrl,
            true
          );
        }
      };

      // Override the global verifyPayPalPayment to route to our handler
      window.verifyPayPalPayment = window._verifyAfterPaypal;

    } catch (err) {
      console.error('[Draw Pay Error]', err);
      closePaymentModal();
      showPaymentModal(
        en ? 'Payment Failed' : '支付失败',
        err.message,
        null, null, null, true
      );
    }
  })();
}

// ⚠️ 保留旧 mock 支付函数给非 PayPal 按钮使用
function mockPayDraws(packId) {
  const pack = DRAW_PACKS.find(p => p.id === packId);
  if (!pack) return;
  const en = I18N.lang === 'en';

  // Simulate payment
  addPaidDraws(pack.draws);

  // Close pay overlay
  const payOverlay = document.getElementById('pay-overlay');
  if (payOverlay) payOverlay.remove();

  // Show success
  const successOverlay = document.createElement('div');
  successOverlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);z-index:1002;display:flex;align-items:center;justify-content:center;animation:fadeIn 0.2s ease;';
  successOverlay.innerHTML = `
    <div style="background:var(--white);border-radius:20px;padding:24px;width:85%;max-width:300px;box-shadow:0 16px 48px rgba(0,0,0,0.3);animation:slideUp 0.3s ease;text-align:center;">
      <div style="font-size:3rem;margin-bottom:8px;">✅</div>
      <div style="font-weight:700;font-size:1.1rem;color:var(--gold);">${en ? 'Purchase Successful!' : '购买成功！'}</div>
      <p style="font-size:0.85rem;color:var(--ink-light);margin-top:8px;">${pack.draws} ${en ? 'draw tokens added' : '个抽卡代币已到账'}</p>
      <div style="font-size:0.75rem;color:var(--ink-light);opacity:0.6;margin-top:4px;">${en ? 'Balance: ' + getPaidDraws() + ' tokens' : '余额：' + getPaidDraws() + ' 个代币'}</div>
      <button class="btn btn-primary" onclick="this.closest('div[style]').parentElement.remove();renderCards();setTimeout(()=>flipCard(),400)" style="width:100%;margin-top:16px;">🎴 ${en ? 'Start Drawing!' : '开始抽卡！'}</button>
    </div>
  `;
  document.body.appendChild(successOverlay);
}

// ─── 每日卡片页（翻牌） ───
function renderCards() {
  document.querySelector('.header').style.display = 'block';
  document.querySelector('.nav-bar').style.display = 'flex';
  updateNav('cards');

  const en = I18N.lang === 'en';
  const container = document.getElementById('cards-content');
  const remaining = getDailyDrawsRemaining();
  const paidTokens = getPaidDraws();
  const canDraw = remaining > 0 || paidTokens > 0;
  const totalAvailable = remaining + paidTokens;
  const col = getCardCollection();
  const collected = Object.keys(col).length;
  const totalCards = TCM_CARDS.length;

  container.innerHTML = `
    <div style="padding:20px 0 60px;">
      <!-- Stats bar -->
      <div style="display:flex;justify-content:space-between;margin-bottom:16px;padding:0 4px;">
        <div style="text-align:center;">
          <div style="font-size:1.3rem;font-weight:700;color:var(--clay-red);">${remaining}</div>
          <div style="font-size:0.7rem;color:var(--ink-light);opacity:0.6;">${en ? 'Free' : '免费'}</div>
        </div>
        <div style="text-align:center;">
          <div style="font-size:1.3rem;font-weight:700;color:var(--gold);">${paidTokens}</div>
          <div style="font-size:0.7rem;color:var(--ink-light);opacity:0.6;">${en ? 'Tokens' : '代币'}</div>
        </div>
        <div style="text-align:center;">
          <div style="font-size:1.3rem;font-weight:700;color:var(--green);">${collected}</div>
          <div style="font-size:0.7rem;color:var(--ink-light);opacity:0.6;">${en ? 'Collected' : '已收藏'}</div>
        </div>
        <div style="text-align:center;">
          <div style="font-size:1.3rem;font-weight:700;color:var(--ink-light);">${totalCards}</div>
          <div style="font-size:0.7rem;color:var(--ink-light);opacity:0.6;">${en ? 'Total' : '总卡片'}</div>
        </div>
      </div>

      <!-- Card area -->
      <div id="card-wrapper" style="min-height:360px;display:flex;align-items:center;justify-content:center;">
        <div id="card-area" style="width:100%;max-width:320px;margin:0 auto;">
          ${canDraw ? `
            <div id="the-card" class="card-flip-container" onclick="flipCard()">
              <div class="card-flip-inner" id="card-inner">
                <div class="card-face card-back" style="background:linear-gradient(135deg,var(--clay-red),#6B1F1F);border-radius:16px;padding:30px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:300px;box-shadow:0 8px 32px var(--shadow);">
                  <div style="font-size:4rem;margin-bottom:12px;">☯️</div>
                  <div style="color:var(--gold-light);font-size:1rem;font-weight:300;letter-spacing:2px;">${en ? 'TAP TO DRAW' : '点击抽卡'}</div>
                  <div style="color:var(--gold-light);opacity:0.5;font-size:0.7rem;margin-top:8px;">
                    (${remaining > 0 ? (en ? totalAvailable + ' draws' : '剩余 ' + totalAvailable + ' 次') : (en ? paidTokens + ' token(s)' : paidTokens + ' 个代币')})
                  </div>
                </div>
                <div class="card-face card-front" style="background:var(--white);border-radius:16px;padding:24px;min-height:300px;display:flex;flex-direction:column;box-shadow:0 8px 32px var(--shadow);transform:rotateY(180deg);">
                </div>
              </div>
            </div>
          ` : `
            <div style="text-align:center;padding:50px 20px 40px;background:var(--paper);border-radius:16px;">
              <div style="font-size:3rem;">😴</div>
              <p style="color:var(--ink-light);margin-top:12px;font-weight:600;">${en ? 'No draws left!' : '次数用完了！'}</p>
              <p style="font-size:0.8rem;color:var(--ink-light);opacity:0.6;margin-top:4px;">
                ${en ? 'Come back tomorrow for ' + DAILY_FREE_DRAWS + ' free draws.' : '明天回来，每日免费 ' + DAILY_FREE_DRAWS + ' 次。'}
              </p>
              <button class="btn btn-primary" onclick="showCardPurchasePopup()" style="margin-top:16px;width:100%;">
                💎 ${en ? 'Purchase Extra Draws' : '购买额外抽卡'}
              </button>
            </div>
          `}
        </div>
      </div>

      <!-- Purchase button when draws available (for buying more) -->
      ${canDraw ? `
        <div style="text-align:center;margin-top:8px;">
          <button class="btn btn-ghost" onclick="showCardPurchasePopup()" style="font-size:0.75rem;opacity:0.6;">
            💎 ${en ? 'Buy more draws' : '购买额外抽卡'}
          </button>
        </div>
      ` : ''}

      <!-- After-flip actions (placeholder, filled by flipCard) -->
      <div id="post-flip-actions" style="display:none;margin-top:20px;"></div>

      <!-- Collection quick preview -->
      ${collected > 0 ? `
        <div style="margin-top:24px;">
          <div style="font-size:0.85rem;font-weight:600;margin-bottom:10px;">📚 ${en ? 'Recent Collection' : '近期收藏'}</div>
          <div style="display:flex;gap:8px;overflow-x:auto;padding:4px 0 8px;" id="collection-preview"></div>
          <button class="btn btn-ghost" style="font-size:0.8rem;margin-top:4px;" onclick="Router.go('card-collection')">${en ? 'See All →' : '查看全部 →'}</button>
        </div>
      ` : ''}
    </div>
  `;

  // Load collection preview icons
  if (collected > 0) {
    const preview = document.getElementById('collection-preview');
    if (preview) {
      const cardIds = Object.keys(col).map(Number).sort((a,b) => b-a).slice(0, 12);
      cardIds.forEach(id => {
        const card = TCM_CARDS.find(c => c.id === id);
        if (card) {
          const rarityStyle = TCM_CARD_RARITY[card.rarity];
          const span = document.createElement('span');
          span.style.cssText = `width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0;border:1.5px solid ${rarityStyle.color};background:${rarityStyle.bg};`;
          span.textContent = card.icon;
          preview.appendChild(span);
        }
      });
    }
  }
}

let _currentFlippedCard = null;

// Store the current card for the flip
function flipCard() {
  const inner = document.getElementById('card-inner');
  if (!inner) return;
  if (inner.classList.contains('flipped')) return; // already flipped

  // Determine draw type
  const isFreeDraw = getDailyDrawsRemaining() > 0;

  // Pick a random card
  const pool = TCM_CARDS;
  const card = pool[Math.floor(Math.random() * pool.length)];
  _currentFlippedCard = card;

  const en = I18N.lang === 'en';
  const catInfo = TCM_CARD_CATEGORIES[card.cat] || { name: { en: '', zh: '' }, icon: '📋' };
  const rarityStyle = TCM_CARD_RARITY[card.rarity];

  // Build card front
  const front = inner.querySelector('.card-front');
  front.innerHTML = `
    <div style="display:flex;flex-direction:column;height:100%;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
        <span style="font-size:1.8rem;">${card.icon}</span>
        <span style="font-size:0.65rem;padding:2px 8px;border-radius:8px;color:${rarityStyle.color};background:${rarityStyle.bg};font-weight:600;">${rarityStyle.label[en?'en':'zh']}</span>
      </div>
      <div style="font-weight:600;font-size:0.95rem;color:var(--clay-red);line-height:1.3;">${en ? card.t.en : card.t.zh}</div>
      <div style="font-size:0.8rem;color:var(--ink-light);line-height:1.6;margin-top:8px;flex:1;">${en ? card.d.en : card.d.zh}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:10px;border-top:1px solid var(--paper-dark);">
        <span style="font-size:0.65rem;color:var(--ink-light);opacity:0.5;">${catInfo.icon} ${en ? catInfo.name.en : catInfo.name.zh}</span>
        <span style="font-size:0.65rem;color:var(--ink-light);opacity:0.3;">#${card.id}</span>
      </div>
    </div>
  `;

  // Animate flip
  inner.classList.add('flipped');

  // Auto-collect
  addCardToCollection(card.id);
  const colCount = getCardCollection()[card.id] || 0;

  // Consume this draw
  if (isFreeDraw) {
    incrementDailyDraws();
  } else {
    consumePaidDraw();
  }

  // Remaining after this draw
  const remFree = getDailyDrawsRemaining();
  const remPaid = getPaidDraws();

  // Show post-flip actions
  const actions = document.getElementById('post-flip-actions');
  if (actions) {
    const canDrawMore = remFree > 0 || remPaid > 0;
    actions.innerHTML = `
      <div style="text-align:center;padding:8px;margin-bottom:12px;">
        <span style="font-size:0.8rem;color:var(--green);">
          ✅ ${en ? 'Added to collection' : '已收入卡集'}
          ${colCount > 1 ? '×' + colCount : ''}
        </span>
      </div>
      <div style="display:flex;gap:12px;">
        ${canDrawMore ? `<button class="btn" style="flex:1;background:var(--cream);color:var(--ink);border:1px solid var(--paper-dark);font-size:0.9rem;" onclick="onDrawAgain()">🎴 ${en ? 'Draw Another' : '再抽一张'}</button>` : `<button class="btn" style="flex:1;background:var(--cream);color:var(--ink);border:1px solid var(--paper-dark);font-size:0.9rem;" onclick="showCardPurchasePopup()">💎 ${en ? 'Buy Draws' : '购买抽卡'}</button>`}
        <button class="btn btn-primary" style="flex:1;font-size:0.9rem;" onclick="Router.go('card-collection')">📚 ${en ? 'My Collection' : '查看卡集'}</button>
      </div>
    `;
    actions.style.display = 'block';
  }
}

// ─── 卡片按钮回调 ───
function onDrawAgain() {
  renderCards();
  setTimeout(() => flipCard(), 400);
}

// ─── 卡片收藏页 ───
function renderCardCollection() {
  document.querySelector('.header').style.display = 'block';
  document.querySelector('.nav-bar').style.display = 'flex';
  updateNav('card-collection');

  const en = I18N.lang === 'en';
  const container = document.getElementById('collection-content');
  const col = getCardCollection();
  const raw = localStorage.getItem('tcm_cards_collected');
  const cardIds = Object.keys(col).map(Number).sort((a,b) => a-b);
  const total = cardIds.length;

  let html = `
    <div style="padding:20px 0 60px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <h2 style="font-size:1.1rem;color:var(--clay-red);">📚 ${en ? 'My Card Collection' : '我的卡片集'}</h2>
        <span style="font-size:0.8rem;color:var(--ink-light);opacity:0.6;">${total} / ${TCM_CARDS.length}</span>
      </div>
      <!-- DEBUG: show raw localStorage data -->
      <div style="background:#f5f5f5;padding:8px;border-radius:8px;margin-bottom:12px;font-size:0.65rem;color:#666;word-break:break-all;">
        <b>DEBUG</b> — Stored: ${raw || '(empty)'} | Total TCM_CARDS: ${TCM_CARDS.length}
        ${total === 0 ? `<button class="btn btn-ghost" style="font-size:0.65rem;padding:2px 6px;margin-left:8px;" onclick="debugSaveTest()">🔧 Save Test</button>` : ''}
      </div>
  `;

  if (total === 0) {
    html += `
      <div style="text-align:center;padding:60px 20px;background:var(--paper);border-radius:16px;">
        <div style="font-size:3rem;">🃏</div>
        <p style="color:var(--ink-light);margin-top:12px;">${en ? 'No cards collected yet' : '还没有收藏卡片'}</p>
        <p style="font-size:0.8rem;color:var(--ink-light);opacity:0.6;margin-top:4px;">
          ${en ? 'Go draw your first daily card!' : '去抽你的第一张每日卡片吧！'}
        </p>
        <button class="btn btn-primary" onclick="Router.go('cards')" style="margin-top:16px;">
          🃏 ${en ? 'Draw Now' : '去抽卡'}
        </button>
      </div>
    `;
  } else {
    html += `<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">`;
    cardIds.forEach((cardId, idx) => {
      const card = TCM_CARDS.find(c => c.id === cardId);
      if (!card) return;
      const count = col[cardId];
      const rarityStyle = TCM_CARD_RARITY[card.rarity];
      html += `
        <div class="card-collection-item" onclick="showCardDetail(${cardId})" style="background:var(--white);border:1.5px solid ${rarityStyle.color};border-radius:12px;padding:14px;cursor:pointer;transition:transform 0.15s;position:relative;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <span style="font-size:1.5rem;">${card.icon}</span>
            <span style="font-size:0.6rem;padding:1px 6px;border-radius:6px;color:${rarityStyle.color};background:${rarityStyle.bg};font-weight:600;">${rarityStyle.label[en?'en':'zh']}</span>
          </div>
          <div style="font-size:0.8rem;font-weight:600;color:var(--ink);line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
            ${en ? card.t.en : card.t.zh}
          </div>
          ${count > 1 ? `<div style="position:absolute;top:-6px;right:-6px;background:var(--clay-red);color:var(--gold-light);font-size:0.65rem;font-weight:700;padding:2px 8px;border-radius:8px;">×${count}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  html += `
      <button class="btn btn-ghost" onclick="Router.go('cards')" style="width:100%;margin-top:16px;">🎴 ${en ? '← Back to Card Draw' : '← 返回抽卡'}</button>
    </div>
  `;

  container.innerHTML = html;
}

// ─── 卡片详情弹窗 ───
function showCardDetail(cardId) {
  const card = TCM_CARDS.find(c => c.id === cardId);
  if (!card) return;
  const en = I18N.lang === 'en';
  const catInfo = TCM_CARD_CATEGORIES[card.cat] || { name: { en: '', zh: '' }, icon: '📋' };
  const rarityStyle = TCM_CARD_RARITY[card.rarity];
  const col = getCardCollection();
  const count = col[cardId] || 0;

  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn 0.2s ease;';
  overlay.innerHTML = `
    <div style="background:var(--white);border-radius:16px;padding:28px;max-width:340px;width:100%;max-height:80vh;overflow-y:auto;animation:slideUp 0.25s ease;box-shadow:0 16px 48px rgba(0,0,0,0.2);">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
        <span style="font-size:2.2rem;">${card.icon}</span>
        <span style="font-size:0.65rem;padding:2px 10px;border-radius:8px;color:${rarityStyle.color};background:${rarityStyle.bg};font-weight:600;">${rarityStyle.label[en?'en':'zh']}</span>
        ${count > 1 ? `<span style="font-size:0.65rem;color:var(--ink-light);opacity:0.5;">×${count}</span>` : ''}
      </div>
      <div style="font-weight:600;font-size:1rem;color:var(--clay-red);margin-bottom:8px;">${en ? card.t.en : card.t.zh}</div>
      <div style="font-size:0.85rem;color:var(--ink-light);line-height:1.7;">${en ? card.d.en : card.d.zh}</div>
      <div style="margin-top:14px;padding-top:10px;border-top:1px solid var(--paper-dark);display:flex;justify-content:space-between;">
        <span style="font-size:0.7rem;color:var(--ink-light);opacity:0.5;">${catInfo.icon} ${en ? catInfo.name.en : catInfo.name.zh}</span>
        <span style="font-size:0.7rem;color:var(--ink-light);opacity:0.3;">#${card.id}</span>
      </div>
      <button class="btn btn-primary" style="width:100%;margin-top:16px;" id="btn-close-card-detail">${en ? 'Close' : '关闭'}</button>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector('#btn-close-card-detail').onclick = () => overlay.remove();
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
}

// ─── 语言切换 ───
function switchLanguage() {
  try {
    I18N.lang = I18N.lang === 'en' ? 'zh' : 'en';
    updateHeaderLang();
    updateNavLang();
    updateAuthLang();
    showToast(I18N.lang === 'en' ? 'Language: English' : '语言：中文');
    // Re-render current page
    const page = document.querySelector('.page.active');
    if (page) {
      const pageId = page.id;
      if (pageId === 'page-login') renderLogin();
      else if (pageId === 'page-register') renderRegister();
      else if (pageId === 'page-menu') renderMenu();
      else if (pageId === 'page-quiz') renderQuiz();
      else if (pageId === 'page-result') renderResult();
      else if (pageId === 'page-vip') renderVip();
      else if (pageId === 'page-payment') renderPayment();
      else if (pageId === 'page-tcm') renderTcm();
      else if (pageId === 'page-cards') renderCards();
      else if (pageId === 'page-card-collection') renderCardCollection();
      else if (pageId === 'page-alarms') Alarms.render();
      else if (pageId === 'page-profile') renderProfile();
    }
  } catch(e) {
    console.error('switchLanguage error:', e);
    // Fallback: force reload after language change
    I18N.lang = I18N.lang === 'en' ? 'zh' : 'en';
    document.location.reload();
  }
}

function updateHeaderLang() {
  const btn = document.getElementById('lang-toggle');
  if (!btn) return;
  btn.textContent = I18N.lang === 'en' ? '中' : 'EN';
  // Ensure click handler (in case inline onclick is blocked)
  btn.onclick = switchLanguage;
  setText('header-title', I18N.t('TCM Constitution Quiz', '中医体质自测'));
  setText('header-sub', I18N.t('60 Questions · 21 Syndromes · Full Assessment', '60题 · 21证型 · 全面评估'));
}

function updateNavLang() {
  setText('nav-label-home', I18N.t('Home', '首页'));
  setText('nav-label-quiz', I18N.t('Quiz', '测评'));
  setText('nav-label-cards', I18N.t('Cards', '抽卡'));
  setText('nav-label-history', I18N.t('History', '历史'));
  setText('nav-label-profile', I18N.t('Profile', '我的'));
}

function updateAuthLang() {
  const isEn = I18N.lang === 'en';
  // Login page
  const li = document.getElementById('login-title');
  if (li) li.textContent = isEn ? 'TCM Constitution Quiz' : '中医体质自测';
  const ls = document.getElementById('login-subtitle');
  if (ls) ls.textContent = isEn ? '60 Questions · 21 Syndromes · Know Your Body' : '60题覆盖21个证型 · 了解你的体质';
  const lu = document.getElementById('login-label-user');
  if (lu) lu.textContent = isEn ? 'Username' : '用户名';
  const lp = document.getElementById('login-label-pass');
  if (lp) lp.textContent = isEn ? 'Password' : '密码';
  const lb = document.getElementById('login-btn');
  if (lb) lb.textContent = isEn ? 'Log In' : '登 录';
  const lsw = document.getElementById('login-switch');
  if (lsw) lsw.innerHTML = isEn ? 'No account yet? <a id="login-to-register">Register now</a>' : '还没有账号？<a id="login-to-register">立即注册</a>';
  const at = document.getElementById('login-to-register');
  if (at) at.onclick = (e) => { e.preventDefault(); Router.go('register'); };

  // Register page
  const rt = document.getElementById('reg-title');
  if (rt) rt.textContent = isEn ? 'Register' : '注册账号';
  const rs = document.getElementById('reg-subtitle');
  if (rs) rs.textContent = isEn ? 'Create an account to start your assessment' : '创建账号开始体质测评';
  const ru = document.getElementById('reg-label-user');
  if (ru) ru.textContent = isEn ? 'Username' : '用户名';
  const rp = document.getElementById('reg-label-pass');
  if (rp) rp.textContent = isEn ? 'Password' : '密码';
  const rc = document.getElementById('reg-label-confirm');
  if (rc) rc.textContent = isEn ? 'Confirm Password' : '确认密码';
  const rb = document.getElementById('reg-btn');
  if (rb) rb.textContent = isEn ? 'Register' : '注 册';
  const rsw = document.getElementById('reg-switch');
  if (rsw) rsw.innerHTML = isEn ? 'Already have an account? <a id="register-to-login">Log in</a>' : '已有账号？<a id="register-to-login">返回登录</a>';
  const rl = document.getElementById('register-to-login');
  if (rl) rl.onclick = (e) => { e.preventDefault(); Router.go('login'); };

  // Auth lang toggle button text
  const alt = document.getElementById('auth-lang-toggle');
  if (alt) alt.textContent = isEn ? '中' : 'EN';
  const rlt = document.getElementById('reg-lang-toggle');
  if (rlt) rlt.textContent = isEn ? '中' : 'EN';

  // Placeholder text on inputs
  document.getElementById('login-username')?.setAttribute('placeholder', isEn ? 'Enter username' : '输入用户名');
  document.getElementById('login-password')?.setAttribute('placeholder', isEn ? 'Enter password' : '输入密码');
  document.getElementById('register-username')?.setAttribute('placeholder', isEn ? '2-20 characters' : '2-20个字符');
  document.getElementById('register-password')?.setAttribute('placeholder', isEn ? 'At least 4 characters' : '至少4个字符');
  document.getElementById('register-confirm')?.setAttribute('placeholder', isEn ? 'Confirm password' : '再次输入密码');
}

// ═══════════════════════════════════════════════
// 初始化
// ═══════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
  // Init i18n
  I18N.init();

  // Setup nav
  setupNav();

  // Update header language
  updateHeaderLang();

  // Check login state
  if (Auth.isLoggedIn()) {
    afterLogin();
  } else {
    document.querySelector('.header').style.display = 'none';
    document.querySelector('.nav-bar').style.display = 'none';
    Router.go('login');
  }

  // Global lang-toggle click handler (catches all lang-toggle buttons, even if re-rendered)
  document.addEventListener('click', function(e) {
    const btn = e.target.closest('.lang-toggle');
    if (btn) switchLanguage();
  });
});
