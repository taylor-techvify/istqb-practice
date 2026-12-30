(() => {
  'use strict';

  const QS = window.QUESTIONS || [];
  const WHY = window.WHY || {};
  QS.forEach(q => { if (!q.why) q.why = WHY[q.id] || null; });
  const BYID = new Map(QS.map(q => [q.id, q]));

  const CH = {
    1: 'Fundamentals of Testing',
    2: 'Testing Throughout the SDLC',
    3: 'Static Testing',
    4: 'Test Analysis and Design',
    5: 'Managing the Test Activities',
    6: 'Test Tools'
  };
  // Cấu trúc đề thi CTFL v4.0: 40 câu, đỗ 26/40 (65%).
  const EXAM_DIST = { 1: 8, 2: 6, 3: 4, 4: 11, 5: 9, 6: 2 };
  const EXAM_K3 = { 4: 5, 5: 3 };
  const PASS = 0.65;
  const LETTERS = ['A', 'B', 'C', 'D'];
  const ICONS = ['🦊', '🐼', '🐯', '🐸', '🐵', '🦉', '🐙', '🦄', '🐧', '🐱', '🐶', '🐲',
    '🦁', '🐨', '🐰', '🐻', '🚀', '⭐', '🔥', '🎯', '🍀', '🎧', '☕', '🤖'];
  const OFFICIAL_URL = 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/';
  const OFFICIAL = window.OFFICIAL || {};           // bảng đáp án đề mẫu chính thức A, B, C, D
  const pdfUrl = id => 'https://istqb.org/?sdm_process_download=1&download_id=' + id;
  const SHEET_ENDPOINT = (window.APP_CONFIG || {}).sheetEndpoint || '';
  // Các câu hỏi sau bước nhập tên. Lựa chọn cuối cùng ("Others") cho phép tự gõ.
  const ONBOARD = [
    { key: 'rel', title: 'What is your relationship with Taylor?', placeholder: 'Type your relationship',
      options: ['Friends', 'Gay friends', 'Old colleagues', 'Old gay colleagues', 'Others'] },
    { key: 'src', title: 'How do you know Taylor?', placeholder: 'Type how you know Taylor',
      options: ['Dating app', 'On the street', 'Corporate', 'Unknown', 'Others'] }
  ];
  const nextStep = () => ONBOARD.find(st => !me[st.key]) || null;
  const POP_PASS = 'Bạn giỏi vl, đi thi pass thật hãy cho Taylor tiền nhé';
  const POP_FAIL = 'Failed thì thôi, làm lại, thi thử thôi gì căng!!!';
  const IMG = { hello: 'img/vai-chuong.png', back: 'img/welcome-back.webp', pass: 'img/10-diem.png', fail: 'img/do-an-hai.png' };

  // Bốn đề cố định: chia đều câu hỏi theo chương, mức K và mục tiêu học tập,
  // để mỗi đề có đúng 8/6/4/11/9/2 câu và 8 câu K3 như đề thật.
  const EXAMS = (() => {
    const rank = { K3: 0, K1: 1, K2: 2 };
    const sets = [[], [], [], []];
    for (const ch of Object.keys(CH).map(Number)) {
      QS.filter(q => q.ch === ch)
        .sort((a, b) => rank[a.k] - rank[b.k] || a.lo.localeCompare(b.lo) || a.id.localeCompare(b.id))
        .forEach((q, i) => sets[i % 4].push(q.id));
    }
    return sets.map(ids => ids.sort());
  })();

  const g = {
    get(k, d) {
      try { const v = localStorage.getItem('istqb.' + k); return v ? JSON.parse(v) : d; } catch { return d; }
    },
    set(k, v) {
      try { localStorage.setItem('istqb.' + k, JSON.stringify(v)); } catch { /* bỏ qua khi hết dung lượng */ }
    },
    del(k) { try { localStorage.removeItem('istqb.' + k); } catch { /* bỏ qua */ } }
  };

  const $app = document.getElementById('app');
  const $top = document.getElementById('topbar-right');

  // ───────── người dùng ─────────
  let users = g.get('users', []);
  let me = users.find(u => u.id === g.get('current', null)) || null;
  let settings, stats, history, S;
  let R = null;                 // kết quả đang xem
  let view = 'home';
  let filter = 'all';
  let pracCh = new Set([1, 2, 3, 4, 5, 6]);
  let pracCount = 10;
  let pracExam = 0;
  let newName = '';
  let newIcon = ICONS[0];
  let loginErr = '';
  let relChoice = -1;
  let relOther = '';
  let relErr = '';
  // Điện thoại Android và một số trình duyệt không hiển thị được PDF bên trong trang.
  const CAN_SHOW_PDF = navigator.pdfViewerEnabled !== false;
  let localPdf = null;   // file đề người dùng tự chọn: { exam, url, name }
  let pdfErr = '';
  let ticker = null;

  const isAnswered = it => Array.isArray(it.chosen) ? it.chosen.length > 0 : it.chosen !== null;

  const ukey = (k, id) => 'u.' + (id || me.id) + '.' + k;
  const save = (k, v) => { if (me) g.set(ukey(k), v); };

  function loadUser() {
    if (!me) { settings = { examDate: '', minutes: 60 }; stats = {}; history = []; S = null; return; }
    settings = Object.assign({ examDate: '', minutes: 60 }, g.get(ukey('settings'), {}));
    stats = g.get(ukey('stats'), {});        // { [id]: { n, w, last } }  last = 1 nếu lần gần nhất làm sai
    history = g.get(ukey('history'), []);
    S = g.get(ukey('session'), null);        // bài đang làm
    const valid = S && (S.mode === 'official' ? !!OFFICIAL[S.exam] : S.items.every(it => BYID.has(it.id)));
    if (S && !valid) { S = null; save('session', null); }
    syncUser(me);
  }

  // Gửi username, icon và hai câu trả lời về Google Sheet (chỉ khi đã cấu hình sheetEndpoint), mỗi người một lần.
  function syncUser(u) {
    if (!SHEET_ENDPOINT || !u || !u.rel || !u.src || u.sent) return;
    fetch(SHEET_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ id: u.id, name: u.name, icon: u.icon, relation: u.rel, source: u.src })
    }).then(() => { u.sent = true; g.set('users', users); }).catch(() => { /* thử lại ở lần mở sau */ });
  }

  function createUser(name, icon) {
    const id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const first = users.length === 0;
    users.push({ id, name, icon, at: Date.now() });
    g.set('users', users);
    if (first) {
      // Chuyển dữ liệu của bản cũ (chưa có người dùng) sang người dùng đầu tiên.
      for (const k of ['settings', 'stats', 'history']) {
        const v = g.get(k, null);
        if (v !== null) { g.set(ukey(k, id), v); g.del(k); }
      }
      g.del('session');
    }
    selectUser(id);
  }

  function selectUser(id) {
    me = users.find(u => u.id === id) || null;
    g.set('current', me ? me.id : null);
    loadUser();
    R = null;
    view = 'home';
  }

  function deleteUser(id) {
    for (const k of ['settings', 'stats', 'history', 'session']) g.del(ukey(k, id));
    users = users.filter(u => u.id !== id);
    g.set('users', users);
    if (me && me.id === id) selectUser(null);
  }

  loadUser();

  // ───────── tiện ích ─────────
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const fmtTime = sec => {
    sec = Math.max(0, Math.round(sec));
    const m = Math.floor(sec / 60), s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };
  const fmtDate = ts => new Date(ts).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const wrongIds = () => QS.filter(q => stats[q.id] && stats[q.id].last === 1).map(q => q.id);
  const whyWrong = (q, oi) => {
    if (oi === q.a || !q.why) return '';
    return q.why[[0, 1, 2, 3].filter(i => i !== q.a).indexOf(oi)] || '';
  };

  function confirmDlg(title, body, okText) {
    const dlg = document.getElementById('dlg');
    document.getElementById('dlg-title').textContent = title;
    document.getElementById('dlg-body').textContent = body;
    const ok = document.getElementById('dlg-ok'), cancel = document.getElementById('dlg-cancel');
    ok.textContent = okText || 'Đồng ý';
    return new Promise(resolve => {
      const done = v => { ok.onclick = cancel.onclick = dlg.oncancel = null; dlg.close(); resolve(v); };
      ok.onclick = () => done(true);
      cancel.onclick = () => done(false);
      dlg.oncancel = e => { e.preventDefault(); done(false); };
      dlg.showModal();
    });
  }

  // Pop-up ảnh có dấu X: chào người dùng mới (sau câu hỏi cuối) và chào người dùng quay lại.
  function showMeme(title, src) {
    const m = document.getElementById('meme');
    const img = document.getElementById('meme-img');
    document.getElementById('meme-title').textContent = title;
    img.src = src;
    img.alt = title;
    document.getElementById('meme-x').onclick = () => m.close();
    m.onclick = e => { if (e.target === m) m.close(); };
    if (!m.open) m.showModal();
  }

  // Chào người dùng cũ quay lại. Không hiện khi người đó còn câu hỏi chưa trả lời.
  function welcomeBack() {
    if (me && !nextStep()) showMeme('Welcome back, ' + me.name + '!', IMG.back);
  }

  // Pop-up kết quả sau mỗi lượt làm bài (luyện tập, đề ôn thêm, đề mẫu): đạt từ 65% là đỗ.
  function showPop(r) {
    const passed = r.score / r.total >= PASS;
    const exam = r.mode === 'exam' || r.mode === 'official';
    const pop = document.getElementById('pop');
    const img = document.getElementById('pop-img');
    const text = document.getElementById('pop-text');
    pop.className = passed ? 'pass' : 'fail';
    img.src = passed ? IMG.pass : IMG.fail;
    img.alt = passed ? '10 điểm' : 'Đồ ăn hại';
    document.getElementById('pop-title').textContent = r.title;
    document.getElementById('pop-score').textContent = r.score + '/' + r.total;
    document.getElementById('pop-sub').textContent = pct(r.score, r.total) + '% · ' + (exam
      ? (passed ? 'ĐỖ' : 'CHƯA ĐỖ') + ' · mức đỗ 26/40'
      : (passed ? 'Đạt mức 65%' : 'Dưới mức 65%'));
    text.textContent = exam ? (passed ? POP_PASS : POP_FAIL) : '';
    text.hidden = !exam;
    document.getElementById('pop-ok').onclick = () => pop.close();
    if (!pop.open) pop.showModal();
  }

  // ───────── tạo bài ─────────
  function pickRandomExam() {
    const ids = [];
    for (const ch of Object.keys(EXAM_DIST).map(Number)) {
      const need = EXAM_DIST[ch];
      const pool = shuffle(QS.filter(q => q.ch === ch));
      const k3 = EXAM_K3[ch] || 0;
      let picked = [];
      if (k3) {
        picked = pool.filter(q => q.k === 'K3').slice(0, k3);
        picked = picked.concat(pool.filter(q => q.k !== 'K3').slice(0, need - picked.length));
      }
      for (const q of pool) {
        if (picked.length >= need) break;
        if (!picked.includes(q)) picked.push(q);
      }
      ids.push(...picked.map(q => q.id).sort());
    }
    return ids;
  }

  function startSession(mode, title, ids, minutes, exam) {
    const now = Date.now();
    S = {
      mode, title, exam: exam || null, cur: 0, startedAt: now,
      endsAt: minutes ? now + minutes * 60000 : null,
      items: ids.map(id => ({ id, order: shuffle([0, 1, 2, 3]), chosen: null, flagged: false, counted: false }))
    };
    save('session', S);
    view = 'quiz';
    render();
    window.scrollTo(0, 0);
  }

  function recordStat(id, correct) {
    const st = stats[id] || { n: 0, w: 0, last: 0 };
    st.n++;
    if (!correct) st.w++;
    st.last = correct ? 0 : 1;
    stats[id] = st;
  }

  // Chấm phiếu trả lời của đề mẫu chính thức: mỗi câu 1 điểm, câu chọn 2 đáp án phải đúng cả hai.
  function finishOfficial() {
    const key = OFFICIAL[S.exam].key;
    const perCh = {};
    let score = 0;
    const rows = S.items.map((it, i) => {
      const ok = it.chosen.slice().sort().join('') === key[i][0];
      const ch = Number(key[i][1][3]);
      const pc = perCh[ch] || (perCh[ch] = [0, 0]);
      pc[1]++;
      if (ok) { pc[0]++; score++; }
      return { chosen: it.chosen.slice().sort(), flagged: it.flagged };
    });
    const end = Math.min(Date.now(), S.endsAt);
    R = { at: Date.now(), mode: 'official', title: S.title, exam: S.exam, score, total: rows.length, sec: Math.round((end - S.startedAt) / 1000), perCh, rows };
    history.unshift(R);
    history = history.slice(0, 100);
    save('history', history);
    dropPdf();
    S = null;
    save('session', null);
    filter = 'all';
    view = 'result';
    render();
    window.scrollTo(0, 0);
    showPop(R);
  }

  function finish() {
    if (!S) return;
    if (S.mode === 'official') return finishOfficial();
    const exam = S.mode === 'exam';
    const perCh = {};
    let score = 0;
    const items = S.items
      .filter(it => exam || it.chosen !== null)   // luyện tập: chỉ tính câu đã trả lời
      .map(it => {
        const q = BYID.get(it.id);
        const ok = it.chosen === q.a;
        if (ok) score++;
        const pc = perCh[q.ch] || (perCh[q.ch] = [0, 0]);
        pc[1]++; if (ok) pc[0]++;
        if (!it.counted) recordStat(it.id, ok);
        return { id: it.id, chosen: it.chosen, flagged: it.flagged, order: it.order };
      });
    const end = S.endsAt ? Math.min(Date.now(), S.endsAt) : Date.now();
    R = { at: Date.now(), mode: S.mode, title: S.title, exam: S.exam, score, total: items.length, sec: Math.round((end - S.startedAt) / 1000), perCh, items };
    save('stats', stats);
    if (items.length) {
      history.unshift(R);
      history = history.slice(0, 100);
      save('history', history);
    }
    S = null;
    save('session', null);
    filter = 'all';
    view = items.length ? 'result' : 'home';
    render();
    window.scrollTo(0, 0);
    if (items.length) showPop(R);
  }

  // ───────── giao diện: người dùng ─────────
  function iconGrid(act, selected) {
    return `<div class="icon-grid">${ICONS.map(ic =>
      `<button type="button" class="icon-btn ${ic === selected ? 'on' : ''}" data-act="${act}" data-ic="${ic}" aria-label="Chọn icon ${ic}">${ic}</button>`).join('')}</div>`;
  }

  function renderProfile() {
    const firstTime = users.length === 0;
    $top.innerHTML = me ? '<button class="btn sm" data-act="home">Về trang chủ</button>' : '';

    const mine = me ? `
      <div class="card">
        <h2>Hồ sơ của bạn</h2>
        <div class="me-row"><span class="avatar lg">${me.icon}</span><div><b>${esc(me.name)}</b><div class="small muted">${esc([me.rel, me.src].filter(Boolean).join(' · '))}</div><div class="small muted">Tham gia từ ${fmtDate(me.at)}</div></div></div>
        <p class="small muted" style="margin:14px 0 8px">Đổi icon:</p>
        ${iconGrid('set-icon', me.icon)}
      </div>` : '';

    const list = users.length ? `
      <div class="card">
        <h2>Người dùng trên trình duyệt này</h2>
        <div class="user-list">
          ${users.map(u => `<div class="user-row ${me && u.id === me.id ? 'cur' : ''}">
            <span class="avatar">${u.icon}</span>
            <span class="uname">${esc(u.name)}</span>
            ${me && u.id === me.id ? '<span class="pill ok">Đang dùng</span>' : `<button class="btn sm primary" data-act="select-user" data-id="${u.id}">Chọn</button>`}
            <button class="btn sm danger" data-act="delete-user" data-id="${u.id}">Xóa</button>
          </div>`).join('')}
        </div>
      </div>` : '';

    $app.innerHTML = `
      <div class="profile">
        ${firstTime ? `<div class="welcome"><div class="avatar xl">${newIcon}</div><h1>Chào mừng bạn đến với web luyện đề ISTQB</h1>
          <p class="muted">Nhập tên để bắt đầu. Lịch sử làm bài sẽ được lưu riêng theo tên này.</p></div>` : ''}
        ${mine}
        ${list}
        <div class="card">
          <h2>${firstTime ? 'Tên của bạn' : 'Đăng nhập hoặc thêm người dùng mới'}</h2>
          ${firstTime ? '' : '<p class="small muted" style="margin-bottom:10px">Nhập username đã có để vào lại tài khoản đó, hoặc nhập tên mới để tạo người dùng mới.</p>'}
          <form data-form="new-user" autocomplete="off">
            <input type="text" id="new-name" class="text-input" maxlength="24" placeholder="Nhập username" value="${esc(newName)}" aria-label="Username">
            <p class="small muted" style="margin:14px 0 8px">Chọn icon:</p>
            ${iconGrid('pick-icon', newIcon)}
            ${loginErr ? `<p class="err">${esc(loginErr)}</p>` : ''}
            <button class="btn primary" style="margin-top:16px" type="submit">Tiếp tục</button>
          </form>
        </div>
      </div>`;
  }

  // Các bước hỏi sau khi nhập tên (chữ trên các bước này dùng tiếng Anh).
  function renderStep(st) {
    const no = ONBOARD.indexOf(st) + 1;
    const last = st.options.length - 1;
    $top.innerHTML = `<span class="avatar">${me.icon}</span><b>${esc(me.name)}</b>`;
    $app.innerHTML = `
      <div class="profile">
        <div class="welcome"><div class="avatar xl">${me.icon}</div><h1>Hi ${esc(me.name)}!</h1>
          <p class="muted">Question ${no} of ${ONBOARD.length} before you start.</p></div>
        <div class="card">
          <h2>${st.title}</h2>
          <form data-form="rel" autocomplete="off">
            <div class="rel-list">
              ${st.options.map((r, i) => `<button type="button" class="opt ${relChoice === i ? 'sel' : ''}" data-act="rel-pick" data-i="${i}">
                <span class="letter">${i + 1}</span><span>${r}</span></button>`).join('')}
            </div>
            ${relChoice === last ? `<input type="text" id="rel-other" class="text-input" style="margin-top:10px" maxlength="60" placeholder="${st.placeholder}" value="${esc(relOther)}" aria-label="${st.placeholder}">` : ''}
            ${relErr ? `<p class="err">${esc(relErr)}</p>` : ''}
            ${SHEET_ENDPOINT ? '<p class="small muted" style="margin-top:14px">Your username, icon and answers will be sent to Taylor.</p>' : ''}
            <button class="btn primary" style="margin-top:16px" type="submit">${no < ONBOARD.length ? 'Next' : 'Start'}</button>
          </form>
        </div>
      </div>`;
    const other = document.getElementById('rel-other');
    if (other) other.focus();
  }

  function saveStep() {
    const st = nextStep();
    if (!st) return;
    if (relChoice < 0) { relErr = 'Please choose an answer.'; return render(); }
    let val = st.options[relChoice];
    if (relChoice === st.options.length - 1) {
      const t = relOther.trim().replace(/\s+/g, ' ').slice(0, 60);
      if (!t) { relErr = 'Please type your answer.'; return render(); }
      val = 'Others: ' + t;
    }
    me[st.key] = val;
    g.set('users', users);
    relChoice = -1; relOther = ''; relErr = '';
    const finished = !nextStep();
    if (finished) { syncUser(me); view = 'home'; }
    render();
    window.scrollTo(0, 0);
    if (finished) showMeme('Vãi chưởng!!!', IMG.hello);
  }

  // ───────── giao diện: trang chủ ─────────
  function renderHome() {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const exam = settings.examDate ? new Date(settings.examDate + 'T00:00:00') : null;
    const days = exam ? Math.round((exam - today) / 86400000) : NaN;
    const dayText = isNaN(days) ? '<div class="small muted">Chưa đặt ngày thi</div>'
      : days > 0 ? `<div class="days">${days}</div><div class="small muted">ngày nữa đến ngày thi</div>`
      : days === 0 ? `<div class="days">Hôm nay</div><div class="small muted">là ngày thi</div>`
      : `<div class="small muted">Ngày thi đã qua</div>`;
    const wrong = wrongIds().length;
    const selCount = QS.filter(q => pracCh.has(q.ch)).length;

    const resume = S ? `
      <div class="banner">
        <div><b>Bạn có bài đang làm dở:</b> ${esc(S.title)} (đã trả lời ${S.items.filter(isAnswered).length}/${S.items.length})</div>
        <div style="display:flex;gap:8px">
          <button class="btn sm primary" data-act="resume">Làm tiếp</button>
          <button class="btn sm danger" data-act="discard">Bỏ bài này</button>
        </div>
      </div>` : '';

    const officialCards = Object.keys(OFFICIAL).map(L => {
      const tries = history.filter(h => h.mode === 'official' && h.exam === L);
      const best = tries.reduce((m, h) => Math.max(m, h.score), -1);
      const status = best < 0 ? '<span class="muted">Chưa thi</span>'
        : `<span class="pill ${best / 40 >= PASS ? 'ok' : 'bad'}">Cao nhất ${best}/40</span> <span class="muted small">${tries.length} lần</span>`;
      return `<div class="card exam-card">
        <div class="exam-no">Đề ${L}</div>
        <div class="small muted">Sample Exam ${L} ${OFFICIAL[L].ver} · 40 câu · ${settings.minutes} phút</div>
        <div class="exam-status">${status}</div>
        <button class="btn primary" data-act="start-official" data-l="${L}">Vào thi</button>
        <a class="linkbtn small" href="${pdfUrl(OFFICIAL[L].q)}" target="_blank" rel="noopener">Tải đề (PDF)</a>
      </div>`;
    }).join('');

    const examCards = EXAMS.map((ids, i) => {
      const tries = history.filter(h => h.mode === 'exam' && h.exam === i + 1);
      const best = tries.reduce((m, h) => Math.max(m, h.score), -1);
      const status = best < 0 ? '<span class="muted">Chưa thi</span>'
        : `<span class="pill ${best / 40 >= PASS ? 'ok' : 'bad'}">Cao nhất ${best}/40</span> <span class="muted small">${tries.length} lần</span>`;
      return `<div class="card exam-card">
        <div class="exam-no">Đề ${i + 1}</div>
        <div class="small muted">${ids.length} câu · ${settings.minutes} phút</div>
        <div class="exam-status">${status}</div>
        <button class="btn primary" data-act="start-exam" data-n="${i + 1}">Vào thi</button>
      </div>`;
    }).join('');

    const chRows = Object.keys(CH).map(Number).map(ch => {
      let n = 0, w = 0;
      for (const q of QS) if (q.ch === ch && stats[q.id]) { n += stats[q.id].n; w += stats[q.id].w; }
      const p = pct(n - w, n);
      return `<div class="bar-row">
        <div><div class="lbl">${ch}. ${CH[ch]}</div><div class="bar"><i class="${n && p < 65 ? 'bad' : ''}" style="width:${n ? p : 0}%"></i></div></div>
        <div class="val">${n ? `${p}% <span class="small">(${n - w}/${n})</span>` : 'chưa làm'}</div>
      </div>`;
    }).join('');

    const histRows = history.map((h, i) => {
      const passed = h.score / h.total >= PASS;
      return `<tr>
        <td>${fmtDate(h.at)}</td>
        <td>${esc(h.title)}</td>
        <td class="num">${h.score}/${h.total}</td>
        <td><span class="pill ${passed ? 'ok' : 'bad'}">${pct(h.score, h.total)}%</span></td>
        <td class="num"><button class="linkbtn" data-act="open-history" data-i="${i}">Xem</button></td>
      </tr>`;
    }).join('');

    $top.innerHTML = `<button class="userbtn" data-act="profile" title="Hồ sơ và đổi người dùng"><span class="avatar">${me.icon}</span><span>${esc(me.name)}</span></button>`;
    $app.innerHTML = `
      <section class="hero">
        <div class="hello">
          <span class="avatar xl">${me.icon}</span>
          <div>
            <h1>Xin chào, ${esc(me.name)}</h1>
            <p>${QS.length} câu hỏi theo syllabus CTFL v4.0.1, mỗi câu có giải thích vì sao đúng và vì sao sai.</p>
          </div>
        </div>
        <div class="countdown">
          ${dayText}
          <label class="small muted">Ngày thi: <input type="date" id="exam-date" value="${esc(settings.examDate)}"></label>
        </div>
      </section>
      ${resume}

      <div class="sec-head">
        <div><h2>Luyện đề mẫu ISTQB</h2><p class="muted small">Bốn đề mẫu chính thức A, B, C, D. Bạn đọc đề trong file PDF của ISTQB và tô đáp án vào phiếu trả lời trên web; web bấm giờ, chấm điểm theo bảng đáp án chính thức và chỉ ra mục syllabus của từng câu.</p></div>
        <label class="field">Thời gian
          <select id="exam-min">
            <option value="60" ${settings.minutes === 60 ? 'selected' : ''}>60 phút</option>
            <option value="75" ${settings.minutes === 75 ? 'selected' : ''}>75 phút (cộng 25%)</option>
          </select>
        </label>
      </div>
      <section class="exam-grid four">
        ${officialCards}
      </section>

      <div class="sec-head">
        <div><h2>Ôn luyện thêm đề</h2><p class="muted small">Bốn đề tự soạn theo đúng format đề thật: 40 câu, phân bổ 8 / 6 / 4 / 11 / 9 / 2 theo chương, có 8 câu K3, đỗ từ 26/40. Sau khi nộp bài, mỗi câu có giải thích vì sao đúng và vì sao sai.</p></div>
      </div>
      <section class="exam-grid">
        ${examCards}
        <div class="card exam-card">
          <div class="exam-no">Ngẫu nhiên</div>
          <div class="small muted">40 câu · ${settings.minutes} phút</div>
          <div class="exam-status"><span class="muted">Trộn từ cả 4 đề</span></div>
          <button class="btn" data-act="start-exam" data-n="0">Vào thi</button>
        </div>
      </section>

      <div class="sec-head"><div><h2>Luyện đề</h2><p class="muted small">Không bấm giờ. Chọn đáp án là thấy ngay đúng sai, kèm lý do đáp án bạn chọn sai.</p></div></div>
      <section class="modes">
        <div class="card mode">
          <h3>Luyện theo chương</h3>
          <div class="chips grow">
            ${Object.keys(CH).map(Number).map(ch => `<span class="chip ${pracCh.has(ch) ? 'on' : ''}" data-act="toggle-ch" data-ch="${ch}" title="${CH[ch]}">Chương ${ch}</span>`).join('')}
          </div>
          <label class="field">Số câu
            <select id="prac-count">
              ${[10, 20, 40, 0].map(n => `<option value="${n}" ${pracCount === n ? 'selected' : ''}>${n ? n + ' câu' : 'Tất cả (' + selCount + ')'}</option>`).join('')}
            </select>
          </label>
          <button class="btn primary" data-act="start-practice" ${selCount ? '' : 'disabled'}>Bắt đầu luyện</button>
        </div>
        <div class="card mode">
          <h3>Luyện theo đề</h3>
          <p class="grow">Làm trọn 40 câu của một đề ôn thêm, xem giải thích ngay sau từng câu.</p>
          <label class="field">Chọn đề
            <select id="prac-exam">
              ${EXAMS.map((_, i) => `<option value="${i}" ${pracExam === i ? 'selected' : ''}>Đề ${i + 1}</option>`).join('')}
            </select>
          </label>
          <button class="btn primary" data-act="start-practice-exam">Bắt đầu luyện</button>
        </div>
        <div class="card mode">
          <h3>Ôn câu sai</h3>
          <p class="grow">Làm lại các câu bạn trả lời sai ở lần gần nhất. Trả lời đúng thì câu đó ra khỏi danh sách.</p>
          <div class="field"><span>Số câu đang sai</span><b>${wrong}</b></div>
          <button class="btn primary" data-act="start-wrong" ${wrong ? '' : 'disabled'}>Ôn ${wrong ? wrong + ' câu sai' : 'câu sai'}</button>
        </div>
      </section>

      <section class="cols">
        <div class="card">
          <h3>Tỉ lệ đúng theo chương</h3>
          ${chRows}
        </div>
        <div class="card">
          <h3>Lịch sử hoạt động của ${esc(me.name)}</h3>
          ${history.length ? `<div class="hist"><table>
            <thead><tr><th>Thời điểm</th><th>Bài</th><th class="num">Điểm</th><th></th><th></th></tr></thead>
            <tbody>${histRows}</tbody>
          </table></div>
          <div style="margin-top:12px;text-align:right"><button class="btn sm danger" data-act="reset">Xóa dữ liệu của tôi</button></div>`
          : '<div class="empty">Chưa có bài nào. Hãy bắt đầu bằng một bài luyện theo chương.</div>'}
        </div>
      </section>

      <p class="official small muted">Đề mẫu A, B, C, D và file đáp án thuộc bản quyền của ISTQB, được tải miễn phí tại
        <a href="${OFFICIAL_URL}" target="_blank" rel="noopener">istqb.org</a>. Web này không sao chép nội dung đề mẫu; các câu hỏi hiển thị trên web là câu tự soạn theo syllabus.</p>`;
  }

  // ───────── giao diện: làm bài ─────────
  function questionHtml(q) {
    return `<div class="qtext">${esc(q.q)}</div>
      ${q.pre ? `<pre class="qpre">${esc(q.pre)}</pre>` : ''}
      ${q.post ? `<div class="qtext">${esc(q.post)}</div>` : ''}`;
  }

  function renderQuiz() {
    const exam = S.mode === 'exam';
    const it = S.items[S.cur];
    const q = BYID.get(it.id);
    const revealed = !exam && it.chosen !== null;
    const answered = S.items.filter(i => i.chosen !== null).length;

    $top.innerHTML = `
      <span class="small muted">${me.icon} ${esc(me.name)} · ${esc(S.title)} · ${answered}/${S.items.length}</span>
      ${S.endsAt ? '<span class="timer" id="timer"></span>' : ''}
      <button class="btn sm ghost" data-act="pause">Tạm thoát</button>
      <button class="btn sm primary" data-act="submit">${exam ? 'Nộp bài' : 'Kết thúc'}</button>`;

    const opts = it.order.map((oi, pos) => {
      let cls = '';
      if (revealed) {
        if (oi === q.a) cls = 'right';
        else if (oi === it.chosen) cls = 'wrong';
      } else if (oi === it.chosen) cls = 'sel';
      return `<button class="opt ${cls}" data-act="choose" data-oi="${oi}" ${revealed ? 'disabled' : ''}>
        <span class="letter">${LETTERS[pos]}</span><span>${esc(q.opts[oi])}</span></button>`;
    }).join('');

    let explain = '';
    if (revealed) {
      const ok = it.chosen === q.a;
      const rightL = LETTERS[it.order.indexOf(q.a)];
      explain = ok
        ? `<div class="explain ok"><b>Đúng.</b>${esc(q.exp)}</div>`
        : `<div class="explain bad"><b>Vì sao ${LETTERS[it.order.indexOf(it.chosen)]} sai</b>${esc(whyWrong(q, it.chosen))}</div>
           <div class="explain ok"><b>Đáp án đúng là ${rightL}</b>${esc(q.exp)}</div>`;
    }

    const nav = S.items.map((x, i) => {
      const xq = BYID.get(x.id);
      let cls = '';
      if (x.chosen !== null) cls = exam ? 'done' : (x.chosen === xq.a ? 'ok' : 'bad');
      return `<button class="navq ${cls} ${i === S.cur ? 'cur' : ''} ${x.flagged ? 'flag' : ''}" data-act="goto" data-i="${i}">${i + 1}</button>`;
    }).join('');

    const last = S.cur === S.items.length - 1;
    $app.innerHTML = `
      <div class="quiz">
        <div class="card">
          <div class="qhead">
            <div class="tags">
              <span class="tag">Câu ${S.cur + 1}/${S.items.length}</span>
              <span class="tag plain">Chương ${q.ch}</span>
              ${revealed ? `<span class="tag plain">${q.lo}</span><span class="tag plain">${q.k}</span>` : ''}
            </div>
            <button class="btn sm ${it.flagged ? 'flagged' : 'ghost'}" data-act="flag">${it.flagged ? 'Đã đánh dấu' : 'Đánh dấu xem lại'}</button>
          </div>
          ${questionHtml(q)}
          <div class="opts">${opts}</div>
          ${explain}
          <div class="qnav">
            <button class="btn" data-act="prev" ${S.cur === 0 ? 'disabled' : ''}>← Câu trước</button>
            ${last
              ? `<button class="btn primary" data-act="submit">${exam ? 'Nộp bài' : 'Kết thúc'}</button>`
              : '<button class="btn primary" data-act="next">Câu sau →</button>'}
          </div>
        </div>
        <aside class="side">
          <div class="card">
            <h3>Danh sách câu hỏi</h3>
            <div class="grid">${nav}</div>
            <div class="legend">
              ${exam ? '<span class="l-done">Đã trả lời</span>' : ''}
              <span class="l-flag">Đánh dấu</span>
            </div>
          </div>
          <div class="kbd">Phím tắt: <kbd>1</kbd>–<kbd>4</kbd> chọn đáp án, <kbd>←</kbd> <kbd>→</kbd> chuyển câu, <kbd>F</kbd> đánh dấu.</div>
        </aside>
      </div>`;
    paintTimer();
  }

  // ───────── giao diện: phiếu trả lời cho đề mẫu chính thức ─────────
  function renderSheet() {
    const off = OFFICIAL[S.exam];
    const answered = S.items.filter(isAnswered).length;
    $top.innerHTML = `
      <span class="small muted">${me.icon} ${esc(me.name)} · ${esc(S.title)} · ${answered}/${S.items.length}</span>
      <span class="timer" id="timer"></span>
      <button class="btn sm ghost" data-act="pause">Tạm thoát</button>
      <button class="btn sm primary" data-act="submit">Nộp bài</button>`;

    const row = (it, i) => {
      const need = off.key[i][0].length;
      const letters = need > 1 ? ['a', 'b', 'c', 'd', 'e'] : ['a', 'b', 'c', 'd'];
      return `<div class="srow ${it.flagged ? 'flag' : ''}">
        <span class="sno">${i + 1}</span>
        <span class="bubbles">${letters.map(l =>
          `<button class="bubble ${it.chosen.includes(l) ? 'on' : ''}" data-act="sheet-pick" data-i="${i}" data-l="${l}" aria-label="Câu ${i + 1} đáp án ${l}">${l}</button>`).join('')}</span>
        ${need > 1 ? `<span class="tag plain">chọn ${need}</span>` : ''}
        <button class="sflag ${it.flagged ? 'on' : ''}" data-act="sheet-flag" data-i="${i}" title="Đánh dấu xem lại" aria-label="Đánh dấu câu ${i + 1}">⚑</button>
      </div>`;
    };
    const half = Math.ceil(S.items.length / 2);

    const split = !!(localPdf && localPdf.exam === S.exam);
    const info = split ? `
      <div class="card sheet-info compact">
        <div>
          <h2>Sample Exam ${S.exam} (${off.ver})</h2>
          <p class="muted small">${esc(localPdf.name)}</p>
        </div>
        <button class="btn sm ghost" data-act="pdf-close">Đóng đề</button>
      </div>` : `
      <div class="card sheet-info">
        <div>
          <h2>Đề mẫu ISTQB · Sample Exam ${S.exam} (${off.ver})</h2>
          <p class="muted small">${CAN_SHOW_PDF
            ? 'Tải file đề chính thức từ istqb.org, rồi bấm "Chọn file đề đã tải" để xem đề ngay cạnh phiếu trả lời. File chỉ mở trong trình duyệt của bạn, không được gửi đi đâu. Web chấm điểm sau khi bạn nộp bài.'
            : 'Mở file đề chính thức ở tab khác, đọc câu hỏi trong PDF rồi tô đáp án vào phiếu bên dưới. Web chấm điểm sau khi bạn nộp bài. (Trình duyệt này không hiển thị được PDF bên trong trang, nên không dùng được chế độ chia đôi.)'}</p>
          ${pdfErr ? `<p class="err">${esc(pdfErr)}</p>` : ''}
        </div>
        <div class="sheet-actions">
          ${CAN_SHOW_PDF ? `<a class="btn" href="${pdfUrl(off.q)}" target="_blank" rel="noopener">1. Tải đề ${S.exam} (istqb.org)</a>
          <label class="btn primary">2. Chọn file đề đã tải<input type="file" id="pdf-file" accept="application/pdf,.pdf" hidden></label>`
            : `<a class="btn primary" href="${pdfUrl(off.q)}" target="_blank" rel="noopener">Mở đề ${S.exam} (PDF trên istqb.org)</a>`}
        </div>
      </div>`;
    const sheet = `
      <div class="card sheet">
        <div class="scol">${S.items.slice(0, half).map((it, i) => row(it, i)).join('')}</div>
        <div class="scol">${S.items.slice(half).map((it, i) => row(it, i + half)).join('')}</div>
      </div>
      <div class="qnav"><span></span><button class="btn primary" data-act="submit">Nộp bài</button></div>`;

    if (split) {
      document.body.classList.add('wide');
      // Giữ nguyên khung PDF giữa các lần vẽ lại, để đề không bị tải lại và nhảy về trang 1 mỗi khi tô đáp án.
      let box = $app.querySelector('.split');
      if (!box || box.dataset.url !== localPdf.url) {
        $app.innerHTML = `<div class="split"><div class="pdf-pane"><iframe title="Đề ${S.exam}"></iframe></div><div class="sheet-pane"></div></div>`;
        box = $app.querySelector('.split');
        box.dataset.url = localPdf.url;
        box.querySelector('iframe').src = localPdf.url + '#navpanes=0&view=FitH';
      }
      box.querySelector('.sheet-pane').innerHTML = info + sheet;
    } else {
      $app.innerHTML = info + sheet;
    }
    paintTimer();
  }

  // File đề do người dùng tự chọn từ máy: chỉ tạo đường dẫn tạm trong trình duyệt, không tải lên đâu cả.
  function dropPdf() {
    if (localPdf) URL.revokeObjectURL(localPdf.url);
    localPdf = null;
  }
  function pickPdf(file) {
    if (!file || !S || S.mode !== 'official') return;
    pdfErr = '';
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    if (!isPdf) pdfErr = 'File bạn chọn không phải là file PDF.';
    else if (/answer/i.test(file.name)) pdfErr = 'File này có vẻ là file đáp án (Answers). Hãy chọn file câu hỏi (Questions).';
    if (!pdfErr) {
      dropPdf();
      localPdf = { exam: S.exam, url: URL.createObjectURL(file), name: file.name };
    }
    render();
  }

  function renderOfficialResult() {
    const off = OFFICIAL[R.exam];
    const p = pct(R.score, R.total);
    const passed = R.score / R.total >= PASS;
    const chRows = Object.keys(R.perCh).map(Number).sort().map(ch => {
      const [c, t] = R.perCh[ch];
      const cp = pct(c, t);
      return `<div class="bar-row">
        <div><div class="lbl">${ch}. ${CH[ch]}</div><div class="bar"><i class="${cp < 65 ? 'bad' : ''}" style="width:${cp}%"></i></div></div>
        <div class="val">${c}/${t} (${cp}%)</div>
      </div>`;
    }).join('');

    const all = R.rows.map((r, i) => ({ r, i, key: off.key[i], ok: r.chosen.join('') === off.key[i][0] }));
    const list = all.filter(x => filter === 'all' ? true : filter === 'wrong' ? !x.ok : x.r.flagged);
    const nWrong = all.filter(x => !x.ok).length;
    const nFlag = all.filter(x => x.r.flagged).length;
    const show = s => s.split('').join(', ').toUpperCase();
    const trs = list.map(({ r, i, key, ok }) => `<tr>
        <td class="num">${i + 1}</td>
        <td>${r.chosen.length ? show(r.chosen.join('')) : '<span class="muted">bỏ trống</span>'}</td>
        <td><b>${show(key[0])}</b></td>
        <td><span class="pill ${ok ? 'ok' : 'bad'}">${ok ? 'Đúng' : 'Sai'}</span></td>
        <td>${key[1]}</td><td>${key[2]}</td>
        <td>Mục ${key[1].slice(3)}</td>
      </tr>`).join('');

    $top.innerHTML = `<span class="small muted">${me.icon} ${esc(me.name)}</span><button class="btn sm" data-act="home">Về trang chủ</button>`;
    $app.innerHTML = `
      <div class="result-top">
        <div class="card score ${passed ? 'pass' : 'fail'}">
          <div class="muted small">${esc(R.title)} · ${fmtDate(R.at)}</div>
          <div class="big">${R.score}/${R.total}</div>
          <div class="verdict">${p}% · ${passed ? 'ĐỖ' : 'CHƯA ĐỖ'}</div>
          <div class="muted small">Thời gian làm: ${fmtTime(R.sec)} · Mức đỗ: 26/40</div>
        </div>
        <div class="card">
          <h3 style="margin-bottom:12px">Kết quả theo chương</h3>
          ${chRows}
        </div>
      </div>
      <div class="card sheet-info">
        <p class="small">Lời giải thích vì sao từng lựa chọn đúng hoặc sai nằm trong file đáp án chính thức của ISTQB. Cột "Syllabus" cho biết mục cần đọc lại cho từng câu.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <a class="btn primary" href="${pdfUrl(off.a)}" target="_blank" rel="noopener">Mở đáp án ${R.exam} có giải thích (PDF)</a>
          <a class="btn" href="${pdfUrl(off.q)}" target="_blank" rel="noopener">Mở đề ${R.exam} (PDF)</a>
        </div>
      </div>
      <div class="actions">
        <div class="chips">
          <span class="chip ${filter === 'all' ? 'on' : ''}" data-act="filter" data-f="all">Tất cả (${all.length})</span>
          <span class="chip ${filter === 'wrong' ? 'on' : ''}" data-act="filter" data-f="wrong">Câu sai (${nWrong})</span>
          <span class="chip ${filter === 'flag' ? 'on' : ''}" data-act="filter" data-f="flag">Đã đánh dấu (${nFlag})</span>
        </div>
        <span class="spacer"></span>
        <button class="btn primary" data-act="home">Về trang chủ</button>
      </div>
      <div class="card">
        ${trs ? `<table>
          <thead><tr><th class="num">Câu</th><th>Bạn chọn</th><th>Đáp án đúng</th><th>Kết quả</th><th>Mục tiêu</th><th>Mức</th><th>Syllabus</th></tr></thead>
          <tbody>${trs}</tbody>
        </table>` : '<div class="empty">Không có câu nào trong mục này.</div>'}
      </div>`;
  }

  function paintTimer() {
    const el = document.getElementById('timer');
    if (!el || !S || !S.endsAt) return;
    const left = (S.endsAt - Date.now()) / 1000;
    el.textContent = fmtTime(left);
    el.classList.toggle('low', left <= 300);
  }

  // ───────── giao diện: kết quả ─────────
  function renderResult() {
    const p = pct(R.score, R.total);
    const passed = R.score / R.total >= PASS;
    const exam = R.mode === 'exam';
    const rows = Object.keys(R.perCh).map(Number).sort().map(ch => {
      const [c, t] = R.perCh[ch];
      const cp = pct(c, t);
      return `<div class="bar-row">
        <div><div class="lbl">${ch}. ${CH[ch]}</div><div class="bar"><i class="${cp < 65 ? 'bad' : ''}" style="width:${cp}%"></i></div></div>
        <div class="val">${c}/${t} (${cp}%)</div>
      </div>`;
    }).join('');

    const all = R.items.map((it, i) => ({ it, i, q: BYID.get(it.id) })).filter(x => x.q);
    const list = all.filter(({ it, q }) => filter === 'all' ? true : filter === 'wrong' ? it.chosen !== q.a : it.flagged);
    const nWrong = all.filter(({ it, q }) => it.chosen !== q.a).length;
    const nFlag = all.filter(({ it }) => it.flagged).length;

    const review = list.map(({ it, i, q }) => {
      const ok = it.chosen === q.a;
      const order = it.order || [0, 1, 2, 3];
      const opts = order.map((oi, pos) => {
        const right = oi === q.a, mine = oi === it.chosen;
        const why = right ? '' : whyWrong(q, oi);
        return `<div class="opt static ${right ? 'right' : mine ? 'wrong' : ''}">
          <span class="letter">${LETTERS[pos]}</span>
          <span class="obody">
            <span>${esc(q.opts[oi])}</span>
            ${mine ? '<span class="badge">Bạn chọn</span>' : ''}${right ? '<span class="badge ok">Đáp án đúng</span>' : ''}
            ${why ? `<span class="why">${mine ? 'Vì sao sai: ' : 'Sai vì: '}${esc(why)}</span>` : ''}
          </span>
        </div>`;
      }).join('');
      return `<div class="card">
        <div class="rhead">
          <div class="tags">
            <span class="tag">Câu ${i + 1}</span>
            <span class="tag plain">Chương ${q.ch}</span><span class="tag plain">${q.lo}</span><span class="tag plain">${q.k}</span>
          </div>
          <span class="pill ${ok ? 'ok' : 'bad'}">${ok ? 'Đúng' : it.chosen === null ? 'Chưa trả lời' : 'Sai'}</span>
        </div>
        ${questionHtml(q)}
        <div class="opts">${opts}</div>
        <div class="explain ok"><b>Vì sao ${LETTERS[order.indexOf(q.a)]} đúng</b>${esc(q.exp)}</div>
      </div>`;
    }).join('');

    $top.innerHTML = `<span class="small muted">${me.icon} ${esc(me.name)}</span><button class="btn sm" data-act="home">Về trang chủ</button>`;
    $app.innerHTML = `
      <div class="result-top">
        <div class="card score ${passed ? 'pass' : 'fail'}">
          <div class="muted small">${esc(R.title)} · ${fmtDate(R.at)}</div>
          <div class="big">${R.score}/${R.total}</div>
          <div class="verdict">${p}% · ${exam ? (passed ? 'ĐỖ' : 'CHƯA ĐỖ') : (passed ? 'Đạt mức 65%' : 'Dưới mức 65%')}</div>
          <div class="muted small">Thời gian làm: ${fmtTime(R.sec)}${exam ? ' · Mức đỗ: 26/40' : ''}</div>
        </div>
        <div class="card">
          <h3 style="margin-bottom:12px">Kết quả theo chương</h3>
          ${rows}
        </div>
      </div>
      <div class="actions">
        <div class="chips">
          <span class="chip ${filter === 'all' ? 'on' : ''}" data-act="filter" data-f="all">Tất cả (${all.length})</span>
          <span class="chip ${filter === 'wrong' ? 'on' : ''}" data-act="filter" data-f="wrong">Câu sai (${nWrong})</span>
          <span class="chip ${filter === 'flag' ? 'on' : ''}" data-act="filter" data-f="flag">Đã đánh dấu (${nFlag})</span>
        </div>
        <span class="spacer"></span>
        ${nWrong ? '<button class="btn" data-act="retry-wrong">Làm lại câu sai của bài này</button>' : ''}
        <button class="btn primary" data-act="home">Về trang chủ</button>
      </div>
      <div class="review">${review || '<div class="card empty">Không có câu nào trong mục này.</div>'}</div>`;
  }

  function render() {
    clearInterval(ticker);
    ticker = null;
    document.body.classList.remove('wide');
    if (!me) view = 'profile';
    if (view === 'profile') {
      renderProfile();
    } else if (nextStep()) {
      renderStep(nextStep());
    } else if (view === 'quiz' && S) {
      S.mode === 'official' ? renderSheet() : renderQuiz();
      if (S.endsAt) ticker = setInterval(() => {
        if (!S) return;
        if (Date.now() >= S.endsAt) finish(); else paintTimer();
      }, 500);
    } else if (view === 'result' && R) {
      R.mode === 'official' ? renderOfficialResult() : renderResult();
    } else {
      view = 'home';
      renderHome();
    }
  }

  // ───────── hành động ─────────
  const saveSession = () => save('session', S);

  function choose(oi) {
    const it = S.items[S.cur];
    const q = BYID.get(it.id);
    if (S.mode !== 'exam') {
      if (it.chosen !== null) return;
      it.chosen = oi;
      it.counted = true;
      recordStat(it.id, oi === q.a);
      save('stats', stats);
    } else {
      it.chosen = it.chosen === oi ? null : oi;
    }
    saveSession();
    render();
  }

  async function submit() {
    const exam = S.mode === 'exam' || S.mode === 'official';
    const left = S.items.filter(i => !isAnswered(i)).length;
    const body = exam
      ? (left ? `Bạn còn ${left} câu chưa trả lời. Câu bỏ trống được tính là sai.` : 'Bạn đã trả lời tất cả các câu.')
      : (left ? `Còn ${left} câu chưa làm. Kết quả chỉ tính các câu đã trả lời.` : 'Bạn đã làm hết các câu.');
    if (await confirmDlg(exam ? 'Nộp bài?' : 'Kết thúc bài luyện?', body, exam ? 'Nộp bài' : 'Kết thúc')) finish();
  }

  const okToReplace = async () => !S || await confirmDlg('Bắt đầu bài mới?', 'Bài đang làm dở sẽ bị xóa.', 'Bắt đầu');

  function addUser() {
    const name = newName.trim().replace(/\s+/g, ' ');
    if (!name) { loginErr = 'Bạn chưa nhập username.'; return render(); }
    // Username đã có trên trình duyệt này: vào thẳng tài khoản đó, không tạo mới và không hỏi lại.
    const old = users.find(u => u.name.toLowerCase() === name.slice(0, 24).toLowerCase());
    newName = ''; loginErr = '';
    if (old) selectUser(old.id); else createUser(name.slice(0, 24), newIcon);
    newIcon = ICONS[0];
    render();
    window.scrollTo(0, 0);
    if (old) welcomeBack();
  }

  const actions = {
    home() { view = 'home'; render(); window.scrollTo(0, 0); },
    profile() { view = 'profile'; loginErr = ''; render(); window.scrollTo(0, 0); },
    'pick-icon'(el) { newIcon = el.dataset.ic; render(); },
    'rel-pick'(el) { relChoice = Number(el.dataset.i); relErr = ''; render(); },
    async 'start-official'(el) {
      if (!(await okToReplace())) return;
      const L = el.dataset.l;
      const now = Date.now();
      S = {
        mode: 'official', exam: L, title: 'Đề mẫu ISTQB · Đề ' + L, startedAt: now,
        endsAt: now + settings.minutes * 60000,
        items: OFFICIAL[L].key.map(() => ({ chosen: [], flagged: false }))
      };
      save('session', S);
      view = 'quiz';
      render();
      window.scrollTo(0, 0);
    },
    'sheet-pick'(el) {
      const it = S.items[Number(el.dataset.i)];
      const need = OFFICIAL[S.exam].key[Number(el.dataset.i)][0].length;
      const l = el.dataset.l;
      if (it.chosen.includes(l)) it.chosen = it.chosen.filter(x => x !== l);
      else { it.chosen.push(l); if (it.chosen.length > need) it.chosen.shift(); }
      saveSession();
      render();
    },
    'pdf-close'() { dropPdf(); pdfErr = ''; render(); },
    'sheet-flag'(el) { const it = S.items[Number(el.dataset.i)]; it.flagged = !it.flagged; saveSession(); render(); },
    'set-icon'(el) { me.icon = el.dataset.ic; g.set('users', users); render(); },
    'select-user'(el) { selectUser(el.dataset.id); render(); window.scrollTo(0, 0); welcomeBack(); },
    async 'delete-user'(el) {
      const u = users.find(x => x.id === el.dataset.id);
      if (u && await confirmDlg(`Xóa người dùng "${u.name}"?`, 'Toàn bộ lịch sử và thống kê của người này sẽ bị xóa. Không khôi phục được.', 'Xóa')) {
        deleteUser(u.id); render();
      }
    },
    resume() { view = 'quiz'; render(); },
    pause() { view = 'home'; render(); },
    async discard() {
      if (await confirmDlg('Bỏ bài đang làm?', 'Bài làm dở sẽ bị xóa và không được tính vào lịch sử.', 'Bỏ bài')) {
        S = null; save('session', null); render();
      }
    },
    async 'start-exam'(el) {
      if (!(await okToReplace())) return;
      const n = Number(el.dataset.n);
      if (n) startSession('exam', 'Đề ôn thêm · Đề ' + n, EXAMS[n - 1], settings.minutes, n);
      else startSession('exam', 'Đề ôn thêm · Ngẫu nhiên', pickRandomExam(), settings.minutes, 0);
    },
    async 'start-practice'() {
      if (!(await okToReplace())) return;
      let ids = shuffle(QS.filter(q => pracCh.has(q.ch)).map(q => q.id));
      if (pracCount) ids = ids.slice(0, pracCount);
      const chs = [...pracCh].sort();
      startSession('practice', chs.length === 6 ? 'Luyện tất cả chương' : 'Luyện chương ' + chs.join(', '), ids, null);
    },
    async 'start-practice-exam'() {
      if (!(await okToReplace())) return;
      startSession('practice', 'Luyện đề ôn thêm ' + (pracExam + 1), EXAMS[pracExam], null);
    },
    async 'start-wrong'() {
      if (!(await okToReplace())) return;
      startSession('review', 'Ôn câu sai', shuffle(wrongIds()), null);
    },
    'retry-wrong'() {
      const ids = R.items.filter(it => BYID.get(it.id) && it.chosen !== BYID.get(it.id).a).map(it => it.id);
      startSession('review', 'Làm lại câu sai', shuffle(ids), null);
    },
    'toggle-ch'(el) {
      const ch = Number(el.dataset.ch);
      pracCh.has(ch) ? pracCh.delete(ch) : pracCh.add(ch);
      render();
    },
    'open-history'(el) { R = history[Number(el.dataset.i)]; filter = 'all'; view = 'result'; render(); window.scrollTo(0, 0); },
    async reset() {
      if (await confirmDlg('Xóa dữ liệu của bạn?', `Lịch sử làm bài, thống kê theo chương và danh sách câu sai của "${me.name}" sẽ bị xóa. Không khôi phục được.`, 'Xóa')) {
        stats = {}; history = [];
        save('stats', stats); save('history', history);
        render();
      }
    },
    filter(el) { filter = el.dataset.f; render(); },
    choose(el) { choose(Number(el.dataset.oi)); },
    goto(el) { S.cur = Number(el.dataset.i); saveSession(); render(); },
    prev() { if (S.cur > 0) { S.cur--; saveSession(); render(); } },
    next() { if (S.cur < S.items.length - 1) { S.cur++; saveSession(); render(); } },
    flag() { const it = S.items[S.cur]; it.flagged = !it.flagged; saveSession(); render(); },
    submit
  };

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const fn = actions[el.dataset.act];
    if (fn) fn(el);
  });

  document.addEventListener('submit', e => {
    if (e.target.dataset.form === 'new-user') { e.preventDefault(); addUser(); }
    if (e.target.dataset.form === 'rel') { e.preventDefault(); saveStep(); }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'new-name') newName = e.target.value;
    if (e.target.id === 'rel-other') relOther = e.target.value;
  });

  document.addEventListener('change', e => {
    if (e.target.id === 'exam-date') { settings.examDate = e.target.value; save('settings', settings); render(); }
    if (e.target.id === 'exam-min') { settings.minutes = Number(e.target.value); save('settings', settings); render(); }
    if (e.target.id === 'prac-count') pracCount = Number(e.target.value);
    if (e.target.id === 'prac-exam') pracExam = Number(e.target.value);
    if (e.target.id === 'pdf-file') pickPdf(e.target.files[0]);
  });

  document.addEventListener('keydown', e => {
    if (view !== 'quiz' || !S || S.mode === 'official' || !me || nextStep() || document.querySelector('dialog[open]')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    let pos = ['1', '2', '3', '4'].indexOf(k);
    if (pos < 0) pos = ['a', 'b', 'c', 'd'].indexOf(k);
    if (pos >= 0) { e.preventDefault(); choose(S.items[S.cur].order[pos]); }
    else if (k === 'arrowright') actions.next();
    else if (k === 'arrowleft') actions.prev();
    else if (k === 'f') actions.flag();
  });

  render();

  // Mở web ở một phiên mới (tab hoặc cửa sổ mới) khi đã có tài khoản: vào thẳng và chào một lần cho mỗi phiên.
  let newVisit = false;
  try {
    newVisit = !sessionStorage.getItem('istqb.visit');
    sessionStorage.setItem('istqb.visit', '1');
  } catch { /* trình duyệt chặn sessionStorage: bỏ qua lời chào */ }
  if (newVisit) welcomeBack();
})();
