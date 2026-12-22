// Team Room (lite): 조 편성 · 교실 배치도. 서버 없이 브라우저에 저장됩니다.
/* ---------------- i18n ---------------- */
const T = {
  ko: {
    tagline: '조 편성 · 교실 배치도',
    general: '일반 모드', generalDesc: '로그인 없이 이름만 붙여 넣고 바로 조를 나눕니다.',
    teacher: '강사 모드', teacherDesc: '학기 내내 명단을 저장하고, 출석한 학생만 눌러 조를 편성합니다.',
    student: '학생 참여하기', studentDesc: '수업 코드와 학번을 입력하면 내 조와 모일 위치가 보입니다.',
    names: '이름 (한 줄에 한 명)', namesPh: '김덕성\n이하늘\n박미래\n…',
    rosterPh: '김덕성\n이하늘\n20240003 김민지\n20240117 김민지',
    rosterHelp: '이름만 입력하면 됩니다. 동명이인만 "학번 이름"으로 입력하면 학번 뒤 세 자리로 구분됩니다. 학생 화면에는 학번이 보이지 않습니다.',
    byGroups: '조 개수로', bySize: '조당 인원으로', labels: '조 이름', letters: 'A, B, C', numbers: '1, 2, 3',
    make: '조 편성하기', reshuffle: '다시 섞기', groups: '조', members: '명',
    map: '교실 배치도', board: '칠판', podium: '교탁', showMap: '배치도 보이기',
    mapHelp: '테이블을 드래그하면 모이는 위치가 바뀝니다. 조 이름은 클릭해서 고칠 수 있어요.', fullscreen: '전체 화면', resetSeats: '자리 초기화',
    memberHelp: '이름을 다른 조로 드래그하면 조가 바뀝니다.',
    login: 'Google로 로그인', logout: '로그아웃', myClasses: '내 수업',
    newClass: '새 수업 만들기', classTitle: '수업 이름', classTitlePh: '예: 사회심리학 (월 3교시)',
    roster: '명단', save: '저장', edit: '명단 수정', cancel: '취소', del: '삭제',
    attendance: '오늘 출석', attendHelp: '결석한 학생을 눌러 끄세요.', all: '전체 선택', none: '전체 해제',
    present: '출석', recent: '최근 세션', open: '열기',
    sessionCode: '수업 코드', joinLink: '학생 참여 주소', allowRename: '학생이 조 이름 변경 가능',
    chat: '조별 채팅', send: '보내기', chatPh: '메시지 입력…', toGroup: '보낼 조',
    code: '수업 코드', sid: '이름', join: '참여하기', last3: '학번 뒤 세 자리', dupNote: '같은 이름이 있어요. 학번 뒤 세 자리를 입력해 주세요.',
    yourGroup: '내 조', goHere: '여기로 모이세요', rename: '조 이름 바꾸기', teamChat: '우리 조 채팅',
    notFound: '수업 코드를 찾을 수 없습니다.', notInRoster: '명단에서 찾을 수 없습니다. 강사에게 확인하세요.',
    noFirebase: 'Firebase 설정이 비어 있어 일반 모드만 사용할 수 있습니다. README를 참고해 firebase-config.js를 채워 주세요.',
    saved: '저장했습니다', copied: '복사했습니다', teacherTag: '강사', back: '← 뒤로',
    needPeople: '이름을 2명 이상 입력하세요.', unassigned: '미배정', resetNames: '조 이름 초기화',
    confirmDel: '이 수업을 삭제할까요? 명단도 함께 삭제됩니다.'
  },
  en: {
    tagline: 'Groups · Classroom map',
    general: 'Quick mode', generalDesc: 'Paste names and split them into groups, no login needed.',
    teacher: 'Instructor mode', teacherDesc: 'Save your roster for the semester and group whoever is present in one click.',
    student: 'Join as student', studentDesc: 'Enter the class code and your ID to see your group and where to meet.',
    names: 'Names (one per line)', namesPh: 'Alex Kim\nJamie Lee\nSam Park\n…',
    rosterPh: 'Alex Kim\nJamie Lee\n20240003 Sam Park\n20240117 Sam Park',
    rosterHelp: 'Names alone are enough. Only for students who share a name, enter "ID Name" and the last 3 digits will tell them apart. IDs are never shown to students.',
    byGroups: 'Number of groups', bySize: 'People per group', labels: 'Group labels', letters: 'A, B, C', numbers: '1, 2, 3',
    make: 'Make groups', reshuffle: 'Reshuffle', groups: 'groups', members: 'people',
    map: 'Classroom map', board: 'Board', podium: 'Podium', showMap: 'Show map',
    mapHelp: 'Drag a table to change where the group meets. Click a group name to rename it.', fullscreen: 'Full screen', resetSeats: 'Reset seats',
    memberHelp: 'Drag a name onto another group to move it.',
    login: 'Sign in with Google', logout: 'Sign out', myClasses: 'My classes',
    newClass: 'New class', classTitle: 'Class name', classTitlePh: 'e.g., Social Psychology (Mon 3)',
    roster: 'Roster', save: 'Save', edit: 'Edit roster', cancel: 'Cancel', del: 'Delete',
    attendance: "Today's attendance", attendHelp: 'Tap absent students to turn them off.', all: 'Select all', none: 'Clear all',
    present: 'present', recent: 'Recent sessions', open: 'Open',
    sessionCode: 'Class code', joinLink: 'Student link', allowRename: 'Students can rename their group',
    chat: 'Team chats', send: 'Send', chatPh: 'Type a message…', toGroup: 'To group',
    code: 'Class code', sid: 'Your name', join: 'Join', last3: 'Last 3 digits of your ID', dupNote: 'Someone else has this name. Enter the last 3 digits of your student ID.',
    yourGroup: 'Your group', goHere: 'Meet here', rename: 'Rename group', teamChat: 'Team chat',
    notFound: 'Class code not found.', notInRoster: 'Not found in the roster. Please check with your instructor.',
    noFirebase: 'Firebase is not configured, so only Quick mode works. Fill in firebase-config.js (see README).',
    saved: 'Saved', copied: 'Copied', teacherTag: 'Instructor', back: '← Back',
    needPeople: 'Enter at least 2 names.', unassigned: 'Unassigned', resetNames: 'Reset group names',
    confirmDel: 'Delete this class and its roster?'
  }
};
let lang = localStorage.getItem('tr_lang') || 'ko';
const t = k => (T[lang] && T[lang][k]) || T.ko[k] || k;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $app = document.getElementById('app');
const toast = msg => { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 1600); };

document.getElementById('langBtn').onclick = () => {
  lang = lang === 'ko' ? 'en' : 'ko';
  localStorage.setItem('tr_lang', lang);
  document.documentElement.lang = lang;
  route();
};

/* ---------------- grouping helpers ---------------- */
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function labelFor(i, style) {
  if (style === 'num') return String(i + 1);
  let s = '', n = i; do { s = String.fromCharCode(65 + (n % 26)) + s; n = Math.floor(n / 26) - 1; } while (n >= 0); return s;
}
function defaultZones(n) {
  // place n zones in a grid below the board/podium
  const cols = Math.min(n, Math.ceil(Math.sqrt(n * 1.6))), rows = Math.ceil(n / cols);
  const top = 24, bottom = 97, left = 4, right = 92;
  const cw = (right - left) / cols, rh = (bottom - top) / rows;
  const w = Math.min(cw * 0.86, 27), h = Math.min(rh * 0.86, 30);
  return Array.from({ length: n }, (_, i) => {
    const r = Math.floor(i / cols), c = i % cols;
    return { x: +(left + c * cw + (cw - w) / 2).toFixed(2), y: +(top + r * rh + (rh - h) / 2).toFixed(2), w: +w.toFixed(2), h: +h.toFixed(2) };
  });
}
function makeGroups(ids, mode, value, style, oldGroups) {
  const people = shuffle(ids);
  let n = mode === 'size' ? Math.max(1, Math.round(people.length / Math.max(1, value))) : Math.max(1, Math.min(value, people.length));
  const zones = defaultZones(n);
  const groups = Array.from({ length: n }, (_, i) => {
    const keep = oldGroups && oldGroups[i];
    return { id: 'g' + (i + 1), label: labelFor(i, style), members: [], ...(keep ? { x: keep.x, y: keep.y, w: keep.w, h: keep.h } : zones[i]) };
  });
  people.forEach((p, i) => groups[i % n].members.push(p));
  const assign = {}; groups.forEach(g => g.members.forEach(m => assign[m] = g.id));
  return { groups, assign };
}
const safeKey = s => String(s).replace(/[.#$/\[\]~*]/g, '_');
const tagHTML = () => '';
/* ---------------- shared renderers ---------------- */
const PALETTE = ['#4E79A7', '#F28E2B', '#E15759', '#59A14F', '#B07AA1', '#76B7B2', '#EDC948', '#9C755F', '#FF9DA7', '#5B8FD6', '#D37295', '#8CD17D'];
function hashColor(key) { let h = 0; for (const c of String(key)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return PALETTE[h % PALETTE.length]; }
function initials(name) {
  name = String(name || '').trim(); if (!name) return '?';
  if (/[\uAC00-\uD7A3]/.test(name)) return name.replace(/\s+/g, '').slice(-2);
  const parts = name.split(/\s+/); return (parts[0][0] + (parts[1] ? parts[1][0] : (parts[0][1] || ''))).toUpperCase();
}
function avatar(sid, name, cls = '', style = '', title = name) {
  return `<span class="av ${cls}" style="background:${hashColor(sid)};${style}" title="${esc(title)}">${esc(initials(name))}</span>`;
}
function groupsHTML(state, opts) {
  const { groups, names, groupNames = {} } = state;
  return `<div class="groups">${groups.map((g, gi) => {
    const nm = groupNames[g.id] || g.label;
    const mine = opts.mine === g.id ? ' mine' : '';
    return `<div class="group${mine}" data-gid="${g.id}">
      <div class="group-head"><span class="group-dot" style="background:${PALETTE[gi % PALETTE.length]}"></span><span class="group-name" data-gid="${g.id}" ${opts.renameGroups ? 'contenteditable="true"' : ''}>${esc(nm)}</span>
      <span class="muted count">${g.members.length}${t('members')}</span></div>
      <div class="member-list">${g.members.map(m => `<span class="member" draggable="${!!opts.dragMembers}" data-sid="${esc(m)}">${avatar(m, names[m] || m, 'sm')}<span>${esc(names[m] || m)}${tagHTML(state.tags, m)}</span></span>`).join('')}</div>
    </div>`;
  }).join('')}</div>`;
}
function mapHTML(state, opts) {
  const { groups, names = {}, groupNames = {} } = state;
  return `<div class="room" id="room">
    <div class="windows"><span></span><span></span><span></span></div>
    <div class="door"></div>
    <div class="board"><span>${t('board')}</span><div class="tray"></div></div>
    <div class="podium"><span class="av teacher-av">T</span><div class="desk">${t('podium')}</div></div>
    ${groups.map((g, gi) => {
      const nm = groupNames[g.id] || g.label; const mine = opts.mine === g.id;
      const k = g.members.length || 1;
      const seats = g.members.map((m, i) => {
        const a = (-90 + 360 * i / k) * Math.PI / 180;
        const x = 50 + 41 * Math.cos(a), y = 50 + 38 * Math.sin(a);
        const me = opts.me && m === opts.me;
        return avatar(m, names[m] || m, 'seat' + (me ? ' me' : ''), `left:${x.toFixed(1)}%;top:${y.toFixed(1)}%`, (names[m] || m) + (state.tags && state.tags[m] ? ' ' + state.tags[m] : ''));
      }).join('');
      return `<div class="zone${opts.dragZones ? ' editable' : ''}${mine ? ' mine' : ''}" data-gid="${g.id}" style="left:${g.x}%;top:${g.y}%;width:${g.w}%;height:${g.h}%;--gc:${PALETTE[gi % PALETTE.length]}">
        ${mine ? `<span class="here">${t('goHere')}</span>` : ''}
        <div class="table"><b>${esc(nm)}</b></div>${seats}</div>`;
    }).join('')}
  </div>`;
}
function wireGroups(root, opts) {
  if (opts.dragMembers) {
    root.querySelectorAll('.member[draggable="true"]').forEach(el => el.addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', el.dataset.sid)));
    root.querySelectorAll('.group').forEach(box => {
      box.addEventListener('dragover', e => { e.preventDefault(); box.classList.add('dropover'); });
      box.addEventListener('dragleave', () => box.classList.remove('dropover'));
      box.addEventListener('drop', e => { e.preventDefault(); box.classList.remove('dropover'); const sid = e.dataTransfer.getData('text/plain'); if (sid) opts.onMoveMember(sid, box.dataset.gid); });
    });
  }
  if (opts.renameGroups) {
    root.querySelectorAll('.group-name[contenteditable=true]').forEach(el => {
      el.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } });
      el.addEventListener('blur', () => { const v = el.textContent.trim().slice(0, 30); if (v) opts.onRename(el.dataset.gid, v); });
    });
  }
}
function wireMap(root, opts) {
  if (!opts.dragZones) return;
  const room = root.querySelector('#room'); if (!room) return;
  room.querySelectorAll('.zone').forEach(z => {
    z.addEventListener('pointerdown', e => {
      e.preventDefault(); z.setPointerCapture(e.pointerId);
      const r = room.getBoundingClientRect();
      const startX = e.clientX, startY = e.clientY, x0 = parseFloat(z.style.left), y0 = parseFloat(z.style.top);
      const w = parseFloat(z.style.width), h = parseFloat(z.style.height);
      const move = ev => {
        const nx = Math.min(100 - w, Math.max(0, x0 + (ev.clientX - startX) / r.width * 100));
        const ny = Math.min(100 - h, Math.max(9, y0 + (ev.clientY - startY) / r.height * 100));
        z.style.left = nx + '%'; z.style.top = ny + '%';
      };
      const up = () => {
        z.removeEventListener('pointermove', move); z.removeEventListener('pointerup', up);
        opts.onMoveZone(z.dataset.gid, +parseFloat(z.style.left).toFixed(2), +parseFloat(z.style.top).toFixed(2));
      };
      z.addEventListener('pointermove', move); z.addEventListener('pointerup', up);
    });
  });
}
function moveMember(state, sid, gid) {
  const groups = state.groups.map(g => ({ ...g, members: g.members.filter(m => m !== sid) }));
  const target = groups.find(g => g.id === gid); if (target) target.members.push(sid);
  const assign = { ...state.assign, [sid]: gid };
  return { groups, assign };
}

/* ---------------- options form (shared) ---------------- */
function optionsHTML(o) {
  return `<div class="row">
    <select id="mode"><option value="groups" ${o.mode === 'groups' ? 'selected' : ''}>${t('byGroups')}</option><option value="size" ${o.mode === 'size' ? 'selected' : ''}>${t('bySize')}</option></select>
    <input id="value" type="number" min="1" max="60" value="${o.value}" style="width:80px">
    <label>${t('labels')}</label>
    <select id="style"><option value="abc" ${o.style !== 'num' ? 'selected' : ''}>${t('letters')}</option><option value="num" ${o.style === 'num' ? 'selected' : ''}>${t('numbers')}</option></select>
  </div>`;
}
const readOptions = () => ({ mode: document.getElementById('mode').value, value: Math.max(1, +document.getElementById('value').value || 1), style: document.getElementById('style').value });

/* ---------------- general (local) mode ---------------- */
function viewGeneral() {
  const data = JSON.parse(localStorage.getItem('tr_general') || 'null') || { text: '', opt: { mode: 'groups', value: 4, style: 'abc' }, state: null };
  const persist = () => localStorage.setItem('tr_general', JSON.stringify(data));
  const render = () => {
    const st = data.state;
    $app.innerHTML = `<h1>Team Room</h1><div class="muted">${t('tagline')}</div>
    <div class="layout">
      <div>
        <label>${t('names')}</label><textarea id="names" placeholder="${esc(t('namesPh'))}">${esc(data.text)}</textarea>
        <div class="section">${optionsHTML(data.opt)}</div>
        <div class="row section"><button class="btn" id="go">${st ? t('reshuffle') : t('make')}</button></div>
        ${st ? `<div class="section"><div class="muted">${t('memberHelp')}</div><div class="section">${groupsHTML(st, { dragMembers: true, renameGroups: true })}</div></div>` : ''}
      </div>
      <div>${st ? `<div class="row" style="justify-content:space-between"><h2 style="margin:0">${t('map')}</h2><div class="row"><button class="btn ghost small" id="resetSeats">${t('resetSeats')}</button><button class="btn small" id="full">${t('fullscreen')}</button></div></div><div class="muted" style="margin-bottom:8px">${t('mapHelp')}</div><div id="mapBox">${mapHTML(st, { dragZones: true })}</div>` : ''}</div>
    </div>`;
    document.getElementById('names').oninput = e => { data.text = e.target.value; persist(); };
    document.getElementById('go').onclick = () => {
      const list = data.text.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
      if (list.length < 2) return toast(t('needPeople'));
      data.opt = readOptions();
      const names = {}; const ids = list.map((n, i) => { const id = 'p' + i; names[id] = n; return id; });
      const prev = data.state && data.state.groups.length ? data.state.groups : null;
      const { groups, assign } = makeGroups(ids, data.opt.mode, data.opt.value, data.opt.style, prev);
      data.state = { groups, assign, names, groupNames: {} };
      persist(); render();
    };
    if (st) {
      const mapOpts = { dragZones: true, onMoveZone: (gid, x, y) => { const g = st.groups.find(g => g.id === gid); g.x = x; g.y = y; persist(); } };
      wireGroups($app, {
        dragMembers: true, renameGroups: true,
        onMoveMember: (sid, gid) => { Object.assign(st, moveMember(st, sid, gid)); persist(); render(); },
        onRename: (gid, v) => { st.groupNames[gid] = v; persist(); document.getElementById('mapBox').innerHTML = mapHTML(st, { dragZones: true }); wireMap($app, mapOpts); }
      });
      wireMap($app, mapOpts);
      document.getElementById('full').onclick = () => { const r = document.getElementById('room'); (r.requestFullscreen || r.webkitRequestFullscreen).call(r); };
      document.getElementById('resetSeats').onclick = () => { const z = defaultZones(st.groups.length); st.groups.forEach((g, i) => Object.assign(g, z[i])); persist(); render(); };
    }
  };
  render();
}


function route() { document.getElementById('langBtn').textContent = lang === 'ko' ? 'EN' : '한국어'; document.documentElement.lang = lang; viewGeneral(); }
route();
