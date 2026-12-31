(function () {
  'use strict';

  if (window.qrcode && qrcode.stringToBytesFuncs && qrcode.stringToBytesFuncs['UTF-8']) {
    qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
  }

  /* ===================== 基本配置（想改名字/网址只改这里） ===================== */
  const CONFIG = {
    AUTHOR_NAME: '默',
    AUTHOR_WISH: '27年多见面，见不到也要照顾好自己',
    TARGET_TS: new Date('2027-01-01T00:00:00+08:00').getTime(),
    SITE_URL: 'https://686499.github.io/'
  };

  const DESTINATIONS = [
    { code: 'BZN', name: '不再内耗' },
    { code: 'ZSQ', name: '早睡早起' },
    { code: 'ZYW', name: '自由无限' },
    { code: 'BSB', name: '变帅变美' },
    { code: 'YBG', name: '永不挂科' },
    { code: 'KYC', name: '看演唱会或演出' },
    { code: 'JJL', name: '见见老友' },
    { code: 'JRT', name: '家人团聚' },
    { code: 'STJ', name: '身体健康' },
    { code: 'SHM', name: '生活美满' },
    { code: 'PPA', name: '平平安安' },
    { code: 'BF', name: '暴富' },
    { code: 'XYY', name: '学业有成' },
    { code: 'SYY', name: '事业有成' }
  ];

  // 专属彩蛋：aliases 里的任一名字都会触发；文案保持发起人原话
  const SPECIAL = [
    {
      aliases: ['蜥蜴', '施毅'],
      title: '凌晨烧烤局之约',
      text: '还记得我们凌晨出去吃烧烤吗？2027，有空继续！啥时候让我当伴郎？？？'
    },
    {
      aliases: ['薛颢德', '小蛋糕'],
      title: '晚风、单车与天柱山',
      text: '还记得我们一起骑车下晚自习兜风，一起爬天柱山吗？有空再来几次！'
    },
    {
      aliases: ['韩竟锐'],
      title: '薯条多重奏加场',
      text: '薯条多重奏吃得胀死了吧！'
    },
    {
      aliases: ['朱孟泽'],
      tag: '老友专座 · 专属祝福',
      title: '老友专座，一路顺风',
      text: '新年万事顺意，愿你 2027 想去的地方都能成行，想见的人都能见到！'
    },
    {
      aliases: ['张文凤', '张老师'],
      tag: '师长专属 · 敬赠恩师',
      sign: '—— 学生 默 敬上',
      title: '三尺讲台春风暖',
      text: '祝我高中三年最好的化学老师2027年顺顺利利，得偿所愿！'
    },
    {
      aliases: ['高云云', '高老师'],
      tag: '师长专属 · 敬赠恩师',
      sign: '—— 学生 默 敬上',
      title: '山川万里皆胜意',
      text: '祝我遇到过最好的地理老师2027年生活美满，顺心如意，小朋友也健康快乐长大！'
    },
    {
      aliases: ['王总', '王哥'],
      tag: '兄弟专属 · 敬赠王哥',
      title: '宏图大展步步高',
      text: '祝我王哥2027年红红火火，事业蒸蒸日上！'
    }
  ];

  const BLESSINGS = [
    { tag: '上上签 · 睡眠', title: '一夜无梦到天明', body: '2027 年倒头就睡、闹钟叫不醒，黑眼圈退散，每天都睡到自然醒的边儿上。', code: 'SLEEP-07' },
    { tag: '上上签 · 心态', title: '心无挂碍万事轻', body: '别人的一句话不再反复咀嚼，内耗止于今晚，明天醒来只剩轻松。', code: 'EASE-01' },
    { tag: '上上签 · 学业', title: '考的全会蒙的全对', body: '重点刚好都复习过，平时分稳稳到手，成绩单上没有一个需要心跳的数字。', code: 'PASS-60' },
    { tag: '上上签 · 财富', title: '钱包慢慢鼓起来', body: '该来的稿费、奖学金、红包和奖金都在路上，想买的东西刚好都在打折。', code: 'RICH-88' },
    { tag: '上上签 · 见面', title: '想见的人都在身边', body: '不用隔着屏幕说好久不见，2027 的饭桌上永远多给你留一双筷子。', code: 'MEET-01' },
    { tag: '上上签 · 自由', title: '风往哪儿吹就往哪儿走', body: '有说走就走的底气，也有随时停下的自由，想去的地方今年一定出发。', code: 'FREE-99' },
    { tag: '上上签 · 颜值', title: '随手一拍都好看', body: '理发师永远听懂你的意思，原相机直出生图，镜子里的自己怎么看怎么顺眼。', code: 'GLOW-18' },
    { tag: '上上签 · 演出', title: '抢票手速全场第一', body: '想看的演唱会一开票就抢到好位置，全场大合唱时你就在灯光下。', code: 'LIVE-05' },
    { tag: '上上签 · 平安', title: '岁岁常安无事绊', body: '出门一路绿灯，航班高铁都不晚点，平平安安就是最大的富贵。', code: 'SAFE-24' },
    { tag: '上上签 · 事业', title: '所行皆坦途', body: '努力都被看见，付出都有回响，贵人刚好坐在你旁边。', code: 'RISE-06' },
    { tag: '上上签 · 团圆', title: '灯火可亲饭菜热', body: '家里永远有热汤热饭，每次推开门都有人笑着问你吃了没。', code: 'HOME-12' },
    { tag: '上上签 · 好运', title: '好事成双不落地', body: '随手抽的奖能中，随口说的话能灵，2027 的运气值偷偷上调了百分之五十。', code: 'LUCK-66' },
    { tag: '中吉签 · 松弛', title: '慢慢来反而快', body: '不用拿别人的进度条惩罚自己，你的花期就在前面的路口。', code: 'SLOW-11' },
    { tag: '上上签 · 干饭', title: '饭搭子永不缺席', body: '烧烤有人陪，奶茶第二杯半价有人拼，凌晨想吃的那一口永远有人一起去。', code: 'FOOD-02' },
    { tag: '上上签 · 勇气', title: '想说的话都说出口', body: '喜欢的人敢去认识，想争的机会敢举手，不再让遗憾替你做决定。', code: 'BOLD-10' },
    { tag: '上上签 · 运气', title: '转角遇到小惊喜', body: '忘带伞那天刚好停雨，赶末班车时司机刚好在等你。', code: 'LUCK-21' },
    { tag: '中吉签 · 蓄力', title: '把日子过成积累', body: '每天进步一点点，到了年底回头看，自己已经走了好远。', code: 'STEP-30' },
    { tag: '上上签 · 豁达', title: '旧账清零向前看', body: '2026 没做好的都翻篇，你不是欠了自己一个交代，而是马上有新故事。', code: 'FRESH-1' },
    { tag: '上上签 · 健康', title: '腿脚有劲精神足', body: '爬山不喘，熬夜不难，换季不感冒，体测八百米一口气跑完。', code: 'FIT-202' },
    { tag: '上上签 · 知己', title: '有人懂你的奇奇怪怪', body: '抛出去的梗永远有人接，分享的日常条条都有回应。', code: 'PAL-520' },
    { tag: '中吉签 · 笃定', title: '山高路远慢慢来', body: '答不了的题先放一放，2027 会把它变成一道送分题。', code: 'CALM-22' },
    { tag: '上上签 · 欢喜', title: '小日子闪闪发光', body: '吃到好吃的、看到好看的晚霞、收到一句惦记，平凡的一天也值得纪念。', code: 'JOY-365' },
    { tag: '上上签 · 前程', title: '下一站就是上岸', body: '所有煎熬都有期限，2027 年你会站在想去的地方回头看。', code: 'LAND-01' },
    { tag: '上上签 · 快乐', title: '笑得比烟花还响', body: '2027 年多一点毫无理由的大笑，少一点躲在被窝里的叹气。', code: 'HAHA-07' }
  ];

  const $ = (id) => document.getElementById(id);

  function safeStr(v, max) {
    if (!v) return '';
    return String(v).replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max || 16);
  }
  function lsGet(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  const params = new URLSearchParams(location.search);
  const urlTo = safeStr(params.get('to'), 16);
  const urlFrom = safeStr(params.get('from'), 16);
  const urlMsg = safeStr(params.get('msg'), 50);

  const state = {
    name: urlTo || (urlFrom ? CONFIG.AUTHOR_NAME : ''),
    from: urlFrom,
    msg: urlMsg,
    destinations: [],
    worry: '',
    bagPacked: false,
    draws: [],
    currentDraw: null,
    specialDrawnNames: {},
    currentScreen: 'screen-gate',
    baseUrlOverride: lsGet('mf_base_url'),
    zeroCelebrated: false,
    showRunning: false,
    soundOn: lsGet('mf_sound') !== 'off'
  };

  function findSpecial(name) {
    const clean = (s) => s.toLowerCase().replace(/\s+/g, '').trim();
    const raw = clean(name || '');
    if (!raw) return null;
    const parts = [raw];
    const m = String(name).match(/[（(]([^）)]+)[）)]/);
    if (m) parts.push(clean(m[1]));
    const beforeParen = clean(String(name).split(/[（(]/)[0]);
    if (beforeParen) parts.push(beforeParen);
    for (const item of SPECIAL) {
      for (const al of item.aliases) {
        if (parts.includes(clean(al))) return item;
      }
    }
    return null;
  }

  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ===================== 音效合成（Web Audio，零外部音频文件） ===================== */
  const SoundFX = (() => {
    let ctx = null, master = null, noiseBuf = null;
    function ensure() {
      if (!state.soundOn) return false;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try {
        if (!ctx) {
          ctx = new AC();
          const comp = ctx.createDynamicsCompressor();
          comp.threshold.value = -16;
          master = ctx.createGain();
          master.gain.value = 0.72;
          master.connect(comp);
          comp.connect(ctx.destination);
          noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
          const data = noiseBuf.getChannelData(0);
          for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        }
        if (ctx.state === 'suspended') ctx.resume();
        return true;
      } catch (e) { return false; }
    }
    function tone(freq, delay, dur, type, gain) {
      if (!ensure()) return;
      const t = ctx.currentTime + (delay || 0);
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain || 0.12, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + dur + 0.05);
    }
    function noise(delay, dur, filterType, f0, f1, gain) {
      if (!ensure()) return;
      const t = ctx.currentTime + (delay || 0);
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const f = ctx.createBiquadFilter();
      f.type = filterType;
      f.frequency.setValueAtTime(f0, t);
      if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gain, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(f); f.connect(g); g.connect(master);
      src.start(t); src.stop(t + dur + 0.05);
    }
    function bell(freq, delay, dur, vol) {
      tone(freq, delay, dur, 'sine', vol || 0.13);
      tone(freq * 2.01, delay, dur * 0.55, 'sine', (vol || 0.13) * 0.28);
      tone(freq * 3.0, delay, dur * 0.25, 'sine', (vol || 0.13) * 0.08);
    }
    return {
      unlock: ensure,
      chime() {
        bell(392.0, 0, 1.1, 0.11); bell(493.88, 0.16, 1.1, 0.11);
        bell(587.33, 0.32, 1.2, 0.11); bell(783.99, 0.5, 1.6, 0.1);
      },
      chimeSoft() { bell(659.25, 0, 0.8, 0.09); bell(987.77, 0.14, 1.1, 0.08); },
      stamp() { noise(0, 0.13, 'bandpass', 850, 300, 0.35); tone(120, 0, 0.16, 'sine', 0.28); },
      rattle() { for (let i = 0; i < 9; i++) noise(i * 0.055 + Math.random() * 0.015, 0.045, 'bandpass', 1800 + Math.random() * 900, 900, 0.14); },
      whoosh() { noise(0, 0.8, 'bandpass', 350, 2200, 0.13); },
      launch() { noise(0, 0.75, 'bandpass', 280, 1650, 0.1); },
      boom(big) {
        const v = big ? 0.5 : 0.3;
        noise(0, big ? 1.5 : 1.0, 'lowpass', 950, 75, v);
        tone(75, 0, 0.35, 'sine', big ? 0.28 : 0.16);
        for (let i = 0; i < (big ? 9 : 4); i++) {
          noise(0.25 + Math.random() * 0.85, 0.06, 'highpass', 2200, 1200, 0.08);
        }
      },
      tick(accent) { tone(accent ? 1318.5 : 880, 0, accent ? 0.9 : 0.35, 'sine', accent ? 0.2 : 0.12); },
      fuse() { noise(0, 1.08, 'highpass', 2600, 4200, 0.07); },
      melody() {
        const notes = [523.25, 659.25, 783.99, 1046.5, 880, 783.99, 659.25, 587.33, 523.25];
        notes.forEach((f, i) => bell(f, 0.15 + i * 0.22, 1.5, 0.085));
      }
    };
  })();

  function updateSoundIcon() {
    $('soundOnIcon').style.display = state.soundOn ? '' : 'none';
    $('soundOffIcon').style.display = state.soundOn ? 'none' : '';
  }

  /* ===================== Toast ===================== */
  let toastTimer = null;
  function showToast(text) {
    const t = $('toast');
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2400);
  }

  /* ===================== 二维码工具 ===================== */
  function getBaseUrl() {
    const override = (state.baseUrlOverride || CONFIG.SITE_URL || '').trim();
    if (override) {
      try {
        const u = new URL(override, location.href);
        u.search = ''; u.hash = '';
        if (!u.pathname.endsWith('/') && !u.pathname.endsWith('.html')) u.pathname += '/';
        return u.href;
      } catch (e) {}
    }
    if (location.protocol.indexOf('http') === 0) {
      const p = location.pathname.replace(/index\.html$/, '');
      return location.origin + p;
    }
    return location.href.split('?')[0].split('#')[0];
  }
  function isLocalUrl() {
    return location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/i.test(location.hostname);
  }
  function makeQr(text, fallbackText) {
    const opts = [[text, 'M', 0], [fallbackText || text, 'L', 0]];
    for (const [txt, ec, num] of opts) {
      try {
        const qr = qrcode(num, ec);
        qr.addData(txt);
        qr.make();
        return qr;
      } catch (e) {}
    }
    const qr = qrcode(4, 'L');
    qr.addData('2027');
    qr.make();
    return qr;
  }
  function drawQrOnCanvas(canvas, text, fallbackText) {
    const qr = makeQr(text, fallbackText);
    const n = qr.getModuleCount();
    const quiet = 4;
    const size = (n + quiet * 2);
    canvas.width = size * 4;
    canvas.height = size * 4;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#141d2d';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.isDark(r, c)) ctx.fillRect((c + quiet) * 4, (r + quiet) * 4, 4, 4);
      }
    }
    return qr;
  }
  function drawQrDirect(ctx, x, y, boxSize, text, fallbackText) {
    const qr = makeQr(text, fallbackText);
    const n = qr.getModuleCount();
    const quiet = 4;
    const cell = boxSize / (n + quiet * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, y, boxSize, boxSize);
    ctx.fillStyle = '#141d2d';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.isDark(r, c)) {
          ctx.fillRect(x + (c + quiet) * cell, y + (r + quiet) * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
  }

  /* ===================== 导航 ===================== */
  function goScreen(id) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    $(id).classList.add('active');
    state.currentScreen = id;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (id === 'screen-pass') renderPass(true);
    if (id === 'screen-fireworks') {
      prepareSkyLetter();
      syncNameFromInput();
    }
    if (id !== 'screen-fireworks') $('bigCountOverlay').hidden = true;
  }

  document.querySelectorAll('[data-go]').forEach((btn) => {
    btn.addEventListener('click', () => { SoundFX.unlock(); goScreen(btn.dataset.go); });
  });
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => { $(btn.dataset.close).hidden = true; });
  });
  document.querySelectorAll('.modal-backdrop').forEach((m) => {
    m.addEventListener('click', (e) => { if (e.target === m) m.hidden = true; });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('.modal-backdrop').forEach((m) => { m.hidden = true; });
  });

  $('brandHome').addEventListener('click', () => goScreen('screen-gate'));
  $('topCountdown').addEventListener('click', () => { SoundFX.unlock(); syncNameFromInput(); goScreen('screen-fireworks'); });
  $('soundToggle').addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    lsSet('mf_sound', state.soundOn ? 'on' : 'off');
    updateSoundIcon();
    if (state.soundOn) { SoundFX.unlock(); SoundFX.chimeSoft(); }
  });

  /* ===================== 屏幕 0：候机大厅 ===================== */
  const nameInput = $('guestNameInput');
  nameInput.value = state.name;

  if (state.from) {
    $('incomingNotice').hidden = false;
    $('incomingFrom').textContent = state.from;
  }

  function refreshVipHint() {
    const val = nameInput.value.trim();
    const sp = findSpecial(val);
    const hint = $('vipHint');
    if (sp) {
      hint.textContent = '已识别到老朋友「' + val + '」，给你留了一签专属彩蛋！';
      hint.classList.add('vip-active');
    } else {
      hint.textContent = '名字会印在登机牌上，也会在夜空里炸开。';
      hint.classList.remove('vip-active');
    }
  }
  function syncNameFromInput() {
    state.name = safeStr(nameInput.value, 16);
    if (nameInput.value !== state.name) nameInput.value = state.name;
    refreshVipHint();
  }
  nameInput.addEventListener('input', syncNameFromInput);
  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); $('startCheckinBtn').click(); }
  });
  nameInput.addEventListener('blur', syncNameFromInput);

  $('startCheckinBtn').addEventListener('click', () => {
    SoundFX.unlock();
    SoundFX.chime();
    syncNameFromInput();
    goScreen('screen-checkin');
  });
  $('skipToFireworksBtn').addEventListener('click', () => {
    SoundFX.unlock();
    syncNameFromInput();
    goScreen('screen-fireworks');
  });
  refreshVipHint();

  /* ===================== 屏幕 1：值机柜台 ===================== */
  function renderDestGrid() {
    const grid = $('destGrid');
    grid.innerHTML = '';
    DESTINATIONS.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const idx = state.destinations.findIndex((x) => x.code === d.code);
      btn.className = 'dest-chip' + (idx >= 0 ? ' selected' : '');
      const codeSpan = document.createElement('span');
      codeSpan.className = 'dest-code';
      codeSpan.textContent = d.code;
      const nameSpan = document.createElement('span');
      nameSpan.textContent = d.name;
      btn.appendChild(codeSpan);
      btn.appendChild(nameSpan);
      if (idx === 0) {
        const main = document.createElement('span');
        main.className = 'main-dot';
        main.textContent = '主';
        btn.appendChild(main);
      }
      btn.addEventListener('click', () => {
        SoundFX.unlock();
        const exist = state.destinations.findIndex((x) => x.code === d.code);
        if (exist >= 0) {
          state.destinations.splice(exist, 1);
          $('destWarn').textContent = '';
        } else {
          if (state.destinations.length >= 3) {
            $('destWarn').textContent = '最多选 3 个目的地哦，先取消一个再加新的吧。';
            showToast('最多选 3 个目的地');
            return;
          }
          state.destinations.push(d);
          $('destWarn').textContent = '';
        }
        updateDestCounter();
        renderDestGrid();
      });
      grid.appendChild(btn);
    });
  }
  function updateDestCounter() {
    $('destCounter').textContent = '已选 ' + state.destinations.length + ' / 3';
  }
  renderDestGrid();

  document.querySelectorAll('.worry-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.worry-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      $('worryInput').value = chip.dataset.worry;
      state.worry = chip.dataset.worry;
    });
  });
  $('worryInput').addEventListener('input', () => {
    const v = $('worryInput').value.trim();
    document.querySelectorAll('.worry-chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.worry === v);
    });
  });

  let bagTimers = [];
  function clearBagTimers() { bagTimers.forEach(clearTimeout); bagTimers = []; }

  $('packBtn').addEventListener('click', () => {
    SoundFX.unlock();
    clearBagTimers();
    const stage = $('luggageStage');
    const worry = safeStr($('worryInput').value, 24) || '旧年的小烦恼';
    state.worry = worry;
    $('worryInput').value = worry;

    stage.classList.remove('packing', 'departing');
    $('bagStamp').classList.remove('show');
    $('bagLabel').textContent = worry.length > 7 ? worry.slice(0, 7) + '…' : worry;
    void stage.offsetWidth;
    stage.classList.add('packing');
    $('packBtn').disabled = true;

    bagTimers.push(setTimeout(() => {
      $('bagStamp').classList.add('show');
      SoundFX.stamp();
      $('packStatus').textContent = '已封箱贴签：「' + worry + '」，正在装进货舱…';
    }, 560));
    bagTimers.push(setTimeout(() => {
      stage.classList.add('departing');
      SoundFX.whoosh();
    }, 1300));
    bagTimers.push(setTimeout(() => {
      stage.classList.remove('packing', 'departing');
      $('bagStamp').classList.remove('show');
      $('packStatus').textContent = '托运完成：「' + worry + '」已留在 2026，2027 不再经停。';
      $('packBtn').textContent = '重新打包';
      $('packBtn').disabled = false;
      state.bagPacked = true;
      SoundFX.chimeSoft();
    }, 2250));
  });

  $('toOracleBtn').addEventListener('click', () => {
    SoundFX.unlock();
    goScreen('screen-oracle');
  });

  /* ===================== 屏幕 2：心愿签 ===================== */
  let pool = [];
  let drawing = false;

  function refillPool() {
    pool = BLESSINGS.map((_, i) => i);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
  }
  refillPool();

  function buildDrawResult() {
    const sp = findSpecial(state.name);
    const nameKey = String(state.name || '').replace(/\s+/g, '').toLowerCase();
    if (sp && !state.specialDrawnNames[nameKey]) {
      state.specialDrawnNames[nameKey] = true;
      return {
        isVip: true,
        tag: sp.tag || '专属记忆舱 · 只为你开',
        sign: sp.sign || ('—— ' + CONFIG.AUTHOR_NAME),
        title: sp.title,
        body: sp.text,
        code: 'VIP-' + String(hashStr(state.name) % 900 + 100)
      };
    }
    if (!pool.length) refillPool();
    const idx = pool.pop();
    const b = BLESSINGS[idx];
    return { isVip: false, tag: b.tag, title: b.title, body: b.body, code: b.code };
  }

  function showSlip(item) {
    state.currentDraw = item;
    const card = $('slipCard');
    card.hidden = true;
    $('slipPlaceholder').hidden = true;
    card.classList.toggle('vip', !!item.isVip);
    $('slipTag').textContent = item.tag + '  ·  ' + item.code;
    $('slipTitle').textContent = item.title;
    $('slipBody').textContent = item.body;
    const authorEl = card.querySelector('.slip-author');
    if (authorEl) authorEl.textContent = item.sign || ('—— ' + CONFIG.AUTHOR_NAME);
    $('slipMeta').textContent = item.isVip ? '仅此一份 · 不可复制' : '幸运航班 NY2027 · 有效期一年';
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = '';
    card.hidden = false;
    renderHistory();
  }

  function renderHistory() {
    const wrap = $('drawHistory');
    wrap.innerHTML = '';
    state.draws.slice(0, 10).forEach((item, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'history-pill' + (item === state.currentDraw ? ' current' : '');
      b.textContent = (item.isVip ? '专属签' : '第' + (state.draws.length - i) + '签') + ' · ' + item.title;
      b.addEventListener('click', () => showSlip(item));
      wrap.appendChild(b);
    });
    $('drawCount').textContent = state.draws.length
      ? '已摇 ' + state.draws.length + ' 支签 · 当前签文会印在登机牌上'
      : '第 1 支签将由命运与机长共同签发';
  }

  function doDraw() {
    if (drawing) return;
    SoundFX.unlock();
    syncNameFromInput();
    drawing = true;
    $('drawBtn').disabled = true;
    $('drawBtn').textContent = '摇签中…';
    const svg = document.querySelector('.tube-svg');
    svg.classList.remove('shaking', 'stick-up');
    void svg.getBoundingClientRect();
    svg.classList.add('shaking', 'stick-up');
    SoundFX.rattle();

    setTimeout(() => {
      const item = buildDrawResult();
      state.draws.unshift(item);
      showSlip(item);
      SoundFX.chimeSoft();
    }, 620);
    setTimeout(() => {
      svg.classList.remove('shaking', 'stick-up');
      drawing = false;
      $('drawBtn').disabled = false;
      $('drawBtn').textContent = '再摇一支心愿签';
    }, 1080);
  }
  $('drawBtn').addEventListener('click', doDraw);
  $('tubeWrap').addEventListener('click', doDraw);

  $('toPassBtn').addEventListener('click', () => {
    SoundFX.unlock();
    SoundFX.chime();
    goScreen('screen-pass');
  });

  /* ===================== 屏幕 3：登机牌 ===================== */
  function getSeat(name) {
    const h = hashStr(name || 'NY2027');
    const rows = [27, 7, 17, 6, 16, 28, 88, 12];
    const cols = ['A', 'F', 'B', 'D', 'E', 'C'];
    return String(rows[h % rows.length]) + cols[(h >>> 4) % cols.length];
  }

  function renderBarcode(name) {
    const box = $('bpBarcode');
    box.innerHTML = '';
    let seed = hashStr('BAR' + name);
    for (let i = 0; i < 44; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const bar = document.createElement('i');
      bar.style.width = (1 + (seed % 3)) + 'px';
      if (seed % 7 === 0) bar.style.marginRight = '2px';
      box.appendChild(bar);
    }
  }

  function renderPass(animateStamp) {
    const name = state.name || safeStr(nameInput.value, 16) || '跨年旅客';
    state.name = name;
    const mainDest = state.destinations[0] || { code: 'PPA', name: '平平安安' };
    $('bpDestCode').textContent = mainDest.code;
    $('bpDestName').textContent = mainDest.name;
    $('bpPassenger').textContent = name;
    $('bpSeat').textContent = getSeat(name);
    const via = state.destinations.slice(1).map((d) => d.name).join(' · ');
    $('bpVia').textContent = via || '其余心愿在 2027 路上慢慢实现';
    $('bpBaggage').textContent = state.worry ? '已托运 · ' + state.worry : '轻装上阵（未托运行李）';

    const sp = findSpecial(name);
    if (sp) {
      $('bpQuote').textContent = sp.text;
    } else if (state.currentDraw) {
      $('bpQuote').textContent = state.currentDraw.body;
    } else {
      $('bpQuote').textContent = CONFIG.AUTHOR_WISH;
    }

    $('bpSerial').textContent = 'NY2027*' + String(hashStr(name) % 1000000).padStart(6, '0') + '*MO';
    renderBarcode(name);

    const base = getBaseUrl();
    const link = base + (base.includes('?') ? '&' : '?') + 'to=' + encodeURIComponent(name);
    drawQrOnCanvas($('bpQrCanvas'), link, base);

    if (animateStamp) {
      const st = $('bpStamp');
      st.classList.remove('stamp-pop');
      void st.offsetWidth;
      st.classList.add('stamp-pop');
      setTimeout(() => SoundFX.stamp(), 220);
    }
  }

  $('toFireworksBtn').addEventListener('click', () => {
    SoundFX.unlock();
    SoundFX.chime();
    goScreen('screen-fireworks');
  });
  $('passPosterBtn').addEventListener('click', () => {
    SoundFX.unlock();
    openPoster();
  });

  /* ===================== 屏幕 4：倒计时与烟花 ===================== */
  function prepareSkyLetter() {
    const name = state.name || safeStr(nameInput.value, 16);
    const sp = findSpecial(name);
    const bodyEl = $('skyLetterBody');
    const fromEl = $('skyLetterFrom');
    const signEl = $('skyLetterSign');
    if (state.msg) {
      bodyEl.textContent = state.msg;
      signEl.textContent = '—— ' + (state.from || '你的朋友');
      fromEl.hidden = false;
      fromEl.textContent = (state.from ? state.from + ' 为你定制的烟花祝福' : '为你定制的烟花祝福') + ' · 已随烟花送达';
    } else if (state.from && state.from !== CONFIG.AUTHOR_NAME) {
      bodyEl.textContent = sp ? sp.text : CONFIG.AUTHOR_WISH;
      signEl.textContent = '—— ' + state.from;
      fromEl.hidden = true;
    } else {
      bodyEl.textContent = sp ? sp.text : CONFIG.AUTHOR_WISH;
      signEl.textContent = (sp && sp.sign) ? sp.sign : ('—— ' + CONFIG.AUTHOR_NAME);
      fromEl.hidden = true;
    }
  }

  function formatClock(ts) {
    try {
      return new Intl.DateTimeFormat('zh-CN', {
        timeZone: 'Asia/Shanghai', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit'
      }).format(new Date(ts));
    } catch (e) {
      const d = new Date(ts);
      return [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':');
    }
  }

  let lastCountNum = -1;
  function tickClock() {
    const now = Date.now();
    const rem = CONFIG.TARGET_TS - now;
    const secTotal = Math.max(0, Math.ceil(rem / 1000));
    const hh = String(Math.floor(secTotal / 3600)).padStart(2, '0');
    const mm = String(Math.floor((secTotal % 3600) / 60)).padStart(2, '0');
    const ss = String(secTotal % 60).padStart(2, '0');

    $('boardClockText').textContent = formatClock(now) + ' 北京';

    if (rem <= 0) {
      $('topCountdownText').textContent = '2027 快乐';
      $('topCountdown').classList.add('arrived');
      $('boardStatusText').textContent = '已抵达 2027';
      $('fwClockLabel').textContent = '2027 已经抵达 · 新年快乐';
      $('fwHours').textContent = '00'; $('fwMinutes').textContent = '00'; $('fwSeconds').textContent = '00';
      $('clockProgressBar').style.width = '0%';
      $('fwHeroTitle').textContent = '2027，新年快乐';
      $('bigCountOverlay').hidden = true;

      if (!state.zeroCelebrated) {
        state.zeroCelebrated = true;
        $('midnightBanner').hidden = false;
        if (state.currentScreen === 'screen-fireworks' && $('autoMidnightToggle').checked) {
          runGrandShow();
        }
      }
    } else {
      $('topCountdownText').textContent = hh + ':' + mm + ':' + ss;
      if (rem < 3600000) $('boardStatusText').textContent = '最后登机';
      $('fwHours').textContent = hh; $('fwMinutes').textContent = mm; $('fwSeconds').textContent = ss;
      $('clockProgressBar').style.width = Math.max(0, Math.min(100, (rem / 86400000) * 100)).toFixed(2) + '%';

      if (state.currentScreen === 'screen-fireworks' && $('autoMidnightToggle').checked && rem <= 10050) {
        const num = Math.min(10, Math.ceil(rem / 1000));
        $('bigCountOverlay').hidden = false;
        if (num !== lastCountNum) {
          lastCountNum = num;
          $('bigCountNum').textContent = num;
          SoundFX.tick(false);
          const sb0 = getSkyBox();
          launchBurst(sb0.left + sb0.width * (0.15 + Math.random() * 0.7), sb0.top + sb0.height * (0.2 + Math.random() * 0.4), 0.75);
        }
      } else {
        $('bigCountOverlay').hidden = true;
      }
    }
  }
  setInterval(tickClock, 200);
  tickClock();

  $('midnightBannerBtn').addEventListener('click', () => {
    SoundFX.unlock();
    $('midnightBanner').hidden = true;
    goScreen('screen-fireworks');
    runGrandShow();
  });
  $('fwPosterBtn').addEventListener('click', () => { SoundFX.unlock(); openPoster(); });
  $('replayShowBtn').addEventListener('click', () => { SoundFX.unlock(); runGrandShow(); });

  /* ===================== 烟花引擎（Canvas） ===================== */
  const canvas = $('skyCanvas');
  const ctx = canvas.getContext('2d');
  let W = window.innerWidth, H = window.innerHeight, dpr = 1;
  let particles = [], rockets = [], rings = [];
  let stars = [];

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = [];
    for (let i = 0; i < 90; i++) {
      stars.push({ x: Math.random() * W, y: Math.random() * H * 0.85, r: Math.random() * 1.2 + 0.3, a: Math.random() * 0.5 + 0.2, s: Math.random() * 0.002 + 0.0008 });
    }
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const PALETTES = [
    ['#ffe29a', '#f4b942', '#fff6dc'],
    ['#ff7b6b', '#ffb199', '#ffd166'],
    ['#8fd3ff', '#ffe082', '#ffffff'],
    ['#6ee7c2', '#ffd97a', '#eafff7'],
    ['#e2b6ff', '#ffd166', '#fff1f7']
  ];

  function spawnSpark(x, y, vx, vy, color, life, size) {
    particles.push({
      kind: 'spark', x, y, px: x, py: y, vx, vy, color,
      life: life || 1, decay: (0.011 + Math.random() * 0.012) / (life || 1),
      size: size || (1.4 + Math.random() * 1.3), grav: 0.032
    });
  }

  function explodeBurst(x, y, scale, palIdx) {
    const pal = PALETTES[palIdx == null ? Math.floor(Math.random() * PALETTES.length) : palIdx % PALETTES.length];
    const count = Math.floor(70 * (scale || 1));
    const baseSpeed = (3.2 + Math.random() * 2.5) * (scale || 1);
    const ringAngleOffset = Math.random() * Math.PI;
    for (let i = 0; i < count; i++) {
      const ang = ringAngleOffset + (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const sp = baseSpeed * (0.72 + Math.random() * 0.34);
      spawnSpark(x, y, Math.cos(ang) * sp, Math.sin(ang) * sp, pal[i % pal.length], 1.05);
    }
    rings.push({ x, y, r: 4, maxR: 75 * (scale || 1), a: 0.65, color: pal[0] });
    SoundFX.boom((scale || 1) > 1.3);
  }

  function launchBurst(targetX, targetY, scale, palIdx) {
    const sx = targetX == null ? W * (0.18 + Math.random() * 0.64) : targetX;
    const sy = targetY == null ? H * (0.15 + Math.random() * 0.22) : targetY;
    rockets.push({
      x: sx + (Math.random() - 0.5) * 90, y: H + 10,
      tx: sx, ty: sy, speed: 10.5 + Math.random() * 4,
      color: '#ffe29a', scale: scale || 1, palIdx: palIdx, kind: 'burst'
    });
  }

  function sampleTextPoints(text) {
    const off = document.createElement('canvas');
    off.width = 640; off.height = 230;
    const octx = off.getContext('2d');
    let fs = 132;
    const fontFamily = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
    octx.font = '800 ' + fs + 'px ' + fontFamily;
    while (octx.measureText(text).width > 560 && fs > 44) {
      fs -= 4;
      octx.font = '800 ' + fs + 'px ' + fontFamily;
    }
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillStyle = '#ffffff';
    octx.fillText(text, 320, 118);

    const img = octx.getImageData(0, 0, 640, 230).data;
    const step = 4;
    const pts = [];
    for (let y = 0; y < 230; y += step) {
      for (let x = 0; x < 640; x += step) {
        if (img[(y * 640 + x) * 4 + 3] > 128) pts.push({ x, y });
      }
    }
    for (let i = pts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pts[i], pts[j]] = [pts[j], pts[i]];
    }
    const maxPts = 1650;
    const finalPts = pts.length > maxPts ? pts.slice(0, maxPts) : pts;
    const box = getSkyBox();
    const scale = Math.min(box.width * 0.88 / 580, box.height * 0.62 / 120, 1.2);
    const cx = box.left + box.width / 2, cy = box.top + box.height * 0.46;
    return finalPts.map((p) => ({
      tx: cx + (p.x - 320) * scale,
      ty: cy + (p.y - 118) * scale
    }));
  }

  function getSkyBox() {
    if (state.currentScreen === 'screen-fireworks') {
      const el = $('skyWindow');
      if (el) return el.getBoundingClientRect();
    }
    return { top: H * 0.06, height: H * 0.42, left: 0, width: W };
  }

  function launchTextFirework(text, paletteIdx) {
    const box = getSkyBox();
    const sx = box.left + box.width * 0.5 + (Math.random() - 0.5) * 30;
    rockets.push({
      x: sx, y: box.bottom + 40, tx: sx, ty: box.top + box.height * 0.46,
      speed: 14, kind: 'text', text, paletteIdx: paletteIdx || 0
    });
  }

  $('skyWindow').addEventListener('click', (e) => {
    SoundFX.unlock();
    $('skyHint').hidden = true;
    const r = getSkyBox();
    const x = Math.min(r.right - 30, Math.max(r.left + 30, e.clientX));
    const y = Math.min(r.bottom - 30, Math.max(r.top + 28, e.clientY));
    explodeBurst(x, y, 0.85);
  });
  $('skyWindow').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      $('skyHint').hidden = true;
      const r = getSkyBox();
      explodeBurst(r.left + r.width * (0.25 + Math.random() * 0.5), r.top + r.height * 0.45, 0.9);
    }
  });

  function spawnTextExplosion(target) {
    const pts = sampleTextPoints(target.text);
    const pal = PALETTES[target.paletteIdx % PALETTES.length];
    const now = performance.now();
    const cx = target.tx, cy = target.ty;
    pts.forEach((p) => {
      const ang = Math.random() * Math.PI * 2;
      const sp = Math.random() * 4.2;
      particles.push({
        kind: 'text', x: cx + (Math.random() - 0.5) * 40, y: cy + (Math.random() - 0.5) * 30,
        px: cx, py: cy, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
        tx: p.tx, ty: p.ty, color: pal[Math.floor(Math.random() * pal.length)],
        life: 1, holdUntil: now + 3900 + Math.random() * 350, seed: Math.random() * 10, size: 1.55 + Math.random() * 0.85
      });
    });
    rings.push({ x: cx, y: cy, r: 8, maxR: Math.min(W * 0.42, 220), a: 0.5, color: pal[0] });
    SoundFX.boom(true);
  }

  let lastAmbient = 0;
  let lastFrame = performance.now();

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) { lastFrame = now; return; }
    const dt = Math.min(2.2, (now - lastFrame) / 16.667);
    lastFrame = now;

    ctx.clearRect(0, 0, W, H);

    // 星空
    for (const s of stars) {
      const a = s.a + Math.sin(now * s.s + s.x) * 0.22;
      ctx.fillStyle = 'rgba(225,234,255,' + Math.max(0.05, a).toFixed(2) + ')';
      ctx.fillRect(s.x, s.y, s.r, s.r);
    }

    // 非烟花页时的远景稀疏烟花
    const onFw = state.currentScreen === 'screen-fireworks';
    if (now - lastAmbient > (onFw ? 6800 : 8200)) {
      lastAmbient = now;
      const sb = getSkyBox();
      launchBurst(sb.left + sb.width * (0.16 + Math.random() * 0.68), sb.top + sb.height * (0.18 + Math.random() * 0.35), 0.62, Math.floor(Math.random() * 5));
    }

    ctx.globalCompositeOperation = 'lighter';

    // 火箭
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      const dx = r.tx - r.x, dy = r.ty - r.y;
      const dist = Math.hypot(dx, dy);
      if (dist < r.speed * dt || r.y <= r.ty) {
        rockets.splice(i, 1);
        if (r.kind === 'text') spawnTextExplosion(r);
        else explodeBurst(r.tx, r.ty, r.scale, r.palIdx);
        continue;
      }
      r.x += (dx / dist) * r.speed * dt;
      r.y += (dy / dist) * r.speed * dt;
      ctx.strokeStyle = 'rgba(255,222,150,0.85)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(r.x - (dx / dist) * 12, r.y - (dy / dist) * 12);
      ctx.lineTo(r.x, r.y);
      ctx.stroke();
      if (Math.random() < 0.55) {
        spawnSpark(r.x, r.y, (Math.random() - 0.5) * 0.6, Math.random() * 0.8, '#f4b942', 0.35, 1);
      }
    }

    // 粒子
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.px = p.x; p.py = p.y;
      if (p.kind === 'text') {
        if (now < p.holdUntil) {
          p.vx += (p.tx - p.x) * 0.09 * dt;
          p.vy += (p.ty - p.y) * 0.09 * dt;
          p.vx *= Math.pow(0.76, dt);
          p.vy *= Math.pow(0.76, dt);
          p.life = 0.82 + Math.sin(now * 0.012 + p.seed) * 0.18;
        } else {
          p.vx *= Math.pow(0.986, dt);
          p.vy = p.vy * Math.pow(0.986, dt) + 0.05 * dt;
          p.life -= 0.0085 * dt;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      } else {
        p.vx *= Math.pow(0.985, dt);
        p.vy = p.vy * Math.pow(0.985, dt) + p.grav * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= p.decay * dt;
      }
      if (p.life <= 0.02 || p.y > H + 30) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.min(1, Math.max(0, p.life));
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.size;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.px - (p.x - p.px) * 1.6, p.py - (p.y - p.py) * 1.6);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // 扩散光环
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.r += (r.maxR - r.r) * 0.12 * dt;
      r.a -= 0.024 * dt;
      if (r.a <= 0.01) { rings.splice(i, 1); continue; }
      ctx.globalAlpha = r.a;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
  requestAnimationFrame(frame);

  /* 引线动画 + 整场烟花编排 */
  let showTimers = [];
  function runFuseThen(cb) {
    const path = $('fusePath');
    const spark = $('fuseSpark');
    const box = document.querySelector('.fuse-box');
    const svg = document.querySelector('.fuse-svg');
    let total = 320;
    try { total = path.getTotalLength(); } catch (e) {}
    spark.hidden = false;
    SoundFX.fuse();
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / 1050);
      try {
        const pt = path.getPointAtLength(total * t);
        const ptScreen = new DOMPoint(pt.x, pt.y).matrixTransform(svg.getScreenCTM());
        const b = box.getBoundingClientRect();
        spark.style.left = (ptScreen.x - b.left - 6) + 'px';
        spark.style.top = (ptScreen.y - b.top - 6) + 'px';
      } catch (e) {
        spark.style.left = (4 + t * 86) + '%';
        spark.style.top = '20px';
      }
      if (t < 1) requestAnimationFrame(step);
      else { spark.hidden = true; cb(); }
    }
    requestAnimationFrame(step);
  }

  function runGrandShow() {
    if (state.showRunning) {
      showToast('这一轮烟花正在盛放，稍等几秒～');
      return;
    }
    SoundFX.unlock();
    state.showRunning = true;
    const name = (state.name || safeStr(nameInput.value, 16) || '').trim();
    showTimers.forEach(clearTimeout);
    showTimers = [];

    const btn = $('igniteBtn');
    btn.disabled = true;
    btn.textContent = '烟花盛放中 · 抬头看夜空';

    $('skyHint').hidden = true;
    SoundFX.melody();
    const sb = getSkyBox();
    launchBurst(sb.left + sb.width * 0.24, sb.top + sb.height * 0.3, 0.85, 0);
    showTimers.push(setTimeout(() => launchBurst(sb.left + sb.width * 0.76, sb.top + sb.height * 0.28, 0.85, 1), 420));
    showTimers.push(setTimeout(() => launchBurst(sb.left + sb.width * 0.5, sb.top + sb.height * 0.2, 0.95, 2), 860));

    // 主角：名字烟花
    showTimers.push(setTimeout(() => {
      launchTextFirework(name || '2027', 0);
    }, 1200));

    // 第二幕：2027 数字烟花
    showTimers.push(setTimeout(() => {
      launchTextFirework('2027', 1);
      prepareSkyLetter();
      const letter = $('skyLetter');
      letter.style.boxShadow = '0 0 0 2px #ecd29b, 0 0 42px rgba(236,210,155,.35)';
      setTimeout(() => { letter.style.boxShadow = ''; }, 2600);
    }, 6100));

    // 尾幕：齐射
    for (let i = 0; i < 12; i++) {
      showTimers.push(setTimeout(() => {
        launchBurst(sb.left + sb.width * (0.12 + Math.random() * 0.76), sb.top + sb.height * (0.16 + Math.random() * 0.36), 0.72 + Math.random() * 0.25, i % 5);
      }, 8600 + i * 360));
    }

    showTimers.push(setTimeout(() => {
      state.showRunning = false;
      btn.disabled = false;
      btn.textContent = '再放一场烟花';
    }, 14200));
  }

  $('igniteBtn').addEventListener('click', () => {
    SoundFX.unlock();
    if (state.showRunning) { showToast('烟花正在盛放中，稍等几秒～'); return; }
    syncNameFromInput();
    runFuseThen(runGrandShow);
  });

  /* ===================== 9:16 海报绘制（原生 Canvas 1080×1920） ===================== */
  let posterCounter = 0;

  function roundRectPath(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function drawTracked(c, text, cx, y, tracking) {
    let total = 0;
    const widths = [];
    for (const ch of text) { const w = c.measureText(ch).width; widths.push(w); total += w + tracking; }
    total -= tracking;
    let x = cx - total / 2;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      c.fillText(ch, x, y);
      x += widths[i] + tracking;
    }
  }

  function wrapLines(c, text, maxWidth) {
    const lines = [];
    let line = '';
    for (const ch of String(text)) {
      if (ch === '\n') { lines.push(line); line = ''; continue; }
      const test = line + ch;
      if (c.measureText(test).width > maxWidth && line && !'，。！？、：；）】》”’'.includes(ch)) {
        lines.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function drawPosterFirework(c, cx, cy, radius, palette, rand) {
    const count = 72 + Math.floor(rand() * 30);
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + rand() * 0.05;
      const r1 = radius * (0.16 + rand() * 0.1);
      const r2 = radius * (0.78 + rand() * 0.22);
      const x1 = cx + Math.cos(ang) * r1, y1 = cy + Math.sin(ang) * r1;
      const x2 = cx + Math.cos(ang) * r2, y2 = cy + Math.sin(ang) * r2;
      const g = c.createLinearGradient(x1, y1, x2, y2);
      const col = palette[i % palette.length];
      g.addColorStop(0, 'rgba(255,220,140,0)');
      g.addColorStop(0.55, col);
      g.addColorStop(1, 'rgba(255,240,200,0.08)');
      c.strokeStyle = g;
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(x1, y1);
      c.quadraticCurveTo(
        cx + Math.cos(ang) * (r2 * 0.62), cy + Math.sin(ang) * (r2 * 0.62) + radius * 0.06,
        x2, y2 + radius * 0.13
      );
      c.stroke();
      c.fillStyle = palette[(i + 1) % palette.length];
      c.beginPath();
      c.arc(x2, y2 + radius * 0.13, 2.6, 0, Math.PI * 2);
      c.fill();
    }
    const glow = c.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.55);
    glow.addColorStop(0, 'rgba(255,215,130,0.24)');
    glow.addColorStop(1, 'rgba(255,215,130,0)');
    c.fillStyle = glow;
    c.beginPath(); c.arc(cx, cy, radius * 0.55, 0, Math.PI * 2); c.fill();
  }

  function generatePoster() {
    renderPass(false);
    const name = state.name || '跨年旅客';
    const seat = getSeat(name);
    const mainDest = state.destinations[0] || { code: 'PPA', name: '平平安安' };
    const sp = findSpecial(name);

    // 票内引文与下方主寄语分开，避免重复
    const ticketQuote = sp
      ? sp.text
      : (state.currentDraw ? state.currentDraw.body : CONFIG.AUTHOR_WISH);
    let mainQuote = CONFIG.AUTHOR_WISH;
    let mainSign = '—— 默';
    if (state.msg) {
      mainQuote = state.msg;
      mainSign = '—— ' + (state.from || '朋友');
    } else if (sp || state.currentDraw) {
      const viaNames = state.destinations.map((d) => d.name).slice(0, 3).join('、');
      mainQuote = viaNames ? '2027 愿你：' + viaNames + '，万事胜意。' : CONFIG.AUTHOR_WISH;
    }

    const pc = document.createElement('canvas');
    pc.width = 1080; pc.height = 1920;
    const c = pc.getContext('2d');
    const serif = '"Songti SC","STSong","SimSun",serif';
    const sans = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
    const mono = '"DIN Alternate","Bahnschrift",Consolas,monospace';

    // 夜空背景
    const bg = c.createLinearGradient(0, 0, 0, 1920);
    bg.addColorStop(0, '#07101f');
    bg.addColorStop(0.48, '#102647');
    bg.addColorStop(1, '#060b16');
    c.fillStyle = bg;
    c.fillRect(0, 0, 1080, 1920);

    posterCounter++;
    const rand = mulberry32(hashStr(name + 'poster') + posterCounter * 7919);

    for (let i = 0; i < 180; i++) {
      c.fillStyle = 'rgba(230,238,255,' + (rand() * 0.55 + 0.1).toFixed(2) + ')';
      const r = rand() * 1.8 + 0.6;
      c.beginPath(); c.arc(rand() * 1080, rand() * 1700, r, 0, Math.PI * 2); c.fill();
    }
    drawPosterFirework(c, 110, 125, 95, ['#ffd97a', '#f4b942'], rand);
    drawPosterFirework(c, 970, 125, 95, ['#ff8b7b', '#ffd166'], rand);
    drawPosterFirework(c, 1025, 360, 120, ['#8fd3ff', '#ffd97a'], rand);
    drawPosterFirework(c, 65, 1120, 115, ['#ffd97a', '#ff9b7a'], rand);
    drawPosterFirework(c, 1015, 1260, 135, ['#8fd3ff', '#ffd97a'], rand);
    drawPosterFirework(c, 105, 1355, 120, ['#6ee7c2', '#ffe082'], rand);
    drawPosterFirework(c, 975, 1355, 120, ['#ff8b7b', '#ffd166'], rand);

    // 标题与主寄语下方的柔光暗层，确保烟花背景下文字始终清晰
    const topScrim = c.createLinearGradient(0, 20, 0, 280);
    topScrim.addColorStop(0, 'rgba(7,16,31,0.3)');
    topScrim.addColorStop(0.5, 'rgba(7,16,31,0.82)');
    topScrim.addColorStop(1, 'rgba(7,16,31,0)');
    c.fillStyle = topScrim;
    c.fillRect(0, 20, 1080, 260);

    const botScrim = c.createLinearGradient(0, 1350, 0, 1800);
    botScrim.addColorStop(0, 'rgba(7,16,31,0)');
    botScrim.addColorStop(0.25, 'rgba(7,16,31,0.84)');
    botScrim.addColorStop(0.8, 'rgba(7,16,31,0.84)');
    botScrim.addColorStop(1, 'rgba(7,16,31,0)');
    c.fillStyle = botScrim;
    c.fillRect(0, 1350, 1080, 450);

    // 顶部标题
    c.textAlign = 'left';
    c.textBaseline = 'alphabetic';
    c.fillStyle = '#ecd29b';
    c.font = '22px ' + mono;
    drawTracked(c, 'MIDNIGHT AIRLINES  ·  NY2027', 540, 92, 5);

    c.textAlign = 'center';
    c.fillStyle = '#fbf5e8';
    c.font = 'bold 72px ' + serif;
    c.fillText('2027 午夜航班', 540, 182);

    c.fillStyle = '#d8c294';
    c.font = '26px ' + sans;
    c.fillText('把旧年托运 · 把心愿点燃', 540, 232);

    // 登机牌主体
    const bx = 80, by = 292, bw = 920, bh = 1032;
    c.save();
    c.shadowColor = 'rgba(0,0,0,0.45)';
    c.shadowBlur = 40; c.shadowOffsetY = 18;
    roundRectPath(c, bx, by, bw, bh, 26);
    c.fillStyle = '#f4ede0';
    c.fill();
    c.restore();

    // 顶部蓝色横条（裁剪在圆角内）
    c.save();
    roundRectPath(c, bx, by, bw, bh, 26);
    c.clip();
    c.fillStyle = '#10233f';
    c.fillRect(bx, by, bw, 90);
    c.restore();

    c.fillStyle = '#ecd29b';
    c.textAlign = 'left';
    c.font = 'bold 25px ' + sans;
    c.fillText('✦ 午夜航空 · MIDNIGHT AIR', bx + 34, by + 57);
    c.textAlign = 'right';
    c.font = '21px ' + mono;
    c.fillText('舱位 2027 · 经济舱升舱礼', bx + bw - 32, by + 56);

    // 航线大字
    c.textAlign = 'left';
    c.fillStyle = '#172238';
    c.font = 'bold 72px ' + mono;
    c.fillText('2026', bx + 36, by + 188);
    c.fillStyle = '#5e6778';
    c.font = '21px ' + sans;
    c.fillText('旧岁出发地', bx + 38, by + 222);

    c.textAlign = 'center';
    c.fillStyle = '#8b6929';
    c.font = 'bold 23px ' + mono;
    c.fillText('NY2027', bx + bw / 2, by + 134);
    c.strokeStyle = '#9b7a3c';
    c.lineWidth = 2;
    c.setLineDash([6, 6]);
    c.beginPath();
    c.moveTo(bx + 255, by + 172);
    c.lineTo(bx + bw - 255, by + 172);
    c.stroke();
    c.setLineDash([]);
    c.font = '26px ' + sans;
    c.fillStyle = '#172238';
    c.fillText('✈', bx + bw / 2, by + 181);

    c.textAlign = 'right';
    c.font = 'bold 72px ' + mono;
    c.fillStyle = '#172238';
    c.fillText('2027', bx + bw - 36, by + 188);
    c.fillStyle = '#5e6778';
    c.font = '21px ' + sans;
    c.fillText('新年抵达站', bx + bw - 38, by + 222);

    // 目的地横幅
    roundRectPath(c, bx + 34, by + 250, bw - 68, 104, 12);
    c.fillStyle = '#ebe1cb';
    c.fill();
    c.fillStyle = '#b38b40';
    c.fillRect(bx + 34, by + 250, 8, 104);

    roundRectPath(c, bx + 56, by + 268, 104, 68, 8);
    c.fillStyle = '#172b4a';
    c.fill();
    c.fillStyle = '#ecd29b';
    c.textAlign = 'center';
    c.font = 'bold 31px ' + mono;
    c.fillText(mainDest.code, bx + 108, by + 313);

    c.textAlign = 'left';
    c.fillStyle = '#5e6778';
    c.font = '18px ' + mono;
    c.fillText('目的地 DESTINATION', bx + 178, by + 284);
    c.fillStyle = '#1c2536';
    c.font = 'bold 37px ' + serif;
    c.fillText(mainDest.name, bx + 178, by + 330);

    // 信息网格
    c.strokeStyle = '#c9bb9c';
    c.lineWidth = 2;
    c.setLineDash([7, 7]);
    c.beginPath(); c.moveTo(bx + 34, by + 380); c.lineTo(bx + bw - 34, by + 380); c.stroke();
    c.setLineDash([]);

    function field(label, value, fx, fy, big) {
      c.fillStyle = '#5e6778';
      c.font = '18px ' + mono;
      c.fillText(label, fx, fy);
      c.fillStyle = '#162136';
      c.font = (big ? 'bold 36px ' + serif : 'bold 28px ' + mono);
      let text = value;
      while (c.measureText(text).width > 360 && text.length > 2) text = text.slice(0, -1);
      if (text !== value) text = text.slice(0, -1) + '…';
      c.fillText(text, fx, fy + 42);
    }
    field('旅客姓名 PASSENGER', name, bx + 36, by + 422, true);
    field('座位 SEAT', seat, bx + 520, by + 422, false);
    field('登机口 GATE', '00:00', bx + 36, by + 526, false);
    field('日期 DATE', '2027.01.01', bx + 270, by + 526, false);
    field('班次 FLIGHT', 'NY2027', bx + 540, by + 526, false);

    // 行李行
    c.fillStyle = '#5e6778';
    c.font = '18px ' + mono;
    c.fillText('托运行李 BAGGAGE', bx + 36, by + 624);
    c.fillStyle = '#2b3547';
    c.font = '22px ' + sans;
    const bagText = state.worry ? '已托运并留在 2026：' + state.worry : '轻装上阵 · 不带旧烦恼起飞';
    c.fillText(bagText.slice(0, 27), bx + 248, by + 625);

    // 票内引文框
    roundRectPath(c, bx + 34, by + 650, bw - 68, 150, 12);
    c.fillStyle = '#faf5ea';
    c.fill();
    c.strokeStyle = '#dfd2b5';
    c.lineWidth = 1.5;
    c.stroke();
    c.fillStyle = '#252e40';
    c.font = '24px ' + serif;
    let ql = wrapLines(c, ticketQuote, bw - 150);
    if (ql.length > 3) { ql = ql.slice(0, 3); ql[2] += '…'; }
    ql.forEach((line, i) => c.fillText(line, bx + 58, by + 694 + i * 36));
    c.fillStyle = '#8a652c';
    c.textAlign = 'right';
    c.font = '21px ' + serif;
    c.fillText('—— 默', bx + bw - 56, by + 785);

    // 印章
    c.save();
    c.translate(bx + bw - 132, by + 528);
    c.rotate(-0.27);
    c.strokeStyle = 'rgba(194,59,48,0.85)';
    c.lineWidth = 5;
    c.beginPath(); c.arc(0, 0, 70, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 2;
    c.beginPath(); c.arc(0, 0, 61, 0, Math.PI * 2); c.stroke();
    c.fillStyle = 'rgba(194,59,48,0.88)';
    c.textAlign = 'center';
    c.font = 'bold 23px ' + mono;
    c.fillText('2027', 0, -10);
    c.font = 'bold 30px ' + serif;
    c.fillText('验 讫', 0, 26);
    c.restore();

    // 撕线
    c.strokeStyle = '#b8a882';
    c.lineWidth = 3;
    c.setLineDash([10, 9]);
    c.beginPath(); c.moveTo(bx + 24, by + 824); c.lineTo(bx + bw - 24, by + 824); c.stroke();
    c.setLineDash([]);

    // 副联条码
    c.fillStyle = '#5e6778';
    c.textAlign = 'left';
    c.font = '17px ' + mono;
    c.fillText('BOARDING PASS · 登机副联', bx + 36, by + 860);
    let bseed = hashStr('B' + name);
    let xx = bx + 36;
    for (let i = 0; i < 58 && xx < bx + 560; i++) {
      bseed = (bseed * 1664525 + 1013904223) >>> 0;
      const bwid = 2 + (bseed % 5);
      c.fillStyle = '#1b2433';
      c.fillRect(xx, by + 880, bwid, 70);
      xx += bwid + 2 + (bseed % 3);
    }
    c.fillStyle = '#5e6778';
    c.font = '16px ' + mono;
    c.fillText('NY2027*' + String(hashStr(name) % 1000000).padStart(6, '0') + '*MO · SEAT ' + seat, bx + 36, by + 975);

    // 副联二维码（完整落在票内）
    const base = getBaseUrl();
    const link = base + '?to=' + encodeURIComponent(name);
    drawQrDirect(c, bx + bw - 214, by + 844, 152, link, base);
    c.fillStyle = '#665b46';
    c.textAlign = 'center';
    c.font = '17px ' + sans;
    c.fillText('扫码领你的登机牌', bx + bw - 138, by + 1016);

    // 下方主寄语
    c.textAlign = 'left';
    c.fillStyle = '#ecd29b';
    c.font = '20px ' + mono;
    drawTracked(c, state.msg ? 'A WISH FOR YOU  ·  烟花来信' : 'CAPTAIN\'S MESSAGE  ·  机长寄语', 540, 1415, 3);

    c.fillStyle = '#fbf5e8';
    c.font = 'bold 38px ' + serif;
    const ml = wrapLines(c, mainQuote, 880);
    const shown = ml.slice(0, 4);
    shown.forEach((line, i) => {
      c.textAlign = 'center';
      c.fillText(line, 540, 1492 + i * 58);
    });
    c.textAlign = 'right';
    c.fillStyle = '#ecd29b';
    c.font = '30px ' + serif;
    const bottomY = 1492 + shown.length * 58 + 8;
    c.fillText(mainSign, 940, Math.min(bottomY, 1750));

    // 底部跑道灯与落款
    c.strokeStyle = 'rgba(200,162,94,0.3)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(140, 1920); c.lineTo(430, 1780);
    c.moveTo(940, 1920); c.lineTo(650, 1780);
    c.stroke();
    for (let i = 0; i < 8; i++) {
      const y = 1800 + i * 16;
      const spread = 18 + i * 13;
      c.fillStyle = i % 2 ? '#ecd29b' : '#65b89b';
      c.beginPath(); c.arc(540 - 105 - spread, y, 2.8, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(540 + 105 + spread, y, 2.8, 0, Math.PI * 2); c.fill();
    }

    c.fillStyle = '#f4ede0';
    c.textAlign = 'center';
    c.font = '24px ' + sans;
    c.fillText('默 敬赠  ·  2027.01.01  ·  新年快乐', 540, 1858);

    const dataUrl = pc.toDataURL('image/png');
    state.lastPosterUrl = dataUrl;
    $('posterImg').src = dataUrl;
    $('posterImg').style.display = '';
    $('posterLoading').style.display = 'none';
    $('posterDownload').href = dataUrl;
    $('posterDownload').setAttribute('download', '2027登机牌-' + name + '.png');
  }

  function openPoster() {
    const modal = $('posterModal');
    modal.hidden = false;
    $('posterLoading').style.display = '';
    $('posterImg').style.display = 'none';
    setTimeout(() => {
      try {
        generatePoster();
      } catch (err) {
        console.error('Poster generation error:', err);
        $('posterLoading').textContent = '海报生成失败：' + (err && err.message ? err.message : '请重试');
      }
    }, 40);
  }

  $('posterShuffleBtn').addEventListener('click', () => {
    $('posterShuffleBtn').disabled = true;
    setTimeout(() => {
      try { generatePoster(); } finally { $('posterShuffleBtn').disabled = false; }
    }, 30);
  });

  /* ===================== 邀请链接与回赠 ===================== */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        showToast('已复制，去微信粘贴发送吧');
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.focus(); ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(ok ? '已复制，去微信粘贴发送吧' : '复制失败，请长按输入框手动复制');
      return ok;
    } catch (e) {
      showToast('请长按文本框手动复制');
      return false;
    }
  }

  function makeUrlWithParams(pairs) {
    const u = new URL(getBaseUrl());
    u.search = ''; u.hash = '';
    for (const [k, v] of pairs) {
      if (v) u.searchParams.set(k, v);
    }
    return u.href;
  }

  function openInviteModal() {
    $('inviteModal').hidden = false;
    $('baseUrlInput').value = getBaseUrl();
    $('localUrlWarn').hidden = !(isLocalUrl() && !state.baseUrlOverride);
  }
  $('openInviteFromGate').addEventListener('click', openInviteModal);
  $('openInviteFromFw').addEventListener('click', openInviteModal);

  $('baseUrlInput').addEventListener('input', () => {
    state.baseUrlOverride = $('baseUrlInput').value.trim();
    lsSet('mf_base_url', state.baseUrlOverride);
    $('localUrlWarn').hidden = !(isLocalUrl() && !state.baseUrlOverride);
  });

  $('singleGenBtn').addEventListener('click', () => {
    const name = safeStr($('singleNameInput').value, 16);
    if (!name) { showToast('先输入朋友的名字'); $('singleNameInput').focus(); return; }
    const link = makeUrlWithParams([['to', name], ['from', CONFIG.AUTHOR_NAME]]);
    $('singleResult').hidden = false;
    $('singleLinkInput').value = link;
  });
  $('singleNameInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('singleGenBtn').click(); });
  $('copySingleBtn').addEventListener('click', () => copyText($('singleLinkInput').value));

  document.querySelectorAll('.friend-chip').forEach((chip) => {
    chip.addEventListener('click', () => chip.classList.toggle('active'));
  });

  let batchItems = [];
  $('batchGenBtn').addEventListener('click', () => {
    const names = [];
    document.querySelectorAll('.friend-chip.active').forEach((c) => names.push(c.dataset.name));
    $('batchTextarea').value.split(/[\n,，、]+/).forEach((n) => {
      const v = safeStr(n, 16);
      if (v) names.push(v);
    });
    const unique = Array.from(new Set(names)).slice(0, 60);
    if (!unique.length) { showToast('请至少勾选或输入一个名字'); return; }
    batchItems = unique.map((name) => ({
      name,
      url: makeUrlWithParams([['to', name], ['from', CONFIG.AUTHOR_NAME]])
    }));
    const wrap = $('batchResults');
    wrap.innerHTML = '';
    batchItems.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'batch-item';
      const head = document.createElement('div');
      head.className = 'batch-item-head';
      const nm = document.createElement('span');
      nm.className = 'batch-item-name';
      nm.textContent = item.name;
      const cp = document.createElement('button');
      cp.type = 'button';
      cp.className = 'mini-copy';
      cp.textContent = '复制给 TA';
      cp.addEventListener('click', () => {
        copyText('给你的 2027 跨年登机牌，登机口 00:00，还有一场写你名字的烟花：\n' + item.url);
      });
      head.appendChild(nm); head.appendChild(cp);
      const u = document.createElement('p');
      u.className = 'batch-item-url';
      u.textContent = item.url;
      row.appendChild(head); row.appendChild(u);
      wrap.appendChild(row);
    });
    $('copyAllBtn').hidden = false;
  });

  $('copyAllBtn').addEventListener('click', () => {
    const all = batchItems.map((it) => '给 ' + it.name + '：' + it.url).join('\n\n');
    copyText(all);
  });

  function openReturnModal() {
    $('returnModal').hidden = false;
    $('returnToInput').value = CONFIG.AUTHOR_NAME;
    $('returnFromInput').value = state.name || nameInput.value.trim() || '';
  }
  $('gotoReturnWish').addEventListener('click', () => {
    $('inviteModal').hidden = true;
    openReturnModal();
  });
  $('openReturnFromFw').addEventListener('click', openReturnModal);

  $('buildReturnBtn').addEventListener('click', () => {
    const to = safeStr($('returnToInput').value, 16) || CONFIG.AUTHOR_NAME;
    const from = safeStr($('returnFromInput').value, 16);
    const msg = safeStr($('returnMsgInput').value, 50);
    if (!msg) { showToast('写一句祝福，烟花里才有惊喜'); $('returnMsgInput').focus(); return; }
    const link = makeUrlWithParams([['to', to], ['from', from || '你的朋友'], ['msg', msg]]);
    $('returnResult').hidden = false;
    $('returnLinkInput').value = link;
  });
  $('copyReturnBtn').addEventListener('click', () => copyText($('returnLinkInput').value));

  /* ===================== 微信分享缩略图（页面内首张 >=300px 图片） ===================== */
  function makeShareThumb() {
    try {
      const c = document.createElement('canvas');
      c.width = 300; c.height = 300;
      const x = c.getContext('2d');
      x.fillStyle = '#0b1830'; x.fillRect(0, 0, 300, 300);
      x.strokeStyle = '#c8a25e'; x.lineWidth = 4; x.strokeRect(12, 12, 276, 276);
      x.fillStyle = '#ecd29b'; x.textAlign = 'center';
      x.font = 'bold 20px sans-serif'; x.fillText('MIDNIGHT AIRLINES', 150, 62);
      x.font = 'bold 56px serif'; x.fillText('2027', 150, 136);
      x.fillStyle = '#f4ede0';
      x.font = 'bold 28px serif'; x.fillText('午夜航班 · 登机牌', 150, 192);
      x.fillStyle = '#c8a25e'; x.font = '18px sans-serif'; x.fillText('来自 默 的跨年邀请', 150, 242);
      $('shareThumb').src = c.toDataURL('image/png');
    } catch (e) {}
  }

  // 页面加载完成后自动测试二维码可用性
  try {
    drawQrOnCanvas($('bpQrCanvas'), location.href, location.origin || 'https://example.com');
  } catch (e) {}
  makeShareThumb();
})();
