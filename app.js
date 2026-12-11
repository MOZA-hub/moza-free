/* ============================================================
   خطة المذاكرة · 20 يوم — منطق الصفحة
   ============================================================ */
(function () {
  'use strict';

  /* ====== كود الفتح ====== */
  /* الكود نفسه في code.js (سطر واحد هناك). ده احتياطي لو الملف مش موجود. */
  var ACCESS_CODE = window.MOZA_ACCESS_CODE || 'MOZA2027';
  var GATE_KEY = 'moza-free.unlocked';

  /* ---------- 1. محتوى الخطة (20 يوم × 5 أجزاء) ---------- */
  var PLAN = [
    {d:1, a:['عربي','مكارم الأخلاق وحاتم الطائي + قصة عنترة (فصول 1-2)'], b:['رياضيات','الأعداد المركبة + نوع جذري المعادلة التربيعية'], g:['ألماني','Lektion 1A: التحية والوداع'], n:['برمجة (نظري)','و1: المعلومات والوسائط + أخلاقيات المعلومات'], p:['برمجة (عملي)','تمارين QUREO — المعلومات والوسائط']},
    {d:2, a:['علوم','الغلاف المائي + الخواص الكيميائية للماء'], b:['فلسفة','التفكير الإنساني وأساليبه'], g:['ألماني','Lektion 1B: السؤال عن الاسم والتعريف بالنفس'], n:['برمجة (نظري)','و2: البيانات الشخصية + حقوق الملكية الفكرية'], p:['برمجة (عملي)','تمارين QUREO — البيانات الشخصية']},
    {d:3, a:['تاريخ','الحضارة والتاريخ + مصادر دراسة الحضارات'], b:['إنجليزي','Unit 1: Egypt\'s Heritage + القصة (فصل 1)'], g:['ألماني','Lektion 1C: بلد المنشأ واللغات'], n:['برمجة (نظري)','و2: استخدام المعلومات والكشف عنها + و3: أمن المعلومات (1)'], p:['برمجة (عملي)','تمارين QUREO — أمن المعلومات']},
    {d:4, a:['عربي','شباب تسامى (السموأل) + النحو: الأفعال الناقصة + التشبيه + قصة (3-5)'], b:['رياضيات','العلاقة بين جذري المعادلة ومعاملاتها + إشارة الدالة'], g:['ألماني','Lektion 1D: الأبجدية والمكالمة الهاتفية'], n:['برمجة (نظري)','و3: التهديدات والتدابير المضادة (2)'], p:['برمجة (عملي)','تمارين QUREO — التشفير']},
    {d:5, a:['علوم','الخواص الفيزيائية للماء + المحاليل المائية وخواصها'], b:['فلسفة','الفلسفة والدين والعلم + التفكير الناقد والإبداعي'], g:['ألماني','Lektion 1E: كروت التعريف والاستمارة + مراجعة 1'], n:['برمجة (نظري)','و3: التهديدات والتدابير (3) + التشفير'], p:['برمجة (عملي)','تمارين QUREO — التوقيع الرقمي']},
    {d:6, a:['تاريخ','عوامل قيام الحضارات + ملامح من تاريخ مصر القديمة'], b:['إنجليزي','Unit 2: Hands Help, Hearts Care + القصة (فصل 2)'], g:['ألماني','Lektion 2A: السؤال عن الحال'], n:['برمجة (نظري)','و3: التوقيع الرقمي و SSL/TLS'], p:['برمجة (عملي)','تمارين QUREO — الشبكات والأمان']},
    {d:7, a:['عربي','قيم الحياة الزوجية (أمامة بنت الحارث) + الأدب الجاهلي + الحقيقة والمجاز + قصة (فصول 6-8)'], b:['رياضيات','متباينات الدرجة الثانية + تشابه المضلعات'], g:['ألماني','Lektion 2B: أفراد الأسرة والأصدقاء'], n:['برمجة (نظري)','و4: تطور تكنولوجيا المعلومات'], p:['برمجة (عملي)','تمارين QUREO — تطور التكنولوجيا']},
    {d:8, a:['علوم','الأهمية البيولوجية للماء + التكيفات في البيئة المائية'], b:['فلسفة','نشأة الفلسفة وتعريفاتها + مباحثها ومشكلاتها'], g:['ألماني','Lektion 2C: مكان السكن'], n:['برمجة (نظري)','و5: تطوير وسائل الاتصال وأشكاله'], p:['برمجة (عملي)','تمارين QUREO — وسائل الاتصال']},
    {d:9, a:['تاريخ','الحياة الاقتصادية + الحياة السياسية والإدارية في مصر القديمة'], b:['إنجليزي','Unit 3: Truth vs. Lies + القصة (فصل 3)'], g:['ألماني','Lektion 2D: الأرقام 0-20 وملء الاستمارة'], n:['برمجة (نظري)','و5: الإنترنت والاتصالات'], p:['برمجة (عملي)','تمارين QUREO — الإنترنت']},
    {d:10, a:['عربي','قيم اجتماعية (شوقي ضيف) + العفو مأمول (كعب بن زهير) + قصة (فصول 9-11)'], b:['رياضيات','تشابه المثلثات + النسبة بين مساحتي مضلعين متشابهين'], g:['ألماني','Lektion 2E: معلومات عن الأشخاص + مراجعة 2'], n:['برمجة (نظري)','و6: التناظري والرقمي + النظام الثنائي'], p:['برمجة (عملي)','تمارين QUREO — النظام الثنائي']},
    {d:11, a:['علوم','تأثير غازات الهواء الجوي + تأثير الضوء والإشعاع الشمسي'], b:['فلسفة','أهمية الفلسفة + الموقف الفلسفي'], g:['ألماني','Lektion 3A: تسمية الأشياء'], n:['برمجة (نظري)','و6: النظام السادس عشر + التمثيل الرقمي للأحرف'], p:['برمجة (عملي)','تمارين QUREO — الترميز']},
    {d:12, a:['تاريخ','الحياة الاجتماعية والدينية والثقافية في مصر القديمة'], b:['إنجليزي','Unit 4: Save and Shine + القصة (فصل 4)'], g:['ألماني','Lektion 3B: تسمية الكميات'], n:['برمجة (نظري)','و6: العمليات الحسابية العددية'], p:['برمجة (عملي)','تمارين QUREO — العمليات الحسابية']},
    {d:13, a:['عربي','من أجل حياة كريمة (نص قرآني) + الاستعارة المكنية والتصريحية + قصة (فصول 12-13)'], b:['رياضيات','تطبيقات التشابه في الدائرة + المستقيمات المتوازية والأجزاء المتناسبة'], g:['ألماني','Lektion 3C: حوارات الشراء'], n:['برمجة (نظري)','و6: رقمنة الصوت والصور وضغط الفيديو'], p:['برمجة (عملي)','تمارين QUREO — رقمنة الوسائط']},
    {d:14, a:['علوم','تأثير الضغط المائي + التوازن البيئي واستدامة الحياة المائية'], b:['فلسفة','خصائص الموقف الفلسفي وتحدياته + مهارات التفكير الفلسفي'], g:['ألماني','Lektion 3D: الأرقام 21-100 والأسعار'], n:['برمجة (نظري)','و6: تصميم البيانات'], p:['برمجة (عملي)','تمارين QUREO — تصميم البيانات']},
    {d:15, a:['تاريخ','حضارة بلاد العراق القديم + حضارة فينيقيا'], b:['إنجليزي','Unit 5: Using Technology at Schools + القصة (فصل 5)'], g:['ألماني','Lektion 3E: التعبير عن التفضيلات + مراجعة 3'], n:['برمجة (نظري)','و7: بنية الكمبيوتر وبرامجه + الدوائر المنطقية'], p:['برمجة (عملي)','تمارين QUREO — الدوائر المنطقية']},
    {d:16, a:['عربي','تكنولوجيا المعلومات + ابدأ بنفسك + أدب صدر الإسلام + قصة (14-15)'], b:['رياضيات','منصفا الزاوية والأجزاء المتناسبة + الزاوية الموجهة + القياس الستيني والدائري'], g:['ألماني','Lektion 4A: السؤال عن مكان'], n:['برمجة (نظري)','و8: الشبكات + عناوين IP وأسماء النطاقات'], p:['برمجة (عملي)','تمارين QUREO — الشبكات']},
    {d:17, a:['علوم','مكونات وطبقات الغلاف الجوي + التفاعلات الكيميائية فيه'], b:['فلسفة','المنطق: تعريفه وأهميته + أخطاء التفكير + المنطق واللغة'], g:['ألماني','Lektion 4B: وصف الشقة والبيت'], n:['برمجة (نظري)','و8: بروتوكول الاتصال وصفحات الويب والبريد'], p:['برمجة (عملي)','تمارين QUREO — بروتوكولات الاتصال']},
    {d:18, a:['تاريخ','الحضارة اليونانية + مصر تحت حكم البطالمة + الحضارة الرومانية ومصر تحت حكم الرومان'], b:['إنجليزي','Unit 6: Job Hunting + القصة (فصل 6) + مراجعة'], g:['ألماني','Lektion 4C: الأثاث والأجهزة والألوان'], n:['برمجة (نظري)','و9: قواعد البيانات ونظم المعلومات'], p:['برمجة (عملي)','تمارين QUREO — قواعد البيانات']},
    {d:19, a:['عربي','آداب صناعة الكتاب + الأدب الأموي + النحو: اسم الفاعل والمفعول + قصة (16)'], b:['رياضيات','الدوال المثلثية + الزوايا المنتسبة + التمثيل البياني + إيجاد قياس زاوية'], g:['ألماني','Lektion 4D: الأرقام حتى المليون وإعلانات الشقق'], n:['برمجة (نظري)','و10: تحليل البيانات (1-3)'], p:['برمجة (عملي)','تمارين QUREO — تحليل البيانات']},
    {d:20, a:['علوم','العوامل الفيزيائية وتأثيرها في الغلاف الجوي + دور العلم في استدامته'], b:['فلسفة','الحدود المنطقية والمفهوم والماصدق + القضايا + الاستدلال المباشر وغير المباشر'], g:['ألماني','Lektion 4E: فهم مقال صحفي + مراجعة 4'], n:['برمجة (نظري)','و11: المحاكاة + و12: البرمجة + و13: الذكاء الاصطناعي التوليدي'], p:['برمجة (عملي)','تمارين QUREO — المحاكاة والذكاء الاصطناعي']}
  ];

  var SUBJECTS = {
    'عربي':           {v:'--c-ar',    ic:'i-book'},
    'رياضيات':        {v:'--c-math',  ic:'i-calc'},
    'علوم':           {v:'--c-sci',   ic:'i-flask'},
    'فلسفة':          {v:'--c-phil',  ic:'i-bulb'},
    'تاريخ':          {v:'--c-hist',  ic:'i-column'},
    'إنجليزي':        {v:'--c-eng',   ic:'i-globe'},
    'ألماني':         {v:'--c-ger',   ic:'i-globe'},
    'برمجة (نظري)':   {v:'--c-prog',  ic:'i-code'},
    'برمجة (عملي)':   {v:'--c-prog2', ic:'i-terminal'}
  };
  var MAIN_SIDES = ['a', 'b'];
  var LIGHT_SIDES = ['g', 'n', 'p'];
  var ALL_SIDES = ['a', 'b', 'g', 'n', 'p'];
  var PART_LABEL = {s:'شرح · ساعة ونص', h:'حل · ساعة'};
  var PART_SHORT = {s:'شرح', h:'حل'};
  var LENS = [15, 25, 45, 50, 60, 90];
  var DAY_TICKS = 10;
  var TOTAL_TICKS = 200;
  var DAY_NAMES = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  var MONTH_NAMES = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

  var KEY = 'moza-study-plan.v1';
  var OLD_KEY = 'study-plan.v1';

  /* نسخة مجانية كاملة: مفيش تجربة ولا قفل ولا سعر ولا لينك متجر */

  /* ---------- 2. الحالة ---------- */
  function pad(n){ return String(n).padStart(2, '0'); }
  function isoOf(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayISO(){ return isoOf(new Date()); }
  function parseISO(s){
    var p = String(s || '').split('-').map(Number);
    if (p.length !== 3 || !p[0] || !p[1] || !p[2]) return new Date();
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function freshState(){
    return {
      start: todayISO(), startTime: '17:00', theme: 'dark', done: {}, len: 50,
      rollover: true, reminder: false, bellMode: 'page', lastBell: '', imported: false,
      cycles: {date: todayISO(), n: 0, focus: 0, brk: 0}
    };
  }
  function mergeInto(st, o){
    if (!o || typeof o !== 'object') return;
    if (typeof o.start === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.start)) st.start = o.start;
    if (typeof o.startTime === 'string' && /^\d{1,2}:\d{2}$/.test(o.startTime)) st.startTime = o.startTime;
    if (o.theme === 'light' || o.theme === 'dark') st.theme = o.theme;
    if (typeof o.len === 'number' && LENS.indexOf(o.len) >= 0) st.len = o.len;
    if (typeof o.rollover === 'boolean') st.rollover = o.rollover;
    if (o.bellMode === 'notify' || o.bellMode === 'page') st.bellMode = o.bellMode;
    if (typeof o.reminder === 'boolean') st.reminder = o.reminder;
    if (typeof o.lastBell === 'string') st.lastBell = o.lastBell;
    if (o.done && typeof o.done === 'object') {
      Object.keys(o.done).forEach(function (k) { if (o.done[k]) st.done[k] = true; });
    }
    if (o.cycles && o.cycles.date === todayISO()) {
      st.cycles = {
        date: todayISO(),
        n: Number(o.cycles.n) || 0,
        focus: Number(o.cycles.focus) || 0,
        brk: Number(o.cycles.brk) || 0
      };
    }
  }
  function loadState(){
    var st = freshState(), raw = null, fromOld = false;
    try { raw = localStorage.getItem(KEY); } catch (e) {}
    if (!raw) {
      try { raw = localStorage.getItem(OLD_KEY); } catch (e) {}
      if (raw) fromOld = true;
    }
    if (raw) { try { mergeInto(st, JSON.parse(raw)); } catch (e) {} }
    if (fromOld) st.imported = true;
    /* العلامة القديمة الواحدة للألماني والبرمجة = شرح + حل */
    Object.keys(st.done).forEach(function (k) {
      var m = /^(\d{1,2})([gnp])$/.exec(k);
      if (m) { st.done[m[1] + m[2] + 's'] = true; st.done[m[1] + m[2] + 'h'] = true; delete st.done[k]; }
    });
    if (!st.cycles || st.cycles.date !== todayISO()) {
      st.cycles = {date: todayISO(), n: 0, focus: 0, brk: 0};
    }
    return st;
  }

  var S = loadState();
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  save();

  /* ---------- 3. أدوات ---------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  function clamp(v, a, b){ return Math.min(b, Math.max(a, v)); }
  function keyOf(d, side, part){ return d + side + part; }
  function subjectOf(side, day){ return day[side][0]; }
  function topicOf(side, day){ return day[side][1]; }
  function subjStyle(name){
    var m = SUBJECTS[name] || {v:'--c-ar', ic:'i-book'};
    return 'style="--c:var(' + m.v + ')"';
  }
  function subjIcon(name){
    var m = SUBJECTS[name] || {ic:'i-book'};
    return '<svg><use href="#' + m.ic + '"/></svg>';
  }
  function startDate(){ return parseISO(S.start); }
  function dateOfDay(d){ var x = startDate(); x.setDate(x.getDate() + d - 1); return x; }
  function todayIndex(){
    var s = startDate(); s.setHours(0, 0, 0, 0);
    var n = new Date(); n.setHours(0, 0, 0, 0);
    return Math.floor((n - s) / 86400000) + 1;
  }
  function currentDay(){ return clamp(todayIndex(), 1, 20); }
  function fmtDate(d){ return DAY_NAMES[d.getDay()] + ' ' + d.getDate() + ' ' + MONTH_NAMES[d.getMonth()]; }
  function fmtClock(d){ var h = d.getHours(), m = d.getMinutes(), ap = h < 12 ? 'ص' : 'م'; h = h % 12 || 12; return h + ':' + pad(m) + ' ' + ap; }
  function startClock(){
    var p = String(S.startTime).split(':').map(Number);
    var d = new Date(); d.setHours(p[0] || 0, p[1] || 0, 0, 0); return d;
  }
  function dayTicks(d){
    var n = 0;
    ALL_SIDES.forEach(function (side) {
      ['s', 'h'].forEach(function (p) { if (S.done[keyOf(d, side, p)]) n++; });
    });
    return n;
  }
  function allTicks(){
    var n = 0;
    PLAN.forEach(function (day) { n += dayTicks(day.d); });
    return n;
  }
  function dayDone(d){ return dayTicks(d) >= DAY_TICKS; }
  function doneDays(){ var n = 0; PLAN.forEach(function (x) { if (dayDone(x.d)) n++; }); return n; }
  function streak(){
    var i = currentDay(), n = 0;
    while (i >= 1 && dayDone(i)) { n++; i--; }
    return n;
  }
  function toast(msg, ms){
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.classList.remove('on'); }, ms || 2600);
  }
  function todayCycle(){
    if (!S.cycles || S.cycles.date !== todayISO()) S.cycles = {date: todayISO(), n: 0, focus: 0, brk: 0};
    return S.cycles;
  }

  /* ---------- 4. التنقل ---------- */
  var VIEWS = ['overview', 'plan', 'timer', 'progress'];
  function currentView(){
    var h = (location.hash || '').replace(/^#\/?/, '');
    return VIEWS.indexOf(h) >= 0 ? h : 'overview';
  }
  function switchView(v, silent){
    if (VIEWS.indexOf(v) < 0) v = 'overview';
    VIEWS.forEach(function (name) {
      var sec = document.getElementById('view-' + name);
      if (sec) sec.classList.toggle('on', name === v);
    });
    $$('.tab').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-view') === v); });
    if (!silent && ('#/' + v) !== location.hash) {
      try { history.replaceState(null, '', '#/' + v); } catch (e) { location.hash = '#/' + v; }
    }
    if (v === 'timer') renderTimer();
    if (v === 'progress') renderProgress();
    window.scrollTo({top:0, behavior:'instant' in document.documentElement.style ? 'instant' : 'auto'});
  }

  /* ---------- 5. نظرة عامة ---------- */
  function tickButton(day, side, part, small){
    var k = keyOf(day.d, side, part);
    var on = !!S.done[k];
    return '<button type="button" class="tick' + (small ? ' small' : '') + '" data-tick="' + k + '" aria-pressed="' + on + '">' +
      '<span class="tick-dot"><svg><use href="#i-check"/></svg></span>' +
      '<span class="tick-label">' + (small ? PART_SHORT[part] : PART_LABEL[part]) + '</span>' +
      '</button>';
  }
  function subjectCard(day, side){
    var name = subjectOf(side, day), topic = topicOf(side, day);
    var n = 0;
    ['s', 'h'].forEach(function (p) { if (S.done[keyOf(day.d, side, p)]) n++; });
    return '<article class="subj-card" ' + subjStyle(name) + '>' +
      '<div class="subj-head">' +
        '<div><h4 class="subj-name">' + name + '</h4><p class="subj-day">اليوم ' + day.d + ' · ' + n + '/2</p></div>' +
        '<span class="subj-ic">' + subjIcon(name) + '</span>' +
      '</div>' +
      '<p class="subj-topic">' + topic + '</p>' +
      '<div class="ticks">' + tickButton(day, side, 's') + tickButton(day, side, 'h') + '</div>' +
      '</article>';
  }
  function lightCard(day, side){
    var name = subjectOf(side, day), topic = topicOf(side, day);
    return '<article class="subj-card light-card" ' + subjStyle(name) + '>' +
      '<div class="lc-top">' +
        '<span class="subj-ic">' + subjIcon(name) + '</span>' +
        '<div style="min-width:0">' +
          '<h4 class="subj-name">' + name + '</h4>' +
          '<span class="lc-flag">مش في المجموع</span>' +
        '</div>' +
        '<div class="lc-ticks">' + tickButton(day, side, 's', true) + tickButton(day, side, 'h', true) + '</div>' +
      '</div>' +
      '<p class="subj-topic">' + topic + '</p>' +
      '</article>';
  }

  function renderOverview(){
    var d = currentDay(), day = PLAN[d - 1];
    var ticks = allTicks();
    var pct = Math.round(ticks / TOTAL_TICKS * 100);
    $('#hero-day').textContent = 'اليوم ' + d + ' من 20';
    $('#hero-date').textContent = fmtDate(dateOfDay(d));
    $('#hero-pct').textContent = pct + '%';
    var C = 2 * Math.PI * 52;
    var fill = $('#hero-ring-fill');
    fill.style.strokeDasharray = C.toFixed(1);
    fill.style.strokeDashoffset = (C * (1 - ticks / TOTAL_TICKS)).toFixed(1);

    $('#chip-left').textContent = 'فاضل ' + (21 - d) + ' يوم';
    var st = streak();
    $('#chip-streak').textContent = st + (st === 1 ? ' يوم' : ' يوم') + ' ورا بعض';

    var dots = '';
    for (var i = 1; i <= 20; i++) {
      var t = dayTicks(i);
      dots += '<i class="' + (t >= DAY_TICKS ? 'full' : t > 0 ? 'part' : '') + (i === d ? ' now' : '') + '"></i>';
    }
    $('#hero-dots').innerHTML = dots;

    var todayTicks = dayTicks(d);
    var pill = $('#today-status');
    pill.textContent = todayTicks === 0 ? 'لسه ما بدأتش' : todayTicks >= DAY_TICKS ? 'خلصت النهاردة' : todayTicks + ' من 10';
    pill.classList.toggle('ok', todayTicks >= DAY_TICKS);

    var html = '';
    MAIN_SIDES.forEach(function (s) { html += subjectCard(day, s); });
    LIGHT_SIDES.forEach(function (s) { html += lightCard(day, s); });
    $('#today-grid').innerHTML = html;

    renderRollover();
    $('#today-stats').innerHTML = statsHtml();
  }

  function statsHtml(){
    var c = todayCycle();
    return '' +
      '<div class="stat"><b>' + c.n + '</b><span>دورات النهاردة</span></div>' +
      '<div class="stat"><b>' + c.focus + '</b><span>دقيقة تركيز</span></div>' +
      '<div class="stat"><b>' + c.brk + '</b><span>دقيقة بريك</span></div>';
  }

  function renderRollover(){
    var card = $('#rollover-card'), list = $('#rollover-list');
    if (!card) return;
    if (!S.rollover) { card.classList.add('hidden'); return; }
    var now = currentDay(), items = [];
    for (var d = 1; d < now && d <= 20; d++) {
      var day = PLAN[d - 1];
      ALL_SIDES.forEach(function (side) {
        ['s', 'h'].forEach(function (p) {
          if (!S.done[keyOf(d, side, p)]) items.push({d:d, side:side, part:p, name:subjectOf(side, day)});
        });
      });
    }
    if (!items.length) { card.classList.add('hidden'); return; }
    card.classList.remove('hidden');
    var shown = items.slice(0, 10).map(function (it) {
      return '<div class="ro-item">' +
        '<span class="ro-day">يوم ' + it.d + '</span>' +
        '<span>' + it.name + ' · ' + PART_SHORT[it.part] + '</span>' +
        tickButton({d:it.d}, it.side, it.part, true) +
        '</div>';
    }).join('');
    if (items.length > 10) shown += '<p class="fineprint">و' + (items.length - 10) + ' جزء كمان في الخطة.</p>';
    list.innerHTML = shown;
  }

  /* ---------- 6. الخطة ---------- */
  var planFilter = 'all';
  var openDays = {};

  function dayMatches(d){
    var t = dayTicks(d);
    if (planFilter === 'left') return t < DAY_TICKS;
    if (planFilter === 'done') return t >= DAY_TICKS;
    if (planFilter === 'today') return d === currentDay();
    return true;
  }
  function renderPlan(){
    var now = currentDay(), done = doneDays();
    $('#plan-count').textContent = done + ' / 20 يوم';
    var html = '';
    PLAN.forEach(function (day) {
      if (!dayMatches(day.d)) return;
      var t = dayTicks(day.d), isOpen = !!openDays[day.d];
      var title = subjectOf('a', day) + ' + ' + subjectOf('b', day);
      var sub = topicOf('a', day) + ' · ' + topicOf('b', day);
      var body = '';
      MAIN_SIDES.forEach(function (s) { body += subjectCard(day, s); });
      LIGHT_SIDES.forEach(function (s) { body += lightCard(day, s); });
      html += '<article class="day' + (isOpen ? ' open' : '') + (day.d === now ? ' now' : '') + '" data-day="' + day.d + '">' +
        '<button class="day-head" type="button" data-day-toggle="' + day.d + '" aria-expanded="' + isOpen + '">' +
          '<span class="day-num' + (t >= DAY_TICKS ? ' done' : '') + '">' + (t >= DAY_TICKS ? '✓' : day.d) + '</span>' +
          '<span class="day-txt"><strong>' + title + '</strong><span>' + sub + '</span></span>' +
          '<span class="day-meta">' + (day.d === now ? '<span class="day-flag">النهاردة</span>' : '') + '<span class="day-count">' + t + '/10</span>' +
          '<svg class="chev"><use href="#i-chevron"/></svg></span>' +
        '</button>' +
        '<div class="day-body">' + body + '</div>' +
        '</article>';
    });
    $('#plan-list').innerHTML = html;
    $('#plan-empty').classList.toggle('hidden', html !== '');
    $$('#plan-filters .fchip').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-filter') === planFilter);
    });
  }

  /* ---------- 7. التايمر ---------- */
  var T = {phase:'focus', running:false, left:0, total:0, endAt:0, timer:null, subj:'a', part:'s', breakMin:10};

  function breakLen(len, cycleNo){
    var base = clamp(Math.round(len * 0.2), 3, 20);
    if (cycleNo > 0 && cycleNo % 4 === 0) return Math.min(20, base * 2);
    return base;
  }
  function mmss(ms){
    var t = Math.max(0, Math.round(ms / 1000));
    return pad(Math.floor(t / 60)) + ':' + pad(t % 60);
  }
  function renderTimerControls(){
    var segS = $('#seg-subject');
    var day = PLAN[currentDay() - 1];
    if (!segS.getAttribute('data-built')) {
      segS.innerHTML = MAIN_SIDES.map(function (s) {
        return '<button class="seg-btn' + (s === T.subj ? ' on' : '') + '" type="button" data-subj="' + s + '">' + subjectOf(s, day) + '</button>';
      }).join('');
      segS.setAttribute('data-built', '1');
    }
    $$('#seg-subject .seg-btn').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-subj') === T.subj); });
    $$('#seg-part .seg-btn').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-part') === T.part); });
    var lenHtml = LENS.map(function (n) {
      return '<button class="chip' + (n === S.len ? ' on' : '') + '" type="button" data-len="' + n + '">' + n + 'د</button>';
    }).join('');
    $('#seg-len').innerHTML = lenHtml;
    var b = breakLen(S.len, 0), longB = Math.min(20, b * 2);
    $('#break-note').innerHTML =
      'البريك = <b>20%</b> من وقت المذاكرة (من 3 لـ 20 دقيقة).<br>' +
      S.len + ' دقيقة مذاكرة ← <b>' + b + '</b> دقايق بريك، وكل 4 دورات بريك طويل <b>' + longB + '</b> دقايق.';
    $('#timer-stats').innerHTML = statsHtml();
  }
  function renderTimerFace(){
    var C = 2 * Math.PI * 96;
    var fillEl = $('#timer-ring-fill');
    fillEl.style.strokeDasharray = C.toFixed(1);
    var done = T.total > 0 ? (1 - T.left / T.total) : 0;
    fillEl.style.strokeDashoffset = (C * (1 - clamp(done, 0, 1))).toFixed(1);
    $('#timer-time').textContent = mmss(T.left);
    $('#timer-phase').textContent = T.phase === 'focus' ? 'وقت المذاكرة' : 'وقت البريك';
    $('#timer-state').textContent = T.running ? (T.phase === 'focus' ? 'شغال…' : 'ارتاحي شوية') : (T.left < T.total ? 'واقف' : 'جاهز');
    $('#timer-ring').classList.toggle('brk', T.phase === 'break');
    $('#btn-start').querySelector('span').textContent =
      T.running ? 'وقّف مؤقتًا' : (T.left > 0 && T.left < T.total ? 'كمّلي' : 'ابدأ المذاكرة');
  }
  function renderTimer(){ renderTimerControls(); renderTimerFace(); renderSchedule(); }
  function setPhase(phase, minutes, running){
    T.phase = phase;
    T.total = minutes * 60000;
    T.left = T.total;
    T.endAt = running ? Date.now() + T.left : 0;
    T.running = !!running;
  }
  function stopClock(){ if (T.timer) { clearInterval(T.timer); T.timer = null; } }
  function tickClock(){
    T.left = T.endAt - Date.now();
    if (T.left <= 0) { T.left = 0; stopClock(); T.running = false; finishPhase(); return; }
    renderTimerFace();
  }
  function finishPhase(){
    var c = todayCycle();
    if (T.phase === 'focus') {
      var mins = Math.round(T.total / 60000) || S.len;
      c.n += 1; c.focus += mins;
      var bl = breakLen(mins, c.n);
      T.breakMin = bl;
      setPhase('break', bl, false);
      notify('خلصت ' + mins + ' دقيقة مذاكرة', 'خدي بريك ' + bl + ' دقيقة.');
      toast('خلصت جلسة! بريك ' + bl + ' دقيقة');
    } else {
      c.brk += (T.total / 60000) || 0;
      setPhase('focus', S.len, false);
      notify('خلص البريك', 'يلا نرجع نذاكر ' + S.len + ' دقيقة.');
      toast('خلص البريك — يلا نرجع');
    }
    save();
    renderTimer(); renderOverview();
  }
  function notify(title, body){
    try {
      if (S.reminder && 'Notification' in window && Notification.permission === 'granted' && document.hidden) {
        new Notification(title, {body: body, icon: 'icon-192.png', tag: 'moza-plan'});
      }
    } catch (e) {}
  }
  function renderSchedule(){
    var day = PLAN[currentDay() - 1];
    var t = startClock();
    var rows = [], partIndex = 0;
    ['a', 'b'].forEach(function (side) {
      ['s', 'h'].forEach(function (p) {
        var mins = p === 's' ? 90 : 60;
        rows.push({cls:'', name:PART_SHORT[p] + ' ' + subjectOf(side, day), at:new Date(t.getTime()), mins:mins});
        t = new Date(t.getTime() + mins * 60000);
        partIndex++;
        var last = (side === 'b' && p === 'h');
        if (last) return;
        var bl = breakLen(mins, partIndex);
        var long = partIndex % 2 === 0;
        if (long) bl = Math.min(20, bl * 2);
        rows.push({cls:'brk', name:long ? 'بريك طويل' : 'بريك', at:new Date(t.getTime()), mins:bl});
        t = new Date(t.getTime() + bl * 60000);
      });
    });
    $('#schedule-sub').textContent = 'لو بدأت الساعة ' + fmtClock(startClock()) + '، اليوم بيتقسم كده (شرح، بريك، حل):';
    $('#schedule-list').innerHTML = rows.map(function (r) {
      return '<li class="' + r.cls + '"><span class="tl-dot"></span>' +
        '<span class="tl-name">' + r.name + '</span>' +
        '<span class="tl-time">' + fmtClock(r.at) + ' · ' + r.mins + 'د</span></li>';
    }).join('');
  }

  /* ---------- 8. التقدم ---------- */
  function renderProgress(){
    var now = currentDay();
    var heat = '';
    PLAN.forEach(function (day) {
      var t = dayTicks(day.d), lvl = t >= DAY_TICKS ? 'l4' : t >= 7 ? 'l3' : t >= 4 ? 'l2' : t >= 1 ? 'l1' : '';
      heat += '<i class="' + lvl + (day.d === now ? ' now' : '') + '" title="يوم ' + day.d + ' · ' + t + '/10">' + day.d + '</i>';
    });
    $('#heat-grid').innerHTML = heat;

    var totals = {}, dones = {};
    PLAN.forEach(function (day) {
      ALL_SIDES.forEach(function (side) {
        var name = subjectOf(side, day);
        totals[name] = (totals[name] || 0) + 2;
        ['s', 'h'].forEach(function (p) { if (S.done[keyOf(day.d, side, p)]) dones[name] = (dones[name] || 0) + 1; });
      });
    });
    var allDone = allTicks();
    $('#subject-note').textContent = allDone === 0
      ? 'لسه ما بدأتش. أول ما تعلّم على أول جزء، الأرقام هنا هتتحرك.'
      : 'خلصت ' + allDone + ' من ' + TOTAL_TICKS + ' جزء في الخطة.';
    $('#subject-bars').innerHTML = Object.keys(totals).map(function (name) {
      var tot = totals[name], dn = dones[name] || 0, pc = tot ? Math.round(dn / tot * 100) : 0;
      return '<div class="bar-row" ' + subjStyle(name) + '>' +
        '<span class="bn">' + name + '</span>' +
        '<span class="bv">' + dn + '/' + tot + ' · ' + pc + '%</span>' +
        '<span class="bar"><i style="width:' + pc + '%"></i></span>' +
        '</div>';
    }).join('');

    var review = {}, topics = {};
    PLAN.forEach(function (day) {
      ALL_SIDES.forEach(function (side) {
        var name = subjectOf(side, day);
        review[name] = (review[name] || 0) + 2;
        topics[name] = (topics[name] || 0) + 1;
      });
    });
    $('#review-grid').innerHTML = Object.keys(topics).map(function (name) {
      return '<div><b>' + topics[name] + '</b><span>' + name + '</span></div>';
    }).join('');

    $('#set-start').value = S.start;
    $('#set-time').value = S.startTime;
    $('#set-rollover').checked = !!S.rollover;
  }

  /* ---------- 9. جرس التنبيه ---------- */
  function bellApi(){
    try {
      if (typeof window.Notification === 'undefined') return 'none';
      if (typeof Notification.requestPermission !== 'function') return 'none';
      return Notification.permission || 'default';
    } catch (e) { return 'none'; }
  }
  function bellMode(){ return S.bellMode === 'notify' ? 'notify' : 'page'; }
  function bellNote(){
    var el = $('#bell-note'); if (!el) return;
    var api = bellApi();
    if (!S.reminder) {
      el.textContent = 'جرس التنبيه فوق بيوصلك 30 دقيقة قبل ميعاد المذاكرة. دوسي عليه عشان تشغليه، وهقولك على طول إذا كان المتصفح سامح بالإشعارات ولا لأ.';
    } else if (api === 'granted' && bellMode() === 'notify') {
      el.textContent = 'التنبيه شغال: بيوصلك إشعار 30 دقيقة قبل المذاكرة، والصفحة مفتوحة أو التطبيق في الخلفية. لو قفلتي التطبيق خالص مش هيوصلك.';
    } else {
      el.textContent = 'التنبيه شغال بس جوه الصفحة: هتشوفي تنبيه 30 دقيقة قبل المذاكرة وانت فاتحة الصفحة. عشان يوصلك والتطبيق مقفول، افتحي اللينك في سفاري أو كروم واسمحي بالإشعارات، ولو على الآيفون ضيفي الصفحة على الشاشة الرئيسية.';
    }
  }
  function bellState(){
    var b = $('#btn-bell');
    b.setAttribute('aria-pressed', S.reminder ? 'true' : 'false');
    b.title = S.reminder ? 'التنبيه شغال — 30 دقيقة قبل المذاكرة' : 'تنبيه قبل المذاكرة — دوسي عشان تشغليه';
    bellNote();
  }
  function legacyNotify(title, body){
    try {
      new Notification(title, {body: body, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'moza-plan-bell'});
      return true;
    } catch (e) { return false; }
  }
  function showNotification(title, body){
    var opts = {body: body, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'moza-plan-bell', renotify: true, dir: 'rtl', lang: 'ar'};
    var viaSw = null;
    if ('serviceWorker' in navigator && navigator.serviceWorker.ready) {
      viaSw = Promise.race([
        navigator.serviceWorker.ready.then(function (reg) {
          if (!reg || typeof reg.showNotification !== 'function') throw new Error('no showNotification');
          return reg.showNotification(title, opts).then(function () { return true; });
        }),
        new Promise(function (_, reject) { setTimeout(function () { reject(new Error('sw timeout')); }, 4000); })
      ]);
    }
    if (!viaSw) return Promise.resolve(legacyNotify(title, body));
    return viaSw.catch(function () { return legacyNotify(title, body); });
  }
  function askPermission(){
    return new Promise(function (resolve) {
      var settled = false;
      function done(v){ if (!settled) { settled = true; resolve(v); } }
      try {
        var r = Notification.requestPermission(done);
        if (r && typeof r.then === 'function') {
          r.then(done).catch(function () { done('denied'); });
        }
      } catch (e) { done('error'); }
    });
  }
  function bellOn(mode, msg){
    S.reminder = true; S.bellMode = mode; save(); bellState();
    toast(msg, 7000);
    if (mode === 'notify') showNotification('التنبيه شغال', 'هوصلك إشعار 30 دقيقة قبل ميعاد المذاكرة.');
  }
  function toggleBell(){
    if (S.reminder) {
      S.reminder = false; save(); bellState();
      toast('التنبيه اتقفل');
      return;
    }
    var api = bellApi();
    if (api === 'granted') { bellOn('notify', 'التنبيه شغال — هيوصلك إشعار 30 دقيقة قبل المذاكرة'); return; }
    if (api === 'none') {
      bellOn('page', 'الإشعارات مش متاحة في المتصفح ده، فهفكرك وانت فاتحة الصفحة. عشان يوصلك والتطبيق مقفول: افتحي اللينك في سفاري أو كروم، ولو على الآيفون ضيفي الصفحة على الشاشة الرئيسية الأول.');
      return;
    }
    if (api === 'denied') {
      bellOn('page', 'المتصفح رافض إشعارات الموقع، فهفكرك وانت فاتحة الصفحة. عشان ترجعي تشغليها: في كروم دوسي على ⋮ ← إعدادات المواقع ← الإشعارات، ولو الصفحة متثبتة على الشاشة الرئيسية شوفي إعدادات التطبيق.');
      return;
    }
    toast('بنسأل المتصفح يسمح بالإشعارات… اختاري «السماح»', 5000);
    askPermission().then(function (p) {
      if (p === 'granted') bellOn('notify', 'التنبيه شغال — هيوصلك إشعار 30 دقيقة قبل المذاكرة');
      else if (p === 'denied') bellOn('page', 'الإشعارات مرفوضة، فهفكرك وانت فاتحة الصفحة. لو عايزة إشعار والتطبيق مقفول، اسمحي بيها من إعدادات الموقع.');
      else if (p === 'default') toast('لسه مستنية موافقتك على الإشعارات. بعد ما تسمحي، دوسي على الجرس تاني.', 7000);
      else bellOn('page', 'مش قادر أشغّل الإشعارات في المتصفح ده، فهفكرك وانت فاتحة الصفحة.');
    });
  }
  function checkBell(){
    if (!S.reminder) return;
    var s = startClock(), now = Date.now(), diff = s.getTime() - now;
    if (!(diff > 0 && diff <= 30 * 60000)) return;
    if (S.lastBell === todayISO()) return;
    S.lastBell = todayISO(); save();
    var title = 'المذاكرة بعد نص ساعة';
    var body = 'ميعاد المذاكرة الساعة ' + fmtClock(s) + '. جاهزة؟';
    var notify = bellApi() === 'granted' && bellMode() === 'notify';
    if (notify) showNotification(title, body);
    toast('⏰ ' + title + ' — ' + body, 12000);
    document.title = '⏰ المذاكرة بعد نص ساعة · خطة المذاكرة';
  }

  /* ---------- 10. الأحداث ---------- */
  function applyTheme(){
    document.documentElement.setAttribute('data-theme', S.theme);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', S.theme === 'light' ? '#eef7f1' : '#050a08');
  }
  function refresh(){ renderOverview(); renderPlan(); renderTimerControls(); renderProgress(); bellState(); }

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    var el;

    el = t.closest('[data-go]');
    if (el) { switchView(el.getAttribute('data-go')); return; }

    el = t.closest('.tab');
    if (el) { switchView(el.getAttribute('data-view')); return; }

    el = t.closest('[data-tick]');
    if (el) {
      var k = el.getAttribute('data-tick');
      if (S.done[k]) delete S.done[k]; else S.done[k] = true;
      save();
      var wasOverview = currentView() === 'overview';
      renderOverview();
      if (currentView() === 'plan') renderPlan();
      if (currentView() === 'progress') renderProgress();
      var dayNum = parseInt(k, 10);
      if (S.done[k] && dayDone(dayNum)) toast('خلصت يوم ' + dayNum + ' كامل!');
      return;
    }

    el = t.closest('[data-day-toggle]');
    if (el) {
      var dnum = el.getAttribute('data-day-toggle');
      openDays[dnum] = !openDays[dnum];
      renderPlan();
      return;
    }

    el = t.closest('.fchip');
    if (el) { planFilter = el.getAttribute('data-filter'); renderPlan(); return; }

    el = t.closest('[data-len]');
    if (el) {
      S.len = parseInt(el.getAttribute('data-len'), 10) || 50;
      if (!T.running) setPhase('focus', S.len, false);
      save(); renderTimer(); return;
    }

    el = t.closest('[data-subj]');
    if (el) { T.subj = el.getAttribute('data-subj'); renderTimerControls(); return; }

    el = t.closest('[data-part]');
    if (el) { T.part = el.getAttribute('data-part'); renderTimerControls(); return; }

    switch (t.closest('button') && t.closest('button').id) {
      case 'btn-theme':
        S.theme = S.theme === 'dark' ? 'light' : 'dark';
        save(); applyTheme(); return;
      case 'btn-bell':
        toggleBell(); return;
      case 'btn-start':
        if (T.running) {
          T.running = false; T.left = Math.max(0, T.endAt - Date.now()); stopClock(); renderTimerFace();
        } else {
          if (!T.total) setPhase(T.phase, T.phase === 'focus' ? S.len : T.breakMin, false);
          if (T.left <= 0) T.left = T.total;
          T.endAt = Date.now() + T.left; T.running = true;
          stopClock(); T.timer = setInterval(tickClock, 250);
          renderTimerFace();
        }
        return;
      case 'btn-skip':
        stopClock(); T.running = false;
        if (T.phase === 'focus') {
          setPhase('break', breakLen(S.len, todayCycle().n + 1), false);
          renderTimer(); toast('اتخطّت — بريك ' + T.breakMin + ' دقيقة');
        } else {
          setPhase('focus', S.len, false); renderTimer();
        }
        return;
      case 'btn-reset':
        stopClock(); T.running = false; setPhase('focus', S.len, false); renderTimer(); toast('التايمر اتصفّر');
        return;
      case 'btn-full':
        if (document.fullscreenElement) {
          document.exitFullscreen().then(function () { $('#btn-full-label').textContent = 'شاشة كبيرة'; }).catch(function () {});
        } else if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().then(function () { $('#btn-full-label').textContent = 'خروج'; }).catch(function () {});
        } else { toast('المتصفح ده مش بيدعم الشاشة الكبيرة'); }
        return;
      case 'btn-reset-progress':
        if (window.confirm('هتمسح كل علامات التقدم في الخطة. متأكدة؟')) {
          S.done = {}; S.cycles = {date: todayISO(), n: 0, focus: 0, brk: 0};
          save(); refresh(); toast('التقدم اتمسح');
        }
        return;
    }
  });

  document.addEventListener('change', function (ev) {
    var id = ev.target.id;
    if (id === 'set-start') {
      var v = ev.target.value;
      if (/^\d{4}-\d{2}-\d{2}$/.test(v)) { S.start = v; save(); refresh(); toast('تاريخ البداية اتظبط'); }
    } else if (id === 'set-time') {
      if (/^\d{1,2}:\d{2}$/.test(ev.target.value)) {
        S.startTime = ev.target.value; S.lastBell = ''; save(); renderSchedule(); toast('وقت البداية اتظبط');
      }
    } else if (id === 'set-rollover') {
      S.rollover = ev.target.checked; save(); renderOverview(); toast(S.rollover ? 'الترحيل شغال' : 'الترحيل اتقفل');
    }
  });

  document.addEventListener('click', function (ev) {
    if (ev.target.closest('#lock-submit')) { tryUnlock(); }
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' && ev.target && ev.target.id === 'lock-input') { ev.preventDefault(); tryUnlock(); }
  });

  window.addEventListener('hashchange', function () { switchView(currentView(), true); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { bellNote(); checkBell(); } });


  /* ---------- سلسلة الأكواد: كل كود بيفتح مرة، واللي بعده بيتولد لوحده ---------- */
  var CHAIN_ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var NEXT_KEY = 'moza-free.nextcode';
  function fnv(str){ var h = 0x811c9dc5; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 0x01000193) >>> 0; } return h >>> 0; }
  function chainAt(i){
    var code = normCode(ACCESS_CODE);
    for (var k = 0; k < i; k++) {
      var h = fnv('moza-next|' + code), out = '';
      for (var j = 0; j < 6; j++) { h = fnv(h + '|' + j + '|' + code); out += CHAIN_ALPHA.charAt(h % CHAIN_ALPHA.length); }
      code = 'MZ' + out;
    }
    return code;
  }
  function chainFind(entered){
    var max = window.MOZA_CODE_CHAIN || 300;
    for (var i = 0; i < max; i++) { if (chainAt(i) === entered) return i; }
    return -1;
  }
  function showNextCode(code){
    var old = document.getElementById('next-code-bar');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var wa = 'https://wa.me/' + (window.MOZA_OWNER_WA || '201276840850') + '?text=' +
      encodeURIComponent('الكود الجديد لخطة أولى ثانوي المجانية: ' + code + ' — الكود اللي قبله اتستخدم.');
    var d = document.createElement('div');
    d.id = 'next-code-bar';
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:14px;z-index:9998;background:#0b1310;' +
      'border:1px solid rgba(30,201,138,.5);border-radius:16px;padding:12px 14px;color:#eaf6f0;' +
      'font-family:inherit;display:flex;gap:10px;align-items:center;flex-wrap:wrap;box-shadow:0 10px 30px rgba(0,0,0,.5)';
    var t = document.createElement('div');
    t.style.cssText = 'flex:1;min-width:150px;font-size:12.5px;line-height:1.7;color:#8ba69a';
    t.innerHTML = 'الكود الجديد للطالب اللي بعده:<br><b style="color:#3ee7a2;font-size:16px;letter-spacing:1px" dir="ltr">' + code + '</b>';
    var a = document.createElement('a');
    a.href = wa; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = 'ابعته لمعاذ على واتساب';
    a.style.cssText = 'background:#1ec98a;color:#04160e;border-radius:12px;padding:10px 14px;font-weight:700;text-decoration:none;font-size:13px';
    var x = document.createElement('button');
    x.type = 'button'; x.textContent = '×';
    x.style.cssText = 'background:transparent;border:0;color:#8ba69a;font-size:20px;line-height:1';
    x.addEventListener('click', function () { if (d.parentNode) d.parentNode.removeChild(d); });
    d.appendChild(t); d.appendChild(a); d.appendChild(x);
    document.body.appendChild(d);
  }

  /* ---------- 10ب. شاشة كود الفتح ---------- */
  function gateOpen(){
    try { if (localStorage.getItem(GATE_KEY) === '1') return true; } catch (e) {}
    return false;
  }
  /* بيظبط اللي الموبايل بيكتبه: مسافات، شرطات، حالة الحروف، وأرقام عربية */
  function normCode(v){
    var s = String(v || '');
    var map = { '\u0660':'0','\u0661':'1','\u0662':'2','\u0663':'3','\u0664':'4','\u0665':'5','\u0666':'6','\u0667':'7','\u0668':'8','\u0669':'9',
                '\u06F0':'0','\u06F1':'1','\u06F2':'2','\u06F3':'3','\u06F4':'4','\u06F5':'5','\u06F6':'6','\u06F7':'7','\u06F8':'8','\u06F9':'9' };
    s = s.replace(/[\u0660-\u0669\u06F0-\u06F9]/g, function (ch) { return map[ch] || ch; });
    /* نشيل أي حاجة مش حرف إنجليزي أو رقم: مسافات، شرطات، نقط، رموز */
    return s.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  }
  function renderGate(){
    var g = $('#gate');
    if (!g) return;
    var open = gateOpen();
    g.hidden = open;
    document.body.classList.toggle('locked', !open);
  }
  function tryGate(){
    var input = $('#gate-input'), msg = $('#gate-msg');
    if (!input || !msg) return;
    var code = normCode(input.value);
    if (!code) { msg.textContent = 'اكتبي الكود الأول.'; msg.className = 'lock-msg bad'; return; }
    var WURL = (window.MOZA_WORKER_URL || '').replace(/\/$/, '');
    if (WURL) {
      msg.textContent = 'بنتأكد من الكود…'; msg.className = 'lock-msg';
      fetch(WURL + '/burn', {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code: code })
      }).then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
        .then(function (res) {
          if (res.s === 200 && res.j && res.j.next) {
            /* السيرفر هو اللي بيدير الأكواد: الطالب مش بيشوف الكود اللي بعده ولا بيتخزن عنده */
            try { localStorage.setItem(GATE_KEY, '1'); localStorage.removeItem(NEXT_KEY); } catch (e) {}
            input.value = ''; msg.textContent = ''; msg.className = 'lock-msg';
            renderGate(); toast('اتفتحت — يلا نذاكر!', 4000);
          } else if (res.s === 409) {
            msg.textContent = 'الكود ده اتستخدم قبل كده. اطلبي كود جديد من معاذ.'; msg.className = 'lock-msg bad';
          } else if (res.s === 403) {
            msg.textContent = 'الكود مش صح، جرّبي تاني.'; msg.className = 'lock-msg bad';
          } else {
            /* السيرفر موجود بس مش راضي يرد: مفيش فتح محلي، عشان الكود المحروق ما يشتغلش */
            msg.textContent = 'مش قادرين نتأكد من الكود دلوقتي — جرّبي تاني بعد شوية.';
            msg.className = 'lock-msg bad';
          }
        })
        .catch(function () {
          msg.textContent = 'مش قادرين نتأكد من الكود دلوقتي — جرّبي تاني بعد شوية.';
          msg.className = 'lock-msg bad';
        });
      return;
    }
    localGate(code);
  }
  function localGate(code){
    var input = $('#gate-input'), msg = $('#gate-msg');
    var pos = chainFind(code);
    if (pos >= 0) {
      var next = chainAt(pos + 1);
      try { localStorage.setItem(GATE_KEY, '1'); localStorage.setItem(NEXT_KEY, next); } catch (e) {}
      input.value = '';
      msg.textContent = ''; msg.className = 'lock-msg';
      renderGate();
      toast('اتفتحت — يلا نذاكر!', 4000);
      showNextCode(next);
    } else {
      msg.textContent = 'الكود مش صح، جرّبي تاني.';
      msg.className = 'lock-msg bad';
    }
  }
  function wireGate(){
    var btn = $('#gate-submit'), input = $('#gate-input');
    if (btn) btn.addEventListener('click', tryGate);
    if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') tryGate(); });
    renderGate();
  }

  /* ---------- 11. الإقلاع ---------- */
  applyTheme();
  setPhase('focus', S.len, false);
  refresh();
  switchView(currentView(), true);
  bellState();
  wireGate();
  try {
    if (window.MOZA_WORKER_URL) {
      localStorage.removeItem(NEXT_KEY);   /* مفيش كود متخزن عند الطالب خالص */
    } else {
      var _nc = localStorage.getItem(NEXT_KEY); if (_nc && gateOpen()) showNextCode(_nc);
    }
  } catch (e) {}
  setInterval(checkBell, 30000);
  if (S.imported) { toast('نقلت تقدمك من النسخة القديمة'); }

  if ('serviceWorker' in navigator) {
    var reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (reloading) return;
      reloading = true;
      location.reload();
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', {scope:'./'}).catch(function () {});
    });
  }
})();
