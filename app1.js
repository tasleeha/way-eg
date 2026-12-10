/* WAY prototype — shared core + admin interface */
const IC = {
  back:'<path d="M15 5 8 12l7 7"/>', bell:'<path d="M6.4 9.6a5.6 5.6 0 1 1 11.2 0c0 3.6 1.4 5 1.4 5H5s1.4-1.4 1.4-5Z"/><path d="M10 17.6a2 2 0 0 0 4 0"/>',
  map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>', plus:'<path d="M12 5v14M5 12h14"/>',
  home:'<path d="M4 10.6 12 4l8 6.6V19a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 19z"/>',
  list:'<rect x="4.4" y="3.8" width="15.2" height="16.4" rx="2.6"/><path d="M8.2 8.6h7.6M8.2 12.4h7.6M8.2 16.2h4.4"/>',
  wallet:'<rect x="3.2" y="6.4" width="17.6" height="12" rx="3"/><path d="M3.2 10.4h17.6"/><circle cx="16.6" cy="14.4" r="1.2"/>',
  user:'<circle cx="12" cy="8.4" r="3.4"/><path d="M5.4 20c0-3.3 2.9-5.8 6.6-5.8s6.6 2.5 6.6 5.8"/>',
  car:'<path d="M4 15.5h16M5.5 15.5v2.2M18.5 15.5v2.2"/><path d="M3.6 15.5v-3l2-4.2A2 2 0 0 1 7.4 7h9.2a2 2 0 0 1 1.8 1.3l2 4.2v3"/><circle cx="7.4" cy="15.6" r="1.5"/><circle cx="16.6" cy="15.6" r="1.5"/>',
  pin:'<path d="M12 21s6.4-6 6.4-10.4A6.4 6.4 0 0 0 5.6 10.6C5.6 15 12 21 12 21Z"/><circle cx="12" cy="10.4" r="2.3"/>',
  search:'<circle cx="11" cy="11" r="6.2"/><path d="M15.6 15.6 20 20"/>', mic:'<rect x="9.4" y="3.6" width="5.2" height="9" rx="2.6"/><path d="M6.6 11.4a5.4 5.4 0 0 0 10.8 0M12 17v3"/>',
  star:'<path d="m12 3.6 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
  shield:'<path d="M12 3.2 19 6v5.4c0 4.2-2.9 7.5-7 9.4-4.1-1.9-7-5.2-7-9.4V6z"/><path d="m9 12 2.2 2.2 4-4"/>',
  chat:'<path d="M20.4 12.2c0 4-3.8 7.2-8.4 7.2-1 0-2-.2-2.9-.5L4 20.4l1.5-4.1A6.8 6.8 0 0 1 3.6 12c0-4 3.8-7.2 8.4-7.2s8.4 3.2 8.4 7.4Z"/>',
  sos:'<path d="M12 3.2 21 19.4H3z"/><path d="M12 9.6v4.2M12 16.6h.01"/>', check:'<path d="M4.6 12.4 9.4 17 19.4 7"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>', chev:'<path d="M9.5 6 15.5 12l-6 6"/>',
  clock:'<circle cx="12" cy="12" r="8.2"/><path d="M12 7.6V12l3 1.8"/>',
  calendar:'<rect x="3.6" y="5.4" width="16.8" height="15" rx="2.6"/><path d="M3.6 10h16.8M8 3.4v3.6M16 3.4v3.6"/>',
  spark:'<path d="M12 3.4l1.9 5.1 5.1 1.9-5.1 1.9L12 17.4l-1.9-5.1L5 10.4l5.1-1.9z"/><path d="M18.6 16.4l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z"/>',
  doc:'<path d="M6.4 3.6h7.4l4 4v12.8H6.4z"/><path d="M13.6 3.6v4.2h4.2M9 12h6M9 15.4h6"/>',
  chart:'<path d="M4 19.4V4.6M4 19.4h16"/><rect x="7" y="11" width="3" height="6"/><rect x="12" y="7.6" width="3" height="9.4"/><rect x="17" y="13" width="3" height="4"/>',
  gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M4.2 12H1.8M22.2 12h-2.4M6.4 6.4 4.7 4.7M19.3 19.3l-1.7-1.7M17.6 6.4l1.7-1.7M4.7 19.3l1.7-1.7"/>',
  logout:'<path d="M14.4 4.6H6.6A1.6 1.6 0 0 0 5 6.2v11.6a1.6 1.6 0 0 0 1.6 1.6h7.8"/><path d="M15.6 8.4 19.4 12l-3.8 3.6M10 12h9.2"/>',
  phone:'<path d="M7.4 3.8h3l1.4 3.6-2 1.4a10 10 0 0 0 5.4 5.4l1.4-2 3.6 1.4v3a2 2 0 0 1-2.2 2A15.4 15.4 0 0 1 5.4 6a2 2 0 0 1 2-2.2Z"/>',
  share:'<circle cx="17.4" cy="6" r="2.6"/><circle cx="6.6" cy="12" r="2.6"/><circle cx="17.4" cy="18" r="2.6"/><path d="M8.9 10.7 15 7.3M8.9 13.3 15 16.7"/>',
  qr:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"/>',
  route:'<circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="6" r="2.4"/><path d="M8.4 18h5.2a3.4 3.4 0 0 0 0-6.8H10a3.4 3.4 0 0 1 0-6.8h5.6"/>',
  card:'<rect x="3" y="5.4" width="18" height="13.2" rx="2.6"/><path d="M3 9.8h18M6.6 14.6h4"/>',
  gift:'<rect x="3.6" y="8.4" width="16.8" height="4" rx="1"/><path d="M5.2 12.4h13.6v7.2H5.2zM12 8.4v11.2"/><path d="M12 8.4C10.4 5.6 8.6 4 7.4 5s-.4 3.4 4.6 3.4ZM12 8.4c1.6-2.8 3.4-4.4 4.6-3.4s.4 3.4-4.6 3.4Z"/>',
  trophy:'<path d="M8 4.4h8v4.2a4 4 0 0 1-8 0z"/><path d="M8 5.4H5.4v1.4a3 3 0 0 0 3 3M16 5.4h2.6v1.4a3 3 0 0 1-3 3M12 12.6v3.6M8.6 19.6h6.8l-.8-3.4H9.4z"/>',
  fuel:'<path d="M6 20V5.4A1.6 1.6 0 0 1 7.6 3.8h5A1.6 1.6 0 0 1 14.2 5.4V20M5 20h10.2M6 9.6h8.2"/><path d="M16.4 8.6 18.6 11v6.2a1.4 1.4 0 0 1-2.8 0v-2"/>',
  wrench:'<path d="M14.6 4.2a3.8 3.8 0 0 0 5 5L10.6 18a2.3 2.3 0 1 1-3.3-3.3z"/>',
  moon:'<path d="M20 14.4A8.4 8.4 0 0 1 9.6 4 8.6 8.6 0 1 0 20 14.4Z"/>',
  eye:'<path d="M2.8 12S6.4 5.6 12 5.6 21.2 12 21.2 12 17.6 18.4 12 18.4 2.8 12 2.8 12Z"/><circle cx="12" cy="12" r="3"/>'
};
const ic = (n, s=20, sw=1.8) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${IC[n]||''}</svg>`;
const MARK = (h=48) => `<img src="logo.png" alt="WAY" style="height:${h}px;width:auto;display:block">`;
const LOGO = (h=40, plate=false) => plate
  ? `<span class="logo-plate"><img src="logo.png" alt="WAY" style="height:${h}px;display:block"></span>`
  : `<img src="logo.png" alt="WAY" style="height:${h}px;width:auto;display:block">`;

/* ---------- state & data (all sample) ---------- */
const S = {
  role:'', adminAuthed:false, memberPaired:false, driverAuthed:false,
  sheet:null, tab:'home', sub:'upcoming', toastT:null, count:30, aiTyped:'',
  draft:{who:'أنا',from:'',to:'',type:'الآن',repeat:'بدون تكرار',notes:''},
  driverState:'online', chatWith:'admin',
  trips:[
    {id:'T-1042',who:'أنا',from:'المعادي، القاهرة',to:'وسط البلد، القاهرة',when:'اليوم ٥:٣٠ م',status:'up',driver:'كابتن محمود س.',price:'٧٥ ج.م',rating:null},
    {id:'T-1041',who:'مجموعة المبيعات',from:'مدينة نصر',to:'مطار القاهرة',when:'اليوم ٧:٠٠ ص',status:'up',driver:'كابتن سامي ع.',price:'٢١٠ ج.م',rating:null},
    {id:'T-1039',who:'أنا',from:'المعادي',to:'الشيخ زايد',when:'أمس ٦:١٥ م',status:'past',driver:'كابتن هشام ك.',price:'١٤٠ ج.م',rating:'٤.٨'},
    {id:'T-1036',who:'فرد: سارة م.',from:'المهندسين',to:'جامعة القاهرة',when:'أمس ٨:٠٠ ص',status:'past',driver:'كابتن وليد ف.',price:'٦٥ ج.م',rating:'٥.٠'},
    {id:'T-1034',who:'أنا',from:'وسط البلد',to:'المعادي',when:'الأحد ٩:٤٠ م',status:'past',driver:'كابتن محمود س.',price:'٨٠ ج.م',rating:'٤.٦'}
  ],
  pending:[
    {id:'R-88',kind:'طلب جديد',who:'سارة م.',text:'مشوار بكرة ٨:٠٠ ص — المعادي ← التجمع',time:'قبل ٤ دقايق'},
    {id:'R-87',kind:'تعديل',who:'مجموعة المبيعات',text:'تغيير ميعاد الرحلة من ٧:٠٠ لـ ٧:٣٠ ص',time:'قبل ٢٢ دقيقة'},
    {id:'R-86',kind:'إلغاء',who:'أنا',text:'إلغاء رحلة الشيخ زايد',time:'قبل ساعة'}
  ],
  drivers:[
    {n:'محمود سعيد',r:'٤.٩',trips:'٤٢٠',badge:'التزام مالي',st:'متصل'},
    {n:'سامي عبد الله',r:'٤.٧',trips:'٣١٢',badge:'١٠٠ رحلة',st:'في رحلة'},
    {n:'هشام كامل',r:'٤.٨',trips:'٢٨٧',badge:'تقييم ممتاز',st:'غير متصل'},
    {n:'وليد فتحي',r:'٤.٦',trips:'١٩٨',badge:'أسبوع بلا إلغاء',st:'متصل'}
  ],
  members:[
    {n:'سارة محمد',t:'فرد',trips:'٢٤',st:'نشط'},
    {n:'مجموعة المبيعات',t:'مجموعة · ٦ أفراد',trips:'١٣٠',st:'نشط'},
    {n:'كريم عادل',t:'فرد',trips:'١٢',st:'قيد المراجعة'}
  ],
  places:[
    {n:'البيت',a:'المعادي، شارع ٩',used:'٣٢'},
    {n:'المكتب',a:'وسط البلد، شارع طلعت حرب',used:'٢٨'},
    {n:'المدرسة',a:'مدينة نصر، عباس العقاد',used:'١٩'}
  ],
  notes:[
    {t:'تنبيه رحلة',b:'رحلتك اليوم ٥:٣٠ م — كابتن محمود في الطريق',time:'قبل ١٠ دقايق',ic:'car'},
    {t:'مالي',b:'تم خصم ٧٥ ج.م من محفظتك لرحلة أمس',time:'أمس',ic:'wallet'},
    {t:'طوارئ SOS',b:'عضو: سارة م. ضغطت زر الطوارئ أثناء رحلة',time:'أمس',ic:'sos'},
    {t:'تقرير أسبوعي',b:'ملخص أسبوعك جاهز: ١٢ رحلة و٤٢٠ ج.م',time:'الأحد',ic:'chart'}
  ],
  tx:[
    {t:'رحلة T-1039',d:'أمس',v:'-٧٥ ج.م',k:'out'},
    {t:'شحن محفظة (فيزا)',d:'الأحد',v:'+٥٠٠ ج.م',k:'in'},
    {t:'رحلة T-1034',d:'الأحد',v:'-٨٠ ج.م',k:'out'},
    {t:'مكافأة إحالة',d:'السبت',v:'+٥٠ ج.م',k:'in'}
  ],
  weekly:[
    {d:'السبت',t:'٨:٠٠ ص',r:'المعادي ← جامعة القاهرة',s:'مؤكد'},
    {d:'الأحد',t:'٧:٣٠ ص',r:'مدينة نصر ← وسط البلد',s:'مؤكد'},
    {d:'الاثنين',t:'٥:٣٠ م',r:'وسط البلد ← المعادي',s:'بانتظار التأكيد'},
    {d:'الأربعاء',t:'٩:٠٠ ص',r:'المعادي ← مطار القاهرة',s:'مؤكد'}
  ],
  chat:[
    {from:'them',text:'مساء الخير، رحلة بكرة ٨:٠٠ ص من المعادي لسه مأكدة؟',t:'٩:١٢ م'},
    {from:'me',text:'أكيد، الكابتن محمود هيكون عندك ٧:٥٠.',t:'٩:١٤ م'},
    {from:'them',text:'تمام، شكرًا 🙏',t:'٩:١٥ م'}
  ]
};

/* ---------- router ---------- */
const ROUTES = {};
function go(path){ location.hash = path; }
function parseHash(){
  const h = (location.hash||'#/').replace(/^#\/?/,'');
  const parts = h.split('/').filter(Boolean);
  return { role: parts[0]||'', view: parts[1]||'' };
}
function toast(msg){
  const el = document.createElement('div');
  el.className='toast'; el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(()=>el.remove(), 2200);
}
function openSheet(src){ S.sheet = (typeof src==='function')? src : (()=>src); renderSheet(); }
function closeSheet(){ S.sheet = null; renderSheet(); }
function renderSheet(){
  const old = document.getElementById('sheet');
  if(old) old.remove();
  if(!S.sheet) return;
  const w = document.createElement('div');
  w.id='sheet'; w.className='sheet-wrap';
  w.innerHTML = `<div class="sheet"><div class="grab"></div>${S.sheet()}</div>`;
  w.onclick = (e)=>{ if(e.target===w) closeSheet(); };
  document.body.appendChild(w);
}

/* ---------- app shell ---------- */
const TABS = {
  admin:[['dashboard','الرئيسية','home'],['trips','الرحلات','list'],['wallet','المحفظة','wallet'],['profile','حسابي','user']],
  member:[['home','رحلاتي','car'],['history','السجل','list'],['wallet','المحفظة','wallet'],['profile','حسابي','user']],
  driver:[['home','الرئيسية','home'],['trips','رحلاتي','list'],['wallet','الأرباح','wallet'],['profile','حسابي','user']]
};
function shell(role, view, inner, opts={}){
  const tabs = TABS[role]||[];
  const activeTab = opts.tab || view;
  const nav = tabs.map(([v,l,i])=>`<button data-a="go" data-v="#/${role}/${v}" class="${activeTab===v?'on':''}">${ic(i,21)}<span>${l}</span></button>`).join('');
  const top = opts.noTop ? '' : `<div class="appbar">${opts.back?`<button class="iconbtn plain" data-a="back">${ic('back',22)}</button>`:''}
      <h1>${opts.title||''}</h1>
      ${opts.actions||''}</div>`;
  return `<div class="app">${top}<div class="content ${opts.nopad?'nopad':''}" id="scroll">${inner}</div>
    ${opts.hideTabs?'':`<div class="tabbar">${nav}</div>`}</div>`;
}
function mapSvg(color='var(--brand)'){
  return `<svg viewBox="0 0 360 150" preserveAspectRatio="none">
    <path d="M-10 110 C60 110 70 40 130 40 S230 100 280 70 S340 20 380 34" fill="none" stroke="rgba(0,0,0,.06)" stroke-width="16"/>
    <path d="M-10 110 C60 110 70 40 130 40 S230 100 280 70 S340 20 380 34" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="8 8"/>
    <circle cx="130" cy="40" r="6" fill="#fff" stroke="${color}" stroke-width="3"/>
    <circle cx="280" cy="70" r="7" fill="${color}"/>
  </svg>`;
}

/* =========== ADMIN =========== */
const ADMIN = {};

const BACKLINK = `<button class="backlink" data-a="go" data-v="#/">${ic('back',18)} كل الواجهات</button>`;
ADMIN.login = () => `<div class="app" style="padding:0">
  <div class="rolepick" style="justify-content:center;min-height:100vh">${BACKLINK}
    <div style="margin-bottom:14px">${MARK(44)}</div>
    <h1>WAY</h1><div class="sub">واجهة المسؤول — دخول آمن</div>
    <div class="field" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.16)">
      <label style="color:#9FBDB0">البريد الإلكتروني أو رقم الهاتف</label>
      <input value="admin@way.app" style="color:#fff">
    </div>
    <div class="field" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.16)">
      <label style="color:#9FBDB0">كلمة المرور</label>
      <input type="password" value="demo1234" style="color:#fff">
    </div>
    <button class="btn mt14" data-a="adminLogin">دخول</button>
    <button class="btn ghost mt10" data-a="biometric" data-v="admin" style="background:rgba(255,255,255,.1);color:#fff;box-shadow:none">${ic('shield',18)} دخول سريع بالبصمة / الوجه</button>
    <button class="link mt14" data-a="go" data-v="#/admin/signup" style="color:#9FBDB0">إنشاء حساب جديد للمسؤول</button>
    <div style="color:#5C7E70;font-size:10.5px;margin-top:22px">نسخة تجريبية · كل البيانات مثال</div>
  </div></div>`;

ADMIN.signup = () => shell('admin','signup',`
  <div class="section-head" style="margin-top:6px"><h2>إنشاء حساب مسؤول</h2><span class="pill gray">خطوة ١ من ٣</span></div>
  <div class="card">
    <div class="field"><label>الاسم الكامل</label><input placeholder="مثال: أحمد سالم" value="أحمد سالم"></div>
    <div class="field"><label>البريد الإلكتروني</label><input value="admin@way.app"></div>
    <div class="field"><label>رقم الهاتف</label><input value="0100 000 0000" inputmode="tel"></div>
    <div class="field"><label>كلمة المرور</label><input type="password" value="demo1234"></div>
  </div>
  <div class="banner mt14">${ic('shield',16)}<div>التحقق برقم الهاتف والهوية القومية مطلوب لتفعيل الحساب — هنا محاكاة فقط.</div></div>
  <button class="btn mt14" data-a="toast" data-v="تم إرسال كود التحقق (محاكاة)">إرسال كود التحقق</button>
  <div class="field sel mt10" data-a="toast" data-v="التحقق من الهوية القومية (محاكاة)"><div><label>الهوية القومية</label><b>لم تُرفع بعد</b></div><span class="chev">${ic('chev',18)}</span></div>
  <button class="btn soft mt14" data-a="go" data-v="#/admin/dashboard">متابعة إلى الرئيسية</button>`, {title:'إنشاء حساب', back:true, hideTabs:true});

ADMIN.dashboard = () => shell('admin','dashboard',`
  <div class="row" style="margin:2px 0 12px">
    <div class="grow"><div class="big">أهلاً، أحمد</div><div class="s">عندك <b>٣</b> طلبات محتاجة قرار <i class="ex">مثال</i></div></div>
    <div class="iconbtn">${ic('bell',20)}<span class="dot"></span></div>
    <div class="iconbtn" data-a="go" data-v="#/admin/goe">${ic('eye',20)}</div>
  </div>
  <button class="btn" data-a="go" data-v="#/admin/ai" style="background:linear-gradient(100deg,#0F7A5A,#12A176)">${ic('spark',18)} عبقري الرحلات (AI)</button>

  <div class="grid3 mt14">
    <div class="kpi"><b>٦</b><span>رحلات اليوم <i class="ex">مثال</i></span></div>
    <div class="kpi"><b>٣</b><span>طلبات معلقة</span></div>
    <div class="kpi"><b>٤</b><span>كباتن متصلين</span></div>
  </div>

  <div class="section">
    <div class="section-head"><h2>طلبات معلقة</h2><span class="more" data-a="go" data-v="#/admin/inbox">الكل</span></div>
    <div class="card tight">${S.pending.map(p=>`
      <div class="listrow"><div class="avatar">${p.who.slice(0,1)}</div>
        <div class="grow"><div class="t">${p.kind} · ${p.who}</div><div class="s">${p.text}</div></div>
        <span class="pill warn">${p.time}</span></div>`).join('')}
    </div>
  </div>

  <div class="section">
    <div class="section-head"><h2>تتبع مباشر</h2><span class="more" data-a="go" data-v="#/admin/goe">الخريطة</span></div>
    <div class="mapbox">${mapSvg()}
      <span class="mapchip" style="top:10px;inset-inline-start:10px">٣ رحلات نشطة الآن <i class="ex">مثال</i></span>
      <span class="mapchip" style="bottom:10px;inset-inline-end:10px">كابتن محمود · ٤ دقايق</span>
    </div>
  </div>

  <button class="btn mt14" data-a="go" data-v="#/admin/book">${ic('plus',18,2.2)} حجز رحلة جديدة</button>

  <div class="section">
    <div class="section-head"><h2>رحلات اليوم</h2><span class="more" data-a="go" data-v="#/admin/trips">كل الرحلات</span></div>
    ${S.trips.filter(t=>t.status==='up').map(t=>`
      <div class="tripcard" style="margin-bottom:10px">
        <div class="row"><span class="pill up">قادمة</span><div class="grow"></div><span class="s">${t.when}</span></div>
        <div class="tl mt10">
          <div class="node"><div class="t">${t.from}</div><div class="s">الانطلاق</div></div>
          <div class="node end"><div class="t">${t.to}</div><div class="s">الوجهة</div></div>
        </div>
        <hr class="sep">
        <div class="row"><div class="avatar">${t.driver.slice(6,7)}</div>
          <div class="grow"><div class="t">${t.driver} <i class="ex">مثال</i></div><div class="s">${t.who} · ${t.price}</div></div>
          <button class="btn sm soft" data-a="toast" data-v="تم فتح تفاصيل الرحلة">تفاصيل</button></div>
      </div>`).join('')}
  </div>
  `, {title:'لوحة المسؤول'});

ADMIN.book = () => shell('admin','book',`
  
  <div class="card">
    <div class="s">الراكب</div>
    <div class="seg mt6">${['أنا','فرد','مجموعة'].map(w=>`<button class="${S.draft.who===w?'on':''}" data-a="draft" data-k="who" data-v="${w}">${w}</button>`).join('')}</div>
    <div class="field"><label>الانطلاق</label><input id="f-from" placeholder="مثال: المعادي، شارع ٩" value="${S.draft.from}"></div>
    <div class="field"><label>الوجهة</label><input id="f-to" placeholder="مثال: وسط البلد، التحرير" value="${S.draft.to}"></div>
    <div class="s mt14">نوع الحجز</div>
    <div class="seg mt6">${['الآن','مجدول'].map(w=>`<button class="${S.draft.type===w?'on':''}" data-a="draft" data-k="type" data-v="${w}">${w}</button>`).join('')}</div>
    <div class="field sel mt10" data-a="cycleRepeat"><div><label>تكرار الرحلة</label><b>${S.draft.repeat}</b></div><span class="chev">${ic('calendar',18)}</span></div>
    <div class="field"><label>ملاحظات للسائق (اختياري)</label><textarea id="f-notes" placeholder="مثال: معايا شنطتين">${S.draft.notes}</textarea></div>
  </div>
  <div class="banner mt14">${ic('spark',16)}<div>عايز تحجز بالكلام؟ استخدم <b>عبقري الرحلات</b> وهيملا الشاشة لوحده.</div></div>
  <button class="btn mt14" data-a="bookTrip">تأكيد الحجز</button>
  <button class="btn ghost mt10" data-a="go" data-v="#/admin/ai">${ic('spark',18)} افتح عبقري الرحلات</button>`,
  {title:'حجز رحلة', back:true, hideTabs:true});

ADMIN.ai = () => shell('admin','ai',`
  <div class="s" style="margin:6px 2px 10px">اكتب أو اتكلم، وهو يملا شاشة الحجز لوحده.</div>
  <div class="card center">
    <div class="voice ${S.aiTyped?'':'pulse'}" data-a="voice">${ic('mic',30,1.8)}</div>
    <div class="s mt10">اضغط وتكلم أو اكتب طلبك</div>
    <div class="bars mt10">${'<i></i>'.repeat(7)}</div>
  </div>
  <div class="field mt14"><label>طلبك</label><textarea id="ai-input" placeholder="مثال: احجزلي مشوار بكرة ٨ الصبح من المعادي لمطار القاهرة">${S.aiTyped}</textarea></div>
  <div class="qa mt10">
    ${['مشوار بكرة ٨ الصبح من المعادي للمطار','رحلة النهارده ٦ ونص من المكتب للبيت','مشوار كل أحد ٧ الصبح للمدرسة'].map(q=>`<button data-a="aiTry" data-v="${q}">${q}</button>`).join('')}
  </div>
  <button class="btn mt14" data-a="aiRun">${ic('spark',18)} حلّل الطلب</button>
  <div class="banner mt14">${ic('shield',16)}<div>التحليل محاكاة على الجهاز. في النسخة الحقيقية ده بيتوصل بموديل ذكاء اصطناعي على السيرفر.</div></div>`,
  {title:'عبقري الرحلات', back:true, hideTabs:true});

ADMIN.trips = () => {
  const up = S.trips.filter(t=>t.status==='up'), past = S.trips.filter(t=>t.status==='past');
  const mine = (S.tab2||'mine')==='mine';
  const list = (S.sub==='upcoming'?up:past).filter(t=>mine? t.who==='أنا' : true);
  return shell('admin','trips',`
    <div class="row" style="margin:2px 0 10px"><span class="s grow">تابع رحلات اليوم والأسابيع الجاية</span>
      <button class="iconbtn" data-a="go" data-v="#/admin/weekly">${ic('calendar',19)}</button></div>
    <div class="seg">${['mine','all'].map(t=>`<button class="${(S.tab2||'mine')===t?'on':''}" data-a="tab2" data-v="${t}">${t==='mine'?'رحلاتي':'رحلات الأفراد'}</button>`).join('')}</div>
    <div class="seg mt10">${['upcoming','past'].map(t=>`<button class="${S.sub===t?'on':''}" data-a="sub" data-v="${t}">${t==='upcoming'?'قادمة (الأقرب)':'سابقة (بالتقييم)'}</button>`).join('')}</div>
    <div class="section">${list.map(t=>`
      <div class="tripcard" style="margin-bottom:10px">
        <div class="row"><span class="pill ${t.status==='up'?'up':'past'}">${t.status==='up'?'قادمة':'سابقة'}</span>
          <div class="grow"></div><span class="s">${t.when}</span></div>
        <div class="t mt10">${t.from} <span class="muted">←</span> ${t.to}</div>
        <div class="s">${t.who} · ${t.price} <i class="ex">مثال</i></div>
        <hr class="sep">
        <div class="row"><div class="avatar">${t.driver.slice(6,7)}</div>
          <div class="grow"><div class="t">${t.driver}</div><div class="s">${t.status==='past'?`تقييم العضو: ${t.rating} ${ic('star',11)}`:'الكابتن في الطريق'}</div></div>
          ${t.status==='up'?`<button class="btn sm soft" data-a="toast" data-v="تم فتح التتبع المباشر">تتبع</button>`:`<button class="btn sm ghost" data-a="toast" data-v="تم فتح تفاصيل الرحلة السابقة">التفاصيل</button>`}</div>
      </div>`).join('')}</div>`, {title:'الرحلات', tab:'trips'});
};

ADMIN.weekly = () => shell('admin','weekly',`
  
  <div class="card tight">${S.weekly.map(w=>`
    <div class="listrow"><div class="avatar" style="background:var(--up-soft);color:var(--up)">${ic('calendar',18)}</div>
      <div class="grow"><div class="t">${w.d} · ${w.t}</div><div class="s">${w.r} <i class="ex">مثال</i></div></div>
      <span class="pill ${w.s==='مؤكد'?'':'warn'}">${w.s}</span></div>`).join('')}
  </div>
  <button class="btn mt14" data-a="toast" data-v="تم تأكيد الجدول الأسبوعي">تأكيد الجدول</button>
  <div class="banner mt14">${ic('bell',16)}<div>تنبيه المراجعة الأسبوعية بيوصل كل يوم أحد، وبيوديك على الشاشة دي لتأكيد رحلات الأسبوع.</div></div>`,
  {title:'الجدول الأسبوعي', back:true, hideTabs:true});
