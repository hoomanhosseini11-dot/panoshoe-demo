import{r as F,k as B,e as c,d as A,i as f,f as $,b as L,t as k,c as h,A as V,O as E,h as J,l as K,s as j,m as T,n as w,F as U,w as Y}from"./productImages-IaFZV2xW.js";/* empty css               */function G(r){return`
    <div class="auth-gate">
      <div class="auth-card">
        <div class="auth-card__head">
          ${F({subtitle:"پورتال همکاران عمده B2B"})}
          <h1 class="auth-card__title" style="margin-top:var(--space-2);">ورود همکاران و نمایندگان</h1>
          <p class="auth-card__sub">
            برای مشاهده لیست قیمت همکار، ثبت سفارش عمده چندسایزی و مدیریت سقف اعتبار وارد پورتال اختصاصی خود شوید.
          </p>
        </div>

        <form data-wholesale-login-form style="display:flex;flex-direction:column;gap:var(--space-4);">
          <div>
            <label class="form-label" for="partner-select">انتخاب حساب همکار (نمونه دمو)</label>
            <select id="partner-select" name="partnerId" class="select">
              ${r.wholesaleCustomers.map(e=>{const t=B(e);return`<option value="${e.id}">${c(e.businessName)} (${c(e.name)} — ${c(e.tier)} · اعتبار باقیمانده: ${A(t.remainingCredit)})</option>`}).join("")}
            </select>
          </div>
          <div>
            <label class="form-label" for="partner-code">کد دسترسی همکار</label>
            <input id="partner-code" name="accessCode" type="password" class="input" value="b2b2025" required />
          </div>

          <div class="auth-demo-box">
            <strong>اطلاعات ورود آزمایشی همکاران (شبیه‌سازی‌شده):</strong>
            <span>حساب همکار را انتخاب کنید · کد دسترسی: <code>b2b2025</code></span>
          </div>

          <button type="submit" class="btn btn-primary btn-lg" style="width:100%;">
            ${f("boxes","icon-sm")}
            <span>ورود به پورتال همکاران</span>
          </button>
        </form>
      </div>
    </div>
  `}function H(r,e,t){const n=e.priceLevel==="wholesale"?"wholesalePrice":"partnerPrice",d=Object.fromEntries(r.productVariants.map(l=>[l.id,l])),s=Object.fromEntries(r.products.map(l=>[l.id,l]));let m=0,o=0;const a=[];for(const[l,b]of Object.entries(t||{})){const p=Number(b)||0;if(p<=0)continue;const g=d[l];if(!g)continue;const x=s[g.productId];if(!x)continue;const S=x[n];m+=p,o+=S*p,a.push({variantId:l,quantity:p,unitPrice:S})}return{totalPairs:m,totalAmount:o,items:a,priceField:n}}function X(r,e,t){const n=B(e),d=K(r),s=H(r,e,t.matrixQty),m=r.orders.filter(p=>p.wholesaleCustomerId===e.id),o=[{id:"order",label:"ثبت سفارش عمده",icon:"boxes",badge:s.totalPairs||null},{id:"pricelist",label:"لیست قیمت همکاران",icon:"file-text"},{id:"orders",label:"سابقه سفارش‌ها و فاکتورها",icon:"shopping-bag",badge:m.length||null},{id:"credit",label:"وضعیت اعتبار و گردش مالی",icon:"wallet"}],a={order:{title:"ثبت سفارش عمده و مدیریت اعتبار",sub:"سفارش گروهی چندسایزی با کنترل لحظه‌ای موجودی و سقف اعتبار"},pricelist:{title:"لیست قیمت اختصاصی همکاران",sub:`سطح قیمت فعال شما: ${e.tier}`},orders:{title:"سابقه سفارش‌ها و فاکتورهای همکار",sub:"مشاهده فاکتورهای ثبت‌شده با قیمت تثبیت‌شده لحظه خرید"},credit:{title:"وضعیت اعتبار، بدهی و گردش مالی",sub:"گزارش کامل خریدهای اعتباری و تسویه‌های ثبت‌شده"}},l=a[t.tab]||a.order;let b="";return t.tab==="pricelist"?b=tt(r,e,t,d):t.tab==="orders"?b=Q(r,m):t.tab==="credit"?b=et(r,e,n):b=Z(r,e,n,s,m,t,d),`
    <div class="panel-shell">
      <div class="panel-sidebar-backdrop ${t.sidebarOpen?"is-open":""}" data-close-sidebar></div>

      <aside class="panel-sidebar ${t.sidebarOpen?"is-open":""}" aria-label="منوی پورتال همکاران">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          ${F({subtitle:"پورتال همکاران عمده B2B"})}
          <button type="button" class="btn btn-ghost btn-sm panel-mobile-menu-btn" data-close-sidebar aria-label="بستن منو">
            ${f("x")}
          </button>
        </div>

        <nav class="panel-nav">
          ${o.map(p=>`
              <button
                type="button"
                class="panel-nav__item ${t.tab===p.id?"is-active":""}"
                data-wh-tab="${p.id}"
              >
                <span class="panel-nav__item-main">
                  ${f(p.icon,"icon-sm")}
                  <span>${p.label}</span>
                </span>
                ${p.badge?`<span class="badge badge-coral tabular-nums">${$(p.badge)}</span>`:""}
              </button>
            `).join("")}
        </nav>

        <div class="panel-sidebar__footer">
          <div class="panel-user-card">
            <div class="panel-user-avatar">${c(e.businessName.slice(0,1))}</div>
            <div style="min-width:0;">
              <div style="font-size:var(--text-xs);font-weight:800;color:var(--color-navy-deep);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c(e.businessName)}</div>
              <div style="font-size:0.7rem;color:var(--color-text-secondary);">${c(e.tier)} · ${c(e.city)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-wh-logout style="width:100%;">
            ${f("log-out","icon-sm")}
            <span>خروج از پورتال</span>
          </button>
        </div>
      </aside>

      <div class="panel-main">
        <header class="panel-topbar">
          <div style="display:flex;align-items:center;gap:var(--space-3);">
            <button type="button" class="btn btn-secondary btn-sm panel-mobile-menu-btn" data-open-sidebar aria-label="باز کردن منو">
              ${f("menu")}
            </button>
            <div>
              <h1 class="panel-topbar__title">${l.title}</h1>
              <div class="panel-topbar__sub">${l.sub} · ${L(new Date().toISOString())}</div>
            </div>
          </div>

          <div class="panel-topbar__tools">
            <span class="badge badge-success">
              ${f("refresh-cw","icon-sm")}
              <span>موجودی انبار و ۲ شعبه به‌روز است</span>
            </span>
            <button type="button" class="btn btn-primary btn-sm tabular-nums" data-wh-tab="order">
              ${f("shopping-bag","icon-sm")}
              <span>سبد عمده: ${$(s.totalPairs)} جفت</span>
            </button>
          </div>
        </header>

        <main class="panel-content">
          ${b}
        </main>
      </div>
    </div>
  `}function Z(r,e,t,n,d,s,m){const o=r.products.find(i=>i.id===s.selectedProductId)||r.products[0],a=s.branchId||r.settings.defaultWholesaleBranchId||"br-central",l=n.priceField,b=r.productVariants.filter(i=>i.productId===o.id),p=[],g=new Set,x=new Set;b.forEach(i=>{g.has(i.colorName)||(g.add(i.colorName),p.push({colorName:i.colorName,colorHex:i.colorHex})),x.add(i.size)});const S=Array.from(x).sort((i,P)=>i-P),I=s.paymentMethod==="credit",D=t.remainingCredit-n.totalAmount,C=I&&n.totalAmount>t.remainingCredit,R=n.totalPairs>0&&!C;return`
    <section class="wholesale-hero-grid">
      <div class="wholesale-banner">
        <div>
          <span class="badge badge-coral" style="margin-bottom:var(--space-3);">${c(e.tier)} · تخفیف ویژه عمده</span>
          <h2 style="font-size:var(--text-h2);font-weight:800;margin-bottom:0.5rem;">
            سفارش عمده کارتن‌بندی‌شده و تک‌سایزی
          </h2>
          <p style="font-size:var(--text-xs);color:rgba(255,255,255,0.82);line-height:1.8;margin-bottom:var(--space-4);">
            انتخاب آزاد سایز و رنگ‌بندی با موجودی لحظه‌ای شعب و محاسبه خودکار سقف اعتبار برای نمایندگان رسمی.
          </p>
          <button type="button" class="btn btn-coral btn-sm" data-wh-tab="pricelist">
            <span>مشاهده لیست قیمت همکاران</span>
            ${f("arrow-left","icon-sm")}
          </button>
        </div>
        <div style="display:flex;align-items:center;justify-content:center;">
          <img src="${m(o.id)}" alt="${c(o.name)}" class="thumb-photo" style="width:165px;height:165px;border-radius:20px;background:#FFFFFF;" />
        </div>
      </div>

      <div class="credit-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <h2 style="font-size:var(--text-h3);font-weight:800;color:var(--color-navy-deep);display:flex;align-items:center;gap:0.45rem;">
            ${f("credit-card","icon-sm")}
            <span>وضعیت اعتبار و بدهی</span>
          </h2>
          <span class="badge badge-sage">سررسید ۴۵ روزه</span>
        </div>

        <div class="credit-metrics-3">
          <div class="credit-metric-box">
            <span style="font-size:0.7rem;color:var(--color-text-secondary);">سقف اعتبار</span>
            <strong class="tabular-nums" style="font-size:var(--text-sm);color:var(--color-navy-deep);">${A(t.creditLimit)}</strong>
          </div>
          <div class="credit-metric-box">
            <span style="font-size:0.7rem;color:var(--color-text-secondary);">بدهی جاری</span>
            <strong class="tabular-nums" style="font-size:var(--text-sm);color:var(--color-coral);">${A(t.currentDebt)}</strong>
          </div>
          <div class="credit-metric-box">
            <span style="font-size:0.7rem;color:var(--color-text-secondary);">اعتبار قابل استفاده</span>
            <strong class="tabular-nums" style="font-size:var(--text-sm);color:var(--color-success);">${A(t.remainingCredit)}</strong>
          </div>
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;font-size:var(--text-xs);margin-bottom:0.35rem;" class="tabular-nums">
            <span style="color:var(--color-text-secondary);">مصرف اعتبار فعلی</span>
            <strong style="color:var(--color-navy-deep);">${k(t.usagePercent)}٪ از سقف اعتبار</strong>
          </div>
          <div class="credit-bar">
            <div class="credit-bar__fill" style="width:${t.usagePercent}%;"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="card card-padded">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:var(--space-3);flex-wrap:wrap;margin-bottom:var(--space-4);">
        <div>
          <h2 style="font-size:var(--text-h3);font-weight:800;color:var(--color-navy-deep);">ماتریس ثبت سفارش عمده چندسایزی</h2>
          <p style="font-size:var(--text-xs);color:var(--color-text-secondary);">مدل مورد نظر را انتخاب کنید و تعداد جفت را در هر سایز وارد نمایید (می‌توانید چند مدل را هم‌زمان ترکیب کنید).</p>
        </div>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <label class="form-label" for="wh-branch-select" style="margin:0;">شعبه ارسال:</label>
          <select id="wh-branch-select" class="select" style="width:auto;min-width:155px;" data-wh-branch>
            ${r.branches.map(i=>`<option value="${i.id}" ${a===i.id?"selected":""}>${c(i.name)}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="model-selector-strip" style="margin-bottom:var(--space-5);">
        ${r.products.slice(0,8).map(i=>`
            <button
              type="button"
              class="model-pill-btn ${i.id===o.id?"is-active":""}"
              data-wh-select-product="${i.id}"
            >
              <img src="${m(i.id)}" alt="${c(i.name)}" />
              <div style="min-width:0;">
                <div style="font-size:0.76rem;font-weight:800;color:var(--color-navy-deep);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c(i.name)}</div>
                <div style="font-size:0.7rem;color:var(--color-text-secondary);" class="tabular-nums">${c(i.code)} · ${h(i[l])}</div>
              </div>
            </button>
          `).join("")}
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>رنگ‌بندی (${c(o.code)})</th>
              ${S.map(i=>`<th style="text-align:center;" class="tabular-nums">سایز ${k(i)}</th>`).join("")}
              <th style="text-align:center;">جمع ردیف</th>
            </tr>
          </thead>
          <tbody>
            ${p.map(i=>{let P=0;const W=S.map(M=>{const z=b.find(O=>O.colorName===i.colorName&&O.size===M);if(!z)return'<td style="text-align:center;">—</td>';const _=V(r,z.id,a),N=Number(s.matrixQty[z.id])||0;return P+=N,`
                      <td style="text-align:center;">
                        <input
                          type="number"
                          min="0"
                          max="${_}"
                          value="${N}"
                          class="matrix-input tabular-nums ${N>0?"is-filled":""}"
                          data-matrix-variant="${z.id}"
                          data-max-stock="${_}"
                          aria-label="${c(i.colorName)} سایز ${M}"
                          ${_===0?"disabled":""}
                        />
                        <div style="font-size:0.68rem;color:${_===0?"var(--color-danger)":"var(--color-text-muted)"};margin-top:0.2rem;" class="tabular-nums">
                          موجودی: ${$(_)}
                        </div>
                      </td>
                    `}).join("");return`
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:0.5rem;white-space:nowrap;">
                        <span class="color-dot" style="background-color:${i.colorHex};"></span>
                        <strong style="font-size:var(--text-xs);">${c(i.colorName)}</strong>
                      </div>
                    </td>
                    ${W}
                    <td style="text-align:center;font-weight:800;color:var(--color-navy-deep);" class="tabular-nums">${$(P)} جفت</td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    </section>

    <section class="wholesale-summary-bar" aria-label="خلاصه سفارش عمده و اعتبارسنجی">
      <div>
        <div style="font-size:var(--text-xs);color:var(--color-text-secondary);" class="tabular-nums">جمع کل انتخاب‌شده: <strong>${$(n.totalPairs)} جفت</strong></div>
        <div style="font-size:1.3rem;font-weight:800;color:var(--color-navy-deep);" class="tabular-nums">
          مبلغ قابل پرداخت: ${h(n.totalAmount)}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;align-items:center;gap:0.45rem;">
        <div class="payment-toggle" role="radiogroup" aria-label="روش تسویه سفارش عمده">
          <button type="button" class="${I?"is-active":""}" data-wh-payment="credit">خرید اعتباری (کسر از اعتبار)</button>
          <button type="button" class="${I?"":"is-active"}" data-wh-payment="cash_demo">پرداخت نقدی (آزمایشی)</button>
        </div>
        ${I?C?`<span class="badge badge-danger tabular-nums">غیرمجاز · ${h(n.totalAmount-t.remainingCredit)} بیشتر از اعتبار باقی‌مانده!</span>`:`<span class="badge badge-success tabular-nums">مجاز · اعتبار باقی‌مانده پس از سفارش: ${h(D)}</span>`:'<span class="badge badge-info">پرداخت نقدی آزمایشی (بدون کسر از سقف اعتبار)</span>'}
      </div>

      <div style="display:flex;align-items:center;gap:var(--space-2);">
        <button type="button" class="btn btn-secondary btn-sm" data-wh-clear-matrix ${n.totalPairs===0?"disabled":""}>پاک کردن جدول</button>
        <button type="button" class="btn btn-coral" data-wh-submit-order ${R?"":"disabled"}>
          <span>ثبت نهایی سفارش عمده</span>
          ${f("arrow-left","icon-sm")}
        </button>
      </div>
    </section>

    ${Q(r,d.slice(0,5),!0)}
  `}function tt(r,e,t,n){const d=e.priceLevel==="wholesale"?"wholesalePrice":"partnerPrice",s=(t.priceSearch||"").trim().toLowerCase(),m=r.products.filter(o=>!s||o.name.toLowerCase().includes(s)||o.code.toLowerCase().includes(s));return`
    <div class="card card-padded">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:var(--space-3);margin-bottom:var(--space-5);flex-wrap:wrap;">
        <input type="search" class="input" style="max-width:340px;" placeholder="جستجوی نام یا کد مدل..." value="${c(t.priceSearch||"")}" data-wh-price-search />
        <span class="badge badge-navy">نرخ اختصاصی ${c(e.tier)} (هماهنگ با نرخ روز)</span>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>محصول</th>
              <th>قیمت خرده‌فروشی</th>
              <th>قیمت همکار شما</th>
              <th>حاشیه سود شما</th>
              <th>موجودی کل ۲ شعبه</th>
              <th>سفارش</th>
            </tr>
          </thead>
          <tbody>
            ${m.map(o=>{const a=o[d],l=o.retailPrice>0?Math.round((o.retailPrice-a)/o.retailPrice*100):0,b=J(r,o.id);return`
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:0.65rem;">
                        <img src="${n(o.id)}" alt="" class="thumb-photo" style="width:50px;height:50px;" />
                        <div>
                          <div style="font-weight:800;color:var(--color-navy-deep);">${c(o.name)}</div>
                          <div style="font-size:0.72rem;color:var(--color-text-secondary);">${c(o.code)} · ${c(o.brand)}</div>
                        </div>
                      </div>
                    </td>
                    <td class="tabular-nums" style="color:var(--color-text-secondary);">${h(o.retailPrice)}</td>
                    <td class="tabular-nums" style="font-weight:800;color:var(--color-navy-deep);">${h(a)}</td>
                    <td class="tabular-nums"><span class="badge badge-success">${k(l)}٪ سود</span></td>
                    <td class="tabular-nums"><span class="badge badge-info">${$(b)} جفت</span></td>
                    <td>
                      <button type="button" class="btn btn-primary btn-sm" data-wh-go-order-product="${o.id}">انتخاب در ماتریس</button>
                    </td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `}function Q(r,e,t=!1){return`
    <div class="card card-padded">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:var(--space-4);">
        <h2 style="font-size:var(--text-h3);font-weight:800;color:var(--color-navy-deep);">
          ${t?"آخرین سفارش‌های ثبت‌شده شما":"تمام سفارش‌ها و فاکتورهای همکار"}
        </h2>
        ${t?'<button type="button" class="btn btn-ghost btn-sm" data-wh-tab="orders">مشاهده همه فاکتورها ←</button>':""}
      </div>

      ${e.length===0?'<p style="font-size:var(--text-sm);color:var(--color-text-secondary);">هنوز سفارشی ثبت نشده است.</p>':`
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>شماره فاکتور</th>
                <th>تاریخ شمسی</th>
                <th>تعداد جفت</th>
                <th>روش تسویه</th>
                <th>مبلغ کل تثبیت‌شده</th>
                <th>وضعیت</th>
                <th>جزئیات</th>
              </tr>
            </thead>
            <tbody>
              ${e.map(n=>{const d=E[n.status]||E.pending;return`
                    <tr>
                      <td class="tabular-nums" style="font-weight:800;">#${c(n.orderNumber)}</td>
                      <td class="tabular-nums" style="font-size:var(--text-xs);">${L(n.createdAt)}</td>
                      <td class="tabular-nums">${$(n.totalPairs)} جفت</td>
                      <td>${n.paymentMethod==="credit"?"اعتباری ۴۵ روزه":"نقدی (آزمایشی)"}</td>
                      <td class="tabular-nums" style="font-weight:800;color:var(--color-navy-deep);">${h(n.totalAmount)}</td>
                      <td><span class="badge ${d.badge}">${d.label}</span></td>
                      <td><button type="button" class="btn btn-soft btn-sm" data-wh-view-order="${n.id}">مشاهده فاکتور</button></td>
                    </tr>
                  `}).join("")}
            </tbody>
          </table>
        </div>
      `}
    </div>
  `}function et(r,e,t){const n=r.creditTransactions.filter(d=>d.wholesaleCustomerId===e.id);return`
    <div class="kpi-grid-4">
      <div class="kpi-card kpi-card--mint">
        <div class="kpi-card__head"><span>سقف اعتبار مصوب</span></div>
        <div class="kpi-card__value tabular-nums">${h(t.creditLimit)}</div>
      </div>
      <div class="kpi-card kpi-card--sky">
        <div class="kpi-card__head"><span>بدهی جاری</span></div>
        <div class="kpi-card__value tabular-nums" style="color:var(--color-coral);">${h(t.currentDebt)}</div>
      </div>
      <div class="kpi-card kpi-card--lavender">
        <div class="kpi-card__head"><span>اعتبار قابل استفاده</span></div>
        <div class="kpi-card__value tabular-nums" style="color:var(--color-success);">${h(t.remainingCredit)}</div>
      </div>
      <div class="kpi-card kpi-card--peach">
        <div class="kpi-card__head"><span>درصد مصرف اعتبار</span></div>
        <div class="kpi-card__value tabular-nums">${k(t.usagePercent)}٪</div>
      </div>
    </div>

    <div class="card card-padded">
      <h2 style="font-size:var(--text-h3);font-weight:800;color:var(--color-navy-deep);margin-bottom:var(--space-4);">گردش حساب اعتباری و تسویه‌ها</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>تاریخ</th>
              <th>نوع تراکنش</th>
              <th>شرح</th>
              <th>مبلغ</th>
              <th>مانده بدهی پس از تراکنش</th>
            </tr>
          </thead>
          <tbody>
            ${n.map(d=>{const s=d.type==="settlement";return`
                  <tr>
                    <td class="tabular-nums" style="font-size:var(--text-xs);">${L(d.createdAt)}</td>
                    <td><span class="badge ${s?"badge-success":"badge-coral-soft"}">${s?"تسویه بدهی":"بدهکار سفارش اعتباری"}</span></td>
                    <td>${c(d.note)}</td>
                    <td class="tabular-nums" style="font-weight:800;color:${s?"var(--color-success)":"var(--color-coral)"};">
                      ${s?"-":"+"}${h(Math.abs(d.amount))}
                    </td>
                    <td class="tabular-nums" style="font-weight:700;">${h(d.balanceAfter)}</td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `}const q="panoshoe_wholesale_partner_id_v1",v=document.getElementById("app"),u={tab:"order",sidebarOpen:!1,selectedProductId:"prd-01",branchId:"br-central",paymentMethod:"credit",matrixQty:{},priceSearch:""};function at(){try{return window.sessionStorage.getItem(q)}catch{return null}}function st(r,e){const t=r.orders.find(s=>s.id===e);if(!t)return;const n=r.orderItems.filter(s=>s.orderId===t.id),d=E[t.status]||E.pending;Y({title:`فاکتور سفارش عمده #${t.orderNumber}`,bodyHtml:`
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:var(--space-4);">
        <div>
          <div style="font-weight:800;">${c(t.customerName)}</div>
          <div style="font-size:var(--text-xs);color:var(--color-text-secondary);" class="tabular-nums">${L(t.createdAt)}</div>
        </div>
        <span class="badge ${d.badge}">${d.label}</span>
      </div>
      <div class="table-wrap" style="margin-bottom:var(--space-4);">
        <table class="data-table">
          <thead>
            <tr>
              <th>مدل</th>
              <th>رنگ / سایز</th>
              <th>تعداد</th>
              <th>فی تثبیت‌شده</th>
              <th>جمع</th>
            </tr>
          </thead>
          <tbody>
            ${n.map(s=>`
                <tr>
                  <td>${c(s.productName)}</td>
                  <td class="tabular-nums">${c(s.colorName)} · ${k(s.size)}</td>
                  <td class="tabular-nums">${$(s.quantity)}</td>
                  <td class="tabular-nums">${h(s.unitPrice)}</td>
                  <td class="tabular-nums" style="font-weight:700;">${h(s.lineTotal)}</td>
                </tr>
              `).join("")}
          </tbody>
        </table>
      </div>
      <div style="display:flex;justify-content:space-between;font-weight:800;font-size:var(--text-body);color:var(--color-navy-deep);" class="tabular-nums">
        <span>مبلغ کل (${$(t.totalPairs)} جفت):</span>
        <span>${h(t.totalAmount)}</span>
      </div>
    `,footerHtml:'<button type="button" class="btn btn-primary btn-sm" data-modal-close>بستن فاکتور</button>'})}function y(r={}){var d;const e=j.getState(),t=at(),n=t?e.wholesaleCustomers.find(s=>s.id===t):null;if(!n){v.innerHTML=G(e),T(v),(d=v.querySelector("[data-wholesale-login-form]"))==null||d.addEventListener("submit",s=>{var l,b;s.preventDefault();const m=new FormData(s.currentTarget),o=(l=m.get("partnerId"))==null?void 0:l.toString(),a=(b=m.get("accessCode"))==null?void 0:b.toString().trim();o&&a==="b2b2025"?(window.sessionStorage.setItem(q,o),w("ورود موفق به پورتال اختصاصی همکاران عمده.",{variant:"success"}),y()):w("کد دسترسی آزمایشی صحیح نیست (b2b2025).",{variant:"danger"})});return}v.innerHTML=X(e,n,u),T(v),rt(e,n),(r.source==="broadcast"||r.source==="storage_event")&&w("لیست قیمت، موجودی یا وضعیت اعتبار شما به‌صورت زنده به‌روزرسانی شد.",{variant:"success"})}function rt(r,e){var n,d,s,m,o;v.querySelectorAll("[data-wh-tab]").forEach(a=>{a.addEventListener("click",()=>{u.tab=a.getAttribute("data-wh-tab"),u.sidebarOpen=!1,y()})}),(n=v.querySelector("[data-open-sidebar]"))==null||n.addEventListener("click",()=>{u.sidebarOpen=!0,y()}),v.querySelectorAll("[data-close-sidebar]").forEach(a=>{a.addEventListener("click",()=>{u.sidebarOpen=!1,y()})}),(d=v.querySelector("[data-wh-logout]"))==null||d.addEventListener("click",()=>{window.sessionStorage.removeItem(q),u.matrixQty={},w("از پورتال همکاران خارج شدید."),y()}),(s=v.querySelector("[data-wh-branch]"))==null||s.addEventListener("change",a=>{u.branchId=a.target.value,u.matrixQty={},y()}),v.querySelectorAll("[data-wh-select-product]").forEach(a=>{a.addEventListener("click",()=>{u.selectedProductId=a.getAttribute("data-wh-select-product"),y()})}),v.querySelectorAll("[data-wh-go-order-product]").forEach(a=>{a.addEventListener("click",()=>{u.selectedProductId=a.getAttribute("data-wh-go-order-product"),u.tab="order",y()})}),v.querySelectorAll("[data-matrix-variant]").forEach(a=>{a.addEventListener("change",l=>{const b=a.getAttribute("data-matrix-variant"),p=Number(a.getAttribute("data-max-stock"))||0;let g=Math.floor(Number(l.target.value)||0);g<0&&(g=0),g>p&&(g=p,w(`حداکثر موجودی این سایز در شعبه انتخاب‌شده ${$(p)} جفت است.`,{variant:"warning"})),g===0?delete u.matrixQty[b]:u.matrixQty[b]=g,y()})}),v.querySelectorAll("[data-wh-payment]").forEach(a=>{a.addEventListener("click",()=>{u.paymentMethod=a.getAttribute("data-wh-payment"),y()})}),(m=v.querySelector("[data-wh-clear-matrix]"))==null||m.addEventListener("click",()=>{u.matrixQty={},y()}),(o=v.querySelector("[data-wh-submit-order]"))==null||o.addEventListener("click",()=>{const a=H(r,e,u.matrixQty),l=U(j,{partnerId:e.id,items:a.items.map(b=>({variantId:b.variantId,quantity:b.quantity})),paymentMethod:u.paymentMethod,branchId:u.branchId});l.ok?(u.matrixQty={},w(`سفارش عمده #${l.order.orderNumber} ثبت شد؛ موجودی شعبه و وضعیت اعتبار به‌روزرسانی گردید.`,{variant:"success"})):w(l.error,{variant:"danger"})});const t=v.querySelector("[data-wh-price-search]");t==null||t.addEventListener("input",a=>{u.priceSearch=a.target.value,y();const l=document.querySelector("[data-wh-price-search]");l&&(l.focus(),l.setSelectionRange(l.value.length,l.value.length))}),v.querySelectorAll("[data-wh-view-order]").forEach(a=>{a.addEventListener("click",()=>{st(r,a.getAttribute("data-wh-view-order"))})})}j.subscribe((r,e)=>{y(e)});y();
