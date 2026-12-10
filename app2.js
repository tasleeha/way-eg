/* WAY prototype — admin (rest) + member interface */

ADMIN.manage = () => {
  const t = S.mtab || 'drivers';
  const body = t==='drivers' ? `<div class="card tight">${S.drivers.map(d=>`
      <div class="listrow"><div class="avatar">${d.n.slice(0,1)}</div>
        <div class="grow"><div class="t">${d.n} <i class="ex">مثال</i></div>
          <div class="s">${d.trips} رحلة · ${ic('star',10)} ${d.r} · ${d.badge}</div></div>
        <span class="pill ${d.st==='متصل'?'':'gray'}">${d.st}</span></div>`).join('')}</div>
      <button class="btn soft mt14" data-a="toast" data-v="إضافة كابتن — تحتاج مراجعة مستندات">إضافة كابتن جديد</button>`
    : t==='members' ? `<div class="card tight">${S.members.map(m=>`
      <div class="listrow"><div class="avatar">${m.n.slice(0,1)}</div>
        <div class="grow"><div class="t">${m.n} <i class="ex">مثال</i></div><div class="s">${m.t} · ${m.trips} رحلة</div></div>
        <span class="pill ${m.st==='نشط'?'':'warn'}">${m.st}</span></div>`).join('')}</div>
      <button class="btn soft mt14" data-a="go" data-v="#/admin/addmember">إضافة عضو / مجموعة</button>`
    : `<div class="card tight">${S.places.map(p=>`
      <div class="listrow"><div class="avatar" style="background:var(--up-soft);color:var(--up)">${ic('pin',18)}</div>
        <div class="grow"><div class="t">${p.n}</div><div class="s">${p.a} <i class="ex">مثال</i></div></div>
        <span class="pill gray">${p.used} مرة</span></div>`).join('')}</div>
      <button class="btn soft mt14" data-a="toast" data-v="إضافة موقع محفوظ">إضافة موقع محفوظ</button>`;
  return shell('admin','manage',`
    
    <div class="seg">${[['drivers','السواقين'],['members','الأفراد'],['places','المواقع']].map(([k,l])=>`<button class="${t===k?'on':''}" data-a="mtab" data-v="${k}">${l}</button>`).join('')}</div>
    <div class="section">${body}</div>`, {title:'الإدارة', tab:'profile'});
};

ADMIN.addmember = () => shell('admin','addmember',`
  
  <div class="seg">${['عضو','مجموعة'].map(w=>`<button class="${(S.newKind||'عضو')===w?'on':''}" data-a="newKind" data-v="${w}">${w}</button>`).join('')}</div>
  <div class="card mt10">
    <div class="field"><label>الاسم</label><input placeholder="مثال: سارة محمد" value="سارة محمد"></div>
    <div class="field"><label>رقم الهاتف</label><input value="0100 000 0000" inputmode="tel"></div>
    <div class="field sel"><div><label>الصلاحيات</label><b>حجز رحلات · عرض السجل</b></div><span class="chev">${ic('chev',18)}</span></div>
  </div>
  <div class="banner mt14">${ic('qr',16)}<div>العضو بيدخل من غير كلمة مرور: امسح الكود من على شاشتك أو ابعتله رابط الدعوة.</div></div>
  <div class="card mt10 center">
    <div class="qr">${qrSvg()}</div>
    <div class="s mt10">امسح الكود من تطبيق العضو</div>
  </div>
  <button class="btn mt14" data-a="toast" data-v="تم إنشاء رابط دعوة (محاكاة)">نسخ رابط الدعوة</button>
  <button class="btn ghost mt10" data-a="toast" data-v="تم حفظ العضو — في انتظار ربط الجهاز">حفظ العضو</button>`,
  {title:'إضافة عضو', back:true, hideTabs:true});

function qrSvg(){
  let cells='';
  const seed = 7;
  for(let y=0;y<21;y++)for(let x=0;x<21;x++){
    const corner = (x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13);
    const on = corner ? (x%6===0||y%6===0||(x>1&&x<5&&y>1&&y<5)||(x>15&&x<19&&y>1&&y<5)||(x>1&&x<5&&y>15&&y<19))
      : ((x*seed + y*seed*3 + x*y) % 5 < 2);
    if(on) cells += `<rect x="${x}" y="${y}" width="1" height="1" fill="#0E2A22"/>`;
  }
  return `<svg viewBox="0 0 21 21" width="100%" height="100%">${cells}</svg>`;
}

ADMIN.wallet = () => shell('admin','wallet',`
  <div class="card" style="background:linear-gradient(120deg,#0F7A5A,#0C5C44);color:#fff">
    <div class="s" style="color:#BFE0D3">رصيد المحفظة</div>
    <div class="big" style="color:#fff;margin-top:4px">١٢٥٠ ج.م <i class="ex" style="background:rgba(255,255,255,.2);color:#fff">مثال</i></div>
    <div class="row mt14">
      <button class="btn sm" style="background:rgba(255,255,255,.16)" data-a="toast" data-v="شحن بفيزا (محاكاة)">${ic('card',16)} شحن بفيزا</button>
      <button class="btn sm" style="background:rgba(255,255,255,.16)" data-a="toast" data-v="شحن بمحفظة إلكترونية (محاكاة)">${ic('wallet',16)} محفظة إلكترونية</button>
    </div>
  </div>
  <div class="section-head mt14"><h2>سجل المعاملات</h2><span class="more" data-a="toast" data-v="تصدير كشف حساب (محاكاة)">تصدير</span></div>
  <div class="card tight">${S.tx.map(x=>`
    <div class="listrow"><div class="avatar" style="background:${x.k==='in'?'var(--brand-soft)':'var(--past-soft)'};color:${x.k==='in'?'var(--brand)':'var(--past)'}">${ic(x.k==='in'?'wallet':'car',18)}</div>
      <div class="grow"><div class="t">${x.t}</div><div class="s">${x.d} <i class="ex">مثال</i></div></div>
      <b class="tnum" style="color:${x.k==='in'?'var(--brand)':'var(--past)'}">${x.v}</b></div>`).join('')}
  </div>`, {title:'المحفظة', tab:'wallet'});

ADMIN.profile = () => shell('admin','profile',`
  <div class="card row">
    <div class="avatar lg">أ</div>
    <div class="grow"><div class="t" style="font-size:15px">أحمد سالم <i class="ex">مثال</i></div>
      <div class="s">مسؤول الحساب · admin@way.app</div></div>
    <span class="pill">موثّق</span>
  </div>
  <div class="grid3 mt14">
    ${[['user','تعديل الملف'],['chat','الدردشة'],['chart','مركز التقارير'],['calendar','ربط التقويم'],['shield','الأمان'],['phone','الدعم']]
      .map(([i,l])=>`<button class="card" style="display:flex;flex-direction:column;align-items:center;gap:7px;padding:14px 6px" data-a="grid" data-v="${l}">
        <span style="color:var(--brand)">${ic(i,22)}</span><span style="font-size:10.5px;font-weight:700">${l}</span></button>`).join('')}
  </div>
  <div class="card tight mt14">
    <div class="listrow" data-a="go" data-v="#/admin/manage"><div class="grow"><div class="t">إدارة السواقين والأفراد</div><div class="s">التقييمات · الأوسمة · المجموعات</div></div><span class="chev">${ic('chev',18)}</span></div>
    <div class="listrow" data-a="go" data-v="#/admin/inbox"><div class="grow"><div class="t">صندوق الإشعارات</div><div class="s">رحلات · مالية · طوارئ</div></div><span class="chev">${ic('chev',18)}</span></div>
    <div class="listrow" data-a="go" data-v="#/admin/reports"><div class="grow"><div class="t">مركز التقارير</div><div class="s">تحليل الإنفاق والرحلات</div></div><span class="chev">${ic('chev',18)}</span></div>
  </div>
  <button class="btn ghost mt14" data-a="logout" data-v="admin">${ic('logout',18)} الخروج</button>`, {title:'حسابي', tab:'profile'});

ADMIN.inbox = () => shell('admin','inbox',`
  
  <div class="card tight">${S.notes.map(n=>`
    <div class="listrow" ${n.t==='طوارئ SOS'?'data-a="go" data-v="#/admin/sos"':''}>
      <div class="avatar" style="background:${n.ic==='sos'?'var(--past-soft)':'var(--brand-soft)'};color:${n.ic==='sos'?'var(--past)':'var(--brand)'}">${ic(n.ic,18)}</div>
      <div class="grow"><div class="t">${n.t}</div><div class="s">${n.b} <i class="ex">مثال</i></div></div>
      <span class="s">${n.time}</span></div>`).join('')}
  </div>`, {title:'الإشعارات', back:true, hideTabs:true});

ADMIN.reports = () => shell('admin','reports',`
  
  <div class="grid2">
    <div class="kpi"><b>٤٢ رحلة</b><span>إجمالي الشهر <i class="ex">مثال</i></span></div>
    <div class="kpi"><b>٣٬٢٤٠ ج.م</b><span>إجمالي الإنفاق <i class="ex">مثال</i></span></div>
  </div>
  <div class="card mt14">
    <div class="s">الإنفاق الأسبوعي</div>
    <div style="display:flex;align-items:flex-end;gap:8px;height:110px;margin-top:12px">
      ${[42,64,38,80,56,90,70].map((v,i)=>`<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px">
        <div style="width:100%;height:${v}px;border-radius:8px;background:${i===5?'var(--brand)':'var(--brand-soft)'}"></div>
        <span style="font-size:9px;color:var(--muted)">${['س','ح','ن','ث','ر','خ','ج'][i]}</span></div>`).join('')}
    </div>
  </div>
  <div class="card mt14">
    <div class="row"><div class="grow"><div class="t">أكثر المسارات تكرارًا</div><div class="s">المعادي ← وسط البلد · ٩ رحلات <i class="ex">مثال</i></div></div><span class="pill up">٤٢٪</span></div>
    <hr class="sep">
    <div class="row"><div class="grow"><div class="t">متوسط تقييم الكباتن</div><div class="s">آخر ٣٠ يوم <i class="ex">مثال</i></div></div><b class="tnum">٤.٨ ${ic('star',12)}</b></div>
  </div>
  <button class="btn mt14" data-a="toast" data-v="تصدير التقرير PDF/Excel (محاكاة)">${ic('doc',18)} تصدير التقرير</button>`,
  {title:'مركز التقارير', back:true, hideTabs:true});

ADMIN.goe = () => shell('admin','goe',`
  <div class="banner red">${ic('sos',16)}<div><b>تنبيه طوارئ:</b> سارة م. ضغطت SOS — تم فتح الرحلة على الخريطة <i class="ex">مثال</i></div></div>
  <div class="mapbox mt10" style="height:260px">${mapSvg()}
    <span class="mapchip" style="top:10px;inset-inline-start:10px">٣ رحلات نشطة <i class="ex">مثال</i></span>
    <span class="mapchip" style="top:44%;inset-inline-start:52%;background:var(--past);color:#fff">SOS</span>
  </div>
  <div class="section-head mt14"><h2>الرحلات النشطة</h2><span class="pill">مباشر</span></div>
  ${[['محمود سعيد','المعادي ← وسط البلد','٤ دقايق','عادي'],
     ['سامي عبد الله','مدينة نصر ← المطار','١٢ دقيقة','sos'],
     ['هشام كامل','الشيخ زايد ← المهندسين','٧ دقايق','عادي']].map(([d,r,e,s])=>`
    <div class="tripcard" style="margin-bottom:10px">
      <div class="row"><div class="avatar">${d.slice(0,1)}</div>
        <div class="grow"><div class="t">كابتن ${d} <i class="ex">مثال</i></div><div class="s">${r}</div></div>
        <span class="pill ${s==='sos'?'past':'up'}">${s==='sos'?'SOS':e}</span></div>
      <div class="row mt10"><button class="btn sm soft grow" data-a="toast" data-v="تم فتح دردشة الرحلة">${ic('chat',15)} دردشة</button>
        <button class="btn sm ghost grow" data-a="toast" data-v="تم الاتصال بالكابتن (محاكاة)">${ic('phone',15)} اتصال</button></div>
    </div>`).join('')}`, {title:'الخريطة الشاملة', back:true, hideTabs:true});

ADMIN.sos = () => shell('admin','sos',`
  <div class="card center" style="background:var(--past-soft)">
    <div style="color:var(--past);display:flex;justify-content:center">${ic('sos',40,1.6)}</div>
    <div class="big mt10" style="color:var(--past)">تنبيه طوارئ</div>
    <div class="s mt6">سارة م. · رحلة T-1042 · قبل ٣ دقايق <i class="ex">مثال</i></div>
  </div>
  <div class="card mt14">
    <div class="row"><div class="grow"><div class="t">الموقع الحالي</div><div class="s">كورنيش المعادي، القاهرة <i class="ex">مثال</i></div></div><span class="pill">GPS</span></div>
    <hr class="sep">
    <div class="row"><div class="grow"><div class="t">الكابتن</div><div class="s">محمود سعيد · ٤.٩ ${ic('star',11)}</div></div><button class="btn sm ghost" data-a="toast" data-v="اتصال بالكابتن (محاكاة)">${ic('phone',15)} اتصال</button></div>
  </div>
  <button class="btn danger mt14" data-a="toast" data-v="تم إرسال تنبيه لخدمة العملاء والشرطة (محاكاة)">تصعيد فوري لخدمة العملاء</button>
  <button class="btn ghost mt10" data-a="toast" data-v="تم تعليم التنبيه كتمت معالجته">تمت المعالجة</button>`,
  {title:'تنبيه SOS', back:true, hideTabs:true});

ADMIN.chat = () => shell('admin','chat',`
  <div class="card tight">
    ${[['سارة م.','رحلة بكرة ٨:٠٠ ص من المعادي لسه مأكدة؟','٩:١٢ م','on'],
       ['مجموعة المبيعات','تمام، هنعدل الميعاد لـ ٧:٣٠','أمس',''],
       ['كريم عادل','شكرًا على التوصيل','الأحد','']].map(([n,t,m,s])=>`
      <div class="listrow" data-a="go" data-v="#/admin/thread" style="cursor:pointer"><div class="avatar">${n.slice(0,1)}</div>
        <div class="grow"><div class="t">${n}</div><div class="s">${t}</div></div>
        <div style="text-align:end"><span class="s">${m}</span>${s?'<div class="pill" style="margin-top:4px">جديد</div>':''}</div></div>`).join('')}
  </div>
  <button class="btn soft mt14" data-a="go" data-v="#/admin/thread">فتح محادثة سارة</button>`,
  {title:'الدردشة', back:true, hideTabs:true});

ADMIN.thread = () => shell('admin','thread',`
  <div class="row" style="margin-bottom:12px"><div class="avatar">س</div>
    <div class="grow"><div class="t">سارة م. <i class="ex">مثال</i></div><div class="s">عضو · ربط جهاز منذ ٣ شهور</div></div>
    <button class="iconbtn" data-a="toast" data-v="اتصال (محاكاة)">${ic('phone',18)}</button></div>
  <div class="card" style="box-shadow:none;background:transparent;padding:0">
    ${S.chat.map(m=>`<div class="msg ${m.from==='me'?'me':'them'}">${m.text}</div>`).join('')}
  </div>
  <div class="card mt10" style="padding:7px;display:flex;gap:8px;align-items:center">
    <input id="msgIn" placeholder="اكتب رسالة…" style="flex:1;border:0;outline:none;background:transparent;font-size:13px;padding:9px">
    <button class="btn sm" data-a="sendMsg" style="flex:none">إرسال</button></div>`, {title:'محادثة', back:true, hideTabs:true, nopad:false});

/* =========== MEMBER =========== */
const MEMBER = {};

MEMBER.pair = () => `<div class="app" style="padding:0">
  <div class="rolepick" style="background:radial-gradient(120% 70% at 80% 0%,#123C6B 0%,#0C2A4D 60%,#08182E 100%);justify-content:center">${BACKLINK}
    <div style="background:#fff;border-radius:20px;padding:14px;width:fit-content;margin-bottom:18px"><img src="logo.png" alt="WAY" style="height:40px;display:block"></div>
    <h1 style="font-size:22px">أنا عضو في WAY</h1>
    <div class="sub">مفيش كلمة مرور. اربط جهازك مرة واحدة وبعد كده تدخل على طول.</div>
    <button class="rolecard" data-a="pairNow" data-v="qr">
      <span class="ic" style="background:rgba(29,111,224,.22);color:#7FB3FF">${ic('qr',22)}</span>
      <span><b>مسح رمز QR</b><span>امسح الكود من على شاشة المسؤول</span></span>
      <span class="ar">${ic('chev',18)}</span></button>
    <button class="rolecard" data-a="pairNow" data-v="link">
      <span class="ic" style="background:rgba(29,111,224,.22);color:#7FB3FF">${ic('share',22)}</span>
      <span><b>لصق رابط دعوة</b><span>الصق الرابط اللي وصلك من المسؤول</span></span>
      <span class="ar">${ic('chev',18)}</span></button>
    <div style="color:#5C7E9E;font-size:10.5px;margin-top:18px;text-align:center">الربط بيتم مرة واحدة للجهاز ده فقط · نسخة تجريبية</div>
  </div></div>`;

MEMBER.home = () => {
  const up = S.trips.filter(t=>t.status==='up');
  const cur = up[0];
  return shell('member','home',`
    <div class="row" style="margin:2px 0 12px">
      <div class="grow"><div class="big">أهلاً سارة</div><div class="s">عندك رحلة قادمة النهارده</div></div>
      <div class="iconbtn" data-a="go" data-v="#/member/inbox">${ic('bell',20)}<span class="dot"></span></div>
    </div>
    <div class="card" style="padding:12px 14px;background:var(--up-soft);box-shadow:none">
      <div class="row"><span style="color:var(--up)">${ic('clock',18)}</span>
        <div class="grow"><div class="t">حالة الطلب: قيد المراجعة</div><div class="s">آخر تحديث قبل ٥ دقايق <i class="ex">مثال</i></div></div>
        <span class="pill up">قيد المراجعة</span></div>
    </div>

    <div class="section-head mt14"><h2>الرحلة الحالية</h2><span class="more" data-a="openTripOpts">خيارات</span></div>
    <div class="card tight">
      <div class="mapbox" style="border-radius:0;height:132px">${mapSvg('var(--up)')}
        <span class="mapchip" style="top:9px;inset-inline-start:9px">الكابتن على بعد ٤ دقايق <i class="ex">مثال</i></span>
      </div>
      <div style="padding:13px 14px">
        <div class="row"><div class="avatar">م</div>
          <div class="grow"><div class="t">محمود سعيد <i class="ex">مثال</i></div>
            <div class="s">تويوتا كورولا · أبيض · ٤.٩ ${ic('star',11)}</div></div>
          <span class="pill">في الطريق</span></div>
        <hr class="sep">
        <div class="row"><span class="s grow">${cur.from} ← ${cur.to}</span><b>${cur.price}</b></div>
        <div class="row mt14">
          <button class="btn sm ghost grow" data-a="openChat">${ic('chat',15)} دردشة</button>
          <button class="btn sm danger grow" data-a="openSos">${ic('sos',15)} طوارئ SOS</button>
        </div>
      </div>
    </div>

    <button class="btn mt14" data-a="openRequest">${ic('plus',18,2.2)} طلب رحلة جديدة</button>
    <div class="seg mt14">${[['upcoming','رحلاتي القادمة'],['past','سجل الرحلات']].map(([k,l])=>`<button class="${S.memberTab===k||(!S.memberTab&&k==='upcoming')?'on':''}" data-a="memberTab" data-v="${k}">${l}</button>`).join('')}</div>
    <div class="section">
      ${(S.memberTab==='past'?S.trips.filter(t=>t.status==='past'):up).map(t=>`
        <div class="tripcard" style="margin-bottom:10px">
          <div class="row"><span class="pill ${t.status==='up'?'up':'past'}">${t.status==='up'?'قادمة':'سابقة'}</span><div class="grow"></div><span class="s">${t.when}</span></div>
          <div class="t mt10">${t.from} <span class="muted">←</span> ${t.to}</div>
          <div class="s">${t.driver} · ${t.price} <i class="ex">مثال</i></div>
          ${t.status==='past'?`<div class="row mt10"><span class="s grow">تقييمك: ${t.rating} ${ic('star',11)}</span>
            <button class="btn sm ghost" data-a="toast" data-v="تم فتح تفاصيل الرحلة">التفاصيل</button></div>`
          :`<div class="row mt10"><button class="btn sm soft grow" data-a="openConfirm">تأكيد الرحلة</button>
            <button class="btn sm ghost" data-a="toast" data-v="تم فتح تفاصيل الرحلة">تفاصيل</button></div>`}
        </div>`).join('')}
    </div>
    `, {title:'WAY', tab:'home'});
};

MEMBER.history = () => shell('member','history',`
  <div class="section-head" style="margin-top:6px"><h2>سجل الرحلات</h2><span class="pill past">٦ رحلات</span></div>
  ${S.trips.filter(t=>t.status==='past').map(t=>`
    <div class="tripcard" style="margin-bottom:10px">
      <div class="row"><span class="pill past">سابقة</span><div class="grow"></div><span class="s">${t.when}</span></div>
      <div class="t mt10">${t.from} <span class="muted">←</span> ${t.to}</div>
      <div class="s">${t.driver} · ${t.price} <i class="ex">مثال</i></div>
      <hr class="sep">
      <div class="row"><span class="s grow">تقييمك للكابتن</span><b>${t.rating} ${ic('star',12)}</b></div>
      <button class="btn sm ghost mt10" data-a="toast" data-v="تم فتح تفاصيل الرحلة السابقة">عرض التفاصيل</button>
    </div>`).join('')}`, {title:'السجل', tab:'history'});

MEMBER.wallet = () => shell('member','wallet',`
  <div class="card" style="background:linear-gradient(120deg,#1D6FE0,#134FA8);color:#fff">
    <div class="s" style="color:#C6DBFA">رصيد المحفظة</div>
    <div class="big" style="color:#fff;margin-top:4px">٣٢٥ ج.م <i class="ex" style="background:rgba(255,255,255,.2);color:#fff">مثال</i></div>
    <button class="btn sm mt14" style="background:rgba(255,255,255,.18)" data-a="toast" data-v="شحن الرصيد (محاكاة)">شحن الرصيد</button>
  </div>
  <div class="section-head mt14"><h2>آخر المعاملات</h2></div>
  <div class="card tight">${S.tx.map(x=>`
    <div class="listrow"><div class="avatar" style="background:${x.k==='in'?'var(--brand-soft)':'var(--past-soft)'};color:${x.k==='in'?'var(--brand)':'var(--past)'}">${ic(x.k==='in'?'wallet':'car',18)}</div>
      <div class="grow"><div class="t">${x.t}</div><div class="s">${x.d} <i class="ex">مثال</i></div></div>
      <b class="tnum" style="color:${x.k==='in'?'var(--brand)':'var(--past)'}">${x.v}</b></div>`).join('')}</div>`,
  {title:'المحفظة', tab:'wallet'});

MEMBER.profile = () => shell('member','profile',`
  <div class="card row"><div class="avatar lg">س</div>
    <div class="grow"><div class="t" style="font-size:15px">سارة محمد <i class="ex">مثال</i></div><div class="s">عضو · جهاز مربوط</div></div>
    <span class="pill">موثّق</span></div>
  <div class="grid3 mt14">
    ${[['user','بياناتي'],['calendar','الجدول الأسبوعي'],['bell','الإشعارات'],['chat','الدردشة'],['shield','الأمان'],['phone','الدعم']]
      .map(([i,l])=>`<button class="card" style="display:flex;flex-direction:column;align-items:center;gap:7px;padding:14px 6px" data-a="grid" data-v="${l}">
        <span style="color:var(--brand)">${ic(i,22)}</span><span style="font-size:10.5px;font-weight:700">${l}</span></button>`).join('')}
  </div>
  <div class="card mt14">
    <div class="row"><div class="grow"><div class="t">ودجت الرحلة القادمة</div><div class="s">بيظهر على شاشة الموبايل الرئيسية</div></div><span class="pill">مفعّل</span></div>
    <div class="card mt10" style="box-shadow:none;background:var(--brand-soft)">
      <div class="row"><span style="color:var(--brand)">${ic('car',20)}</span>
        <div class="grow"><div class="t">الرحلة القادمة · ٥:٣٠ م</div><div class="s">المعادي ← وسط البلد · كابتن محمود <i class="ex">مثال</i></div></div></div>
    </div>
  </div>
  <button class="btn ghost mt14" data-a="logout" data-v="member">${ic('logout',18)} خروج من الجهاز</button>`,
  {title:'حسابي', tab:'profile'});

MEMBER.inbox = () => shell('member','inbox',`
  
  <div class="card tight">${S.notes.map(n=>`
    <div class="listrow"><div class="avatar" style="background:${n.ic==='sos'?'var(--past-soft)':'var(--brand-soft)'};color:${n.ic==='sos'?'var(--past)':'var(--brand)'}">${ic(n.ic,18)}</div>
      <div class="grow"><div class="t">${n.t}</div><div class="s">${n.b} <i class="ex">مثال</i></div></div>
      <span class="s">${n.time}</span></div>`).join('')}</div>`,
  {title:'الإشعارات', back:true, hideTabs:true});

/* member sheets */
function sheetRequest(){ return `<h3>طلب رحلة جديدة</h3><p class="lead">اختار نوع الطلب، وإحنا نرشح لك كابتن.</p>
  <div class="seg">${['الآن','مجدول'].map(w=>`<button class="${S.draft.type===w?'on':''}" data-a="draft" data-k="type" data-v="${w}">${w}</button>`).join('')}</div>
  <div class="field"><label>من</label><input value="المعادي، شارع ٩"></div>
  <div class="field"><label>إلى</label><input value="وسط البلد، التحرير"></div>
  <div class="field sel" data-a="cycleRepeat"><div><label>التكرار</label><b>${S.draft.repeat}</b></div><span class="chev">${ic('calendar',18)}</span></div>
  <button class="btn mt14" data-a="submitRequest">إرسال الطلب للمسؤول</button>`; }

function sheetConfirm(){ return `<h3>تأكيد الرحلة</h3><p class="lead">رحلتك بعد ٣٠ دقيقة. أكدها قبل ما نعتبر الطلب متعطل.</p>
  <div class="card" style="box-shadow:none;background:var(--brand-soft)">
    <div class="row"><span style="color:var(--brand)">${ic('clock',18)}</span><div class="grow"><div class="t">اليوم ٥:٣٠ م</div><div class="s">المعادي ← وسط البلد <i class="ex">مثال</i></div></div></div></div>
  <button class="btn mt14" data-a="confirmTrip">تأكيد</button>
  <button class="btn ghost mt10" data-a="toast" data-v="تم فتح تعديل الرحلة">تعديل</button>
  <button class="btn ghost mt10" data-a="toast" data-v="تم إرسال طلب الإلغاء للمسؤول">إلغاء</button>`; }

function sheetTripOpts(){ return `<h3>خيارات الرحلة</h3><p class="lead">أمانك أهم حاجة — كل الخيارات دي متاحة أثناء الرحلة.</p>
  <div class="card tight">
    ${[['share','مشاركة المسار','ابعت مسار الرحلة لحد تثق فيه'],['chat','دردشة مع المسؤول','تواصل مباشر مع فريق WAY'],['bell','تنبيه جاهز للسائق','رسالة سريعة: أنا في الطريق'],['phone','اتصال بالمسؤول','خط مباشر ٢٤ ساعة']]
      .map(([i,t,s])=>`<div class="listrow" data-a="toast" data-v="${t} (محاكاة)"><div class="avatar">${ic(i,18)}</div><div class="grow"><div class="t">${t}</div><div class="s">${s}</div></div><span class="chev">${ic('chev',18)}</span></div>`).join('')}
  </div>
  <button class="btn danger mt14" data-a="openSos">${ic('sos',18)} زر الطوارئ SOS</button>`; }

function sheetSos(){ return `<h3 style="color:var(--past)">تأكيد الطوارئ</h3><p class="lead">هيبعت تنبيه فوري لخدمة العملاء والمسؤول بموقعك وتفاصيل الرحلة.</p>
  <div class="card" style="box-shadow:none;background:var(--past-soft)">
    <div class="row"><span style="color:var(--past)">${ic('pin',18)}</span><div class="grow"><div class="t">كورنيش المعادي</div><div class="s">رحلة T-1042 · كابتن محمود <i class="ex">مثال</i></div></div></div></div>
  <button class="btn danger mt14" data-a="sendSos">إرسال التنبيه الآن</button>
  <button class="btn ghost mt10" data-a="closeSheet">إلغاء</button>`; }

MEMBER.chat = () => shell('member','chat',`
  <div class="row" style="margin-bottom:12px"><div class="avatar" style="background:#E8F2EC;color:#0F7A5A">W</div>
    <div class="grow"><div class="t">فريق WAY <i class="ex">مثال</i></div><div class="s">مسؤول الحساب · أحمد سالم</div></div>
    <button class="iconbtn" data-a="toast" data-v="اتصال (محاكاة)">${ic('phone',18)}</button></div>
  <div class="card" style="box-shadow:none;background:transparent;padding:0">
    ${S.chat.map(m=>`<div class="msg ${m.from==='me'?'me':'them'}">${m.text}</div>`).join('')}
  </div>
  <div class="card mt10"><div class="s">ردود سريعة</div>
    <div class="qa mt10">${['أنا في الطريق','ممكن تأجيل ١٥ دقيقة؟','شكرًا'].map(q=>`<button data-a="sendQuick" data-v="${q}">${q}</button>`).join('')}</div></div>
  <div class="card mt10" style="padding:7px;display:flex;gap:8px;align-items:center">
    <input id="msgIn" placeholder="اكتب رسالة…" style="flex:1;border:0;outline:none;background:transparent;font-size:13px;padding:9px">
    <button class="btn sm" data-a="sendMsg" style="flex:none">إرسال</button></div>`,
  {title:'الدردشة', back:true, hideTabs:true});
