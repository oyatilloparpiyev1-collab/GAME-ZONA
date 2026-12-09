/* =========================================================
   GAME ZONE — COMPLETE ENGINE (20 REAL MINI-GAMES)
   ========================================================= */

const STORAGE_KEY = 'game_zone_v1_state';

const DEFAULT_BOTS = [
  { id: 'bot-1', name: 'VortexX', avatar: 'VX', color: 'pink', score: 2450, gamesPlayed: 28, isBot: true },
  { id: 'bot-2', name: 'CyberNova', avatar: 'CN', color: 'cyan', score: 1920, gamesPlayed: 22, isBot: true },
  { id: 'bot-3', name: 'PixelKing', avatar: 'PK', color: 'gold', score: 1540, gamesPlayed: 19, isBot: true },
  { id: 'bot-4', name: 'LogicPhantom', avatar: 'LP', color: 'lime', score: 1180, gamesPlayed: 15, isBot: true },
  { id: 'bot-5', name: 'NeonBlitz', avatar: 'NB', color: 'cyan', score: 860, gamesPlayed: 11, isBot: true }
];

const DAILY_QUEST_TEMPLATES = [
  { id: 'q1', title: '3 ta o‘yin o‘ynang', target: 3, type: 'games', reward: 150 },
  { id: 'q2', title: 'Kamida 200 ball yig‘ing', target: 200, type: 'score', reward: 200 },
  { id: 'q3', title: '5 ta o‘yinda ishtirok eting', target: 5, type: 'games', reward: 300 }
];

const TOURNAMENTS_DATA = [
  {
    id: 't-neon-cup',
    badge: 'JONLI TURNIR',
    title: 'Neon Reflex & Math Cup',
    desc: 'Tezkor reaksiya va matematika o‘yinlarida eng yuqori ball to‘plang.',
    prize: '1,500 PTS + Champion Badge',
    minPtsRequired: 0,
    bonusPts: 250
  },
  {
    id: 't-brain-masters',
    badge: 'AQL LIGA',
    title: 'Brain Masters Championship',
    desc: 'Xotira va mantiqiy savollar bo‘yicha maxsus hafta turniri.',
    prize: '2,500 PTS + Grandmaster Title',
    minPtsRequired: 100,
    bonusPts: 400
  },
  {
    id: 't-puzzle-blitz',
    badge: 'BLITZ',
    title: 'Cyber Puzzle Sprint',
    desc: 'Puzzle o‘yinlarida tezlik va aniqlikni birlashtiring.',
    prize: '1,200 PTS + Speedster Badge',
    minPtsRequired: 0,
    bonusPts: 200
  }
];

/* 20 REAL MINI-GAMES CATALOG */
const GAMES_CATALOG = [
  // MEMORY (4)
  {
    id: 'mem-pairs',
    title: 'Neon Xotira Juftlari',
    category: 'memory',
    catLabel: 'Xotira',
    icon: '🃏',
    accent: 'linear-gradient(90deg,#00f5d4,#00bbf9)',
    duration: 45,
    desc: '8 juft neon belgini vaqt tugaguncha ochib, bir-biriga moslang.'
  },
  {
    id: 'mem-simon',
    title: 'Simon Rang Ketma-ketligi',
    category: 'memory',
    catLabel: 'Xotira',
    icon: '🎛️',
    accent: 'linear-gradient(90deg,#ff2a85,#9b5de5)',
    duration: 45,
    desc: 'Yonib o‘chgan ranglarni eslab qoling va xuddi shu ketma-ketlikda bosing.'
  },
  {
    id: 'mem-num-flash',
    title: 'Raqamli Xotira Flash',
    category: 'memory',
    catLabel: 'Xotira',
    icon: '🔢',
    accent: 'linear-gradient(90deg,#00bbf9,#38ef7d)',
    duration: 40,
    desc: 'Ekranda ko‘ringan sonni eslab qoling va yashiringach to‘g‘ri kiriting.'
  },
  {
    id: 'mem-grid-pulse',
    title: 'Katak Xotira Impulsi',
    category: 'memory',
    catLabel: 'Xotira',
    icon: '💠',
    accent: 'linear-gradient(90deg,#9b5de5,#00f5d4)',
    duration: 40,
    desc: 'Yorug‘lik taratgan kataklarni eslab qoling va ularni qayta tanlang.'
  },

  // MATH (4)
  {
    id: 'math-blitz',
    title: 'Tezkor Arifmetika',
    category: 'math',
    catLabel: 'Matematika',
    icon: '➕',
    accent: 'linear-gradient(90deg,#ffd166,#f77f00)',
    duration: 35,
    desc: 'Qo‘shish, ayirish va ko‘paytirish misollarini tez va aniq yeching.'
  },
  {
    id: 'math-missing',
    title: 'Yashirin Son (x)',
    category: 'math',
    catLabel: 'Matematika',
    icon: '🧮',
    accent: 'linear-gradient(90deg,#00f5d4,#ffd166)',
    duration: 40,
    desc: 'Tenglama to‘g‘ri chiqishi uchun noma’lum sonni toping.'
  },
  {
    id: 'math-compare',
    title: 'Qaysi Ifoda Katta?',
    category: 'math',
    catLabel: 'Matematika',
    icon: '⚖️',
    accent: 'linear-gradient(90deg,#00bbf9,#ff2a85)',
    duration: 35,
    desc: 'Chap va o‘ng matematik ifodalarni hisoblab, kattasini yoki tengligini tanlang.'
  },
  {
    id: 'math-chain',
    title: 'Hisob Zanjiri',
    category: 'math',
    catLabel: 'Matematika',
    icon: '🔗',
    accent: 'linear-gradient(90deg,#38ef7d,#00bbf9)',
    duration: 40,
    desc: 'Boshlang‘ich sondan boshlab ketma-ket amallarni bajaring va yakuniy javobni bering.'
  },

  // LOGIC (4)
  {
    id: 'logic-riddles',
    title: 'Mantiqiy Topishmoqlar',
    category: 'logic',
    catLabel: 'Mantiqiy',
    icon: '🧠',
    accent: 'linear-gradient(90deg,#9b5de5,#ff2a85)',
    duration: 50,
    desc: 'Mantiqiy savollarni o‘qing va 4 variantdan eng to‘g‘risini toping.'
  },
  {
    id: 'logic-seq',
    title: 'Sonlar Qonuniyati',
    category: 'logic',
    catLabel: 'Mantiqiy',
    icon: '📈',
    accent: 'linear-gradient(90deg,#00f5d4,#9b5de5)',
    duration: 40,
    desc: 'Ketma-ketlikdagi qonuniyatni aniqlab, keyingi sonni toping.'
  },
  {
    id: 'logic-odd',
    title: 'Ortiqchasini Top',
    category: 'logic',
    catLabel: 'Mantiqiy',
    icon: '🕵️',
    accent: 'linear-gradient(90deg,#ff2a85,#ffd166)',
    duration: 35,
    desc: 'Guruhdagi boshqa elementlarga o‘xshamaydigan (ortiqcha) so‘z yoki sonni tanlang.'
  },
  {
    id: 'logic-truth',
    title: 'Mantiqiy Mulohaza',
    category: 'logic',
    catLabel: 'Mantiqiy',
    icon: '⚡',
    accent: 'linear-gradient(90deg,#38ef7d,#ffd166)',
    duration: 40,
    desc: 'Berilgan shartlarga asoslanib xulosa Rost (TRUE) yoki Yolg‘on (FALSE) ligini aniqlang.'
  },

  // REFLEX (4)
  {
    id: 'reflex-signal',
    title: 'Neon Reaksiya Testi',
    category: 'reflex',
    catLabel: 'Tezkor',
    icon: '⚡',
    accent: 'linear-gradient(90deg,#00f5d4,#38ef7d)',
    duration: 30,
    desc: 'Ekran YASHIL/CYAN neon rangga kirgan zahoti bosing! Erta bosmang.'
  },
  {
    id: 'reflex-target',
    title: 'Nishon Ovchisi',
    category: 'reflex',
    catLabel: 'Tezkor',
    icon: '🎯',
    accent: 'linear-gradient(90deg,#ff2a85,#f77f00)',
    duration: 25,
    desc: 'Paydo bo‘lgan pushti nishonlarni iloji boricha tezroq nishonga oling!'
  },
  {
    id: 'reflex-stroop',
    title: 'Rang va So‘z (Stroop)',
    category: 'reflex',
    catLabel: 'Tezkor',
    icon: '🎨',
    accent: 'linear-gradient(90deg,#9b5de5,#00bbf9)',
    duration: 30,
    desc: 'So‘zning ma’nosiga emas, uning Yozilgan RANGIGA qarab tugmani bosing!'
  },
  {
    id: 'reflex-burst',
    title: '10 Soniyalik Turbo Klik',
    category: 'reflex',
    catLabel: 'Tezkor',
    icon: '🔥',
    accent: 'linear-gradient(90deg,#ffd166,#ff2a85)',
    duration: 15,
    desc: 'Vaqt tugaguncha TURBO tugmasini maksimal darajada ko‘p bosing!'
  },

  // PUZZLE (4)
  {
    id: 'puzzle-15',
    title: '8-Katakli Slayder Puzzle',
    category: 'puzzle',
    catLabel: 'Puzzle',
    icon: '🧩',
    accent: 'linear-gradient(90deg,#00bbf9,#00f5d4)',
    duration: 60,
    desc: 'Kataklarni bo‘sh katak yordamida surib, 1 dan 8 gacha tartibga keltiring.'
  },
  {
    id: 'puzzle-lights',
    title: 'Neon Chiroqlar (Lights Out)',
    category: 'puzzle',
    catLabel: 'Puzzle',
    icon: '💡',
    accent: 'linear-gradient(90deg,#ff2a85,#00f5d4)',
    duration: 50,
    desc: 'Katak bosilganda o‘zi va qo‘shnilari holati o‘zgaradi. Barcha chiroqni yoqing!'
  },
  {
    id: 'puzzle-word',
    title: 'Aralash So‘z Puzzle',
    category: 'puzzle',
    catLabel: 'Puzzle',
    icon: '🔤',
    accent: 'linear-gradient(90deg,#ffd166,#9b5de5)',
    duration: 45,
    desc: 'Aralashgan harflardan to‘g‘ri gaming/texnologiya so‘zini tuzing.'
  },
  {
    id: 'puzzle-sudoku',
    title: 'Mini 4x4 Sudoku',
    category: 'puzzle',
    catLabel: 'Puzzle',
    icon: '📐',
    accent: 'linear-gradient(90deg,#38ef7d,#9b5de5)',
    duration: 60,
    desc: 'Har bir qator va ustunda 1–4 sonlari takrorlanmasin. Bo‘sh kataklarni to‘ldiring.'
  }
];

/* APPLICATION STATE */
function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function createInitialState() {
  return {
    profile: {
      name: 'CyberPlayer',
      tagline: 'Neon arenada har kuni yangi rekord!',
      color: 'cyan'
    },
    score: 0,
    gamesPlayed: 0,
    bestScores: {},
    history: [],
    joinedTournaments: [],
    daily: {
      date: getTodayKey(),
      gamesToday: 0,
      scoreToday: 0,
      claimedQuestIds: []
    }
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    const fresh = createInitialState();
    const state = {
      ...fresh,
      ...parsed,
      profile: { ...fresh.profile, ...(parsed.profile || {}) },
      daily: { ...fresh.daily, ...(parsed.daily || {}) }
    };
    if (state.daily.date !== getTodayKey()) {
      state.daily = {
        date: getTodayKey(),
        gamesToday: 0,
        scoreToday: 0,
        claimedQuestIds: []
      };
    }
    return state;
  } catch {
    return createInitialState();
  }
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderAllUI();
}

function showToast(msg) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function getAvatarGradient(color) {
  const map = {
    cyan: 'linear-gradient(135deg,#00f5d4,#00bbf9)',
    pink: 'linear-gradient(135deg,#ff2a85,#9b5de5)',
    lime: 'linear-gradient(135deg,#aacc00,#00f5d4)',
    gold: 'linear-gradient(135deg,#ffd166,#f77f00)'
  };
  return map[color] || map.cyan;
}

function getInitials(name) {
  const parts = (name || 'GZ').trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function getLevelInfo(score) {
  const level = Math.floor(score / 250) + 1;
  const titles = ['Rookie Hacker', 'Neon Scout', 'Cyber Striker', 'Logic Master', 'Arena Legend'];
  const title = titles[Math.min(level - 1, titles.length - 1)];
  return { level, title };
}

/* =========================================================
   NAVIGATION & UI RENDERING
   ========================================================= */
function navigateTo(sectionName) {
  document.querySelectorAll('.page-section').forEach((sec) => {
    sec.classList.toggle('active', sec.id === `section-${sectionName}`);
  });
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.nav === sectionName);
  });
  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getSortedLeaderboard() {
  const userEntry = {
    id: 'current-user',
    name: state.profile.name,
    avatar: getInitials(state.profile.name),
    color: state.profile.color,
    score: state.score,
    gamesPlayed: state.gamesPlayed,
    isUser: true
  };
  return [...DEFAULT_BOTS, userEntry].sort((a, b) => b.score - a.score);
}

function renderNavbarAndHero() {
  const initials = getInitials(state.profile.name);
  const grad = getAvatarGradient(state.profile.color);

  document.getElementById('navScore').textContent = state.score.toLocaleString();
  document.getElementById('navUsername').textContent = state.profile.name;
  const navAvatar = document.getElementById('navAvatar');
  navAvatar.textContent = initials;
  navAvatar.style.background = grad;

  document.getElementById('homeUserScore').textContent = state.score.toLocaleString();
  const lb = getSortedLeaderboard();
  const rank = lb.findIndex((x) => x.isUser) + 1;
  document.getElementById('homeUserRank').textContent = `#${rank}`;
}

function renderDailyQuests() {
  const list = document.getElementById('dailyQuestsList');
  list.innerHTML = '';

  let newlyClaimed = false;

  DAILY_QUEST_TEMPLATES.forEach((q) => {
    const currentVal = q.type === 'games' ? state.daily.gamesToday : state.daily.scoreToday;
    const isCompleted = currentVal >= q.target;
    const alreadyClaimed = state.daily.claimedQuestIds.includes(q.id);

    if (isCompleted && !alreadyClaimed) {
      state.daily.claimedQuestIds.push(q.id);
      state.score += q.reward;
      newlyClaimed = true;
      showToast(`🎯 Kunlik topshiriq bajarildi: "${q.title}" (+${q.reward} PTS)`);
    }

    const item = document.createElement('div');
    item.className = `quest-item ${alreadyClaimed ? 'done' : ''}`;
    item.innerHTML = `
      <div>
        <div class="quest-title">${q.title}</div>
        <div class="quest-sub">Jarayon: ${Math.min(currentVal, q.target)} / ${q.target}</div>
      </div>
      <div class="quest-reward">${alreadyClaimed ? '✓ OLINDI' : `+${q.reward} PTS`}</div>
    `;
    list.appendChild(item);
  });

  if (newlyClaimed) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    renderNavbarAndHero();
  }
}

function createGameCardElement(game) {
  const best = state.bestScores[game.id] || 0;
  const card = document.createElement('div');
  card.className = 'game-card';
  card.style.setProperty('--card-accent', game.accent);
  card.innerHTML = `
    <div>
      <div class="game-card-top">
        <div class="game-icon-box">${game.icon}</div>
        <span class="cat-pill">${game.catLabel}</span>
      </div>
      <h3 style="margin-top:0.85rem">${game.title}</h3>
      <p>${game.desc}</p>
    </div>
    <div class="game-card-footer">
      <span class="best-tag">🏆 Rekord: ${best} PTS</span>
      <button class="btn btn-primary btn-sm play-game-btn" data-game-id="${game.id}">O‘ynash</button>
    </div>
  `;
  card.querySelector('.play-game-btn').addEventListener('click', () => openGameModal(game.id));
  return card;
}

function renderGamesSection() {
  const featuredIds = ['mem-pairs', 'math-blitz', 'logic-riddles', 'reflex-target', 'puzzle-15', 'reflex-stroop'];
  const featuredGrid = document.getElementById('featuredGamesGrid');
  featuredGrid.innerHTML = '';
  featuredIds.forEach((id) => {
    const g = GAMES_CATALOG.find((item) => item.id === id);
    if (g) featuredGrid.appendChild(createGameCardElement(g));
  });

  const activeCat = document.querySelector('.filter-btn.active')?.dataset.cat || 'all';
  const query = (document.getElementById('gameSearchInput')?.value || '').trim().toLowerCase();

  const filtered = GAMES_CATALOG.filter((g) => {
    const catMatch = activeCat === 'all' || g.category === activeCat;
    const searchMatch =
      !query ||
      g.title.toLowerCase().includes(query) ||
      g.desc.toLowerCase().includes(query) ||
      g.catLabel.toLowerCase().includes(query);
    return catMatch && searchMatch;
  });

  const allGrid = document.getElementById('allGamesGrid');
  allGrid.innerHTML = '';
  if (!filtered.length) {
    allGrid.innerHTML = `<p class="muted">Qidiruv bo‘yicha o‘yin topilmadi.</p>`;
    return;
  }
  filtered.forEach((g) => allGrid.appendChild(createGameCardElement(g)));
}

function renderTournaments() {
  const grid = document.getElementById('tournamentsGrid');
  grid.innerHTML = '';

  TOURNAMENTS_DATA.forEach((t) => {
    const joined = state.joinedTournaments.includes(t.id);
    const eligible = state.score >= t.minPtsRequired;

    const card = document.createElement('div');
    card.className = 'glass-card tournament-card';
    card.innerHTML = `
      <div>
        <span class="t-badge">${t.badge}</span>
        <h3>${t.title}</h3>
        <p class="muted" style="margin-top:0.45rem">${t.desc}</p>
      </div>
      <div class="t-meta">
        <span>Sovrin: <strong>${t.prize}</strong></span>
        <span>Kirish: <strong>${t.minPtsRequired} PTS</strong></span>
      </div>
      <button class="btn ${joined ? 'btn-ghost' : 'btn-pink'} join-t-btn" ${joined || !eligible ? 'disabled' : ''}>
        ${joined ? '✓ Turnirda Ishtirok Etmoqdasiz' : eligible ? `Turnirga Qo‘shilish (+${t.bonusPts} PTS)` : `${t.minPtsRequired} PTS kerak`}
      </button>
    `;

    const btn = card.querySelector('.join-t-btn');
    if (btn && !joined && eligible) {
      btn.addEventListener('click', () => {
        state.joinedTournaments.push(t.id);
        state.score += t.bonusPts;
        state.history.unshift({
          game: `Turnir: ${t.title}`,
          pts: t.bonusPts,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        saveState();
        showToast(`🏆 "${t.title}" turniriga qo‘shildingiz! +${t.bonusPts} PTS`);
      });
    }

    grid.appendChild(card);
  });
}

function renderLeaderboard() {
  const tbody = document.getElementById('leaderboardBody');
  tbody.innerHTML = '';
  const rows = getSortedLeaderboard();

  rows.forEach((player, idx) => {
    const rank = idx + 1;
    const rankClass = rank <= 3 ? `rank-${rank}` : '';
    const { level } = getLevelInfo(player.score);
    const tr = document.createElement('tr');
    if (player.isUser) tr.className = 'is-you';

    tr.innerHTML = `
      <td class="rank-num ${rankClass}">#${rank}</td>
      <td>
        <div style="display:flex;align-items:center;gap:0.65rem">
          <span class="avatar-mini" style="background:${getAvatarGradient(player.color)}">${player.avatar}</span>
          <strong>${escapeHtml(player.name)} ${player.isUser ? '(Siz)' : ''}</strong>
        </div>
      </td>
      <td>LVL ${level}</td>
      <td>${player.gamesPlayed}</td>
      <td><strong style="color:var(--neon-cyan)">${player.score.toLocaleString()} PTS</strong></td>
    `;
    tbody.appendChild(tr);
  });
}

function renderProfile() {
  const initials = getInitials(state.profile.name);
  const grad = getAvatarGradient(state.profile.color);
  const { level, title } = getLevelInfo(state.score);

  const previewAvatar = document.getElementById('profileAvatarPreview');
  previewAvatar.textContent = initials;
  previewAvatar.style.background = grad;

  document.getElementById('profileNameDisplay').textContent = state.profile.name;
  document.getElementById('profileTitleDisplay').textContent = `${title} • Level ${level} — ${state.profile.tagline}`;

  document.getElementById('usernameInput').value = state.profile.name;
  document.getElementById('taglineInput').value = state.profile.tagline;

  document.querySelectorAll('.color-swatch').forEach((sw) => {
    sw.classList.toggle('active', sw.dataset.color === state.profile.color);
  });

  document.getElementById('statTotalScore').textContent = state.score.toLocaleString();
  document.getElementById('statGamesPlayed').textContent = state.gamesPlayed;
  document.getElementById('statQuestsDone').textContent = state.daily.claimedQuestIds.length;

  const bestVals = Object.values(state.bestScores);
  const maxRecord = bestVals.length ? Math.max(...bestVals) : 0;
  document.getElementById('statBestGame').textContent = maxRecord ? `${maxRecord} PTS` : '—';

  const histEl = document.getElementById('matchHistoryList');
  histEl.innerHTML = '';
  if (!state.history.length) {
    histEl.innerHTML = `<p class="muted">Hali o‘yin natijalari yo‘q. Birorta o‘yinni sinab ko‘ring!</p>`;
  } else {
    state.history.slice(0, 12).forEach((h) => {
      const div = document.createElement('div');
      div.className = 'history-item';
      div.innerHTML = `
        <span><strong>${escapeHtml(h.game)}</strong> <small class="muted">(${h.time})</small></span>
        <span class="history-pts">+${h.pts} PTS</span>
      `;
      histEl.appendChild(div);
    });
  }
}

function renderAllUI() {
  renderNavbarAndHero();
  renderDailyQuests();
  renderGamesSection();
  renderTournaments();
  renderLeaderboard();
  renderProfile();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* =========================================================
   GAME MODAL & SESSION ENGINE
   ========================================================= */
let activeGame = null;
let sessionScore = 0;
let timeLeft = 0;
let timerInterval = null;
let gameCleanupFns = [];
let sessionFinished = false;

function registerCleanup(fn) {
  gameCleanupFns.push(fn);
}

function runCleanups() {
  clearInterval(timerInterval);
  timerInterval = null;
  while (gameCleanupFns.length) {
    const fn = gameCleanupFns.pop();
    try { fn(); } catch {}
  }
}

function updateModalHud() {
  document.getElementById('modalTimer').textContent = `${Math.max(0, timeLeft)}s`;
  document.getElementById('modalScore').textContent = sessionScore;
}

function addSessionPoints(pts) {
  if (sessionFinished) return;
  sessionScore = Math.max(0, sessionScore + pts);
  updateModalHud();
}

function openGameModal(gameId) {
  const game = GAMES_CATALOG.find((g) => g.id === gameId);
  if (!game) return;
  activeGame = game;

  document.getElementById('modalGameCategory').textContent = `${game.catLabel} • ${game.icon}`;
  document.getElementById('modalGameTitle').textContent = game.title;
  document.getElementById('modalGameDesc').textContent = game.desc;

  document.getElementById('gameModalBackdrop').classList.add('open');
  document.getElementById('gameModalBackdrop').setAttribute('aria-hidden', 'false');
  startGameSession();
}

function closeGameModal() {
  runCleanups();
  document.getElementById('gameModalBackdrop').classList.remove('open');
  document.getElementById('gameModalBackdrop').setAttribute('aria-hidden', 'true');
  activeGame = null;
}

function startGameSession() {
  if (!activeGame) return;
  runCleanups();
  sessionFinished = false;
  sessionScore = 0;
  timeLeft = activeGame.duration;
  updateModalHud();

  const stage = document.getElementById('gameStage');
  stage.innerHTML = '';

  const launcherMap = {
    'mem-pairs': initMemoryPairs,
    'mem-simon': initSimonGame,
    'mem-num-flash': initNumberFlash,
    'mem-grid-pulse': initGridPulse,
    'math-blitz': initMathBlitz,
    'math-missing': initMathMissing,
    'math-compare': initMathCompare,
    'math-chain': initMathChain,
    'logic-riddles': initLogicRiddles,
    'logic-seq': initLogicSequence,
    'logic-odd': initLogicOddOneOut,
    'logic-truth': initLogicTruth,
    'reflex-signal': initReflexSignal,
    'reflex-target': initReflexTarget,
    'reflex-stroop': initReflexStroop,
    'reflex-burst': initReflexBurst,
    'puzzle-15': initSlidingPuzzle,
    'puzzle-lights': initLightsOut,
    'puzzle-word': initWordPuzzle,
    'puzzle-sudoku': initMiniSudoku
  };

  const fn = launcherMap[activeGame.id];
  if (fn) fn(stage);

  timerInterval = setInterval(() => {
    if (sessionFinished) return;
    timeLeft -= 1;
    updateModalHud();
    if (timeLeft <= 0) {
      finishGameSession("Vaqt tugadi!");
    }
  }, 1000);
}

function finishGameSession(reasonText = "O‘yin yakunlandi!") {
  if (sessionFinished) return;
  sessionFinished = true;
  runCleanups();

  const earned = sessionScore;
  const game = activeGame;

  if (game && earned > 0) {
    state.score += earned;
    state.gamesPlayed += 1;
    state.daily.gamesToday += 1;
    state.daily.scoreToday += earned;
    if ((state.bestScores[game.id] || 0) < earned) {
      state.bestScores[game.id] = earned;
    }
    state.history.unshift({
      game: game.title,
      pts: earned,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    saveState();
    showToast(`🎉 "${game.title}" yakunlandi: +${earned} PTS!`);
  } else if (game) {
    state.gamesPlayed += 1;
    state.daily.gamesToday += 1;
    saveState();
  }

  const stage = document.getElementById('gameStage');
  stage.innerHTML = `
    <div class="result-card">
      <div class="cat-pill">${reasonText}</div>
      <div class="result-score-big">+${earned} PTS</div>
      <p class="muted">Jami balansingiz: <strong style="color:var(--neon-cyan)">${state.score.toLocaleString()} PTS</strong></p>
      <p class="muted" style="margin-top:0.35rem">Yana o‘ynash uchun "Qayta Boshlash" tugmasini bosing.</p>
    </div>
  `;
}

/* =========================================================
   20 REAL GAME IMPLEMENTATIONS
   ========================================================= */

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/* 1. NEON MEMORY PAIRS */
function initMemoryPairs(stage) {
  const symbols = ['⚡', '🔥', '💎', '🚀', '👾', '🎯', '🔮', '👑'];
  const deck = shuffleArray([...symbols, ...symbols]);
  let flipped = [];
  let matchedCount = 0;
  let lock = false;

  const grid = document.createElement('div');
  grid.className = 'memory-grid';
  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  deck.forEach((sym) => {
    const btn = document.createElement('button');
    btn.className = 'mem-card';
    btn.textContent = sym;

    btn.addEventListener('click', () => {
      if (lock || sessionFinished || btn.classList.contains('revealed') || btn.classList.contains('matched')) return;
      btn.classList.add('revealed');
      flipped.push({ btn, sym });

      if (flipped.length === 2) {
        lock = true;
        const [a, b] = flipped;
        if (a.sym === b.sym) {
          a.btn.classList.add('matched');
          b.btn.classList.add('matched');
          matchedCount += 2;
          addSessionPoints(35);
          fb.className = 'game-feedback ok';
          fb.textContent = 'Juft topildi! +35 PTS';
          flipped = [];
          lock = false;

          if (matchedCount === deck.length) {
            addSessionPoints(timeLeft * 3);
            finishGameSession('Barcha juftliklar topildi!');
          }
        } else {
          fb.className = 'game-feedback err';
          fb.textContent = 'Mos kelmadi!';
          setTimeout(() => {
            a.btn.classList.remove('revealed');
            b.btn.classList.remove('revealed');
            flipped = [];
            lock = false;
          }, 650);
        }
      }
    });

    grid.appendChild(btn);
  });

  stage.append(grid, fb);
}

/* 2. SIMON SEQUENCE */
function initSimonGame(stage) {
  const padsInfo = [
    { color: '#00f5d4', label: 'CYAN' },
    { color: '#ff2a85', label: 'PINK' },
    { color: '#ffd166', label: 'GOLD' },
    { color: '#9b5de5', label: 'VIOLET' }
  ];
  let seq = [];
  let userIdx = 0;
  let accepting = false;

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';
  prompt.textContent = 'Ketma-ketlikni kuting...';

  const grid = document.createElement('div');
  grid.className = 'simon-grid';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  const padEls = padsInfo.map((p, idx) => {
    const el = document.createElement('button');
    el.className = 'simon-pad';
    el.style.background = p.color;
    el.style.color = p.color;
    el.addEventListener('click', () => {
      if (!accepting || sessionFinished) return;
      flashPad(idx, 180);
      if (seq[userIdx] === idx) {
        userIdx++;
        if (userIdx === seq.length) {
          accepting = false;
          addSessionPoints(40 * seq.length);
          fb.className = 'game-feedback ok';
          fb.textContent = `Ajoyib! +${40 * seq.length} PTS`;
          const t = setTimeout(nextRound, 800);
          registerCleanup(() => clearTimeout(t));
        }
      } else {
        accepting = false;
        fb.className = 'game-feedback err';
        fb.textContent = 'Xato ketma-ketlik! Yangi raund...';
        seq = [];
        const t = setTimeout(nextRound, 950);
        registerCleanup(() => clearTimeout(t));
      }
    });
    grid.appendChild(el);
    return el;
  });

  function flashPad(idx, ms = 360) {
    const el = padEls[idx];
    if (!el) return;
    el.classList.add('active');
    const t = setTimeout(() => el.classList.remove('active'), ms);
    registerCleanup(() => clearTimeout(t));
  }

  function playSequence() {
    accepting = false;
    prompt.textContent = `Bosqich ${seq.length}: Eslab qoling`;
    seq.forEach((padIdx, i) => {
      const t = setTimeout(() => {
        flashPad(padIdx, 360);
        if (i === seq.length - 1) {
          const t2 = setTimeout(() => {
            accepting = true;
            userIdx = 0;
            prompt.textContent = 'Endi siz bosing!';
          }, 420);
          registerCleanup(() => clearTimeout(t2));
        }
      }, i * 620);
      registerCleanup(() => clearTimeout(t));
    });
  }

  function nextRound() {
    if (sessionFinished) return;
    seq.push(randInt(0, 3));
    playSequence();
  }

  stage.append(prompt, grid, fb);
  const startT = setTimeout(nextRound, 400);
  registerCleanup(() => clearTimeout(startT));
}

/* 3. NUMBER FLASH MEMORY */
function initNumberFlash(stage) {
  let digitsLen = 4;
  let currentNum = '';
  let phase = 'watch';

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';

  const inputRow = document.createElement('div');
  inputRow.className = 'game-input-row';

  const input = document.createElement('input');
  input.type = 'number';
  input.className = 'game-input';
  input.placeholder = 'Sonni kiriting';

  const submitBtn = document.createElement('button');
  submitBtn.className = 'btn btn-primary btn-sm';
  submitBtn.textContent = 'Tekshirish';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function showNumber() {
    if (sessionFinished) return;
    phase = 'watch';
    input.style.display = 'none';
    submitBtn.style.display = 'none';

    let numStr = String(randInt(1, 9));
    for (let i = 1; i < digitsLen; i++) numStr += String(randInt(0, 9));
    currentNum = numStr;

    prompt.textContent = currentNum;
    fb.className = 'game-feedback';
    fb.textContent = 'Sonni eslab qoling...';

    const t = setTimeout(() => {
      if (sessionFinished) return;
      phase = 'input';
      prompt.textContent = 'Qaysi son edi?';
      fb.textContent = '';
      input.value = '';
      input.style.display = 'inline-block';
      submitBtn.style.display = 'inline-flex';
      input.focus();
    }, 1800);
    registerCleanup(() => clearTimeout(t));
  }

  function checkAns() {
    if (phase !== 'input' || sessionFinished) return;
    if (input.value.trim() === currentNum) {
      const pts = digitsLen * 15;
      addSessionPoints(pts);
      digitsLen = Math.min(9, digitsLen + 1);
      fb.className = 'game-feedback ok';
      fb.textContent = `To‘g‘ri! +${pts} PTS`;
      const t = setTimeout(showNumber, 700);
      registerCleanup(() => clearTimeout(t));
    } else {
      digitsLen = Math.max(4, digitsLen - 1);
      fb.className = 'game-feedback err';
      fb.textContent = `Xato! To‘g‘risi: ${currentNum}`;
      const t = setTimeout(showNumber, 1100);
      registerCleanup(() => clearTimeout(t));
    }
  }

  submitBtn.addEventListener('click', checkAns);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkAns(); });

  inputRow.append(input, submitBtn);
  stage.append(prompt, inputRow, fb);
  showNumber();
}

/* 4. GRID PULSE MEMORY */
function initGridPulse(stage) {
  let round = 1;
  let targetCells = [];
  let picked = new Set();
  let canPick = false;

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';

  const grid = document.createElement('div');
  grid.className = 'puzzle-3x3';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  const cells = [];
  for (let i = 0; i < 9; i++) {
    const btn = document.createElement('button');
    btn.className = 'tile-btn';
    btn.textContent = '•';
    btn.addEventListener('click', () => {
      if (!canPick || sessionFinished || picked.has(i)) return;
      picked.add(i);
      if (targetCells.includes(i)) {
        btn.classList.add('lit');
        btn.textContent = '✓';
        if (picked.size === targetCells.length) {
          canPick = false;
          const pts = round * 25;
          addSessionPoints(pts);
          round++;
          fb.className = 'game-feedback ok';
          fb.textContent = `Zo‘r! +${pts} PTS`;
          const t = setTimeout(startPulseRound, 800);
          registerCleanup(() => clearTimeout(t));
        }
      } else {
        canPick = false;
        btn.style.background = '#ff2a85';
        fb.className = 'game-feedback err';
        fb.textContent = 'Noto‘g‘ri katak! Qayta urinish...';
        const t = setTimeout(startPulseRound, 900);
        registerCleanup(() => clearTimeout(t));
      }
    });
    grid.appendChild(btn);
    cells.push(btn);
  }

  function resetCells() {
    cells.forEach((c) => {
      c.className = 'tile-btn';
      c.style.background = '';
      c.textContent = '•';
    });
  }

  function startPulseRound() {
    if (sessionFinished) return;
    resetCells();
    picked.clear();
    canPick = false;
    const count = Math.min(6, 2 + Math.floor(round / 2));
    targetCells = shuffleArray([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, count);
    prompt.textContent = `${count} ta yorug‘ katakni eslang`;

    targetCells.forEach((idx) => {
      cells[idx].classList.add('lit');
      cells[idx].textContent = '★';
    });

    const t = setTimeout(() => {
      if (sessionFinished) return;
      resetCells();
      canPick = true;
      prompt.textContent = `${count} ta katakni tanlang`;
    }, 1300);
    registerCleanup(() => clearTimeout(t));
  }

  stage.append(prompt, grid, fb);
  startPulseRound();
}

/* 5. MATH BLITZ */
function initMathBlitz(stage) {
  let answer = 0;

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';

  const optsGrid = document.createElement('div');
  optsGrid.className = 'options-grid';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function nextProblem() {
    if (sessionFinished) return;
    const ops = ['+', '-', '×'];
    const op = ops[randInt(0, 2)];
    let a = randInt(4, 24);
    let b = randInt(2, 14);
    if (op === '-' && b > a) [a, b] = [b, a];
    if (op === '×') { a = randInt(2, 12); b = randInt(2, 10); }

    answer = op === '+' ? a + b : op === '-' ? a - b : a * b;
    prompt.textContent = `${a} ${op} ${b} = ?`;

    const choices = new Set([answer]);
    while (choices.size < 4) {
      choices.add(answer + randInt(-8, 8));
    }

    optsGrid.innerHTML = '';
    shuffleArray([...choices]).forEach((val) => {
      const btn = document.createElement('button');
      btn.className = 'opt-btn';
      btn.textContent = val;
      btn.addEventListener('click', () => {
        if (sessionFinished) return;
        if (val === answer) {
          addSessionPoints(20);
          fb.className = 'game-feedback ok';
          fb.textContent = 'To‘g‘ri! +20 PTS';
        } else {
          fb.className = 'game-feedback err';
          fb.textContent = `Xato! Javob: ${answer}`;
        }
        nextProblem();
      });
      optsGrid.appendChild(btn);
    });
  }

  stage.append(prompt, optsGrid, fb);
  nextProblem();
}

/* 6. MISSING NUMBER (x) */
function initMathMissing(stage) {
  let xVal = 0;

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';

  const row = document.createElement('div');
  row.className = 'game-input-row';

  const input = document.createElement('input');
  input.type = 'number';
  input.className = 'game-input';
  input.placeholder = 'x = ?';

  const btn = document.createElement('button');
  btn.className = 'btn btn-primary btn-sm';
  btn.textContent = 'Javob';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function nextEq() {
    xVal = randInt(2, 25);
    const k = randInt(3, 20);
    if (randInt(0, 1) === 0) {
      prompt.textContent = `x + ${k} = ${xVal + k}`;
    } else {
      prompt.textContent = `x × ${randInt(2, 6)} = ?`;
      const m = randInt(2, 6);
      prompt.textContent = `x × ${m} = ${xVal * m}`;
    }
    input.value = '';
    input.focus();
  }

  function check() {
    if (sessionFinished) return;
    if (Number(input.value) === xVal) {
      addSessionPoints(25);
      fb.className = 'game-feedback ok';
      fb.textContent = `Barakalla! x = ${xVal} (+25 PTS)`;
      nextEq();
    } else {
      fb.className = 'game-feedback err';
      fb.textContent = `Qayta urinib ko‘ring!`;
    }
  }

  btn.addEventListener('click', check);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });

  row.append(input, btn);
  stage.append(prompt, row, fb);
  nextEq();
}

/* 7. COMPARE EXPRESSIONS */
function initMathCompare(stage) {
  let correctChoice = '';

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';

  const opts = document.createElement('div');
  opts.className = 'options-grid';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function nextComp() {
    const a1 = randInt(5, 25), b1 = randInt(2, 15);
    const a2 = randInt(5, 25), b2 = randInt(2, 15);
    const leftExpr = `${a1} + ${b1}`;
    const rightExpr = `${a2} + ${b2}`;
    const v1 = a1 + b1;
    const v2 = a2 + b2;

    correctChoice = v1 > v2 ? 'LEFT' : v2 > v1 ? 'RIGHT' : 'EQUAL';
    prompt.textContent = `[ ${leftExpr} ]  vs  [ ${rightExpr} ]`;

    opts.innerHTML = '';
    [
      { label: `Chap (${v1})`, key: 'LEFT' },
      { label: `O‘ng (${v2})`, key: 'RIGHT' },
      { label: 'Teng (=)', key: 'EQUAL' }
    ].forEach((c) => {
      const b = document.createElement('button');
      b.className = 'opt-btn';
      b.textContent = c.key === 'EQUAL' ? 'Teng (=)' : c.key === 'LEFT' ? `Chap: ${leftExpr}` : `O‘ng: ${rightExpr}`;
      b.addEventListener('click', () => {
        if (sessionFinished) return;
        if (c.key === correctChoice) {
          addSessionPoints(20);
          fb.className = 'game-feedback ok';
          fb.textContent = 'To‘g‘ri! +20 PTS';
        } else {
          fb.className = 'game-feedback err';
          fb.textContent = `Xato! (${v1} va ${v2})`;
        }
        nextComp();
      });
      opts.appendChild(b);
    });
  }

  stage.append(prompt, opts, fb);
  nextComp();
}

/* 8. MATH CHAIN */
function initMathChain(stage) {
  let total = 0;

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';

  const row = document.createElement('div');
  row.className = 'game-input-row';

  const input = document.createElement('input');
  input.type = 'number';
  input.className = 'game-input';
  input.placeholder = 'Yakuniy son';

  const btn = document.createElement('button');
  btn.className = 'btn btn-primary btn-sm';
  btn.textContent = 'Tasdiqlash';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function nextChain() {
    let val = randInt(5, 20);
    const s1 = randInt(2, 10);
    const s2 = randInt(2, 8);
    const s3 = randInt(1, 9);
    const chainText = `${val}  →  +${s1}  →  +${s2}  →  -${s3}`;
    total = val + s1 + s2 - s3;
    prompt.textContent = chainText;
    input.value = '';
    input.focus();
  }

  function check() {
    if (sessionFinished) return;
    if (Number(input.value) === total) {
      addSessionPoints(30);
      fb.className = 'game-feedback ok';
      fb.textContent = `Aniq hisob! +30 PTS`;
      nextChain();
    } else {
      fb.className = 'game-feedback err';
      fb.textContent = `Xato! To‘g‘ri natija: ${total}`;
      nextChain();
    }
  }

  btn.addEventListener('click', check);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });

  row.append(input, btn);
  stage.append(prompt, row, fb);
  nextChain();
}

/* 9. LOGIC RIDDLES */
function initLogicRiddles(stage) {
  const bank = [
    { q: 'Qaysi oy 28 kunga ega?', opts: ['Fevral', 'Barcha oylar', 'Iyun', 'Avgust'], ans: 'Barcha oylar' },
    { q: 'Soat 3:15 da soat va minut mili orasidagi burchak qanday?', opts: ['0°', '7.5°', '90°', '45°'], ans: '7.5°' },
    { q: '5 ta mashina 5 daqiqada 5 ta detal tayyorlasa, 100 ta mashina 100 ta detalni qancha vaqtda tayyorlaydi?', opts: ['100 daqiqa', '20 daqiqa', '5 daqiqa', '1 daqiqa'], ans: '5 daqiqa' },
    { q: 'Kechasi yoqiladi, kunduzi o‘chiriladi, lekin hech qachon og‘irligi yo‘q?', opts: ['Soya', 'Chiroq', 'Oy', 'Yulduz'], ans: 'Chiroq' },
    { q: 'Agar 3 ta olma olib, ulardan 2 tasini olsangiz, sizda nechta olma bo‘ladi?', opts: ['1 ta', '2 ta', '3 ta', '0 ta'], ans: '2 ta' }
  ];
  let idx = 0;

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';
  prompt.style.fontSize = '1.05rem';

  const opts = document.createElement('div');
  opts.className = 'options-grid';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function renderQ() {
    const item = bank[idx % bank.length];
    prompt.textContent = item.q;
    opts.innerHTML = '';
    shuffleArray(item.opts).forEach((o) => {
      const b = document.createElement('button');
      b.className = 'opt-btn';
      b.textContent = o;
      b.addEventListener('click', () => {
        if (sessionFinished) return;
        if (o === item.ans) {
          addSessionPoints(35);
          fb.className = 'game-feedback ok';
          fb.textContent = 'Mantiqan to‘g‘ri! +35 PTS';
        } else {
          fb.className = 'game-feedback err';
          fb.textContent = `Javob: ${item.ans}`;
        }
        idx++;
        renderQ();
      });
      opts.appendChild(b);
    });
  }

  stage.append(prompt, opts, fb);
  renderQ();
}

/* 10. NUMBER SEQUENCE */
function initLogicSequence(stage) {
  let ans = 0;
  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';
  const opts = document.createElement('div');
  opts.className = 'options-grid';
  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function nextSeq() {
    const type = randInt(0, 2);
    let seq = [];
    if (type === 0) {
      const start = randInt(2, 10), step = randInt(3, 7);
      seq = [0, 1, 2, 3].map((i) => start + i * step);
      ans = start + 4 * step;
    } else if (type === 1) {
      const start = randInt(2, 4), mul = 2;
      seq = [0, 1, 2, 3].map((i) => start * Math.pow(mul, i));
      ans = start * Math.pow(mul, 4);
    } else {
      const start = randInt(2, 6);
      seq = [start, start + 2, start + 5, start + 9];
      ans = start + 14;
    }

    prompt.textContent = `${seq.join(', ')} ,  ?`;
    const choices = new Set([ans]);
    while (choices.size < 4) choices.add(ans + randInt(-6, 8));

    opts.innerHTML = '';
    shuffleArray([...choices]).forEach((val) => {
      const b = document.createElement('button');
      b.className = 'opt-btn';
      b.textContent = val;
      b.addEventListener('click', () => {
        if (sessionFinished) return;
        if (val === ans) {
          addSessionPoints(30);
          fb.className = 'game-feedback ok';
          fb.textContent = `Topdingiz! +30 PTS`;
        } else {
          fb.className = 'game-feedback err';
          fb.textContent = `Keyingi son: ${ans}`;
        }
        nextSeq();
      });
      opts.appendChild(b);
    });
  }

  stage.append(prompt, opts, fb);
  nextSeq();
}

/* 11. ODD ONE OUT */
function initLogicOddOneOut(stage) {
  const sets = [
    { items: ['Python', 'JavaScript', 'C++', 'Photoshop'], odd: 'Photoshop', why: 'Photoshop dasturlash tili emas' },
    { items: ['2', '4', '8', '9'], odd: '9', why: '9 — 2 ning darajasi emas' },
    { items: ['Mars', 'Yupiter', 'Saturn', 'Oy'], odd: 'Oy', why: 'Oy — sayyora emas, yo‘ldosh' },
    { items: ['Uchburchak', 'Kvadrat', 'Doira', 'Kub'], odd: 'Kub', why: 'Kub — 3D jism, qolganlari tekis shakl' }
  ];
  let idx = 0;

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';
  prompt.textContent = 'Qaysi biri ortiqcha?';

  const opts = document.createElement('div');
  opts.className = 'options-grid';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function renderSet() {
    const s = sets[idx % sets.length];
    opts.innerHTML = '';
    shuffleArray(s.items).forEach((item) => {
      const b = document.createElement('button');
      b.className = 'opt-btn';
      b.textContent = item;
      b.addEventListener('click', () => {
        if (sessionFinished) return;
        if (item === s.odd) {
          addSessionPoints(25);
          fb.className = 'game-feedback ok';
          fb.textContent = `To‘g‘ri! ${s.why} (+25 PTS)`;
        } else {
          fb.className = 'game-feedback err';
          fb.textContent = `Ortiqchasi: ${s.odd} (${s.why})`;
        }
        idx++;
        renderSet();
      });
      opts.appendChild(b);
    });
  }

  stage.append(prompt, opts, fb);
  renderSet();
}

/* 12. LOGIC TRUTH */
function initLogicTruth(stage) {
  const statements = [
    { text: 'Agar A > B va B > C bo‘lsa, u holda A > C.', truth: true },
    { text: 'Barcha juft sonlar 3 ga bo‘linadi.', truth: false },
    { text: 'Kvadratning barcha tomonlari teng.', truth: true },
    { text: 'Agar bugun Dushanba bo‘lsa, 7 kundan keyin Seshanba bo‘ladi.', truth: false }
  ];
  let idx = 0;

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';
  prompt.style.fontSize = '1.05rem';

  const opts = document.createElement('div');
  opts.className = 'options-grid';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function renderSt() {
    const st = statements[idx % statements.length];
    prompt.textContent = st.text;
    opts.innerHTML = '';
    [
      { label: '✓ ROST (TRUE)', val: true },
      { label: '✕ YOLG‘ON (FALSE)', val: false }
    ].forEach((c) => {
      const b = document.createElement('button');
      b.className = 'opt-btn';
      b.textContent = c.label;
      b.addEventListener('click', () => {
        if (sessionFinished) return;
        if (c.val === st.truth) {
          addSessionPoints(25);
          fb.className = 'game-feedback ok';
          fb.textContent = 'To‘g‘ri xulosa! +25 PTS';
        } else {
          fb.className = 'game-feedback err';
          fb.textContent = 'Xato mulohaza!';
        }
        idx++;
        renderSt();
      });
      opts.appendChild(b);
    });
  }

  stage.append(prompt, opts, fb);
  renderSt();
}

/* 13. REFLEX SIGNAL */
function initReflexSignal(stage) {
  let stateMode = 'waiting';
  let greenTime = 0;

  const box = document.createElement('div');
  box.className = 'reflex-box';
  box.style.background = 'rgba(255, 42, 133, 0.25)';
  box.style.border = '2px solid var(--neon-pink)';
  box.textContent = 'KUTING... CYAN BO‘LGANDA BOSING';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function scheduleGreen() {
    if (sessionFinished) return;
    stateMode = 'waiting';
    box.style.background = 'rgba(255, 42, 133, 0.22)';
    box.style.borderColor = 'var(--neon-pink)';
    box.textContent = 'KUTING... CYAN BO‘LGANDA BOSING';

    const delay = randInt(1100, 2600);
    const t = setTimeout(() => {
      if (sessionFinished) return;
      stateMode = 'ready';
      greenTime = performance.now();
      box.style.background = 'rgba(0, 245, 212, 0.3)';
      box.style.borderColor = 'var(--neon-cyan)';
      box.textContent = '⚡ HOZIR BOSING! ⚡';
    }, delay);
    registerCleanup(() => clearTimeout(t));
  }

  box.addEventListener('click', () => {
    if (sessionFinished) return;
    if (stateMode === 'waiting') {
      fb.className = 'game-feedback err';
      fb.textContent = 'Juda erta! Signal kutish kerak.';
      scheduleGreen();
    } else if (stateMode === 'ready') {
      const ms = Math.round(performance.now() - greenTime);
      const pts = Math.max(15, Math.round((600 - Math.min(ms, 550)) / 8));
      addSessionPoints(pts);
      fb.className = 'game-feedback ok';
      fb.textContent = `Reaksiya: ${ms} ms! +${pts} PTS`;
      scheduleGreen();
    }
  });

  stage.append(box, fb);
  scheduleGreen();
}

/* 14. REFLEX TARGET SHOOTER */
function initReflexTarget(stage) {
  const arena = document.createElement('div');
  arena.className = 'target-arena';
  stage.appendChild(arena);

  function spawnDot() {
    if (sessionFinished) return;
    arena.innerHTML = '';
    const dot = document.createElement('button');
    dot.className = 'target-dot';
    const maxX = Math.max(10, arena.clientWidth - 52);
    const maxY = Math.max(10, arena.clientHeight - 52);
    dot.style.left = `${randInt(8, maxX)}px`;
    dot.style.top = `${randInt(8, maxY)}px`;

    dot.addEventListener('click', () => {
      if (sessionFinished) return;
      addSessionPoints(20);
      spawnDot();
    });

    arena.appendChild(dot);
  }

  const t = setTimeout(spawnDot, 80);
  registerCleanup(() => clearTimeout(t));
}

/* 15. STROOP COLOR GAME */
function initReflexStroop(stage) {
  const colors = [
    { name: 'QIZIL', hex: '#ff2a85' },
    { name: 'MOVIY', hex: '#00bbf9' },
    { name: 'YASHIL', hex: '#38ef7d' },
    { name: 'SARIQ', hex: '#ffd166' }
  ];
  let targetHex = '';

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';
  prompt.style.fontSize = '2rem';

  const opts = document.createElement('div');
  opts.className = 'options-grid';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function nextStroop() {
    const wordObj = colors[randInt(0, colors.length - 1)];
    const inkObj = colors[randInt(0, colors.length - 1)];
    targetHex = inkObj.hex;

    prompt.textContent = wordObj.name;
    prompt.style.color = inkObj.hex;

    opts.innerHTML = '';
    colors.forEach((c) => {
      const b = document.createElement('button');
      b.className = 'opt-btn';
      b.textContent = c.name;
      b.addEventListener('click', () => {
        if (sessionFinished) return;
        if (c.hex === targetHex) {
          addSessionPoints(25);
          fb.className = 'game-feedback ok';
          fb.textContent = 'To‘g‘ri rang! +25 PTS';
        } else {
          fb.className = 'game-feedback err';
          fb.textContent = 'So‘zga emas, rangga qarang!';
        }
        nextStroop();
      });
      opts.appendChild(b);
    });
  }

  stage.append(prompt, opts, fb);
  nextStroop();
}

/* 16. TURBO CLICK BURST */
function initReflexBurst(stage) {
  let clicks = 0;

  const counter = document.createElement('div');
  counter.className = 'game-prompt';
  counter.textContent = 'Kliklar: 0';

  const btn = document.createElement('button');
  btn.className = 'btn btn-pink';
  btn.style.padding = '1.2rem 2.2rem';
  btn.style.fontSize = '1.15rem';
  btn.textContent = '🔥 TURBO KLIK! (+5 PTS)';

  btn.addEventListener('click', () => {
    if (sessionFinished) return;
    clicks++;
    counter.textContent = `Kliklar: ${clicks}`;
    addSessionPoints(5);
  });

  stage.append(counter, btn);
}

/* 17. 8-TILE SLIDING PUZZLE */
function initSlidingPuzzle(stage) {
  // Solved state: [1,2,3,4,5,6,7,8,0], do valid random moves from solved state so it's always solvable
  let board = [1, 2, 3, 4, 5, 6, 7, 8, 0];
  let emptyIdx = 8;

  for (let s = 0; s < 35; s++) {
    const neighbors = getNeighbors3x3(emptyIdx);
    const pick = neighbors[randInt(0, neighbors.length - 1)];
    [board[emptyIdx], board[pick]] = [board[pick], board[emptyIdx]];
    emptyIdx = pick;
  }

  const grid = document.createElement('div');
  grid.className = 'puzzle-3x3';
  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function getNeighbors3x3(idx) {
    const r = Math.floor(idx / 3), c = idx % 3;
    const res = [];
    if (r > 0) res.push((r - 1) * 3 + c);
    if (r < 2) res.push((r + 1) * 3 + c);
    if (c > 0) res.push(r * 3 + (c - 1));
    if (c < 2) res.push(r * 3 + (c + 1));
    return res;
  }

  function isSolved() {
    for (let i = 0; i < 8; i++) if (board[i] !== i + 1) return false;
    return board[8] === 0;
  }

  function renderBoard() {
    grid.innerHTML = '';
    board.forEach((val, idx) => {
      const btn = document.createElement('button');
      btn.className = val === 0 ? 'tile-btn empty' : 'tile-btn';
      btn.textContent = val === 0 ? '' : val;
      if (val !== 0) {
        btn.addEventListener('click', () => {
          if (sessionFinished) return;
          if (getNeighbors3x3(emptyIdx).includes(idx)) {
            [board[emptyIdx], board[idx]] = [board[idx], board[emptyIdx]];
            emptyIdx = idx;
            addSessionPoints(10);
            renderBoard();
            if (isSolved()) {
              addSessionPoints(150);
              finishGameSession('Puzzle muvaffaqiyatli yig‘ildi!');
            }
          }
        });
      }
      grid.appendChild(btn);
    });
  }

  stage.append(grid, fb);
  renderBoard();
}

/* 18. LIGHTS OUT (ALL ON) */
function initLightsOut(stage) {
  let stateGrid = Array(9).fill(false);
  const toggles = [0, 1, 3, 4];
  toggles.forEach((i) => toggleAt(i));

  function toggleAt(idx) {
    const r = Math.floor(idx / 3), c = idx % 3;
    const list = [idx];
    if (r > 0) list.push((r - 1) * 3 + c);
    if (r < 2) list.push((r + 1) * 3 + c);
    if (c > 0) list.push(r * 3 + (c - 1));
    if (c < 2) list.push(r * 3 + (c + 1));
    list.forEach((k) => { stateGrid[k] = !stateGrid[k]; });
  }

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';
  prompt.textContent = 'Barcha 9 ta chiroqni yoqing!';

  const grid = document.createElement('div');
  grid.className = 'puzzle-3x3';

  function render() {
    grid.innerHTML = '';
    stateGrid.forEach((on, idx) => {
      const b = document.createElement('button');
      b.className = `tile-btn ${on ? 'lit' : ''}`;
      b.textContent = on ? '💡' : '○';
      b.addEventListener('click', () => {
        if (sessionFinished) return;
        toggleAt(idx);
        render();
        if (stateGrid.every(Boolean)) {
          addSessionPoints(140 + timeLeft * 2);
          finishGameSession('Barcha chiroqlar yondi!');
        }
      });
      grid.appendChild(b);
    });
  }

  stage.append(prompt, grid);
  render();
}

/* 19. WORD SCRAMBLE PUZZLE */
function initWordPuzzle(stage) {
  const words = ['NEON', 'CYBER', 'LOGIC', 'ARCADE', 'MATRIX', 'PIXEL', 'TURBO'];
  let idx = 0;
  let currentWord = '';

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';

  const row = document.createElement('div');
  row.className = 'game-input-row';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'game-input';
  input.placeholder = 'So‘zni yozing';

  const btn = document.createElement('button');
  btn.className = 'btn btn-primary btn-sm';
  btn.textContent = 'Tekshir';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function nextWord() {
    currentWord = words[idx % words.length];
    let scrambled = shuffleArray(currentWord.split('')).join(' ');
    if (scrambled.replace(/\s+/g, '') === currentWord) {
      scrambled = currentWord.split('').reverse().join(' ');
    }
    prompt.textContent = scrambled;
    input.value = '';
    input.focus();
  }

  function check() {
    if (sessionFinished) return;
    if (input.value.trim().toUpperCase() === currentWord) {
      addSessionPoints(35);
      fb.className = 'game-feedback ok';
      fb.textContent = `To‘g‘ri! ${currentWord} (+35 PTS)`;
      idx++;
      nextWord();
    } else {
      fb.className = 'game-feedback err';
      fb.textContent = 'Boshqa harf tartibini sinab ko‘ring!';
    }
  }

  btn.addEventListener('click', check);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });

  row.append(input, btn);
  stage.append(prompt, row, fb);
  nextWord();
}

/* 20. MINI 4x4 SUDOKU */
function initMiniSudoku(stage) {
  // Solution:
  // 1 2 | 3 4
  // 3 4 | 1 2
  // ---------
  // 2 1 | 4 3
  // 4 3 | 2 1
  const solution = [
    1, 2, 3, 4,
    3, 4, 1, 2,
    2, 1, 4, 3,
    4, 3, 2, 1
  ];
  const fixedMask = [
    true, false, false, true,
    false, true, true, false,
    false, true, true, false,
    true, false, false, true
  ];
  let board = solution.map((v, i) => (fixedMask[i] ? v : 0));

  const prompt = document.createElement('div');
  prompt.className = 'game-prompt';
  prompt.style.fontSize = '1rem';
  prompt.textContent = 'Bo‘sh kataklarni bosib 1–4 sonlarini qo‘ying';

  const grid = document.createElement('div');
  grid.style.display = 'grid';
  grid.style.gridTemplateColumns = 'repeat(4, 64px)';
  grid.style.gap = '0.45rem';

  const fb = document.createElement('div');
  fb.className = 'game-feedback';

  function render() {
    grid.innerHTML = '';
    board.forEach((val, idx) => {
      const btn = document.createElement('button');
      btn.className = 'tile-btn';
      btn.style.width = '64px';
      btn.style.height = '64px';
      btn.textContent = val === 0 ? '' : val;
      if (fixedMask[idx]) {
        btn.style.color = 'var(--neon-cyan)';
        btn.style.borderColor = 'rgba(0,245,212,0.4)';
      } else {
        btn.addEventListener('click', () => {
          if (sessionFinished) return;
          board[idx] = (board[idx] % 4) + 1;
          render();
          if (board.every((v, i) => v === solution[i])) {
            addSessionPoints(160);
            finishGameSession('4x4 Sudoku mukammal yechildi!');
          } else if (board.every((v) => v !== 0)) {
            fb.className = 'game-feedback err';
            fb.textContent = 'Ba’zi kataklarda takrorlanish bor!';
          }
        });
      }
      grid.appendChild(btn);
    });
  }

  stage.append(prompt, grid, fb);
  render();
}

/* =========================================================
   EVENT LISTENERS & INITIALIZATION
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderAllUI();

  // Navbar navigation
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(el.dataset.nav);
    });
  });

  document.getElementById('burgerBtn').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });

  document.getElementById('heroPlayBtn').addEventListener('click', () => {
    navigateTo('games');
  });

  // Category filter & search
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGamesSection();
    });
  });

  document.getElementById('gameSearchInput').addEventListener('input', renderGamesSection);

  // Profile form
  document.querySelectorAll('.color-swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.color-swatch').forEach((x) => x.classList.remove('active'));
      sw.classList.add('active');
      state.profile.color = sw.dataset.color;
      saveState();
    });
  });

  document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameVal = document.getElementById('usernameInput').value.trim();
    const tagVal = document.getElementById('taglineInput').value.trim();
    if (!nameVal) return;
    state.profile.name = nameVal;
    state.profile.tagline = tagVal || 'Neon arenada har kuni yangi rekord!';
    saveState();
    showToast('✅ Profil muvaffaqiyatli saqlandi!');
  });

  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    if (confirm('Barcha ball, rekord va tarixni tozalamoqchimisiz?')) {
      const keepProfile = { ...state.profile };
      state = createInitialState();
      state.profile = keepProfile;
      saveState();
      showToast('🗑 Progress tozalandi.');
    }
  });

  document.getElementById('resetDemoScoresBtn').addEventListener('click', () => {
    renderLeaderboard();
    showToast('📊 Reyting jadvali yangilandi.');
  });

  // Modal controls
  document.getElementById('closeModalBtn').addEventListener('click', closeGameModal);
  document.getElementById('finishModalBtn').addEventListener('click', () => {
    if (!sessionFinished && activeGame) {
      finishGameSession('Erta yakunlandi');
    } else {
      closeGameModal();
    }
  });
  document.getElementById('restartGameBtn').addEventListener('click', startGameSession);

  document.getElementById('gameModalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'gameModalBackdrop') closeGameModal();
  });
});