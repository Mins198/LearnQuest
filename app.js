if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

/* =========================================================
   1. CONFIGURATION, CATALOGS & APP STATE
   ========================================================= */
const DB_CFG = {
  apiKey: "AIzaSyAKRPqnlX1-myN3mlXEFTVDgcopedOUdJM",
  authDomain: "learnquest-usm.firebaseapp.com",
  projectId: "learnquest-usm",
  storageBucket: "learnquest-usm.firebasestorage.app",
  messagingSenderId: "739096047847",
  appId: "1:739096047847:web:b5c1ef7fbbb6dac79ab242",
  measurementId: "G-8QDVRMHVS0"
};

const AI_PROXY_URL = "https://learnquest-ai.adsyahmi198.workers.dev";

const defaultSubjects = [
  { code: 'CPC351', title: 'Principle Of Data Analytics', type: 'E', unit: 3 },
  { code: 'CPC353', title: 'Natural Language Processing', type: 'E', unit: 3 },
  { code: 'CPC354', title: 'Computer Graphics And Visualisation', type: 'E', unit: 3 },
  { code: 'CPT316', title: 'Programming Language Implementation And Paradigms', type: 'T', unit: 3 },
  { code: 'CAT304', title: 'Group Innovation Project For Sustainability', type: 'T', unit: 3 }
];

const SKIN_TONES = [
  { id: 'tone-1', base: '#F5CBA7', shadow: '#E0AC82', deep: '#C68E65' },
  { id: 'tone-2', base: '#E0AC69', shadow: '#C68642', deep: '#9C6428' },
  { id: 'tone-3', base: '#C68E65', shadow: '#A8724C', deep: '#845434' },
  { id: 'tone-4', base: '#8D5524', shadow: '#6E3F17', deep: '#4E2A0E' }
];

const HIJAB_COLORS = [
  { id: 'hijab-1', base: '#6D28D9', shade: '#4C1D95', light: '#8B5CF6', inner: '#F3E8FF' },
  { id: 'hijab-2', base: '#BE185D', shade: '#831843', light: '#EC4899', inner: '#FCE7F3' },
  { id: 'hijab-3', base: '#1E293B', shade: '#0F172A', light: '#334155', inner: '#E2E8F0' },
  { id: 'hijab-4', base: '#D6C2AE', shade: '#B89F86', light: '#EFE3D6', inner: '#FFFFFF' },
  { id: 'hijab-5', base: '#047857', shade: '#064E3B', light: '#10B981', inner: '#D1FAE5' },
  { id: 'hijab-6', base: '#1E3A8A', shade: '#172554', light: '#2563EB', inner: '#DBEAFE' }
];

const FEMALE_HAIRSTYLES = [
  { id: 'f-long', name: 'Long Silky' },
  { id: 'f-twintail', name: 'Twintails' },
  { id: 'f-ponytail', name: 'Ponytail' },
  { id: 'f-bob', name: 'Short Bob' },
  { id: 'f-halfup', name: 'Half-Up' }
];

const MALE_HAIRSTYLES = [
  { id: 'm-classic', name: 'Classic' },
  { id: 'm-messy', name: 'Messy Fringe' },
  { id: 'm-spiky', name: 'Spiky' },
  { id: 'm-sidepart', name: 'Side Part' },
  { id: 'm-wolf', name: 'Wolf Cut' }
];

const HAIR_COLORS = [
  { id: 'hc-1', dark: '#18141E', mid: '#262030', lite: '#3F364E', glow: '#6B5E80' }, // Deep Raven (Kaoruko)
  { id: 'hc-2', dark: '#3B1E14', mid: '#5C3020', lite: '#854A33', glow: '#B87252' }, // Warm Chestnut
  { id: 'hc-3', dark: '#543A28', mid: '#7A563D', lite: '#A37658', glow: '#CCA07E' }, // Ash Brown
  { id: 'hc-4', dark: '#0F172A', mid: '#1E293B', lite: '#334155', glow: '#64748B' }, // Midnight Navy
  { id: 'hc-5', dark: '#926728', mid: '#C28F3C', lite: '#E3B45B', glow: '#FDE08A' }, // Soft Blonde
  { id: 'hc-6', dark: '#4C1D35', mid: '#782850', lite: '#A83E72', glow: '#E072A4' }  // Rose Wine
];

const shopCatalog = {
  Clothes: [
    { id: 'clothes-1', name: 'USM Varsity Jacket', cost: 0, main: '#5B21B6', sec: '#F8FAFC', trim: '#FACC15', style: 'varsity' },
    { id: 'clothes-2', name: 'Cyber Tech Hoodie', cost: 50, main: '#0F172A', sec: '#1E293B', trim: '#38BDF8', style: 'hoodie' },
    { id: 'clothes-3', name: 'Research Lab Coat', cost: 80, main: '#F8FAFC', sec: '#E2E8F0', trim: '#2563EB', style: 'coat' },
    { id: 'clothes-4', name: 'Emerald Street Hoodie', cost: 100, main: '#15803D', sec: '#166534', trim: '#86EFAC', style: 'hoodie' },
    { id: 'clothes-5', name: 'Royal Crimson Songket', cost: 150, main: '#991B1B', sec: '#7F1D1D', trim: '#FACC15', style: 'tunic' },
    { id: 'clothes-6', name: 'Executive Blazer', cost: 200, main: '#1E293B', sec: '#0F172A', trim: '#E11D48', style: 'coat' },
    { id: 'clothes-7', name: 'Esports Pro Jersey', cost: 120, main: '#4F46E5', sec: '#312E81', trim: '#F43F5E', style: 'jersey' },
    { id: 'clothes-8', name: 'Tactical Utility Vest', cost: 160, main: '#334155', sec: '#475569', trim: '#F59E0B', style: 'armor' },
    { id: 'clothes-9', name: 'Diamond Alloy Armor', cost: 260, main: '#14B8A6', sec: '#0D9488', trim: '#99F6E4', style: 'armor' },
    { id: 'clothes-10', name: 'Baju Kurung Moden', cost: 60, main: '#EC4899', sec: '#BE185D', trim: '#FDE047', style: 'kurung', gender: 'female' },
    { id: 'clothes-11', name: 'Pastel Knit Cardigan', cost: 75, main: '#C084FC', sec: '#FFFFFF', trim: '#9333EA', style: 'cardigan', gender: 'female' },
    { id: 'clothes-12', name: 'Royal Kebaya Top', cost: 140, main: '#0F766E', sec: '#115E59', trim: '#FACC15', style: 'kebaya', gender: 'female' },
    { id: 'clothes-13', name: 'Lavender Bow Blouse', cost: 90, main: '#EDE9FE', sec: '#DDD6FE', trim: '#7C3AED', style: 'blouse', gender: 'female' },
    { id: 'clothes-14', name: 'Cozy Peach Sweater', cost: 85, main: '#FDA4AF', sec: '#FB7185', trim: '#FFF1F2', style: 'sweater', gender: 'female' },
    { id: 'clothes-15', name: 'Rose Denim Jacket', cost: 130, main: '#F472B6', sec: '#FFFFFF', trim: '#DB2777', style: 'cardigan', gender: 'female' }
  ],
  Pants: [
    { id: 'pants-1', name: 'Classic Indigo Denim', cost: 0, main: '#1E3A8A', shade: '#172554', belt: '#451A03', shoe: '#F8FAFC', sole: '#334155', style: 'jeans' },
    { id: 'pants-2', name: 'Stealth Tech Joggers', cost: 40, main: '#1E293B', shade: '#0F172A', belt: '#38BDF8', shoe: '#0F172A', sole: '#38BDF8', style: 'cargo' },
    { id: 'pants-3', name: 'Tailored Grey Slacks', cost: 70, main: '#64748B', shade: '#475569', belt: '#0F172A', shoe: '#1E293B', sole: '#0F172A', style: 'formal' },
    { id: 'pants-4', name: 'Alloy Plate Greaves', cost: 120, main: '#0D9488', shade: '#115E59', belt: '#99F6E4', shoe: '#134E4A', sole: '#5EEAD4', style: 'greaves' },
    { id: 'pants-5', name: 'Olive Cargo Trousers', cost: 60, main: '#3F6212', shade: '#365314', belt: '#27272A', shoe: '#44403C', sole: '#1C1917', style: 'cargo' },
    { id: 'pants-6', name: 'Crimson Track Pants', cost: 90, main: '#BE123C', shade: '#881337', belt: '#FFFFFF', shoe: '#FFFFFF', sole: '#BE123C', style: 'track' },
    { id: 'pants-7', name: 'Royal Gold-Trim Pants', cost: 180, main: '#3B0764', shade: '#2E1065', belt: '#FACC15', shoe: '#451A03', sole: '#FACC15', style: 'greaves' },
    { id: 'pants-8', name: 'Neon Striker Leggings', cost: 150, main: '#09090B', shade: '#18181B', belt: '#A855F7', shoe: '#27272A', sole: '#A855F7', style: 'track' },
    { id: 'pants-9', name: 'Crisp White Chinos', cost: 110, main: '#E2E8F0', shade: '#CBD5E1', belt: '#78350F', shoe: '#78350F', sole: '#451A03', style: 'formal' },
    { id: 'pants-10', name: 'Songket Kain Lipat', cost: 60, main: '#BE185D', shade: '#831843', belt: '#FDE047', shoe: '#FDE047', sole: '#78350F', style: 'kain', gender: 'female' },
    { id: 'pants-11', name: 'Pleated Midi Skirt', cost: 70, main: '#1E293B', shade: '#0F172A', belt: '#F472B6', shoe: '#F8FAFC', sole: '#334155', style: 'skirt', gender: 'female' },
    { id: 'pants-12', name: 'Flowy Maxi Skirt', cost: 85, main: '#7E22CE', shade: '#581C87', belt: '#FACC15', shoe: '#FEF3C7', sole: '#78350F', style: 'maxi', gender: 'female' },
    { id: 'pants-13', name: 'Wide-Leg Palazzo', cost: 80, main: '#E2D9C8', shade: '#C7BA9F', belt: '#78350F', shoe: '#78350F', sole: '#451A03', style: 'palazzo', gender: 'female' },
    { id: 'pants-14', name: 'Emerald Kain Batik', cost: 120, main: '#0F766E', shade: '#115E59', belt: '#FACC15', shoe: '#FACC15', sole: '#451A03', style: 'kain', gender: 'female' },
    { id: 'pants-15', name: 'Pastel Blush Skirt', cost: 95, main: '#FBCFE8', shade: '#F472B6', belt: '#DB2777', shoe: '#FFFFFF', sole: '#DB2777', style: 'maxi', gender: 'female' }
  ],
  Accessories: [
    { id: 'acc-1', name: 'Natural Hairstyle', cost: 0 },
    { id: 'acc-2', name: 'Royal Gem Crown', cost: 150 },
    { id: 'acc-3', name: 'Cyber Visor Shades', cost: 60 },
    { id: 'acc-4', name: 'Titanium Visor Helmet', cost: 130 },
    { id: 'acc-5', name: 'Studio Pro Headphones', cost: 90 },
    { id: 'acc-6', name: 'USM Grad Mortarboard', cost: 250 },
    { id: 'acc-7', name: 'Scholar Glasses', cost: 75 },
    { id: 'acc-8', name: 'Arcane Pointed Hat', cost: 190 },
    { id: 'acc-9', name: 'Luminous Halo', cost: 220 }
  ]
};

const ALL_AVATAR_IDS = [
  ...shopCatalog.Clothes.map(i => i.id),
  ...shopCatalog.Pants.map(i => i.id),
  ...shopCatalog.Accessories.map(i => i.id)
];

const achievementTemplates = [
  { id: 'ach-1', title: 'First Quiz Completed', desc: 'Complete at least 1 self-study quiz', rewardRM: 100, rewardXP: 100, check: (u, s) => s.attempts.some(a => a.userId === u.id) },
  { id: 'ach-2', title: 'High Scorer', desc: 'Score 80% or higher on any quiz', rewardRM: 100, rewardXP: 100, check: (u, s) => s.attempts.some(a => a.userId === u.id && a.pct >= 80) },
  { id: 'ach-3', title: 'Note Contributor', desc: 'Upload at least 1 study material file', rewardRM: 100, rewardXP: 100, check: (u, s) => s.materials.some(m => m.uploaderId === u.id) },
  { id: 'ach-4', title: 'Community Participant', desc: 'Create a forum post or reply to a peer', rewardRM: 100, rewardXP: 100, check: (u, s) => s.forums.some(f => f.authorId === u.id || (f.replies || []).some(r => r.authorId === u.id)) },
  { id: 'ach-5', title: 'Trusted Peer Solver', desc: 'Receive at least 5 likes in Forums', rewardRM: 100, rewardXP: 100, check: (u) => (u.likesReceived || 0) >= 5 },
  { id: 'ach-6', title: 'Wardrobe Collector', desc: 'Own at least 5 items in Inventory', rewardRM: 100, rewardXP: 100, check: (u) => (u.inventory || []).length >= 5 }
];

let state = {
  users: [{
    id: 'admin-root', name: 'System Coordinator', age: 35, matric: 'STAFF-000', school: 'COMPUTER SCIENCES',
    room: 'Main Office', email: 'admin@usm.my', pass: 'admin123', role: 'Admin', status: 'APPROVED',
    gender: 'male', skinTone: 'tone-1', likesReceived: 0, enrolled: ['CPC351', 'CPC353', 'CPC354', 'CPT316', 'CAT304'],
    equippedIds: { clothes: 'clothes-6', pants: 'pants-3', accessories: 'acc-7' }, inventory: [...ALL_AVATAR_IDS],
    warnings: [], photoDataUrl: null
  }],
  subjects: [...defaultSubjects], materials: [], quizzes: [], attempts: [], forums: [], appointments: [], announcements: [], messages: []
};

let fsDb = null, isCloud = false, idbFallback = null;
let currentUser = null, currentSection = 'profile', quizTimerInterval = null;
let stagedMaterialFile = null, stagedForumFile = null, stagedProfilePhotoDataUrl = null, stagedProfilePhotoName = null;
let profileSubView = 'main', shopMode = 'Buy', shopCategory = 'Clothes', enrolmentSubView = 'table';
let activeMaterialSubject = null, activeMaterialTopic = null, activeMaterialCategory = 'ALL', questTab = 'Main Quest', leaderboardMode = 'Top Scorers', apptSubView = 'upcoming';
let quizNav = { step: 'subjects', subject: null, topic: 1, quizObj: null, running: false, timeLeft: 0, lastReview: null };
let calYear = new Date().getFullYear(), calMonth = new Date().getMonth(), selectedDateISO = new Date().toISOString().split('T')[0], selectedBookSubj = '';
let avatarPreviewTryOn = null, builderQuestions = [], currentAISourceMaterialName = null, tempCounterSlots = [];
let timelineDayFilter = '30', timelineSortBy = 'date';

const ramTextCache = new Map();
const ramBlobCache = new Map();
const ramStudyNoteCache = new Map();

/* =========================================================
   2. CLOUD DATABASE & CHUNKED FILE STORAGE ENGINE
   ========================================================= */
async function initStorageEngine() {
  await new Promise((resolve) => {
    const req = indexedDB.open('LearnQuest_LocalStore_v12', 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('appState')) db.createObjectStore('appState');
      if (!db.objectStoreNames.contains('files')) db.createObjectStore('files');
    };
    req.onsuccess = (e) => { idbFallback = e.target.result; resolve(); };
    req.onerror = () => resolve();
  });

  try {
    if (!firebase.apps.length) firebase.initializeApp(DB_CFG);
    try { await firebase.auth().signInAnonymously(); } catch (_) {}
    fsDb = firebase.firestore();
    const stateRef = fsDb.collection('learnquest_system').doc('state');
    const snap = await stateRef.get();
    if (!snap.exists) await stateRef.set(JSON.parse(JSON.stringify(state)));
    else { state = snap.data(); (state.users || []).forEach(ensureUserAvatar); }

    stateRef.onSnapshot((docSnap) => {
      if (docSnap.exists) {
        state = docSnap.data();
        (state.users || []).forEach(ensureUserAvatar);
        if (currentUser) {
          const me = state.users.find(u => u.id === currentUser.id);
          if (!me) { logout(); showAuthMsg('Your account has been deleted from the database.', 'err'); return; }
          currentUser = me; updateAdminBadge(); renderNotifications();
          if (document.getElementById('chat-drawer')?.classList.contains('chat-open')) {
            renderChatDrawer();
          }
          updateChatBadge();
          if (!quizNav.running && document.getElementById('modal-overlay').classList.contains('hidden')) navigate(currentSection, true);
        }
      }
    });
    isCloud = true;
  } catch (_) {
    if (idbFallback) {
      const r = idbFallback.transaction('appState', 'readonly').objectStore('appState').get('main');
      r.onsuccess = () => { if (r.result) { state = r.result; (state.users || []).forEach(ensureUserAvatar); } updateAdminBadge(); restoreUserSession(); };
    }
  }
  updateAdminBadge();
  restoreUserSession();
}

async function saveState() {
  updateAdminBadge();
  if (isCloud && fsDb) {
    try { await fsDb.collection('learnquest_system').doc('state').set(JSON.parse(JSON.stringify(state))); return; } catch (_) {}
  }
  if (idbFallback) idbFallback.transaction('appState', 'readwrite').objectStore('appState').put(state, 'main');
}

function blobToDataURL(blob) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); });
}

async function storeFileBlob(fileId, fileBlob) {
  ramBlobCache.set(fileId, fileBlob);
  if (isCloud && fsDb && fileBlob.size <= 8 * 1024 * 1024) {
    try {
      const dataUrl = await blobToDataURL(fileBlob), chunkSize = 650000, totalChunks = Math.ceil(dataUrl.length / chunkSize);
      const writes = [];
      for (let i = 0; i < totalChunks; i++) {
        writes.push(fsDb.collection('learnquest_files').doc(`${fileId}_part_${i}`).set({
          fileId, index: i, totalChunks, data: dataUrl.slice(i * chunkSize, (i + 1) * chunkSize)
        }));
      }
      await Promise.all(writes);
      return;
    } catch (_) {}
  }
  if (idbFallback) {
    await new Promise((res, rej) => {
      const tx = idbFallback.transaction('files', 'readwrite');
      tx.objectStore('files').put(fileBlob, fileId);
      tx.oncomplete = res; tx.onerror = rej;
    });
  }
}

async function getFileBlob(fileId) {
  if (ramBlobCache.has(fileId)) return ramBlobCache.get(fileId);
  if (isCloud && fsDb) {
    try {
      const qSnap = await fsDb.collection('learnquest_files').where('fileId', '==', fileId).get();
      if (!qSnap.empty) {
        const parts = []; qSnap.forEach(d => parts.push(d.data())); parts.sort((a, b) => a.index - b.index);
        const b = await (await fetch(parts.map(p => p.data).join(''))).blob();
        ramBlobCache.set(fileId, b); return b;
      }
    } catch (_) {}
  }
  if (idbFallback) {
    return await new Promise((res) => {
      const req = idbFallback.transaction('files', 'readonly').objectStore('files').get(fileId);
      req.onsuccess = () => { if (req.result) ramBlobCache.set(fileId, req.result); res(req.result || null); };
      req.onerror = () => res(null);
    });
  }
  return null;
}

async function deleteFileBlob(fileId) {
  if (!fileId) return;
  ramTextCache.delete(fileId); ramBlobCache.delete(fileId);
  if (isCloud && fsDb) {
    try {
      const qSnap = await fsDb.collection('learnquest_files').where('fileId', '==', fileId).get();
      const dels = [fsDb.collection('learnquest_texts').doc(fileId).delete()];
      qSnap.forEach(d => dels.push(fsDb.collection('learnquest_files').doc(d.id).delete()));
      await Promise.all(dels);
    } catch (_) {}
  }
  if (idbFallback) idbFallback.transaction('files', 'readwrite').objectStore('files').delete(fileId);
}

/* =========================================================
   3. 32x64 VOXEL AVATAR ENGINE (MALE & UPGRADED FEMALE)
   ========================================================= */
function ensureUserAvatar(u) {
  if (!u) return;
  if (!u.gender) u.gender = 'male';
  if (!u.skinTone) u.skinTone = 'tone-1';
  if (typeof u.hijab !== 'boolean') u.hijab = false;
  if (!u.hijabColor) u.hijabColor = 'hijab-1';
  if (!u.hairColor) u.hairColor = 'hc-1';
  if (!u.hairStyle) u.hairStyle = u.gender === 'female' ? 'f-long' : 'm-classic';
  if (!u.equippedIds) u.equippedIds = { clothes: 'clothes-1', pants: 'pants-1', accessories: 'acc-1' };
  if (!u.inventory) u.inventory = u.role === 'Student' ? ['clothes-1', 'pants-1', 'acc-1'] : [...ALL_AVATAR_IDS];
}

function renderFemaleHairLayers(styleId, c, eq) {
  const showPin = eq.accessories === 'acc-1' || eq.accessories === 'acc-3' || eq.accessories === 'acc-7';
  const pinSvg = showPin ? `<rect x="20.4" y="7.2" width="2.6" height="1.1" fill="#FACC15"/><rect x="21.2" y="7.4" width="1" height="0.6" fill="#FEF08A"/>` : '';

  // Soft wispy bangs + gentle cheek-framing locks (Kaoruko style)
  const baseBangs = `
    <rect x="7" y="3" width="18" height="4" fill="${c.mid}"/>
    <rect x="9" y="3" width="14" height="1.5" fill="${c.lite}"/>
    <rect x="11" y="4.2" width="4.5" height="0.9" fill="${c.glow}" opacity="0.8"/>
    <rect x="17.5" y="4.2" width="3.5" height="0.9" fill="${c.glow}" opacity="0.65"/>
    <!-- Wispy parted bangs -->
    <rect x="8" y="6.8" width="5.5" height="2.4" fill="${c.mid}"/>
    <rect x="13.5" y="6.8" width="2" height="1.8" fill="${c.dark}"/>
    <rect x="16.5" y="6.8" width="2" height="1.8" fill="${c.mid}"/>
    <rect x="18.5" y="6.8" width="5.5" height="2.4" fill="${c.mid}"/>
    <rect x="8" y="8.8" width="2.2" height="1.4" fill="${c.dark}"/>
    <rect x="21.8" y="8.8" width="2.2" height="1.4" fill="${c.dark}"/>
    <!-- Soft face-framing side locks -->
    <rect x="6.2" y="6.5" width="2.3" height="14.5" fill="${c.mid}"/>
    <rect x="23.5" y="6.5" width="2.3" height="14.5" fill="${c.mid}"/>
    <rect x="6.7" y="10" width="0.9" height="8" fill="${c.lite}" opacity="0.85"/>
    <rect x="24.4" y="10" width="0.9" height="8" fill="${c.lite}" opacity="0.85"/>
    ${pinSvg}
  `;

  if (styleId === 'f-twintail') {
    return {
      back: `
        <rect x="5.5" y="5" width="21" height="14" fill="${c.dark}"/>
        <!-- Left & Right High Twintails -->
        <rect x="1" y="7" width="4.5" height="16" fill="${c.mid}"/>
        <rect x="0.5" y="12" width="4" height="16" fill="${c.dark}"/>
        <rect x="1.5" y="25" width="3.5" height="7" fill="${c.mid}"/>
        <rect x="2" y="11" width="1.2" height="12" fill="${c.lite}" opacity="0.75"/>
        <rect x="26.5" y="7" width="4.5" height="16" fill="${c.mid}"/>
        <rect x="27.5" y="12" width="4" height="16" fill="${c.dark}"/>
        <rect x="27" y="25" width="3.5" height="7" fill="${c.mid}"/>
        <rect x="28.8" y="11" width="1.2" height="12" fill="${c.lite}" opacity="0.75"/>
        <!-- Cute Twintail Ribbons -->
        <rect x="4" y="6.5" width="2.5" height="2" fill="#F43F5E"/><rect x="4.6" y="7" width="1.2" height="1" fill="#FDA4AF"/>
        <rect x="25.5" y="6.5" width="2.5" height="2" fill="#F43F5E"/><rect x="26.2" y="7" width="1.2" height="1" fill="#FDA4AF"/>
      `,
      front: baseBangs,
      drape: `
        <rect x="6.2" y="20" width="2.3" height="4.5" fill="${c.mid}"/>
        <rect x="23.5" y="20" width="2.3" height="4.5" fill="${c.mid}"/>
      `
    };
  }

  if (styleId === 'f-ponytail') {
    return {
      back: `
        <rect x="6" y="4.5" width="20" height="13.5" fill="${c.dark}"/>
        <!-- High Side-Flowing Ponytail -->
        <rect x="22" y="2" width="5.5" height="5" fill="${c.mid}"/>
        <rect x="25" y="5" width="5" height="15" fill="${c.dark}"/>
        <rect x="26" y="14" width="4.5" height="14" fill="${c.mid}"/>
        <rect x="27.5" y="8" width="1.2" height="14" fill="${c.lite}" opacity="0.75"/>
        <rect x="22.5" y="3.5" width="2.5" height="2" fill="#FACC15"/>
      `,
      front: baseBangs,
      drape: `
        <rect x="6.5" y="20" width="2" height="3.5" fill="${c.mid}"/>
        <rect x="23.5" y="20" width="2" height="3.5" fill="${c.mid}"/>
      `
    };
  }

  if (styleId === 'f-bob') {
    return {
      back: `
        <rect x="5" y="5" width="22" height="15" fill="${c.dark}"/>
        <rect x="4.5" y="9" width="23" height="10.5" fill="${c.mid}"/>
        <rect x="5.5" y="18.5" width="21" height="2.5" fill="${c.dark}"/>
      `,
      front: baseBangs,
      drape: `
        <rect x="5.5" y="19" width="3.2" height="3.5" fill="${c.mid}"/>
        <rect x="23.3" y="19" width="3.2" height="3.5" fill="${c.mid}"/>
      `
    };
  }

  if (styleId === 'f-halfup') {
    return {
      back: `
        <rect x="5" y="5" width="22" height="22" fill="${c.dark}"/>
        <rect x="4.5" y="10" width="23" height="14" fill="${c.mid}"/>
        <rect x="6" y="25" width="20" height="10" fill="${c.dark}"/>
        <rect x="7" y="29" width="3" height="6" fill="${c.lite}" opacity="0.7"/>
        <rect x="22" y="29" width="3" height="6" fill="${c.lite}" opacity="0.7"/>
      `,
      front: `
        ${baseBangs}
        <!-- Half-Up Top Ribbon Bow -->
        <rect x="12.5" y="2" width="7" height="2" fill="#EC4899"/>
        <rect x="15" y="2.3" width="2" height="1.4" fill="#FDE047"/>
      `,
      drape: `
        <rect x="6" y="20" width="3" height="9" fill="${c.mid}"/>
        <rect x="23" y="20" width="3" height="9" fill="${c.mid}"/>
        <rect x="7" y="22" width="1" height="5" fill="${c.lite}"/>
        <rect x="24" y="22" width="1" height="5" fill="${c.lite}"/>
      `
    };
  }

  // Default: f-long (Kaoruko Waguri signature long silky flowing hair)
  return {
    back: `
      <rect x="5" y="5" width="22" height="20" fill="${c.dark}"/>
      <rect x="6" y="3.5" width="20" height="4" fill="${c.dark}"/>
      <rect x="4.2" y="9" width="23.6" height="15" fill="${c.mid}"/>
      <rect x="5" y="22" width="22" height="14" fill="${c.dark}"/>
      <rect x="6" y="26" width="5" height="10" fill="${c.mid}"/>
      <rect x="21" y="26" width="5" height="10" fill="${c.mid}"/>
      <rect x="7" y="31" width="3" height="5" fill="${c.lite}" opacity="0.75"/>
      <rect x="22" y="31" width="3" height="5" fill="${c.lite}" opacity="0.75"/>
    `,
    front: baseBangs,
    drape: `
      <rect x="6" y="20" width="3.2" height="11" fill="${c.mid}"/>
      <rect x="22.8" y="20" width="3.2" height="11" fill="${c.mid}"/>
      <rect x="7" y="22" width="1" height="7" fill="${c.lite}" opacity="0.8"/>
      <rect x="24" y="22" width="1" height="7" fill="${c.lite}" opacity="0.8"/>
      <rect x="6.5" y="30" width="2.2" height="3" fill="${c.dark}"/>
      <rect x="23.3" y="30" width="2.2" height="3" fill="${c.dark}"/>
    `
  };
}

function renderMaleHairLayers(styleId, c) {
  if (styleId === 'm-messy') {
    return {
      back: `<rect x="7" y="3.5" width="18" height="6" fill="${c.dark}"/>`,
      front: `
        <rect x="7.5" y="3" width="17" height="4.5" fill="${c.dark}"/>
        <rect x="9" y="4" width="14" height="1.5" fill="${c.mid}"/>
        <rect x="11" y="4.5" width="5" height="0.9" fill="${c.lite}" opacity="0.7"/>
        <rect x="8" y="7" width="3" height="3.2" fill="${c.dark}"/>
        <rect x="11.5" y="7" width="3.5" height="2.4" fill="${c.mid}"/>
        <rect x="15.5" y="7" width="3.5" height="2.8" fill="${c.dark}"/>
        <rect x="19.5" y="7" width="4.5" height="2.6" fill="${c.mid}"/>
        <rect x="7.5" y="7.5" width="1.5" height="4.5" fill="${c.dark}"/>
        <rect x="23" y="7.5" width="1.5" height="4.5" fill="${c.dark}"/>
      `
    };
  }

  if (styleId === 'm-spiky') {
    return {
      back: `<rect x="7.5" y="3" width="17" height="6" fill="${c.dark}"/>`,
      front: `
        <rect x="8" y="4" width="16" height="3.5" fill="${c.dark}"/>
        <!-- Energetic upward spikes -->
        <rect x="8.5" y="2" width="2.5" height="2.5" fill="${c.dark}"/>
        <rect x="12" y="1" width="3" height="3.5" fill="${c.mid}"/>
        <rect x="16" y="1.5" width="3" height="3" fill="${c.dark}"/>
        <rect x="20" y="2.2" width="3" height="2.5" fill="${c.mid}"/>
        <rect x="12.8" y="2" width="1.2" height="1.5" fill="${c.lite}"/>
        <rect x="8" y="7.5" width="2" height="3.5" fill="${c.dark}"/>
        <rect x="22" y="7.5" width="2" height="3.5" fill="${c.dark}"/>
      `
    };
  }

  if (styleId === 'm-sidepart') {
    return {
      back: `<rect x="7.5" y="3.5" width="17" height="6" fill="${c.dark}"/>`,
      front: `
        <rect x="8" y="3.2" width="16" height="4.2" fill="${c.dark}"/>
        <rect x="8.5" y="4" width="11" height="1.5" fill="${c.mid}"/>
        <rect x="19.5" y="3.8" width="1.2" height="2.5" fill="${c.lite}"/>
        <rect x="8" y="7" width="11" height="2" fill="${c.mid}"/>
        <rect x="8" y="8.5" width="4" height="1.5" fill="${c.dark}"/>
        <rect x="21.5" y="7" width="2.5" height="3.5" fill="${c.dark}"/>
        <rect x="8" y="7.5" width="1.6" height="4" fill="${c.dark}"/>
      `
    };
  }

  if (styleId === 'm-wolf') {
    return {
      back: `
        <rect x="6.5" y="4" width="19" height="15" fill="${c.dark}"/>
        <rect x="6" y="16" width="5" height="6.5" fill="${c.mid}"/>
        <rect x="21" y="16" width="5" height="6.5" fill="${c.mid}"/>
        <rect x="10" y="18" width="12" height="4" fill="${c.dark}"/>
      `,
      front: `
        <rect x="7.2" y="3" width="17.6" height="4.5" fill="${c.dark}"/>
        <rect x="9.5" y="4" width="13" height="1.5" fill="${c.mid}"/>
        <rect x="8" y="7" width="4.5" height="2.6" fill="${c.dark}"/>
        <rect x="13" y="7" width="3" height="2" fill="${c.mid}"/>
        <rect x="17" y="7" width="6.5" height="2.6" fill="${c.dark}"/>
        <rect x="6.8" y="7.5" width="1.8" height="8" fill="${c.mid}"/>
        <rect x="23.4" y="7.5" width="1.8" height="8" fill="${c.mid}"/>
      `
    };
  }

  // Default: m-classic
  return {
    back: '',
    front: `
      <rect x="8" y="3.8" width="16" height="4.2" fill="${c.dark}"/>
      <rect x="10" y="4.8" width="12" height="1.5" fill="${c.mid}"/>
      <rect x="8" y="8" width="2" height="4" fill="${c.dark}"/>
      <rect x="22" y="8" width="2" height="4" fill="${c.dark}"/>
      <rect x="10" y="8" width="3" height="1" fill="${c.dark}"/>
      <rect x="18" y="8" width="4" height="1" fill="${c.dark}"/>
    `
  };
}

function renderVoxelCharacterSVG(user, widthPx = 115, headOnly = false, overrideGear = null, animateIdle = false) {
  ensureUserAvatar(user);
  const isFemale = user.gender === 'female';
  const isHijab = isFemale && Boolean(user.hijab);
  const skinObj = SKIN_TONES.find(t => t.id === user.skinTone) || SKIN_TONES[0];
  const h = HIJAB_COLORS.find(c => c.id === user.hijabColor) || HIJAB_COLORS[0];
  const hc = HAIR_COLORS.find(c => c.id === user.hairColor) || HAIR_COLORS[0];
  const eq = overrideGear || user.equippedIds;

  let backLayer = '', frontHeadLayer = '', drapeLayer = '';

  if (isFemale && isHijab) {
    backLayer = `<rect x="6" y="3" width="20" height="4" fill="${h.shade}"/><rect x="5" y="6" width="22" height="15" fill="${h.base}"/><rect x="4" y="10" width="24" height="10" fill="${h.shade}"/>`;
    frontHeadLayer = `
      <rect x="7" y="3" width="18" height="4.5" fill="${h.base}"/><rect x="9" y="3" width="14" height="1.5" fill="${h.light}"/>
      <rect x="9" y="7.2" width="14" height="1.1" fill="${h.inner}" opacity="0.92"/>
      <rect x="5.5" y="6" width="3.5" height="14.5" fill="${h.base}"/><rect x="23" y="6" width="3.5" height="14.5" fill="${h.base}"/>
      <rect x="6.2" y="9" width="1" height="9" fill="${h.light}" opacity="0.7"/><rect x="24.8" y="9" width="1" height="9" fill="${h.light}" opacity="0.7"/>
      <rect x="8" y="18.8" width="16" height="2.4" fill="${h.base}"/><rect x="10" y="19.8" width="12" height="1.2" fill="${h.shade}"/>
      <rect x="15.2" y="19.3" width="1.6" height="1.4" fill="#FACC15"/><rect x="15.6" y="19.5" width="0.8" height="0.7" fill="#FEF08A"/>
    `;
    drapeLayer = `
      <rect x="6" y="20" width="20" height="5" fill="${h.base}"/><rect x="8" y="24" width="16" height="4" fill="${h.base}"/>
      <rect x="10" y="27" width="12" height="2.5" fill="${h.shade}"/><rect x="12" y="29" width="8" height="1.5" fill="${h.shade}"/>
      <rect x="9" y="21" width="1.2" height="5" fill="${h.light}" opacity="0.6"/><rect x="21.8" y="21" width="1.2" height="5" fill="${h.light}" opacity="0.6"/>
      <rect x="14" y="21.5" width="4" height="1" fill="${h.light}" opacity="0.5"/>
    `;
  } else if (isFemale) {
    const fStyle = FEMALE_HAIRSTYLES.some(s => s.id === user.hairStyle) ? user.hairStyle : 'f-long';
    const layers = renderFemaleHairLayers(fStyle, hc, eq);
    backLayer = layers.back; frontHeadLayer = layers.front; drapeLayer = layers.drape;
  } else {
    const mStyle = MALE_HAIRSTYLES.some(s => s.id === user.hairStyle) ? user.hairStyle : 'm-classic';
    const layers = renderMaleHairLayers(mStyle, hc);
    backLayer = layers.back; frontHeadLayer = layers.front;
  }

  // Kaoruko Waguri-inspired gentle, warm sparkling anime face for Female
  const femaleFaceFeatures = `
    <!-- Soft gentle eyebrows -->
    <rect x="9.8" y="9.7" width="3.8" height="0.7" fill="${hc.mid}" opacity="0.85"/>
    <rect x="18.4" y="9.7" width="3.8" height="0.7" fill="${hc.mid}" opacity="0.85"/>
    <!-- Left Expressive Sparkling Eye -->
    <rect x="9.6" y="11.1" width="4.2" height="3.1" fill="#FFFFFF"/>
    <rect x="10.4" y="11.2" width="3.0" height="2.9" fill="#3E2723"/>
    <rect x="10.6" y="12.7" width="2.6" height="1.3" fill="#795548"/>
    <rect x="11.3" y="11.8" width="1.3" height="1.3" fill="#1A0F0A"/>
    <rect x="10.7" y="11.4" width="1.0" height="1.0" fill="#FFFFFF"/>
    <rect x="12.5" y="13.2" width="0.6" height="0.6" fill="#FFFFFF" opacity="0.9"/>
    <rect x="9.3" y="10.8" width="4.7" height="0.7" fill="#1E1410"/>
    <rect x="9.0" y="11.3" width="0.7" height="0.7" fill="#1E1410"/>
    <!-- Right Expressive Sparkling Eye -->
    <rect x="18.2" y="11.1" width="4.2" height="3.1" fill="#FFFFFF"/>
    <rect x="18.6" y="11.2" width="3.0" height="2.9" fill="#3E2723"/>
    <rect x="18.8" y="12.7" width="2.6" height="1.3" fill="#795548"/>
    <rect x="19.4" y="11.8" width="1.3" height="1.3" fill="#1A0F0A"/>
    <rect x="20.3" y="11.4" width="1.0" height="1.0" fill="#FFFFFF"/>
    <rect x="18.9" y="13.2" width="0.6" height="0.6" fill="#FFFFFF" opacity="0.9"/>
    <rect x="18.0" y="10.8" width="4.7" height="0.7" fill="#1E1410"/>
    <rect x="22.3" y="11.3" width="0.7" height="0.7" fill="#1E1410"/>
    <!-- Warm rosy cheek blush -->
    <rect x="9.1" y="14.7" width="2.7" height="1.1" fill="#FB7185" opacity="0.42"/>
    <rect x="20.2" y="14.7" width="2.7" height="1.1" fill="#FB7185" opacity="0.42"/>
    <!-- Delicate nose & sweet gentle smile -->
    <rect x="15.5" y="14.4" width="1.0" height="0.8" fill="${skinObj.shadow}" opacity="0.7"/>
    <rect x="14.3" y="16.5" width="3.4" height="0.9" fill="#F43F5E"/>
    <rect x="13.8" y="16.1" width="0.7" height="0.6" fill="#F43F5E" opacity="0.85"/>
    <rect x="17.5" y="16.1" width="0.7" height="0.6" fill="#F43F5E" opacity="0.85"/>
    <rect x="14.9" y="16.8" width="2.2" height="0.5" fill="#FDA4AF"/>
  `;

  const maleFaceFeatures = `
    <rect x="10" y="10.2" width="4" height="0.9" fill="${hc.dark}"/>
    <rect x="18" y="10.2" width="4" height="0.9" fill="${hc.dark}"/>
    <rect x="10" y="11.8" width="4" height="2.4" fill="#FFFFFF"/>
    <rect x="11.6" y="11.8" width="2.4" height="2.4" fill="#4338CA"/>
    <rect x="12.2" y="12.4" width="1.2" height="1.2" fill="#0F172A"/>
    <rect x="11.8" y="12" width="0.8" height="0.8" fill="#FFFFFF"/>
    <rect x="18" y="11.8" width="4" height="2.4" fill="#FFFFFF"/>
    <rect x="18" y="11.8" width="2.4" height="2.4" fill="#4338CA"/>
    <rect x="18.6" y="12.4" width="1.2" height="1.2" fill="#0F172A"/>
    <rect x="19.4" y="12" width="0.8" height="0.8" fill="#FFFFFF"/>
    <rect x="15" y="14" width="2" height="1.5" fill="${skinObj.shadow}"/>
    <rect x="13.5" y="16.5" width="5" height="1.2" fill="${skinObj.deep}"/>
  `;

  const faceLayer = `
    <rect x="13" y="19" width="6" height="2" fill="${skinObj.deep}"/>
    <rect x="8" y="4" width="16" height="16" fill="${skinObj.base}"/>
    <rect x="8" y="18.5" width="16" height="1.5" fill="${skinObj.shadow}"/>
    <rect x="8" y="4" width="1" height="16" fill="${skinObj.shadow}" opacity="0.45"/>
    ${isFemale ? femaleFaceFeatures : maleFaceFeatures}
    ${frontHeadLayer}
    ${renderAccessory32(eq.accessories)}
  `;

  if (headOnly) {
    return `<svg viewBox="0 0 32 24" width="${widthPx}" height="${widthPx}" class="pixel-art rounded-xl bg-purple-200/80 p-0.5 shadow-inner shrink-0">${backLayer}${faceLayer}</svg>`;
  }

  return `
    <svg viewBox="0 0 32 66" width="${widthPx}" height="${Math.round(widthPx * 2)}" class="pixel-art drop-shadow-xl mx-auto ${animateIdle ? 'voxel-idle' : ''}">
      <ellipse cx="16" cy="64.5" rx="9" ry="1.5" fill="#1E1B4B" opacity="0.22"/>
      ${backLayer}
      ${renderLegs32(eq.pants)}
      ${renderTorso32(eq.clothes, isFemale, skinObj)}
      ${drapeLayer}
      ${faceLayer}
    </svg>
  `;
}

function getItemObj(cat, id) {
  return (shopCatalog[cat] || []).find(i => i.id === id) || shopCatalog[cat][0];
}

function renderTorso32(clothesId, isFemale, skinObj) {
  const item = getItemObj('Clothes', clothesId);
  const lx = isFemale ? 3 : 2, lw = isFemale ? 5 : 6, rx = 24, rw = isFemale ? 5 : 6;
  let chest = '';

  if (item.style === 'varsity') {
    chest = `<rect x="8" y="20" width="16" height="22" fill="${item.main}"/><rect x="14" y="20" width="4" height="22" fill="${item.sec}"/><rect x="15" y="23" width="2" height="2" fill="${item.trim}"/><rect x="15" y="28" width="2" height="2" fill="${item.trim}"/><rect x="15" y="33" width="2" height="2" fill="${item.trim}"/><rect x="8" y="39" width="16" height="3" fill="${item.trim}"/><rect x="10" y="24" width="3" height="4" fill="${item.trim}"/>`;
  } else if (item.style === 'hoodie') {
    chest = `<rect x="8" y="20" width="16" height="22" fill="${item.main}"/><rect x="10" y="20" width="12" height="3" fill="${item.sec}"/><rect x="13" y="23" width="1" height="7" fill="${item.trim}"/><rect x="18" y="23" width="1" height="7" fill="${item.trim}"/><rect x="10" y="33" width="12" height="6" fill="${item.sec}"/><rect x="8" y="40" width="16" height="2" fill="${item.trim}"/>`;
  } else if (item.style === 'coat') {
    chest = `<rect x="8" y="20" width="16" height="22" fill="${item.main}"/><rect x="14" y="20" width="4" height="20" fill="#FFFFFF"/><rect x="15" y="21" width="2" height="11" fill="${item.trim}"/><rect x="12" y="20" width="2" height="12" fill="${item.sec}"/><rect x="18" y="20" width="2" height="12" fill="${item.sec}"/><rect x="9" y="33" width="4" height="5" fill="${item.sec}"/><rect x="19" y="33" width="4" height="5" fill="${item.sec}"/>`;
  } else if (item.style === 'armor') {
    chest = `<rect x="8" y="20" width="16" height="22" fill="${item.sec}"/><rect x="9" y="21" width="14" height="10" fill="${item.main}"/><rect x="11" y="23" width="10" height="4" fill="${item.trim}"/><rect x="10" y="32" width="12" height="7" fill="${item.main}"/><rect x="14" y="33" width="4" height="5" fill="${item.trim}"/>`;
  } else if (item.style === 'kurung') {
    chest = `<rect x="7.5" y="20" width="17" height="23" fill="${item.main}"/><rect x="13" y="20" width="6" height="2.5" fill="${item.sec}"/><rect x="15" y="22.5" width="2" height="4" fill="${item.trim}"/><rect x="8" y="38.5" width="16" height="2" fill="${item.trim}"/><rect x="7.5" y="41" width="17" height="2" fill="${item.sec}"/>`;
  } else if (item.style === 'cardigan') {
    chest = `<rect x="8" y="20" width="16" height="22" fill="${item.main}"/><rect x="13" y="20" width="6" height="22" fill="${item.sec}"/><rect x="11.5" y="20" width="1.5" height="22" fill="${item.trim}" opacity="0.65"/><rect x="19" y="20" width="1.5" height="22" fill="${item.trim}" opacity="0.65"/><rect x="9" y="34" width="3" height="4" fill="${item.trim}" opacity="0.45"/><rect x="20" y="34" width="3" height="4" fill="${item.trim}" opacity="0.45"/>`;
  } else if (item.style === 'kebaya') {
    chest = `<rect x="8" y="20" width="16" height="22" fill="${item.main}"/><rect x="12" y="20" width="8" height="3" fill="${item.sec}"/><rect x="14" y="23" width="4" height="19" fill="${item.sec}"/><rect x="15" y="24" width="2" height="2" fill="${item.trim}"/><rect x="15" y="29" width="2" height="2" fill="${item.trim}"/><rect x="15" y="34" width="2" height="2" fill="${item.trim}"/><rect x="8" y="40" width="16" height="2" fill="${item.trim}"/>`;
  } else if (item.style === 'blouse') {
    chest = `<rect x="8" y="20" width="16" height="22" fill="${item.main}"/><rect x="11" y="20" width="10" height="2.5" fill="${item.sec}"/><rect x="14" y="22" width="4" height="2" fill="${item.trim}"/><rect x="13" y="23" width="2" height="3" fill="${item.trim}"/><rect x="17" y="23" width="2" height="3" fill="${item.trim}"/><rect x="15.5" y="26" width="1" height="14" fill="${item.sec}"/>`;
  } else if (item.style === 'sweater') {
    chest = `<rect x="8" y="20" width="16" height="22" fill="${item.main}"/><rect x="10" y="20" width="12" height="2.5" fill="${item.sec}"/><rect x="8" y="26" width="16" height="2" fill="${item.trim}"/><rect x="8" y="31" width="16" height="1.5" fill="${item.sec}" opacity="0.5"/><rect x="8" y="39" width="16" height="3" fill="${item.sec}"/>`;
  } else {
    chest = `<rect x="8" y="20" width="16" height="22" fill="${item.main}"/><rect x="12" y="20" width="8" height="3" fill="${item.trim}"/><rect x="15" y="23" width="2" height="16" fill="${item.trim}"/><rect x="8" y="39" width="16" height="3" fill="${item.sec}"/>`;
  }

  const sl = item.style === 'varsity' ? item.sec : item.main;
  return `${chest}<rect x="8" y="20" width="1" height="22" fill="#000000" opacity="0.14"/><rect x="23" y="20" width="1" height="22" fill="#000000" opacity="0.18"/><rect x="${lx}" y="20" width="${lw}" height="16" fill="${sl}"/><rect x="${lx}" y="34" width="${lw}" height="2" fill="${item.trim}"/><rect x="${lx}" y="36" width="${lw}" height="6" fill="${skinObj.base}"/><rect x="${lx}" y="40" width="${lw}" height="2" fill="${skinObj.shadow}"/><rect x="${rx}" y="20" width="${rw}" height="16" fill="${sl}"/><rect x="${rx}" y="34" width="${rw}" height="2" fill="${item.trim}"/><rect x="${rx}" y="36" width="${rw}" height="6" fill="${skinObj.base}"/><rect x="${rx}" y="40" width="${rw}" height="2" fill="${skinObj.shadow}"/>`;
}

function renderLegs32(pantsId) {
  const p = getItemObj('Pants', pantsId);

  if (p.style === 'kain') {
    return `
      <rect x="8" y="42" width="16" height="2.5" fill="${p.belt}"/>
      <rect x="7.5" y="44.5" width="17" height="15.5" fill="${p.main}"/>
      <rect x="16" y="44.5" width="3" height="15.5" fill="${p.shade}" opacity="0.7"/>
      <rect x="7.5" y="56.5" width="17" height="2" fill="${p.belt}"/>
      <rect x="9" y="60" width="6.5" height="2.5" fill="${p.shoe}"/><rect x="16.5" y="60" width="6.5" height="2.5" fill="${p.shoe}"/>
      <rect x="9" y="62.5" width="6.5" height="1.5" fill="${p.sole}"/><rect x="16.5" y="62.5" width="6.5" height="1.5" fill="${p.sole}"/>
    `;
  }

  if (p.style === 'maxi') {
    return `
      <rect x="8" y="42" width="16" height="2.5" fill="${p.belt}"/>
      <rect x="7" y="44.5" width="18" height="15.5" fill="${p.main}"/>
      <rect x="10" y="44.5" width="1.5" height="15.5" fill="${p.shade}" opacity="0.45"/>
      <rect x="15.2" y="44.5" width="1.6" height="15.5" fill="${p.shade}" opacity="0.45"/>
      <rect x="20.5" y="44.5" width="1.5" height="15.5" fill="${p.shade}" opacity="0.45"/>
      <rect x="9" y="60" width="6.5" height="2.5" fill="${p.shoe}"/><rect x="16.5" y="60" width="6.5" height="2.5" fill="${p.shoe}"/>
      <rect x="9" y="62.5" width="6.5" height="1.5" fill="${p.sole}"/><rect x="16.5" y="62.5" width="6.5" height="1.5" fill="${p.sole}"/>
    `;
  }

  if (p.style === 'skirt') {
    return `
      <rect x="8" y="42" width="16" height="2.5" fill="${p.belt}"/>
      <rect x="7" y="44.5" width="18" height="10.5" fill="${p.main}"/>
      <rect x="10" y="44.5" width="1.5" height="10.5" fill="${p.shade}"/>
      <rect x="15.2" y="44.5" width="1.6" height="10.5" fill="${p.shade}"/>
      <rect x="20.5" y="44.5" width="1.5" height="10.5" fill="${p.shade}"/>
      <rect x="9.5" y="55" width="5.5" height="4.5" fill="#F1F5F9"/><rect x="17" y="55" width="5.5" height="4.5" fill="#F1F5F9"/>
      <rect x="9" y="59.5" width="6.5" height="2.5" fill="${p.shoe}"/><rect x="16.5" y="59.5" width="6.5" height="2.5" fill="${p.shoe}"/>
      <rect x="9" y="62" width="6.5" height="2" fill="${p.sole}"/><rect x="16.5" y="62" width="6.5" height="2" fill="${p.sole}"/>
    `;
  }

  if (p.style === 'palazzo') {
    return `
      <rect x="8" y="42" width="16" height="2.5" fill="${p.belt}"/><rect x="14.5" y="42" width="3" height="2.5" fill="#FACC15"/>
      <rect x="7" y="44.5" width="8.5" height="15.5" fill="${p.main}"/><rect x="16.5" y="44.5" width="8.5" height="15.5" fill="${p.main}"/>
      <rect x="15.2" y="44.5" width="1.6" height="15.5" fill="${p.shade}"/>
      <rect x="8.5" y="60" width="6.5" height="2.5" fill="${p.shoe}"/><rect x="17" y="60" width="6.5" height="2.5" fill="${p.shoe}"/>
      <rect x="8.5" y="62.5" width="6.5" height="1.5" fill="${p.sole}"/><rect x="17" y="62.5" width="6.5" height="1.5" fill="${p.sole}"/>
    `;
  }

  const extra = p.style === 'cargo' ? `<rect x="8" y="49" width="3" height="6" fill="${p.shade}"/><rect x="21" y="49" width="3" height="6" fill="${p.shade}"/>`
    : p.style === 'track' ? `<rect x="8" y="44" width="2" height="15" fill="${p.belt}"/><rect x="22" y="44" width="2" height="15" fill="${p.belt}"/>`
    : p.style === 'greaves' ? `<rect x="9" y="48" width="6" height="5" fill="${p.belt}" opacity="0.85"/><rect x="17" y="48" width="6" height="5" fill="${p.belt}" opacity="0.85"/>` : '';
  return `<rect x="8" y="42" width="16" height="3" fill="${p.belt}"/><rect x="14" y="42" width="4" height="3" fill="#FACC15"/><rect x="8" y="45" width="8" height="14" fill="${p.main}"/><rect x="16" y="45" width="8" height="14" fill="${p.main}"/><rect x="15" y="45" width="2" height="14" fill="${p.shade}"/>${extra}<rect x="8" y="59" width="8" height="3" fill="${p.shoe}"/><rect x="16" y="59" width="8" height="3" fill="${p.shoe}"/><rect x="10" y="59" width="4" height="1" fill="#FFFFFF" opacity="0.7"/><rect x="18" y="59" width="4" height="1" fill="#FFFFFF" opacity="0.7"/><rect x="8" y="62" width="8" height="2" fill="${p.sole}"/><rect x="16" y="62" width="8" height="2" fill="${p.sole}"/>`;
}

function renderAccessory32(accId) {
  const map = {
    'acc-2': `<rect x="8" y="0" width="16" height="5" fill="#FACC15"/><rect x="8" y="4" width="16" height="1" fill="#CA8A04"/><rect x="10" y="1" width="2" height="2" fill="#3B82F6"/><rect x="15" y="1" width="2" height="2" fill="#EF4444"/><rect x="20" y="1" width="2" height="2" fill="#22C55E"/>`,
    'acc-3': `<rect x="7" y="10" width="18" height="2" fill="#0F172A"/><rect x="8" y="11" width="7" height="4" fill="#0F172A"/><rect x="17" y="11" width="7" height="4" fill="#0F172A"/><rect x="9" y="12" width="5" height="2" fill="#38BDF8"/><rect x="18" y="12" width="5" height="2" fill="#38BDF8"/>`,
    'acc-4': `<rect x="7" y="2" width="18" height="7" fill="#14B8A6"/><rect x="9" y="3" width="14" height="4" fill="#99F6E4"/><rect x="7" y="9" width="2" height="9" fill="#0D9488"/><rect x="23" y="9" width="2" height="9" fill="#0D9488"/><rect x="15" y="9" width="2" height="4" fill="#0D9488"/>`,
    'acc-5': `<rect x="6" y="2" width="20" height="2" fill="#DC2626"/><rect x="6" y="4" width="2" height="10" fill="#DC2626"/><rect x="24" y="4" width="2" height="10" fill="#DC2626"/><rect x="4" y="10" width="4" height="6" fill="#1E293B"/><rect x="24" y="10" width="4" height="6" fill="#1E293B"/><rect x="5" y="11" width="2" height="4" fill="#FACC15"/><rect x="25" y="11" width="2" height="4" fill="#FACC15"/>`,
    'acc-6': `<rect x="4" y="2" width="24" height="2" fill="#1E1B4B"/><rect x="8" y="4" width="16" height="3" fill="#312E81"/><rect x="8" y="6" width="16" height="1" fill="#FACC15"/><rect x="25" y="4" width="2" height="8" fill="#FACC15"/>`,
    'acc-7': `<rect x="8" y="11" width="6" height="4" fill="none" stroke="#1E293B" stroke-width="1"/><rect x="18" y="11" width="6" height="4" fill="none" stroke="#1E293B" stroke-width="1"/><rect x="14" y="12" width="4" height="1" fill="#1E293B"/>`,
    'acc-8': `<rect x="12" y="0" width="8" height="2" fill="#4C1D95"/><rect x="10" y="2" width="12" height="2" fill="#5B21B6"/><rect x="5" y="4" width="22" height="2" fill="#4C1D95"/><rect x="9" y="3" width="14" height="1" fill="#FACC15"/>`,
    'acc-9': `<rect x="10" y="0" width="12" height="1.5" fill="#FEF08A"/><rect x="8" y="1" width="2" height="1.5" fill="#FACC15"/><rect x="22" y="1" width="2" height="1.5" fill="#FACC15"/><rect x="10" y="2" width="12" height="1" fill="#F59E0B"/>`
  };
  return map[accId] || '';
}

function renderVoxelCharacterSVG(user, widthPx = 115, headOnly = false, overrideGear = null, animateIdle = false) {
  ensureUserAvatar(user);
  const isFemale = user.gender === 'female';
  const isHijab = isFemale && Boolean(user.hijab);
  const skinObj = SKIN_TONES.find(t => t.id === user.skinTone) || SKIN_TONES[0];
  const h = HIJAB_COLORS.find(c => c.id === user.hijabColor) || HIJAB_COLORS[0];
  const hc = HAIR_COLORS.find(c => c.id === user.hairColor) || HAIR_COLORS[0];
  const eq = overrideGear || user.equippedIds;

  let backLayer = '', frontHeadLayer = '', drapeLayer = '';

  if (isFemale && isHijab) {
    backLayer = `<rect x="6" y="3" width="20" height="4" fill="${h.shade}"/><rect x="5" y="6" width="22" height="15" fill="${h.base}"/><rect x="4" y="10" width="24" height="10" fill="${h.shade}"/>`;
    frontHeadLayer = `
      <rect x="7" y="3" width="18" height="4.5" fill="${h.base}"/><rect x="9" y="3" width="14" height="1.5" fill="${h.light}"/>
      <rect x="9" y="7.2" width="14" height="1.1" fill="${h.inner}" opacity="0.92"/>
      <rect x="5.5" y="6" width="3.5" height="14.5" fill="${h.base}"/><rect x="23" y="6" width="3.5" height="14.5" fill="${h.base}"/>
      <rect x="6.2" y="9" width="1" height="9" fill="${h.light}" opacity="0.7"/><rect x="24.8" y="9" width="1" height="9" fill="${h.light}" opacity="0.7"/>
      <rect x="8" y="18.8" width="16" height="2.4" fill="${h.base}"/><rect x="10" y="19.8" width="12" height="1.2" fill="${h.shade}"/>
      <rect x="15.2" y="19.3" width="1.6" height="1.4" fill="#FACC15"/><rect x="15.6" y="19.5" width="0.8" height="0.7" fill="#FEF08A"/>
    `;
    drapeLayer = `
      <rect x="6" y="20" width="20" height="5" fill="${h.base}"/><rect x="8" y="24" width="16" height="4" fill="${h.base}"/>
      <rect x="10" y="27" width="12" height="2.5" fill="${h.shade}"/><rect x="12" y="29" width="8" height="1.5" fill="${h.shade}"/>
      <rect x="9" y="21" width="1.2" height="5" fill="${h.light}" opacity="0.6"/><rect x="21.8" y="21" width="1.2" height="5" fill="${h.light}" opacity="0.6"/>
      <rect x="14" y="21.5" width="4" height="1" fill="${h.light}" opacity="0.5"/>
    `;
  } else if (isFemale) {
    const fStyle = FEMALE_HAIRSTYLES.some(s => s.id === user.hairStyle) ? user.hairStyle : 'f-long';
    const layers = renderFemaleHairLayers(fStyle, hc, eq);
    backLayer = layers.back; frontHeadLayer = layers.front; drapeLayer = layers.drape;
  } else {
    const mStyle = MALE_HAIRSTYLES.some(s => s.id === user.hairStyle) ? user.hairStyle : 'm-classic';
    const layers = renderMaleHairLayers(mStyle, hc);
    backLayer = layers.back; frontHeadLayer = layers.front;
  }

  // Kaoruko Waguri-inspired gentle, warm sparkling anime face for Female
  const femaleFaceFeatures = `
    <!-- Soft gentle eyebrows -->
    <rect x="9.8" y="9.7" width="3.8" height="0.7" fill="${hc.mid}" opacity="0.85"/>
    <rect x="18.4" y="9.7" width="3.8" height="0.7" fill="${hc.mid}" opacity="0.85"/>
    <!-- Left Expressive Sparkling Eye -->
    <rect x="9.6" y="11.1" width="4.2" height="3.1" fill="#FFFFFF"/>
    <rect x="10.4" y="11.2" width="3.0" height="2.9" fill="#3E2723"/>
    <rect x="10.6" y="12.7" width="2.6" height="1.3" fill="#795548"/>
    <rect x="11.3" y="11.8" width="1.3" height="1.3" fill="#1A0F0A"/>
    <rect x="10.7" y="11.4" width="1.0" height="1.0" fill="#FFFFFF"/>
    <rect x="12.5" y="13.2" width="0.6" height="0.6" fill="#FFFFFF" opacity="0.9"/>
    <rect x="9.3" y="10.8" width="4.7" height="0.7" fill="#1E1410"/>
    <rect x="9.0" y="11.3" width="0.7" height="0.7" fill="#1E1410"/>
    <!-- Right Expressive Sparkling Eye -->
    <rect x="18.2" y="11.1" width="4.2" height="3.1" fill="#FFFFFF"/>
    <rect x="18.6" y="11.2" width="3.0" height="2.9" fill="#3E2723"/>
    <rect x="18.8" y="12.7" width="2.6" height="1.3" fill="#795548"/>
    <rect x="19.4" y="11.8" width="1.3" height="1.3" fill="#1A0F0A"/>
    <rect x="20.3" y="11.4" width="1.0" height="1.0" fill="#FFFFFF"/>
    <rect x="18.9" y="13.2" width="0.6" height="0.6" fill="#FFFFFF" opacity="0.9"/>
    <rect x="18.0" y="10.8" width="4.7" height="0.7" fill="#1E1410"/>
    <rect x="22.3" y="11.3" width="0.7" height="0.7" fill="#1E1410"/>
    <!-- Warm rosy cheek blush -->
    <rect x="9.1" y="14.7" width="2.7" height="1.1" fill="#FB7185" opacity="0.42"/>
    <rect x="20.2" y="14.7" width="2.7" height="1.1" fill="#FB7185" opacity="0.42"/>
    <!-- Delicate nose & sweet gentle smile -->
    <rect x="15.5" y="14.4" width="1.0" height="0.8" fill="${skinObj.shadow}" opacity="0.7"/>
    <rect x="14.3" y="16.5" width="3.4" height="0.9" fill="#F43F5E"/>
    <rect x="13.8" y="16.1" width="0.7" height="0.6" fill="#F43F5E" opacity="0.85"/>
    <rect x="17.5" y="16.1" width="0.7" height="0.6" fill="#F43F5E" opacity="0.85"/>
    <rect x="14.9" y="16.8" width="2.2" height="0.5" fill="#FDA4AF"/>
  `;

  const maleFaceFeatures = `
    <rect x="10" y="10.2" width="4" height="0.9" fill="${hc.dark}"/>
    <rect x="18" y="10.2" width="4" height="0.9" fill="${hc.dark}"/>
    <rect x="10" y="11.8" width="4" height="2.4" fill="#FFFFFF"/>
    <rect x="11.6" y="11.8" width="2.4" height="2.4" fill="#4338CA"/>
    <rect x="12.2" y="12.4" width="1.2" height="1.2" fill="#0F172A"/>
    <rect x="11.8" y="12" width="0.8" height="0.8" fill="#FFFFFF"/>
    <rect x="18" y="11.8" width="4" height="2.4" fill="#FFFFFF"/>
    <rect x="18" y="11.8" width="2.4" height="2.4" fill="#4338CA"/>
    <rect x="18.6" y="12.4" width="1.2" height="1.2" fill="#0F172A"/>
    <rect x="19.4" y="12" width="0.8" height="0.8" fill="#FFFFFF"/>
    <rect x="15" y="14" width="2" height="1.5" fill="${skinObj.shadow}"/>
    <rect x="13.5" y="16.5" width="5" height="1.2" fill="${skinObj.deep}"/>
  `;

  const faceLayer = `
    <rect x="13" y="19" width="6" height="2" fill="${skinObj.deep}"/>
    <rect x="8" y="4" width="16" height="16" fill="${skinObj.base}"/>
    <rect x="8" y="18.5" width="16" height="1.5" fill="${skinObj.shadow}"/>
    <rect x="8" y="4" width="1" height="16" fill="${skinObj.shadow}" opacity="0.45"/>
    ${isFemale ? femaleFaceFeatures : maleFaceFeatures}
    ${frontHeadLayer}
    ${renderAccessory32(eq.accessories)}
  `;

  if (headOnly) {
    return `<svg viewBox="0 0 32 24" width="${widthPx}" height="${widthPx}" class="pixel-art rounded-xl bg-purple-200/80 p-0.5 shadow-inner shrink-0">${backLayer}${faceLayer}</svg>`;
  }

  return `
    <svg viewBox="0 0 32 66" width="${widthPx}" height="${Math.round(widthPx * 2)}" class="pixel-art drop-shadow-xl mx-auto ${animateIdle ? 'voxel-idle' : ''}">
      <ellipse cx="16" cy="64.5" rx="9" ry="1.5" fill="#1E1B4B" opacity="0.22"/>
      ${backLayer}
      ${renderLegs32(eq.pants)}
      ${renderTorso32(eq.clothes, isFemale, skinObj)}
      ${drapeLayer}
      ${faceLayer}
    </svg>
  `;
}

function renderItemThumbnailSVG(cat, id) {
  const item = getItemObj(cat, id);
  if (cat === 'Clothes') return `<svg viewBox="2 19 28 24" width="54" height="46" class="pixel-art mx-auto">${renderTorso32(id, item.gender === 'female', SKIN_TONES[0])}</svg>`;
  if (cat === 'Pants') return `<svg viewBox="6 41 20 24" width="46" height="50" class="pixel-art mx-auto">${renderLegs32(id)}</svg>`;
  if (id === 'acc-1') return `<svg viewBox="6 3 20 14" width="46" height="38" class="pixel-art mx-auto"><rect x="8" y="4" width="16" height="4" fill="#27170E"/><rect x="8" y="8" width="16" height="8" fill="#F5CBA7"/></svg>`;
  return `<svg viewBox="3 0 26 18" width="52" height="40" class="pixel-art mx-auto"><rect x="8" y="4" width="16" height="13" fill="#CBD5E1" opacity="0.45"/>${renderAccessory32(id)}</svg>`;
}

/* =========================================================
   4. TWO-COLUMN PDF READER, STUDY GUIDE & QUIZ AI ENGINE
   ========================================================= */
function escapeHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function parseCleanJson(rawStr) {
  if (!rawStr) return null;
  const cleaned = rawStr.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
  try { return JSON.parse(cleaned); } catch (_) {}
  const fb = cleaned.indexOf('{'), fbr = cleaned.indexOf('[');
  if (fbr !== -1 && (fb === -1 || fbr < fb)) {
    const m = cleaned.match(/\[[\s\S]*\]/);
    if (m) { try { return JSON.parse(m[0]); } catch (_) {} }
  }
  const m2 = cleaned.match(/\{[\s\S]*\}/);
  if (m2) { try { return JSON.parse(m2[0]); } catch (_) {} }
  return null;
}

const INVALID_CONCEPT_WORDS = new Set([
  'and','or','but','nor','so','yet','for','the','a','an','in','on','at','to','from','by','with','into','of','as',
  'is','are','was','were','be','been','being','also','that','which','who','this','these','those','it','its','they',
  'their','them','then','than','when','where','while','how','why','what','if','any','if any','both','each','other',
  'such','only','own','same','very','can','will','just','should','now','translates','reads','takes','generates',
  'converts','produces','executes','written','equivalent','program','language','line by line','source','target','input','output','error','messages'
]);

function stripListPrefix(s) {
  return String(s || '').replace(/^\s*(?:[\u2022\u25CF\u25AA\u25E6\-\*•–—>]+|\(?\d{1,2}\)?[.)]|\(?[a-zA-Z]\)[.)]?|\(?[ivxIVX]{1,4}\)[.)]?)\s+/g, '').trim();
}

function isValidAcademicTerm(termStr, mat) {
  const clean = stripListPrefix(termStr).replace(/[:.,;!?]+$/, '').trim();
  if (!clean || clean.length < 3 || clean.length > 42) return false;
  const low = clean.toLowerCase();
  if (INVALID_CONCEPT_WORDS.has(low)) return false;
  const words = clean.split(/\s+/);
  if (words.length > 5) return false;
  if (INVALID_CONCEPT_WORDS.has(words[0].toLowerCase()) || INVALID_CONCEPT_WORDS.has(words[words.length - 1].toLowerCase())) return false;
  if (!/^[A-Z]/.test(clean)) return false;
  if (/\b(is|are|was|were|reads|translates|takes|generates|converts|written|into|because|should)\b/i.test(clean)) return false;
  if (mat && (low === String(mat.title || '').toLowerCase() || low === String(mat.subject || '').toLowerCase())) return false;
  if (/^(topic|slide|page|chapter|section|lecture|figure|table|example)\s*\d*$/i.test(clean)) return false;
  return true;
}

function isCodeOrDiagramArtifact(line) {
  const s = String(line || '').trim();
  if (!s) return true;
  if (/^(\(if any\)|if any|error messages?|source program|target program|object program|machine code|assembly code|input|output|line by line\.?|translator)$/i.test(s)) return true;
  if (/\b(Source Program|Target Program|Error Messages|\(If any\))\b/i.test(s) && !/\b(is a|reads|translates|takes|converts|executes|means|refers)\b/i.test(s)) return true;
  if (/(void\s+main\s*\(|int\s+main\s*\(|printf\s*\(|scanf\s*\(|#include\s*<|System\.out\.|public\s+static\s+void|int\s+[a-z]\s*=\s*\d+)/i.test(s)) return true;
  if (/^[{}();,\s]+$/.test(s)) return true;
  return false;
}

function isTopicOrSlideBoilerplate(line, mat) {
  const s = String(line || '').trim();
  if (!s || s.length < 3 || isCodeOrDiagramArtifact(s)) return true;
  const clean = stripListPrefix(s);
  if (!clean) return true;
  const low = clean.toLowerCase();
  if (mat && (low === String(mat.title || '').trim().toLowerCase() || low === String(mat.subject || '').trim().toLowerCase())) return true;
  if (/^(topic|lecture|chapter|week|module|unit|part|slide|page|section)\s*\d+\s*[:\-–.]?\s*$/i.test(clean)) return true;
  if (/^[a-z]{3}\s?\d{3}\b/i.test(clean) && clean.split(/\s+/).length <= 7 && !/[.!?]$/.test(clean)) return true;
  if (/^(outline|agenda|table of contents|contents|course outline|overview|introduction|summary|conclusion|references|bibliography|thank you|thanks|q\s*&\s*a|questions\??|any questions\??|learning outcomes?|learning objectives?|universiti sains malaysia|school of computer sciences)$/i.test(clean)) return true;
  if (/^(page|slide)\s*\d+(\s*of\s*\d+)?$/i.test(clean) || /^\d+$/.test(clean)) return true;
  return false;
}

function scrubInlineDiagramNoise(text) {
  return String(text || '')
    .replace(/\(If any\)/gi, ' ')
    .replace(/void\s+main\s*\(\s*\)\s*\{?[^.!?]*printf\s*\([^)]*\)\s*;?\s*\}?/gi, ' ')
    .replace(/\bint\s+[a-z]\s*=\s*\d+\s*(?:,\s*[a-z]\s*=\s*\d+\s*)*(?:,\s*[a-z]\s*)?;\s*[a-z]\s*=\s*[a-z]\s*[+\-*/]\s*[a-z]\s*;/gi, ' ')
    .replace(/\b(?:Source Program|Target Program|Error Messages|Translator)\b(?:\s+\b(?:Source Program|Target Program|Error Messages|Translator|Compiler|Interpreter|Assembler)\b)+/gi, ' ')
    .replace(/\b(?:Source Program|Target Program|Error Messages)\b\s*$/gi, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function isTruncatedOrSpliced(str) {
  const s = String(str || '').trim();
  if (!s || s.length < 18) return true;
  if (/\b(a|an|the|as|at|in|on|of|to|for|by|with|into|from|and|or|but|that|which|is|are|be)\s*[.!?]?$/i.test(s)) return true;
  if (/[a-z]\s+(It|This|They|He|She|We)\s+(is|are|translates|scans|reads|takes|converts|generates|executes|produces|does)\b/.test(s)) return true;
  return false;
}

function extractSubjectFromHeading(heading) {
  const clean = stripListPrefix(heading).replace(/[:\-–.]+$/, '').trim();
  const ofMatch = clean.match(/^(?:properties|characteristics|features|advantages|disadvantages|benefits|requirements|types|phases|stages|functions|roles|uses|goals|objectives)\s+of\s+(?:a|an|the)?\s*(.+)$/i);
  return (ofMatch && ofMatch[1].trim().length >= 3) ? ofMatch[1].trim() : clean;
}

function isSlideHeadingLine(line, mat) {
  if (isTopicOrSlideBoilerplate(line, mat)) return false;
  const clean = stripListPrefix(line).replace(/:$/, '').trim();
  const words = clean.split(/\s+/);
  const hasVerb = /\b(is|are|was|were|should|must|can|will|reads|translates|takes|generates|converts|produces|executes|allows|enables|helps|means|refers)\b/i.test(clean);
  return words.length >= 1 && words.length <= 7 && /^[A-Z]/.test(clean) && !hasVerb && !/[.!?]$/.test(clean);
}

function isSelfContainedSentence(str, mat) {
  const s = String(str || '').trim();
  if (s.length < 22 || s.length > 380 || isTopicOrSlideBoilerplate(s, mat) || isTruncatedOrSpliced(s)) return false;
  if (/^\d+[.)]\s+/.test(s) || /^[a-zA-Z][.)]\s+/.test(s)) return false;
  if (/^(and|or|but|nor|so|yet|into|from|to|with|by|because|which|that)\b/i.test(s)) return false;
  if (/^(It|This|They|These|Those|Such)\s+(is|are|was|were|should|must|can|will|may|has|have|does|do)\b/i.test(s)) return false;
  if (!/^[A-Z0-9"]/.test(s)) return false;
  return /\b(is|are|was|were|should|must|can|will|reads|translates|takes|generates|converts|executes|produces|processes|means|refers|allows|enables|uses|provides|computes|calculates|represents|consists|requires|performs|helps|supports|maintains|scans)\b/i.test(s) && s.split(/\s+/).length >= 5;
}

function parseContextAwareSlideStructure(rawLines, mat) {
  const groupedSections = [];
  let currentSec = { heading: '', subject: '', points: [] };

  const pushResolvedPoint = (rawPt) => {
    let pt = stripListPrefix(scrubInlineDiagramNoise(rawPt));
    if (!pt || pt.length < 14 || isTopicOrSlideBoilerplate(pt, mat)) return;

    if (currentSec.subject && /^(It|This|They|These|Those)\b/.test(pt)) {
      const isPlural = /^(They|These|Those)\b/.test(pt);
      pt = pt.replace(/^(It|This|They|These|Those)\b/, currentSec.subject);
      if (isPlural && !currentSec.subject.endsWith('s')) pt = pt.replace(new RegExp(`^${currentSec.subject}\\s+are\\b`), `${currentSec.subject} is`);
    }

    if (currentSec.points.length > 0) {
      const prev = currentSec.points[currentSec.points.length - 1];
      const prevEndsSent = /[.!?]$/.test(prev);
      const curContinues = /^(and|or|but|to|into|from|with|by|for|in|on|of|as|that|which|who|where|when|while|because|line\s+by\s+line)\b/i.test(pt) || /^[a-z]/.test(pt);
      if (!prevEndsSent && curContinues) {
        currentSec.points[currentSec.points.length - 1] = `${prev} ${pt}`.replace(/\s{2,}/g, ' ').trim();
        return;
      }
    }
    currentSec.points.push(/[.!?]$/.test(pt) ? pt : pt + '.');
  };

  for (const line of rawLines) {
    const cleaned = scrubInlineDiagramNoise(line);
    if (!cleaned || isTopicOrSlideBoilerplate(cleaned, mat)) continue;
    if (isSlideHeadingLine(cleaned, mat)) {
      if (currentSec.points.length > 0) groupedSections.push(currentSec);
      const cleanH = stripListPrefix(cleaned).replace(/:$/, '').trim();
      currentSec = { heading: cleanH, subject: extractSubjectFromHeading(cleanH), points: [] };
    } else {
      const subjMatch = stripListPrefix(cleaned).match(/^(?:A|An|The)?\s*([A-Z][a-zA-Z0-9\s-]{2,26}?)\s+(?:is|are|refers to|means|translates|takes|reads)\b/);
      if (subjMatch && isValidAcademicTerm(subjMatch[1], mat) && !currentSec.subject) currentSec.subject = subjMatch[1].trim();
      pushResolvedPoint(cleaned);
    }
  }
  if (currentSec.points.length > 0) groupedSections.push(currentSec);

  const allResolvedSentences = groupedSections.flatMap(g => g.points).filter(s => isSelfContainedSentence(s, mat));
  return {
    groupedSections,
    sentences: allResolvedSentences,
    prose: groupedSections.map(g => (g.heading ? `## ${g.heading}\n` : '') + g.points.join('\n')).join('\n\n')
  };
}

async function extractSpatialDocumentData(blob, fileName, mime, mat) {
  if (!blob) return { groupedSections: [], sentences: [], prose: mat?.title || '' };
  try {
    const low = (fileName || '').toLowerCase();
    let rawLines = [];
    if ((mime === 'application/pdf' || low.endsWith('.pdf')) && window.pdfjsLib) {
      const pdf = await pdfjsLib.getDocument({ data: await blob.arrayBuffer() }).promise;
      const maxP = Math.min(pdf.numPages, 30);

      const buildLines = (items) => {
        const sorted = [...items].sort((a, b) => {
          const dy = Math.round(b.transform[5]) - Math.round(a.transform[5]);
          return Math.abs(dy) > 5 ? dy : Math.round(a.transform[4]) - Math.round(b.transform[4]);
        });
        const lines = [];
        let curY = null, curXEnd = null, curLine = '';
        sorted.forEach(item => {
          const txt = String(item.str || '').trim(); if (!txt) return;
          const y = Math.round(item.transform[5]), x = Math.round(item.transform[4]);
          if (curY !== null && (Math.abs(y - curY) > 6 || (curXEnd !== null && x - curXEnd > 75))) {
            if (curLine.trim()) lines.push(curLine.trim());
            curLine = txt;
          } else curLine += (curLine ? ' ' : '') + txt;
          curY = y; curXEnd = x + (item.width || txt.length * 5);
        });
        if (curLine.trim()) lines.push(curLine.trim());
        return lines;
      };

      const pageLinesArr = await Promise.all(Array.from({ length: maxP }, async (_, idx) => {
        const page = await pdf.getPage(idx + 1);
        const vp = page.getViewport({ scale: 1 });
        const content = await page.getTextContent();
        const items = content.items.filter(it => String(it.str || '').trim().length > 0);
        const midX = vp.width * 0.48;
        const leftItems = items.filter(it => it.transform[4] < midX - 10);
        const rightItems = items.filter(it => it.transform[4] >= midX - 10);
        const sharedRows = leftItems.filter(l => rightItems.some(r => Math.abs(l.transform[5] - r.transform[5]) <= 6)).length;
        if (leftItems.length >= 4 && rightItems.length >= 4 && sharedRows >= 3) {
          return [...buildLines(leftItems), ...buildLines(rightItems)];
        }
        return buildLines(items);
      }));
      rawLines = pageLinesArr.flat();
    } else if ((low.endsWith('.docx') || (mime && mime.includes('wordprocessingml'))) && window.mammoth) {
      rawLines = ((await mammoth.extractRawText({ arrayBuffer: await blob.arrayBuffer() })).value || '').split(/\n+/);
    } else if ((low.endsWith('.pptx') || (mime && mime.includes('presentationml'))) && window.JSZip) {
      const zip = await JSZip.loadAsync(await blob.arrayBuffer());
      const sfs = Object.keys(zip.files).filter(k => /^ppt\/slides\/slide\d+\.xml$/.test(k)).sort((a, b) => parseInt(a.match(/\d+/)[0]) - parseInt(b.match(/\d+/)[0]));
      rawLines = (await Promise.all(sfs.map(async sf => [...(await zip.files[sf].async('text')).matchAll(/<a:t>([^<]+)<\/a:t>/g)].map(m => m[1].trim())))).flat();
    } else if ((mime && mime.startsWith('text/')) || /\.(txt|md|csv|json|html|py|js|java|c|cpp)$/i.test(low)) {
      rawLines = (await blob.text()).split(/\n+/);
    }
    return parseContextAwareSlideStructure(rawLines, mat);
  } catch (e) { console.warn('Extract note:', e); }
  return { groupedSections: [], sentences: [], prose: mat?.title || '' };
}

async function getCleanMaterialData(mat) {
  if (!mat) return { groupedSections: [], sentences: [], prose: '' };
  if (ramTextCache.has(mat.fileId)) return ramTextCache.get(mat.fileId);
  const blob = await getFileBlob(mat.fileId);
  const data = await extractSpatialDocumentData(blob, mat.fileName, mat.mimeType, mat);
  ramTextCache.set(mat.fileId, data);
  return data;
}

function warmUpMaterialsInBackground(mats) {
  (mats || []).slice(0, 5).forEach(m => { if (!ramTextCache.has(m.fileId)) getCleanMaterialData(m).catch(() => {}); });
}

async function callVisionAwareAI(mat, cleanProse, promptText) {
  const parts = [];
  const blob = await getFileBlob(mat.fileId);
  if (blob && blob.size <= 4.5 * 1024 * 1024) {
    const low = (mat.fileName || '').toLowerCase();
    const isPdf = mat.mimeType === 'application/pdf' || low.endsWith('.pdf');
    const isImg = (mat.mimeType && mat.mimeType.startsWith('image/')) || /\.(png|jpg|jpeg|webp)$/i.test(low);
    if (isPdf || isImg) {
      try {
        const b64 = (await blobToDataURL(blob)).split(',')[1];
        if (b64) parts.push({ inlineData: { mimeType: isPdf ? 'application/pdf' : (mat.mimeType || 'image/png'), data: b64 } });
      } catch (_) {}
    }
  }
  parts.push({ text: promptText });

  const genCfg = { responseMimeType: 'application/json', temperature: 0.2, maxOutputTokens: 6144 };
  const urls = [AI_PROXY_URL];

  const controllers = urls.map(() => new AbortController());
  const timer = setTimeout(() => controllers.forEach(c => c.abort()), 14000);
  try {
    const winner = await Promise.any(urls.map(async (url, idx) => {
      const resp = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: controllers[idx].signal, body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: genCfg }) });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const data = await resp.json();
      const txt = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
      if (!txt) throw new Error('Empty');
      return txt;
    }));
    clearTimeout(timer); controllers.forEach(c => c.abort()); return winner;
  } catch (_) { clearTimeout(timer); return null; }
}

function extractVerifiedConceptsFromSentences(sentences, mat) {
  const concepts = [], seen = new Set();
  sentences.forEach(rawSent => {
    const s = stripListPrefix(rawSent).replace(/^([A-Z][a-zA-Z0-9\s]{2,22}?)\s+(?:A|An|The)\s+\1\s+/i, 'A $1 ').trim();
    const m = s.match(/^(?:A|An|The)?\s*([A-Z][a-zA-Z0-9\s-]{2,28}?)\s+(?:is\s+(?:also\s+)?(?:a|an|the)?\s*(?:program|translator|software|tool|system|method|process|technique|model|algorithm|phase|component|representation|code)\s*(?:that|which)?|refers to|is defined as|means)\s+(.{15,280})$/i)
      || s.match(/^([A-Z][a-zA-Z0-9\s-]{2,25}):\s+(.{20,280})$/);
    if (m) {
      const term = m[1].replace(/^(A|An|The)\s+/i, '').trim();
      if (isValidAcademicTerm(term, mat) && !seen.has(term.toLowerCase())) {
        seen.add(term.toLowerCase());
        const cleanDef = s.replace(/^([A-Z][a-zA-Z0-9\s-]{2,25}?)\s+(?=(?:A|An|The)\s+)/i, '').trim();
        concepts.push({ name: term, sentence: /[.!?]$/.test(cleanDef) ? cleanDef : cleanDef + '.', predicate: m[2].replace(/[.!?]+$/, '').trim() });
      }
    }
  });
  return concepts;
}

function buildPracticalExamWalkthrough(name, sentence) {
  const low = (name + ' ' + sentence).toLowerCase();
  if (low.includes('compiler')) return 'Exam Scenario: When compiling C/C++ (gcc main.c), the Compiler analyzes the entire source file first, reports all compile-time errors together, and outputs a standalone executable before running.';
  if (low.includes('interpreter')) return 'Exam Scenario: When executing Python/JavaScript, the Interpreter translates and runs one statement at a time—lines before an error still execute until the faulty line halts execution.';
  if (low.includes('assembler')) return 'Exam Scenario: Converts symbolic Assembly mnemonics (MOV, ADD, JMP) directly into binary Machine Code instructions executed by the CPU.';
  if (low.includes('intermediate')) return 'Exam Scenario: Sits between the compiler Front-End (machine-independent) and Back-End (machine-dependent), allowing one front-end to target multiple CPU architectures cleanly.';
  return '';
}

function sanitizeStudyGuide(guide, mat) {
  if (!guide || typeof guide !== 'object') return null;
  const validSections = [];
  for (const sec of (guide.sections || [])) {
    const heading = stripListPrefix(sec.heading || '').replace(/^(?:section|topic|slide|page|chapter)\s*\d+\s*[:\-–.]?\s*/i, '').trim();
    if (!heading || INVALID_CONCEPT_WORDS.has(heading.toLowerCase())) continue;
    const explanation = scrubInlineDiagramNoise(sec.detailedExplanation || '');
    const howItWorks = (sec.stepByStepFlow || []).map(s => stripListPrefix(scrubInlineDiagramNoise(s))).filter(s => s.length >= 14);
    const keyPoints = (sec.keyPoints || []).map(p => stripListPrefix(scrubInlineDiagramNoise(p))).filter(p => isSelfContainedSentence(p, mat) && p.toLowerCase() !== explanation.toLowerCase());
    let workedExample = scrubInlineDiagramNoise(sec.workedExample || '');
    if (/void\s+main|printf/i.test(workedExample) || workedExample.length < 18) workedExample = buildPracticalExamWalkthrough(heading, explanation);
    if (explanation.length >= 20 || keyPoints.length || howItWorks.length) {
      validSections.push({ heading, detailedExplanation: explanation, stepByStepFlow: howItWorks, keyPoints, workedExample });
    }
  }
  if (!validSections.length) return null;
  return {
    executiveSummary: scrubInlineDiagramNoise(guide.executiveSummary || ''),
    learningObjectives: (guide.learningObjectives || []).filter(o => String(o || '').trim().length > 14),
    sections: validSections,
    comparisonTable: guide.comparisonTable?.headers?.length && guide.comparisonTable?.rows?.length ? guide.comparisonTable : null,
    terminology: (guide.terminology || []).filter(t => isValidAcademicTerm(t?.term, mat) && String(t?.definition || '').length >= 18),
    examPracticeQuestions: (guide.examPracticeQuestions || []).filter(q => q?.question && q?.modelAnswer),
    examPitfalls: (guide.examPitfalls || []).filter(p => String(p || '').trim().length > 15),
    flashcards: (guide.flashcards || []).filter(fc => fc?.question && fc?.answer)
  };
}

function buildExamReadyLocalGuide(matData, mat) {
  const grouped = matData.groupedSections || [], cleanSents = matData.sentences || [];
  const concepts = extractVerifiedConceptsFromSentences(cleanSents, mat), sections = [];

  grouped.forEach(g => {
    const cleanPts = (g.points || []).filter(p => isSelfContainedSentence(p, mat));
    if (!cleanPts.length) return;
    const h = g.heading || concepts.find(c => cleanPts[0].toLowerCase().includes(c.name.toLowerCase()))?.name || `Core Concept ${sections.length + 1}`;
    sections.push({ heading: h, detailedExplanation: cleanPts[0], stepByStepFlow: [], keyPoints: cleanPts.slice(1, 8), workedExample: buildPracticalExamWalkthrough(h, cleanPts.join(' ')) });
  });

  if (!sections.length && concepts.length) {
    concepts.forEach(c => sections.push({ heading: c.name, detailedExplanation: c.sentence, stepByStepFlow: [], keyPoints: cleanSents.filter(s => s.toLowerCase().includes(c.name.toLowerCase()) && s !== c.sentence).slice(0, 5), workedExample: buildPracticalExamWalkthrough(c.name, c.sentence) }));
  }

  const comparisonTable = concepts.length >= 2 ? {
    title: `Side-by-Side Exam Comparison (${concepts.slice(0, 4).map(c => c.name).join(' vs. ')})`,
    headers: ['Concept', 'Core Definition & Role', 'Key Exam Takeaway'],
    rows: concepts.slice(0, 5).map(c => [c.name, c.sentence, buildPracticalExamWalkthrough(c.name, c.sentence) || `Remember the exact input, mechanism, and output of ${c.name}.`])
  } : null;

  const examPracticeQuestions = [];
  if (concepts.length >= 2) {
    examPracticeQuestions.push({
      question: `Compare and contrast ${concepts[0].name} and ${concepts[1].name} in terms of mechanism, input/output, and error handling. [6 Marks]`,
      modelAnswer: `1. ${concepts[0].name}: ${concepts[0].sentence}\n2. ${concepts[1].name}: ${concepts[1].sentence}\nTip: Explicitly state how each processes input and reports errors to earn full marks.`
    });
  }
  sections.slice(0, 3).forEach(sec => examPracticeQuestions.push({
    question: `Explain ${sec.heading} and list its key properties or functions covered in the lecture. [5 Marks]`,
    modelAnswer: `${sec.detailedExplanation}\n${sec.keyPoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}`
  }));

  return {
    executiveSummary: concepts.length >= 2
      ? `This revision guide covers ${concepts.map(c => c.name).join(', ')} along with every key property, workflow, and distinction required for tests and final exams.`
      : (cleanSents.slice(0, 3).join(' ') || `Complete final exam study guide for ${mat.title}.`),
    learningObjectives: sections.slice(0, 4).map(s => `Master the definition, properties, and exam applications of ${s.heading}.`),
    sections: sections.slice(0, 10),
    comparisonTable,
    terminology: concepts.map(c => ({ term: c.name, definition: c.sentence })),
    examPracticeQuestions: examPracticeQuestions.slice(0, 4),
    examPitfalls: [
      'Never write vague one-word answers in structured questions—always include what input is taken and what output is produced.',
      'Watch for True/False exam traps that swap the properties or roles of two closely related concepts.'
    ],
    flashcards: (concepts.length ? concepts.map(c => ({ question: `Define ${c.name} and explain its role.`, answer: c.sentence })) : sections.map(s => ({ question: `What are the key points of ${s.heading}?`, answer: [s.detailedExplanation, ...s.keyPoints.slice(0, 2)].join(' ') }))).slice(0, 6)
  };
}

function renderStudyGuideHTML(guide) {
  const objHtml = (guide.learningObjectives && guide.learningObjectives.length) ? `
    <div class="pt-3 border-t border-white/15">
      <p class="lq-heading text-[10px] text-yellow-300 font-bold mb-1.5">EXAM MASTERY TARGETS</p>
      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">${guide.learningObjectives.map(o => `<li class="flex items-start gap-2 text-xs text-purple-100"><span class="text-yellow-300 font-bold">✓</span><span>${escapeHtml(o)}</span></li>`).join('')}</ul>
    </div>` : '';

  const secHtml = (guide.sections || []).map((sec, idx) => `
    <div class="bg-white rounded-2xl p-5 border border-purple-200 shadow-sm space-y-3">
      <div class="flex items-center gap-2.5 border-b border-purple-100 pb-2">
        <span class="lq-heading bg-purple-800 text-yellow-300 text-[10px] font-extrabold px-2.5 py-1 rounded-lg">${idx + 1}</span>
        <h5 class="text-sm font-extrabold text-purple-950">${escapeHtml(sec.heading)}</h5>
      </div>
      ${sec.detailedExplanation ? `<p class="text-xs text-slate-800 leading-relaxed font-medium">${escapeHtml(sec.detailedExplanation)}</p>` : ''}
      ${(sec.stepByStepFlow && sec.stepByStepFlow.length) ? `<div class="bg-purple-50/90 border border-purple-200 rounded-xl p-3.5 space-y-1.5"><span class="lq-heading text-[10px] font-extrabold text-purple-900 block">STEP-BY-STEP MECHANISM / WORKFLOW</span>${sec.stepByStepFlow.map((st, si) => `<div class="flex items-start gap-2 text-xs text-purple-950"><span class="font-extrabold text-purple-700">${si + 1}.</span><span>${escapeHtml(st)}</span></div>`).join('')}</div>` : ''}
      ${(sec.keyPoints && sec.keyPoints.length) ? `<div class="space-y-1.5 pt-1"><span class="lq-heading text-[9px] font-extrabold text-purple-700 uppercase block">Key Properties, Rules &amp; Details</span><ul class="space-y-1.5">${sec.keyPoints.map(pt => `<li class="text-xs text-slate-700 pl-3 border-l-2 border-purple-500 leading-relaxed">${escapeHtml(pt)}</li>`).join('')}</ul></div>` : ''}
      ${sec.workedExample ? `<div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-xs text-emerald-950 leading-relaxed"><span class="lq-heading text-[10px] font-extrabold text-emerald-800 block mb-1"><i class="fa-solid fa-lightbulb mr-1"></i>PRACTICAL APPLICATION / EXAM SCENARIO</span>${escapeHtml(sec.workedExample)}</div>` : ''}
    </div>`).join('');

  const compHtml = guide.comparisonTable ? `
    <div class="space-y-2">
      <h4 class="lq-heading text-xs font-extrabold text-purple-950 uppercase"><i class="fa-solid fa-table-columns text-purple-700 mr-1.5"></i>${escapeHtml(guide.comparisonTable.title || 'Exam Comparison Matrix')}</h4>
      <div class="overflow-x-auto rounded-2xl border border-purple-200 shadow-sm">
        <table class="w-full text-left text-xs border-collapse">
          <thead><tr class="bg-purple-900 text-yellow-300 lq-heading text-[10px]">${guide.comparisonTable.headers.map(h => `<th class="py-2.5 px-4">${escapeHtml(h)}</th>`).join('')}</tr></thead>
          <tbody class="divide-y divide-purple-100 bg-white">${guide.comparisonTable.rows.map(row => `<tr>${(Array.isArray(row) ? row : Object.values(row)).map((cell, ci) => `<td class="py-2.5 px-4 ${ci === 0 ? 'font-extrabold text-purple-950' : 'text-slate-700'} leading-relaxed">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
    </div>` : '';

  const termHtml = (guide.terminology && guide.terminology.length) ? `
    <div class="space-y-2">
      <h4 class="lq-heading text-xs font-extrabold text-purple-950 uppercase">Must-Memorize Exam Definitions</h4>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${guide.terminology.map(t => `<div class="bg-white rounded-2xl p-4 border border-purple-200 shadow-sm"><p class="font-extrabold text-xs text-purple-950 mb-1">${escapeHtml(t.term)}</p><p class="text-xs text-slate-700 leading-relaxed">${escapeHtml(t.definition)}</p></div>`).join('')}</div>
    </div>` : '';

  const examQAHtml = (guide.examPracticeQuestions && guide.examPracticeQuestions.length) ? `
    <div class="bg-indigo-950 text-white rounded-3xl p-5 space-y-3 shadow-md">
      <h4 class="lq-heading text-xs font-extrabold text-yellow-300 uppercase"><i class="fa-solid fa-graduation-cap mr-1.5"></i>Final Exam Practice Q&amp;As (Click to Reveal Model Answer)</h4>
      <div class="space-y-2.5">${guide.examPracticeQuestions.map((eq, idx) => `<div onclick="this.querySelector('.eq-ans').classList.toggle('hidden')" class="bg-white/10 hover:bg-white/15 border border-white/15 rounded-2xl p-4 cursor-pointer transition"><p class="text-xs font-bold text-white">Q${idx + 1}: ${escapeHtml(eq.question)}</p><div class="eq-ans hidden mt-2.5 pt-2.5 border-t border-white/20 text-xs text-emerald-200 leading-relaxed whitespace-pre-line"><strong class="text-yellow-300">Full-Marks Model Answer:</strong>\n${escapeHtml(eq.modelAnswer)}</div></div>`).join('')}</div>
    </div>` : '';

  const pitHtml = (guide.examPitfalls && guide.examPitfalls.length) ? `<div class="bg-amber-50 border border-amber-300 rounded-2xl p-4 space-y-2"><h4 class="lq-heading text-xs font-extrabold text-amber-950 uppercase">Common Exam Traps to Avoid</h4><ul class="list-disc pl-5 space-y-1 text-xs text-amber-950">${guide.examPitfalls.map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ul></div>` : '';
  const fcHtml = (guide.flashcards && guide.flashcards.length) ? `<div class="space-y-2.5"><h4 class="lq-heading text-xs font-extrabold text-purple-950 uppercase">Active-Recall Flashcards (Click to Flip)</h4><div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${guide.flashcards.map((fc, i) => `<div onclick="this.querySelector('.fc-ans').classList.toggle('hidden')" class="bg-purple-100/80 hover:bg-purple-200/70 border border-purple-300 rounded-2xl p-4 cursor-pointer transition shadow-sm"><p class="lq-heading text-[10px] font-bold text-purple-700 mb-1">FLASHCARD #${i + 1}</p><p class="text-xs font-extrabold text-purple-950">${escapeHtml(fc.question)}</p><div class="fc-ans hidden mt-2.5 pt-2.5 border-t border-purple-300 text-xs font-semibold text-emerald-950 bg-emerald-50 rounded-xl p-2.5">${escapeHtml(fc.answer)}</div></div>`).join('')}</div></div>` : '';

  return `<div class="space-y-6 text-left" id="printable-study-notes">${guide.executiveSummary ? `<div class="bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-900 text-white rounded-3xl p-6 shadow-md space-y-3"><span class="lq-heading text-[10px] text-yellow-300 font-extrabold uppercase">CONCEPTUAL OVERVIEW</span><p class="text-xs sm:text-sm text-purple-50 leading-relaxed">${escapeHtml(guide.executiveSummary)}</p>${objHtml}</div>` : ''}<div class="space-y-3">${secHtml}</div>${compHtml}${termHtml}${examQAHtml}${pitHtml}${fcHtml}</div>`;
}

async function summarizeMaterialForStudent(matId, forceRefresh = false) {
  const mat = state.materials.find(m => m.id === matId); if (!mat) return;
  recordRecentItem({ type: 'material', id: mat.id, subject: mat.subject, title: mat.title });
  const cacheKey = `${mat.id}__FINAL_EXAM_GUIDE`;

  openModal(`
    <div class="space-y-4">
      <div class="flex flex-wrap justify-between items-center gap-2">
        <div>
          <span class="text-[10px] font-extrabold uppercase text-purple-700">${escapeHtml(mat.subject)} • Final Exam Study Guide</span>
          <h3 class="lq-heading text-sm font-bold text-purple-950">${escapeHtml(mat.title)}</h3>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="summarizeMaterialForStudent('${mat.id}',true)" class="bg-purple-100 hover:bg-purple-200 text-purple-900 text-[10px] font-bold px-3 py-1.5 rounded-full"><i class="fa-solid fa-rotate mr-1"></i>Refresh</button>
          <button onclick="copyStudyNotesText()" class="bg-purple-100 hover:bg-purple-200 text-purple-900 text-[10px] font-bold px-3 py-1.5 rounded-full">Copy Notes</button>
          <button onclick="printStudyNotes()" class="bg-amber-300 hover:bg-amber-400 text-purple-950 text-[10px] font-extrabold px-3 py-1.5 rounded-full">Print / PDF</button>
          <button onclick="closeModal()" class="font-bold text-lg ml-1">✕</button>
        </div>
      </div>
      <div id="ai-sum-box" class="bg-slate-50/95 rounded-3xl p-5 text-xs text-slate-800 border border-purple-300 max-h-[72vh] overflow-y-auto custom-scroll">
        <div class="text-center py-10 space-y-2 animate-pulse">
          <p class="lq-heading text-xs font-extrabold text-purple-900">Generating Complete Final Exam Study Guide...</p>
          <p class="text-xs text-slate-600">Analysing concepts, comparisons, examples, and exam Q&amp;As from "${escapeHtml(mat.fileName)}"...</p>
        </div>
      </div>
    </div>
  `);

  if (!forceRefresh && ramStudyNoteCache.has(cacheKey)) {
    const box = document.getElementById('ai-sum-box');
    if (box) box.innerHTML = renderStudyGuideHTML(ramStudyNoteCache.get(cacheKey));
    return;
  }

  const matData = await getCleanMaterialData(mat);
  const promptText = `You are a university professor creating a complete, thorough Final Exam Study Guide for "${mat.title}" (${mat.subject}) so a student can deeply understand every part of the uploaded material.

STRICT QUALITY RULES:
1. Explain every concept, property, mechanism, and comparison in clear, complete, grammatically finished sentences—never cut sentences short or merge two table columns together.
2. NEVER output bare fragments ("1. It should be easy to produce.") or unresolved pronouns ("It", "This", "They"). Always name the exact concept.
3. Include a side-by-side "comparisonTable" when 2+ concepts are compared, plus 3-4 structured "examPracticeQuestions" with full-marks model answers and 4-6 active-recall "flashcards".

Return ONLY valid JSON:
{
  "executiveSummary": "4-5 sentence clear overview of the entire material",
  "learningObjectives": ["Outcome 1", "Outcome 2", "Outcome 3"],
  "sections": [
    {
      "heading": "Clean Concept Name",
      "detailedExplanation": "Rich multi-sentence explanation teaching what it is, how it works, and why it matters",
      "stepByStepFlow": ["Step 1: ...", "Step 2: ...", "Step 3: ..."],
      "keyPoints": ["Complete self-contained detail 1", "Complete self-contained detail 2"],
      "workedExample": "Concrete real-world example or exam scenario"
    }
  ],
  "comparisonTable": { "title": "Side-by-Side Exam Comparison", "headers": ["Concept", "Core Role", "Key Properties", "Exam Distinction"], "rows": [["...","...","...","..."]] },
  "terminology": [{"term": "Technical Term", "definition": "Complete exam-ready definition"}],
  "examPracticeQuestions": [{"question": "Structured Exam Question [Marks]", "modelAnswer": "Full-marks model answer"}],
  "examPitfalls": ["Specific exam trap to avoid"],
  "flashcards": [{"question": "Active-recall question", "answer": "Complete answer"}]
}

Structured Material Content:
${matData.prose.slice(0, 18000)}`;

  const aiRaw = await callVisionAwareAI(mat, matData.prose, promptText);
  let guideObj = sanitizeStudyGuide(parseCleanJson(aiRaw), mat);
  if (!guideObj) guideObj = buildExamReadyLocalGuide(matData, mat);

  ramStudyNoteCache.set(cacheKey, guideObj);
  const box = document.getElementById('ai-sum-box');
  if (box) box.innerHTML = renderStudyGuideHTML(guideObj);
}

function copyStudyNotesText() {
  const el = document.getElementById('printable-study-notes');
  if (el) { navigator.clipboard.writeText(el.innerText); alert('Study guide copied to clipboard!'); }
}

function printStudyNotes() {
  const el = document.getElementById('printable-study-notes'); if (!el) return;
  const win = window.open('', '_blank');
  win.document.write(`<html><head><title>Final Exam Study Guide</title><style>body{font-family:sans-serif;padding:32px;line-height:1.6;color:#1e293b}h4,h5{color:#4c1d95;margin-bottom:6px}table{width:100%;border-collapse:collapse;margin:14px 0}th,td{border:1px solid #cbd5e1;padding:8px;font-size:13px}.fc-ans,.eq-ans{display:block!important;color:#065f46}</style></head><body>${el.innerHTML}</body></html>`);
  win.document.close(); win.print();
}

function isCleanQuizPrompt(promptStr) {
  const p = String(promptStr || '').trim();
  if (p.length < 22) return false;
  const stmt = p.replace(/^True\s+or\s+False\s*[:\-–]?\s*/i, '').trim();
  if (/^\d+[.)]\s+/.test(stmt) || /^[a-zA-Z][.)]\s+/.test(stmt)) return false;
  if (/^(It|This|They|These|Those|Such)\s+(is|are|was|were|should|must|can|will|may|has|have|does|do)\b/i.test(stmt)) return false;
  if (isTruncatedOrSpliced(stmt)) return false;
  return true;
}

function isCleanQuizAnswerOrOption(str, isShortAnswer = false) {
  const s = String(str || '').trim();
  if (!s || INVALID_CONCEPT_WORDS.has(s.toLowerCase())) return false;
  if (!isShortAnswer && s.split(/\s+/).length >= 5 && isTruncatedOrSpliced(s)) return false;
  return true;
}

function normalizeAndValidateQuizArray(rawArr, matData, mat, qCount) {
  if (!Array.isArray(rawArr) || !rawArr.length) return buildHighQualityExamQuiz(matData, mat, qCount);
  const valid = [];
  for (const item of rawArr) {
    const type = ['MCQ', 'TF', 'SA'].includes(item.type) ? item.type : 'MCQ';
    const prompt = scrubInlineDiagramNoise(item.prompt || '').replace(/^(True\s+or\s+False\s*[:\-–]?\s*)\d+[.)]\s+/i, '$1');
    let ans = stripListPrefix(scrubInlineDiagramNoise(item.answer || ''));
    const explanation = scrubInlineDiagramNoise(item.explanation || '');
    const aliases = Array.isArray(item.aliases) ? item.aliases.map(a => String(a).trim()).filter(Boolean) : [];
    if (!isCleanQuizPrompt(prompt) || !isCleanQuizAnswerOrOption(ans, type === 'SA')) continue;

    if (type === 'MCQ') {
      let opts = Array.isArray(item.options) ? item.options.map(o => stripListPrefix(scrubInlineDiagramNoise(o))).filter(o => isCleanQuizAnswerOrOption(o, false)) : [];
      if (/^[A-D]$/i.test(ans) && opts.length >= 4) ans = opts[ans.toUpperCase().charCodeAt(0) - 65];
      const exact = opts.find(o => o.toLowerCase() === ans.toLowerCase());
      if (exact) ans = exact; else if (opts.length >= 3) opts = [ans, ...opts.slice(0, 3)]; else continue;
      opts = [...new Set(opts)]; if (!opts.includes(ans)) opts[0] = ans;
      if (opts.length < 2) continue;
      valid.push({ type: 'MCQ', prompt, options: opts, answer: ans, explanation });
    } else if (type === 'TF') {
      valid.push({ type: 'TF', prompt, options: ['True', 'False'], answer: /^false/i.test(ans) ? 'False' : 'True', explanation });
    } else {
      valid.push({ type: 'SA', prompt, options: [], answer: ans, aliases, explanation });
    }
  }
  return valid.length >= Math.min(2, qCount) ? valid.slice(0, qCount) : buildHighQualityExamQuiz(matData, mat, qCount);
}

function buildHighQualityExamQuiz(matData, mat, qCount) {
  const grouped = matData.groupedSections || [];
  const cleanSents = (matData.sentences || []).filter(s => isSelfContainedSentence(s, mat) && !isTruncatedOrSpliced(s));
  const concepts = extractVerifiedConceptsFromSentences(cleanSents, mat);
  const questions = [];
  const distractorPool = ['Linker', 'Loader', 'Preprocessor', 'Macro Processor', 'Garbage Collector', 'Symbol Table Manager'];

  concepts.forEach(c => {
    if (questions.length >= qCount || isTruncatedOrSpliced(c.sentence)) return;
    const peers = concepts.filter(x => x.name !== c.name).map(x => x.name);
    const distractors = [...peers, ...distractorPool.filter(d => !peers.includes(d) && d.toLowerCase() !== c.name.toLowerCase())].slice(0, 3);
    questions.push({ type: 'MCQ', prompt: `Which concept or component is accurately described as ${c.predicate}?`, options: [c.name, ...distractors].sort(() => Math.random() - 0.5), answer: c.name, explanation: c.sentence });
  });

  grouped.forEach(g => {
    if (questions.length >= qCount || !g.subject || g.points.length < 2) return;
    const validPt = g.points.find(p => isSelfContainedSentence(p, mat) && !isTruncatedOrSpliced(p));
    if (!validPt) return;
    questions.push({
      type: 'MCQ',
      prompt: `Which of the following statements is TRUE regarding ${g.subject}?`,
      options: [
        validPt,
        `${g.subject} completely eliminates the need for syntax verification or error checking.`,
        `${g.subject} can only operate on raw hardware voltage signals without translation.`,
        `${g.subject} prevents programs from ever being compiled or executed on standard CPUs.`
      ].sort(() => Math.random() - 0.5),
      answer: validPt,
      explanation: `According to the lecture notes on ${g.heading || g.subject}: ${validPt}`
    });
  });

  concepts.forEach((c, idx) => {
    if (questions.length >= qCount || concepts.length < 2) return;
    const other = concepts[(idx + 1) % concepts.length], makeFalse = idx % 2 === 0;
    const stmt = makeFalse ? `${c.name} is defined as a mechanism that ${other.predicate}.` : c.sentence;
    if (isCleanQuizPrompt(`True or False: ${stmt}`)) {
      questions.push({ type: 'TF', prompt: `True or False: ${stmt}`, options: ['True', 'False'], answer: makeFalse ? 'False' : 'True', explanation: makeFalse ? `False — ${c.sentence} (Whereas ${other.sentence})` : `True — ${c.sentence}` });
    }
  });

  concepts.forEach(c => {
    if (questions.length >= qCount) return;
    questions.push({ type: 'SA', prompt: `Name the specific concept or translator that ${c.predicate}:`, options: [], answer: c.name, aliases: [], explanation: c.sentence });
  });

  for (let i = 0; i < cleanSents.length && questions.length < qCount; i++) {
    const s = cleanSents[i];
    if (!isCleanQuizPrompt(`True or False: ${s}`) || questions.some(q => q.explanation === s)) continue;
    questions.push({ type: 'TF', prompt: `True or False: ${s}`, options: ['True', 'False'], answer: 'True', explanation: s });
  }
  return questions.slice(0, qCount);
}

/* =========================================================
   5. ADMIN MANAGEMENT, AUTHENTICATION & NAVIGATION
   ========================================================= */
function renderAdminView() {
  const vp = document.getElementById('viewport');
  const pending = state.users.filter(u => u.role === 'Lecturer' && u.status === 'PENDING');
  const allUsers = state.users.filter(u => u.role !== 'Admin');
  const reportedForums = state.forums.filter(f => f.reported);
  const reportedMaterials = state.materials.filter(m => m.reported);

  vp.innerHTML = `
    <div class="space-y-6 max-w-4xl mx-auto">
      <div class="lq-card-grad rounded-[32px] p-6 sm:p-8 space-y-3">
        <div class="flex justify-between items-center">
          <h3 class="lq-heading text-sm font-bold text-purple-900">1. Campus &amp; Course Announcements (${(state.announcements || []).length})</h3>
          <button onclick="openAnnouncementModal()" class="lq-heading lq-yellow-pill text-purple-950 text-[10px] font-extrabold px-4 py-1.5 rounded-full">+ Post Announcement</button>
        </div>
        ${!(state.announcements || []).length ? `<p class="text-xs font-semibold text-purple-900 bg-white/60 rounded-2xl p-4 text-center">No announcements posted yet.</p>` : `<div class="space-y-2 max-h-52 overflow-y-auto custom-scroll pr-1">${(state.announcements || []).map(a => `<div class="bg-white/85 rounded-2xl px-4 py-3 flex justify-between items-center gap-3 text-xs shadow-sm"><div><span class="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${a.scope==='CAMPUS'?'bg-red-100 text-red-800':'bg-purple-200 text-purple-900'}">${escapeHtml(a.scope)}</span> <strong class="text-purple-950 ml-1">${escapeHtml(a.title)}</strong><p class="text-[11px] text-slate-600 mt-0.5">${escapeHtml(a.body)}</p></div><button onclick="deleteAnnouncement('${a.id}')" class="bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shrink-0">Delete</button></div>`).join('')}</div>`}
      </div>

      <div class="lq-card-grad rounded-[32px] p-6 sm:p-8">
        <h3 class="lq-heading text-sm font-bold text-purple-900 mb-4">2. Pending Lecturer Registrations (${pending.length})</h3>
        ${!pending.length ? `<p class="text-xs font-semibold text-purple-900 bg-white/60 rounded-2xl p-4 text-center">No pending Lecturer registrations right now.</p>` : `
          <div class="space-y-3">${pending.map(l => `
            <div class="bg-white/85 rounded-2xl p-4 flex flex-wrap justify-between items-center gap-3 shadow-sm">
              <div><p class="lq-heading text-xs font-bold text-purple-950">${escapeHtml(l.name)} (${escapeHtml(l.matric)})</p><p class="text-xs text-slate-700">${escapeHtml(l.email)} • ${escapeHtml(l.school)} • ${escapeHtml(l.room)}</p></div>
              <div class="flex space-x-2">
                <button onclick="adminDecideLecturer('${l.id}','APPROVED')" class="lq-heading bg-lime-600 text-white text-[10px] font-bold px-4 py-2 rounded-full">Approve</button>
                <button onclick="adminDecideLecturer('${l.id}','REJECTED')" class="lq-heading bg-amber-600 text-white text-[10px] font-bold px-4 py-2 rounded-full">Reject</button>
                <button onclick="adminDeleteUserAccount('${l.id}')" class="lq-heading bg-red-600 text-white text-[10px] font-bold px-4 py-2 rounded-full">Delete</button>
              </div>
            </div>`).join('')}</div>`}
      </div>

      <div class="lq-card-grad rounded-[32px] p-6 sm:p-8">
        <h3 class="lq-heading text-sm font-bold text-purple-900 mb-4">3. Official USM Subject Catalogue</h3>
        <div class="grid grid-cols-1 sm:grid-cols-6 gap-2.5 mb-4">
          <input type="text" id="adm-subj-code" placeholder="Code (e.g. CPC352)" class="bg-white rounded-full px-4 py-2 text-xs font-bold uppercase" />
          <input type="text" id="adm-subj-title" placeholder="Subject Title" class="sm:col-span-2 bg-white rounded-full px-4 py-2 text-xs font-bold" />
          <select id="adm-subj-school" class="bg-white rounded-full px-3 py-2 text-xs font-bold"><option value="COMPUTER SCIENCES">Computer Sciences</option><option value="MATHEMATICAL SCIENCES">Math Sciences</option><option value="MANAGEMENT">Management</option></select>
          <select id="adm-subj-sem" class="bg-white rounded-full px-3 py-2 text-xs font-bold"><option value="Semester I">Semester I</option><option value="Semester II">Semester II</option><option value="KSCP">KSCP</option></select>
          <div class="flex gap-1.5"><select id="adm-subj-type" class="bg-white rounded-full px-2.5 py-2 text-xs font-bold"><option value="T">T</option><option value="E">E</option></select><button onclick="adminAddCatalogSubject()" class="lq-heading lq-yellow-pill text-purple-950 text-xs font-extrabold py-2 px-4 rounded-full flex-1">+ Add</button></div>
        </div>
        <div class="flex flex-wrap gap-2">${state.subjects.map(s => `<span class="bg-white/80 text-purple-950 text-xs font-bold pl-3 pr-2 py-1.5 rounded-full border border-purple-300 inline-flex items-center gap-2">${s.code}: ${escapeHtml(s.title)} (${s.type})<button onclick="adminDeleteCatalogSubject('${s.code}')" class="w-4 h-4 rounded-full bg-red-600 hover:bg-red-700 text-white text-[9px] flex items-center justify-center" title="Delete Subject">✕</button></span>`).join('')}</div>
      </div>

      <div class="lq-card-grad rounded-[32px] p-6 sm:p-8 space-y-4">
        <h3 class="lq-heading text-sm font-bold text-purple-900">4. Reported Content Moderation (${reportedForums.length + reportedMaterials.length})</h3>
        ${(reportedForums.length === 0 && reportedMaterials.length === 0)
          ? `<p class="text-xs font-semibold text-purple-900 bg-white/60 rounded-2xl p-4 text-center">No reported forum posts or materials right now.</p>`
          : `
            <div class="space-y-3">
              ${reportedForums.map(f => `
                <div class="bg-red-50 border border-red-300 p-4 rounded-2xl flex flex-wrap justify-between items-center gap-3 text-xs">
                  <div class="space-y-1">
                    <span class="bg-red-600 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase">Forum Report • ${escapeHtml(f.reportReason || 'Flagged')}</span>
                    <p class="font-bold text-purple-950">${escapeHtml(f.subject)}: "${escapeHtml(f.title)}" <span class="font-normal text-slate-600">by ${escapeHtml(f.authorName)}</span></p>
                    ${f.reportDetails ? `<p class="text-[11px] text-slate-700"><em>Details: "${escapeHtml(f.reportDetails)}"</em></p>` : ''}
                    <p class="text-[10px] text-slate-500">Reported by: ${escapeHtml(f.reportedBy || 'User')}${f.reportedAt ? ` • ${f.reportedAt}` : ''}</p>
                  </div>
                  <div class="flex gap-2">
                    <button onclick="adminIgnoreForumReport(${f.id})" class="bg-slate-600 hover:bg-slate-700 text-white font-bold px-3.5 py-1.5 rounded-full text-[10px]">Ignore Report</button>
                    <button onclick="adminDeleteForum(${f.id},'${f.authorId}')" class="bg-red-600 hover:bg-red-700 text-white font-bold px-3.5 py-1.5 rounded-full text-[10px]">Delete &amp; Warn</button>
                  </div>
                </div>
              `).join('')}

              ${reportedMaterials.map(m => `
                <div class="bg-amber-50 border border-amber-300 p-4 rounded-2xl flex flex-wrap justify-between items-center gap-3 text-xs">
                  <div class="space-y-1">
                    <span class="bg-amber-600 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase">Material Report • ${escapeHtml(m.reportReason || 'Flagged')}</span>
                    <p class="font-bold text-purple-950">${escapeHtml(m.subject)} T${m.topic}: "${escapeHtml(m.title)}" <span class="font-normal text-slate-600">(${escapeHtml(m.fileName)} by ${escapeHtml(m.uploaderName)})</span></p>
                    ${m.reportDetails ? `<p class="text-[11px] text-slate-700"><em>Details: "${escapeHtml(m.reportDetails)}"</em></p>` : ''}
                    <p class="text-[10px] text-slate-500">Reported by: ${escapeHtml(m.reportedBy || 'User')}${m.reportedAt ? ` • ${m.reportedAt}` : ''}</p>
                  </div>
                  <div class="flex gap-2">
                    <button onclick="previewUploadedFile('${m.fileId}','${escapeHtml(m.fileName)}','${m.mimeType}')" class="bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold px-3 py-1.5 rounded-full text-[10px]">View File</button>
                    <button onclick="adminIgnoreMaterialReport('${m.id}')" class="bg-slate-600 hover:bg-slate-700 text-white font-bold px-3.5 py-1.5 rounded-full text-[10px]">Ignore Report</button>
                    <button onclick="removeMaterial('${m.id}')" class="bg-red-600 hover:bg-red-700 text-white font-bold px-3.5 py-1.5 rounded-full text-[10px]">Delete &amp; Warn</button>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
      </div>

      <div class="lq-card-grad rounded-[32px] p-6 sm:p-8 space-y-4">
        <h3 class="lq-heading text-sm font-bold text-purple-900">5. Registered Users (${allUsers.length}) &amp; Account Database Control</h3>
        <div class="max-h-64 overflow-y-auto custom-scroll space-y-2 pr-1">
          ${!allUsers.length ? `<p class="text-xs text-center text-purple-900 py-4">No registered users yet.</p>` : allUsers.map(u => `
            <div class="bg-white/85 rounded-2xl px-4 py-3 flex flex-wrap justify-between items-center gap-3 text-xs shadow-sm">
              <div class="flex items-center gap-3">
                ${renderVoxelCharacterSVG(u, 30, true)}
                <div><p class="font-extrabold text-purple-950">${escapeHtml(u.name)} <span class="text-purple-700">(${escapeHtml(u.matric)})</span></p><p class="text-[11px] text-slate-600">${escapeHtml(u.email)} • ${escapeHtml(u.school)}</p></div>
              </div>
              <div class="flex items-center gap-2">
                <span class="lq-heading text-[10px] font-bold px-2.5 py-1 rounded-full ${u.status === 'APPROVED' ? 'bg-green-200 text-green-900' : 'bg-amber-200 text-amber-900'}">${u.role} • ${u.status}</span>
                <button onclick="adminDeleteUserAccount('${u.id}')" class="bg-red-600 hover:bg-red-700 text-white text-[10px] font-extrabold px-3.5 py-1.5 rounded-full shadow-sm"><i class="fa-solid fa-trash-can mr-1"></i>Delete User</button>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>
  `;
}

async function adminDecideLecturer(id, st) {
  const u = state.users.find(x => x.id === id);
  if (u) { u.status = st; await saveState(); renderAdminView(); }
}

function adminDeleteUserAccount(userId) {
  if (currentUser.role !== 'Admin') return;
  const target = state.users.find(u => u.id === userId);
  if (!target || target.role === 'Admin') return;

  openConfirmModal({
    title: 'Delete User Account?',
    message: `Permanently delete ${target.role} account "${target.name}" (${target.email}) and purge all their records and uploaded files? This cannot be undone.`,
    confirmText: 'Delete User',
    onConfirm: async () => {
      for (const m of state.materials.filter(x => x.uploaderId === userId)) await deleteFileBlob(m.fileId);
      for (const p of state.forums.filter(x => x.authorId === userId)) if (p.fileId) await deleteFileBlob(p.fileId);

      state.users = state.users.filter(u => u.id !== userId);
      state.materials = state.materials.filter(m => m.uploaderId !== userId);
      state.quizzes = state.quizzes.filter(q => q.authorId !== userId);
      state.attempts = state.attempts.filter(a => a.userId !== userId);
      state.forums = state.forums
        .filter(f => f.authorId !== userId)
        .map(f => ({ ...f, replies: (f.replies || []).filter(r => r.authorId !== userId) }));
      state.appointments = state.appointments.filter(a => a.studentId !== userId && a.lecturerId !== userId);
      state.messages = (state.messages || []).filter(m => m.senderId !== userId && !m.room.includes(userId));
      state.announcements = (state.announcements || []).filter(a => a.authorId !== userId);
      await saveState();
      renderAdminView();
    }
  });
}

async function adminAddCatalogSubject() {
  const code = document.getElementById('adm-subj-code').value.trim().toUpperCase();
  const title = document.getElementById('adm-subj-title').value.trim();
  const type = document.getElementById('adm-subj-type').value;
  const school = document.getElementById('adm-subj-school')?.value || 'COMPUTER SCIENCES';
  const semester = document.getElementById('adm-subj-sem')?.value || 'Semester I';
  if (!code || !title) return alert('Enter Code and Title.');
  if (!state.subjects.some(s => s.code === code)) {
    state.subjects.push({ code, title, type, unit: 3, school, semester });
    state.users.filter(u => u.role === 'Admin').forEach(a => { if (!a.enrolled.includes(code)) a.enrolled.push(code); });
    await saveState();
  }
  renderAdminView();
}

function adminDeleteCatalogSubject(code) {
  if (currentUser.role !== 'Admin') return;
  const s = state.subjects.find(x => x.code === code);
  if (!s) return;
  openConfirmModal({
    title: 'Delete Official Subject?',
    message: `Permanently remove "${s.code}: ${s.title}" from the Official USM Subject Catalogue and unenroll all users from it?`,
    confirmText: 'Delete Subject',
    onConfirm: async () => {
      state.subjects = state.subjects.filter(x => x.code !== code);
      state.users.forEach(u => { u.enrolled = (u.enrolled || []).filter(c => c !== code); });
      await saveState();
      renderAdminView();
    }
  });
}

function showAuthMsg(text, type = 'err') {
  const el = document.getElementById('auth-msg');
  el.className = 'p-3.5 rounded-2xl text-xs font-bold text-center shadow-sm ' + (type === 'warn' ? 'bg-amber-100 text-amber-950' : type === 'ok' ? 'bg-green-100 text-green-900' : 'bg-red-100 text-red-900');
  el.innerHTML = text;
}

function toggleAuth(mode) {
  document.getElementById('auth-msg').classList.add('hidden');
  document.getElementById('login-form').classList.toggle('hidden', mode === 'register');
  document.getElementById('register-form').classList.toggle('hidden', mode !== 'register');
  document.getElementById('auth-heading').innerText = mode === 'register' ? 'REGISTER' : 'WELCOME';
}

function onRegRoleChange() {
  const isLect = document.getElementById('reg-role').value === 'Lecturer';
  document.getElementById('reg-id-label').innerText = isLect ? 'STAFF ID' : 'MATRIC NO';
  document.getElementById('reg-matric').placeholder = isLect ? 'e.g. STAFF-101' : 'e.g. 23302012';
  document.getElementById('reg-email').placeholder = isLect ? 'lecturer@usm.my' : 'student@student.usm.my';
  document.getElementById('lecturer-approval-notice').classList.toggle('hidden', !isLect);
  document.getElementById('lecturer-room-field').classList.toggle('hidden', !isLect);
}

async function handleRegister(e) {
  e.preventDefault();
  const role = document.getElementById('reg-role').value, gender = document.getElementById('reg-gender').value;
  const age = parseInt(document.getElementById('reg-age').value) || 21, name = document.getElementById('reg-name').value.trim();
  const matric = document.getElementById('reg-matric').value.trim().toUpperCase(), school = document.getElementById('reg-school').value.trim().toUpperCase();
  const room = document.getElementById('reg-room').value.trim() || 'Consultation Room', email = document.getElementById('reg-email').value.trim().toLowerCase(), pass = document.getElementById('reg-password').value;
  if (state.users.some(u => u.email.toLowerCase() === email)) return showAuthMsg('E-mail already registered.');
  if (state.users.some(u => u.matric.toUpperCase() === matric)) return showAuthMsg('Matric / Staff ID already registered.');

  const isStudent = role === 'Student';
  state.users.push({
    id: 'usr-' + Date.now(), name, age, matric, school, room, email, pass, role, gender, skinTone: 'tone-1',
    status: role === 'Lecturer' ? 'PENDING' : 'APPROVED',
    ...(isStudent ? { rm: 0, lvl: 1, xp: 0, claimedAchievements: [] } : {}),
    likesReceived: 0, enrolled: [],
    equippedIds: { clothes: isStudent ? 'clothes-1' : 'clothes-3', pants: isStudent ? 'pants-1' : 'pants-3', accessories: 'acc-1' },
    inventory: isStudent ? ['clothes-1', 'pants-1', 'acc-1'] : [...ALL_AVATAR_IDS],
    warnings: [], photoDataUrl: null, registeredAt: new Date().toLocaleString()
  });
  await saveState(); e.target.reset(); onRegRoleChange(); toggleAuth('login');
  showAuthMsg(role === 'Lecturer' ? 'Registration submitted! Your Lecturer account is pending verification.' : 'Account created! Please log in below.', role === 'Lecturer' ? 'warn' : 'ok');
}

function enterAppAsUser(user) {
  ensureUserAvatar(user);
  if (user.role !== 'Student') user.inventory = [...ALL_AVATAR_IDS];
  currentUser = user;
  avatarPreviewTryOn = null;
  stagedProfilePhotoDataUrl = null;
  localStorage.setItem('lq_logged_in_user_id', user.id);
  document.getElementById('login-form').reset();
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app-screen').classList.remove('hidden');
  document.getElementById('role-pill').innerText = user.role.toUpperCase();
  document.getElementById('nav-admin').classList.toggle('hidden', user.role !== 'Admin');
  document.getElementById('nav-dashboard')?.classList.toggle('hidden', user.role === 'Admin');
  document.getElementById('nav-calendar')?.classList.toggle('hidden', user.role !== 'Student');
  document.getElementById('chat-toggle-btn')?.classList.toggle('hidden', user.role === 'Admin');
  document.getElementById('nav-grades')?.classList.toggle('hidden', user.role !== 'Student');
  document.getElementById('nav-quests').classList.toggle('hidden', user.role !== 'Student');
  document.getElementById('nav-achievements').classList.toggle('hidden', user.role !== 'Student');
  document.getElementById('nav-appointments').classList.toggle('hidden', user.role === 'Admin');
  updateAdminBadge();
  renderNotifications();
  warmUpMaterialsInBackground(state.materials);
  toggleSidebar(window.innerWidth >= 768);
  updateChatBadge();
  const savedSec = localStorage.getItem('lq_last_section');
  if (user.role === 'Admin') navigate(savedSec && savedSec !== 'dashboard' && savedSec !== 'calendar' && savedSec !== 'appointments' ? savedSec : 'admin');
  else navigate(savedSec || 'dashboard');
}

function restoreUserSession() {
  document.getElementById('session-loader')?.classList.add('hidden');
  if (currentUser) return;
  const savedId = localStorage.getItem('lq_logged_in_user_id');
  if (!savedId) {
    document.getElementById('auth-screen')?.classList.remove('hidden');
    return;
  }
  const user = state.users.find(u => u.id === savedId && u.status === 'APPROVED');
  if (user) enterAppAsUser(user);
  else {
    localStorage.removeItem('lq_logged_in_user_id');
    document.getElementById('auth-screen')?.classList.remove('hidden');
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase(), pass = document.getElementById('login-password').value;
  const user = state.users.find(u => u.email.toLowerCase() === email && u.pass === pass);
  if (!user) return showAuthMsg('Invalid E-mail or Password.');
  if (user.role === 'Lecturer' && user.status === 'PENDING') return showAuthMsg('Your Lecturer registration is awaiting verification.', 'warn');
  if (user.status === 'REJECTED') return showAuthMsg('Your registration request was declined.');
  enterAppAsUser(user);
}

function logout() {
  if (quizTimerInterval) clearInterval(quizTimerInterval);
  localStorage.removeItem('lq_logged_in_user_id');
  localStorage.removeItem('lq_last_section');
  currentUser = null;
  toggleChatDrawer(false);
  toggleNotifPopover(false);
  document.getElementById('app-screen').classList.add('hidden');
  document.getElementById('auth-screen').classList.remove('hidden');
}

function openRecoveryModal() {
  openModal(`<div class="space-y-4 max-w-lg mx-auto"><h3 class="lq-heading text-base font-bold text-purple-900">Password Reset</h3><input type="email" id="rec-email" placeholder="Registered E-mail" class="lq-input bg-white" /><input type="text" id="rec-matric" placeholder="Registered Matric / Staff ID" class="lq-input bg-white uppercase" /><input type="password" id="rec-newpass" placeholder="New Password (min 6 chars)" class="lq-input bg-white" /><div class="flex justify-end space-x-2 pt-2"><button onclick="closeModal()" class="px-4 py-2 rounded-full bg-white text-xs font-bold">Cancel</button><button onclick="confirmPasswordReset()" class="lq-heading lq-yellow-pill px-6 py-2 rounded-full text-xs font-extrabold text-purple-950">Reset</button></div></div>`);
}

async function confirmPasswordReset() {
  const em = document.getElementById('rec-email').value.trim().toLowerCase(), mat = document.getElementById('rec-matric').value.trim().toUpperCase(), np = document.getElementById('rec-newpass').value;
  if (np.length < 6) return alert('Minimum 6 characters required.');
  const u = state.users.find(x => x.email.toLowerCase() === em && x.matric.toUpperCase() === mat && x.role !== 'Admin');
  if (!u) return alert('No matching account found.');
  u.pass = np; await saveState(); closeModal(); showAuthMsg('Password updated! Please log in.', 'ok');
}

function updateAdminBadge() {
  const cnt = state.users.filter(u => u.role === 'Lecturer' && u.status === 'PENDING').length, b = document.getElementById('pending-lect-badge');
  if (b) { b.innerText = cnt; b.classList.toggle('hidden', cnt === 0); }
}

function getReadNotifKeys() {
  if (!currentUser) return [];
  try { return JSON.parse(localStorage.getItem('lq_read_notifs_' + currentUser.id) || '[]'); } catch (_) { return []; }
}
function getAllUserNotifications() {
  if (!currentUser) return [];
  const list = [];
  const enrolled = currentUser.enrolled || [];

  // 1. Consultation Reminders (Today/Tomorrow)
  if (currentUser.role !== 'Admin') {
    const today = new Date(), tmr = new Date(today); tmr.setDate(today.getDate() + 1);
    const tmrISO = tmr.toISOString().split('T')[0], todayISO = today.toISOString().split('T')[0];
    state.appointments.filter(a => (a.studentId === currentUser.id || a.lecturerId === currentUser.id) && a.status === 'APPROVED' && (a.dateISO === tmrISO || a.dateISO === todayISO))
      .forEach(a => list.push({ key: 'appt-rem-' + a.id, type: 'amber', icon: 'fa-bell', title: 'Consultation Reminder', text: `${a.subject} (${a.studentName} & ${a.lecturerName}) on ${a.dateISO} at ${a.time} (${a.location}).`, actionJs: "apptSubView='upcoming';toggleNotifPopover(false);navigate('appointments')", actionLabel: 'View' }));
  }

  // 2. Alternative Times Offered & New Quizzes (Student)
  if (currentUser.role === 'Student') {
    state.appointments.filter(a => a.studentId === currentUser.id && a.status === 'COUNTER_OFFERED')
      .forEach(a => list.push({ key: 'appt-co-' + a.id, type: 'purple', icon: 'fa-calendar-day', title: 'Alternative Times Offered', text: `${a.lecturerName} suggested ${a.proposedSlots.length} free slot(s) for ${a.subject}.`, actionJs: "apptSubView='upcoming';toggleNotifPopover(false);navigate('appointments')", actionLabel: 'Pick Time' }));

    state.quizzes.filter(q => enrolled.includes(q.subject) && !state.attempts.some(a => a.quizId === q.id && a.userId === currentUser.id))
      .forEach(q => list.push({ key: 'qz-new-' + q.id, type: 'amber', icon: 'fa-bolt', title: `New Quiz • ${q.subject}`, text: `Topic ${q.topic}: ${q.title}${q.dueDateISO ? ` (Due ${q.dueDateISO})` : ''}`, actionJs: `toggleNotifPopover(false);openQuizDetail('${q.id}');navigate('quizzes')`, actionLabel: 'Attempt' }));
  }

  // 3. New Pending Consultation Requests (Lecturer)
  if (currentUser.role === 'Lecturer') {
    state.appointments.filter(a => a.lecturerId === currentUser.id && a.state === 'upcoming' && a.status === 'PENDING')
      .forEach(a => list.push({ key: 'appt-pend-' + a.id, type: 'purple', icon: 'fa-calendar-plus', title: 'New Consultation Request', text: `${a.studentName} requested ${a.subject} on ${a.dateISO} (${a.time}).`, actionJs: "apptSubView='upcoming';toggleNotifPopover(false);navigate('appointments')", actionLabel: 'Review' }));
  }

  // 4. New Campus or Course Announcements (Student & Lecturer)
  if (currentUser.role !== 'Admin') {
    (state.announcements || []).filter(a => a.authorId !== currentUser.id && (a.scope === 'CAMPUS' || enrolled.includes(a.scope)))
      .slice(0, 5)
      .forEach(a => list.push({ key: 'ann-' + a.id, type: 'purple', icon: 'fa-bullhorn', title: `Announcement • ${a.scope}`, text: `${a.title}: ${a.body}`, actionJs: "toggleNotifPopover(false);navigate('dashboard')", actionLabel: 'Open' }));
  }

  // 5. Pending Lecturers & Reported Content (Admin)
  if (currentUser.role === 'Admin') {
    state.users.filter(u => u.role === 'Lecturer' && u.status === 'PENDING')
      .forEach(l => list.push({ key: 'adm-lect-' + l.id, type: 'amber', icon: 'fa-user-clock', title: 'Pending Lecturer Verification', text: `${l.name} (${l.matric}) is awaiting approval.`, actionJs: "toggleNotifPopover(false);navigate('admin')", actionLabel: 'Review' }));
    state.forums.filter(f => f.reported)
      .forEach(f => list.push({ key: 'adm-frep-' + f.id, type: 'red', icon: 'fa-flag', title: 'Reported Forum Post', text: `${f.subject}: "${f.title}" (${f.reportReason || 'Flagged'})`, actionJs: "toggleNotifPopover(false);navigate('admin')", actionLabel: 'Moderate' }));
    state.materials.filter(m => m.reported)
      .forEach(m => list.push({ key: 'adm-mrep-' + m.id, type: 'red', icon: 'fa-flag', title: 'Reported Study Material', text: `${m.subject}: "${m.title}" (${m.reportReason || 'Flagged'})`, actionJs: "toggleNotifPopover(false);navigate('admin')", actionLabel: 'Moderate' }));
  }

  // 6. Admin Warnings
  (currentUser.warnings || []).forEach((w, idx) => list.push({ key: 'warn-' + idx + '-' + w.slice(0, 16), type: 'red', icon: 'fa-circle-exclamation', title: 'Admin Notice', text: w, dismissIdx: idx }));
  return list;
}

function toggleNotifPopover(force) {
  const pop = document.getElementById('notif-popover');
  if (!pop) return;
  const show = typeof force === 'boolean' ? force : pop.classList.contains('hidden');
  pop.classList.toggle('hidden', !show);
  if (show) renderNotifications();
}
function markAllNotificationsRead() {
  if (!currentUser) return;
  localStorage.setItem('lq_read_notifs_' + currentUser.id, JSON.stringify(getAllUserNotifications().map(n => n.key)));
  renderNotifications();
}
function renderNotifications() {
  if (!currentUser) return;
  const all = getAllUserNotifications(), readKeys = new Set(getReadNotifKeys()), unread = all.filter(n => !readKeys.has(n.key)).length;
  const badge = document.getElementById('notif-bell-badge');
  if (badge) { badge.innerText = unread; badge.classList.toggle('hidden', unread === 0); }
  const listEl = document.getElementById('notif-popover-list');
  if (!listEl) return;
  if (!all.length) { listEl.innerHTML = `<p class="text-center text-slate-500 font-semibold py-6">You have no notifications.</p>`; return; }
  listEl.innerHTML = all.map(n => {
    const isUnread = !readKeys.has(n.key), bg = n.type === 'red' ? 'bg-red-50 border-red-200' : (n.type === 'amber' ? 'bg-amber-50 border-amber-200' : 'bg-purple-50 border-purple-200');
    return `<div class="rounded-2xl p-3 border ${bg} ${isUnread ? 'ring-1 ring-purple-500' : 'opacity-75'} space-y-1"><div class="flex justify-between items-start gap-2"><p class="font-extrabold text-purple-950 text-[11px]"><i class="fa-solid ${n.icon} mr-1"></i>${escapeHtml(n.title)} ${isUnread ? '<span class="inline-block w-2 h-2 rounded-full bg-purple-600 ml-1"></span>' : ''}</p>${typeof n.dismissIdx === 'number' ? `<button onclick="dismissWarning(${n.dismissIdx})" class="text-red-700 font-bold text-xs">✕</button>` : ''}</div><p class="text-[11px] text-slate-700 leading-snug">${escapeHtml(n.text)}</p>${n.actionJs ? `<div class="pt-1"><button onclick="${n.actionJs}" class="lq-heading bg-purple-700 text-white text-[9px] font-bold px-3 py-1 rounded-full">${n.actionLabel}</button></div>` : ''}</div>`;
  }).join('');
}
async function dismissWarning(i) { currentUser.warnings.splice(i, 1); await saveState(); renderNotifications(); }

async function awardStudentOnly(rm, xp) {
  if (!currentUser || currentUser.role !== 'Student') return;
  currentUser.rm = (currentUser.rm || 0) + rm; currentUser.xp = (currentUser.xp || 0) + xp; currentUser.lvl = currentUser.lvl || 1;
  while (currentUser.xp >= 100) { currentUser.xp -= 100; currentUser.lvl += 1; }
  await saveState();
}

function renderUserHeaderStrip(backJs = null) {
  const thumb = currentUser.photoDataUrl ? `<img src="${currentUser.photoDataUrl}" class="w-8 h-8 rounded-lg object-cover border border-purple-700" />` : renderVoxelCharacterSVG(currentUser, 32, true);
  const isStudent = currentUser.role === 'Student';
  return `<div class="flex flex-wrap items-center justify-between gap-4 mb-6 px-2"><div class="flex items-center space-x-3">${backJs ? `<button onclick="${backJs}" class="text-slate-900 hover:text-purple-700 text-lg font-bold mr-1"><i class="fa-solid fa-arrow-left"></i></button>` : ''}<div onclick="profileSubView='details';navigate('profile')" class="flex items-center space-x-2.5 cursor-pointer group">${thumb}<span class="lq-heading text-sm font-bold text-purple-800 underline group-hover:text-purple-950">${escapeHtml(currentUser.name)}</span></div></div>${isStudent ? `<div class="flex flex-wrap items-center gap-5"><div class="flex items-center space-x-2"><span class="w-6 h-6 rounded-full bg-amber-300 flex items-center justify-center text-purple-950 text-[10px] font-extrabold"><i class="fa-solid fa-coins"></i></span><span class="lq-heading text-xs font-bold text-slate-900">RM ${(currentUser.rm || 0).toLocaleString()}</span></div><div class="flex items-center space-x-2"><span class="w-6 h-6 rounded-full bg-purple-200 flex items-center justify-center text-purple-900 text-[10px]"><i class="fa-solid fa-star"></i></span><span class="lq-heading text-xs font-bold text-slate-900">LVL ${currentUser.lvl || 1}</span></div><div class="flex items-center space-x-2"><span class="w-6 h-6 rounded-full bg-yellow-200 flex items-center justify-center text-purple-900 text-[10px]"><i class="fa-solid fa-bolt"></i></span><span class="lq-heading text-xs font-bold text-slate-900">XP: ${currentUser.xp || 0}/100</span></div></div>` : `<span class="lq-heading text-xs font-bold bg-purple-200 text-purple-900 px-3.5 py-1 rounded-full">${currentUser.role.toUpperCase()} • ${escapeHtml(currentUser.school)}</span>`}</div>`;
}

function toggleSidebar(forceState) {
  const sidebar = document.getElementById('app-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const appScreen = document.getElementById('app-screen');
  if (!sidebar || !appScreen) return;
  const shouldOpen = typeof forceState === 'boolean' ? forceState : !sidebar.classList.contains('sidebar-open');
  sidebar.classList.toggle('sidebar-open', shouldOpen);
  if (backdrop) backdrop.classList.toggle('backdrop-open', shouldOpen);
  appScreen.classList.toggle('desktop-sidebar-open', shouldOpen);
}

function navigate(section, silent = false) {
  if (window.innerWidth < 768) toggleSidebar(false);
  if ((section === 'quests' || section === 'achievements' || section === 'grades' || section === 'calendar') && currentUser.role !== 'Student') section = currentUser.role === 'Admin' ? 'admin' : 'dashboard';
  if ((section === 'appointments' || section === 'dashboard') && currentUser.role === 'Admin') section = 'admin';
  if (section === 'admin' && currentUser.role !== 'Admin') section = 'dashboard';
  currentSection = section;
  localStorage.setItem('lq_last_section', section);
  if (!silent && quizTimerInterval && section !== 'quizzes') { clearInterval(quizTimerInterval); quizNav.running = false; }
  ['admin','dashboard','profile','enrolment','materials','forums','quizzes','grades','quests','achievements','leaderboards','calendar','appointments'].forEach(id => document.getElementById('nav-' + id)?.classList.remove('nav-item-active'));
  document.getElementById('nav-' + section)?.classList.add('nav-item-active');
  const titles = { admin:'Platform Management', dashboard:'Dashboard', profile:currentUser.role+' Profile', enrolment:'Subject Enrolment', materials:'Materials', forums:'Community', quizzes:'Quizzes', grades:'My Grades', quests:'Quests', achievements:'Achievements', leaderboards:'Leaderboards', calendar:'Study Calendar', appointments:'Appointment' };
  document.getElementById('page-subtitle').innerText = titles[section] || 'LearnQuest';
  ({ admin:renderAdminView, dashboard:renderDashboardView, profile:renderProfileView, enrolment:renderEnrolmentView, materials:renderMaterialsView, forums:renderForumsView, quizzes:renderQuizzesView, grades:renderGradesView, quests:renderQuestsView, achievements:renderAchievementsView, leaderboards:renderLeaderboardsView, calendar:renderCalendarView, appointments:renderAppointmentsView })[section]?.();
}

function openModal(html) { document.getElementById('modal-content').innerHTML = html; document.getElementById('modal-overlay').classList.remove('hidden'); }
function closeModal() { stagedMaterialFile = null; stagedForumFile = null; document.getElementById('modal-overlay').classList.add('hidden'); document.getElementById('modal-content').innerHTML = ''; }
let pendingConfirmAction = null;

function openConfirmModal({ title = 'Confirm Action', message = 'Are you sure?', confirmText = 'Delete', onConfirm }) {
  pendingConfirmAction = onConfirm;
  openModal(`
    <div class="space-y-4 max-w-md mx-auto text-center">
      <div class="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto text-xl shadow-sm">
        <i class="fa-solid fa-triangle-exclamation"></i>
      </div>
      <h3 class="lq-heading text-base font-bold text-purple-950">${escapeHtml(title)}</h3>
      <p class="text-xs text-slate-700 font-medium leading-relaxed">${escapeHtml(message)}</p>
      <div class="flex justify-center gap-3 pt-2">
        <button type="button" onclick="cancelConfirmModal()" class="px-5 py-2 rounded-full bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold shadow-sm">Cancel</button>
        <button type="button" onclick="executeConfirmModal()" class="lq-heading bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full text-xs font-extrabold shadow-sm">${escapeHtml(confirmText)}</button>
      </div>
    </div>
  `);
}

function cancelConfirmModal() {
  pendingConfirmAction = null;
  closeModal();
}

async function executeConfirmModal() {
  const action = pendingConfirmAction;
  pendingConfirmAction = null;
  closeModal();
  if (typeof action === 'function') await action();
}

/* =========================================================
   6. WORKSPACE VIEWS (PROFILE, ENROLMENT, MATERIALS, FORUMS, QUIZZES, ETC.)
   ========================================================= */
function computeWeakTopicsForUser(uid) {
  const map = {};
  state.attempts.filter(a => a.userId === uid).forEach(a => { const k = `${a.subject}|${a.topic}`; (map[k] = map[k] || []).push(a.pct); });
  return Object.keys(map).map(k => { const [subject, topic] = k.split('|'); return { subject, topic: parseInt(topic), avg: Math.round(map[k].reduce((x, y) => x + y, 0) / map[k].length) }; }).filter(x => x.avg < 60);
}

function renderProfileView() {
  ensureUserAvatar(currentUser);
  const vp = document.getElementById('viewport'), isStudent = currentUser.role === 'Student';
  const activePreviewGear = avatarPreviewTryOn || currentUser.equippedIds, displayPhoto = stagedProfilePhotoDataUrl || currentUser.photoDataUrl;
  const avatarVisual = displayPhoto ? `<img src="${displayPhoto}" class="w-36 h-36 rounded-2xl object-cover border-4 ${stagedProfilePhotoDataUrl ? 'border-yellow-400' : 'border-white'} shadow-lg mx-auto" />` : renderVoxelCharacterSVG(currentUser, 104, false, activePreviewGear, true);

  if (profileSubView === 'details') {
    vp.innerHTML = `
      <div class="lq-card-grad rounded-[36px] p-8 sm:p-12 max-w-3xl mx-auto">
        <div class="flex justify-between items-center mb-8">
          <button onclick="stagedProfilePhotoDataUrl=null;profileSubView='main';renderProfileView()" class="text-slate-900 text-xl font-bold"><i class="fa-solid fa-arrow-left"></i></button>
          <span class="lq-heading text-[10px] font-bold text-purple-800 bg-white/75 px-3 py-1 rounded-full shadow-sm">
            <i class="fa-solid fa-lock mr-1"></i>Profile Locked
          </span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div class="md:col-span-7 space-y-4 text-left pl-2">
            <p class="lq-heading text-xs font-bold text-purple-700">Name: <span class="text-slate-900 ml-2 uppercase">${escapeHtml(currentUser.name)}</span></p>
            <p class="lq-heading text-xs font-bold text-purple-700">Age: <span class="text-slate-900 ml-2">${currentUser.age}</span></p>
            <p class="lq-heading text-xs font-bold text-purple-700">Character: <span class="text-slate-900 ml-2 uppercase">${currentUser.gender === 'female' ? 'Female' : 'Male'}</span></p>
            <p class="lq-heading text-xs font-bold text-purple-700">School: <span class="text-slate-900 ml-2 uppercase">${escapeHtml(currentUser.school)}</span></p>
            <p class="lq-heading text-xs font-bold text-purple-700">${isStudent ? 'Matric:' : 'Staff ID:'} <span class="text-slate-900 ml-2">${escapeHtml(currentUser.matric)}</span></p>
            <p class="lq-heading text-xs font-bold text-purple-700">E-mail: <span class="font-sans text-slate-800 ml-2">${escapeHtml(currentUser.email)}</span></p>
          </div>
          <div class="md:col-span-5 flex flex-col items-center space-y-3">
            <div class="w-48 h-56 rounded-3xl bg-gray-300/80 shadow-inner flex items-center justify-center overflow-hidden border-4 border-white/60 p-2">${avatarVisual}</div>
            ${!stagedProfilePhotoDataUrl ? `
              <label class="lq-heading text-[10px] bg-white text-purple-900 font-bold px-4 py-2 rounded-full shadow cursor-pointer">Choose Profile Picture<input type="file" id="profile-photo-input" accept="image/*" class="hidden" onchange="stageProfilePhoto(event)" /></label>
              ${currentUser.photoDataUrl ? `<button onclick="removeSavedProfilePhoto()" class="text-[10px] text-red-700 font-bold underline">Remove Photo (Use Character)</button>` : ''}
            ` : `
              <div class="bg-amber-50 border border-amber-300 rounded-2xl p-3 w-full text-center space-y-2 shadow">
                <p class="text-[10px] font-bold text-amber-950 truncate">Selected: ${escapeHtml(stagedProfilePhotoName)}</p>
                <div class="flex justify-center gap-2">
                  <button onclick="confirmProfilePhotoUpload()" class="lq-heading bg-lime-600 text-white text-[10px] font-bold px-3.5 py-1.5 rounded-full">Upload Photo</button>
                  <button onclick="cancelStagedProfilePhoto()" class="lq-heading bg-red-600 text-white text-[10px] font-bold px-3.5 py-1.5 rounded-full">Cancel</button>
                </div>
              </div>`}
          </div>
        </div>
      </div>`;
    return;
  }

  if (profileSubView === 'customize') {
    const cardsHtml = (shopCatalog[shopCategory] || []).filter(item => !item.gender || item.gender === currentUser.gender).map(item => {
      const catKey = shopCategory.toLowerCase(), isEquipped = currentUser.equippedIds[catKey] === item.id;
      const isTrying = avatarPreviewTryOn && avatarPreviewTryOn[catKey] === item.id && !isEquipped;
      if (!isStudent) {
        return `<div class="bg-white/85 rounded-2xl p-2.5 flex flex-col items-center justify-between h-40 border ${isEquipped ? 'border-purple-700 ring-2 ring-purple-600' : 'border-white/60'} shadow-sm"><span class="lq-heading text-[8px] font-extrabold px-2 py-0.5 rounded-full bg-green-200 text-green-900">UNLOCKED</span>${renderItemThumbnailSVG(shopCategory, item.id)}<p class="text-[10px] font-bold text-slate-900 truncate w-full text-center">${item.name}</p><button onclick="equipAvatarItem('${shopCategory}','${item.id}')" class="w-full py-1 rounded-full text-[9px] font-bold uppercase ${isEquipped ? 'bg-purple-800 text-yellow-300' : 'bg-lime-600 text-white'}">${isEquipped ? 'Equipped' : 'Apply'}</button></div>`;
      }
      const owned = (currentUser.inventory || []).includes(item.id);
      if (shopMode === 'Inventory' && !owned) return '';
      const priceLabel = item.cost === 0 ? 'FREE' : `RM ${item.cost}`;
      return `<div class="bg-white/85 rounded-2xl p-2.5 flex flex-col items-center justify-between h-44 border ${isEquipped ? 'border-purple-700 ring-2 ring-purple-600' : (isTrying ? 'border-amber-500 ring-2 ring-amber-400' : 'border-white/60')} shadow-sm"><div class="w-full flex justify-between items-center"><span class="lq-heading text-[8px] font-extrabold px-2 py-0.5 rounded-full ${item.cost === 0 ? 'bg-purple-200 text-purple-900' : 'bg-yellow-300 text-purple-950'}">${priceLabel}</span>${!owned ? `<button onclick="tryOnItem('${shopCategory}','${item.id}')" class="text-[9px] font-bold text-purple-700 underline">Try</button>` : ''}</div>${renderItemThumbnailSVG(shopCategory, item.id)}<p class="text-[10px] font-bold text-slate-900 truncate w-full text-center">${item.name}</p>${shopMode === 'Buy' ? (owned ? `<button onclick="equipAvatarItem('${shopCategory}','${item.id}')" class="w-full py-1 rounded-full text-[9px] font-bold uppercase ${isEquipped ? 'bg-purple-800 text-yellow-300' : 'bg-lime-600 text-white'}">${isEquipped ? 'Equipped' : 'Apply'}</button>` : `<button onclick="buyAvatarItem('${item.id}',${item.cost},'${shopCategory}')" class="w-full py-1 rounded-full text-[9px] font-bold uppercase bg-lime-600 hover:bg-lime-700 text-white">Buy (${priceLabel})</button>`) : `<button onclick="equipAvatarItem('${shopCategory}','${item.id}')" class="w-full py-1 rounded-full text-[9px] font-bold uppercase ${isEquipped ? 'bg-purple-800 text-yellow-300' : 'bg-lime-600 text-white'}">${isEquipped ? 'Equipped' : 'Apply'}</button>`}</div>`;
    }).join('');

    vp.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch max-w-5xl mx-auto">
        <div class="lg:col-span-8 lq-card-grad rounded-[32px] p-6 border border-purple-300 flex flex-col justify-between">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div class="flex items-center space-x-3">
                <button onclick="avatarPreviewTryOn=null;profileSubView='main';renderProfileView()" class="text-slate-900 text-lg font-bold"><i class="fa-solid fa-arrow-left"></i></button>
                ${isStudent ? `<span class="lq-heading text-xs font-bold text-slate-900">Balance: RM ${(currentUser.rm || 0).toLocaleString()}</span>` : `<span class="lq-heading text-xs font-bold text-purple-900">All Wardrobe Items Unlocked</span>`}
              </div>
              ${isStudent ? `<div class="flex items-center space-x-5"><button onclick="shopMode='Buy';renderProfileView()" class="lq-heading text-xs font-bold ${shopMode === 'Buy' ? 'text-yellow-400 drop-shadow' : 'text-slate-900'}">Buy</button><button onclick="shopMode='Inventory';renderProfileView()" class="lq-heading text-xs font-bold ${shopMode === 'Inventory' ? 'text-yellow-400 drop-shadow' : 'text-slate-900'}">Inventory</button></div>` : ''}
            </div>
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4 bg-white/65 py-2.5 px-4 rounded-2xl">
              <div class="flex items-center gap-2">
                <span class="lq-heading text-[10px] font-bold text-purple-900">CHARACTER:</span>
                <span class="lq-heading text-[10px] font-extrabold px-3.5 py-1 rounded-full bg-purple-800 text-yellow-300 shadow">
                  <i class="fa-solid fa-lock mr-1"></i>${currentUser.gender === 'female' ? 'Female' : 'Male'}
                </span>
              </div>
              <div class="flex items-center gap-2">
                <span class="lq-heading text-[10px] font-bold text-purple-900">SKIN:</span>
                ${SKIN_TONES.map(t => `<button onclick="switchSkinTone('${t.id}')" style="background:${t.base}" class="w-5 h-5 rounded-full border-2 ${currentUser.skinTone === t.id ? 'border-purple-900 scale-110' : 'border-white'} shadow-sm"></button>`).join('')}
              </div>
            </div>
            ${currentUser.gender === 'female' ? `
              <div class="flex flex-wrap items-center justify-between gap-3 mb-4 bg-white/65 py-2.5 px-4 rounded-2xl">
                <div class="flex items-center gap-2">
                  <span class="lq-heading text-[10px] font-bold text-purple-900">STYLE:</span>
                  <button onclick="switchAvatarHijab(false)" class="lq-heading text-[10px] font-extrabold px-3.5 py-1 rounded-full transition ${!currentUser.hijab ? 'bg-purple-800 text-yellow-300 shadow' : 'bg-gray-200 text-slate-700'}">Non-Hijab</button>
                  <button onclick="switchAvatarHijab(true)" class="lq-heading text-[10px] font-extrabold px-3.5 py-1 rounded-full transition ${currentUser.hijab ? 'bg-purple-800 text-yellow-300 shadow' : 'bg-gray-200 text-slate-700'}">Hijab</button>
                </div>
                ${currentUser.hijab ? `
                  <div class="flex items-center gap-2">
                    <span class="lq-heading text-[10px] font-bold text-purple-900">HIJAB COLOR:</span>
                    ${HIJAB_COLORS.map(c => `<button onclick="switchHijabColor('${c.id}')" style="background:${c.base}" class="w-5 h-5 rounded-full border-2 ${currentUser.hijabColor === c.id ? 'border-purple-900 scale-110' : 'border-white'} shadow-sm"></button>`).join('')}
                  </div>
                ` : ''}
              </div>
            ` : ''}
            ${(currentUser.gender === 'male' || !currentUser.hijab) ? `
              <div class="flex flex-wrap items-center justify-between gap-3 mb-4 bg-white/65 py-2.5 px-4 rounded-2xl">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="lq-heading text-[10px] font-bold text-purple-900 mr-1">HAIRSTYLE:</span>
                  ${(currentUser.gender === 'female' ? FEMALE_HAIRSTYLES : MALE_HAIRSTYLES).map(hs => `
                    <button onclick="switchHairStyle('${hs.id}')" class="text-[10px] font-extrabold px-3 py-1 rounded-full transition ${currentUser.hairStyle === hs.id ? 'bg-purple-800 text-yellow-300 shadow' : 'bg-gray-200 text-slate-700 hover:bg-purple-100'}">${hs.name}</button>
                  `).join('')}
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="lq-heading text-[10px] font-bold text-purple-900">HAIR:</span>
                  ${HAIR_COLORS.map(c => `<button onclick="switchHairColor('${c.id}')" style="background:${c.mid}" class="w-5 h-5 rounded-full border-2 ${currentUser.hairColor === c.id ? 'border-purple-900 scale-110' : 'border-white'} shadow-sm"></button>`).join('')}
                </div>
              </div>
            ` : ''}
            <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
              <div class="sm:col-span-3 space-y-2.5">${['Clothes','Pants','Accessories'].map(cat => `<button onclick="shopCategory='${cat}';renderProfileView()" class="w-full text-left py-1.5 px-3 rounded-xl lq-heading text-xs font-bold ${shopCategory === cat ? 'bg-purple-800 text-yellow-300 shadow' : 'text-slate-900 hover:bg-white/50'}">${cat}</button>`).join('')}</div>
              <div class="sm:col-span-9 grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-80 overflow-y-auto custom-scroll pr-1">${cardsHtml}</div>
            </div>
          </div>
        </div>
        <div class="lg:col-span-4 lq-card-grad rounded-[32px] p-6 flex flex-col justify-between items-center min-h-[430px]">
          <div class="text-center">
            <h3 class="lq-heading text-sm font-bold text-purple-800">Character Preview</h3>
            ${avatarPreviewTryOn ? `<span class="text-[10px] bg-amber-200 text-amber-950 font-bold px-2.5 py-0.5 rounded-full">Trying On Preview</span>` : ''}
          </div>
          <div class="my-auto text-center space-y-3">
            ${renderVoxelCharacterSVG(currentUser, 114, false, activePreviewGear, true)}
            <div class="text-[10px] font-bold text-purple-950 space-y-0.5 pt-2">
              <p>${getItemObj('Accessories', activePreviewGear.accessories).name}</p>
              <p>${getItemObj('Clothes', activePreviewGear.clothes).name}</p>
              <p>${getItemObj('Pants', activePreviewGear.pants).name}</p>
            </div>
          </div>
          <div class="flex gap-3">
            ${avatarPreviewTryOn ? `<button onclick="avatarPreviewTryOn=null;renderProfileView()" class="text-xs font-bold text-red-700 underline">Reset Preview</button>` : ''}
            <button onclick="avatarPreviewTryOn=null;profileSubView='main';renderProfileView()" class="lq-heading text-xs font-bold text-purple-700 underline">Done</button>
          </div>
        </div>
      </div>`;
    return;
  }

  const weak = computeWeakTopicsForUser(currentUser.id), attCnt = state.attempts.filter(a => a.userId === currentUser.id).length;
  vp.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch max-w-4xl mx-auto">
      <div class="lg:col-span-8 lq-card-grad rounded-[36px] p-6 sm:p-8 flex flex-col justify-between">
        <div>${renderUserHeaderStrip()}</div>
        <div class="lq-subcard-grad rounded-3xl p-6 shadow-inner border border-white/60">
          <h3 class="lq-heading text-xs sm:text-sm font-bold text-purple-800 text-center mb-4">${isStudent ? 'Learning Recommendations' : `${currentUser.role} Workspace`}</h3>
          <div class="space-y-2.5 text-center">
            ${!isStudent ? `<p class="text-xs font-semibold text-purple-900">${currentUser.role === 'Lecturer' ? 'Upload course files in Materials, generate verified Exam Quizzes in Quizzes, and manage consultations in Appointments.' : 'Verify Lecturer registrations, delete user accounts, and moderate content in Management.'}</p>`
              : (attCnt === 0 ? `<p class="text-xs font-semibold text-purple-900">Enrol in subjects and attempt quizzes. Topics scoring below 60% will appear here automatically.</p>`
              : (weak.length ? weak.map(w => `<div><button onclick="activeMaterialSubject='${w.subject}';activeMaterialTopic=${w.topic};activeMaterialCategory='ALL';navigate('materials')" class="lq-heading text-xs font-bold text-purple-700 underline">${w.subject} Topic ${w.topic} (${w.avg}% Avg - Study Materials)</button></div>`).join('')
              : `<p class="text-xs font-bold text-green-800">All attempted quiz topics are at 60% mastery or above!</p>`))}
          </div>
        </div>
      </div>
      <div class="lg:col-span-4 lq-card-grad rounded-[36px] p-6 flex flex-col justify-between items-center min-h-[360px]">
        <h3 class="lq-heading text-sm font-bold text-purple-800">Avatar</h3>
        <div class="my-auto text-center space-y-2">
          ${avatarVisual}
          <div class="pt-2 text-[10px] font-bold text-purple-950 space-y-0.5">
            <p>${currentUser.gender === 'female' ? 'Female Character' : 'Male Character'}</p>
            <p>${getItemObj('Clothes', currentUser.equippedIds.clothes).name}</p>
            <p>${getItemObj('Pants', currentUser.equippedIds.pants).name}</p>
          </div>
        </div>
        <div class="flex gap-4">
          <button onclick="profileSubView='customize';renderProfileView()" class="lq-heading text-xs font-bold text-purple-600 underline">Customize</button>
          <button onclick="profileSubView='details';renderProfileView()" class="lq-heading text-xs font-bold text-purple-600 underline">Photo / Bio</button>
        </div>
      </div>
    </div>`;
}

async function switchAvatarGender() {
  return alert('Character gender is locked after registration.');
}

async function switchHairStyle(id) { currentUser.hairStyle = id; currentUser.photoDataUrl = null; await saveState(); renderProfileView(); }
async function switchHairColor(id) { currentUser.hairColor = id; currentUser.photoDataUrl = null; await saveState(); renderProfileView(); }
async function switchSkinTone(t) { currentUser.skinTone = t; currentUser.photoDataUrl = null; await saveState(); renderProfileView(); }
async function switchAvatarHijab(val) { currentUser.hijab = val; currentUser.photoDataUrl = null; await saveState(); renderProfileView(); }
async function switchHijabColor(c) { currentUser.hijabColor = c; currentUser.photoDataUrl = null; await saveState(); renderProfileView(); }
function tryOnItem(cat, id) { avatarPreviewTryOn = { ...(avatarPreviewTryOn || currentUser.equippedIds), [cat.toLowerCase()]: id }; renderProfileView(); }
function stageProfilePhoto(e) {
  const input = e.target;
  const f = input.files && input.files[0];
  if (!f) return;
  if (!f.type.startsWith('image/')) {
    input.value = '';
    return alert('Please choose a valid image file (JPG, PNG, or WebP).');
  }

  stagedProfilePhotoName = f.name;
  const reader = new FileReader();
  reader.onerror = () => alert('Failed to read the selected image.');
  reader.onload = () => {
    const img = new Image();
    img.onerror = () => alert('Could not load the selected image.');
    img.onload = () => {
      // Resize & compress to 256x256 JPEG so it stays well under Firestore's 1MB limit
      const maxDim = 256;
      const scale = Math.min(maxDim / img.width, maxDim / img.height, 1);
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);

      stagedProfilePhotoDataUrl = canvas.toDataURL('image/jpeg', 0.78);
      input.value = '';
      renderProfileView();
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(f);
}

async function confirmProfilePhotoUpload() {
  if (!stagedProfilePhotoDataUrl) return alert('No photo selected.');
  currentUser.photoDataUrl = stagedProfilePhotoDataUrl;
  stagedProfilePhotoDataUrl = null;
  stagedProfilePhotoName = null;
  await saveState();
  renderProfileView();
}
function cancelStagedProfilePhoto() { stagedProfilePhotoDataUrl = null; stagedProfilePhotoName = null; renderProfileView(); }
function removeSavedProfilePhoto() {
  openConfirmModal({
    title: 'Remove Profile Photo?',
    message: 'Remove your uploaded profile picture and switch back to your voxel character?',
    confirmText: 'Remove Photo',
    onConfirm: async () => {
      currentUser.photoDataUrl = null;
      await saveState();
      renderProfileView();
    }
  });
}
function openEditBioModal() {
  return alert('Profile editing is disabled.');
}
async function saveBioChanges() {
  return;
}
async function buyAvatarItem(id, cost, cat) { if (currentUser.role !== 'Student' || currentUser.inventory.includes(id)) return; if ((currentUser.rm || 0) < cost) return alert(`Insufficient RM! Costs RM ${cost}.`); currentUser.rm -= cost; currentUser.inventory.push(id); await equipAvatarItem(cat, id); }
async function equipAvatarItem(cat, id) { currentUser.photoDataUrl = null; currentUser.equippedIds[cat.toLowerCase()] = id; avatarPreviewTryOn = null; await saveState(); renderProfileView(); }

function renderEnrolmentView() {
  const vp = document.getElementById('viewport');
  const isAdmin = currentUser.role === 'Admin';
  if (isAdmin || enrolmentSubView === 'table') {
    const listCodes = isAdmin ? state.subjects.map(s => s.code) : currentUser.enrolled;
    const rows = listCodes.map(code => { const s = state.subjects.find(x => x.code === code) || { code, title: 'USM Course', type: 'E', unit: 3 }; return `<tr class="border-t border-purple-900/40 text-center"><td class="py-3 px-3 lq-heading text-xs font-bold text-purple-800">${s.code}</td><td class="py-3 px-4 lq-heading text-xs font-semibold text-purple-700">${s.title}</td><td class="py-3 px-3 lq-heading text-xs font-bold text-purple-800">${s.type}</td><td class="py-3 px-3 lq-heading text-xs font-bold text-purple-800">${s.unit}</td></tr>`; }).join('');
    vp.innerHTML = `<div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto"><div class="flex justify-between items-center mb-4">${isAdmin ? `<span class="lq-heading text-xs font-bold text-purple-800"><i class="fa-solid fa-shield-halved mr-1"></i>Auto-Enrolled in All USM Subjects</span>` : `<button onclick="enrolmentSubView='add';renderEnrolmentView()" class="lq-heading text-sm font-bold text-purple-700 underline">Manage Subject</button>`}<span class="text-xs font-bold text-purple-900">Enrolled: ${listCodes.length}</span></div><div class="overflow-x-auto rounded-xl border border-purple-900/60 bg-white/45"><table class="w-full border-collapse"><thead><tr class="border-b border-purple-900/60 text-center bg-white/60 lq-heading text-xs text-purple-700"><th class="py-3 px-3">CODE</th><th class="py-3 px-4">TITLE</th><th class="py-3 px-3">TYPE</th><th class="py-3 px-3">UNIT</th></tr></thead><tbody>${rows || `<tr><td colspan="4" class="py-8 text-center text-xs font-bold text-purple-900">Click Manage Subject above to enrol!</td></tr>`}</tbody></table></div></div>`;
    return;
  }
  const isAdd = enrolmentSubView === 'add';
  const enrolSchool = document.getElementById('enrol-school-filter')?.value || 'ALL';
  const enrolSem = document.getElementById('enrol-sem-filter')?.value || 'ALL';
  const basePool = isAdd
    ? state.subjects.filter(s => !currentUser.enrolled.includes(s.code))
    : state.subjects.filter(s => currentUser.enrolled.includes(s.code));
  const filteredSubjects = basePool.filter(s =>
    (enrolSchool === 'ALL' || (s.school || 'COMPUTER SCIENCES') === enrolSchool) &&
    (enrolSem === 'ALL' || (s.semester || 'Semester I') === enrolSem)
  );
  const listLabel = isAdd ? 'Available to Add' : 'Currently Enrolled';
  vp.innerHTML = `<div class="lq-card-grad rounded-[36px] max-w-3xl mx-auto overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[320px]"><div class="md:col-span-9 p-8 flex flex-col justify-between border-r border-purple-900/30"><button onclick="enrolmentSubView='table';renderEnrolmentView()" class="text-slate-900 text-lg font-bold text-left"><i class="fa-solid fa-arrow-left"></i></button><div class="space-y-4"><div class="grid grid-cols-2 gap-2"><select id="enrol-school-filter" onchange="renderEnrolmentView()" class="lq-input bg-white text-[11px] font-bold"><option value="ALL">All Schools</option><option value="COMPUTER SCIENCES" ${enrolSchool==='COMPUTER SCIENCES'?'selected':''}>School of Computer Sciences</option><option value="MATHEMATICAL SCIENCES" ${enrolSchool==='MATHEMATICAL SCIENCES'?'selected':''}>Mathematical Sciences</option><option value="MANAGEMENT" ${enrolSchool==='MANAGEMENT'?'selected':''}>Management</option></select><select id="enrol-sem-filter" onchange="renderEnrolmentView()" class="lq-input bg-white text-[11px] font-bold"><option value="ALL">All Semesters</option><option value="Semester I" ${enrolSem==='Semester I'?'selected':''}>Semester I</option><option value="Semester II" ${enrolSem==='Semester II'?'selected':''}>Semester II</option><option value="KSCP" ${enrolSem==='KSCP'?'selected':''}>KSCP</option></select></div><input type="text" id="enrol-code-input" list="usm-codes" placeholder="${filteredSubjects.length ? 'Select or enter Subject Code' : (isAdd ? 'All subjects already enrolled' : 'No enrolled subjects to delete')}" class="lq-input bg-white font-bold uppercase" /><datalist id="usm-codes">${filteredSubjects.map(s => `<option value="${s.code}">${s.title}</option>`).join('')}</datalist><div class="flex justify-end"><button onclick="${isAdd ? 'enrolAddSubject()' : 'enrolDeleteSubject()'}" class="lq-heading lq-yellow-pill text-purple-900 font-extrabold px-8 py-2 rounded-full text-xs">${isAdd ? 'ADD' : 'DELETE'}</button></div></div><p class="text-[11px] text-purple-900 font-semibold text-right">${listLabel}: ${filteredSubjects.length ? filteredSubjects.map(s => s.code).join(', ') : 'None'}</p></div><div class="md:col-span-3 p-6 flex flex-col justify-center items-center space-y-4 bg-white/20"><button onclick="enrolmentSubView='add';renderEnrolmentView()" class="lq-heading text-xs font-bold underline ${isAdd ? 'text-purple-950' : 'text-purple-600'}">Add Subject</button><button onclick="enrolmentSubView='delete';renderEnrolmentView()" class="lq-heading text-xs font-bold underline ${!isAdd ? 'text-purple-950' : 'text-purple-600'}">Delete Subject</button></div></div>`;
}
async function enrolAddSubject() { const c = document.getElementById('enrol-code-input').value.trim().toUpperCase(); if (!state.subjects.some(s => s.code === c)) return alert('Invalid USM Subject Code.'); if (!currentUser.enrolled.includes(c)) { currentUser.enrolled.push(c); await saveState(); } enrolmentSubView = 'table'; renderEnrolmentView(); }
function enrolDeleteSubject() {
  const c = document.getElementById('enrol-code-input').value.trim().toUpperCase();
  if (!c) return alert('Enter a Subject Code to delete.');
  if (!currentUser.enrolled.includes(c)) return alert(`You are not enrolled in ${c}.`);

  const subj = state.subjects.find(s => s.code === c);
  const label = subj ? `${subj.code} (${subj.title})` : c;

  openConfirmModal({
    title: 'Drop Course?',
    message: `Are you sure you want to remove ${label} from your enrolled subjects?`,
    confirmText: 'Drop Course',
    onConfirm: async () => {
      currentUser.enrolled = currentUser.enrolled.filter(x => x !== c);
      await saveState();
      enrolmentSubView = 'table';
      renderEnrolmentView();
    }
  });
}

function renderMaterialsView() {
  const vp = document.getElementById('viewport');
  const searchEl = document.getElementById('mat-search');
  const wasSearchFocused = document.activeElement === searchEl;
  const rawQ = searchEl ? searchEl.value : '';
  const q = rawQ.toLowerCase();
  const codes = (currentUser.role === 'Admin' ? state.subjects.map(s => s.code) : currentUser.enrolled).filter(c => c.toLowerCase().includes(q));

  // STEP 1: Subject Cards
  if (!activeMaterialSubject) {
    vp.innerHTML = `
      <div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto min-h-[420px]">
        <div class="flex flex-wrap justify-between items-center gap-4 mb-8">
          <button onclick="openUploadMaterialModal()" class="lq-heading text-xs sm:text-sm font-bold text-purple-800 underline"><i class="fa-solid fa-upload mr-1.5"></i>Upload</button>
          <input type="text" id="mat-search" oninput="renderMaterialsView()" value="${escapeHtml(rawQ)}" placeholder="Search.." class="bg-white rounded-full px-5 py-2 text-xs font-bold w-64 shadow" />
        </div>
        ${!codes.length
          ? `<p class="text-center py-14 text-xs font-bold text-purple-950">Enrol in subjects first under Subject Enrolment.</p>`
          : `<div class="grid grid-cols-1 sm:grid-cols-3 gap-6">${codes.map(c => `
              <button onclick="activeMaterialSubject='${c}';activeMaterialTopic=null;activeMaterialCategory='ALL';renderMaterialsView()" class="lq-subject-btn rounded-3xl h-32 flex flex-col items-center justify-center">
                <span class="lq-heading text-base font-bold text-purple-800 underline">${c}</span>
                <span class="text-[11px] font-bold text-purple-900">${state.materials.filter(m => m.subject === c).length} file(s)</span>
              </button>`).join('')}</div>`}
      </div>`;
    if (wasSearchFocused) {
      const el = document.getElementById('mat-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    }
    return;
  }

  // STEP 2: Topic Folders (TOPIC 1 to TOPIC 6, matching Quizzes layout)
  if (!activeMaterialTopic) {
    vp.innerHTML = `
      <div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto min-h-[420px]">
        <div class="flex flex-wrap justify-between items-center gap-4 mb-6">
          <button onclick="activeMaterialSubject=null;activeMaterialTopic=null;renderMaterialsView()" class="lq-heading text-sm font-bold text-purple-900"><i class="fa-solid fa-arrow-left mr-2"></i>${activeMaterialSubject} Topics</button>
          <button onclick="openUploadMaterialModal('${activeMaterialSubject}', 1)" class="lq-heading lq-yellow-pill px-5 py-2 rounded-full text-xs font-extrabold text-purple-950">+ Upload File</button>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-6">
          ${[1, 2, 3, 4, 5, 6].map(t => `
            <button onclick="activeMaterialTopic=${t};activeMaterialCategory='ALL';renderMaterialsView()" class="lq-subject-btn rounded-3xl h-28 flex flex-col items-center justify-center">
              <span class="lq-heading text-sm font-bold text-purple-800 underline"><i class="fa-solid fa-folder mr-1.5"></i>TOPIC ${t}</span>
              <span class="text-[10px] font-bold text-purple-900 mt-1">${state.materials.filter(m => m.subject === activeMaterialSubject && Number(m.topic) === t).length} file(s)</span>
            </button>`).join('')}
        </div>
      </div>`;
    return;
  }

  // STEP 3: Inside Selected Topic Folder + Category Filter Buttons
  const filterTabs = [
    { id: 'ALL', label: 'All' },
    { id: 'Lecture Note', label: 'Lecture Note' },
    { id: 'Past Year Paper', label: 'Past Year Paper' },
    { id: 'Tutorial', label: 'Tutorial' },
    { id: 'Student Shared Note', label: 'Student Note' }
  ];

  const files = state.materials.filter(m => {
    if (m.subject !== activeMaterialSubject || Number(m.topic) !== Number(activeMaterialTopic)) return false;
    if (activeMaterialCategory !== 'ALL') {
      if (activeMaterialCategory === 'Tutorial') {
        if (m.category !== 'Tutorial' && m.category !== 'Tutorial Summary') return false;
      } else if (m.category !== activeMaterialCategory) {
        return false;
      }
    }
    return !q || m.title.toLowerCase().includes(q) || m.fileName.toLowerCase().includes(q);
  });

  warmUpMaterialsInBackground(files);

  vp.innerHTML = `
    <div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto min-h-[420px]">
      <div class="flex flex-wrap justify-between items-center gap-4 mb-4">
        <button onclick="activeMaterialTopic=null;activeMaterialCategory='ALL';renderMaterialsView()" class="lq-heading text-sm font-bold text-purple-900">
          <i class="fa-solid fa-arrow-left mr-2"></i>${activeMaterialSubject} : TOPIC ${activeMaterialTopic}
        </button>
        <div class="flex flex-wrap items-center gap-2">
          <input type="text" id="mat-search" oninput="renderMaterialsView()" value="${escapeHtml(rawQ)}" placeholder="Search files.." class="bg-white rounded-full px-4 py-2 text-xs font-bold w-48 shadow" />
          <button onclick="openUploadMaterialModal('${activeMaterialSubject}', ${activeMaterialTopic})" class="lq-heading lq-yellow-pill px-5 py-2 rounded-full text-xs font-extrabold text-purple-950">+ Upload File</button>
        </div>
      </div>

      <!-- Category Filter Buttons -->
      <div class="flex flex-wrap items-center gap-2 mb-5">
        ${filterTabs.map(tab => `
          <button onclick="activeMaterialCategory='${tab.id}';renderMaterialsView()" class="lq-heading text-[10px] font-extrabold px-4 py-1.5 rounded-full transition shadow-sm ${activeMaterialCategory === tab.id ? 'bg-purple-800 text-yellow-300' : 'bg-white/85 text-purple-950 hover:bg-purple-100'}">
            ${tab.label}
          </button>`).join('')}
      </div>

      <div class="space-y-3 max-h-96 overflow-y-auto custom-scroll pr-1">
        ${!files.length
          ? `<p class="text-center text-xs font-bold text-purple-900 py-12 bg-white/50 rounded-3xl">No ${activeMaterialCategory === 'ALL' ? '' : activeMaterialCategory + ' '}files found in Topic ${activeMaterialTopic}.</p>`
          : files.map(m => `
            <div class="bg-white/90 rounded-2xl p-4 flex flex-wrap justify-between items-center gap-3 shadow-sm">
              <div>
                <span class="text-[10px] font-bold uppercase bg-purple-200 text-purple-900 px-2.5 py-0.5 rounded-full">${escapeHtml(m.category)} • Topic ${m.topic}</span>
                <h4 class="font-bold text-sm text-purple-950 mt-1"><i class="fa-solid fa-file-lines text-purple-700 mr-1.5"></i>${escapeHtml(m.title)}</h4>
                <p class="text-[11px] text-slate-600">${escapeHtml(m.fileName)} (${(m.fileSize / 1024).toFixed(1)} KB) • By ${escapeHtml(m.uploaderName)}</p>
              </div>
              <div class="flex flex-wrap gap-2">
                <button onclick="summarizeMaterialForStudent('${m.id}')" class="bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-extrabold px-3.5 py-1.5 rounded-full shadow-sm"><i class="fa-solid fa-book-open-reader mr-1"></i>Final Exam Guide</button>
                ${currentUser.role === 'Lecturer' ? `<button onclick="openAIQuizGeneratorModal('${m.id}')" class="bg-amber-300 hover:bg-amber-400 text-purple-950 text-[10px] font-extrabold px-3.5 py-1.5 rounded-full">AI to Quiz</button>` : ''}
                <button onclick="previewUploadedFile('${m.fileId}','${escapeHtml(m.fileName)}','${m.mimeType}')" class="bg-purple-100 text-purple-900 text-[11px] font-bold px-3.5 py-1.5 rounded-full">View</button>
                <button onclick="downloadUploadedFile('${m.fileId}','${escapeHtml(m.fileName)}')" class="lq-heading bg-purple-700 text-white text-[10px] font-bold px-4 py-1.5 rounded-full">Download</button>
                ${(currentUser.role !== 'Admin' && currentUser.id !== m.uploaderId) ? `<button onclick="flagMaterial('${m.id}')" class="bg-red-100 hover:bg-red-200 text-red-700 text-[10px] font-bold px-3 py-1.5 rounded-full" title="Report Material"><i class="fa-solid fa-flag mr-1"></i>Report</button>` : ''}
                ${(currentUser.role === 'Admin' || currentUser.id === m.uploaderId) ? `<button onclick="removeMaterial('${m.id}')" class="bg-red-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-full">Delete</button>` : ''}
              </div>
            </div>`).join('')}
      </div>
    </div>`;

  if (wasSearchFocused) {
    const el = document.getElementById('mat-search');
    if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  }
}

function openUploadMaterialModal(pre = '', preTop = 1) {
  const opts = currentUser.role === 'Admin' ? state.subjects.map(s => s.code) : currentUser.enrolled;
  if (!opts.length) return alert('Enrol in a subject first.');
  stagedMaterialFile = null;
  openModal(`<form onsubmit="submitMaterialUpload(event)" class="space-y-4 max-w-xl mx-auto"><h3 class="lq-heading text-base font-bold text-purple-900">Upload Material</h3><div class="grid grid-cols-2 gap-3"><select id="up-mat-subj" class="lq-input bg-white font-bold">${opts.map(c => `<option value="${c}" ${c === pre ? 'selected' : ''}>${c}</option>`).join('')}</select><select id="up-mat-topic" class="lq-input bg-white font-bold">${[1,2,3,4,5,6].map(t => `<option value="${t}" ${Number(t) === Number(preTop) ? 'selected' : ''}>Topic ${t}</option>`).join('')}</select></div><select id="up-mat-cat" class="lq-input bg-white font-bold">${currentUser.role === 'Lecturer' ? `<option>Lecture Note</option><option>Past Year Paper</option><option>Tutorial</option>` : `<option>Student Shared Note</option><option>Tutorial Summary</option>`}</select><input type="text" id="up-mat-title" required placeholder="Material Title" class="lq-input bg-white font-bold" /><div><input type="file" id="up-mat-file" onchange="onStageMaterialFile(event)" class="w-full bg-white rounded-2xl p-2.5 text-xs border border-purple-300" /><div id="staged-mat-preview" class="hidden mt-2 bg-amber-50 border border-amber-300 rounded-2xl p-3 flex justify-between items-center"><span id="staged-mat-name" class="text-xs font-bold text-amber-950 truncate"></span><button type="button" onclick="clearStagedMaterialFile()" class="bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shrink-0">Cancel Selected File</button></div></div><div id="mat-upload-progress" class="hidden text-xs font-bold text-purple-900 text-center">Uploading &amp; indexing file...</div><div class="flex justify-end gap-2"><button type="button" onclick="closeModal()" class="px-5 py-2 rounded-full bg-white text-xs font-bold">Cancel</button><button type="submit" id="mat-upload-btn" class="lq-heading lq-yellow-pill px-6 py-2 rounded-full text-xs font-extrabold">Upload File</button></div></form>`);
}
function onStageMaterialFile(e) { const f = e.target.files[0]; if (!f) return; stagedMaterialFile = f; document.getElementById('staged-mat-name').innerText = `${f.name} (${(f.size / 1024).toFixed(1)} KB)`; document.getElementById('staged-mat-preview').classList.remove('hidden'); const t = document.getElementById('up-mat-title'); if (!t.value.trim()) t.value = f.name.replace(/\.[^/.]+$/, ''); }
function clearStagedMaterialFile() { stagedMaterialFile = null; document.getElementById('up-mat-file').value = ''; document.getElementById('staged-mat-preview').classList.add('hidden'); }
async function submitMaterialUpload(e) {
  e.preventDefault(); if (!stagedMaterialFile) return alert('Choose a file first.');
  document.getElementById('mat-upload-progress').classList.remove('hidden'); document.getElementById('mat-upload-btn').disabled = true;
  try {
    const fid = 'file-' + Date.now(), titleVal = document.getElementById('up-mat-title').value.trim(), fileRef = stagedMaterialFile;
    await storeFileBlob(fid, fileRef);
    const subj = document.getElementById('up-mat-subj').value;
    const newMat = { id: 'mat-' + Date.now(), fileId: fid, subject: subj, topic: parseInt(document.getElementById('up-mat-topic').value), category: document.getElementById('up-mat-cat').value, title: titleVal, fileName: fileRef.name, fileSize: fileRef.size, mimeType: fileRef.type || 'application/octet-stream', uploaderId: currentUser.id, uploaderName: currentUser.name, uploaderRole: currentUser.role, uploadedAt: new Date().toLocaleDateString() };
    state.materials.unshift(newMat); getCleanMaterialData(newMat).catch(() => {}); stagedMaterialFile = null;
    await awardStudentOnly(15, 15); await saveState(); closeModal(); activeMaterialSubject = subj; activeMaterialTopic = newMat.topic; activeMaterialCategory = 'ALL'; renderMaterialsView();
  } catch (err) { alert(err.message); document.getElementById('mat-upload-progress').classList.add('hidden'); document.getElementById('mat-upload-btn').disabled = false; }
}
async function downloadUploadedFile(fid, name) { const b = await getFileBlob(fid); if (!b) return alert('File not found.'); const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
async function previewUploadedFile(fid, name, mime) {
  const b = await getFileBlob(fid); if (!b) return alert('File not found.'); const u = URL.createObjectURL(b);
  let body = `<p class="text-xs text-center py-8 font-bold">Click Download below to open ${escapeHtml(name)}.</p>`;
  if (mime.startsWith('image/')) body = `<img src="${u}" class="max-h-96 mx-auto rounded-2xl" />`;
  else if (mime === 'application/pdf') body = `<iframe src="${u}" class="w-full h-96 rounded-2xl border"></iframe>`;
  else if (mime.startsWith('text/') || /\.(txt|md|csv)$/i.test(name)) body = `<pre class="bg-white p-4 rounded-2xl text-xs max-h-80 overflow-auto whitespace-pre-wrap">${escapeHtml(await b.text())}</pre>`;
  openModal(`<div class="space-y-4"><div class="flex justify-between"><h3 class="lq-heading text-xs font-bold">${escapeHtml(name)}</h3><button onclick="closeModal()">✕</button></div>${body}<div class="flex justify-end"><button onclick="downloadUploadedFile('${fid}','${name}')" class="lq-heading lq-yellow-pill px-5 py-2 rounded-full text-xs font-extrabold">Download</button></div></div>`);
}
function removeMaterial(id) {
  const m = state.materials.find(x => x.id === id);
  if (!m) return;
  openConfirmModal({
    title: 'Delete Study Material?',
    message: `Are you sure you want to permanently delete "${m.title}" (${m.fileName})?`,
    confirmText: 'Delete File',
    onConfirm: async () => {
      if (currentUser.role === 'Admin' && currentUser.id !== m.uploaderId) {
        const w = prompt('Notice reason for uploader:', 'Inappropriate file removed: ' + m.fileName);
        if (w === null) return;
        const up = state.users.find(u => u.id === m.uploaderId);
        if (up) (up.warnings = up.warnings || []).push(w);
      }
      await deleteFileBlob(m.fileId);
      state.materials = state.materials.filter(x => x.id !== id);
      await saveState();
      if (currentSection === 'admin') renderAdminView(); else renderMaterialsView();
    }
  });
}

function renderForumsView() {
  const vp = document.getElementById('viewport');
  const searchEl = document.getElementById('forum-search');
  const wasSearchFocused = document.activeElement === searchEl;
  const rawQ = searchEl ? searchEl.value : '';
  const q = rawQ.toLowerCase();
  const allowed = currentUser.role === 'Admin' ? state.subjects.map(s => s.code) : currentUser.enrolled;
  const posts = state.forums.filter(f => (currentUser.role === 'Admin' || allowed.includes(f.subject)) && (f.title.toLowerCase().includes(q) || f.subject.toLowerCase().includes(q)));
  vp.innerHTML = `<div class="lq-card-grad rounded-[36px] p-6 sm:p-8 max-w-4xl mx-auto min-h-[420px]"><div class="flex flex-wrap justify-between items-center gap-4 mb-6"><button onclick="openNewForumModal()" class="lq-heading text-xs sm:text-sm font-bold text-purple-800 underline"><i class="fa-solid fa-plus mr-1.5"></i>Add Post</button><input type="text" id="forum-search" oninput="renderForumsView()" value="${escapeHtml(rawQ)}" placeholder="Search.." class="bg-white rounded-full px-5 py-2 text-xs font-bold w-64 shadow" /></div><div class="space-y-5 max-h-[460px] overflow-y-auto custom-scroll pr-2">${!posts.length ? `<p class="text-center text-xs font-bold text-purple-900 py-12 bg-white/50 rounded-3xl">No forum posts yet.</p>` : posts.map(p => `<div class="lq-subcard-grad rounded-3xl p-6 shadow-md space-y-3"><div class="flex justify-between items-start"><div><h4 class="lq-heading text-xs font-bold text-purple-800 underline">${escapeHtml(p.authorName)} (${p.authorRole})</h4><p class="text-sm font-bold text-purple-950 mt-0.5">${escapeHtml(p.title)}</p></div><span class="lq-heading bg-yellow-300 text-purple-950 text-[10px] font-extrabold px-3 py-0.5 rounded-full">${p.subject}</span></div><p class="text-xs text-slate-800 whitespace-pre-line">${escapeHtml(p.body)}</p>${p.fileId ? `<div class="bg-gray-300/80 rounded-2xl p-3 flex justify-between items-center text-xs font-bold"><span><i class="fa-solid fa-paperclip mr-1"></i>${escapeHtml(p.fileName)}</span><button onclick="previewUploadedFile('${p.fileId}','${escapeHtml(p.fileName)}','${p.mimeType}')" class="bg-white px-3 py-1 rounded-full text-[10px]">View</button></div>` : ''}<div class="flex justify-end items-center gap-2"><span class="lq-heading text-[11px] font-bold text-purple-800">${p.likes} likes</span><button onclick="toggleLikeForum(${p.id})" class="w-7 h-7 rounded-full bg-gray-300 text-pink-600 text-xs"><i class="fa-solid fa-heart"></i></button><button onclick="openReplyModal(${p.id})" class="w-7 h-7 rounded-full bg-gray-300 text-purple-900 text-xs"><i class="fa-solid fa-reply"></i></button>${(currentUser.role !== 'Admin' && currentUser.id !== p.authorId) ? `<button onclick="flagForumPost(${p.id})" class="w-7 h-7 rounded-full bg-gray-300 text-red-700 text-xs" title="Report Post"><i class="fa-solid fa-flag"></i></button>` : ''}${(currentUser.role === 'Admin' || currentUser.id === p.authorId) ? `<button onclick="adminDeleteForum(${p.id},'${p.authorId}')" class="bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">Delete</button>` : ''}</div><div class="pt-2 border-t border-purple-300/60 space-y-2">${(p.replies || []).map(r => `<div class="bg-white/60 rounded-xl p-2.5 flex justify-between text-xs"><div><strong class="text-purple-900">${escapeHtml(r.authorName)}:</strong> ${escapeHtml(r.text)}</div><button onclick="likeReply(${p.id},${r.id})" class="text-[10px] font-bold text-pink-700"><i class="fa-solid fa-heart mr-1"></i>${r.likes}</button></div>`).join('')}</div></div>`).join('')}</div></div>`;
  if (wasSearchFocused) {
    const el = document.getElementById('forum-search');
    if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  }
}
function openNewForumModal() {
  const list = currentUser.role === 'Admin' ? state.subjects.map(s => s.code) : currentUser.enrolled; if (!list.length) return alert('Enrol in a subject first.');
  stagedForumFile = null;
  openModal(`<form onsubmit="submitForumPost(event)" class="space-y-4 max-w-xl mx-auto"><h3 class="lq-heading text-base font-bold text-purple-900">Add Forum Post</h3><select id="fp-subj" class="lq-input bg-white font-bold">${list.map(c => `<option>${c}</option>`).join('')}</select><input type="text" id="fp-title" required placeholder="Question Title" class="lq-input bg-white font-bold" /><textarea id="fp-body" rows="3" required placeholder="Details..." class="w-full bg-white rounded-2xl p-3 text-xs font-semibold"></textarea><div><input type="file" id="fp-file" accept="image/*,.pdf,.txt" onchange="onStageForumFile(event)" class="w-full bg-white rounded-2xl p-2 text-xs border border-purple-300" /><div id="staged-forum-preview" class="hidden mt-2 bg-amber-50 border border-amber-300 rounded-2xl p-3 flex justify-between items-center"><span id="staged-forum-name" class="text-xs font-bold truncate"></span><button type="button" onclick="clearStagedForumFile()" class="bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">Cancel Selected File</button></div></div><div class="flex justify-end gap-2"><button type="button" onclick="closeModal()" class="px-4 py-2 rounded-full bg-white text-xs font-bold">Cancel</button><button type="submit" class="lq-heading lq-yellow-pill px-6 py-2 rounded-full text-xs font-extrabold">Publish</button></div></form>`);
}
function onStageForumFile(e) { const f = e.target.files[0]; if (!f) return; stagedForumFile = f; document.getElementById('staged-forum-name').innerText = f.name; document.getElementById('staged-forum-preview').classList.remove('hidden'); }
function clearStagedForumFile() { stagedForumFile = null; document.getElementById('fp-file').value = ''; document.getElementById('staged-forum-preview').classList.add('hidden'); }
async function submitForumPost(e) {
  e.preventDefault(); let fid = null, fname = null, ftype = null;
  if (stagedForumFile) { fid = 'fatt-' + Date.now(); fname = stagedForumFile.name; ftype = stagedForumFile.type; await storeFileBlob(fid, stagedForumFile); }
  state.forums.unshift({ id: Date.now(), subject: document.getElementById('fp-subj').value, title: document.getElementById('fp-title').value.trim(), body: document.getElementById('fp-body').value.trim(), fileId: fid, fileName: fname, mimeType: ftype, authorId: currentUser.id, authorName: currentUser.name, authorRole: currentUser.role, likes: 0, likedBy: [], reported: false, createdAt: new Date().toLocaleString(), replies: [] });
  stagedForumFile = null; await awardStudentOnly(10, 15); await saveState(); closeModal(); renderForumsView();
}
function openReplyModal(pid) { openModal(`<div class="space-y-4 max-w-lg mx-auto"><h3 class="lq-heading text-sm font-bold">Reply</h3><textarea id="rep-text" rows="3" class="w-full bg-white rounded-2xl p-3 text-xs"></textarea><div class="flex justify-end gap-2"><button onclick="closeModal()" class="px-4 py-2 rounded-full bg-white text-xs font-bold">Cancel</button><button onclick="submitReply(${pid})" class="lq-heading lq-yellow-pill px-6 py-2 rounded-full text-xs font-extrabold">Reply</button></div></div>`); }
async function submitReply(pid) { const txt = document.getElementById('rep-text').value.trim(); if (!txt) return; const p = state.forums.find(x => x.id === pid); if (p) p.replies.push({ id: Date.now(), authorId: currentUser.id, authorName: currentUser.name, text: txt, likes: 0, likedBy: [] }); await awardStudentOnly(10, 10); await saveState(); closeModal(); renderForumsView(); }
async function toggleLikeForum(pid) { const p = state.forums.find(x => x.id === pid); if (!p || (p.likedBy = p.likedBy || []).includes(currentUser.id)) return; p.likedBy.push(currentUser.id); p.likes += 1; const au = state.users.find(u => u.id === p.authorId); if (au) au.likesReceived = (au.likesReceived || 0) + 1; await saveState(); renderForumsView(); }
async function likeReply(pid, rid) { const p = state.forums.find(x => x.id === pid), r = p?.replies.find(x => x.id === rid); if (!r || (r.likedBy = r.likedBy || []).includes(currentUser.id)) return; r.likedBy.push(currentUser.id); r.likes += 1; const au = state.users.find(u => u.id === r.authorId); if (au) au.likesReceived = (au.likesReceived || 0) + 1; await saveState(); renderForumsView(); }
function flagForumPost(pid) {
  openReportModal('forum', pid);
}

function flagMaterial(matId) {
  openReportModal('material', matId);
}

function openReportModal(targetType, targetId) {
  const isForum = targetType === 'forum';
  const item = isForum
    ? state.forums.find(x => x.id === targetId)
    : state.materials.find(x => x.id === targetId);
  if (!item) return;

  const reasons = isForum
    ? ['Sexual Content', 'Hate Speech / Harassment', 'Spam / Irrelevant', 'Plagiarism / Cheating', 'Misinformation', 'Other']
    : ['Sexual Content', 'Hate Speech / Harassment', 'Spam / Irrelevant', 'Copyright / Plagiarism', 'Corrupted / Wrong File', 'Other'];

  openModal(`
    <form onsubmit="submitContentReport(event, '${targetType}', '${targetId}')" class="space-y-4 max-w-md mx-auto">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0"><i class="fa-solid fa-flag"></i></div>
        <div>
          <h3 class="lq-heading text-sm font-bold text-purple-950">Report ${isForum ? 'Forum Post' : 'Study Material'}</h3>
          <p class="text-[11px] text-slate-600 truncate max-w-[260px]">${escapeHtml(item.title)}</p>
        </div>
      </div>
      <div>
        <label class="lq-heading block text-[10px] font-bold text-purple-900 mb-1.5 ml-1">REASON FOR REPORT</label>
        <select id="report-reason" required class="lq-input bg-white font-bold">
          <option value="" disabled selected>-- Select a reason --</option>
          ${reasons.map(r => `<option value="${r}">${r}</option>`).join('')}
        </select>
      </div>
      <div>
        <label class="lq-heading block text-[10px] font-bold text-purple-900 mb-1.5 ml-1">ADDITIONAL DETAILS (OPTIONAL)</label>
        <textarea id="report-details" rows="3" placeholder="Explain the issue briefly for the administrator..." class="w-full bg-white rounded-2xl p-3 text-xs font-medium border border-purple-200 outline-none focus:ring-2 focus:ring-purple-600"></textarea>
      </div>
      <div class="flex justify-end gap-2 pt-1">
        <button type="button" onclick="closeModal()" class="px-5 py-2 rounded-full bg-white text-xs font-bold">Cancel</button>
        <button type="submit" class="lq-heading bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full text-xs font-extrabold">Submit Report</button>
      </div>
    </form>
  `);
}

async function submitContentReport(e, targetType, targetId) {
  e.preventDefault();
  const reason = document.getElementById('report-reason').value;
  const details = document.getElementById('report-details').value.trim();
  if (!reason) return alert('Please select a reason for reporting.');

  const item = targetType === 'forum'
    ? state.forums.find(x => String(x.id) === String(targetId))
    : state.materials.find(x => String(x.id) === String(targetId));

  if (!item) return closeModal();

  item.reported = true;
  item.reportReason = reason;
  item.reportDetails = details;
  item.reportedBy = currentUser.name;
  item.reportedAt = new Date().toLocaleString();

  await saveState();
  closeModal();
  alert('Report submitted to the Administrator for review.');
}

async function adminIgnoreForumReport(pid) {
  const p = state.forums.find(x => x.id === pid);
  if (!p) return;
  p.reported = false;
  delete p.reportReason;
  delete p.reportDetails;
  delete p.reportedBy;
  delete p.reportedAt;
  await saveState();
  renderAdminView();
}

async function adminIgnoreMaterialReport(matId) {
  const m = state.materials.find(x => x.id === matId);
  if (!m) return;
  m.reported = false;
  delete m.reportReason;
  delete m.reportDetails;
  delete m.reportedBy;
  delete m.reportedAt;
  await saveState();
  renderAdminView();
}

function adminDeleteForum(pid, aid) {
  const p = state.forums.find(x => x.id === pid);
  if (!p) return;
  const isOwnPost = currentUser.id === p.authorId;
  openConfirmModal({
    title: 'Delete Forum Post?',
    message: isOwnPost
      ? `Are you sure you want to permanently delete your post "${p.title}"?`
      : `Delete "${p.title}" by ${p.authorName} and send a guideline warning to the author?`,
    confirmText: 'Delete Post',
    onConfirm: async () => {
      if (p.fileId) await deleteFileBlob(p.fileId);
      if (!isOwnPost && currentUser.role === 'Admin') {
        const au = state.users.find(u => u.id === aid);
        if (au) (au.warnings = au.warnings || []).push('Your forum post was removed for violating guidelines.');
      }
      state.forums = state.forums.filter(x => x.id !== pid);
      await saveState();
      if (currentSection === 'admin') renderAdminView();
      else renderForumsView();
    }
  });
}

function renderQuizzesView() {
  const vp = document.getElementById('viewport');
  const subjs = currentUser.role === 'Admin' ? state.subjects.map(s => s.code) : currentUser.enrolled;
  const lectBtns = currentUser.role === 'Lecturer' ? `
    <div class="flex flex-wrap gap-2">
      <button onclick="openAIQuizGeneratorModal()" class="lq-heading bg-amber-300 hover:bg-amber-400 text-purple-950 px-4 py-2 rounded-full text-[10px] font-extrabold shadow"><i class="fa-solid fa-bolt mr-1"></i>AI Exam Quiz</button>
      <button onclick="openCreateQuizModal('${quizNav.subject || ''}',${quizNav.topic || 1})" class="lq-heading lq-yellow-pill px-4 py-2 rounded-full text-[10px] font-extrabold text-purple-950">+ Manual Quiz</button>
    </div>` : '';

  if (quizNav.step === 'subjects') {
    vp.innerHTML = `<div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto min-h-[420px]">${renderUserHeaderStrip()}<div class="flex flex-wrap justify-between items-center mb-6"><h3 class="lq-heading text-sm font-bold text-purple-800">Subjects</h3>${lectBtns}</div>${!subjs.length ? `<p class="text-center py-12 text-xs font-bold">Enrol in subjects first.</p>` : `<div class="grid grid-cols-1 sm:grid-cols-3 gap-6">${subjs.map(c => `<button onclick="quizNav={step:'topics',subject:'${c}',topic:1,quizObj:null,running:false,lastReview:null};renderQuizzesView()" class="lq-subject-btn rounded-3xl h-32 flex flex-col items-center justify-center"><span class="lq-heading text-base font-bold text-purple-800 underline">${c}</span><span class="text-[11px] font-bold text-purple-900">${state.quizzes.filter(q => q.subject === c).length} quiz(zes)</span></button>`).join('')}</div>`}</div>`;
    return;
  }
  if (quizNav.step === 'topics') {
    vp.innerHTML = `<div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto min-h-[420px]">${renderUserHeaderStrip("quizNav.step='subjects';renderQuizzesView()")}<div class="flex flex-wrap justify-between items-center mb-6"><h3 class="lq-heading text-sm font-bold text-purple-800">${quizNav.subject}</h3>${lectBtns}</div><div class="grid grid-cols-2 sm:grid-cols-3 gap-6">${[1,2,3,4,5,6].map(t => `<button onclick="quizNav.step='quizzes';quizNav.topic=${t};renderQuizzesView()" class="lq-subject-btn rounded-3xl h-28 flex flex-col items-center justify-center"><span class="lq-heading text-sm font-bold text-purple-800 underline">TOPIC ${t}</span><span class="text-[10px] font-bold">${state.quizzes.filter(q => q.subject === quizNav.subject && q.topic === t).length} quiz(zes)</span></button>`).join('')}</div></div>`;
    return;
  }
  if (quizNav.step === 'quizzes') {
    const list = state.quizzes.filter(q => q.subject === quizNav.subject && q.topic === quizNav.topic);
    vp.innerHTML = `<div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto min-h-[420px]">${renderUserHeaderStrip("quizNav.step='topics';renderQuizzesView()")}<div class="flex flex-wrap justify-between items-center mb-6"><h3 class="lq-heading text-sm font-bold text-purple-800">${quizNav.subject} : TOPIC ${quizNav.topic}</h3>${lectBtns}</div>${!list.length ? `<p class="text-center py-14 text-xs font-bold">No quizzes published for this topic yet.</p>` : `<div class="grid grid-cols-1 sm:grid-cols-3 gap-6">${list.map((q, i) => `<button onclick="openQuizDetail('${q.id}')" class="lq-subject-btn rounded-3xl h-36 p-4 flex flex-col items-center justify-center space-y-1"><span class="lq-heading text-sm font-bold text-purple-800 underline">QUIZ ${i + 1}</span><span class="text-xs font-bold line-clamp-1">${escapeHtml(q.title)}</span>${q.sourceMaterialName ? `<span class="text-[9px] bg-purple-200 px-2 py-0.5 rounded-full font-bold truncate max-w-full">Source: ${escapeHtml(q.sourceMaterialName)}</span>` : ''}</button>`).join('')}</div>`}</div>`;
    return;
  }

  const qObj = quizNav.quizObj;
  const isStaff = currentUser.role === 'Admin' || currentUser.role === 'Lecturer';

  // ADMIN & LECTURER VIEW: Read-Only Quiz Inspector + Student Marks Table (No Attempt Button)
  if (isStaff) {
    const allQuizAttempts = state.attempts.filter(a => a.quizId === qObj.id);
    const byStudent = {};
    allQuizAttempts.forEach(a => {
      if (!byStudent[a.userId]) byStudent[a.userId] = [];
      byStudent[a.userId].push(a);
    });

    const studentRows = Object.keys(byStudent).map(uid => {
      const stu = state.users.find(u => u.id === uid) || { name: 'Unknown Student', matric: '-' };
      const atts = byStudent[uid];
      const latest = atts[atts.length - 1];
      const bestPct = Math.max(...atts.map(x => x.pct));
      return { stu, count: atts.length, latest, bestPct };
    });

    const avgPct = studentRows.length ? Math.round(studentRows.reduce((acc, r) => acc + r.bestPct, 0) / studentRows.length) : 0;
    const passCount = studentRows.filter(r => r.bestPct >= 60).length;

    vp.innerHTML = `
      <div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto space-y-6">
        ${renderUserHeaderStrip("quizNav.step='quizzes';renderQuizzesView()")}
        <div class="text-center">
          <span class="lq-heading text-[10px] font-bold bg-purple-900 text-yellow-300 px-3 py-1 rounded-full uppercase">${currentUser.role} Inspector Mode • Attempts Disabled</span>
          <h3 class="lq-heading text-sm sm:text-base font-bold text-purple-950 mt-2">${qObj.subject} : TOPIC ${qObj.topic} : ${escapeHtml(qObj.title)}</h3>
          <p class="text-[11px] font-semibold text-purple-800 mt-1">By ${escapeHtml(qObj.authorName)} • Duration: ${qObj.duration} mins • Max Attempts: ${qObj.maxAttempts} • ${qObj.questions.length} Question(s)</p>
          ${(currentUser.role === 'Lecturer' || currentUser.role === 'Admin') ? `<div class="mt-3"><button onclick="deleteQuiz('${qObj.id}')" class="lq-heading bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold px-4 py-1.5 rounded-full shadow-sm"><i class="fa-solid fa-trash-can mr-1"></i>Delete Quiz</button></div>` : ''}
        </div>

        <!-- Student Marks & Performance Summary -->
        <div class="bg-white/90 rounded-3xl p-5 border border-purple-200 space-y-4">
          <div class="flex flex-wrap justify-between items-center gap-3">
            <h4 class="lq-heading text-xs font-extrabold text-purple-950 uppercase"><i class="fa-solid fa-chart-column mr-1.5 text-purple-700"></i>Student Marks (${studentRows.length} Student${studentRows.length === 1 ? '' : 's'})</h4>
            <div class="flex gap-2 text-[10px] font-bold">
              <span class="bg-purple-100 text-purple-900 px-3 py-1 rounded-full">Avg Best: ${avgPct}%</span>
              <span class="bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full">Passed (≥60%): ${passCount}/${studentRows.length}</span>
            </div>
          </div>
          ${!studentRows.length ? `<p class="text-xs text-center text-slate-600 font-semibold py-4">No students have attempted this quiz yet.</p>` : `
            <div class="overflow-x-auto rounded-2xl border border-purple-200">
              <table class="w-full text-left text-xs border-collapse">
                <thead>
                  <tr class="bg-purple-900 text-yellow-300 lq-heading text-[10px]">
                    <th class="py-2.5 px-3">Student</th>
                    <th class="py-2.5 px-3">Matric No</th>
                    <th class="py-2.5 px-3 text-center">Attempts</th>
                    <th class="py-2.5 px-3 text-center">Latest Mark</th>
                    <th class="py-2.5 px-3 text-center">Best %</th>
                    <th class="py-2.5 px-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-purple-100 bg-white">
                  ${studentRows.map(r => `
                    <tr>
                      <td class="py-2.5 px-3 font-bold text-purple-950">${escapeHtml(r.stu.name)}</td>
                      <td class="py-2.5 px-3 text-slate-700">${escapeHtml(r.stu.matric)}</td>
                      <td class="py-2.5 px-3 text-center font-bold">${r.count}/${qObj.maxAttempts}</td>
                      <td class="py-2.5 px-3 text-center font-bold">${r.latest.score}/${r.latest.total} (${r.latest.pct}%)</td>
                      <td class="py-2.5 px-3 text-center font-extrabold text-purple-900">${r.bestPct}%</td>
                      <td class="py-2.5 px-3 text-center">
                        <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full ${r.bestPct >= 60 ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}">${r.bestPct >= 60 ? 'Mastered' : 'Weak (<60%)'}</span>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>

        <!-- Quiz Content & Answer Key Preview -->
        <div class="bg-white/90 rounded-3xl p-5 border border-purple-200 space-y-3">
          <h4 class="lq-heading text-xs font-extrabold text-purple-950 uppercase"><i class="fa-solid fa-list-check mr-1.5 text-purple-700"></i>Quiz Questions &amp; Answer Key</h4>
          <div class="space-y-3 max-h-96 overflow-y-auto custom-scroll pr-1">
            ${qObj.questions.map((q, i) => `
              <div class="bg-purple-50/75 rounded-2xl p-4 border border-purple-200 text-xs space-y-1.5">
                <div class="flex justify-between items-start gap-2">
                  <p class="font-bold text-purple-950">${i + 1}. ${escapeHtml(q.prompt)}</p>
                  <span class="text-[9px] font-extrabold bg-purple-200 text-purple-900 px-2 py-0.5 rounded-full shrink-0">${q.type}</span>
                </div>
                ${q.options && q.options.length ? `
                  <ul class="pl-4 list-disc space-y-0.5 text-slate-700">
                    ${q.options.map(opt => `<li class="${opt.trim().toLowerCase() === String(q.answer).trim().toLowerCase() ? 'font-extrabold text-emerald-800' : ''}">${escapeHtml(opt)}${opt.trim().toLowerCase() === String(q.answer).trim().toLowerCase() ? ' ✓' : ''}</li>`).join('')}
                  </ul>
                ` : ''}
                <p class="text-emerald-800 font-bold">Correct Answer: ${escapeHtml(q.answer)}</p>
                ${q.explanation ? `<p class="text-[11px] text-slate-600"><em>Explanation: ${escapeHtml(q.explanation)}</em></p>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      </div>`;
    return;
  }

  // STUDENT VIEW
  const myAtt = state.attempts.filter(a => a.quizId === qObj.id && a.userId === currentUser.id);
  const latest = myAtt[myAtt.length - 1];
  if (!quizNav.running) {
    const reviewHtml = quizNav.lastReview ? `<div class="mt-6 bg-white/90 rounded-3xl p-5 border border-purple-300 space-y-3"><h4 class="lq-heading text-xs font-extrabold text-purple-950 uppercase">Detailed Answer &amp; Explanation Review</h4>${quizNav.lastReview.map((r, idx) => `<div class="p-3.5 rounded-2xl border text-xs ${r.isCorrect ? 'bg-emerald-50 border-emerald-300' : 'bg-red-50 border-red-300'} space-y-1"><p class="font-bold text-slate-900">${idx + 1}. ${escapeHtml(r.prompt)}</p><p>Your Answer: <strong>${escapeHtml(r.userAns || '(Blank)')}</strong> ${r.isCorrect ? '✓' : `✕ &nbsp;|&nbsp; Correct Answer: <strong class="text-emerald-800">${escapeHtml(r.correctAns)}</strong>`}</p>${r.explanation ? `<p class="text-[11px] text-slate-700 pt-1"><em>Why: ${escapeHtml(r.explanation)}</em></p>` : ''}</div>`).join('')}</div>` : '';
    vp.innerHTML = `<div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto">${renderUserHeaderStrip("quizNav.step='quizzes';quizNav.lastReview=null;renderQuizzesView()")}<h3 class="lq-heading text-sm font-bold text-purple-800 text-center mb-4">${qObj.subject} : TOPIC ${qObj.topic} : ${escapeHtml(qObj.title)}</h3><div class="grid grid-cols-1 md:grid-cols-12 gap-6"><div class="md:col-span-7 bg-purple-400/45 rounded-[28px] p-6 min-h-[220px] flex flex-col justify-between"><h4 class="lq-heading text-xs font-bold text-purple-900">YOUR PERFORMANCE</h4>${!myAtt.length ? `<p class="text-xs font-bold text-center my-auto">No attempts yet.</p>` : `<div class="space-y-2 my-auto"><p class="text-xs font-bold">Latest: ${latest.pct}% (${latest.pct < 60 ? 'Weak Topic <60%' : 'Mastered'})</p><p class="text-[11px] font-semibold">History: ${myAtt.map(a => a.pct + '%').join(' → ')}</p></div>`}<p class="text-[10px] font-semibold">By ${escapeHtml(qObj.authorName)} ${qObj.sourceMaterialName ? `• Material Preserved: ${escapeHtml(qObj.sourceMaterialName)}` : ''}</p></div><div class="md:col-span-5 bg-purple-400/45 rounded-[28px] p-6 flex flex-col justify-center items-center space-y-3"><p class="lq-heading text-xs font-bold">ATTEMPT: ${myAtt.length} / ${qObj.maxAttempts}</p><p class="lq-heading text-xs font-bold">LATEST SCORE: ${latest ? `${latest.score}/${latest.total}` : `0/${qObj.questions.length}`}</p><p class="lq-heading text-xs font-bold">DURATION: ${qObj.duration} MINS</p>${myAtt.length < qObj.maxAttempts ? `<button onclick="beginQuizRun()" class="lq-heading lq-yellow-pill text-purple-900 font-extrabold px-8 py-2.5 rounded-full text-xs">ATTEMPT</button>` : ''}</div></div>${reviewHtml}</div>`;
    return;
  }

  vp.innerHTML = `<div class="lq-card-grad rounded-[36px] p-8 max-w-3xl mx-auto"><div class="flex justify-between items-center mb-6"><h3 class="lq-heading text-sm font-bold text-purple-900">${escapeHtml(qObj.title)}</h3><span id="live-quiz-timer" class="lq-heading text-xs bg-yellow-300 px-4 py-1.5 rounded-full font-extrabold">--:--</span></div><div class="space-y-4">${qObj.questions.map((q, i) => `<div class="bg-white/85 p-4 rounded-2xl space-y-2 text-xs"><p class="font-bold text-purple-950">${i + 1}. ${escapeHtml(q.prompt)}</p>${q.type === 'SA' ? `<input type="text" id="ans-${i}" placeholder="Type exact technical term..." class="lq-input bg-purple-50 font-bold" />` : q.options.map(opt => `<label class="flex items-center space-x-2 cursor-pointer py-0.5"><input type="radio" name="ans-${i}" value="${escapeHtml(opt)}" /><span>${escapeHtml(opt)}</span></label>`).join('')}</div>`).join('')}</div><div class="mt-6 flex justify-end gap-3"><button onclick="cancelQuizRun()" class="px-5 py-2 rounded-full bg-white text-xs font-bold">Cancel</button><button onclick="finishQuizRun()" class="lq-heading lq-yellow-pill px-8 py-2.5 rounded-full text-xs font-extrabold">SUBMIT</button></div></div>`;
  updateTimerDisplay();
}

function openAIQuizGeneratorModal(preId = '') {
  if (currentUser.role !== 'Lecturer') return;
  const enrolled = currentUser.enrolled || [];
  if (!enrolled.length) return alert('Please enrol in at least one subject under Subject Enrolment first.');
  const preMat = preId ? state.materials.find(m => m.id === preId) : null;
  const initSubj = (preMat && enrolled.includes(preMat.subject)) ? preMat.subject : enrolled[0];
  const initTopic = preMat ? preMat.topic : 1;

  openModal(`
    <div class="space-y-4 max-w-xl mx-auto">
      <div class="flex justify-between items-center">
        <h3 class="lq-heading text-base font-bold text-purple-900"><i class="fa-solid fa-bolt text-amber-500 mr-1.5"></i>AI Exam Quiz Builder</h3>
        <span class="bg-green-100 text-green-900 text-[10px] font-bold px-2.5 py-1 rounded-full">Enrolled Subjects Only</span>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="text-xs font-bold text-purple-900">1. Choose Subject</label>
          <select id="ai-subj-filter" onchange="filterAIMaterialList()" class="lq-input bg-white font-bold mt-1">
            ${enrolled.map(c => `<option value="${c}" ${c === initSubj ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="text-xs font-bold text-purple-900">2. Choose Topic</label>
          <select id="ai-topic-filter" onchange="filterAIMaterialList()" class="lq-input bg-white font-bold mt-1">
            ${[1,2,3,4,5,6].map(t => `<option value="${t}" ${t == initTopic ? 'selected' : ''}>Topic ${t}</option>`).join('')}
          </select>
        </div>
      </div>
      <div>
        <label class="text-xs font-bold text-purple-900">3. Source Material (Filtered by Subject &amp; Topic)</label>
        <select id="ai-mat-id" onchange="getCleanMaterialData(state.materials.find(x=>x.id===this.value))" class="lq-input bg-white font-bold mt-1"></select>
      </div>
      <div class="grid grid-cols-3 gap-2.5">
        <div><label class="text-[11px] font-bold text-purple-900">4. Questions</label><select id="ai-q-count" class="lq-input bg-white font-bold mt-1"><option value="5" selected>5 Questions</option><option value="8">8 Questions</option><option value="10">10 Questions</option><option value="15">15 Questions</option></select></div>
        <div><label class="text-[11px] font-bold text-purple-900">5. Exam Level</label><select id="ai-q-diff" class="lq-input bg-white font-bold mt-1"><option value="Mid-Semester Test">Mid-Sem Test</option><option value="University Final Exam" selected>Final Exam</option><option value="Scenario & Application">Scenario / Applied</option></select></div>
        <div><label class="text-[11px] font-bold text-purple-900">6. Format</label><select id="ai-q-mix" class="lq-input bg-white font-bold mt-1"><option value="Balanced Mix" selected>MCQ + TF + SA</option><option value="MCQ Only">MCQ Only</option><option value="MCQ and TF">MCQ + True/False</option></select></div>
      </div>
      <div id="ai-gen-status" class="hidden bg-purple-100 text-purple-950 p-3 rounded-2xl text-xs font-bold text-center animate-pulse">Generating verified exam questions...</div>
      <div class="flex justify-end gap-2">
        <button onclick="closeModal()" class="px-4 py-2 rounded-full bg-white text-xs font-bold">Cancel</button>
        <button id="ai-gen-btn" onclick="runMaterialToQuiz()" class="lq-heading lq-yellow-pill px-6 py-2.5 rounded-full text-xs font-extrabold">Generate Exam Quiz</button>
      </div>
    </div>
  `);
  filterAIMaterialList(preId);
}

function filterAIMaterialList(preId = '') {
  const subj = document.getElementById('ai-subj-filter')?.value;
  const topic = parseInt(document.getElementById('ai-topic-filter')?.value);
  const sel = document.getElementById('ai-mat-id');
  const btn = document.getElementById('ai-gen-btn');
  if (!sel) return;
  const matches = state.materials.filter(m => m.subject === subj && Number(m.topic) === topic);
  if (!matches.length) {
    sel.innerHTML = `<option value="">No materials uploaded for ${subj} Topic ${topic}</option>`;
    if (btn) btn.disabled = true;
    return;
  }
  if (btn) btn.disabled = false;
  sel.innerHTML = matches.map(m => `<option value="${m.id}" ${m.id === preId ? 'selected' : ''}>${escapeHtml(m.title)} (${escapeHtml(m.fileName)})</option>`).join('');
  warmUpMaterialsInBackground(matches);
}


async function runMaterialToQuiz() {
  if (currentUser.role !== 'Lecturer') return;
  const enrolled = currentUser.enrolled || [];
  const mat = state.materials.find(m => m.id === document.getElementById('ai-mat-id')?.value);

  if (!mat || !enrolled.includes(mat.subject)) {
    return alert('You can only generate AI quizzes from materials belonging to your enrolled subjects.');
  }

  const statusEl = document.getElementById('ai-gen-status');
  const btnEl = document.getElementById('ai-gen-btn');
  if (statusEl) statusEl.classList.remove('hidden');
  if (btnEl) btnEl.disabled = true;

  try {
    const qCount = parseInt(document.getElementById('ai-q-count').value) || 5;
    const diff = document.getElementById('ai-q-diff').value;
    const mix = document.getElementById('ai-q-mix').value;

    const matData = await getCleanMaterialData(mat);
    const mixRule = mix === 'MCQ Only'
      ? 'Generate ONLY Multiple Choice ("MCQ") questions.'
      : (mix === 'MCQ and TF'
        ? 'Generate a mix of Multiple Choice ("MCQ") and True/False ("TF") questions.'
        : 'Generate a balanced mix of Multiple Choice ("MCQ"), True/False ("TF"), and Short Answer ("SA") questions.');

    const promptText = `You are a university examiner writing ${qCount} "${diff}" assessment questions strictly grounded in "${mat.title}" (${mat.subject}). ${mixRule}

STRICT EXAM QUALITY RULES:
1. Every question, option, and answer MUST be a complete, grammatically finished statement—NEVER cut sentences off mid-phrase (e.g. ending in "at a.") and NEVER splice two table columns together.
2. NEVER copy numbered prefixes like "1." or start a question with ambiguous pronouns like "It", "This", or "They"—always name the exact concept.
3. For "MCQ": 4 clear, complete options; "answer" MUST match the exact text of the single correct option.
4. For "TF": complete factual statements (mix of True and False); "options": ["True", "False"].
5. For "SA": ask an identification question whose "answer" is a 1-to-3 word technical term, with "aliases" for synonyms.
6. Provide a clear 1-2 sentence "explanation" for every question.

Return ONLY a JSON array:
[{"type":"MCQ","prompt":"...","options":["...","...","...","..."],"answer":"...","aliases":[],"explanation":"..."}]

Material Content:
${matData.prose.slice(0, 16000)}`;

    const aiRaw = await callVisionAwareAI(mat, matData.prose, promptText);
    builderQuestions = normalizeAndValidateQuizArray(parseCleanJson(aiRaw), matData, mat, qCount);
    currentAISourceMaterialName = mat.fileName;

    navigate('quizzes');
    renderQuizBuilderModal([...enrolled], mat.subject, mat.topic, `Exam Quiz: ${mat.title}`, '', '');
  } catch (err) {
    console.error('AI Quiz Generation Error:', err);
    alert('Failed to generate quiz: ' + (err.message || err));
    if (statusEl) statusEl.classList.add('hidden');
    if (btnEl) btnEl.disabled = false;
  }
}

function openCreateQuizModal(preSubj = '', preTop = 1) {
  if (currentUser.role !== 'Lecturer') return;
  const enrolled = currentUser.enrolled || [];
  if (!enrolled.length) {
    return alert('Please enrol in at least one subject under Subject Enrolment first.');
  }
  const validSubj = enrolled.includes(preSubj) ? preSubj : enrolled[0];
  currentAISourceMaterialName = null;
  builderQuestions = [{ type: 'MCQ', prompt: '', options: ['', '', '', ''], answer: '', explanation: '' }];
  renderQuizBuilderModal([...enrolled], validSubj, preTop, '', '', '');
}

function renderQuizBuilderModal(subjs, selSubj, selTop, titleVal, durVal, attVal) {
  openModal(`
    <div class="space-y-4">
      <h3 class="lq-heading text-base font-bold text-purple-900">${currentAISourceMaterialName ? `Review Verified Exam Quiz (${escapeHtml(currentAISourceMaterialName)} Preserved)` : 'Lecturer Quiz Builder'}</h3>
      <div class="grid grid-cols-2 gap-3">
        <select id="qb-subj" class="lq-input bg-white font-bold">${subjs.map(c => `<option ${c === selSubj ? 'selected' : ''}>${c}</option>`).join('')}</select>
        <select id="qb-topic" class="lq-input bg-white font-bold">${[1,2,3,4,5,6].map(t => `<option value="${t}" ${t == selTop ? 'selected' : ''}>Topic ${t}</option>`).join('')}</select>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <input type="number" id="qb-dur" value="${durVal}" placeholder="Duration (Mins)" class="lq-input bg-white font-bold" />
        <input type="number" id="qb-att" value="${attVal}" placeholder="Max Attempts" class="lq-input bg-white font-bold" />
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <input type="text" id="qb-title" value="${escapeHtml(titleVal)}" placeholder="Quiz Title" class="sm:col-span-2 lq-input bg-white font-bold" />
        <input type="date" id="qb-due" min="${new Date().toISOString().split('T')[0]}" value="${new Date().toISOString().split('T')[0]}" title="Due Date" class="lq-input bg-white font-bold" />
        <input type="time" id="qb-due-time" value="23:59" title="Due Time" class="lq-input bg-white font-bold" />
      </div>
      <div class="space-y-3 max-h-64 overflow-y-auto custom-scroll pr-1">
        ${builderQuestions.map((q, i) => `
          <div class="bg-white/90 p-3.5 rounded-2xl border border-purple-300 space-y-2 text-xs">
            <div class="flex justify-between">
              <span class="font-extrabold text-purple-950">Q${i + 1} (${q.type})</span>
              ${builderQuestions.length > 1 ? `<button type="button" onclick="builderQuestions.splice(${i},1);reopenBuilder()" class="text-red-600 font-bold">Remove</button>` : ''}
            </div>
            <input type="text" onchange="builderQuestions[${i}].prompt=this.value" value="${escapeHtml(q.prompt || '')}" placeholder="Question prompt" class="w-full bg-purple-50 rounded-xl px-3 py-1.5 font-semibold" />
            ${q.type === 'MCQ' ? `<div class="grid grid-cols-2 gap-1.5">${[0,1,2,3].map(oi => `<input type="text" onchange="builderQuestions[${i}].options[${oi}]=this.value" value="${escapeHtml(q.options?.[oi] || '')}" placeholder="Option ${oi + 1}" class="bg-purple-50 rounded-xl px-2.5 py-1" />`).join('')}</div>` : ''}
            <input type="text" onchange="builderQuestions[${i}].answer=this.value" value="${escapeHtml(q.answer || '')}" placeholder="Verified Correct Answer" class="w-full bg-lime-50 border border-lime-400 rounded-xl px-3 py-1.5 font-bold" />
            <input type="text" onchange="builderQuestions[${i}].explanation=this.value" value="${escapeHtml(q.explanation || '')}" placeholder="Explanation shown after submission" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1 text-[11px]" />
          </div>
        `).join('')}
      </div>
      <div class="flex gap-2">
        <button type="button" onclick="builderQuestions.push({type:'MCQ',prompt:'',options:['','','',''],answer:'',explanation:''});reopenBuilder()" class="bg-purple-200 text-purple-900 text-[10px] font-bold px-3 py-1 rounded-full">+ MCQ</button>
        <button type="button" onclick="builderQuestions.push({type:'TF',prompt:'',options:['True','False'],answer:'True',explanation:''});reopenBuilder()" class="bg-purple-200 text-purple-900 text-[10px] font-bold px-3 py-1 rounded-full">+ True/False</button>
        <button type="button" onclick="builderQuestions.push({type:'SA',prompt:'',options:[],answer:'',explanation:''});reopenBuilder()" class="bg-purple-200 text-purple-900 text-[10px] font-bold px-3 py-1 rounded-full">+ Short Answer</button>
      </div>
      <div class="flex justify-end gap-2">
        <button onclick="closeModal()" class="px-4 py-2 rounded-full bg-white text-xs font-bold">Cancel</button>
        <button onclick="publishCreatedQuiz()" class="lq-heading lq-yellow-pill px-6 py-2 rounded-full text-xs font-extrabold">Publish Quiz</button>
      </div>
    </div>
  `);
}

function reopenBuilder() {
  const enrolled = currentUser.enrolled || [];
  renderQuizBuilderModal(
    [...enrolled],
    document.getElementById('qb-subj').value,
    document.getElementById('qb-topic').value,
    document.getElementById('qb-title').value,
    document.getElementById('qb-dur').value,
    document.getElementById('qb-att').value
  );
}

async function publishCreatedQuiz() {
  const title = document.getElementById('qb-title').value.trim();
  if (!title) return alert('Enter a Quiz Title.');
  const dur = parseInt(document.getElementById('qb-dur').value);
  const att = parseInt(document.getElementById('qb-att').value);
  if (!dur || dur < 1) return alert('Please enter a valid Duration (in minutes).');
  if (!att || att < 1) return alert('Please enter a valid Max Attempts number.');
  const subj = document.getElementById('qb-subj').value;
  if (!(currentUser.enrolled || []).includes(subj)) {
    return alert('You can only publish quizzes for subjects you are enrolled in.');
  }
  const dueDateISO = document.getElementById('qb-due')?.value || '';
  const dueTime = document.getElementById('qb-due-time')?.value || '23:59';
  if (dueDateISO && new Date(`${dueDateISO}T${dueTime}`) < new Date()) {
    return alert('Due date and time cannot be in the past.');
  }
  const top = parseInt(document.getElementById('qb-topic').value);
  state.quizzes.push({
    id: 'qz-' + Date.now(),
    subject: subj,
    topic: top,
    title,
    duration: dur,
    dueDateISO,
    dueTime,
    maxAttempts: att,
    rewardRM: 10,
    rewardXP: 10,
    sourceMaterialName: currentAISourceMaterialName || null,
    authorId: currentUser.id,
    authorName: currentUser.name,
    questions: JSON.parse(JSON.stringify(builderQuestions))
  });
  currentAISourceMaterialName = null;
  await saveState();
  closeModal();
  quizNav = { step: 'quizzes', subject: subj, topic: top, quizObj: null, running: false, timeLeft: 0, lastReview: null };
  renderQuizzesView();
}
function openQuizDetail(id) { const q = state.quizzes.find(x => x.id === id); if (q) { recordRecentItem({ type: 'quiz', id: q.id, subject: q.subject, title: q.title }); quizNav = { step: 'detail', subject: q.subject, topic: q.topic, quizObj: q, running: false, timeLeft: 0, lastReview: null }; renderQuizzesView(); } }
function deleteQuiz(quizId) {
  if (currentUser.role !== 'Lecturer' && currentUser.role !== 'Admin') return;
  const q = state.quizzes.find(x => x.id === quizId);
  if (!q) return;
  openConfirmModal({
    title: 'Delete Quiz?',
    message: `Are you sure you want to permanently delete "${q.title}" (${q.subject} Topic ${q.topic}) and all student attempt records for this quiz?`,
    confirmText: 'Delete Quiz',
    onConfirm: async () => {
      state.quizzes = state.quizzes.filter(x => x.id !== quizId);
      state.attempts = state.attempts.filter(a => a.quizId !== quizId);
      await saveState();
      quizNav.step = 'quizzes';
      quizNav.quizObj = null;
      renderQuizzesView();
    }
  });
}
function beginQuizRun() {
  if (currentUser.role !== 'Student') return alert('Only students can attempt quizzes.');
  const q = quizNav.quizObj;
  if (state.attempts.filter(a => a.quizId === q.id && a.userId === currentUser.id).length >= q.maxAttempts) return alert('Attempt limit reached.');
  quizNav.running = true; quizNav.timeLeft = q.duration * 60; renderQuizzesView();
  if (quizTimerInterval) clearInterval(quizTimerInterval);
  quizTimerInterval = setInterval(() => { quizNav.timeLeft -= 1; updateTimerDisplay(); if (quizNav.timeLeft <= 0) { clearInterval(quizTimerInterval); finishQuizRun(); } }, 1000);
}
function updateTimerDisplay() { const el = document.getElementById('live-quiz-timer'); if (el) el.innerText = `${String(Math.floor(quizNav.timeLeft / 60)).padStart(2,'0')}:${String(quizNav.timeLeft % 60).padStart(2,'0')}`; }
function cancelQuizRun() { clearInterval(quizTimerInterval); quizNav.running = false; renderQuizzesView(); }
async function finishQuizRun() {
  clearInterval(quizTimerInterval); const qObj = quizNav.quizObj; let cor = 0; const review = [];
  qObj.questions.forEach((q, i) => {
    const rawUserAns = q.type === 'SA' ? (document.getElementById('ans-' + i)?.value || '').trim() : (document.querySelector(`input[name="ans-${i}"]:checked`)?.value || '').trim();
    const norm = (x) => String(x || '').toLowerCase().replace(/^(a|an|the)\s+/i, '').replace(/[^a-z0-9\s]/g, '').trim();
    const isCorrect = q.type === 'SA' ? (Boolean(norm(rawUserAns)) && (norm(rawUserAns) === norm(q.answer) || (q.aliases || []).map(norm).includes(norm(rawUserAns)))) : (rawUserAns.toLowerCase() === String(q.answer).trim().toLowerCase());
    if (isCorrect) cor += 1;
    review.push({ prompt: q.prompt, userAns: rawUserAns, correctAns: q.answer, isCorrect, explanation: q.explanation || '' });
  });
  const pct = Math.round((cor / qObj.questions.length) * 100);
  state.attempts.push({ id: 'att-' + Date.now(), quizId: qObj.id, subject: qObj.subject, topic: qObj.topic, userId: currentUser.id, score: cor, total: qObj.questions.length, pct });
  await awardStudentOnly(10, 10); quizNav.running = false; quizNav.lastReview = review; await saveState(); renderQuizzesView();
}

function renderQuestsView() {
  if (currentUser.role !== 'Student') return navigate('profile');
  const mainQ = state.quizzes.filter(q => currentUser.enrolled.includes(q.subject)).map(q => ({ id: q.id, title: `Quiz ${q.subject} T${q.topic}: ${q.title}`, rm: 10, xp: 10, done: state.attempts.some(a => a.quizId === q.id && a.userId === currentUser.id) }));
  const sideQ = [{ title: 'Upload 1 Study Material', rm: 15, xp: 15, done: state.materials.some(m => m.uploaderId === currentUser.id), go: 'materials' }, { title: 'Post or Reply in Forums', rm: 10, xp: 15, done: state.forums.some(f => f.authorId === currentUser.id || (f.replies || []).some(r => r.authorId === currentUser.id)), go: 'forums' }, { title: 'Enrol in 3+ Subjects', rm: 10, xp: 10, done: currentUser.enrolled.length >= 3, go: 'enrolment' }];
  const list = questTab === 'Main Quest' ? mainQ : sideQ;
  document.getElementById('viewport').innerHTML = `<div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto">${renderUserHeaderStrip()}<div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"><div class="md:col-span-4 space-y-4"><button onclick="questTab='Main Quest';renderQuestsView()" class="block lq-heading text-sm font-bold underline ${questTab === 'Main Quest' ? 'text-yellow-300 drop-shadow' : 'text-purple-800'}">Main Quest</button><button onclick="questTab='Side Quest';renderQuestsView()" class="block lq-heading text-sm font-bold underline ${questTab === 'Side Quest' ? 'text-yellow-300 drop-shadow' : 'text-purple-800'}">Side Quest</button></div><div class="md:col-span-8 lq-subcard-grad rounded-3xl p-6 space-y-3"><h3 class="lq-heading text-sm font-bold text-purple-800 text-center">${questTab}</h3>${!list.length ? `<p class="text-xs text-center py-8 font-bold">No active quests yet.</p>` : list.map(q => `<div class="bg-purple-300/50 rounded-2xl p-4 flex justify-between items-center"><div><p class="lq-heading text-xs font-bold text-purple-900">${escapeHtml(q.title)}</p><p class="text-[11px] font-bold mt-1">+RM ${q.rm} | +${q.xp} XP</p></div>${q.done ? `<span class="lq-heading bg-lime-400 text-purple-900 font-extrabold px-4 py-1.5 rounded-full text-[10px]">COMPLETED</span>` : `<button onclick="${questTab === 'Main Quest' ? `openQuizDetail('${q.id}');navigate('quizzes')` : `navigate('${q.go}')`}" class="lq-heading lq-yellow-pill px-6 py-1.5 rounded-full text-xs font-extrabold">GO</button>`}</div>`).join('')}</div></div></div>`;
}

function renderAchievementsView() {
  if (currentUser.role !== 'Student') return navigate('profile');
  currentUser.claimedAchievements = currentUser.claimedAchievements || [];
  document.getElementById('viewport').innerHTML = `<div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto">${renderUserHeaderStrip()}<div class="grid grid-cols-1 sm:grid-cols-3 gap-6">${achievementTemplates.map(ach => { const claimed = currentUser.claimedAchievements.includes(ach.id), ok = ach.check(currentUser, state); return `<div class="lq-subcard-grad rounded-3xl p-5 flex flex-col justify-between text-center min-h-[170px]"><div><h4 class="lq-heading text-xs font-bold text-purple-900">${ach.title}</h4><p class="text-[11px] text-purple-800 mt-1">${ach.desc}</p></div><p class="text-[10px] font-bold my-2">+RM ${ach.rewardRM} | +${ach.rewardXP} XP</p>${claimed ? `<span class="lq-heading bg-red-600 text-white py-1.5 rounded-full text-xs font-bold">Unlocked</span>` : (ok ? `<button onclick="claimAch('${ach.id}',${ach.rewardRM},${ach.rewardXP})" class="lq-heading bg-lime-600 text-white py-1.5 rounded-full text-xs font-bold">Claim</button>` : `<span class="lq-heading bg-slate-400 text-white py-1.5 rounded-full text-[10px] font-bold">Locked</span>`)}</div>`; }).join('')}</div></div>`;
}
async function claimAch(id, rm, xp) { currentUser.claimedAchievements.push(id); await awardStudentOnly(rm, xp); renderAchievementsView(); }

function renderLeaderboardsView() {
  const students = state.users
    .filter(u => u.role === 'Student' && u.status === 'APPROVED')
    .sort((a, b) =>
      leaderboardMode === 'Top Likes'
        ? (b.likesReceived || 0) - (a.likesReceived || 0)
        : (((b.lvl || 1) * 100) + (b.xp || 0)) - (((a.lvl || 1) * 100) + (a.xp || 0))
    );

  document.getElementById('viewport').innerHTML = `
    <div class="lq-card-grad rounded-[32px] p-4 sm:p-8 max-w-4xl mx-auto">
      <div class="mb-4">
        <select onchange="leaderboardMode=this.value;renderLeaderboardsView()" class="lq-heading w-full sm:w-auto bg-purple-200 text-purple-900 font-bold text-xs px-5 py-2.5 rounded-full">
          <option value="Top Scorers" ${leaderboardMode === 'Top Scorers' ? 'selected' : ''}>Top Scorers</option>
          <option value="Top Likes" ${leaderboardMode === 'Top Likes' ? 'selected' : ''}>Top Likes (Trusted Solvers)</option>
        </select>
      </div>
      <div class="lq-subcard-grad rounded-3xl p-3 sm:p-6 space-y-3">
        ${!students.length
          ? `<p class="text-center text-xs font-bold py-8">No students registered yet.</p>`
          : students.map((st, i) => {
              ensureUserAvatar(st);
              return `
                <div class="bg-white/85 rounded-2xl p-3.5 sm:px-5 sm:py-3 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2.5">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="lq-heading text-xs font-extrabold w-6 shrink-0 text-center">#${i + 1}</span>
                    ${renderVoxelCharacterSVG(st, 32, true)}
                    <div class="min-w-0 flex-1">
                      <p class="lq-heading text-xs font-bold leading-snug break-words">${escapeHtml(st.name)}</p>
                      <p class="text-[10px] font-semibold text-slate-500 mt-0.5">${escapeHtml(st.matric)}</p>
                    </div>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5 pl-9 sm:pl-0 shrink-0">
                    ${leaderboardMode === 'Top Likes'
                      ? `<span class="lq-heading text-[10px] font-bold bg-pink-100 text-pink-800 px-3 py-1 rounded-full whitespace-nowrap">${st.likesReceived || 0} Likes</span>`
                      : `
                        <span class="lq-heading text-[10px] font-bold bg-purple-100 text-purple-900 px-2.5 py-1 rounded-full whitespace-nowrap">LVL ${st.lvl || 1}</span>
                        <span class="lq-heading text-[10px] font-bold bg-indigo-100 text-indigo-900 px-2.5 py-1 rounded-full whitespace-nowrap">${st.xp || 0} XP</span>
                        <span class="lq-heading text-[10px] font-bold bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full whitespace-nowrap">RM ${st.rm || 0}</span>
                      `}
                  </div>
                </div>`;
            }).join('')}
      </div>
    </div>`;
}

function getTodayISO() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function renderAppointmentsView() {
  if (currentUser.role === 'Admin') return navigate('admin');
  const vp = document.getElementById('viewport'), months = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
  const myAppts = state.appointments.filter(a => a.studentId === currentUser.id || a.lecturerId === currentUser.id);
  if (apptSubView === 'upcoming') {
    const up = myAppts.filter(a => a.state === 'upcoming');
    vp.innerHTML = `<div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto space-y-5"><div class="flex justify-between items-center">${currentUser.role === 'Student' ? `<button onclick="apptSubView='book';renderAppointmentsView()" class="lq-heading text-xs font-bold text-purple-800 underline"><i class="fa-solid fa-calendar-plus mr-1.5"></i>Book A Consultation</button>` : '<span></span>'}<button onclick="apptSubView='history';renderAppointmentsView()" class="lq-heading text-xs font-bold text-purple-800 underline"><i class="fa-solid fa-clock-rotate-left mr-1.5"></i>History</button></div><h3 class="lq-heading text-base font-bold text-purple-800 text-center">My Upcoming Appointment</h3><div class="lq-subcard-grad rounded-3xl p-6 max-w-2xl mx-auto space-y-4">${!up.length ? `<p class="text-center text-xs font-bold py-8">No upcoming appointments.</p>` : up.map(a => `<div class="bg-purple-300/65 rounded-3xl p-5 space-y-1.5 text-xs"><div class="flex flex-wrap justify-between items-center gap-2"><span class="lq-heading font-extrabold underline text-purple-950">${a.status === 'APPROVED' ? 'APPROVED & CONFIRMED' : a.status === 'COUNTER_OFFERED' ? 'LECTURER SUGGESTED FREE TIMES' : 'WAITING FOR LECTURER'}</span>${currentUser.role === 'Lecturer' && currentUser.id === a.lecturerId ? `<div class="flex gap-1.5">${a.status === 'PENDING' ? `<button onclick="lecturerProceedAppointment('${a.id}')" class="bg-lime-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">Proceed</button><button onclick="openCounterOfferModal('${a.id}')" class="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-3 py-1 rounded-full">Offer Free Times</button><button onclick="lecturerUpdateAppt('${a.id}','DECLINED')" class="bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">Decline</button>` : (a.status === 'APPROVED' ? `<button onclick="lecturerUpdateAppt('${a.id}','COMPLETED')" class="bg-purple-800 text-white text-[10px] font-bold px-3 py-1 rounded-full">Mark Completed</button>` : '')}</div>` : ''}</div><p><strong>Subject:</strong> ${a.subject} | <strong>Lecturer:</strong> ${escapeHtml(a.lecturerName)} | <strong>Student:</strong> ${escapeHtml(a.studentName)}</p><p><strong>Date &amp; Time:</strong> ${a.dateISO} at ${a.time} (${escapeHtml(a.location)})</p><p><em>Purpose: "${escapeHtml(a.purpose)}"</em></p>${a.status === 'COUNTER_OFFERED' && a.proposedSlots?.length ? `<div class="mt-3 bg-white/85 rounded-2xl p-3 space-y-2"><p class="lq-heading text-[10px] font-extrabold text-purple-950">${currentUser.role === 'Student' ? 'Choose ONE free slot offered by Lecturer:' : 'Waiting for Student to pick a slot:'}</p>${a.lecturerNote ? `<p class="italic text-slate-700">"${escapeHtml(a.lecturerNote)}"</p>` : ''}${a.proposedSlots.map((s, idx) => `<div class="flex justify-between items-center bg-purple-100 px-3 py-2 rounded-xl font-bold"><span>${s.dateISO} | ${s.time}</span>${currentUser.role === 'Student' ? `<button onclick="studentSelectProposedSlot('${a.id}',${idx})" class="bg-lime-600 text-white text-[10px] px-3 py-1 rounded-full">Choose This Time</button>` : ''}</div>`).join('')}</div>` : ''}</div>`).join('')}</div></div>`;
    return;
  }
  if (apptSubView === 'book') {
    const todayISO = getTodayISO();
    if (!selectedDateISO || selectedDateISO < todayISO) selectedDateISO = todayISO;

    const subjPool = currentUser.enrolled.length ? currentUser.enrolled : state.subjects.map(s => s.code);
    if (!selectedBookSubj || !subjPool.includes(selectedBookSubj)) selectedBookSubj = subjPool[0] || '';
    const lects = state.users.filter(u => u.role === 'Lecturer' && u.status === 'APPROVED' && (u.enrolled || []).includes(selectedBookSubj));
    const firstDay = new Date(calYear, calMonth, 1).getDay(), daysInM = new Date(calYear, calMonth + 1, 0).getDate();

    vp.innerHTML = `<div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto"><button onclick="apptSubView='upcoming';renderAppointmentsView()" class="text-lg font-bold mb-2"><i class="fa-solid fa-arrow-left"></i></button><h3 class="lq-heading text-base font-bold text-purple-800 text-center mb-4">Book A Consultation</h3><div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"><div class="md:col-span-6 bg-purple-300/60 rounded-3xl p-6 space-y-3"><select id="book-subj" onchange="selectedBookSubj=this.value;renderAppointmentsView()" class="lq-input bg-white font-bold">${subjPool.map(c => `<option value="${c}" ${c === selectedBookSubj ? 'selected' : ''}>${c}</option>`).join('')}</select><select id="book-lect" class="lq-input bg-white font-bold">${lects.length ? lects.map(l => `<option value="${l.id}">${escapeHtml(l.name)} (${escapeHtml(l.room)})</option>`).join('') : `<option value="">No lecturer enrolled in ${selectedBookSubj}</option>`}</select><input type="date" id="book-date" min="${todayISO}" value="${selectedDateISO}" onchange="if(this.value < '${todayISO}'){alert('Consultation date cannot be in the past.');this.value='${todayISO}';}selectedDateISO=this.value;renderAppointmentsView()" class="lq-input bg-white font-bold text-center" /><select id="book-time" class="lq-input bg-white font-bold"><option>09:00 AM - 10:00 AM</option><option>10:00 AM - 11:00 AM</option><option>11:00 AM - 12:00 PM</option><option>02:00 PM - 03:00 PM</option><option>03:30 PM - 04:30 PM</option><option>04:30 PM - 05:30 PM</option></select><textarea id="book-purpose" rows="2" placeholder="Consultation purpose..." class="w-full bg-white rounded-2xl p-3 text-xs font-semibold"></textarea><button onclick="submitStudentPreferredBooking()" class="lq-heading lq-yellow-pill w-full py-2.5 rounded-full text-xs font-extrabold">REQUEST CONSULTATION TIME</button></div><div class="md:col-span-6 bg-purple-300/60 rounded-3xl p-6"><div class="flex justify-between items-center bg-purple-200 rounded-full px-4 py-2 mb-3"><button onclick="calMonth--;if(calMonth<0){calMonth=11;calYear--;}renderAppointmentsView()" class="font-bold">&lt;</button><span class="lq-heading text-xs font-bold">${months[calMonth]} ${calYear}</span><button onclick="calMonth++;if(calMonth>11){calMonth=0;calYear++;}renderAppointmentsView()" class="font-bold">&gt;</button></div><div class="grid grid-cols-7 gap-1 text-center text-[10px] lq-heading font-bold mb-2"><span>SU</span><span>MO</span><span>TU</span><span>WE</span><span>TH</span><span>FR</span><span>SA</span></div><div class="grid grid-cols-7 gap-1 text-center">${Array.from({length:firstDay},()=>`<span></span>`).join('')}${Array.from({length:daysInM},(_,i)=>{ const d=i+1, iso=`${calYear}-${String(calMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`, isPast=iso<todayISO; return isPast ? `<button disabled class="w-8 h-8 rounded-full text-[11px] font-bold mx-auto bg-slate-200/60 text-slate-400 cursor-not-allowed">${d}</button>` : `<button onclick="selectedDateISO='${iso}';renderAppointmentsView()" class="w-8 h-8 rounded-full text-[11px] font-bold mx-auto ${selectedDateISO===iso?'bg-yellow-300 ring-2 ring-purple-800':'bg-white/80 hover:bg-purple-100'}">${d}</button>`; }).join('')}</div></div></div></div>`;
    return;
  }
  const hist = myAppts.filter(a => a.state === 'history');
  vp.innerHTML = `<div class="lq-card-grad rounded-[36px] p-8 max-w-4xl mx-auto"><button onclick="apptSubView='upcoming';renderAppointmentsView()" class="text-lg font-bold mb-2"><i class="fa-solid fa-arrow-left"></i></button><h3 class="lq-heading text-base font-bold text-purple-800 text-center mb-4">History</h3><div class="lq-subcard-grad rounded-3xl p-6 max-w-2xl mx-auto space-y-3">${!hist.length ? `<p class="text-center text-xs font-bold py-8">No history yet.</p>` : hist.map(a => `<div class="bg-purple-300/65 rounded-2xl p-4 text-xs relative"><button onclick="removeHistoryItem('${a.id}')" class="absolute top-3 right-3 font-bold">✕</button><p class="lq-heading font-bold underline">${a.status}</p><p>${a.subject} • ${escapeHtml(a.lecturerName)} &amp; ${escapeHtml(a.studentName)} • ${a.dateISO} (${a.time})</p></div>`).join('')}</div></div>`;
}

async function submitStudentPreferredBooking() {
  const subj = document.getElementById('book-subj').value, lid = document.getElementById('book-lect').value, dateISO = document.getElementById('book-date').value, time = document.getElementById('book-time').value, purpose = document.getElementById('book-purpose').value.trim();
  if (!lid) return alert('No lecturer is enrolled in this subject.');
  if (!dateISO || dateISO < getTodayISO()) return alert('Consultation date cannot be in the past.');
  if (!purpose) return alert('Enter consultation purpose.');
  if (state.appointments.some(a => a.state === 'upcoming' && a.status === 'APPROVED' && a.lecturerId === lid && a.dateISO === dateISO && a.time === time)) return alert('Conflict: Lecturer already has a confirmed booking at that time.');
  const lect = state.users.find(u => u.id === lid);
  state.appointments.unshift({ id: 'appt-' + Date.now(), subject: subj, lecturerId: lid, lecturerName: lect.name, studentId: currentUser.id, studentName: currentUser.name, dateISO, time, location: lect.room, purpose, status: 'PENDING', state: 'upcoming', proposedSlots: [] });
  await saveState(); apptSubView = 'upcoming'; renderAppointmentsView();
}
async function lecturerProceedAppointment(id) {
  const a = state.appointments.find(x => x.id === id);
  if (state.appointments.some(o => o.id !== id && o.state === 'upcoming' && o.status === 'APPROVED' && o.lecturerId === currentUser.id && o.dateISO === a.dateISO && o.time === a.time)) return alert('Conflict with an already approved slot! Click "Offer Free Times" instead.');
  a.status = 'APPROVED'; await saveState(); renderAppointmentsView();
}
function openCounterOfferModal(id) {
  const a = state.appointments.find(x => x.id === id);
  const todayISO = getTodayISO();
  const baseDate = (a.dateISO && a.dateISO >= todayISO) ? a.dateISO : todayISO;
  tempCounterSlots = [
    { dateISO: baseDate, time: '10:00 AM - 11:00 AM' },
    { dateISO: baseDate, time: '02:00 PM - 03:00 PM' }
  ];
  renderCounterModal(id, '');
}

function renderCounterModal(id, note) {
  const todayISO = getTodayISO();
  const defaultDate = (selectedDateISO && selectedDateISO >= todayISO) ? selectedDateISO : todayISO;
  const times = ['09:00 AM - 10:00 AM','10:00 AM - 11:00 AM','11:00 AM - 12:00 PM','02:00 PM - 03:00 PM','03:30 PM - 04:30 PM','04:30 PM - 05:30 PM'];
  openModal(`<div class="space-y-4 max-w-xl mx-auto"><h3 class="lq-heading text-sm font-bold text-purple-900">Offer Multiple Free Time Options</h3><input type="text" id="co-note" value="${escapeHtml(note)}" placeholder="Optional note to student..." class="lq-input bg-white font-semibold" /><div class="space-y-2 max-h-56 overflow-y-auto custom-scroll">${tempCounterSlots.map((s, i) => `<div class="bg-white p-2.5 rounded-2xl flex flex-wrap items-center justify-between gap-2 text-xs"><span class="font-bold">Option #${i + 1}</span><input type="date" min="${todayISO}" value="${s.dateISO}" onchange="if(this.value<'${todayISO}'){alert('Consultation date cannot be in the past.');this.value='${todayISO}';}tempCounterSlots[${i}].dateISO=this.value" class="bg-purple-50 rounded-xl px-2 py-1 font-bold" /><select onchange="tempCounterSlots[${i}].time=this.value" class="bg-purple-50 rounded-xl px-2 py-1 font-bold">${times.map(t => `<option ${s.time === t ? 'selected' : ''}>${t}</option>`).join('')}</select>${tempCounterSlots.length > 1 ? `<button onclick="tempCounterSlots.splice(${i},1);renderCounterModal('${id}',document.getElementById('co-note').value)" class="text-red-600 font-bold">✕</button>` : ''}</div>`).join('')}</div><button onclick="tempCounterSlots.push({dateISO:'${defaultDate}',time:'03:30 PM - 04:30 PM'});renderCounterModal('${id}',document.getElementById('co-note').value)" class="bg-purple-200 text-purple-950 text-xs font-bold px-4 py-1.5 rounded-full">+ Add Another Free Time</button><div class="flex justify-end gap-2"><button onclick="closeModal()" class="px-4 py-2 rounded-full bg-white text-xs font-bold">Cancel</button><button onclick="sendCounterOffer('${id}')" class="lq-heading lq-yellow-pill px-6 py-2 rounded-full text-xs font-extrabold">Send Options</button></div></div>`);
}

async function sendCounterOffer(id) {
  const todayISO = getTodayISO();
  if (tempCounterSlots.some(s => !s.dateISO || s.dateISO < todayISO)) {
    return alert('Offered consultation dates cannot be in the past.');
  }
  const a = state.appointments.find(x => x.id === id);
  a.status = 'COUNTER_OFFERED';
  a.lecturerNote = document.getElementById('co-note').value.trim();
  a.proposedSlots = JSON.parse(JSON.stringify(tempCounterSlots));
  await saveState();
  closeModal();
  renderAppointmentsView();
}
async function studentSelectProposedSlot(id, idx) {
  const a = state.appointments.find(x => x.id === id), chosen = a.proposedSlots[idx];
  if (state.appointments.some(o => o.id !== id && o.state === 'upcoming' && o.status === 'APPROVED' && o.lecturerId === a.lecturerId && o.dateISO === chosen.dateISO && o.time === chosen.time)) return alert('Slot was just taken—please choose another option.');
  a.dateISO = chosen.dateISO; a.time = chosen.time; a.status = 'APPROVED'; a.proposedSlots = []; await saveState(); renderNotifications(); renderAppointmentsView();
}
async function lecturerUpdateAppt(id, st) {
  const a = state.appointments.find(x => x.id === id);
  if (!a) return;
  if (st === 'DECLINED') {
    openConfirmModal({
      title: 'Decline Consultation?',
      message: `Are you sure you want to decline ${a.studentName}'s consultation for ${a.subject} on ${a.dateISO} (${a.time})?`,
      confirmText: 'Decline',
      onConfirm: async () => {
        a.status = st;
        a.state = 'history';
        await saveState();
        renderAppointmentsView();
      }
    });
    return;
  }
  a.status = st;
  a.state = 'history';
  await saveState();
  renderAppointmentsView();
}

function removeHistoryItem(id) {
  openConfirmModal({
    title: 'Remove History Record?',
    message: 'Are you sure you want to delete this consultation from your history?',
    confirmText: 'Remove',
    onConfirm: async () => {
      state.appointments = state.appointments.filter(x => x.id !== id);
      await saveState();
      renderAppointmentsView();
    }
  });
}

window.addEventListener('DOMContentLoaded', () => { initDarkMode(); initStorageEngine(); });

function initDarkMode() {
  const isDark = localStorage.getItem('lq_dark_mode') === '1';
  document.body.classList.toggle('dark-mode', isDark);
  const btn = document.getElementById('dark-mode-btn');
  if (btn) btn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}
function toggleDarkMode() {
  const isDark = !document.body.classList.contains('dark-mode');
  document.body.classList.toggle('dark-mode', isDark);
  localStorage.setItem('lq_dark_mode', isDark ? '1' : '0');
  const btn = document.getElementById('dark-mode-btn');
  if (btn) btn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}
function getRecentItems() {
  if (!currentUser) return [];
  try { return JSON.parse(localStorage.getItem('lq_recent_' + currentUser.id) || '[]'); } catch (_) { return []; }
}
function recordRecentItem(item) {
  if (!currentUser || !item?.id) return;
  const list = getRecentItems().filter(x => !(x.type === item.type && x.id === item.id));
  list.unshift({ ...item, visitedAt: new Date().toLocaleDateString() });
  localStorage.setItem('lq_recent_' + currentUser.id, JSON.stringify(list.slice(0, 5)));
}
function openRecentItem(type, id, subject) {
  if (type === 'quiz') {
    const q = state.quizzes.find(x => x.id === id);
    if (!q) return alert('This quiz is no longer available.');
    quizNav = { step: 'detail', subject: q.subject, topic: q.topic, quizObj: q, running: false, timeLeft: 0, lastReview: null };
    navigate('quizzes');
  } else if (type === 'material') {
    activeMaterialSubject = subject || null;
    navigate('materials');
  }
}
function renderDashboardView() {
  const vp = document.getElementById('viewport'), isStudent = currentUser.role === 'Student';
  const enrolled = currentUser.role === 'Admin' ? state.subjects.map(s => s.code) : (currentUser.enrolled || []);
  const recent = getRecentItems(), today = new Date(); today.setHours(0,0,0,0);
  const events = [];
  state.appointments.filter(a => a.state === 'upcoming' && (a.studentId === currentUser.id || a.lecturerId === currentUser.id)).forEach(a => {
    events.push({ kind: 'Consultation', subject: a.subject, title: `${a.status === 'APPROVED' ? 'Confirmed' : 'Pending'} Consultation (${isStudent ? a.lecturerName : a.studentName})`, dateISO: a.dateISO, time: a.time, diffDays: Math.round((new Date(a.dateISO + 'T00:00:00') - today) / 86400000), actionJs: "apptSubView='upcoming';navigate('appointments')", actionLabel: 'Open' });
  });
  state.quizzes.filter(q => enrolled.includes(q.subject)).forEach(q => {
    if (isStudent && state.attempts.some(a => a.quizId === q.id && a.userId === currentUser.id)) return;
    const due = q.dueDateISO || '', diffDays = due ? Math.round((new Date(due + 'T00:00:00') - today) / 86400000) : 7;
    events.push({ kind: 'Quiz', subject: q.subject, title: `Topic ${q.topic}: ${q.title}`, dateISO: due || 'Open Anytime', time: `${q.duration} mins`, diffDays, actionJs: `openQuizDetail('${q.id}');navigate('quizzes')`, actionLabel: isStudent ? 'Attempt' : 'Inspect' });
  });
  let filtered = events.filter(ev => timelineDayFilter === 'overdue' ? ev.diffDays < 0 : timelineDayFilter === '7' ? (ev.diffDays >= 0 && ev.diffDays <= 7) : timelineDayFilter === '30' ? (ev.diffDays >= 0 && ev.diffDays <= 30) : true);
  filtered.sort((a, b) => timelineSortBy === 'course' ? (a.subject.localeCompare(b.subject) || a.diffDays - b.diffDays) : (a.diffDays - b.diffDays));
  vp.innerHTML = `<div class="space-y-6 max-w-4xl mx-auto"><div class="lq-card-grad rounded-[32px] p-6 sm:p-8">${renderUserHeaderStrip()}<div class="flex flex-wrap justify-between items-center gap-3"><div><h3 class="lq-heading text-base sm:text-lg font-extrabold text-purple-950">Hi, ${escapeHtml(currentUser.name)}!</h3><p class="text-xs text-purple-800 font-semibold mt-0.5">${enrolled.length} Enrolled Course(s) • ${filtered.length} Upcoming Item(s)</p></div><div class="flex flex-wrap gap-2">${isStudent ? `<button onclick="navigate('grades')" class="lq-heading bg-purple-800 text-yellow-300 text-[10px] font-bold px-4 py-2 rounded-full shadow-sm"><i class="fa-solid fa-chart-line mr-1"></i>My Grades</button>` : ''}<button onclick="navigate('materials')" class="lq-heading lq-yellow-pill text-purple-950 text-[10px] font-extrabold px-4 py-2 rounded-full"><i class="fa-solid fa-folder-open mr-1"></i>Materials</button></div></div></div><div class="lq-card-grad rounded-[32px] p-6 sm:p-8 space-y-3"><div class="flex justify-between items-center"><h3 class="lq-heading text-xs sm:text-sm font-bold text-purple-900"><i class="fa-solid fa-bullhorn mr-1.5"></i>Campus &amp; Course Announcements</h3>${(currentUser.role==='Admin'||currentUser.role==='Lecturer')?`<button onclick="openAnnouncementModal()" class="lq-heading lq-yellow-pill text-purple-950 text-[10px] font-extrabold px-3.5 py-1 rounded-full">+ Post</button>`:''}</div>${!(state.announcements||[]).filter(a=>a.scope==='CAMPUS'||enrolled.includes(a.scope)||currentUser.role==='Admin').length?`<p class="text-xs font-semibold text-purple-900 bg-white/60 rounded-2xl p-4 text-center">No announcements posted yet.</p>`:`<div class="flex gap-3 overflow-x-auto custom-scroll pb-2">${(state.announcements||[]).filter(a=>a.scope==='CAMPUS'||enrolled.includes(a.scope)||currentUser.role==='Admin').map(a=>`<div class="min-w-[240px] max-w-[260px] bg-white/90 rounded-2xl p-4 border border-purple-200 shadow-sm shrink-0 space-y-1"><div class="flex justify-between items-center"><span class="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${a.scope==='CAMPUS'?'bg-red-100 text-red-800':'bg-purple-200 text-purple-900'}">${escapeHtml(a.scope)}</span>${(currentUser.role==='Admin'||currentUser.id===a.authorId)?`<button onclick="deleteAnnouncement('${a.id}')" class="text-red-600 text-[10px] font-bold">✕</button>`:''}</div><h4 class="font-bold text-xs text-purple-950 pt-1">${escapeHtml(a.title)}</h4><p class="text-[11px] text-slate-700 leading-snug">${escapeHtml(a.body)}</p><p class="text-[9px] text-slate-500 pt-1">By ${escapeHtml(a.authorName)} • ${a.createdAt}</p></div>`).join('')}</div>`}</div><div class="lq-card-grad rounded-[32px] p-6 sm:p-8 space-y-4"><h3 class="lq-heading text-xs sm:text-sm font-bold text-purple-900"><i class="fa-solid fa-clock-rotate-left mr-1.5"></i>Recently Accessed</h3>${!recent.length ? `<p class="text-xs font-semibold text-purple-900 bg-white/60 rounded-2xl p-4 text-center">Open any study guide or quiz and it will appear here for 1-click access.</p>` : `<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">${recent.map(r => `<button onclick="openRecentItem('${r.type}','${r.id}','${escapeHtml(r.subject)}')" class="bg-white/85 hover:bg-white rounded-2xl p-4 text-left border border-purple-200 shadow-sm transition space-y-1"><span class="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${r.type === 'quiz' ? 'bg-amber-200 text-amber-950' : 'bg-indigo-100 text-indigo-900'}">${r.type} • ${escapeHtml(r.subject)}</span><p class="font-bold text-xs text-purple-950 line-clamp-1 pt-1">${escapeHtml(r.title)}</p><p class="text-[10px] text-slate-500">Opened ${r.visitedAt}</p></button>`).join('')}</div>`}</div><div class="lq-card-grad rounded-[32px] p-6 sm:p-8 space-y-4"><div class="flex flex-wrap justify-between items-center gap-3"><h3 class="lq-heading text-xs sm:text-sm font-bold text-purple-900"><i class="fa-solid fa-calendar-week mr-1.5"></i>Timeline</h3><div class="flex flex-wrap gap-2"><select onchange="timelineDayFilter=this.value;renderDashboardView()" class="bg-white rounded-full px-3.5 py-1.5 text-[11px] font-bold shadow-sm"><option value="all" ${timelineDayFilter==='all'?'selected':''}>All</option><option value="overdue" ${timelineDayFilter==='overdue'?'selected':''}>Overdue</option><option value="7" ${timelineDayFilter==='7'?'selected':''}>Next 7 days</option><option value="30" ${timelineDayFilter==='30'?'selected':''}>Next 30 days</option></select><select onchange="timelineSortBy=this.value;renderDashboardView()" class="bg-white rounded-full px-3.5 py-1.5 text-[11px] font-bold shadow-sm"><option value="date" ${timelineSortBy==='date'?'selected':''}>Sort by Date</option><option value="course" ${timelineSortBy==='course'?'selected':''}>Sort by Course</option></select></div></div>${!filtered.length ? `<p class="text-xs font-semibold text-purple-900 bg-white/60 rounded-2xl p-6 text-center">No upcoming activities due for this filter.</p>` : `<div class="space-y-3">${filtered.map(ev => `<div class="bg-white/90 rounded-2xl p-4 flex flex-wrap justify-between items-center gap-3 shadow-sm border border-purple-200"><div><span class="text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${ev.kind==='Quiz'?'bg-amber-200 text-amber-950':'bg-purple-200 text-purple-950'}">${ev.kind} • ${escapeHtml(ev.subject)}</span>${ev.diffDays<0?`<span class="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-red-600 text-white ml-1">Overdue</span>`:''}<h4 class="font-bold text-xs sm:text-sm text-purple-950 mt-1">${escapeHtml(ev.title)}</h4><p class="text-[11px] text-slate-600">${escapeHtml(ev.dateISO)} • ${escapeHtml(ev.time)}</p></div><button onclick="${ev.actionJs}" class="lq-heading lq-yellow-pill text-purple-950 text-[10px] font-extrabold px-4 py-1.5 rounded-full">${ev.actionLabel}</button></div>`).join('')}</div>`}</div></div>`;
}
let gradesChartSubject = '';

function renderGradesView() {
  if (currentUser.role !== 'Student') return navigate('dashboard');
  const vp = document.getElementById('viewport'), myAtts = state.attempts.filter(a => a.userId === currentUser.id), weak = computeWeakTopicsForUser(currentUser.id);
  const overallAvg = myAtts.length ? Math.round(myAtts.reduce((s, a) => s + a.pct, 0) / myAtts.length) : 0;
  const enrolled = currentUser.enrolled || [];
  if (!gradesChartSubject || !enrolled.includes(gradesChartSubject)) gradesChartSubject = enrolled[0] || '';

  const attemptColors = [
    { bg: '#C4B5FD', label: 'Attempt 1' },
    { bg: '#8B5CF6', label: 'Attempt 2' },
    { bg: '#FACC15', label: 'Attempt 3' },
    { bg: '#10B981', label: 'Attempt 4+' }
  ];

  const topicBarsHtml = [1, 2, 3, 4, 5, 6].map(t => {
    const tAtts = myAtts.filter(a => a.subject === gradesChartSubject && Number(a.topic) === t);
    const layers = tAtts
      .map((a, idx) => ({ pct: a.pct, num: idx + 1, color: attemptColors[Math.min(idx, attemptColors.length - 1)].bg }))
      .sort((a, b) => b.pct - a.pct);
    const latest = tAtts[tAtts.length - 1];
    const diff = tAtts.length >= 2 ? (latest.pct - tAtts[0].pct) : null;
    const diffBadge = diff === null ? '' : `<span class="text-[9px] font-extrabold ${diff >= 0 ? 'text-emerald-600' : 'text-red-600'}">${diff >= 0 ? '+' : ''}${diff}%</span>`;

    return `
      <div class="flex flex-col items-center gap-1.5 flex-1 min-w-0">
        <div class="h-5 flex items-center gap-0.5">
          <span class="text-[9px] sm:text-[10px] font-extrabold text-purple-950">${latest ? latest.pct + '%' : '—'}</span>
          ${diffBadge}
        </div>
        <div class="relative w-full max-w-[40px] h-36 sm:h-40 bg-purple-100/70 rounded-t-xl border border-purple-200 overflow-hidden">
          <div class="absolute left-0 right-0 border-t border-dashed border-red-400/70 pointer-events-none" style="bottom:60%"></div>
          ${layers.map(l => `
            <div title="Topic ${t} • Attempt ${l.num}: ${l.pct}%"
              style="height:${Math.max(l.pct, 4)}%; background:${l.color};"
              class="absolute bottom-0 left-0 right-0 rounded-t-lg border-t border-white/60 transition-all duration-300">
            </div>`).join('')}
        </div>
        <span class="lq-heading text-[10px] font-bold text-purple-900">T${t}</span>
        <div class="flex flex-col items-center gap-0.5 mt-0.5 w-full text-center">
          ${tAtts.length
            ? tAtts.map((a, idx) => {
                const col = attemptColors[Math.min(idx, attemptColors.length - 1)].bg;
                return `<span class="inline-flex items-center gap-1 text-[8px] sm:text-[9px] font-bold text-slate-700 leading-tight whitespace-nowrap"><span class="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shrink-0" style="background:${col}"></span>A${idx + 1}: ${a.pct}%</span>`;
              }).join('')
            : `<span class="text-[8px] sm:text-[9px] text-slate-400 leading-tight">None</span>`}
        </div>
      </div>`;
  }).join('');


  const chartCardHtml = `
    <div class="bg-white/85 rounded-3xl p-5 shadow-sm border border-purple-200 space-y-4">
      <div class="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h3 class="lq-heading text-xs sm:text-sm font-extrabold text-purple-950"><i class="fa-solid fa-chart-column mr-1.5 text-purple-700"></i>Topic Improvement Bar Chart</h3>
          <p class="text-[10px] text-slate-600 font-semibold">Layered by quiz attempt (dashed line = 60% mastery)</p>
        </div>
        ${enrolled.length ? `
          <select onchange="gradesChartSubject=this.value;renderGradesView()" class="bg-purple-100 text-purple-950 rounded-full px-4 py-1.5 text-xs font-extrabold lq-heading outline-none">
            ${enrolled.map(c => `<option value="${c}" ${c === gradesChartSubject ? 'selected' : ''}>${c}</option>`).join('')}
          </select>` : ''}
      </div>
      ${!enrolled.length
        ? `<p class="text-xs font-bold text-center text-purple-900 py-8">Enrol in subjects to view your topic improvement chart.</p>`
        : `
          <div class="flex flex-wrap items-center gap-3 text-[10px] font-bold text-slate-700">
            ${attemptColors.map(c => `<span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm inline-block" style="background:${c.bg}"></span>${c.label}</span>`).join('')}
          </div>
          <div class="flex items-start justify-between gap-2 sm:gap-4 pt-2 px-1">
            ${topicBarsHtml}
          </div>
        `}
    </div>`;

  const rows = enrolled.map(code => {
    const sa = myAtts.filter(a => a.subject === code), avg = sa.length ? Math.round(sa.reduce((s, a) => s + a.pct, 0) / sa.length) : null, so = state.subjects.find(s => s.code === code);
    return `<tr>
      <td class="py-3 px-3 sm:px-4 font-bold text-purple-950 whitespace-nowrap">${code} <span class="font-normal text-slate-600 block text-[10px] max-w-[140px] sm:max-w-none truncate">${escapeHtml(so?.title || 'USM Course')}</span></td>
      <td class="py-3 px-3 sm:px-4 text-center font-bold whitespace-nowrap">${sa.length}</td>
      <td class="py-3 px-3 sm:px-4 text-center font-extrabold whitespace-nowrap">${avg === null ? '—' : avg + '%'}</td>
      <td class="py-3 px-3 sm:px-4 text-center whitespace-nowrap">${avg === null
        ? `<span class="inline-block whitespace-nowrap text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700">Not Attempted</span>`
        : `<span class="inline-block whitespace-nowrap text-[10px] font-bold px-2.5 py-0.5 rounded-full ${avg >= 60 ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}">${avg >= 60 ? 'Mastered' : 'Needs Review'}</span>`}</td>
      <td class="py-3 px-3 sm:px-4 text-right whitespace-nowrap"><button onclick="activeMaterialSubject='${code}';navigate('materials')" class="text-[10px] font-bold text-purple-700 underline whitespace-nowrap">Study Notes</button></td>
    </tr>`;
  }).join('');

  vp.innerHTML = `<div class="space-y-6 max-w-4xl mx-auto"><div class="lq-card-grad rounded-[32px] p-6 sm:p-8 space-y-5">${renderUserHeaderStrip()}${chartCardHtml}<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center"><div class="bg-white/85 rounded-2xl p-4 shadow-sm border border-purple-200"><p class="lq-heading text-[10px] font-bold text-purple-700">OVERALL AVERAGE</p><p class="lq-heading text-2xl font-extrabold text-purple-950 mt-1">${overallAvg}%</p></div><div class="bg-white/85 rounded-2xl p-4 shadow-sm border border-purple-200"><p class="lq-heading text-[10px] font-bold text-purple-700">QUIZZES ATTEMPTED</p><p class="lq-heading text-2xl font-extrabold text-purple-950 mt-1">${myAtts.length}</p></div><div class="bg-white/85 rounded-2xl p-4 shadow-sm border border-purple-200"><p class="lq-heading text-[10px] font-bold text-purple-700">WEAK TOPICS (&lt;60%)</p><p class="lq-heading text-2xl font-extrabold ${weak.length?'text-red-600':'text-emerald-600'} mt-1">${weak.length}</p></div></div><h3 class="lq-heading text-xs sm:text-sm font-bold text-purple-900 pt-2">Subject Grades Overview</h3><div class="overflow-x-auto rounded-2xl border border-purple-200 bg-white/80"><table class="w-full min-w-[520px] text-left text-xs border-collapse"><thead><tr class="bg-purple-900 text-yellow-300 lq-heading text-[10px]"><th class="py-2.5 px-4">Subject</th><th class="py-2.5 px-4 text-center">Attempts</th><th class="py-2.5 px-4 text-center">Average %</th><th class="py-2.5 px-4 text-center">Status</th><th class="py-2.5 px-4 text-right">Action</th></tr></thead><tbody class="divide-y divide-purple-100">${rows || `<tr><td colspan="5" class="py-6 text-center font-bold text-purple-900">Enrol in subjects first.</td></tr>`}</tbody></table></div>${weak.length?`<div class="bg-red-50 border border-red-200 rounded-2xl p-4 space-y-2"><h4 class="lq-heading text-xs font-extrabold text-red-900">Recommended Revision (Below 60%)</h4><div class="flex flex-wrap gap-2">${weak.map(w=>`<button onclick="activeMaterialSubject='${w.subject}';activeMaterialTopic=${w.topic};activeMaterialCategory='ALL';navigate('materials')" class="bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold px-3.5 py-1.5 rounded-full">${w.subject} Topic ${w.topic} (${w.avg}%)</button>`).join('')}</div></div>`:''}</div></div>`;
}

let studyCalYear = new Date().getFullYear(), studyCalMonth = new Date().getMonth();
let chatTab = 'group', chatTarget = '';

function openAnnouncementModal() {
  const scopes = currentUser.role === 'Admin' ? ['CAMPUS', ...state.subjects.map(s => s.code)] : (currentUser.enrolled || []);
  if (!scopes.length) return alert('Enrol in a subject first.');
  openModal(`<form onsubmit="submitAnnouncement(event)" class="space-y-4 max-w-md mx-auto"><h3 class="lq-heading text-sm font-bold text-purple-950">Post Announcement</h3><select id="ann-scope" class="lq-input bg-white font-bold">${scopes.map(s => `<option value="${s}">${s === 'CAMPUS' ? 'Campus-Wide (All Users)' : s}</option>`).join('')}</select><input type="text" id="ann-title" required placeholder="Announcement Title" class="lq-input bg-white font-bold" /><textarea id="ann-body" rows="3" required placeholder="Message details..." class="w-full bg-white rounded-2xl p-3 text-xs font-medium border border-purple-200"></textarea><div class="flex justify-end gap-2"><button type="button" onclick="closeModal()" class="px-4 py-2 rounded-full bg-white text-xs font-bold">Cancel</button><button type="submit" class="lq-heading lq-yellow-pill px-6 py-2 rounded-full text-xs font-extrabold">Publish</button></div></form>`);
}

async function submitAnnouncement(e) {
  e.preventDefault();
  state.announcements = state.announcements || [];
  state.announcements.unshift({ id: 'ann-' + Date.now(), scope: document.getElementById('ann-scope').value, title: document.getElementById('ann-title').value.trim(), body: document.getElementById('ann-body').value.trim(), authorId: currentUser.id, authorName: currentUser.name, createdAt: new Date().toLocaleDateString() });
  await saveState(); closeModal(); if (currentSection === 'admin') renderAdminView(); else renderDashboardView();
}

async function deleteAnnouncement(id) {
  state.announcements = (state.announcements || []).filter(a => a.id !== id);
  await saveState(); if (currentSection === 'admin') renderAdminView(); else renderDashboardView();
}

function renderCalendarView() {
  if (currentUser.role !== 'Student') return navigate(currentUser.role === 'Admin' ? 'admin' : 'dashboard');
  const vp = document.getElementById('viewport');
  const months = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
  const enrolled = currentUser.role === 'Admin' ? state.subjects.map(s => s.code) : (currentUser.enrolled || []);
  const firstDay = new Date(studyCalYear, studyCalMonth, 1).getDay(), daysInM = new Date(studyCalYear, studyCalMonth + 1, 0).getDate();
  const eventsByDate = {};
  state.quizzes.filter(q => enrolled.includes(q.subject) && q.dueDateISO).forEach(q => {
    (eventsByDate[q.dueDateISO] = eventsByDate[q.dueDateISO] || []).push({ label: `${q.subject} Quiz`, color: 'bg-amber-300 text-amber-950', js: `openQuizDetail('${q.id}');navigate('quizzes')` });
  });
  state.appointments.filter(a => a.state === 'upcoming' && a.status === 'APPROVED' && (a.studentId === currentUser.id || a.lecturerId === currentUser.id)).forEach(a => {
    (eventsByDate[a.dateISO] = eventsByDate[a.dateISO] || []).push({ label: `${a.subject} Consult`, color: 'bg-purple-700 text-white', js: "apptSubView='upcoming';navigate('appointments')" });
  });
  vp.innerHTML = `<div class="lq-card-grad rounded-[32px] p-6 sm:p-8 max-w-4xl mx-auto space-y-5">${renderUserHeaderStrip()}<div class="flex justify-between items-center bg-purple-200/80 rounded-full px-5 py-2.5"><button onclick="studyCalMonth--;if(studyCalMonth<0){studyCalMonth=11;studyCalYear--;}renderCalendarView()" class="font-extrabold text-purple-950">&lt;</button><span class="lq-heading text-xs sm:text-sm font-bold text-purple-950">${months[studyCalMonth]} ${studyCalYear}</span><button onclick="studyCalMonth++;if(studyCalMonth>11){studyCalMonth=0;studyCalYear++;}renderCalendarView()" class="font-extrabold text-purple-950">&gt;</button></div><div class="grid grid-cols-7 gap-2 text-center text-[10px] lq-heading font-bold text-purple-900"><span>SUN</span><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span></div><div class="grid grid-cols-7 gap-2">${Array.from({length:firstDay},()=>`<div></div>`).join('')}${Array.from({length:daysInM},(_,i)=>{ const d=i+1, iso=`${studyCalYear}-${String(studyCalMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`, evs=eventsByDate[iso]||[]; return `<div class="bg-white/85 rounded-2xl p-2 min-h-[76px] border border-purple-200 flex flex-col gap-1"><span class="text-[11px] font-extrabold text-purple-950">${d}</span>${evs.map(e=>`<button onclick="${e.js}" class="${e.color} text-[9px] font-bold px-1.5 py-0.5 rounded-lg truncate text-left">${escapeHtml(e.label)}</button>`).join('')}</div>`; }).join('')}</div></div>`;
}

function getRoomSeenTime(roomKey) {
  if (!currentUser) return 0;
  return parseInt(localStorage.getItem(`lq_seen_${roomKey}_${currentUser.id}`) || '0');
}

function getRoomClearedTime(roomKey) {
  if (!currentUser) return 0;
  return parseInt(localStorage.getItem(`lq_cleared_${roomKey}_${currentUser.id}`) || '0');
}

function getVisibleRoomMessages(roomKey) {
  const clearedAt = getRoomClearedTime(roomKey);
  return (state.messages || []).filter(m => {
    if (m.room !== roomKey) return false;
    const ts = parseInt(String(m.id || '').replace('msg-', '')) || 0;
    return ts > clearedAt;
  });
}

function markRoomSeen(roomKey) {
  if (!currentUser || !roomKey || currentUser.role === 'Admin') return;
  const maxMsgTs = (state.messages || [])
    .filter(m => m.room === roomKey)
    .reduce((max, m) => Math.max(max, parseInt(String(m.id || '').replace('msg-', '')) || 0), 0);
  localStorage.setItem(`lq_seen_${roomKey}_${currentUser.id}`, String(Math.max(Date.now(), maxMsgTs)));
  updateChatBadge();
}


function getRoomUnreadCount(roomKey) {
  const seen = Math.max(getRoomSeenTime(roomKey), getRoomClearedTime(roomKey));
  return (state.messages || []).filter(m => {
    if (m.room !== roomKey || m.senderId === currentUser.id) return false;
    const ts = parseInt(String(m.id || '').replace('msg-', '')) || 0;
    return ts > seen;
  }).length;
}

function updateChatBadge() {
  const mainBadge = document.getElementById('chat-unread-badge');
  const grpBadge = document.getElementById('chat-group-badge');
  const prvBadge = document.getElementById('chat-private-badge');
  if (!currentUser || currentUser.role === 'Admin') {
    mainBadge?.classList.add('hidden');
    grpBadge?.classList.add('hidden');
    prvBadge?.classList.add('hidden');
    return;
  }
  const enrolled = currentUser.enrolled || [];
  let grpUnread = 0, prvUnread = 0;

  (state.messages || []).forEach(m => {
    if (m.senderId === currentUser.id) return;
    const ts = parseInt(String(m.id || '').replace('msg-', '')) || 0;
    const seen = Math.max(getRoomSeenTime(m.room), getRoomClearedTime(m.room));
    if (ts <= seen) return;
    if (m.room.startsWith('grp_') && enrolled.includes(m.room.slice(4))) grpUnread++;
    else if (m.room.startsWith('dm_') && m.room.slice(3).split('_').includes(currentUser.id)) prvUnread++;
  });

  const total = grpUnread + prvUnread;
  if (mainBadge) { mainBadge.innerText = total; mainBadge.classList.toggle('hidden', total === 0); }
  if (grpBadge) { grpBadge.innerText = grpUnread; grpBadge.classList.toggle('hidden', grpUnread === 0); }
  if (prvBadge) { prvBadge.innerText = prvUnread; prvBadge.classList.toggle('hidden', prvUnread === 0); }
}

function toggleChatDrawer(force) {
  if (currentUser?.role === 'Admin') force = false;
  const el = document.getElementById('chat-drawer');
  if (!el) return;
  const open = typeof force === 'boolean' ? force : !el.classList.contains('chat-open');
  el.classList.toggle('chat-open', open);
  if (open) renderChatDrawer();
}

function renderChatDrawer() {
  if (!currentUser) return;
  document.getElementById('chat-tab-group')?.classList.toggle('border-b-2', chatTab === 'group');
  document.getElementById('chat-tab-private')?.classList.toggle('border-b-2', chatTab === 'private');

  const selectorBar = document.getElementById('chat-selector-bar');
  const searchEl = document.getElementById('chat-search-input');
  const dmHeader = document.getElementById('chat-dm-header');
  const dmTitle = document.getElementById('chat-dm-title');
  const chatList = document.getElementById('chat-private-list');
  const msgBox = document.getElementById('chat-messages-box');
  const form = document.getElementById('chat-form');

  // LIST VIEW (Both Group & Private use WhatsApp-style list)
  if (!chatTarget) {
    selectorBar.classList.remove('hidden');
    if (searchEl) searchEl.placeholder = chatTab === 'group' ? 'Search course...' : 'Search name...';
    dmHeader.classList.add('hidden');
    chatList.classList.remove('hidden');
    msgBox.classList.add('hidden');
    form.classList.add('hidden');

    const q = (searchEl?.value || '').trim().toLowerCase();
    const items = chatTab === 'group'
      ? (currentUser.enrolled || [])
          .filter(c => !q || c.toLowerCase().includes(q))
          .map(c => {
            const roomKey = `grp_${c}`;
            const roomMsgs = getVisibleRoomMessages(roomKey);
            const lastMsg = roomMsgs[roomMsgs.length - 1] || null;
            const lastTs = lastMsg ? (parseInt(String(lastMsg.id || '').replace('msg-', '')) || 0) : 0;
            return { id: c, title: `${c} Group Chat`, sub: 'Course Group', lastMsg, lastTs, unread: getRoomUnreadCount(roomKey) };
          })
      : state.users
          .filter(u => u.id !== currentUser.id && u.role !== 'Admin' && u.status === 'APPROVED' && (!q || u.name.toLowerCase().includes(q)))
          .map(u => {
            const roomKey = `dm_${[currentUser.id, u.id].sort().join('_')}`;
            const roomMsgs = getVisibleRoomMessages(roomKey);
            const lastMsg = roomMsgs[roomMsgs.length - 1] || null;
            const lastTs = lastMsg ? (parseInt(String(lastMsg.id || '').replace('msg-', '')) || 0) : 0;
            return { id: u.id, title: u.name, sub: u.role, lastMsg, lastTs, unread: getRoomUnreadCount(roomKey) };
          });

    items.sort((a, b) => b.lastTs - a.lastTs || a.title.localeCompare(b.title));

    chatList.innerHTML = !items.length
      ? `<p class="text-center text-slate-500 py-8">${chatTab === 'group' ? 'No enrolled courses found.' : 'No users found.'}</p>`
      : items.map(({ id, title, sub, lastMsg, unread }) => `
        <button onclick="chatTarget='${id}';renderChatDrawer()" class="w-full text-left p-3 rounded-2xl border ${unread ? 'bg-purple-100/90 border-purple-400' : 'bg-white hover:bg-purple-50 border-purple-100'} flex items-center justify-between gap-2 transition">
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <p class="font-extrabold text-purple-950 truncate">${escapeHtml(title)} <span class="font-normal text-[10px] text-purple-700">(${escapeHtml(sub)})</span></p>
              ${lastMsg?.sentAt ? `<span class="text-[9px] text-slate-500 shrink-0">${lastMsg.sentAt}</span>` : ''}
            </div>
            <p class="text-[11px] ${unread ? 'font-bold text-purple-900' : 'text-slate-500'} truncate mt-0.5">
              ${lastMsg ? `${lastMsg.senderId === currentUser.id ? 'You: ' : (chatTab === 'group' ? escapeHtml(lastMsg.senderName) + ': ' : '')}${escapeHtml(lastMsg.text)}` : 'Tap to start chatting'}
            </p>
          </div>
          ${unread ? `<span class="bg-red-500 text-white text-[10px] font-extrabold min-w-[20px] h-[20px] px-1.5 rounded-full flex items-center justify-center shrink-0">${unread}</span>` : ''}
        </button>`).join('');
  } else {
    // OPEN CHAT VIEW (Both Group & Private)
    selectorBar.classList.add('hidden');
    dmHeader.classList.remove('hidden');
    if (dmTitle) {
      if (chatTab === 'group') {
        dmTitle.innerText = `${chatTarget} Group Chat`;
      } else {
        const peer = state.users.find(u => u.id === chatTarget);
        dmTitle.innerText = peer ? `${peer.name} (${peer.role})` : 'Private Chat';
      }
    }
    chatList.classList.add('hidden');
    msgBox.classList.remove('hidden');
    form.classList.remove('hidden');
    renderChatMessages();
  }
}

function renderChatMessages() {
  const box = document.getElementById('chat-messages-box');
  if (!box || !chatTarget) { if (box) box.innerHTML = `<p class="text-center text-slate-500 py-8">Select a conversation above.</p>`; return; }
  const roomKey = chatTab === 'group' ? `grp_${chatTarget}` : `dm_${[currentUser.id, chatTarget].sort().join('_')}`;
  if (document.getElementById('chat-drawer')?.classList.contains('chat-open')) markRoomSeen(roomKey);
  const msgs = getVisibleRoomMessages(roomKey);
  box.innerHTML = !msgs.length ? `<p class="text-center text-slate-500 py-8">No messages yet. Say hi!</p>` : msgs.map(m => {
    const mine = m.senderId === currentUser.id;
    return `<div class="flex flex-col ${mine ? 'items-end' : 'items-start'}"><div class="max-w-[82%] rounded-2xl px-3 py-2 ${mine ? 'bg-purple-700 text-white' : 'bg-purple-100 text-purple-950'}"><div class="flex items-center justify-between gap-2"><p class="text-[9px] font-extrabold opacity-75">${escapeHtml(m.senderName)}${m.sentAt ? ` • ${m.sentAt}` : ''}</p>${mine ? `<button onclick="deleteChatMessage('${m.id}')" class="text-[10px] text-white/75 hover:text-yellow-300 transition" title="Delete message"><i class="fa-solid fa-trash-can"></i></button>` : ''}</div><p class="text-xs leading-snug mt-0.5">${escapeHtml(m.text)}</p></div></div>`;
  }).join('');
  box.scrollTop = box.scrollHeight;
}

function deleteEntirePrivateChat() {
  if (!chatTarget) return;
  const roomKey = chatTab === 'group' ? `grp_${chatTarget}` : `dm_${[currentUser.id, chatTarget].sort().join('_')}`;
  const label = chatTab === 'group' ? `${chatTarget} Group Chat` : (state.users.find(u => u.id === chatTarget)?.name || 'this user');
  openConfirmModal({
    title: 'Clear Chat For You?',
    message: `Delete all messages in "${label}" from your screen only? Other people will still see their copy.`,
    confirmText: 'Delete For Me',
    onConfirm: async () => {
      const maxMsgTs = (state.messages || [])
        .filter(m => m.room === roomKey)
        .reduce((max, m) => Math.max(max, parseInt(String(m.id || '').replace('msg-', '')) || 0), 0);
      const now = String(Math.max(Date.now(), maxMsgTs));
      localStorage.setItem(`lq_cleared_${roomKey}_${currentUser.id}`, now);
      localStorage.setItem(`lq_seen_${roomKey}_${currentUser.id}`, now);
      chatTarget = '';
      renderChatDrawer();
      updateChatBadge();
    }
  });
}

async function sendChatMessage(e) {
  e.preventDefault();
  const inp = document.getElementById('chat-input'), txt = inp?.value.trim();
  if (!txt || !chatTarget) return;
  const roomKey = chatTab === 'group' ? `grp_${chatTarget}` : `dm_${[currentUser.id, chatTarget].sort().join('_')}`;
  state.messages = state.messages || [];
  state.messages.push({ id: 'msg-' + Date.now(), room: roomKey, senderId: currentUser.id, senderName: currentUser.name, text: txt, sentAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
  inp.value = '';
  await saveState();
  renderChatMessages();
}
async function deleteChatMessage(msgId) {
  const msg = (state.messages || []).find(m => m.id === msgId);
  if (!msg || msg.senderId !== currentUser.id) return;
  state.messages = state.messages.filter(m => m.id !== msgId);
  await saveState();
  renderChatMessages();
  updateChatBadge();
}
document.addEventListener('click', (e) => {
  const pop = document.getElementById('notif-popover'), btn = document.getElementById('notif-bell-btn');
  if (pop && !pop.classList.contains('hidden') && !pop.contains(e.target) && !btn?.contains(e.target)) pop.classList.add('hidden');
});

