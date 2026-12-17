/* السبع قواعد: برنامج عملي. كل النصوص من الصور اللي المستخدم بعتها، والخطوات العملية مكتوبة منها. */
const RULES = [
  {
    id: 1,
    title: "أنفق أقل مما تجني",
    short: "الفرق بين دخلك ومصروفك هو اللي بيبني الثروة",
    idea: "الثروة الحقيقية مش اللي باينة في الشارع، هي الفلوس اللي لسه ما اتصرفتش. الفرق بين دخلك ومصروفك هو الأكسجين اللي بيغذي استثمارك الجاي. أخطر غلطة إن كل ما دخلك يزيد، مصروفك يزيد معاه، ومستوى معيشتك يطلع مع كل زيادة.",
    example: "المثال اللي في الصورة: زوكربيرج فضل بنفس التيشيرت الرمادي البسيط وعربية بسيطة رغم المليارات. الثروة عنده مش اللي بيظهر للناس، هي الفرق اللي بيفضل من الدخل بعد المصروف.",
    today: "افتح تاب «أرقامي» واكتب دخلك ومصروفك الشهر ده، واعرف الفرق بينهم.",
    steps: [
      "اكتب دخلك الشهري الصافي في تاب «أرقامي»: الشغل وأي مصدر تاني.",
      "اكتب مصروفك الشهري: الثابت (إيجار، فواتير، أقساط) والمتغير (أكل، مواصلات، خروجات).",
      "احسب الفرق: الدخل ناقص المصروف. ده رقمك الأساسي اللي كل حاجة هتتبني عليه.",
      "لو الفرق صفر أو بالسالب: اختار بند متغير واحد وقلله 10% الشهر ده، وابدأ بيه بدل ما تحاول تقلل كل حاجة مرة واحدة.",
      "لو دخلك زاد، ما تزودش مصروفك بنفس الزيادة: خد نص الزيادة بس للتحويش أو الاستثمار.",
      "أي مصروف جديد هيتكرر كل شهر، اسأل نفسك قبل ما تعمله: ده بيديني قيمة حقيقية ولا بمظهر بس؟"
    ]
  },
  {
    id: 2,
    title: "ركّز على ما يُنتج المال",
    short: "اشتري اللي بيحط فلوس في جيبك، مش اللي بيسحب منها",
    idea: "الفقير بيشتري اللي بيسحب الفلوس من جيبه (خصوم). الغني بيشتري اللي بيحط فلوس في جيبه بهدوء وانت نايم (أصول). الأصول بتشتغل عنك: أنظمة، أسهم، عقارات، أو حتى معرفة. ولو بتشتري علشان تعجب ناس ما تهمكش، فلوسك بتروح في الاتجاه الغلط.",
    example: "المثال اللي في الصورة: برنار أرنو ما اشتراش المنتجات الفاخرة، اشترى الشركات اللي بتصنعها (ديور، تيفاني) فبنى ثروة ضخمة من أصول شغالة مش من مشتريات.",
    today: "اعمل ليستة كل حاجة بتسحب منك فلوس كل شهر، وعلّم كل بند: أصل ولا خصم.",
    steps: [
      "اعمل ليستة بكل حاجة بتسحب منك فلوس كل شهر: أقساط، اشتراكات، موبايل، عربية، أي حاجة بتتكرر.",
      "اعمل ليستة تانية بكل حاجة بتجيبلك فلوس أو ممكن تجيبلك: شغل، مشروع، مهارة، مخزون بيدور، أي أصل عندك.",
      "علّم كل بند في الليستتين: أصل ولا خصم. ده هيوريك فلوسك رايحة فين بجد.",
      "اختار بند خصم واحد تشيله الشهر ده، وابدأ بأسهل واحد (اشتراك مش بتستخدمه مثلًا).",
      "اختار أصل واحد تحط فيه وقت أو فلوس الشهر ده: مهارة تزود دخلك، أو حاجة بتدور وتجيب.",
      "قبل أي شراء كبير اسأل سؤالين: ده هيجيب فلوس ولا هياخد؟ وبشتريه علشان يعجب مين؟"
    ]
  },
  {
    id: 3,
    title: "قانون النمو التراكمي",
    short: "الوقت هو اللي بيعمل الشغل، مش الضربة الكبيرة",
    idea: "الدماغ البشري مبرمج يفكر في نمو خط مستقيم، لكن الثروة الحقيقية بتنمو بانحناء. العائد التراكمي معناه إن أرباحك الحالية بتشتغل زي موظفين بيجيبوا أرباح مستقبلية. السر هنا في عامل الوقت وعدم مقاطعة السلسلة، والمضاعفات الكبيرة بتحصل دايمًا في المراحل المتأخرة من دورة الاستثمار.",
    example: "المثال اللي في الصورة: أكتر من 90% من ثروة وارن بافيت اتحققت بعد ما عدّى الخمسين. ما كانش بيعتمد على ضربات حظ سريعة، بدأ بدري وساب الفلوس تتراكم عقود. عبقريته كانت إنه يقعد ساكن ويتجاهل ضجيج السوق.",
    today: "حدد مبلغ صغير ثابت هتحوشه كل شهر وابدأ بيه الشهر ده، مش لما «المبلغ المناسب» يجي.",
    steps: [
      "حدد مبلغ صغير ثابت تقدر تحوشه كل شهر وتلتزم بيه، حتى لو قليل.",
      "ابدأ بيه الشهر ده. الاستنى لحد ما المبلغ يكبر هو اللي بيضيع السنين.",
      "افصل فلوس التحويش عن مصروفك اليومي، عشان ما تتسحبش لأول مصروف طارئ.",
      "اكتب قرارك في تاب «خطة»: «مش هقطع السلسلة»، والمراجعة كل 3 شهور مش كل يوم.",
      "بلاش تحاول تعوض بضربة حظ كبيرة، الزيادة الكبيرة بتيجي في آخر المشوار.",
      "راجع رقمك كل 3 شهور بس، ولو زاد شوية كمّل، ما تقطعش."
    ]
  },
  {
    id: 4,
    title: "فخ الديون الاستهلاكية",
    short: "مش كل دين زي بعض: في دين بيسرق مستقبلك",
    idea: "مش كل الديون متساوية. في دين بيسرق منك مستقبلك علشان رفاهية لحظية (ديون استهلاكية، بطاقات ائتمان، قروض شخصية)، وفي دين بيستخدم كرافعة لتمويل أصول بترجع أكتر من تكلفتها. النوع الأول نزيف مالي، والتاني محدود جدًا وبيعتمد على حسابات صارمة. الأغنياء بيتخلصوا من الدين الوحش فورًا.",
    example: "المثال اللي في الصورة: البطاقات الائتمانية والقروض الشخصية = دين استهلاكي بيسحب من مستقبلك. الرافعة المالية الاستراتيجية = تمويل مشاريع عوائدها أكبر من تكلفة الدين.",
    today: "اكتب كل دين عليك في تاب «أرقامي»، وعلّم كل واحد: استهلاكي ولا إنتاجي.",
    steps: [
      "اكتب كل دين عليك: لمين، كام، الفايدة كام، والقسط كام في الشهر.",
      "علّم كل دين: استهلاكي (كروت، قروض شخصية، تقسيط كماليات) ولا إنتاجي (بيمول حاجة بتجيب دخل).",
      "رتّب الديون الاستهلاكية بالأغلى فايدة الأول، وابدأ سداده.",
      "وقّف استخدام الكارت الائتماني في الكماليات لحد ما الرصيد يصفر.",
      "قبل أي تقسيط جديد اسأل: ده أصل هيجيب أكتر من تكلفته، ولا رفاهية هتسرق مني شهور جاية؟",
      "خلي في ميزانيتك بند ثابت اسمه «سد ديون»، ما تستناش فلوس زيادة علشان تبدأ."
    ]
  },
  {
    id: 5,
    title: "حل مشاكل الآخرين",
    short: "دخلك = حجم القيمة اللي بتقدمها وصعوبة استبدالك",
    idea: "الفلوس مش بتتطبع في الهوا، هي مكافأة السوق لمشكلة انت حلتها. دخلك بيعكس حجم القيمة اللي بتقدمها وصعوبة إن حد يستبدلك. فبدل ما تطارد الفلوس لذاتها، طارد الاحتياجات المعقدة اللي الناس بتكره تتعامل معاها، وقدّم ليها حل جذري.",
    example: "المثال اللي في الصورة: جيف بيزوس ما كانش هدفه يبقى ملياردير، كان مهووس بحل مشكلة واحدة: إن التسوق أونلاين يبقى أسهل وأسرع. ركّز على راحة العميل وخفّض الأسعار وسرّع التوصيل، والثروة جت نتيجة طبيعية لخدمة ملايين الناس.",
    today: "اكتب 3 مشاكل بتتكرر حواليك، واختار واحدة تعرض حل بسيط ليها على 3 أشخاص الأسبوع ده.",
    steps: [
      "اكتب 3 مشاكل بتتكرر حواليك: في شغلك، عند عملائك، أو مع الناس اللي بتتعامل معاهم.",
      "اختار واحدة الناس بتكره تتعامل معاها فعلًا، مش اللي انت بتحبها.",
      "اكتب حل بسيط تقدر تقدمه الأسبوع ده، بحاجة موجودة عندك مش بخطة كبيرة.",
      "اعرضه على 3 أشخاص فعلاً واسألهم: ده يفيدك؟ واسمع ردهم.",
      "اسأل نفسك: ليه حد يختارني أنا؟ اكتب حاجة واحدة تخليك صعب الاستبدال (سرعة، ثقة، تخصص).",
      "كل أسبوع حسّن حاجة واحدة في الحل بتاعك، وسجّل اللي اتعلمته في تاب «خطة»."
    ]
  },
  {
    id: 6,
    title: "الكاش ملك في الأزمات",
    short: "احتياطي السيولة هو خط الدفاع الأول",
    idea: "الاستثمار المستمر ضرورة، لكن غياب السيولة في الأوقات الحرجة انتحار مالي. الكاش مش فلوس ميتة ياكلها التضخم، هو خط الدفاع الأول ضد الأزمات. وأهم من كده: السيولة هي الذخيرة اللي بتخليك تقتنص الفرصة لما السوق يقع والناس تضطر تبيع برخص.",
    example: "المثال اللي في الصورة: سيرجي برين بنى استراتيجية مالية في جوجل على الاحتفاظ باحتياطيات نقدية ضخمة، اللي أدت الشركة حرية تمويل مشاريع جريئة والاستحواذ بسرعة، وتخطي أزمات اقتصادية كبيرة من غير ما تتأثر.",
    today: "حدد هدف احتياطيك في تاب «أرقامي» وابدأ تحوّش له مبلغ ثابت كل شهر.",
    steps: [
      "حدد هدف الاحتياطي: مصاريف 3 شهور في الأول، وبعدها 6 شهور.",
      "افصل الاحتياطي في مكان منفصل عن حساب مصروفك اليومي.",
      "حدد مبلغ شهري يروح للاحتياطي لحد ما توصل للهدف.",
      "اكتب قاعدة واضحة: الاحتياطي بيتصرف في إيه بس (دخل وقف، أزمة صحية، فرصة).",
      "سيب جزء من السيولة جاهز للفرص: لما حاجة تقع بسعر أرخص، تكون انت جاهز مش متزنق.",
      "راجع الاحتياطي كل 3 شهور وعدّل الرقم لما مصاريفك تتغير."
    ]
  },
  {
    id: 7,
    title: "الملل هو طريق الثراء",
    short: "انضباط يومي هادي، ورفض المكاسب السريعة",
    idea: "بناء الثروة الحقيقية مش فيلم دراما مليان إثارة، هو انضباط يومي هادي وممل أحيانًا. اللي بيدور على الثراء السريع بيقع فريسة سهلة للمخاطر العالية. الثراء الحقيقي بيعامل بناء الثروة كماراثون طويل محتاج مرونة استراتيجية ورفض قاطع للمكاسب القصيرة اللي بتضر الهدف الأكبر.",
    example: "المثال اللي في الصورة: لاري إليسون قضى عقود من العمل الصارم والتواصل لبناء إمبراطورية أوراكل، وما اتشغّلش بمعارك التكنولوجيا العابرة، والتزم برؤية بعيدة بتستهدف البنية التحتية للشركات. النفس الطويل ده هو اللي خلا الشركة تصمد.",
    today: "حدد روتين أسبوعي صغير (مراجعة 10 دقايق) واكتبه في تاب «خطة».",
    steps: [
      "حدد روتين أسبوعي صغير: 10 دقايق مراجعة أرقامك ومصروفك في ميعاد ثابت.",
      "اكتب قرار واحد طويل المدى هتلتزم بيه 12 شهر (مثلًا مبلغ التحويش الشهري)، ومتغيرهوش.",
      "اعمل ليستة «مكاسب سريعة» هترفضها: حاجة بتوعد بفلوس سريعة من غير أصل، أو مخاطرة كبيرة.",
      "ما تغيرش خطتك كل ما تسمع خبر أو نصيحة، راجع كل 3 شهور بس.",
      "سجّل تقدّمك هنا كل أسبوع، ولو سطر واحد. الانضباط هو الفلوس.",
      "احتفل بالإنجاز الصغير الهادي، مش بالحركة الكبيرة."
    ]
  }
];

const DAYS = ["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"];
const KEY = "g7.state.v1";

function blank() {
  return { steps: {}, notes: {}, nums: { income: "", spend: "", debt: "", save: "", reserve: "" }, installed: false, lastSeen: null };
}
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank();
    const s = JSON.parse(raw);
    const b = blank();
    return { ...b, ...s, nums: { ...b.nums, ...(s.nums || {}) }, steps: s.steps || {}, notes: s.notes || {} };
  } catch (e) { return blank(); }
}
let S = load();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 1900);
}

const totalSteps = RULES.reduce((n, r) => n + r.steps.length, 0);
const doneSteps = RULES.reduce((n, r) => n + r.steps.filter((_, i) => S.steps[r.id + "-" + i]).length, 0);
const doneRules = RULES.filter(r => r.steps.every((_, i) => S.steps[r.id + "-" + i])).length;

function ruleDone(r) { return r.steps.every((_, i) => S.steps[r.id + "-" + i]); }
function ruleCount(r) { return r.steps.filter((_, i) => S.steps[r.id + "-" + i]).length; }

function num(v) { const n = Number(String(v).replace(/[^\d.-]/g, "")); return isFinite(n) ? n : 0; }
function fmt(n) {
  if (!isFinite(n)) return "0";
  const r = Math.round(n);
  return r.toLocaleString("en-US");
}

function nextStep() {
  for (const r of RULES) {
    const i = r.steps.findIndex((_, i) => !S.steps[r.id + "-" + i]);
    if (i > -1) return { rule: r, i };
  }
  return null;
}

function viewRules() {
  const pct = Math.round((doneSteps / totalSteps) * 100);
  const nxt = nextStep();
  let html = "";
  html += `<div class="bar"><i style="width:${pct}%"></i></div>`;
  if (nxt) {
    html += `<div class="card" style="border-color:rgba(231,196,106,.35)">
      <p class="label" style="margin-bottom:6px">كمّل من حيث وقفت</p>
      <p style="margin:0 0 4px;font-weight:700">القاعدة ${nxt.rule.id}: ${nxt.rule.title}</p>
      <p class="muted" style="margin:0 0 12px">الخطوة ${nxt.i + 1} من ${nxt.rule.steps.length}</p>
      <button class="btn" data-go="rule/${nxt.rule.id}">افتح القاعدة وكمّل</button>
    </div>`;
  } else {
    html += `<div class="card" style="border-color:rgba(95,208,168,.4)">
      <p style="margin:0 0 6px;font-weight:700;color:var(--green)">خلّصت السبع قواعد كلها</p>
      <p class="muted" style="margin:0">دلوقتي الشغل هو التكرار: راجع أرقامك كل شهر، وقراراتك كل 3 شهور.</p>
    </div>`;
  }
  html += `<h2 class="section">القواعد السبع (${doneRules}/7 خلصت)</h2>`;
  RULES.forEach(r => {
    const c = ruleCount(r), t = r.steps.length, done = c === t;
    const cls = done ? "done" : (c > 0 ? "" : "");
    html += `<div class="card rulecard ${cls}" data-go="rule/${r.id}">
      <div class="num">${r.id}</div>
      <div style="flex:1">
        <p class="t">${r.title}</p>
        <p class="d">${r.short}</p>
        <div class="meta">
          <span class="chip ${done ? "on" : (c ? "wip" : "")}">${done ? "خلصت" : (c ? "شغال عليها" : "لسه")}</span>
          <span>${c} من ${t} خطوات</span>
        </div>
      </div>
    </div>`;
  });
  html += `<p class="fine" style="margin:16px 4px 0">البرنامج مبني على الصور اللي بعتها. الأمثلة والأرقام اللي فيها منقولة زي ما هي مكتوبة في الصور، ومش متحقق منها. الفايدة في تطبيق القواعد نفسها.</p>`;
  return html;
}

function viewRule(id) {
  const r = RULES.find(x => x.id === id);
  if (!r) return viewRules();
  S.lastSeen = id; save();
  const c = ruleCount(r);
  let html = `<button class="back" data-go="rules"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg> كل القواعد</button>`;
  html += `<div class="card">
    <div style="display:flex;gap:12px;align-items:center;margin-bottom:10px">
      <div class="num" style="width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-weight:800;font-size:20px;background:rgba(231,196,106,.12);color:var(--gold2);border:1px solid rgba(231,196,106,.3)">${r.id}</div>
      <div>
        <p style="margin:0;font-weight:700;font-size:17px">${r.title}</p>
        <p class="muted" style="margin:0">${c} من ${r.steps.length} خطوات</p>
      </div>
    </div>
    <p class="idea">${r.idea}</p>
    <p class="quote"><b>من الصورة:</b> ${r.example}</p>
  </div>`;
  html += `<h2 class="section">خطوات عملية</h2>`;
  html += `<div class="card">`;
  r.steps.forEach((s, i) => {
    const on = !!S.steps[r.id + "-" + i];
    html += `<div class="step ${on ? "on" : ""}" data-step="${r.id}-${i}">
      <div class="box"></div>
      <div class="tx">${s}</div>
    </div>`;
  });
  html += `</div>`;
  html += `<div class="today"><b>اعملها النهاردة</b>${r.today}</div>`;
  html += `<h2 class="section">ملاحظاتك على القاعدة دي</h2>
  <div class="card"><textarea id="note" placeholder="اكتب أرقامك، قراراتك، واللي اتعلمته">${(S.notes[r.id] || "").replace(/</g, "&lt;")}</textarea>
  <p class="fine" style="margin:8px 0 0">بيتحفظ تلقائي على الموبايل ده بس.</p></div>`;
  if (c === r.steps.length) {
    html += `<div class="card" style="border-color:rgba(95,208,168,.4);text-align:center">
      <p style="margin:0;color:var(--green);font-weight:700">القاعدة دي خلصت</p>
      <p class="muted" style="margin:4px 0 12px">روح للقاعدة اللي بعدها وكمّل.</p>
      ${id < 7 ? `<button class="btn" data-go="rule/${id + 1}">القاعدة ${id + 1}</button>` : `<button class="btn" data-go="rules">كل القواعد</button>`}
    </div>`;
  }
  return html;
}

function viewNums() {
  const n = S.nums;
  const income = num(n.income), spend = num(n.spend), debt = num(n.debt), sv = num(n.save), reserve = num(n.reserve);
  const surplus = income - spend;
  const rate = income > 0 ? Math.round((sv / income) * 100) : 0;
  const r3 = spend * 3, r6 = spend * 6;
  const target = reserve > 0 ? reserve : r3;
  const months = sv > 0 && target > 0 ? Math.ceil(target / sv) : 0;
  const debtShare = spend > 0 ? Math.round((debt / spend) * 100) : 0;

  let html = `<h2 class="section">أرقامك انت (بتتحفظ على الموبايل بس)</h2>
  <div class="card">
    <div class="field"><p class="label">الدخل الشهري الصافي</p><input id="f-income" inputmode="numeric" value="${n.income}" placeholder="مثال: 15000"></div>
    <div class="field"><p class="label">المصروف الشهري كله</p><input id="f-spend" inputmode="numeric" value="${n.spend}" placeholder="مثال: 11000"></div>
    <div class="field"><p class="label">أقساط الديون في الشهر</p><input id="f-debt" inputmode="numeric" value="${n.debt}" placeholder="مثال: 1500"></div>
    <div class="field"><p class="label">اللي بتحوشه في الشهر</p><input id="f-save" inputmode="numeric" value="${n.save}" placeholder="مثال: 1000"></div>
    <div class="field" style="margin-bottom:0"><p class="label">هدف الاحتياطي (سيبه فاضي وانا أحسبه = مصاريف 3 شهور)</p><input id="f-reserve" inputmode="numeric" value="${n.reserve}" placeholder="${r3 ? fmt(r3) : "مثال: 33000"}"></div>
  </div>
  <h2 class="section">النتيجة</h2>
  <div class="card">
    <div class="stat"><span>الفرق بين الدخل والمصروف (القاعدة 1)</span><b class="${surplus >= 0 ? "g" : "r"}">${fmt(surplus)}</b></div>
    <div class="stat"><span>نسبة التحويش من الدخل (القاعدة 3)</span><b>${rate}%</b></div>
    <div class="stat"><span>احتياطي 3 شهور مصاريف (القاعدة 6)</span><b>${fmt(r3)}</b></div>
    <div class="stat"><span>احتياطي 6 شهور مصاريف</span><b>${fmt(r6)}</b></div>
    <div class="stat"><span>الديون كنسبة من المصروف (القاعدة 4)</span><b class="${debtShare > 30 ? "r" : ""}">${debtShare}%</b></div>
    <div class="stat"><span>على مبلغ تحويشك الحالي، توصل للهدف في</span><b>${months ? months + " شهر" : "حدد مبلغ التحويش"}</b></div>
  </div>
  <div class="card" style="border-color:rgba(231,196,106,.3)">
    <p class="label">قراءة سريعة</p>
    <p class="muted" style="margin:0">${surplus < 0
      ? "مصروفك أكبر من دخلك. ده أول حاجة تتصلح: قلل بند متغير واحد الشهر ده (القاعدة 1)."
      : (sv <= 0
        ? "عندك فرق حلو في الشهر، بس مش بيتبقى. حدد مبلغ تحويش ثابت (القاعدة 3)."
        : "عندك فرق وبتتحوش. دلوقتي خلّي الاحتياطي هدف واضح (القاعدة 6) وشيل الدين الاستهلاكي (القاعدة 4).")}</p>
  </div>`;
  return html;
}

function viewPlan() {
  const nxt = nextStep();
  let html = `<h2 class="section">حالة البرنامج</h2>
  <div class="card">
    <div class="stat"><span>خطوات خلصتها</span><b>${doneSteps} من ${totalSteps}</b></div>
    <div class="stat"><span>قواعد خلصتها</span><b>${doneRules} من 7</b></div>
    <div class="stat"><span>القاعدة اللي شغال عليها</span><b>${S.lastSeen ? "القاعدة " + S.lastSeen : "لسه ما بدأتش"}</b></div>
  </div>`;
  if (nxt) {
    html += `<div class="card"><p class="label">خطوتك الجاية</p>
      <p style="margin:0 0 12px">${nxt.rule.steps[nxt.i]}</p>
      <button class="btn" data-go="rule/${nxt.rule.id}">افتحها</button></div>`;
  }
  html += `<h2 class="section">خطة أسبوع: قاعدة كل يوم</h2>
  <div class="card">`;
  RULES.forEach((r, i) => {
    const done = ruleDone(r);
    html += `<div class="plan ${done ? "done" : ""}" data-go="rule/${r.id}">
      <span class="day">يوم ${i + 1}</span>
      <span class="dot"></span>
      <span style="flex:1">${r.title}</span>
      <span class="muted" style="font-size:12px">${ruleCount(r)}/${r.steps.length}</span>
    </div>`;
  });
  html += `</div>
  <div class="card">
    <p class="label">التكرار اللي بيفرق</p>
    <p class="muted" style="margin:0 0 10px">كل أسبوع: 10 دقايق مراجعة أرقام. كل شهر: حدّث تاب «أرقامي». كل 3 شهور: راجع القرارات، ومتغيرهاش قبل كده.</p>
    <div class="row">
      <button class="btn ghost small" id="export">نزّل نسخة من بياناتي</button>
      <button class="btn ghost small" id="importBtn">استورد نسخة</button>
    </div>
    <input type="file" id="importFile" accept="application/json,.json" style="display:none">
    <button class="btn ghost small" id="reset" style="width:100%;margin-top:8px">ابدأ من الأول</button>
  </div>
  <div class="card install" id="installCard">
    <p class="label">تثبيت على الموبايل</p>
    <p class="muted" style="margin:0 0 10px">ثبّت البرنامج على الشاشة الرئيسية وافتحه من غير نت.</p>
    <button class="btn" id="installBtn">ثبّت البرنامج</button>
  </div>
  <p class="fine" style="margin:14px 4px 0">بياناتك محفوظة على الموبايل ده بس، مش مرفوعة على أي سيرفر.</p>`;
  return html;
}

let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const c = document.getElementById("installCard");
  if (c) c.classList.add("show");
});

function render() {
  const h = location.hash.replace(/^#\/?/, "");
  const parts = h.split("/");
  const view = document.getElementById("view");
  if (parts[0] === "rule" && parts[1]) view.innerHTML = viewRule(Number(parts[1]));
  else if (parts[0] === "nums") view.innerHTML = viewNums();
  else if (parts[0] === "plan") view.innerHTML = viewPlan();
  else view.innerHTML = viewRules();

  const tab = parts[0] === "rule" ? "rules" : (parts[0] || "rules");
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));

  const pct = Math.round((doneStepsNow() / totalSteps) * 100);
  document.getElementById("pct").textContent = pct + "%";
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

function doneStepsNow() {
  return RULES.reduce((n, r) => n + r.steps.filter((_, i) => S.steps[r.id + "-" + i]).length, 0);
}

document.addEventListener("click", (e) => {
  const go = e.target.closest("[data-go]");
  if (go) { location.hash = "#/" + go.dataset.go; return; }

  const st = e.target.closest("[data-step]");
  if (st) {
    const k = st.dataset.step;
    S.steps[k] = !S.steps[k];
    save();
    st.classList.toggle("on", !!S.steps[k]);
    document.getElementById("pct").textContent = Math.round((doneStepsNow() / totalSteps) * 100) + "%";
    const rid = Number(k.split("-")[0]);
    const r = RULES.find(x => x.id === rid);
    const c = ruleCount(r);
    const lbl = document.querySelector(".card p.muted");
    if (lbl && lbl.textContent.includes("من")) lbl.textContent = c + " من " + r.steps.length + " خطوات";
    if (S.steps[k]) toast("تمام، اتسجلت");
    if (c === r.steps.length && S.steps[k]) toast("القاعدة دي خلصت");
    if (c === r.steps.length) setTimeout(() => { if (location.hash.includes("rule/" + rid)) render(); }, 900);
    return;
  }

  const tab = e.target.closest("nav button");
  if (tab) { location.hash = "#/" + tab.dataset.tab; return; }

  if (e.target.id === "installBtn") {
    if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; }
    else toast("من قائمة المتصفح: إضافة إلى الشاشة الرئيسية");
    return;
  }
  if (e.target.id === "reset") {
    if (confirm("متأكد؟ هتمسح كل الخطوات والأرقام والملاحظات.")) {
      S = blank(); save(); toast("بدأنا من الأول"); render();
    }
    return;
  }
  if (e.target.id === "export") {
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "seb3-qawaed-backup.json";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    toast("نزلت نسخة من بياناتك");
    return;
  }
  if (e.target.id === "importBtn") {
    const f = document.getElementById("importFile");
    if (f) f.click();
    return;
  }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "importFile" && e.target.files && e.target.files[0]) {
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const d = JSON.parse(String(fr.result));
        const b = blank();
        S = { ...b, ...d, nums: { ...b.nums, ...(d.nums || {}) }, steps: d.steps || {}, notes: d.notes || {} };
        save();
        toast("رجعت بياناتك");
        render();
      } catch (err) { toast("الملف مش مفهوم"); }
    };
    fr.readAsText(e.target.files[0]);
  }
});

document.addEventListener("input", (e) => {
  const id = e.target.id || "";
  if (id.startsWith("f-")) {
    const key = id.slice(2);
    S.nums[key] = e.target.value;
    save();
    const pos = e.target.selectionStart;
    render();
    const again = document.getElementById(id);
    if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (err) {} }
    return;
  }
  if (id === "note") {
    const rid = Number(location.hash.split("/")[2] || 1);
    S.notes[rid] = e.target.value;
    save();
  }
});

window.addEventListener("hashchange", render);
render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
