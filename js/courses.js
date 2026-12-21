/* 我教的课：课程目录 live 状态（页签/搜索/分页/跳转/每页数量）
   首屏 12 门为 Figma 349:2044 真值课程；其余由种子随机生成至 3384 门（282 页 × 12） */
(function () {
  'use strict';
  var PORTAL = 'https://wm.spark-truth.com/wm_WEB/?signId=9fda78046cc05da336c93961626b52';
  var DESC = {
    A: '从物理和数学的角度研究化学变化的基本规律，涵盖化学热力学、化学动力学、电化学、相平衡与相图、表面与胶体化学等核心内容。由王圣平教授等主讲，课程注重理论与实验相结合，帮助学生建立从微观到宏观的化学认知体系，是理解材料科学、电化学、催化等前沿方向的重要基础。',
    B: '面向高年级本科生和研究生开设的电化学专业进阶课程，由王圣平教授主讲。涵盖电极过程动力学、电化学测量技术（循环伏安法、交流阻抗法、计时电流法等）、能源电化学和腐蚀电化学等内容，与新能源电池、电催化等前沿研究方向紧密衔接，是学校电化学特色方向的核心选修课。',
    C: '系统讲授定量分析与定性分析的基本原理和方法，涵盖酸碱滴定、配位滴定、氧化还原滴定、沉淀滴定、重量分析及吸光光度法等核心内容。该课程为国家精品在线开放课程，由帅琴教授团队主讲，在中国大学MOOC平台面向全球开放，注重培养学生严谨的分析思维和规范的实验操作能力，是后续仪器分析、环境监测等课程的理论基础。',
    D: '系统讲授有机化合物的结构、性质、反应和合成方法，涵盖烷烃、烯烃、芳香烃、卤代烃、醇酚醚、醛酮、羧酸及其衍生物、含氮化合物等类别，以及立体化学、反应机理和波谱分析基础。由柯汉忠教授等主讲，是药物化学、材料化学、生物化学等方向的核心理论基础。'
  };
  /* [标题, 标签, 描述, 封面, 状态, 讲师, 精品徽标, 封面加高] */
  var SEED = [
    ['物理化学', 'major', 'A', 1, 'teaching', '', false, false],
    ['基础医学概论', 'major', 'A', 2, 'teaching', '', false, false],
    ['药品价值与经济学评价', 'elective', 'B', 3, 'teaching', '', false, false],
    ['电化学研究方法', 'elective', 'B', 4, 'teaching', '', false, false],
    ['分析化学', 'major', 'C', 5, 'teaching', '', false, true],
    ['医学管理数量分析', 'elective', 'B', 6, 'teaching', '', false, false],
    ['有机化学', 'elective', 'D', 7, 'ended', '', false, false],
    ['无机化学', 'elective', 'B', 8, 'ended', '', false, false],
    ['医药企业管理理论实务', 'major', 'C', 9, 'teaching', '', false, true],
    ['药物化学', 'major', 'A', 10, 'teaching', '', false, false],
    ['有机化学', 'elective', 'D', 11, 'ended', '', false, false],
    ['高等合成技术', 'elective', 'D', 12, 'ended', '', false, false]
  ];
  var NAMES = ['物理化学', '基础医学概论', '药品价值与经济学评价', '电化学研究方法', '分析化学', '医学管理数量分析', '有机化学', '无机化学', '医药企业管理理论实务', '药物化学', '高等合成技术', '仪器分析', '环境监测', '生物化学', '材料化学', '催化原理', '能源电化学', '腐蚀与防护', '化学热力学', '结构化学', '波谱分析', '实验化学', '药物分析', '药剂学', '药理学', '天然药物化学', '医学统计学', '流行病学', '卫生事业管理', '医院管理学', '临床流行病学', '循证医学', '医学信息学', '健康评估', '护理学基础', '内科护理学', '外科护理学', '妇产科护理学', '儿科护理学', '社区护理学', '老年护理学', '急救护理学', '康复护理学', '中医护理学', '护理管理学', '护理教育学', '市场营销', '电子商务', '物流管理', '会计学', '财务管理', '审计学', '国际贸易实务', '跨境电商', '商务英语', '旅游管理', '酒店管理', '会展策划', '人力资源管理', '绩效管理', '薪酬管理', '组织行为学', '战略管理', '运营管理', '质量管理', '项目管理', '创业基础', '创新思维', '知识产权', '经济法', '合同法实务'];
  var SUFFIX = ['', '（进阶）', '（专题）', '（实验）', '（案例研讨）', '（双语）', '（慕课）', '（研讨）'];
  var LECTURERS = ['邱勇团队', '帅琴教授团队', '王圣平教授团队', '柯汉忠教授团队', '李明教授团队', '陈静副教授团队'];

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var rnd = mulberry32(20261221);
  var COURSES = SEED.map(function (s, i) {
    return { id: i + 1, title: s[0], tag: s[1], desc: DESC[s[2]], cover: s[3], status: s[4], lecturer: s[5], badge: s[6], tall: s[7] };
  });
  var TOTAL = 3384;
  for (var i = COURSES.length; i < TOTAL; i++) {
    var base = NAMES[Math.floor(rnd() * NAMES.length)];
    var suf = SUFFIX[Math.floor(rnd() * SUFFIX.length)];
    COURSES.push({
      id: i + 1,
      title: base + suf,
      tag: rnd() < 0.45 ? 'major' : 'elective',
      desc: DESC[['A', 'B', 'C', 'D'][Math.floor(rnd() * 4)]],
      cover: (i % 12) + 1,
      status: rnd() < 0.7 ? 'teaching' : 'ended',
      lecturer: '',
      badge: false,
      tall: i % 7 === 4
    });
  }

  var state = { tab: 'all', q: '', page: 1, size: 12 };
  var grid = document.getElementById('courseGrid');
  var empty = document.getElementById('courseEmpty');
  var numbers = document.getElementById('pageNumbers');
  var prev = document.getElementById('prevPage');
  var next = document.getElementById('nextPage');
  var jumpInput = document.getElementById('jumpInput');
  var scroll = document.getElementById('courseScroll');

  function filtered() {
    var q = state.q.trim();
    return COURSES.filter(function (c) {
      if (state.tab !== 'all' && c.status !== state.tab) return false;
      if (q && c.title.indexOf(q) === -1) return false;
      return true;
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function cardHTML(c, idx) {
    return '<article class="course-card" style="--i:' + idx + '">' +
      '<a class="course-cover' + (c.tall ? ' tall' : '') + '" href="' + PORTAL + '" target="_blank" rel="noopener" title="进入《' + c.title + '》工作台" tabindex="-1" aria-hidden="true">' +
      '<img src="assets/figma/cover-' + pad(c.cover) + '.png" alt="" loading="lazy"></a>' +
      '<div class="course-body">' +
      (c.badge ? '<img class="course-badge" src="assets/figma/course-badge.png" alt="国家精品课程">' : '') +
      '<div class="course-meta-row">' +
      '<img class="course-logo" src="assets/figma/course-logo.png" alt="浙江工商职业技术学院">' +
      '<span class="course-tag ' + c.tag + '">' + (c.tag === 'major' ? '专业课程' : '选修课程') + '</span></div>' +
      '<div class="course-mid">' +
      '<h3 class="course-title" title="' + c.title + '">' + c.title + '</h3>' +
      (c.lecturer ? '<p class="course-lecturer"><span class="i-person" aria-hidden="true"></span>讲师：' + c.lecturer + '</p>' : '') +
      '<p class="course-desc">' + c.desc + '</p></div>' +
      '<a class="course-cta" href="' + PORTAL + '#/aiChat" target="_blank" rel="noopener">AI助教<span class="i-arrow white" aria-hidden="true"></span></a>' +
      '</div></article>';
  }

  function render() {
    var list = filtered();
    var totalPages = Math.max(1, Math.ceil(list.length / state.size));
    if (state.page > totalPages) state.page = totalPages;
    var slice = list.slice((state.page - 1) * state.size, state.page * state.size);
    grid.innerHTML = slice.map(cardHTML).join('');
    empty.hidden = slice.length > 0;
    grid.style.display = slice.length ? '' : 'none';

    var start = Math.min(Math.max(1, state.page - 2), Math.max(1, totalPages - 4));
    var end = Math.min(totalPages, start + 4);
    var html = '';
    for (var p = start; p <= end; p++) {
      html += '<button type="button" class="page-item' + (p === state.page ? ' active' : '') + '" data-page="' + p + '"' +
        (p === state.page ? ' aria-current="page"' : '') + '>' + p + '</button>';
    }
    numbers.innerHTML = html;
    prev.disabled = state.page <= 1;
    next.disabled = state.page >= totalPages;
    jumpInput.value = state.page;
    jumpInput.setAttribute('aria-label', '跳转页码（共 ' + totalPages + ' 页）');
    scroll.scrollTop = 0;
  }

  document.querySelectorAll('.tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (b) {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      state.tab = btn.dataset.tab;
      state.page = 1;
      render();
    });
  });
  document.getElementById('searchForm').addEventListener('submit', function (e) {
    e.preventDefault();
    state.q = document.getElementById('searchInput').value;
    state.page = 1;
    render();
  });
  document.getElementById('searchInput').addEventListener('input', function (e) {
    state.q = e.target.value;
    state.page = 1;
    render();
  });
  numbers.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-page]');
    if (!btn) return;
    state.page = parseInt(btn.dataset.page, 10);
    render();
  });
  prev.addEventListener('click', function () { if (state.page > 1) { state.page--; render(); } });
  next.addEventListener('click', function () { state.page++; render(); });
  document.getElementById('jumpBtn').addEventListener('click', function () {
    var list = filtered();
    var totalPages = Math.max(1, Math.ceil(list.length / state.size));
    var v = parseInt(jumpInput.value, 10);
    if (isNaN(v)) v = 1;
    state.page = Math.min(Math.max(1, v), totalPages);
    render();
  });
  jumpInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); document.getElementById('jumpBtn').click(); }
  });
  document.getElementById('pageSize').addEventListener('change', function (e) {
    state.size = parseInt(e.target.value, 10);
    state.page = 1;
    render();
  });
  document.getElementById('resetFilters').addEventListener('click', function () {
    state.tab = 'all'; state.q = ''; state.page = 1;
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.tab').forEach(function (b) {
      var on = b.dataset.tab === 'all';
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    render();
  });

  render();
})();