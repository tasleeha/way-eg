/* WAY prototype — driver interface + actions + boot */

const DRIVER = {};

DRIVER.login = () => `<div class="app" style="padding:0">
  <div class="rolepick" style="background:radial-gradient(120% 70% at 80% 0%,#3A1512 0%,#200F0D 60%,#120807 100%);justify-content:center">${BACKLINK}
    <div style="background:#fff;border-radius:18px;padding:12px;width:fit-content;margin-bottom:18px"><img src="logo.png" alt="WAY" style="height:36px;display:block"></div>
    <h1 style="font-size:22px">واجهة السواق</h1>
    <div class="sub">الدخول بحساب أنشأته إدارة WAY · أول دخول بكلمة مرور مؤقتة</div>
    <div class="field" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.16)">
      <label style="color:#C0A9A5">رقم الهاتف</label><input value="0100 000 0000" style="color:#fff"></div>
    <div class="field" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.16)">
      <label style="color:#C0A9A5">كلمة المرور المؤقتة</label><input type="password" value="temp1234" style="color:#fff"></div>
    <button class="btn mt14" data-a="driverLogin">دخول</button>
    <button class="btn ghost mt10" data-a="biometric" data-v="driver" style="background:rgba(255,255,255,.1);color:#fff;box-shadow:none">${ic('shield',18)} دخول سريع بالبصمة / الوجه</button>
    <button class="link mt14" data-a="go" data-v="#/driver/register" style="color:#C0A9A5">تسجيل كابتن جديد</button>
    <div style="color:#7A5F5B;font-size:10.5px;margin-top:22px">نسخة تجريبية · كل البيانات مثال</div>
  </div></div>`;

DRIVER.register = () => shell('driver','register',`
  
  <div class="card">
    <div class="t">البيانات الشخصية</div>
    <div class="field"><label>الاسم الرباعي</label><input value="محمود سعيد علي حسن"></div>
    <div class="field"><label>الرقم القومي</label><input value="٢٩٠٠٠٠٠٠٠٠٠٠٠" inputmode="numeric"></div>
    <div class="field"><label>رقم الهاتف</label><input value="0100 000 0000" inputmode="tel"></div>
  </div>
  <div class="card mt14">
    <div class="t">المستندات المطلوبة</div>
    ${[['الفيش الجنائي','pdf · ١٢٠ ك.ب'],['رخصة القيادة','jpg · ٨٨ ك.ب'],['رخصة السيارة','jpg · ٩٤ ك.ب'],['بطاقة السيارة (الرخصة)','jpg · ٧٧ ك.ب'],['صور السيارة من ٤ جهات','jpg · ٣١٠ ك.ب']].map(([n,s])=>`
      <div class="row" style="margin-top:10px"><span style="color:var(--brand)">${ic('doc',18)}</span>
        <div class="grow"><div class="t" style="font-size:12.5px">${n}</div><div class="s">${s} <i class="ex">مثال</i></div></div>
        <span class="pill">مرفوع</span></div>`).join('')}
  </div>
  <div class="card mt14">
    <div class="t">بيانات السيارة</div>
    <div class="field"><label>الماركة والموديل</label><input value="تويوتا كورولا ٢٠١٩"></div>
    <div class="field"><label>رقم اللوحة</label><input value="أ ب ج ١٢٣٤"></div>
  </div>
  <button class="btn mt14" data-a="toast" data-v="تم إرسال الطلب — في انتظار مراجعة الإدارة (محاكاة)">إرسال الطلب للمراجعة</button>
  <div class="banner mt14">${ic('shield',16)}<div>المراجعة بتاخد من ٢٤ لـ ٤٨ ساعة، وبعدها بيوصلك حساب جاهز بكلمة مرور مؤقتة.</div></div>`,
  {title:'التسجيل', back:true, hideTabs:true});

DRIVER.home = () => {
  const st = S.driverState;
  const seg = `<div class="seg">${[['off','غير متصل'],['online','متصل'],['req','طلب جديد'],['trip','في رحلة']].map(([k,l])=>`<button class="${st===k?'on':''}" data-a="dstate" data-v="${k}">${l}</button>`).join('')}</div>`;
  let body='';
  if(st==='off') body = `<div class="card center mt14"><div class="muted" style="display:flex;justify-content:center">${ic('moon',34,1.5)}</div>
      <div class="t mt10">أنت غير متصل</div><div class="s">اتصل عشان توصلك الطلبات القريبة منك</div>
      <button class="btn mt14" data-a="dstate" data-v="online">اتصل الآن</button></div>`;
  else if(st==='online') body = `<div class="card mt14 center"><div class="pill">متصل · في انتظار طلب</div>
      <div class="mapbox mt10" style="height:150px">${mapSvg('var(--brand)')}<span class="mapchip" style="top:9px;inset-inline-start:9px">٣ طلبات قريبة منك <i class="ex">مثال</i></span></div>
      <div class="s mt10">متوسط الانتظار في منطقتك: ٤ دقايق <i class="ex">مثال</i></div>
      <button class="btn mt14" data-a="dstate" data-v="req">محاكاة وصول طلب</button></div>`;
  else if(st==='req') body = `<div class="card mt14">
      <div class="row"><span class="pill past">طلب جديد</span><div class="grow"></div><span class="s">٣٠ ثانية للرد</span></div>
      <div class="countdown mt10">${S.count}</div>
      <div class="s center">قبل الرفض التلقائي</div>
      <hr class="sep">
      <div class="tl">
        <div class="node"><div class="t">المعادي، شارع ٩</div><div class="s">الانطلاق · ٣ دقايق منك</div></div>
        <div class="node end"><div class="t">وسط البلد، التحرير</div><div class="s">الوجهة · ٢٢ دقيقة</div></div>
      </div>
      <div class="grid3 mt14">
        <div class="kpi"><b>٢٢ د</b><span>مدة الرحلة</span></div>
        <div class="kpi"><b>٧٥ ج.م</b><span>أرباح تقديرية <i class="ex">مثال</i></span></div>
        <div class="kpi"><b>٤.٩</b><span>تقييم العضو</span></div>
      </div>
      <div class="s mt10">الحساب: شركة النيل — مسؤول الحساب: أحمد سالم <i class="ex">مثال</i></div>
      <div class="row mt14"><button class="btn danger grow" data-a="rejectTrip">رفض</button><button class="btn grow" data-a="acceptTrip">قبول</button></div>
      <div class="row mt10"><button class="btn ghost grow" data-a="toast" data-v="تم تفعيل الأوامر الصوتية (محاكاة)">${ic('mic',16)} قبول صوتي</button></div>
    </div>`;
  else body = `<div class="card mt14">
      <div class="row"><span class="pill">في رحلة</span><div class="grow"></div><span class="s">١٢ دقيقة متبقية</span></div>
      <div class="mapbox mt10" style="height:150px">${mapSvg('var(--brand)')}<span class="mapchip" style="top:9px;inset-inline-start:9px">أنت في الطريق للوجهة <i class="ex">مثال</i></span></div>
      <div class="t mt10">سارة م. · وسط البلد، التحرير <i class="ex">مثال</i></div>
      <div class="s">٧٥ ج.م · الدفع من محفظة الحساب</div>
      <div class="row mt14"><button class="btn sm ghost grow" data-a="toast" data-v="اتصال بالعضو (محاكاة)">${ic('phone',15)} اتصال</button>
        <button class="btn sm soft grow" data-a="dstate" data-v="online">إنهاء الرحلة</button></div>
    </div>`;
  return shell('driver','home',`
    <div class="row" style="margin:2px 0 12px">
      <div class="grow"><div class="big">أهلاً محمود</div><div class="s">${st==='off'?'أنت offline':'شغال الآن · المعادي'}</div></div>
      <div class="iconbtn" data-a="go" data-v="#/driver/inbox">${ic('bell',20)}<span class="dot"></span></div>
      <div class="iconbtn" data-a="toast" data-v="الوضع الليلي مفعّل تلقائيًا">${ic('moon',18)}</div>
    </div>
    ${seg}
    <div class="grid3 mt14">
      <div class="kpi"><b>٨</b><span>رحلات اليوم <i class="ex">مثال</i></span></div>
      <div class="kpi"><b>٥٤٠ ج.م</b><span>أرباح اليوم <i class="ex">مثال</i></span></div>
      <div class="kpi"><b>٤.٩</b><span>تقييمك</span></div>
    </div>
    ${body}
    <div class="section-head mt14"><h2>تحدي اليوم</h2><span class="pill">+١٠٠ ج.م</span></div>
    <div class="card"><div class="t">١٠ رحلات النهارده <i class="ex">مثال</i></div>
      <div style="height:9px;border-radius:9px;background:var(--brand-soft);margin-top:9px;overflow:hidden"><div style="width:80%;height:100%;background:var(--brand)"></div></div>
      <div class="s mt6">٨ من ١٠ رحلات · فاضل رحلتين</div></div>`, {title:'WAY', tab:'home'});
};

DRIVER.trips = () => shell('driver','trips',`
  <div class="section-head" style="margin-top:6px"><h2>سجل الرحلات</h2><span class="pill">اليوم</span></div>
  ${[['T-1042','المعادي ← وسط البلد','٥:٣٠ م','٧٥ ج.م','مكتملة'],
     ['T-1038','مدينة نصر ← المطار','٣:١٠ م','١٨٠ ج.م','مكتملة'],
     ['T-1035','المهندسين ← الزمالك','١:٤٠ م','٦٠ ج.م','مكتملة'],
     ['T-1031','المعادي ← حلوان','١١:٠٥ ص','٩٥ ج.م','ملغية']].map(([id,r,t,p,s])=>`
    <div class="tripcard" style="margin-bottom:10px">
      <div class="row"><span class="pill ${s==='ملغية'?'past':''}">${s}</span><div class="grow"></div><span class="s">${t}</span></div>
      <div class="t mt10">${r} <i class="ex">مثال</i></div>
      <div class="row mt10"><span class="s grow">${id}</span><b>${p}</b></div>
    </div>`).join('')}`, {title:'رحلاتي', tab:'trips'});

DRIVER.wallet = () => shell('driver','wallet',`
  <div class="card" style="background:linear-gradient(120deg,#B22F26,#8E241D);color:#fff">
    <div class="s" style="color:#F3C9C5">أرباح اليوم</div>
    <div class="big" style="color:#fff;margin-top:4px">٥٤٠ ج.م <i class="ex" style="background:rgba(255,255,255,.2);color:#fff">مثال</i></div>
    <div class="row mt14"><button class="btn sm" style="background:rgba(255,255,255,.18)" data-a="cashout">${ic('wallet',16)} سحب فوري</button>
      <button class="btn sm" style="background:rgba(255,255,255,.18)" data-a="go" data-v="#/driver/pricing">${ic('chart',16)} نظام التسعير</button></div>
  </div>
  <div class="grid2 mt14">
    <div class="kpi"><b>٣٬٢٤٠ ج.م</b><span>أرباح الأسبوع <i class="ex">مثال</i></span></div>
    <div class="kpi"><b>٤٢</b><span>رحلات الأسبوع</span></div>
  </div>
  <div class="section-head mt14"><h2>آخر الحركات</h2></div>
  <div class="card tight">${[['رحلة T-1042','٥:٣٠ م','+٧٥ ج.م'],['سحب فوري','١:٠٠ م','-٣٠٠ ج.م'],['مكافأة التحدي','١٢:٣٠ م','+١٠٠ ج.م'],['رحلة T-1038','٣:١٠ م','+١٨٠ ج.م']].map(([t,d,v])=>`
    <div class="listrow"><div class="avatar" style="background:var(--brand-soft);color:var(--brand)">${ic(v.startsWith('+')?'wallet':'card',18)}</div>
      <div class="grow"><div class="t">${t}</div><div class="s">${d} <i class="ex">مثال</i></div></div>
      <b class="tnum" style="color:${v.startsWith('+')?'var(--brand)':'var(--muted)'}">${v}</b></div>`).join('')}</div>`,
  {title:'الأرباح', tab:'wallet'});

DRIVER.profile = () => shell('driver','profile',`
  <div class="card row"><div class="avatar lg">م</div>
    <div class="grow"><div class="t" style="font-size:15px">محمود سعيد <i class="ex">مثال</i></div>
      <div class="s">كابتن · تويوتا كورولا ٢٠١٩ · أ ب ج ١٢٣٤</div></div>
    <span class="pill">٤.٩ ${ic('star',11)}</span></div>
  <div class="grid3 mt14">
    ${[['chart','لوحة الأداء'],['wrench','أدوات السائق'],['trophy','المجتمع والجوائز'],['gift','العروض والشركاء'],['share','إحالة صديق'],['doc','مستنداتي']]
      .map(([i,l])=>`<button class="card" style="display:flex;flex-direction:column;align-items:center;gap:7px;padding:14px 6px" data-a="grid" data-v="${l}">
        <span style="color:var(--brand)">${ic(i,22)}</span><span style="font-size:10.5px;font-weight:700">${l}</span></button>`).join('')}
  </div>
  <div class="card tight mt14">
    <div class="listrow" data-a="go" data-v="#/driver/perf"><div class="grow"><div class="t">الإنجازات والأوسمة</div><div class="s">٣ أوسمة · مكافأة الالتزام المالي</div></div><span class="chev">${ic('chev',18)}</span></div>
    <div class="listrow" data-a="go" data-v="#/driver/tools"><div class="grow"><div class="t">أدوات السائق</div><div class="s">سجل الوقود · تنبيهات الصيانة · رسائل جاهزة</div></div><span class="chev">${ic('chev',18)}</span></div>
    <div class="listrow" data-a="go" data-v="#/driver/community"><div class="grow"><div class="t">المجتمع والمنافع</div><div class="s">لوحة الصدارة · التحديات · عروض الشركاء</div></div><span class="chev">${ic('chev',18)}</span></div>
  </div>
  <button class="btn ghost mt14" data-a="logout" data-v="driver">${ic('logout',18)} الخروج</button>`,
  {title:'حسابي', tab:'profile'});

DRIVER.perf = () => shell('driver','perf',`
  
  <div class="grid2">
    <div class="kpi"><b>٩٦٪</b><span>الالتزام بالمواعيد <i class="ex">مثال</i></span></div>
    <div class="kpi"><b>٢٪</b><span>نسبة الإلغاء</span></div>
  </div>
  <div class="section-head mt14"><h2>الأوسمة</h2></div>
  <div class="card tight">
    ${[['trophy','مكافأة الالتزام المالي','١٠٠٪ سداد في الموعد','مفتوح'],['star','تقييم ممتاز','٤.٩+ لـ ٣ شهور','مفتوح'],['car','١٠٠٠ رحلة','٩٤٠ من ١٠٠٠','قريب'],['shield','أسبوع بلا إلغاء','٤ أيام متتالية','قريب']].map(([i,t,s,st])=>`
      <div class="listrow"><div class="badge-ic">${ic(i,18)}</div>
        <div class="grow"><div class="t">${t}</div><div class="s">${s} <i class="ex">مثال</i></div></div>
        <span class="pill ${st==='مفتوح'?'':'gray'}">${st}</span></div>`).join('')}
  </div>
  <div class="card mt14"><div class="t">رسائل جاهزة</div>
    <div class="s mt6">وصلت · أنا في الطريق · ٥ دقايق وأكون عندك</div>
    <div class="qa mt10">${['وصلت','أنا في الطريق','٥ دقايق وأكون عندك'].map(m=>`<button data-a="toast" data-v="تم إرسال: ${m}">${m}</button>`).join('')}</div>
  </div>`, {title:'الأداء', back:true, hideTabs:true});

DRIVER.tools = () => shell('driver','tools',`
  
  <div class="card"><div class="row"><span style="color:var(--brand)">${ic('fuel',20)}</span>
      <div class="grow"><div class="t">سجل الوقود</div><div class="s">آخر تعبئة: أمس · ٤٥٠ ج.م <i class="ex">مثال</i></div></div>
      <button class="btn sm soft" data-a="toast" data-v="تم تسجيل تعبئة جديدة">تسجيل</button></div></div>
  <div class="card mt14"><div class="row"><span style="color:var(--brand)">${ic('wrench',20)}</span>
      <div class="grow"><div class="t">تنبيه صيانة</div><div class="s">فاضل ٤٨٠ كم لتغيير الزيت <i class="ex">مثال</i></div></div>
      <span class="pill warn">قريب</span></div></div>
  <div class="card mt14"><div class="t">الرسائل الجاهزة</div>
    <div class="qa mt10">${['وصلت','أنا في الطريق','٥ دقايق وأكون عندك','تم إنهاء الرحلة'].map(m=>`<button data-a="toast" data-v="تم إرسال: ${m}">${m}</button>`).join('')}</div></div>`,
  {title:'أدوات السائق', back:true, hideTabs:true});

DRIVER.community = () => shell('driver','community',`
  <div class="section-head" style="margin-top:6px"><h2>لوحة الصدارة</h2><span class="pill">الأسبوع</span></div>
  <div class="card tight">${[['١','سامي عبد الله','٦٤٠ ج.م'],['٢','محمود سعيد (أنت)','٥٤٠ ج.م'],['٣','هشام كامل','٤٩٠ ج.م'],['٤','وليد فتحي','٤١٠ ج.م']].map(([r,n,v])=>`
    <div class="listrow"><div class="avatar" style="${r==='٢'?'background:var(--brand);color:#fff':''}">${r}</div>
      <div class="grow"><div class="t">${n} <i class="ex">مثال</i></div><div class="s">أرباح الأسبوع</div></div><b class="tnum">${v}</b></div>`).join('')}</div>
  <div class="section-head mt14"><h2>التحديات</h2></div>
  <div class="card"><div class="t">١٠ رحلات النهارده <i class="ex">مثال</i></div><div class="s">مكافأة ١٠٠ ج.م</div>
    <div style="height:9px;border-radius:9px;background:var(--brand-soft);margin-top:9px;overflow:hidden"><div style="width:80%;height:100%;background:var(--brand)"></div></div></div>
  <div class="card mt14"><div class="t">٥ رحلات في ساعة الذروة</div><div class="s">مكافأة ٥٠ ج.م + أولوية في الطلبات</div>
    <button class="btn sm soft mt10" data-a="toast" data-v="تم الانضمام للتحدي">انضم</button></div>
  <div class="section-head mt14"><h2>عروض الشركاء</h2></div>
  <div class="card tight">${[['خصم ١٥٪ على تغيير الزيت','مركز خدمة معتمد'],['٥٠ ج.م على كارت البنزين','عرض الشهر']].map(([t,s])=>`
    <div class="listrow"><div class="badge-ic">${ic('gift',18)}</div><div class="grow"><div class="t">${t}</div><div class="s">${s} <i class="ex">مثال</i></div></div><span class="chev">${ic('chev',18)}</span></div>`).join('')}</div>`,
  {title:'المجتمع', back:true, hideTabs:true});

DRIVER.pricing = () => shell('driver','pricing',`
  
  <div class="card"><div class="t">إزاي بنحسب سعر الرحلة؟</div>
    <div class="s mt10">السعر = تعريفة البداية + المسافة + الوقت + معامل الذروة. كل حاجة واضحة قبل ما تقبل الطلب.</div>
    <div class="tl mt14">
      <div class="node"><div class="t">تعريفة البداية</div><div class="s">١٠ ج.م <i class="ex">مثال</i></div></div>
      <div class="node"><div class="t">المسافة</div><div class="s">٥ ج.م لكل كيلومتر <i class="ex">مثال</i></div></div>
      <div class="node"><div class="t">الوقت</div><div class="s">٠.٥ ج.م لكل دقيقة <i class="ex">مثال</i></div></div>
      <div class="node end"><div class="t">معامل الذروة</div><div class="s">من ١× لـ ١.٨× <i class="ex">مثال</i></div></div>
    </div>
  </div>
  <div class="card mt14"><div class="row"><div class="grow"><div class="t">عمولة التطبيق</div><div class="s">بتتخصم تلقائيًا من كل رحلة</div></div><b>١٥٪</b></div>
    <hr class="sep"><div class="row"><div class="grow"><div class="t">مشاركة الأرباح السنوية</div><div class="s">للكباتن اللي بتحقق أهداف الأداء</div></div><span class="pill">متاح</span></div></div>
  <div class="banner mt14">${ic('shield',16)}<div>أرقام التسعير هنا للتوضيح فقط — التسعير الحقيقي بيتحدد من إدارة WAY.</div></div>`,
  {title:'نظام التسعير', back:true, hideTabs:true});

DRIVER.inbox = () => shell('driver','inbox',`
  
  <div class="card tight">${[['طلب رحلة جديد','المعادي ← وسط البلد · ٧٥ ج.م','قبل دقيقة','car'],
    ['مكافأة تحدي','+١٠٠ ج.م في محفظتك','قبل ساعة','trophy'],
    ['تنبيه صيانة','فاضل ٤٨٠ كم لتغيير الزيت','اليوم','wrench'],
    ['تقييم جديد','سارة م. قيّمتك ٥ نجوم','أمس','star']].map(([t,b,time,i])=>`
    <div class="listrow"><div class="avatar">${ic(i,18)}</div><div class="grow"><div class="t">${t}</div><div class="s">${b} <i class="ex">مثال</i></div></div><span class="s">${time}</span></div>`).join('')}</div>`,
  {title:'الإشعارات', back:true, hideTabs:true});

/* =========== picker =========== */
function picker(){ return `<div class="app" style="padding:0"><div class="rolepick">
  <div style="background:#fff;border-radius:20px;padding:14px;width:fit-content;margin-bottom:16px"><img src="logo.png" alt="WAY" style="height:46px;display:block"></div>
  <h1>WAY</h1>
  <div class="sub">With All Yours · نسخة تجريبية للثلاث واجهات</div>
  <button class="rolecard" data-a="go" data-v="#/admin/login">
    <span class="ic" style="background:rgba(15,122,90,.25);color:#7FE3BE">${ic('shield',22)}</span>
    <span><b>المسؤول</b><span>حجز · إدارة · خريطة شاملة</span></span><span class="ar">${ic('chev',18)}</span></button>
  <button class="rolecard" data-a="go" data-v="#/member/pair">
    <span class="ic" style="background:rgba(29,111,224,.25);color:#8FC0FF">${ic('user',22)}</span>
    <span><b>العضو</b><span>دخول من غير كلمة مرور · ربط بالـ QR</span></span><span class="ar">${ic('chev',18)}</span></button>
  <button class="rolecard" data-a="go" data-v="#/driver/login">
    <span class="ic" style="background:rgba(224,72,60,.25);color:#FF9E94">${ic('car',22)}</span>
    <span><b>السواق</b><span>طلبات · أرباح · أداء</span></span><span class="ar">${ic('chev',18)}</span></button>
  <div class="card" style="background:rgba(255,255,255,.06);box-shadow:none;border:1px solid rgba(255,255,255,.1);margin-top:14px">
    <div style="font-size:11.5px;color:#CFE6DA;font-weight:700;line-height:1.7">جرّب التلات واجهات: المسؤول بيدخل بكلمة مرور أو بصمة، العضو بيربط جهازه بكود QR من غير كلمة مرور، والسواق بيستلم طلبات ويقبلها.</div>
  </div>
  <a href="way.apk" download style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:16px;padding:13px;border-radius:16px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#EAF5EE;font-weight:800;font-size:13px">${ic('doc',18)} نزّل تطبيق أندرويد (APK)</a>
  <div style="color:#5C7E70;font-size:10.5px;margin-top:auto;padding-top:16px;text-align:center">نموذج تجريبي — كل الأسماء والأرقام والأسعار مثال، مفيش خدمة حقيقية شغالة.</div>
</div></div>`; }

/* =========== actions =========== */
let countTimer = null;
function stopTimer(){ if(countTimer){ clearInterval(countTimer); countTimer=null; } }

const ACT = {
  go:(v)=>{ go(v); },
  back:()=>history.back(),
  toast:(v)=>toast(v),
  closeSheet:()=>closeSheet(),
  adminLogin:()=>{ S.adminAuthed=true; go('#/admin/dashboard'); toast('تم الدخول (محاكاة)'); },
  driverLogin:()=>{ S.driverAuthed=true; go('#/driver/home'); toast('أول دخول — المفروض تغيّر كلمة المرور'); },
  biometric:(v)=>{ if(v==='admin'){S.adminAuthed=true;go('#/admin/dashboard');} else {S.driverAuthed=true;go('#/driver/home');} toast('دخول سريع بالبصمة (محاكاة)'); },
  logout:(v)=>{ if(v==='admin')S.adminAuthed=false; if(v==='driver')S.driverAuthed=false; if(v==='member')S.memberPaired=false; go('#/'); },
  draft:(k,v)=>{ S.draft[k]=v; if(S.sheet) renderSheet(); else render(); },
  cycleRepeat:()=>{ const arr=['بدون تكرار','كل يوم','كل أسبوع','أيام محددة']; S.draft.repeat=arr[(arr.indexOf(S.draft.repeat)+1)%arr.length]; render(); },
  bookTrip:()=>{ S.draft.from=document.getElementById('f-from')?.value||'المعادي'; S.draft.to=document.getElementById('f-to')?.value||'وسط البلد';
    S.draft.notes=document.getElementById('f-notes')?.value||'';
    toast('تم الحجز — الرحلة اتضافت لرحلات اليوم'); go('#/admin/trips'); },
  aiTry:(v)=>{ S.aiTyped=v; render(); },
  aiRun:()=>{ const t=(document.getElementById('ai-input')?.value||S.aiTyped||'').trim(); if(!t){ toast('اكتب أو قول طلبك الأول'); return; }
    const p = parseArabic(t); S.draft.from=p.from; S.draft.to=p.to; S.draft.type=p.type; S.draft.repeat=p.repeat;
    toast('عبقري الرحلات فهم طلبك وملا الحجز'); go('#/admin/book'); },
  voice:()=>{ const demo='مشوار بكرة ٨ الصبح من المعادي لمطار القاهرة'; S.aiTyped=demo; toast('تم التقاط الصوت: '+demo); render(); },
  sub:(v)=>{ S.sub=v; render(); },
  sendMsg:()=>{ const el=document.getElementById('msgIn'); const t=el&&el.value.trim(); if(!t) { toast('اكتب رسالة الأول'); return; } S.chat.push({from:'me',text:t,t:'الآن'}); render(); const sc=document.getElementById('scroll'); if(sc) sc.scrollTop=sc.scrollHeight; setTimeout(()=>{ const i=document.getElementById('msgIn'); if(i) i.focus(); },50); },
  sendQuick:(v)=>{ S.chat.push({from:'me',text:v,t:'الآن'}); render(); const sc=document.getElementById('scroll'); if(sc) sc.scrollTop=sc.scrollHeight; },
  tab2:(v)=>{ S.tab2=v; render(); },
  mtab:(v)=>{ S.mtab=v; render(); },
  newKind:(v)=>{ S.newKind=v; render(); },
  grid:(v)=>toast(v+' (محاكاة)'),
  pairNow:(v)=>{ S.memberPaired=true; go('#/member/home'); toast(v==='qr'?'تم مسح الكود وربط الجهاز':'تم لصق رابط الدعوة وربط الجهاز'); },
  memberTab:(v)=>{ S.memberTab=v; render(); },
  openRequest:()=>openSheet(sheetRequest),
  submitRequest:()=>{ closeSheet(); toast('تم إرسال الطلب — المسؤول هيراجعه'); },
  openConfirm:()=>openSheet(sheetConfirm),
  confirmTrip:()=>{ closeSheet(); toast('تم تأكيد الرحلة'); },
  openTripOpts:()=>openSheet(sheetTripOpts),
  openSos:()=>openSheet(sheetSos),
  sendSos:()=>{ closeSheet(); toast('تم إرسال تنبيه SOS لخدمة العملاء والمسؤول'); },
  openChat:()=>{ go('#/member/chat'); },
  dstate:(v)=>{ S.driverState=v; if(v==='req'){ S.count=30; stopTimer(); countTimer=setInterval(()=>{ S.count--; const el=document.querySelector('.countdown'); if(el) el.textContent=S.count; if(S.count<=0){ stopTimer(); toast('انتهى الوقت — تم رفض الطلب تلقائيًا'); S.driverState='online'; render(); } },1000); } else stopTimer(); render(); },
  acceptTrip:()=>{ stopTimer(); S.driverState='trip'; render(); toast('تم قبول الطلب — الرحلة بدأت'); },
  rejectTrip:()=>{ stopTimer(); S.driverState='online'; render(); toast('تم رفض الطلب'); },
  cashout:()=>toast('طلب سحب فوري — بيوصل على المحفظة خلال دقايق (محاكاة)')
};

function parseArabic(t){
  const p={from:'المعادي، القاهرة',to:'وسط البلد، القاهرة',type:'الآن',repeat:'بدون تكرار'};
  const routes=[['المعادي','مطار القاهرة'],['المكتب','البيت'],['المعادي','المدرسة'],['مدينة نصر','وسط البلد']];
  for(const [a,b] of routes){ if(t.includes(a)&&t.includes(b)){ p.from=a;p.to=b;break; } }
  if(/بكرة|غدا|غدًا|الصبح|صباح|مساء|النهارده|اليوم/.test(t)) p.type='مجدول';
  if(/كل يوم|يومي/.test(t)) p.repeat='كل يوم';
  else if(/كل أحد|كل أسبوع|أسبوعي/.test(t)) p.repeat='كل أسبوع';
  return p;
}

/* =========== router =========== */
function render(){
  const {role, view} = parseHash();
  const root = document.getElementById('root');
  let html='', r=role;
  if(!role) { html = picker(); r='admin'; }
  else if(role==='admin'){
    if(!S.adminAuthed && !['login','signup'].includes(view)) { location.replace('#/admin/login'); return; }
    html = (ADMIN[view]||ADMIN.dashboard)();
  } else if(role==='member'){
    if(!S.memberPaired && view!=='pair'){ location.replace('#/member/pair'); return; }
    html = (MEMBER[view]||MEMBER.home)();
  } else if(role==='driver'){
    if(!S.driverAuthed && !['login','register'].includes(view)) { location.replace('#/driver/login'); return; }
    html = (DRIVER[view]||DRIVER.home)();
  } else { html = picker(); r='admin'; }
  document.documentElement.setAttribute('data-role', r);
  root.innerHTML = html;
  renderSheet();
  const sc = document.getElementById('scroll'); if(sc) sc.scrollTop = 0;
}
document.addEventListener('click', (e)=>{
  const el = e.target.closest('[data-a]');
  if(!el) return;
  const a = el.dataset.a, v = el.dataset.v, k = el.dataset.k;
  if(!ACT[a]) { toast(a); return; }
  e.preventDefault();
  if(a==='draft') ACT.draft(k, v); else ACT[a](v);
});
const qp = new URLSearchParams(location.search);
if(qp.get('as')==='admin') S.adminAuthed = true;
if(qp.get('as')==='member') S.memberPaired = true;
if(qp.get('as')==='driver') S.driverAuthed = true;
window.addEventListener('hashchange', render);
window.addEventListener('load', render);
render();
