import{A as pr,B as mo,i as U,e as O,C as As,r as vo,f as $t,t as re,c as Zt,h as bo,D as Ul,l as Ds,s as ur,n as cr,E as Hl,m as Vl}from"./productImages-IaFZV2xW.js";function Da(a){const e=a.startsWith("#")?a:`#${a}`;if(window.location.hash===e){window.dispatchEvent(new HashChangeEvent("hashchange"));return}window.location.hash=e}function Wl(a,{variantId:e,quantity:r=1,branchId:t=null}){const i=Number(r);return!Number.isInteger(i)||i<=0?{ok:!1,error:"تعداد باید عدد صحیح مثبت باشد."}:a.update(n=>{const s=t||n.settings.defaultStoreBranchId||"br-central",o=n.productVariants.find(f=>f.id===e);if(!o)return{ok:!1,error:"تنوع انتخاب‌شده یافت نشد."};const l=pr(n,e,s);if(l<=0)return{ok:!1,error:"این رنگ و سایز در حال حاضر در شعبه فروشگاه ناموجود است."};const c=n.cart.find(f=>f.variantId===e),u=(c?c.quantity:0)+i;return u>l?{ok:!1,error:`حداکثر موجودی قابل خرید برای این سایز ${l} جفت است.`}:(c?c.quantity=u:n.cart.push({variantId:e,productId:o.productId,quantity:i,addedAt:new Date().toISOString()}),{ok:!0,quantity:u,cartCount:n.cart.reduce((f,h)=>f+h.quantity,0)})},{action:"cart_updated"})}function Gl(a,{variantId:e,quantity:r,branchId:t=null}){const i=Number(r);return Number.isInteger(i)?a.update(n=>{const s=n.cart.findIndex(c=>c.variantId===e);if(s===-1)return{ok:!1,error:"کالا در سبد خرید یافت نشد."};if(i<=0)return n.cart.splice(s,1),{ok:!0,removed:!0};const o=t||n.settings.defaultStoreBranchId||"br-central",l=pr(n,e,o);return i>l?{ok:!1,error:`موجودی شعبه انتخاب‌شده برای این سایز فقط ${l} جفت است.`}:(n.cart[s].quantity=i,{ok:!0,quantity:i})},{action:"cart_updated"}):{ok:!1,error:"تعداد نامعتبر است."}}function jl(a,e){return a.update(r=>(r.cart=r.cart.filter(t=>t.variantId!==e),{ok:!0}),{action:"cart_updated"})}function yo(a,e=null){const r=e||a.settings.defaultStoreBranchId||"br-central",t=Object.fromEntries(a.products.map(f=>[f.id,f])),i=Object.fromEntries(a.productVariants.map(f=>[f.id,f])),n=a.cart.map(f=>{const h=i[f.variantId],d=h?t[h.productId]:null;if(!h||!d)return null;const _=pr(a,h.id,r),p=d.retailPrice,g=p*f.quantity;return{variantId:h.id,productId:d.id,productName:d.name,productCode:d.code,productImage:d.image,brand:d.brand,colorName:h.colorName,colorHex:h.colorHex,size:h.size,sku:h.sku,quantity:f.quantity,availableStock:_,hasStockIssue:f.quantity>_,unitPrice:p,lineTotal:g}}).filter(Boolean),s=n.reduce((f,h)=>f+h.quantity,0),o=n.reduce((f,h)=>f+h.lineTotal,0),l=o===0||o>=25e5?0:85e3,c=o+l,u=n.some(f=>f.hasStockIssue);return{branchId:r,items:n,totalPairs:s,subtotal:o,shippingCost:l,totalPayable:c,hasAnyStockIssue:u}}function ms(a){if(typeof a=="number")return Number.isFinite(a)?a:NaN;const e=mo(String(a??"").trim()).replace(/,/g,"");if(!e)return NaN;const r=Number(e);return Number.isFinite(r)?r:NaN}function Kl(a,{minLength:e=2,label:r="فیلد"}={}){const t=String(a??"").trim();return t.length<e?{valid:!1,error:`لطفاً ${r} را به‌درستی وارد کنید.`}:{valid:!0,value:t}}function Ql(a){const e=mo(String(a??"")).replace(/[\s-]/g,"");return/^09\d{9}$/.test(e)?{valid:!0,value:e}:{valid:!1,error:"شماره تماس آزمایشی باید ۱۱ رقم و با ۰۹ شروع شود."}}function dr(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function xo(a,e){a.prototype=Object.create(e.prototype),a.prototype.constructor=a,a.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Mt={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},cn={duration:.5,overwrite:!1,delay:0},ia,Ue,pe,Ft=1e8,le=1/Ft,Rs=Math.PI*2,Zl=Rs/4,Jl=0,wo=Math.sqrt,ec=Math.cos,tc=Math.sin,qe=function(e){return typeof e=="string"},xe=function(e){return typeof e=="function"},mr=function(e){return typeof e=="number"},na=function(e){return typeof e>"u"},ir=function(e){return typeof e=="object"},_t=function(e){return e!==!1},sa=function(){return typeof window<"u"},kn=function(e){return xe(e)||qe(e)},So=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},et=Array.isArray,rc=/random\([^)]+\)/g,ic=/,\s*/g,Ra=/(?:-?\.?\d|\.)+/gi,ko=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,vi=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,vs=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,To=/[+-]=-?[.\d]+/,nc=/[^,'"\[\]\s]+/gi,sc=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ge,Kt,Is,aa,At={},jn={},Co,$o=function(e){return(jn=Pi(e,At))&&bt},oa=function(e,r){return console.warn("Invalid property",e,"set to",r,"Missing plugin? gsap.registerPlugin()")},un=function(e,r){return!r&&console.warn(e)},Po=function(e,r){return e&&(At[e]=r)&&jn&&(jn[e]=r)||At},dn=function(){return 0},ac={suppressEvents:!0,isStart:!0,kill:!1},Fn={suppressEvents:!0,kill:!1},oc={suppressEvents:!0},la={},Mr=[],Es={},Oo,Tt={},bs={},Ia=30,Nn=[],ca="",ua=function(e){var r=e[0],t,i;if(ir(r)||xe(r)||(e=[e]),!(t=(r._gsap||{}).harness)){for(i=Nn.length;i--&&!Nn[i].targetTest(r););t=Nn[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Qo(e[i],t)))||e.splice(i,1);return e},Zr=function(e){return e._gsap||ua(Nt(e))[0]._gsap},zo=function(e,r,t){return(t=e[r])&&xe(t)?e[r]():na(t)&&e.getAttribute&&e.getAttribute(r)||t},gt=function(e,r){return(e=e.split(",")).forEach(r)||e},Te=function(e){return Math.round(e*1e5)/1e5||0},_e=function(e){return Math.round(e*1e7)/1e7||0},xi=function(e,r){var t=r.charAt(0),i=parseFloat(r.substr(2));return e=parseFloat(e),t==="+"?e+i:t==="-"?e-i:t==="*"?e*i:e/i},lc=function(e,r){for(var t=r.length,i=0;e.indexOf(r[i])<0&&++i<t;);return i<t},Kn=function(){var e=Mr.length,r=Mr.slice(0),t,i;for(Es={},Mr.length=0,t=0;t<e;t++)i=r[t],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},da=function(e){return!!(e._initted||e._startAt||e.add)},Mo=function(e,r,t,i){Mr.length&&!Ue&&Kn(),e.render(r,t,!!(Ue&&r<0&&da(e))),Mr.length&&!Ue&&Kn()},Ao=function(e){var r=parseFloat(e);return(r||r===0)&&(e+"").match(nc).length<2?r:qe(e)?e.trim():e},Do=function(e){return e},Dt=function(e,r){for(var t in r)t in e||(e[t]=r[t]);return e},cc=function(e){return function(r,t){for(var i in t)i in r||i==="duration"&&e||i==="ease"||(r[i]=t[i])}},Pi=function(e,r){for(var t in r)e[t]=r[t];return e},Ea=function a(e,r){for(var t in r)t!=="__proto__"&&t!=="constructor"&&t!=="prototype"&&(e[t]=ir(r[t])?a(e[t]||(e[t]={}),r[t]):r[t]);return e},Qn=function(e,r){var t={},i;for(i in e)i in r||(t[i]=e[i]);return t},Qi=function(e){var r=e.parent||ge,t=e.keyframes?cc(et(e.keyframes)):Dt;if(_t(e.inherit))for(;r;)t(e,r.vars.defaults),r=r.parent||r._dp;return e},uc=function(e,r){for(var t=e.length,i=t===r.length;i&&t--&&e[t]===r[t];);return t<0},Ro=function(e,r,t,i,n){var s=e[i],o;if(n)for(o=r[n];s&&s[n]>o;)s=s._prev;return s?(r._next=s._next,s._next=r):(r._next=e[t],e[t]=r),r._next?r._next._prev=r:e[i]=r,r._prev=s,r.parent=r._dp=e,r},us=function(e,r,t,i){t===void 0&&(t="_first"),i===void 0&&(i="_last");var n=r._prev,s=r._next;n?n._next=s:e[t]===r&&(e[t]=s),s?s._prev=n:e[i]===r&&(e[i]=n),r._next=r._prev=r.parent=null},Ir=function(e,r){e.parent&&(!r||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Jr=function(e,r){if(e&&(!r||r._end>e._dur||r._start<0))for(var t=e;t;)t._dirty=1,t=t.parent;return e},dc=function(e){for(var r=e.parent;r&&r.parent;)r._dirty=1,r.totalDuration(),r=r.parent;return e},Ls=function(e,r,t,i){return e._startAt&&(Ue?e._startAt.revert(Fn):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(r,!0,i))},fc=function a(e){return!e||e._ts&&a(e.parent)},La=function(e){return e._repeat?Oi(e._tTime,e=e.duration()+e._rDelay)*e:0},Oi=function(e,r){var t=Math.floor(e=_e(e/r));return e&&t===e?t-1:t},Zn=function(e,r){return(e-r._start)*r._ts+(r._ts>=0?0:r._dirty?r.totalDuration():r._tDur)},ds=function(e){return e._end=_e(e._start+(e._tDur/Math.abs(e._ts||e._rts||le)||0))},fs=function(e,r){var t=e._dp;return t&&t.smoothChildTiming&&e._ts&&(e._start=_e(t._time-(e._ts>0?r/e._ts:((e._dirty?e.totalDuration():e._tDur)-r)/-e._ts)),ds(e),t._dirty||Jr(t,e)),e},Io=function(e,r){var t;if((r._time||!r._dur&&r._initted||r._start<e._time&&(r._dur||!r.add))&&(t=Zn(e.rawTime(),r),(!r._dur||yn(0,r.totalDuration(),t)-r._tTime>le)&&r.render(t,!0)),Jr(e,r)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(t=e;t._dp;)t.rawTime()>=0&&t.totalTime(t._tTime),t=t._dp;e._zTime=-le}},Jt=function(e,r,t,i){return r.parent&&Ir(r),r._start=_e((mr(t)?t:!t&&Jn(r)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:t||e!==ge?It(e,t,r):e._time)+r._delay),r._end=_e(r._start+(r.totalDuration()/Math.abs(r.timeScale())||0)),Ro(e,r,"_first","_last",e._sort?"_start":0),Jn(r)||(e._recent=r),i||Io(e,r),e._ts<0&&fs(e,e._tTime),e},Eo=function(e,r){return(At.ScrollTrigger||oa("scrollTrigger",r))&&At.ScrollTrigger.create(r,e)},Lo=function(e,r,t,i,n){if(pa(e,r,n),!e._initted)return 1;if(!t&&e._pt&&!Ue&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Oo!==Pt.frame)return Mr.push(e),e._lazy=[n,i],1},pc=function a(e){var r=e.parent;return r&&r._ts&&r._initted&&!r._lock&&(r.rawTime()<0||a(r))},Jn=function(e){var r=e.data;return r==="isFromStart"||r==="isStart"},hc=function(e,r,t,i){var n=e.ratio,s=r<0||!r&&(!e._start&&pc(e)&&!(!e._initted&&Jn(e))||(e._ts<0||e._dp._ts<0)&&!Jn(e))?0:1,o=e._rDelay,l=0,c,u,f;if(o&&e._repeat&&(l=yn(0,e._tDur,r),u=Oi(l,o),e._yoyo&&u&1&&(s=1-s),u!==Oi(e._tTime,o)&&(n=1-s,e.vars.repeatRefresh&&e._initted&&e.invalidate())),s!==n||Ue||i||e._zTime===le||!r&&e._zTime){if(!e._initted&&Lo(e,r,i,t,l))return;for(f=e._zTime,e._zTime=r||(t?le:0),t||(t=r&&!f),e.ratio=s,e._from&&(s=1-s),e._time=0,e._tTime=l,c=e._pt;c;)c.r(s,c.d),c=c._next;r<0&&Ls(e,r,t,!0),e._onUpdate&&!t&&Ot(e,"onUpdate"),l&&e._repeat&&!t&&e.parent&&Ot(e,"onRepeat"),(r>=e._tDur||r<0)&&e.ratio===s&&(s&&Ir(e,1),!t&&!Ue&&(Ot(e,s?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=r)},_c=function(e,r,t){var i;if(t>r)for(i=e._first;i&&i._start<=t;){if(i.data==="isPause"&&i._start>r)return i;i=i._next}else for(i=e._last;i&&i._start>=t;){if(i.data==="isPause"&&i._start<r)return i;i=i._prev}},zi=function(e,r,t,i){var n=e._repeat,s=_e(r)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=s/e._dur),e._dur=s,e._tDur=n?n<0?1e10:_e(s*(n+1)+e._rDelay*n):s,o>0&&!i&&fs(e,e._tTime=e._tDur*o),e.parent&&ds(e),t||Jr(e.parent,e),e},Fa=function(e){return e instanceof pt?Jr(e):zi(e,e._dur)},gc={_start:0,endTime:dn,totalDuration:dn},It=function a(e,r,t){var i=e.labels,n=e._recent||gc,s=e.duration()>=Ft?n.endTime(!1):e._dur,o,l,c;return qe(r)&&(isNaN(r)||r in i)?(l=r.charAt(0),c=r.substr(-1)==="%",o=r.indexOf("="),l==="<"||l===">"?(o>=0&&(r=r.replace(/=/,"")),(l==="<"?n._start:n.endTime(n._repeat>=0))+(parseFloat(r.substr(1))||0)*(c?(o<0?n:t).totalDuration()/100:1)):o<0?(r in i||(i[r]=s),i[r]):(l=parseFloat(r.charAt(o-1)+r.substr(o+1)),c&&t&&(l=l/100*(et(t)?t[0]:t).totalDuration()),o>1?a(e,r.substr(0,o-1),t)+l:s+l)):r==null?s:+r},Zi=function(e,r,t){var i=mr(r[1]),n=(i?2:1)+(e<2?0:1),s=r[n],o,l;if(i&&(s.duration=r[1]),s.parent=t,e){for(o=s,l=t;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=_t(l.vars.inherit)&&l.parent;s.immediateRender=_t(o.immediateRender),e<2?s.runBackwards=1:s.startAt=r[n-1]}return new Oe(r[0],s,r[n+1])},Nr=function(e,r){return e||e===0?r(e):r},yn=function(e,r,t){return t<e?e:t>r?r:t},Ze=function(e,r){return!qe(e)||!(r=sc.exec(e))?"":r[1]},mc=function(e,r,t){return Nr(t,function(i){return yn(e,r,i)})},Fs=[].slice,Fo=function(e,r){return e&&ir(e)&&"length"in e&&(!r&&!e.length||e.length-1 in e&&ir(e[0]))&&!e.nodeType&&e!==Kt},vc=function(e,r,t){return t===void 0&&(t=[]),e.forEach(function(i){var n;return qe(i)&&!r||Fo(i,1)?(n=t).push.apply(n,Nt(i)):t.push(i)})||t},Nt=function(e,r,t){return pe&&!r&&pe.selector?pe.selector(e):qe(e)&&!t&&(Is||!Mi())?Fs.call((r||aa).querySelectorAll(e),0):et(e)?vc(e,t):Fo(e)?Fs.call(e,0):e?[e]:[]},Ns=function(e){return e=Nt(e)[0]||un("Invalid scope")||{},function(r){var t=e.current||e.nativeElement||e;return Nt(r,t.querySelectorAll?t:t===e?un("Invalid scope")||aa.createElement("div"):e)}},No=function(e){return e.sort(function(){return .5-Math.random()})},qo=function(e){if(xe(e))return e;var r=ir(e)?e:{each:e},t=ei(r.ease),i=r.from||0,n=parseFloat(r.base)||0,s={},o=i>0&&i<1,l=isNaN(i)||o,c=r.axis,u=i,f=i;return qe(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],f=i[1]),function(h,d,_){var p=(_||r).length,g=s[p],k,m,y,b,T,w,x,P,C;if(!g){if(C=r.grid==="auto"?0:(r.grid||[1,Ft])[1],!C){for(x=-Ft;x<(x=_[C++].getBoundingClientRect().left)&&C<p;);C<p&&C--}for(g=s[p]=[],k=l?Math.min(C,p)*u-.5:i%C,m=C===Ft?0:l?p*f/C-.5:i/C|0,x=0,P=Ft,w=0;w<p;w++)y=w%C-k,b=m-(w/C|0),g[w]=T=c?Math.abs(c==="y"?b:y):wo(y*y+b*b),T>x&&(x=T),T<P&&(P=T);i==="random"&&No(g),g.max=x-P,g.min=P,g.v=p=(parseFloat(r.amount)||parseFloat(r.each)*(C>p?p-1:c?c==="y"?p/C:C:Math.max(C,p/C))||0)*(i==="edges"?-1:1),g.b=p<0?n-p:n,g.u=Ze(r.amount||r.each)||0,t=t&&p<0?Mc(t):t}return p=(g[h]-g.min)/g.max||0,_e(g.b+(t?t(p):p)*g.v)+g.u}},qs=function(e){var r=Math.pow(10,((e+"").split(".")[1]||"").length);return function(t){var i=_e(Math.round(parseFloat(t)/e)*e*r);return(i-i%1)/r+(mr(t)?0:Ze(t))}},Bo=function(e,r){var t=et(e),i,n;return!t&&ir(e)&&(i=t=e.radius||Ft,e.values?(e=Nt(e.values),(n=!mr(e[0]))&&(i*=i)):e=qs(e.increment)),Nr(r,t?xe(e)?function(s){return n=e(s),Math.abs(n-s)<=i?n:s}:function(s){for(var o=parseFloat(n?s.x:s),l=parseFloat(n?s.y:0),c=Ft,u=0,f=e.length,h,d;f--;)n?(h=e[f].x-o,d=e[f].y-l,h=h*h+d*d):h=Math.abs(e[f]-o),h<c&&(c=h,u=f);return u=!i||c<=i?e[u]:s,n||u===s||mr(s)?u:u+Ze(s)}:qs(e))},Yo=function(e,r,t,i){return Nr(et(e)?!r:t===!0?!!(t=0):!i,function(){return et(e)?e[~~(Math.random()*e.length)]:(t=t||1e-5)&&(i=t<1?Math.pow(10,(t+"").length-2):1)&&Math.floor(Math.round((e-t/2+Math.random()*(r-e+t*.99))/t)*t*i)/i})},bc=function(){for(var e=arguments.length,r=new Array(e),t=0;t<e;t++)r[t]=arguments[t];return function(i){return r.reduce(function(n,s){return s(n)},i)}},yc=function(e,r){return function(t){return e(parseFloat(t))+(r||Ze(t))}},xc=function(e,r,t){return Uo(e,r,0,1,t)},Xo=function(e,r,t){return Nr(t,function(i){return e[~~r(i)]})},wc=function a(e,r,t){var i=r-e;return et(e)?Xo(e,a(0,e.length),r):Nr(t,function(n){return(i+(n-e)%i)%i+e})},Sc=function a(e,r,t){var i=r-e,n=i*2;return et(e)?Xo(e,a(0,e.length-1),r):Nr(t,function(s){return s=(n+(s-e)%n)%n||0,e+(s>i?n-s:s)})},fn=function(e){return e.replace(rc,function(r){var t=r.indexOf("[")+1,i=r.substring(t||7,t?r.indexOf("]"):r.length-1).split(ic);return Yo(t?i:+i[0],t?0:+i[1],+i[2]||1e-5)})},Uo=function(e,r,t,i,n){var s=r-e,o=i-t;return Nr(n,function(l){return t+((l-e)/s*o||0)})},kc=function a(e,r,t,i){var n=isNaN(e+r)?0:function(d){return(1-d)*e+d*r};if(!n){var s=qe(e),o={},l,c,u,f,h;if(t===!0&&(i=1)&&(t=null),s)e={p:e},r={p:r};else if(et(e)&&!et(r)){for(u=[],f=e.length,h=f-2,c=1;c<f;c++)u.push(a(e[c-1],e[c]));f--,n=function(_){_*=f;var p=Math.min(h,~~_);return u[p](_-p)},t=r}else i||(e=Pi(et(e)?[]:{},e));if(!u){for(l in r)fa.call(o,e,l,"get",r[l]);n=function(_){return ga(_,o)||(s?e.p:e)}}}return Nr(t,n)},Na=function(e,r,t){var i=e.labels,n=Ft,s,o,l;for(s in i)o=i[s]-r,o<0==!!t&&o&&n>(o=Math.abs(o))&&(l=s,n=o);return l},Ot=function(e,r,t){var i=e.vars,n=i[r],s=pe,o=e._ctx,l,c,u;if(n)return l=i[r+"Params"],c=i.callbackScope||e,t&&Mr.length&&Kn(),o&&(pe=o),u=l?n.apply(c,l):n.call(c),pe=s,u},Bi=function(e){return Ir(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Ue),e.progress()<1&&Ot(e,"onInterrupt"),e},bi,Ho=[],Vo=function(e){if(e)if(e=!e.name&&e.default||e,sa()||e.headless){var r=e.name,t=xe(e),i=r&&!t&&e.init?function(){this._props=[]}:e,n={init:dn,render:ga,add:fa,kill:Bc,modifier:qc,rawVars:0},s={targetTest:0,get:0,getSetter:_a,aliases:{},register:0};if(Mi(),e!==i){if(Tt[r])return;Dt(i,Dt(Qn(e,n),s)),Pi(i.prototype,Pi(n,Qn(e,s))),Tt[i.prop=r]=i,e.targetTest&&(Nn.push(i),la[r]=1),r=(r==="css"?"CSS":r.charAt(0).toUpperCase()+r.substr(1))+"Plugin"}Po(r,i),e.register&&e.register(bt,i,mt)}else Ho.push(e)},ue=255,Yi={aqua:[0,ue,ue],lime:[0,ue,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ue],navy:[0,0,128],white:[ue,ue,ue],olive:[128,128,0],yellow:[ue,ue,0],orange:[ue,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ue,0,0],pink:[ue,192,203],cyan:[0,ue,ue],transparent:[ue,ue,ue,0]},ys=function(e,r,t){return e+=e<0?1:e>1?-1:0,(e*6<1?r+(t-r)*e*6:e<.5?t:e*3<2?r+(t-r)*(2/3-e)*6:r)*ue+.5|0},Wo=function(e,r,t){var i=e?mr(e)?[e>>16,e>>8&ue,e&ue]:0:Yi.black,n,s,o,l,c,u,f,h,d,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Yi[e])i=Yi[e];else if(e.charAt(0)==="#"){if(e.length<6&&(n=e.charAt(1),s=e.charAt(2),o=e.charAt(3),e="#"+n+n+s+s+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&ue,i&ue,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&ue,e&ue]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(Ra),!r)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,s=u<=.5?u*(c+1):u+c-u*c,n=u*2-s,i.length>3&&(i[3]*=1),i[0]=ys(l+1/3,n,s),i[1]=ys(l,n,s),i[2]=ys(l-1/3,n,s);else if(~e.indexOf("="))return i=e.match(ko),t&&i.length<4&&(i[3]=1),i}else i=e.match(Ra)||Yi.transparent;i=i.map(Number)}return r&&!_&&(n=i[0]/ue,s=i[1]/ue,o=i[2]/ue,f=Math.max(n,s,o),h=Math.min(n,s,o),u=(f+h)/2,f===h?l=c=0:(d=f-h,c=u>.5?d/(2-f-h):d/(f+h),l=f===n?(s-o)/d+(s<o?6:0):f===s?(o-n)/d+2:(n-s)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),t&&i.length<4&&(i[3]=1),i},Go=function(e){var r=[],t=[],i=-1;return e.split(Ar).forEach(function(n){var s=n.match(vi)||[];r.push.apply(r,s),t.push(i+=s.length+1)}),r.c=t,r},qa=function(e,r,t){var i="",n=(e+i).match(Ar),s=r?"hsla(":"rgba(",o=0,l,c,u,f;if(!n)return e;if(n=n.map(function(h){return(h=Wo(h,r,1))&&s+(r?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),t&&(u=Go(e),l=t.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Ar,"1").split(vi),f=c.length-1;o<f;o++)i+=c[o]+(~l.indexOf(o)?n.shift()||s+"0,0,0,0)":(u.length?u:n.length?n:t).shift());if(!c)for(c=e.split(Ar),f=c.length-1;o<f;o++)i+=c[o]+n[o];return i+c[f]},Ar=(function(){var a="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Yi)a+="|"+e+"\\b";return new RegExp(a+")","gi")})(),Tc=/hsl[a]?\(/,jo=function(e){var r=e.join(" "),t;if(Ar.lastIndex=0,Ar.test(r))return t=Tc.test(r),e[1]=qa(e[1],t),e[0]=qa(e[0],t,Go(e[1])),!0},pn,Pt=(function(){var a=Date.now,e=500,r=33,t=a(),i=t,n=1e3/240,s=n,o=[],l,c,u,f,h,d,_=function p(g){var k=a()-i,m=g===!0,y,b,T,w;if((k>e||k<0)&&(t+=k-r),i+=k,T=i-t,y=T-s,(y>0||m)&&(w=++f.frame,h=T-f.time*1e3,f.time=T=T/1e3,s+=y+(y>=n?0:n-y),b=1),m||(l=c(p)),b)for(d=0;d<o.length;d++)o[d](T,h,w,g)};return f={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(g){return h/(1e3/(g||60))},wake:function(){Co&&(!Is&&sa()&&(Kt=Is=window,aa=Kt.document||{},At.gsap=bt,(Kt.gsapVersions||(Kt.gsapVersions=[])).push(bt.version),$o(jn||Kt.GreenSockGlobals||!Kt.gsap&&Kt||{}),Ho.forEach(Vo)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(g){return setTimeout(g,s-f.time*1e3+1|0)},pn=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),pn=0,c=dn},lagSmoothing:function(g,k){e=g||1/0,r=Math.min(k||33,e)},fps:function(g){n=1e3/(g||240),s=f.time*1e3+n},add:function(g,k,m){var y=k?function(b,T,w,x){g(b,T,w,x),f.remove(y)}:g;return f.remove(g),o[m?"unshift":"push"](y),Mi(),y},remove:function(g,k){~(k=o.indexOf(g))&&o.splice(k,1)&&d>=k&&d--},_listeners:o},f})(),Mi=function(){return!pn&&Pt.wake()},J={},Cc=/^[\d.\-M][\d.\-,\s]/,$c=/["']/g,Pc=function(e){for(var r={},t=e.substr(1,e.length-3).split(":"),i=t[0],n=1,s=t.length,o,l,c;n<s;n++)l=t[n],o=n!==s-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),r[i]=isNaN(c)?c.replace($c,"").trim():+c,i=l.substr(o+1).trim();return r},Oc=function(e){var r=e.indexOf("(")+1,t=e.indexOf(")"),i=e.indexOf("(",r);return e.substring(r,~i&&i<t?e.indexOf(")",t+1):t)},zc=function(e){var r=(e+"").split("("),t=J[r[0]];return t&&r.length>1&&t.config?t.config.apply(null,~e.indexOf("{")?[Pc(r[1])]:Oc(e).split(",").map(Ao)):J._CE&&Cc.test(e)?J._CE("",e):t},Mc=function(e){return function(r){return 1-e(1-r)}},ei=function(e,r){return e&&(xe(e)?e:J[e]||zc(e))||r},li=function(e,r,t,i){t===void 0&&(t=function(l){return 1-r(1-l)}),i===void 0&&(i=function(l){return l<.5?r(l*2)/2:1-r((1-l)*2)/2});var n={easeIn:r,easeOut:t,easeInOut:i},s;return gt(e,function(o){J[o]=At[o]=n,J[s=o.toLowerCase()]=t;for(var l in n)J[s+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=J[o+"."+l]=n[l]}),n},Ko=function(e){return function(r){return r<.5?(1-e(1-r*2))/2:.5+e((r-.5)*2)/2}},xs=function a(e,r,t){var i=r>=1?r:1,n=(t||(e?.3:.45))/(r<1?r:1),s=n/Rs*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*tc((u-s)*n)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Ko(o);return n=Rs/n,l.config=function(c,u){return a(e,c,u)},l},ws=function a(e,r){r===void 0&&(r=1.70158);var t=function(s){return s?--s*s*((r+1)*s+r)+1:0},i=e==="out"?t:e==="in"?function(n){return 1-t(1-n)}:Ko(t);return i.config=function(n){return a(e,n)},i};gt("Linear,Quad,Cubic,Quart,Quint,Strong",function(a,e){var r=e<5?e+1:e;li(a+",Power"+(r-1),e?function(t){return Math.pow(t,r)}:function(t){return t},function(t){return 1-Math.pow(1-t,r)},function(t){return t<.5?Math.pow(t*2,r)/2:1-Math.pow((1-t)*2,r)/2})});J.Linear.easeNone=J.none=J.Linear.easeIn;li("Elastic",xs("in"),xs("out"),xs());(function(a,e){var r=1/e,t=2*r,i=2.5*r,n=function(o){return o<r?a*o*o:o<t?a*Math.pow(o-1.5/e,2)+.75:o<i?a*(o-=2.25/e)*o+.9375:a*Math.pow(o-2.625/e,2)+.984375};li("Bounce",function(s){return 1-n(1-s)},n)})(7.5625,2.75);li("Expo",function(a){return Math.pow(2,10*(a-1))*a+a*a*a*a*a*a*(1-a)});li("Circ",function(a){return-(wo(1-a*a)-1)});li("Sine",function(a){return a===1?1:-ec(a*Zl)+1});li("Back",ws("in"),ws("out"),ws());J.SteppedEase=J.steps=At.SteppedEase={config:function(e,r){e===void 0&&(e=1);var t=1/e,i=e+(r?0:1),n=r?1:0,s=1-le;return function(o){return((i*yn(0,s,o)|0)+n)*t}}};cn.ease=J["quad.out"];gt("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(a){return ca+=a+","+a+"Params,"});var Qo=function(e,r){this.id=Jl++,e._gsap=this,this.target=e,this.harness=r,this.get=r?r.get:zo,this.set=r?r.getSetter:_a},hn=(function(){function a(r){this.vars=r,this._delay=+r.delay||0,(this._repeat=r.repeat===1/0?-2:r.repeat||0)&&(this._rDelay=r.repeatDelay||0,this._yoyo=!!r.yoyo||!!r.yoyoEase),this._ts=1,zi(this,+r.duration,1,1),this.data=r.data,pe&&(this._ctx=pe,pe.data.push(this)),pn||Pt.wake()}var e=a.prototype;return e.delay=function(t){return t||t===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+t-this._delay),this._delay=t,this):this._delay},e.duration=function(t){return arguments.length?this.totalDuration(this._repeat>0?t+(t+this._rDelay)*this._repeat:t):this.totalDuration()&&this._dur},e.totalDuration=function(t){return arguments.length?(this._dirty=0,zi(this,this._repeat<0?t:(t-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(t,i){if(Mi(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(fs(this,t),!n._dp||n.parent||Io(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&t<this._tDur||this._ts<0&&t>0||!this._tDur&&!t)&&Jt(this._dp,this,this._start-this._delay)}return(this._tTime!==t||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===le||!this._initted&&this._dur&&t||!t&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=t),Mo(this,t,i)),this},e.time=function(t,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),t+La(this))%(this._dur+this._rDelay)||(t?this._dur:0),i):this._time},e.totalProgress=function(t,i){return arguments.length?this.totalTime(this.totalDuration()*t,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(t,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-t:t)+La(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(t,i){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(t-1)*n,i):this._repeat?Oi(this._tTime,n)+1:1},e.timeScale=function(t,i){if(!arguments.length)return this._rts===-le?0:this._rts;if(this._rts===t)return this;var n=this.parent&&this._ts?Zn(this.parent._time,this):this._tTime,s=this._rts<0;this._rts=+t||0,this._ts=this._ps||t===-le?0:this._rts;var o=this.totalDuration();return(s!==this._rts<0||n>0&&n<o)&&this.totalTime(yn(-Math.abs(this._delay),o,n),i!==!1),ds(this),dc(this)},e.paused=function(t){if(!arguments.length)return this._ps;if(this._ps!==t)if(this._ps=t,t)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Mi(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==le,s;if(n)for(this._tTime-=le,s=this._first;s;){if(!s._dur&&s._zTime<0&&s._ts&&s._start<=i+le){n=!1;break}s=s._next}this.totalTime(i,n)}return this},e.startTime=function(t){if(arguments.length){this._start=_e(t);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Jt(i,this,this._start-this._delay),this}return this._start},e.endTime=function(t){return this._start+(_t(t)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(t){var i=this.parent||this._dp;return i?t&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Zn(i.rawTime(t),this):this._tTime:this._tTime},e.revert=function(t){t===void 0&&(t=oc);var i=Ue;return Ue=t,da(this)&&(this.timeline&&this.timeline.revert(t),this.totalTime(-.01,t.suppressEvents)),this.data!=="nested"&&t.kill!==!1&&this.kill(),Ue=i,this},e.globalTime=function(t){for(var i=this,n=arguments.length?t:i.rawTime();i;)n=i._start+n/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(t):n},e.repeat=function(t){return arguments.length?(this._repeat=t===1/0?-2:t,Fa(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(t){if(arguments.length){var i=this._time;return this._rDelay=t,Fa(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(t){return arguments.length?(this._yoyo=t,this):this._yoyo},e.seek=function(t,i){return this.totalTime(It(this,t),_t(i))},e.restart=function(t,i){return this.play().totalTime(t?-this._delay:0,_t(i)),this._dur||(this._zTime=-le),this},e.play=function(t,i){return t!=null&&this.seek(t,i),this.reversed(!1).paused(!1)},e.reverse=function(t,i){return t!=null&&this.seek(t||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(t,i){return t!=null&&this.seek(t,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(t){return arguments.length?(!!t!==this.reversed()&&this.timeScale(-this._rts||(t?-le:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-le,this},e.isActive=function(){var t=this.parent||this._dp,i=this._start,n;return!!(!t||this._ts&&this._initted&&t.isActive()&&(n=t.rawTime(!0))>=i&&n<this.endTime(!0)-le)},e.eventCallback=function(t,i,n){var s=this.vars;return arguments.length>1?(i?(s[t]=i,n&&(s[t+"Params"]=n),t==="onUpdate"&&(this._onUpdate=i)):delete s[t],this):s[t]},e.then=function(t){var i=this,n=i._prom;return new Promise(function(s){var o=xe(t)?t:Do,l=function(){var u=i.then;i.then=null,n&&n(),xe(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),s(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Bi(this)},a})();Dt(hn.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-le,_prom:0,_ps:!1,_rts:1});var pt=(function(a){xo(e,a);function e(t,i){var n;return t===void 0&&(t={}),n=a.call(this,t)||this,n.labels={},n.smoothChildTiming=!!t.smoothChildTiming,n.autoRemoveChildren=!!t.autoRemoveChildren,n._sort=_t(t.sortChildren),ge&&Jt(t.parent||ge,dr(n),i),t.reversed&&n.reverse(),t.paused&&n.paused(!0),t.scrollTrigger&&Eo(dr(n),t.scrollTrigger),n}var r=e.prototype;return r.to=function(i,n,s){return Zi(0,arguments,this),this},r.from=function(i,n,s){return Zi(1,arguments,this),this},r.fromTo=function(i,n,s,o){return Zi(2,arguments,this),this},r.set=function(i,n,s){return n.duration=0,n.parent=this,Qi(n).repeatDelay||(n.repeat=0),n.immediateRender=!!n.immediateRender,new Oe(i,n,It(this,s),1),this},r.call=function(i,n,s){return Jt(this,Oe.delayedCall(0,i,n),s)},r.staggerTo=function(i,n,s,o,l,c,u){return s.duration=n,s.stagger=s.stagger||o,s.onComplete=c,s.onCompleteParams=u,s.parent=this,new Oe(i,s,It(this,l)),this},r.staggerFrom=function(i,n,s,o,l,c,u){return s.runBackwards=1,Qi(s).immediateRender=_t(s.immediateRender),this.staggerTo(i,n,s,o,l,c,u)},r.staggerFromTo=function(i,n,s,o,l,c,u,f){return o.startAt=s,Qi(o).immediateRender=_t(o.immediateRender),this.staggerTo(i,n,o,l,c,u,f)},r.render=function(i,n,s){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:_e(i),f=this._zTime<0!=i<0&&(this._initted||!c),h,d,_,p,g,k,m,y,b,T,w,x;if(this!==ge&&u>l&&i>=0&&(u=l),u!==this._tTime||s||f){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),h=u,b=this._start,y=this._ts,k=!y,f&&(c||(o=this._zTime),(i||!n)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,n,s);if(h=_e(u%g),u===l?(p=this._repeat,h=c):(T=_e(u/g),p=~~T,p&&p===T&&(h=c,p--),h>c&&(h=c)),T=Oi(this._tTime,g),!o&&this._tTime&&T!==p&&this._tTime-T*g-this._dur<=0&&(T=p),w&&p&1&&(h=c-h,x=1),p!==T&&!this._lock){var P=w&&T&1,C=P===(w&&p&1);if(p<T&&(P=!P),o=P?0:u%c?c:u,this._lock=1,this.render(o||(x?0:_e(p*g)),n,!c)._lock=0,this._tTime=u,!n&&this.parent&&Ot(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,T=p),o&&o!==this._time||k!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,o=P?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!k)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=_c(this,_e(o),_e(h)),m&&(u-=h-(h=m._start))),this._tTime=u,this._time=h,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!n&&!T&&(Ot(this,"onStart"),this._tTime!==u))return this;if(h>=o&&i>=0)for(d=this._first;d;){if(_=d._next,(d._act||h>=d._start)&&d._ts&&m!==d){if(d.parent!==this)return this.render(i,n,s);if(d.render(d._ts>0?(h-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(h-d._start)*d._ts,n,s),h!==this._time||!this._ts&&!k){m=0,_&&(u+=this._zTime=-le);break}}d=_}else{d=this._last;for(var $=i<0?i:h;d;){if(_=d._prev,(d._act||$<=d._end)&&d._ts&&m!==d){if(d.parent!==this)return this.render(i,n,s);if(d.render(d._ts>0?($-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+($-d._start)*d._ts,n,s||Ue&&da(d)),h!==this._time||!this._ts&&!k){m=0,_&&(u+=this._zTime=$?-le:le);break}}d=_}}if(m&&!n&&(this.pause(),m.render(h>=o?0:-le)._zTime=h>=o?1:-1,this._ts))return this._start=b,ds(this),this.render(i,n,s);this._onUpdate&&!n&&Ot(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(b===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Ir(this,1),!n&&!(i<0&&!o)&&(u||o||!l)&&(Ot(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},r.add=function(i,n){var s=this;if(mr(n)||(n=It(this,n,i)),!(i instanceof hn)){if(et(i))return i.forEach(function(o){return s.add(o,n)}),this;if(qe(i))return this.addLabel(i,n);if(xe(i))i=Oe.delayedCall(0,i);else return this}return this!==i?Jt(this,i,n):this},r.getChildren=function(i,n,s,o){i===void 0&&(i=!0),n===void 0&&(n=!0),s===void 0&&(s=!0),o===void 0&&(o=-Ft);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Oe?n&&l.push(c):(s&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,n,s)))),c=c._next;return l},r.getById=function(i){for(var n=this.getChildren(1,1,1),s=n.length;s--;)if(n[s].vars.id===i)return n[s]},r.remove=function(i){return qe(i)?this.removeLabel(i):xe(i)?this.killTweensOf(i):(i.parent===this&&us(this,i),i===this._recent&&(this._recent=this._last),Jr(this))},r.totalTime=function(i,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=_e(Pt.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),a.prototype.totalTime.call(this,i,n),this._forcing=0,this):this._tTime},r.addLabel=function(i,n){return this.labels[i]=It(this,n),this},r.removeLabel=function(i){return delete this.labels[i],this},r.addPause=function(i,n,s){var o=Oe.delayedCall(0,n||dn,s);return o.data="isPause",this._hasPause=1,Jt(this,o,It(this,i))},r.removePause=function(i){var n=this._first;for(i=It(this,i);n;)n._start===i&&n.data==="isPause"&&Ir(n),n=n._next},r.killTweensOf=function(i,n,s){for(var o=this.getTweensOf(i,s),l=o.length;l--;)Cr!==o[l]&&o[l].kill(i,n);return this},r.getTweensOf=function(i,n){for(var s=[],o=Nt(i),l=this._first,c=mr(n),u;l;)l instanceof Oe?lc(l._targets,o)&&(c?(!Cr||l._initted&&l._ts)&&l.globalTime(0)<=n&&l.globalTime(l.totalDuration())>n:!n||l.isActive())&&s.push(l):(u=l.getTweensOf(o,n)).length&&s.push.apply(s,u),l=l._next;return s},r.tweenTo=function(i,n){n=n||{};var s=this,o=It(s,i),l=n,c=l.startAt,u=l.onStart,f=l.onStartParams,h=l.immediateRender,d,_=Oe.to(s,Dt({ease:n.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:n.duration||Math.abs((o-(c&&"time"in c?c.time:s._time))/s.timeScale())||le,onStart:function(){if(s.pause(),!d){var g=n.duration||Math.abs((o-(c&&"time"in c?c.time:s._time))/s.timeScale());_._dur!==g&&zi(_,g,0,1).render(_._time,!0,!0),d=1}u&&u.apply(_,f||[])}},n));return h?_.render(0):_},r.tweenFromTo=function(i,n,s){return this.tweenTo(n,Dt({startAt:{time:It(this,i)}},s))},r.recent=function(){return this._recent},r.nextLabel=function(i){return i===void 0&&(i=this._time),Na(this,It(this,i))},r.previousLabel=function(i){return i===void 0&&(i=this._time),Na(this,It(this,i),1)},r.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+le)},r.shiftChildren=function(i,n,s){s===void 0&&(s=0);var o=this._first,l=this.labels,c;for(i=_e(i);o;)o._start>=s&&(o._start+=i,o._end+=i),o=o._next;if(n)for(c in l)l[c]>=s&&(l[c]+=i);return Jr(this)},r.invalidate=function(i){var n=this._first;for(this._lock=0;n;)n.invalidate(i),n=n._next;return a.prototype.invalidate.call(this,i)},r.clear=function(i){i===void 0&&(i=!0);for(var n=this._first,s;n;)s=n._next,this.remove(n),n=s;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Jr(this)},r.totalDuration=function(i){var n=0,s=this,o=s._last,l=Ft,c,u,f;if(arguments.length)return s.timeScale((s._repeat<0?s.duration():s.totalDuration())/(s.reversed()?-i:i));if(s._dirty){for(f=s.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&s._sort&&o._ts&&!s._lock?(s._lock=1,Jt(s,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(n-=u,(!f&&!s._dp||f&&f.smoothChildTiming)&&(s._start+=_e(u/s._ts),s._time-=u,s._tTime-=u),s.shiftChildren(-u,!1,-1/0),l=0),o._end>n&&o._ts&&(n=o._end),o=c;zi(s,s===ge&&s._time>n?s._time:n,1,1),s._dirty=0}return s._tDur},e.updateRoot=function(i){if(ge._ts&&(Mo(ge,Zn(i,ge)),Oo=Pt.frame),Pt.frame>=Ia){Ia+=Mt.autoSleep||120;var n=ge._first;if((!n||!n._ts)&&Mt.autoSleep&&Pt._listeners.length<2){for(;n&&!n._ts;)n=n._next;n||Pt.sleep()}}},e})(hn);Dt(pt.prototype,{_lock:0,_hasPause:0,_forcing:0});var Ac=function(e,r,t,i,n,s,o){var l=new mt(this._pt,e,r,0,1,rl,null,n),c=0,u=0,f,h,d,_,p,g,k,m;for(l.b=t,l.e=i,t+="",i+="",(k=~i.indexOf("random("))&&(i=fn(i)),s&&(m=[t,i],s(m,e,r),t=m[0],i=m[1]),h=t.match(vs)||[];f=vs.exec(i);)_=f[0],p=i.substring(c,f.index),d?d=(d+1)%5:p.substr(-5)==="rgba("&&(d=1),_!==h[u++]&&(g=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:p||u===1?p:",",s:g,c:_.charAt(1)==="="?xi(g,_)-g:parseFloat(_)-g,m:d&&d<4?Math.round:0},c=vs.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(To.test(i)||k)&&(l.e=0),this._pt=l,l},fa=function(e,r,t,i,n,s,o,l,c,u){xe(i)&&(i=i(n||0,e,s));var f=e[r],h=t!=="get"?t:xe(f)?c?e[r.indexOf("set")||!xe(e["get"+r.substr(3)])?r:"get"+r.substr(3)](c):e[r]():f,d=xe(f)?c?Lc:el:ha,_;if(qe(i)&&(~i.indexOf("random(")&&(i=fn(i)),i.charAt(1)==="="&&(_=xi(h,i)+(Ze(h)||0),(_||_===0)&&(i=_))),!u||h!==i||Bs)return!isNaN(h*i)&&i!==""?(_=new mt(this._pt,e,r,+h||0,i-(h||0),typeof f=="boolean"?Nc:tl,0,d),c&&(_.fp=c),o&&_.modifier(o,this,e),this._pt=_):(!f&&!(r in e)&&oa(r,i),Ac.call(this,e,r,h,i,d,l||Mt.stringFilter,c))},Dc=function(e,r,t,i,n){if(xe(e)&&(e=Ji(e,n,r,t,i)),!ir(e)||e.style&&e.nodeType||et(e)||So(e))return qe(e)?Ji(e,n,r,t,i):e;var s={},o;for(o in e)s[o]=Ji(e[o],n,r,t,i);return s},Zo=function(e,r,t,i,n,s){var o,l,c,u;if(Tt[e]&&(o=new Tt[e]).init(n,o.rawVars?r[e]:Dc(r[e],i,n,s,t),t,i,s)!==!1&&(t._pt=l=new mt(t._pt,n,e,0,1,o.render,o,0,o.priority),t!==bi))for(c=t._ptLookup[t._targets.indexOf(n)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Cr,Bs,pa=function a(e,r,t){var i=e.vars,n=i.ease,s=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,h=i.keyframes,d=i.autoRevert,_=e._dur,p=e._startAt,g=e._targets,k=e.parent,m=k&&k.data==="nested"?k.vars.targets:g,y=e._overwrite==="auto"&&!ia,b=e.timeline,T=i.easeReverse||f,w,x,P,C,$,F,M,j,E,Y,W,D,Q;if(b&&(!h||!n)&&(n="none"),e._ease=ei(n,cn.ease),e._rEase=T&&(ei(T)||e._ease),e._from=!b&&!!i.runBackwards,e._from&&(e.ratio=1),!b||h&&!i.stagger){if(j=g[0]?Zr(g[0]).harness:0,D=j&&i[j.prop],w=Qn(i,la),p&&(p._zTime<0&&p.progress(1),r<0&&u&&o&&!d?p.render(-1,!0):p.revert(u&&_?Fn:ac),p._lazy=0),s){if(Ir(e._startAt=Oe.set(g,Dt({data:"isStart",overwrite:!1,parent:k,immediateRender:!0,lazy:!p&&_t(l),startAt:null,delay:0,onUpdate:c&&function(){return Ot(e,"onUpdate")},stagger:0},s))),e._startAt._dp=0,e._startAt._sat=e,r<0&&(Ue||!o&&!d)&&e._startAt.revert(Fn),o&&_&&r<=0&&t<=0){r&&(e._zTime=r);return}}else if(u&&_&&!p){if(r&&(o=!1),P=Dt({overwrite:!1,data:"isFromStart",lazy:o&&!p&&_t(l),immediateRender:o,stagger:0,parent:k},w),D&&(P[j.prop]=D),Ir(e._startAt=Oe.set(g,P)),e._startAt._dp=0,e._startAt._sat=e,r<0&&(Ue?e._startAt.revert(Fn):e._startAt.render(-1,!0)),e._zTime=r,!o)a(e._startAt,le,le);else if(!r)return}for(e._pt=e._ptCache=0,l=_&&_t(l)||l&&!_,x=0;x<g.length;x++){if($=g[x],M=$._gsap||ua(g)[x]._gsap,e._ptLookup[x]=Y={},Es[M.id]&&Mr.length&&Kn(),W=m===g?x:m.indexOf($),j&&(E=new j).init($,D||w,e,W,m)!==!1&&(e._pt=C=new mt(e._pt,$,E.name,0,1,E.render,E,0,E.priority),E._props.forEach(function(ie){Y[ie]=C}),E.priority&&(F=1)),!j||D)for(P in w)Tt[P]&&(E=Zo(P,w,e,W,$,m))?E.priority&&(F=1):Y[P]=C=fa.call(e,$,P,"get",w[P],W,m,0,i.stringFilter);e._op&&e._op[x]&&e.kill($,e._op[x]),y&&e._pt&&(Cr=e,ge.killTweensOf($,Y,e.globalTime(r)),Q=!e.parent,Cr=0),e._pt&&l&&(Es[M.id]=1)}F&&il(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!Q,h&&r<=0&&b.render(Ft,!0,!0)},Rc=function(e,r,t,i,n,s,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[r],u,f,h,d;if(!c)for(c=e._ptCache[r]=[],h=e._ptLookup,d=e._targets.length;d--;){if(u=h[d][r],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==r&&u.fp!==r;)u=u._next;if(!u)return Bs=1,e.vars[r]="+=0",pa(e,o),Bs=0,l?un(r+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)f=c[d],u=f._pt||f,u.s=(i||i===0)&&!n?i:u.s+(i||0)+s*u.c,u.c=t-u.s,f.e&&(f.e=Te(t)+Ze(f.e)),f.b&&(f.b=u.s+Ze(f.b))},Ic=function(e,r){var t=e[0]?Zr(e[0]).harness:0,i=t&&t.aliases,n,s,o,l;if(!i)return r;n=Pi({},r);for(s in i)if(s in n)for(l=i[s].split(","),o=l.length;o--;)n[l[o]]=n[s];return n},Ec=function(e,r,t,i){var n=r.ease||i||"power1.inOut",s,o;if(et(r))o=t[e]||(t[e]=[]),r.forEach(function(l,c){return o.push({t:c/(r.length-1)*100,v:l,e:n})});else for(s in r)o=t[s]||(t[s]=[]),s==="ease"||o.push({t:parseFloat(e),v:r[s],e:n})},Ji=function(e,r,t,i,n){return xe(e)?e.call(r,t,i,n):qe(e)&&~e.indexOf("random(")?fn(e):e},es=ca+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Jo={};gt(es+",id,stagger,delay,duration,paused,scrollTrigger",function(a){return Jo[a]=1});es=es.split(",");var Oe=(function(a){xo(e,a);function e(t,i,n,s){var o;typeof i=="number"&&(n.duration=i,i=n,n=null),o=a.call(this,s?i:Qi(i))||this;var l=o.vars,c=l.duration,u=l.delay,f=l.immediateRender,h=l.stagger,d=l.overwrite,_=l.keyframes,p=l.defaults,g=l.scrollTrigger,k=i.parent||ge,m=(et(t)||So(t)?mr(t[0]):"length"in i)?[t]:Nt(t),y,b,T,w,x,P,C,$;if(o._targets=m.length?ua(m):un("GSAP target "+t+" not found. https://gsap.com",!Mt.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,_||h||kn(c)||kn(u)){i=o.vars;var F=i.easeReverse||i.yoyoEase;if(y=o.timeline=new pt({data:"nested",defaults:p||{},targets:k&&k.data==="nested"?k.vars.targets:m}),y.kill(),y.parent=y._dp=dr(o),y._start=0,h||kn(c)||kn(u)){if(w=m.length,C=h&&qo(h),ir(h))for(x in h)~es.indexOf(x)&&($||($={}),$[x]=h[x]);for(b=0;b<w;b++)T=Qn(i,Jo),T.stagger=0,F&&(T.easeReverse=F),$&&Pi(T,$),P=m[b],T.duration=+Ji(c,dr(o),b,P,m),T.delay=(+Ji(u,dr(o),b,P,m)||0)-o._delay,!h&&w===1&&T.delay&&(o._delay=u=T.delay,o._start+=u,T.delay=0),y.to(P,T,C?C(b,P,m):0),y._ease=J.none;y.duration()?c=u=0:o.timeline=0}else if(_){Qi(Dt(y.vars.defaults,{ease:"none"})),y._ease=ei(_.ease||i.ease||"none");var M=0,j,E,Y;if(et(_))_.forEach(function(W){return y.to(m,W,">")}),y.duration();else{T={};for(x in _)x==="ease"||x==="easeEach"||Ec(x,_[x],T,_.easeEach);for(x in T)for(j=T[x].sort(function(W,D){return W.t-D.t}),M=0,b=0;b<j.length;b++)E=j[b],Y={ease:E.e,duration:(E.t-(b?j[b-1].t:0))/100*c},Y[x]=E.v,y.to(m,Y,M),M+=Y.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||o.duration(c=y.duration())}else o.timeline=0;return d===!0&&!ia&&(Cr=dr(o),ge.killTweensOf(m),Cr=0),Jt(k,dr(o),n),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(f||!c&&!_&&o._start===_e(k._time)&&_t(f)&&fc(dr(o))&&k.data!=="nested")&&(o._tTime=-le,o.render(Math.max(0,-u)||0)),g&&Eo(dr(o),g),o}var r=e.prototype;return r.render=function(i,n,s){var o=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-le&&!u?l:i<le?0:i,h,d,_,p,g,k,m,y;if(!c)hc(this,i,n,s);else if(f!==this._tTime||!i||s||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=f,y=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(p*100+i,n,s);if(h=_e(f%p),f===l?(_=this._repeat,h=c):(g=_e(f/p),_=~~g,_&&_===g?(h=c,_--):h>c&&(h=c)),k=this._yoyo&&_&1,k&&(h=c-h),g=Oi(this._tTime,p),h===o&&!s&&this._initted&&_===g)return this._tTime=f,this;_!==g&&this.vars.repeatRefresh&&!k&&!this._lock&&h!==p&&this._initted&&(this._lock=s=1,this.render(_e(p*_),!0).invalidate()._lock=0)}if(!this._initted){if(Lo(this,u?i:h,s,n,f))return this._tTime=0,this;if(o!==this._time&&!(s&&this.vars.repeatRefresh&&_!==g))return this;if(c!==this._dur)return this.render(i,n,s)}if(this._rEase){var b=h<o;if(b!==this._inv){var T=b?o:c-o;this._inv=b,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(b?-1:1)/T:0,this._invScale=b?-this.ratio:1-this.ratio,this._invEase=b?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(h/c);if(this._from&&(this.ratio=m=1-m),this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!n&&!g&&(Ot(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(m,d.d),d=d._next;y&&y.render(i<0?i:y._dur*y._ease(h/this._dur),n,s)||this._startAt&&(this._zTime=i),this._onUpdate&&!n&&(u&&Ls(this,i,n,s),Ot(this,"onUpdate")),this._repeat&&_!==g&&this.vars.onRepeat&&!n&&this.parent&&Ot(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Ls(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Ir(this,1),!n&&!(u&&!o)&&(f||o||k)&&(Ot(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},r.targets=function(){return this._targets},r.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),a.prototype.invalidate.call(this,i)},r.resetTo=function(i,n,s,o,l){pn||Pt.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||pa(this,c),u=this._ease(c/this._dur),Rc(this,i,n,s,o,u,c,l)?this.resetTo(i,n,s,o,1):(fs(this,0),this.parent||Ro(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},r.kill=function(i,n){if(n===void 0&&(n="all"),!i&&(!n||n==="all"))return this._lazy=this._pt=0,this.parent?Bi(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ue),this;if(this.timeline){var s=this.timeline.totalDuration();return this.timeline.killTweensOf(i,n,Cr&&Cr.vars.overwrite!==!0)._first||Bi(this),this.parent&&s!==this.timeline.totalDuration()&&zi(this,this._dur*this.timeline._tDur/s,0,1),this}var o=this._targets,l=i?Nt(i):o,c=this._ptLookup,u=this._pt,f,h,d,_,p,g,k;if((!n||n==="all")&&uc(o,l))return n==="all"&&(this._pt=0),Bi(this);for(f=this._op=this._op||[],n!=="all"&&(qe(n)&&(p={},gt(n,function(m){return p[m]=1}),n=p),n=Ic(o,n)),k=o.length;k--;)if(~l.indexOf(o[k])){h=c[k],n==="all"?(f[k]=n,_=h,d={}):(d=f[k]=f[k]||{},_=n);for(p in _)g=h&&h[p],g&&((!("kill"in g.d)||g.d.kill(p)===!0)&&us(this,g,"_pt"),delete h[p]),d!=="all"&&(d[p]=1)}return this._initted&&!this._pt&&u&&Bi(this),this},e.to=function(i,n){return new e(i,n,arguments[2])},e.from=function(i,n){return Zi(1,arguments)},e.delayedCall=function(i,n,s,o){return new e(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:n,onReverseComplete:n,onCompleteParams:s,onReverseCompleteParams:s,callbackScope:o})},e.fromTo=function(i,n,s){return Zi(2,arguments)},e.set=function(i,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new e(i,n)},e.killTweensOf=function(i,n,s){return ge.killTweensOf(i,n,s)},e})(hn);Dt(Oe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});gt("staggerTo,staggerFrom,staggerFromTo",function(a){Oe[a]=function(){var e=new pt,r=Fs.call(arguments,0);return r.splice(a==="staggerFromTo"?5:4,0,0),e[a].apply(e,r)}});var ha=function(e,r,t){return e[r]=t},el=function(e,r,t){return e[r](t)},Lc=function(e,r,t,i){return e[r](i.fp,t)},Fc=function(e,r,t){return e.setAttribute(r,t)},_a=function(e,r){return xe(e[r])?el:na(e[r])&&e.setAttribute?Fc:ha},tl=function(e,r){return r.set(r.t,r.p,Math.round((r.s+r.c*e)*1e6)/1e6,r)},Nc=function(e,r){return r.set(r.t,r.p,!!(r.s+r.c*e),r)},rl=function(e,r){var t=r._pt,i="";if(!e&&r.b)i=r.b;else if(e===1&&r.e)i=r.e;else{for(;t;)i=t.p+(t.m?t.m(t.s+t.c*e):Math.round((t.s+t.c*e)*1e4)/1e4)+i,t=t._next;i+=r.c}r.set(r.t,r.p,i,r)},ga=function(e,r){for(var t=r._pt;t;)t.r(e,t.d),t=t._next},qc=function(e,r,t,i){for(var n=this._pt,s;n;)s=n._next,n.p===i&&n.modifier(e,r,t),n=s},Bc=function(e){for(var r=this._pt,t,i;r;)i=r._next,r.p===e&&!r.op||r.op===e?us(this,r,"_pt"):r.dep||(t=1),r=i;return!t},Yc=function(e,r,t,i){i.mSet(e,r,i.m.call(i.tween,t,i.mt),i)},il=function(e){for(var r=e._pt,t,i,n,s;r;){for(t=r._next,i=n;i&&i.pr>r.pr;)i=i._next;(r._prev=i?i._prev:s)?r._prev._next=r:n=r,(r._next=i)?i._prev=r:s=r,r=t}e._pt=n},mt=(function(){function a(r,t,i,n,s,o,l,c,u){this.t=t,this.s=n,this.c=s,this.p=i,this.r=o||tl,this.d=l||this,this.set=c||ha,this.pr=u||0,this._next=r,r&&(r._prev=this)}var e=a.prototype;return e.modifier=function(t,i,n){this.mSet=this.mSet||this.set,this.set=Yc,this.m=t,this.mt=n,this.tween=i},a})();gt(ca+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(a){return la[a]=1});At.TweenMax=At.TweenLite=Oe;At.TimelineLite=At.TimelineMax=pt;ge=new pt({sortChildren:!1,defaults:cn,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Mt.stringFilter=jo;var ti=[],qn={},Xc=[],Ba=0,Uc=0,Ss=function(e){return(qn[e]||Xc).map(function(r){return r()})},_n=function(){var e=Date.now(),r=[];e-Ba>2&&(Ss("matchMediaInit"),ti.forEach(function(t){var i=t.queries,n=t.conditions,s,o,l,c;for(o in i)s=Kt.matchMedia(i[o]).matches,s&&(l=1),s!==n[o]&&(n[o]=s,c=1);c&&(t.revert(),l&&r.push(t))}),Ss("matchMediaRevert"),r.forEach(function(t){return t.onMatch(t,function(i){return t.add(null,i)})}),Ba=e,Ss("matchMedia"))},nl=(function(){function a(r,t){this.selector=t&&Ns(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Uc++,r&&this.add(r)}var e=a.prototype;return e.add=function(t,i,n){xe(t)&&(n=i,i=t,t=xe);var s=this,o=function(){var c=pe,u=s.selector,f;return c&&c!==s&&c.data.push(s),n&&(s.selector=Ns(n)),pe=s,f=i.apply(s,arguments),xe(f)&&s._r.push(f),pe=c,s.selector=u,s.isReverted=!1,f};return s.last=o,t===xe?o(s,function(l){return s.add(null,l)}):t?s[t]=o:o},e.ignore=function(t){var i=pe;pe=null,t(this),pe=i},e.getTweens=function(){var t=[];return this.data.forEach(function(i){return i instanceof a?t.push.apply(t,i.getTweens()):i instanceof Oe&&!(i.parent&&i.parent.data==="nested")&&t.push(i)}),t},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(t,i){var n=this;if(t?(function(){for(var o=n.getTweens(),l=n.data.length,c;l--;)c=n.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(t)}),l=n.data.length;l--;)c=n.data[l],c instanceof pt?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Oe)&&c.revert&&c.revert(t);n._r.forEach(function(u){return u(t,n)}),n.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var s=ti.length;s--;)ti[s].id===this.id&&ti.splice(s,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(_n):o.removeEventListener("change",_n)}),this._mqs=null}},e.revert=function(t){this.kill(t||{})},a})(),Hc=(function(){function a(r){this.contexts=[],this.scope=r,pe&&pe.data.push(this)}var e=a.prototype;return e.add=function(t,i,n){ir(t)||(t={matches:t});var s=new nl(0,n||this.scope),o=s.conditions={},l,c,u;pe&&!s.selector&&(s.selector=pe.selector),this.contexts.push(s),i=s.add("onMatch",i),s.queries=t;for(c in t)c==="all"?u=1:(l=Kt.matchMedia(t[c]),l&&(ti.indexOf(s)<0&&ti.push(s),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(_n):l.addEventListener("change",_n),(s._mqs||(s._mqs=[])).push(l)));return u&&i(s,function(f){return s.add(null,f)}),this},e.revert=function(t){this.kill(t||{})},e.kill=function(t){this.contexts.forEach(function(i){return i.kill(t,!0)})},a})(),ts={registerPlugin:function(){for(var e=arguments.length,r=new Array(e),t=0;t<e;t++)r[t]=arguments[t];r.forEach(function(i){return Vo(i)})},timeline:function(e){return new pt(e)},getTweensOf:function(e,r){return ge.getTweensOf(e,r)},getProperty:function(e,r,t,i){qe(e)&&(e=Nt(e)[0]);var n=Zr(e||{}).get,s=t?Do:Ao;return t==="native"&&(t=""),e&&(r?s((Tt[r]&&Tt[r].get||n)(e,r,t,i)):function(o,l,c){return s((Tt[o]&&Tt[o].get||n)(e,o,l,c))})},quickSetter:function(e,r,t){if(e=Nt(e),e.length>1){var i=e.map(function(u){return bt.quickSetter(u,r,t)}),n=i.length;return function(u){for(var f=n;f--;)i[f](u)}}e=e[0]||{};var s=Tt[r],o=Zr(e),l=o.harness&&(o.harness.aliases||{})[r]||r,c=s?function(u){var f=new s;bi._pt=0,f.init(e,t?u+t:u,bi,0,[e]),f.render(1,f),bi._pt&&ga(1,bi)}:o.set(e,l);return s?c:function(u){return c(e,l,t?u+t:u,o,1)}},quickTo:function(e,r,t){var i,n=bt.to(e,Dt((i={},i[r]="+=0.1",i.paused=!0,i.stagger=0,i),t||{})),s=function(l,c,u){return n.resetTo(r,l,c,u)};return s.tween=n,s},isTweening:function(e){return ge.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ei(e.ease,cn.ease)),Ea(cn,e||{})},config:function(e){return Ea(Mt,e||{})},registerEffect:function(e){var r=e.name,t=e.effect,i=e.plugins,n=e.defaults,s=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Tt[o]&&!At[o]&&un(r+" effect requires "+o+" plugin.")}),bs[r]=function(o,l,c){return t(Nt(o),Dt(l||{},n),c)},s&&(pt.prototype[r]=function(o,l,c){return this.add(bs[r](o,ir(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,r){J[e]=ei(r)},parseEase:function(e,r){return arguments.length?ei(e,r):J},getById:function(e){return ge.getById(e)},exportRoot:function(e,r){e===void 0&&(e={});var t=new pt(e),i,n;for(t.smoothChildTiming=_t(e.smoothChildTiming),ge.remove(t),t._dp=0,t._time=t._tTime=ge._time,i=ge._first;i;)n=i._next,(r||!(!i._dur&&i instanceof Oe&&i.vars.onComplete===i._targets[0]))&&Jt(t,i,i._start-i._delay),i=n;return Jt(ge,t,0),t},context:function(e,r){return e?new nl(e,r):pe},matchMedia:function(e){return new Hc(e)},matchMediaRefresh:function(){return ti.forEach(function(e){var r=e.conditions,t,i;for(i in r)r[i]&&(r[i]=!1,t=1);t&&e.revert()})||_n()},addEventListener:function(e,r){var t=qn[e]||(qn[e]=[]);~t.indexOf(r)||t.push(r)},removeEventListener:function(e,r){var t=qn[e],i=t&&t.indexOf(r);i>=0&&t.splice(i,1)},utils:{wrap:wc,wrapYoyo:Sc,distribute:qo,random:Yo,snap:Bo,normalize:xc,getUnit:Ze,clamp:mc,splitColor:Wo,toArray:Nt,selector:Ns,mapRange:Uo,pipe:bc,unitize:yc,interpolate:kc,shuffle:No},install:$o,effects:bs,ticker:Pt,updateRoot:pt.updateRoot,plugins:Tt,globalTimeline:ge,core:{PropTween:mt,globals:Po,Tween:Oe,Timeline:pt,Animation:hn,getCache:Zr,_removeLinkedListItem:us,reverting:function(){return Ue},context:function(e){return e&&pe&&(pe.data.push(e),e._ctx=pe),pe},suppressOverwrites:function(e){return ia=e}}};gt("to,from,fromTo,delayedCall,set,killTweensOf",function(a){return ts[a]=Oe[a]});Pt.add(pt.updateRoot);bi=ts.to({},{duration:0});var Vc=function(e,r){for(var t=e._pt;t&&t.p!==r&&t.op!==r&&t.fp!==r;)t=t._next;return t},Wc=function(e,r){var t=e._targets,i,n,s;for(i in r)for(n=t.length;n--;)s=e._ptLookup[n][i],s&&(s=s.d)&&(s._pt&&(s=Vc(s,i)),s&&s.modifier&&s.modifier(r[i],e,t[n],i))},ks=function(e,r){return{name:e,headless:1,rawVars:1,init:function(i,n,s){s._onInit=function(o){var l,c;if(qe(n)&&(l={},gt(n,function(u){return l[u]=1}),n=l),r){l={};for(c in n)l[c]=r(n[c]);n=l}Wc(o,n)}}}},bt=ts.registerPlugin({name:"attr",init:function(e,r,t,i,n){var s,o,l;this.tween=t;for(s in r)l=e.getAttribute(s)||"",o=this.add(e,"setAttribute",(l||0)+"",r[s],i,n,0,0,s),o.op=s,o.b=l,this._props.push(s)},render:function(e,r){for(var t=r._pt;t;)Ue?t.set(t.t,t.p,t.b,t):t.r(e,t.d),t=t._next}},{name:"endArray",headless:1,init:function(e,r){for(var t=r.length;t--;)this.add(e,t,e[t]||0,r[t],0,0,0,0,0,1)}},ks("roundProps",qs),ks("modifiers"),ks("snap",Bo))||ts;Oe.version=pt.version=bt.version="3.15.1";Co=1;sa()&&Mi();J.Power0;J.Power1;J.Power2;J.Power3;J.Power4;J.Linear;J.Quad;J.Cubic;J.Quart;J.Quint;J.Strong;J.Elastic;J.Back;J.SteppedEase;J.Bounce;J.Sine;J.Expo;J.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ya,$r,wi,ma,Kr,Xa,va,Gc=function(){return typeof window<"u"},vr={},Wr=180/Math.PI,Si=Math.PI/180,fi=Math.atan2,Ua=1e8,ba=/([A-Z])/g,jc=/(left|right|width|margin|padding|x)/i,Kc=/[\s,\(]\S/,er={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ys=function(e,r){return r.set(r.t,r.p,Math.round((r.s+r.c*e)*1e4)/1e4+r.u,r)},Qc=function(e,r){return r.set(r.t,r.p,e===1?r.e:Math.round((r.s+r.c*e)*1e4)/1e4+r.u,r)},Zc=function(e,r){return r.set(r.t,r.p,e?Math.round((r.s+r.c*e)*1e4)/1e4+r.u:r.b,r)},Jc=function(e,r){return r.set(r.t,r.p,e===1?r.e:e?Math.round((r.s+r.c*e)*1e4)/1e4+r.u:r.b,r)},eu=function(e,r){var t=r.s+r.c*e;r.set(r.t,r.p,~~(t+(t<0?-.5:.5))+r.u,r)},sl=function(e,r){return r.set(r.t,r.p,e?r.e:r.b,r)},al=function(e,r){return r.set(r.t,r.p,e!==1?r.b:r.e,r)},tu=function(e,r,t){return e.style[r]=t},ru=function(e,r,t){return e.style.setProperty(r,t)},iu=function(e,r,t){return e._gsap[r]=t},nu=function(e,r,t){return e._gsap.scaleX=e._gsap.scaleY=t},su=function(e,r,t,i,n){var s=e._gsap;s.scaleX=s.scaleY=t,s.renderTransform(n,s)},au=function(e,r,t,i,n){var s=e._gsap;s[r]=t,s.renderTransform(n,s)},me="transform",vt=me+"Origin",ou=function a(e,r){var t=this,i=this.target,n=i.style,s=i._gsap;if(e in vr&&n){if(this.tfm=this.tfm||{},e!=="transform")e=er[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return t.tfm[o]=fr(i,o)}):this.tfm[e]=s.x?s[e]:fr(i,e),e===vt&&(this.tfm.zOrigin=s.zOrigin);else return er.transform.split(",").forEach(function(o){return a.call(t,o,r)});if(this.props.indexOf(me)>=0)return;s.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(vt,r,"")),e=me}(n||r)&&this.props.push(e,r,n[e])},ol=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},lu=function(){var e=this.props,r=this.target,t=r.style,i=r._gsap,n,s;for(n=0;n<e.length;n+=3)e[n+1]?e[n+1]===2?r[e[n]](e[n+2]):r[e[n]]=e[n+2]:e[n+2]?t[e[n]]=e[n+2]:t.removeProperty(e[n].substr(0,2)==="--"?e[n]:e[n].replace(ba,"-$1").toLowerCase());if(this.tfm){for(s in this.tfm)i[s]=this.tfm[s];i.svg&&(i.renderTransform(),r.setAttribute("data-svg-origin",this.svgo||"")),n=va(),(!n||!n.isStart)&&!t[me]&&(ol(t),i.zOrigin&&t[vt]&&(t[vt]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},ll=function(e,r){var t={target:e,props:[],revert:lu,save:ou};return e._gsap||bt.core.getCache(e),r&&e.style&&e.nodeType&&r.split(",").forEach(function(i){return t.save(i)}),t},cl,Xs=function(e,r){var t=$r.createElementNS?$r.createElementNS((r||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):$r.createElement(e);return t&&t.style?t:$r.createElement(e)},zt=function a(e,r,t){var i=getComputedStyle(e);return i[r]||i.getPropertyValue(r.replace(ba,"-$1").toLowerCase())||i.getPropertyValue(r)||!t&&a(e,Ai(r)||r,1)||""},Ha="O,Moz,ms,Ms,Webkit".split(","),Ai=function(e,r,t){var i=r||Kr,n=i.style,s=5;if(e in n&&!t)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);s--&&!(Ha[s]+e in n););return s<0?null:(s===3?"ms":s>=0?Ha[s]:"")+e},Us=function(){Gc()&&window.document&&(Ya=window,$r=Ya.document,wi=$r.documentElement,Kr=Xs("div")||{style:{}},Xs("div"),me=Ai(me),vt=me+"Origin",Kr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",cl=!!Ai("perspective"),va=bt.core.reverting,ma=1)},Va=function(e){var r=e.ownerSVGElement,t=Xs("svg",r&&r.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),n;i.style.display="block",t.appendChild(i),wi.appendChild(t);try{n=i.getBBox()}catch{}return t.removeChild(i),wi.removeChild(t),n},Wa=function(e,r){for(var t=r.length;t--;)if(e.hasAttribute(r[t]))return e.getAttribute(r[t])},ul=function(e){var r,t;try{r=e.getBBox()}catch{r=Va(e),t=1}return r&&(r.width||r.height)||t||(r=Va(e)),r&&!r.width&&!r.x&&!r.y?{x:+Wa(e,["x","cx","x1"])||0,y:+Wa(e,["y","cy","y1"])||0,width:0,height:0}:r},dl=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&ul(e))},Er=function(e,r){if(r){var t=e.style,i;r in vr&&r!==vt&&(r=me),t.removeProperty?(i=r.substr(0,2),(i==="ms"||r.substr(0,6)==="webkit")&&(r="-"+r),t.removeProperty(i==="--"?r:r.replace(ba,"-$1").toLowerCase())):t.removeAttribute(r)}},Pr=function(e,r,t,i,n,s){var o=new mt(e._pt,r,t,0,1,s?al:sl);return e._pt=o,o.b=i,o.e=n,e._props.push(t),o},Ga={deg:1,rad:1,turn:1},cu={grid:1,flex:1},Lr=function a(e,r,t,i){var n=parseFloat(t)||0,s=(t+"").trim().substr((n+"").length)||"px",o=Kr.style,l=jc.test(r),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,h=i==="px",d=i==="%",_,p,g,k;if(i===s||!n||Ga[i]||Ga[s])return n;if(s!=="px"&&!h&&(n=a(e,r,t,"px")),k=e.getCTM&&dl(e),(d||s==="%")&&(vr[r]||~r.indexOf("adius")))return _=k?e.getBBox()[l?"width":"height"]:e[u],Te(d?n/_*f:n/100*_);if(o[l?"width":"height"]=f+(h?s:i),p=i!=="rem"&&~r.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,k&&(p=(e.ownerSVGElement||{}).parentNode),(!p||p===$r||!p.appendChild)&&(p=$r.body),g=p._gsap,g&&d&&g.width&&l&&g.time===Pt.time&&!g.uncache)return Te(n/g.width*f);if(d&&(r==="height"||r==="width")){var m=e.style[r];e.style[r]=f+i,_=e[u],m?e.style[r]=m:Er(e,r)}else(d||s==="%")&&!cu[zt(p,"display")]&&(o.position=zt(e,"position")),p===e&&(o.position="static"),p.appendChild(Kr),_=Kr[u],p.removeChild(Kr),o.position="absolute";return l&&d&&(g=Zr(p),g.time=Pt.time,g.width=p[u]),Te(h?_*n/f:_&&n?f/_*n:0)},fr=function(e,r,t,i){var n;return ma||Us(),r in er&&r!=="transform"&&(r=er[r],~r.indexOf(",")&&(r=r.split(",")[0])),vr[r]&&r!=="transform"?(n=mn(e,i),n=r!=="transformOrigin"?n[r]:n.svg?n.origin:is(zt(e,vt))+" "+n.zOrigin+"px"):(n=e.style[r],(!n||n==="auto"||i||~(n+"").indexOf("calc("))&&(n=rs[r]&&rs[r](e,r,t)||zt(e,r)||zo(e,r)||(r==="opacity"?1:0))),t&&!~(n+"").trim().indexOf(" ")?Lr(e,r,n,t)+t:n},uu=function(e,r,t,i){if(!t||t==="none"){var n=Ai(r,e,1),s=n&&zt(e,n,1);s&&s!==t?(r=n,t=s):r==="borderColor"&&(t=zt(e,"borderTopColor"))}var o=new mt(this._pt,e.style,r,0,1,rl),l=0,c=0,u,f,h,d,_,p,g,k,m,y,b,T;if(o.b=t,o.e=i,t+="",i+="",i.substring(0,6)==="var(--"&&(i=zt(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(p=e.style[r],e.style[r]=i,i=zt(e,r)||i,p?e.style[r]=p:Er(e,r)),u=[t,i],jo(u),t=u[0],i=u[1],h=t.match(vi)||[],T=i.match(vi)||[],T.length){for(;f=vi.exec(i);)g=f[0],m=i.substring(l,f.index),_?_=(_+1)%5:(m.substr(-5)==="rgba("||m.substr(-5)==="hsla(")&&(_=1),g!==(p=h[c++]||"")&&(d=parseFloat(p)||0,b=p.substr((d+"").length),g.charAt(1)==="="&&(g=xi(d,g)+b),k=parseFloat(g),y=g.substr((k+"").length),l=vi.lastIndex-y.length,y||(y=y||Mt.units[r]||b,l===i.length&&(i+=y,o.e+=y)),b!==y&&(d=Lr(e,r,p,y)||0),o._pt={_next:o._pt,p:m||c===1?m:",",s:d,c:k-d,m:_&&_<4||r==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=r==="display"&&i==="none"?al:sl;return To.test(i)&&(o.e=0),this._pt=o,o},ja={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},du=function(e){var r=e.split(" "),t=r[0],i=r[1]||"50%";return(t==="top"||t==="bottom"||i==="left"||i==="right")&&(e=t,t=i,i=e),r[0]=ja[t]||t,r[1]=ja[i]||i,r.join(" ")},fu=function(e,r){if(r.tween&&r.tween._time===r.tween._dur){var t=r.t,i=t.style,n=r.u,s=t._gsap,o,l,c;if(n==="all"||n===!0)i.cssText="",l=1;else for(n=n.split(","),c=n.length;--c>-1;)o=n[c],vr[o]&&(l=1,o=o==="transformOrigin"?vt:me),Er(t,o);l&&(Er(t,me),s&&(s.svg&&t.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",mn(t,1),s.uncache=1,ol(i)))}},rs={clearProps:function(e,r,t,i,n){if(n.data!=="isFromStart"){var s=e._pt=new mt(e._pt,r,t,0,0,fu);return s.u=i,s.pr=-10,s.tween=n,e._props.push(t),1}}},gn=[1,0,0,1,0,0],fl={},pl=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Ka=function(e){var r=zt(e,me);return pl(r)?gn:r.substr(7).match(ko).map(Te)},ya=function(e,r){var t=e._gsap||Zr(e),i=e.style,n=Ka(e),s,o,l,c;return t.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,n=[l.a,l.b,l.c,l.d,l.e,l.f],n.join(",")==="1,0,0,1,0,0"?gn:n):(n===gn&&!e.offsetParent&&e!==wi&&!t.svg&&(l=i.display,i.display="block",s=e.parentNode,(!s||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,wi.appendChild(e)),n=Ka(e),l?i.display=l:Er(e,"display"),c&&(o?s.insertBefore(e,o):s?s.appendChild(e):wi.removeChild(e))),r&&n.length>6?[n[0],n[1],n[4],n[5],n[12],n[13]]:n)},Hs=function(e,r,t,i,n,s){var o=e._gsap,l=n||ya(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,f=o.xOffset||0,h=o.yOffset||0,d=l[0],_=l[1],p=l[2],g=l[3],k=l[4],m=l[5],y=r.split(" "),b=parseFloat(y[0])||0,T=parseFloat(y[1])||0,w,x,P,C;t?l!==gn&&(x=d*g-_*p)&&(P=b*(g/x)+T*(-p/x)+(p*m-g*k)/x,C=b*(-_/x)+T*(d/x)-(d*m-_*k)/x,b=P,T=C):(w=ul(e),b=w.x+(~y[0].indexOf("%")?b/100*w.width:b),T=w.y+(~(y[1]||y[0]).indexOf("%")?T/100*w.height:T)),i||i!==!1&&o.smooth?(k=b-c,m=T-u,o.xOffset=f+(k*d+m*p)-k,o.yOffset=h+(k*_+m*g)-m):o.xOffset=o.yOffset=0,o.xOrigin=b,o.yOrigin=T,o.smooth=!!i,o.origin=r,o.originIsAbsolute=!!t,e.style[vt]="0px 0px",s&&(Pr(s,o,"xOrigin",c,b),Pr(s,o,"yOrigin",u,T),Pr(s,o,"xOffset",f,o.xOffset),Pr(s,o,"yOffset",h,o.yOffset)),e.setAttribute("data-svg-origin",b+" "+T)},mn=function(e,r){var t=e._gsap||new Qo(e);if("x"in t&&!r&&!t.uncache)return t;var i=e.style,n=t.scaleX<0,s="px",o="deg",l=getComputedStyle(e),c=zt(e,vt)||"0",u,f,h,d,_,p,g,k,m,y,b,T,w,x,P,C,$,F,M,j,E,Y,W,D,Q,ie,v,oe,Re,tt,de,Ie;return u=f=h=p=g=k=m=y=b=0,d=_=1,t.svg=!!(e.getCTM&&dl(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[me]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[me]!=="none"?l[me]:"")),i.scale=i.rotate=i.translate="none"),x=ya(e,t.svg),t.svg&&(t.uncache?(Q=e.getBBox(),c=t.xOrigin-Q.x+"px "+(t.yOrigin-Q.y)+"px",D=""):D=!r&&e.getAttribute("data-svg-origin"),Hs(e,D||c,!!D||t.originIsAbsolute,t.smooth!==!1,x)),T=t.xOrigin||0,w=t.yOrigin||0,x!==gn&&(F=x[0],M=x[1],j=x[2],E=x[3],u=Y=x[4],f=W=x[5],x.length===6?(d=Math.sqrt(F*F+M*M),_=Math.sqrt(E*E+j*j),p=F||M?fi(M,F)*Wr:0,m=j||E?fi(j,E)*Wr+p:0,m&&(_*=Math.abs(Math.cos(m*Si))),t.svg&&(u-=T-(T*F+w*j),f-=w-(T*M+w*E))):(Ie=x[6],tt=x[7],v=x[8],oe=x[9],Re=x[10],de=x[11],u=x[12],f=x[13],h=x[14],P=fi(Ie,Re),g=P*Wr,P&&(C=Math.cos(-P),$=Math.sin(-P),D=Y*C+v*$,Q=W*C+oe*$,ie=Ie*C+Re*$,v=Y*-$+v*C,oe=W*-$+oe*C,Re=Ie*-$+Re*C,de=tt*-$+de*C,Y=D,W=Q,Ie=ie),P=fi(-j,Re),k=P*Wr,P&&(C=Math.cos(-P),$=Math.sin(-P),D=F*C-v*$,Q=M*C-oe*$,ie=j*C-Re*$,de=E*$+de*C,F=D,M=Q,j=ie),P=fi(M,F),p=P*Wr,P&&(C=Math.cos(P),$=Math.sin(P),D=F*C+M*$,Q=Y*C+W*$,M=M*C-F*$,W=W*C-Y*$,F=D,Y=Q),g&&Math.abs(g)+Math.abs(p)>359.9&&(g=p=0,k=180-k),d=Te(Math.sqrt(F*F+M*M+j*j)),_=Te(Math.sqrt(W*W+Ie*Ie)),P=fi(Y,W),m=Math.abs(P)>2e-4?P*Wr:0,b=de?1/(de<0?-de:de):0),t.svg&&(D=e.getAttribute("transform"),t.forceCSS=e.setAttribute("transform","")||!pl(zt(e,me)),D&&e.setAttribute("transform",D))),Math.abs(m)>90&&Math.abs(m)<270&&(n?(d*=-1,m+=p<=0?180:-180,p+=p<=0?180:-180):(_*=-1,m+=m<=0?180:-180)),r=r||t.uncache,t.x=u-((t.xPercent=u&&(!r&&t.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*t.xPercent/100:0)+s,t.y=f-((t.yPercent=f&&(!r&&t.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*t.yPercent/100:0)+s,t.z=h+s,t.scaleX=Te(d),t.scaleY=Te(_),t.rotation=Te(p)+o,t.rotationX=Te(g)+o,t.rotationY=Te(k)+o,t.skewX=m+o,t.skewY=y+o,t.transformPerspective=b+s,(t.zOrigin=parseFloat(c.split(" ")[2])||!r&&t.zOrigin||0)&&(i[vt]=is(c)),t.xOffset=t.yOffset=0,t.force3D=Mt.force3D,t.renderTransform=t.svg?hu:cl?hl:pu,t.uncache=0,t},is=function(e){return(e=e.split(" "))[0]+" "+e[1]},Ts=function(e,r,t){var i=Ze(r);return Te(parseFloat(r)+parseFloat(Lr(e,"x",t+"px",i)))+i},pu=function(e,r){r.z="0px",r.rotationY=r.rotationX="0deg",r.force3D=0,hl(e,r)},Hr="0deg",Fi="0px",Vr=") ",hl=function(e,r){var t=r||this,i=t.xPercent,n=t.yPercent,s=t.x,o=t.y,l=t.z,c=t.rotation,u=t.rotationY,f=t.rotationX,h=t.skewX,d=t.skewY,_=t.scaleX,p=t.scaleY,g=t.transformPerspective,k=t.force3D,m=t.target,y=t.zOrigin,b="",T=k==="auto"&&e&&e!==1||k===!0;if(y&&(f!==Hr||u!==Hr)){var w=parseFloat(u)*Si,x=Math.sin(w),P=Math.cos(w),C;w=parseFloat(f)*Si,C=Math.cos(w),s=Ts(m,s,x*C*-y),o=Ts(m,o,-Math.sin(w)*-y),l=Ts(m,l,P*C*-y+y)}g!==Fi&&(b+="perspective("+g+Vr),(i||n)&&(b+="translate("+i+"%, "+n+"%) "),(T||s!==Fi||o!==Fi||l!==Fi)&&(b+=l!==Fi||T?"translate3d("+s+", "+o+", "+l+") ":"translate("+s+", "+o+Vr),c!==Hr&&(b+="rotate("+c+Vr),u!==Hr&&(b+="rotateY("+u+Vr),f!==Hr&&(b+="rotateX("+f+Vr),(h!==Hr||d!==Hr)&&(b+="skew("+h+", "+d+Vr),(_!==1||p!==1)&&(b+="scale("+_+", "+p+Vr),m.style[me]=b||"translate(0, 0)"},hu=function(e,r){var t=r||this,i=t.xPercent,n=t.yPercent,s=t.x,o=t.y,l=t.rotation,c=t.skewX,u=t.skewY,f=t.scaleX,h=t.scaleY,d=t.target,_=t.xOrigin,p=t.yOrigin,g=t.xOffset,k=t.yOffset,m=t.forceCSS,y=parseFloat(s),b=parseFloat(o),T,w,x,P,C;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Si,c*=Si,T=Math.cos(l)*f,w=Math.sin(l)*f,x=Math.sin(l-c)*-h,P=Math.cos(l-c)*h,c&&(u*=Si,C=Math.tan(c-u),C=Math.sqrt(1+C*C),x*=C,P*=C,u&&(C=Math.tan(u),C=Math.sqrt(1+C*C),T*=C,w*=C)),T=Te(T),w=Te(w),x=Te(x),P=Te(P)):(T=f,P=h,w=x=0),(y&&!~(s+"").indexOf("px")||b&&!~(o+"").indexOf("px"))&&(y=Lr(d,"x",s,"px"),b=Lr(d,"y",o,"px")),(_||p||g||k)&&(y=Te(y+_-(_*T+p*x)+g),b=Te(b+p-(_*w+p*P)+k)),(i||n)&&(C=d.getBBox(),y=Te(y+i/100*C.width),b=Te(b+n/100*C.height)),C="matrix("+T+","+w+","+x+","+P+","+y+","+b+")",d.setAttribute("transform",C),m&&(d.style[me]=C)},_u=function(e,r,t,i,n){var s=360,o=qe(n),l=parseFloat(n)*(o&&~n.indexOf("rad")?Wr:1),c=l-i,u=i+c+"deg",f,h;return o&&(f=n.split("_")[1],f==="short"&&(c%=s,c!==c%(s/2)&&(c+=c<0?s:-s)),f==="cw"&&c<0?c=(c+s*Ua)%s-~~(c/s)*s:f==="ccw"&&c>0&&(c=(c-s*Ua)%s-~~(c/s)*s)),e._pt=h=new mt(e._pt,r,t,i,c,Qc),h.e=u,h.u="deg",e._props.push(t),h},Qa=function(e,r){for(var t in r)e[t]=r[t];return e},gu=function(e,r,t){var i=Qa({},t._gsap),n="perspective,force3D,transformOrigin,svgOrigin",s=t.style,o,l,c,u,f,h,d,_;i.svg?(c=t.getAttribute("transform"),t.setAttribute("transform",""),s[me]=r,o=mn(t,1),Er(t,me),t.setAttribute("transform",c)):(c=getComputedStyle(t)[me],s[me]=r,o=mn(t,1),s[me]=c);for(l in vr)c=i[l],u=o[l],c!==u&&n.indexOf(l)<0&&(d=Ze(c),_=Ze(u),f=d!==_?Lr(t,l,c,_):parseFloat(c),h=parseFloat(u),e._pt=new mt(e._pt,o,l,f,h-f,Ys),e._pt.u=_||0,e._props.push(l));Qa(o,i)};gt("padding,margin,Width,Radius",function(a,e){var r="Top",t="Right",i="Bottom",n="Left",s=(e<3?[r,t,i,n]:[r+n,r+t,i+t,i+n]).map(function(o){return e<2?a+o:"border"+o+a});rs[e>1?"border"+a:a]=function(o,l,c,u,f){var h,d;if(arguments.length<4)return h=s.map(function(_){return fr(o,_,c)}),d=h.join(" "),d.split(h[0]).length===5?h[0]:d;h=(u+"").split(" "),d={},s.forEach(function(_,p){return d[_]=h[p]=h[p]||h[(p-1)/2|0]}),o.init(l,d,f)}});var _l={name:"css",register:Us,targetTest:function(e){return e.style&&e.nodeType},init:function(e,r,t,i,n){var s=this._props,o=e.style,l=t.vars.startAt,c,u,f,h,d,_,p,g,k,m,y,b,T,w,x,P,C;ma||Us(),this.styles=this.styles||ll(e),P=this.styles.props,this.tween=t;for(p in r)if(p!=="autoRound"&&(u=r[p],!(Tt[p]&&Zo(p,r,t,i,e,n)))){if(d=typeof u,_=rs[p],d==="function"&&(u=u.call(t,i,e,n),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=fn(u)),_)_(this,e,p,u,t)&&(x=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(p)+"").trim(),u+="",Ar.lastIndex=0,Ar.test(c)||(g=Ze(c),k=Ze(u),k?g!==k&&(c=Lr(e,p,c,k)+k):g&&(u+=g)),this.add(o,"setProperty",c,u,i,n,0,0,p),s.push(p),P.push(p,0,o[p]);else if(d!=="undefined"){if(l&&p in l?(c=typeof l[p]=="function"?l[p].call(t,i,e,n):l[p],qe(c)&&~c.indexOf("random(")&&(c=fn(c)),Ze(c+"")||c==="auto"||(c+=Mt.units[p]||Ze(fr(e,p))||""),(c+"").charAt(1)==="="&&(c=fr(e,p))):c=fr(e,p),h=parseFloat(c),m=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),m&&(u=u.substr(2)),f=parseFloat(u),p in er&&(p==="autoAlpha"&&(h===1&&fr(e,"visibility")==="hidden"&&f&&(h=0),P.push("visibility",0,o.visibility),Pr(this,o,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),p!=="scale"&&p!=="transform"&&(p=er[p],~p.indexOf(",")&&(p=p.split(",")[0]))),y=p in vr,y){if(this.styles.save(p),C=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=zt(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var $=e.style.perspective;e.style.perspective=u,u=zt(e,"perspective"),$?e.style.perspective=$:Er(e,"perspective")}f=parseFloat(u)}if(b||(T=e._gsap,T.renderTransform&&!r.parseTransform||mn(e,r.parseTransform),w=r.smoothOrigin!==!1&&T.smooth,b=this._pt=new mt(this._pt,o,me,0,1,T.renderTransform,T,0,-1),b.dep=1),p==="scale")this._pt=new mt(this._pt,T,"scaleY",T.scaleY,(m?xi(T.scaleY,m+f):f)-T.scaleY||0,Ys),this._pt.u=0,s.push("scaleY",p),p+="X";else if(p==="transformOrigin"){P.push(vt,0,o[vt]),u=du(u),T.svg?Hs(e,u,0,w,0,this):(k=parseFloat(u.split(" ")[2])||0,k!==T.zOrigin&&Pr(this,T,"zOrigin",T.zOrigin,k),Pr(this,o,p,is(c),is(u)));continue}else if(p==="svgOrigin"){Hs(e,u,1,w,0,this);continue}else if(p in fl){_u(this,T,p,h,m?xi(h,m+u):u);continue}else if(p==="smoothOrigin"){Pr(this,T,"smooth",T.smooth,u);continue}else if(p==="force3D"){T[p]=u;continue}else if(p==="transform"){gu(this,u,e);continue}}else p in o||(p=Ai(p)||p);if(y||(f||f===0)&&(h||h===0)&&!Kc.test(u)&&p in o)g=(c+"").substr((h+"").length),f||(f=0),k=Ze(u)||(p in Mt.units?Mt.units[p]:g),g!==k&&(h=Lr(e,p,c,k)),this._pt=new mt(this._pt,y?T:o,p,h,(m?xi(h,m+f):f)-h,!y&&(k==="px"||p==="zIndex")&&r.autoRound!==!1?eu:Ys),this._pt.u=k||0,y&&C!==u?(this._pt.b=c,this._pt.e=C,this._pt.r=Jc):g!==k&&k!=="%"&&(this._pt.b=c,this._pt.r=Zc);else if(p in o)uu.call(this,e,p,c,m?m+u:u);else if(p in e)this.add(e,p,c||e[p],m?m+u:u,i,n);else if(p!=="parseTransform"){oa(p,u);continue}y||(p in o?P.push(p,0,o[p]):typeof e[p]=="function"?P.push(p,2,e[p]()):P.push(p,1,c||e[p])),s.push(p)}}x&&il(this)},render:function(e,r){if(r.tween._time||!va())for(var t=r._pt;t;)t.r(e,t.d),t=t._next;else r.styles.revert()},get:fr,aliases:er,getSetter:function(e,r,t){var i=er[r];return i&&i.indexOf(",")<0&&(r=i),r in vr&&r!==vt&&(e._gsap.x||fr(e,"x"))?t&&Xa===t?r==="scale"?nu:iu:(Xa=t||{})&&(r==="scale"?su:au):e.style&&!na(e.style[r])?tu:~r.indexOf("-")?ru:_a(e,r)},core:{_removeProperty:Er,_getMatrix:ya}};bt.utils.checkPrefix=Ai;bt.core.getStyleSaver=ll;(function(a,e,r,t){var i=gt(a+","+e+","+r,function(n){vr[n]=1});gt(e,function(n){Mt.units[n]="deg",fl[n]=1}),er[i[13]]=a+","+e,gt(t,function(n){var s=n.split(":");er[s[1]]=i[s[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");gt("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(a){Mt.units[a]="px"});bt.registerPlugin(_l);var ct=bt.registerPlugin(_l)||bt;ct.core.Tween;function mu(a,e){for(var r=0;r<e.length;r++){var t=e[r];t.enumerable=t.enumerable||!1,t.configurable=!0,"value"in t&&(t.writable=!0),Object.defineProperty(a,t.key,t)}}function vu(a,e,r){return e&&mu(a.prototype,e),a}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Xe,Bn,ht,Or,zr,ki,gl,Gr,Ti,ml,_r,Vt,vl,bl=function(){return Xe||typeof window<"u"&&(Xe=window.gsap)&&Xe.registerPlugin&&Xe},yl=1,yi=[],V=[],rr=[],en=Date.now,Vs=function(e,r){return r},bu=function(){var e=Ti.core,r=e.bridge||{},t=e._scrollers,i=e._proxies;t.push.apply(t,V),i.push.apply(i,rr),V=t,rr=i,Vs=function(s,o){return r[s](o)}},Dr=function(e,r){return~rr.indexOf(e)&&rr[rr.indexOf(e)+1][r]},tn=function(e){return!!~ml.indexOf(e)},st=function(e,r,t,i,n){return e.addEventListener(r,t,{passive:i!==!1,capture:!!n})},nt=function(e,r,t,i){return e.removeEventListener(r,t,!!i)},Tn="scrollLeft",Cn="scrollTop",Ws=function(){return _r&&_r.isPressed||V.cache++},ns=function(e,r){var t=function i(n){if(n||n===0){yl&&ht.history.scrollRestoration!=="manual"&&(ht.history.scrollRestoration="manual");var s=_r&&_r.isPressed;n=i.v=Math.round(n)||(_r&&_r.iOS?1:0),e(n),i.cacheID=V.cache,s&&Vs("ss",n)}else(r||V.cache!==i.cacheID||Vs("ref"))&&(i.cacheID=V.cache,i.v=e());return i.v+i.offset};return t.offset=0,e&&t},ut={s:Tn,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ns(function(a){return arguments.length?ht.scrollTo(a,De.sc()):ht.pageXOffset||Or[Tn]||zr[Tn]||ki[Tn]||0})},De={s:Cn,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:ut,sc:ns(function(a){return arguments.length?ht.scrollTo(ut.sc(),a):ht.pageYOffset||Or[Cn]||zr[Cn]||ki[Cn]||0})},ft=function(e,r){return(r&&r._ctx&&r._ctx.selector||Xe.utils.toArray)(e)[0]||(typeof e=="string"&&Xe.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},yu=function(e,r){for(var t=r.length;t--;)if(r[t]===e||r[t].contains(e))return!0;return!1},Fr=function(e,r){var t=r.s,i=r.sc;tn(e)&&(e=Or.scrollingElement||zr);var n=V.indexOf(e),s=i===De.sc?1:2;!~n&&(n=V.push(e)-1),V[n+s]||st(e,"scroll",Ws);var o=V[n+s],l=o||(V[n+s]=ns(Dr(e,t),!0)||(tn(e)?i:ns(function(c){return arguments.length?e[t]=c:e[t]})));return l.target=e,o||(l.smooth=Xe.getProperty(e,"scrollBehavior")==="smooth"),l},Gs=function(e,r,t){var i=e,n=e,s=en(),o=s,l=r||50,c=Math.max(500,l*3),u=function(_,p){var g=en();p||g-s>l?(n=i,i=_,o=s,s=g):t?i+=_:i=n+(_-n)/(g-o)*(s-o)},f=function(){n=i=t?0:i,o=s=0},h=function(_){var p=o,g=n,k=en();return(_||_===0)&&_!==i&&u(_),s===o||k-o>c?0:(i+(t?g:-g))/((t?k:s)-p)*1e3};return{update:u,reset:f,getVelocity:h}},Ni=function(e,r){return r&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Za=function(e){var r=Math.max.apply(Math,e),t=Math.min.apply(Math,e);return Math.abs(r)>=Math.abs(t)?r:t},xl=function(){Ti=Xe.core.globals().ScrollTrigger,Ti&&Ti.core&&bu()},wl=function(e){return Xe=e||bl(),!Bn&&Xe&&typeof document<"u"&&document.body&&(ht=window,Or=document,zr=Or.documentElement,ki=Or.body,ml=[ht,Or,zr,ki],Xe.utils.clamp,vl=Xe.core.context||function(){},Gr="onpointerenter"in ki?"pointer":"mouse",gl=Ce.isTouch=ht.matchMedia&&ht.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ht||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Vt=Ce.eventTypes=("ontouchstart"in zr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in zr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return yl=0},500),Bn=1),Ti||xl(),Bn};ut.op=De;V.cache=0;var Ce=(function(){function a(r){this.init(r)}var e=a.prototype;return e.init=function(t){Bn||wl(Xe)||console.warn("Please gsap.registerPlugin(Observer)"),Ti||xl();var i=t.tolerance,n=t.dragMinimum,s=t.type,o=t.target,l=t.lineHeight,c=t.debounce,u=t.preventDefault,f=t.onStop,h=t.onStopDelay,d=t.ignore,_=t.wheelSpeed,p=t.event,g=t.onDragStart,k=t.onDragEnd,m=t.onDrag,y=t.onPress,b=t.onRelease,T=t.onRight,w=t.onLeft,x=t.onUp,P=t.onDown,C=t.onChangeX,$=t.onChangeY,F=t.onChange,M=t.onToggleX,j=t.onToggleY,E=t.onHover,Y=t.onHoverEnd,W=t.onMove,D=t.ignoreCheck,Q=t.isNormalizer,ie=t.onGestureStart,v=t.onGestureEnd,oe=t.onWheel,Re=t.onEnable,tt=t.onDisable,de=t.onClick,Ie=t.scrollSpeed,ze=t.capture,ve=t.allowClicks,rt=t.lockAxis,He=t.onLockAxis;this.target=o=ft(o)||zr,this.vars=t,d&&(d=Xe.utils.toArray(d)),i=i||1e-9,n=n||0,_=_||1,Ie=Ie||1,s=s||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ht.getComputedStyle(ki).lineHeight)||22);var br,Ve,it,ee,we,dt,yt,S=this,xt=0,nr=0,yr=t.passive||!u&&t.passive!==!1,be=Fr(o,ut),sr=Fr(o,De),xr=be(),qr=sr(),Ee=~s.indexOf("touch")&&!~s.indexOf("pointer")&&Vt[0]==="pointerdown",wr=tn(o),Se=o.ownerDocument||Or,Bt=[0,0,0],Rt=[0,0,0],ar=0,Ri=function(){return ar=en()},$e=function(I,te){return(S.event=I)&&d&&yu(I.target,d)||te&&Ee&&I.pointerType!=="touch"||D&&D(I,te)},xn=function(){S._vx.reset(),S._vy.reset(),Ve.pause(),f&&f(S)},or=function(){var I=S.deltaX=Za(Bt),te=S.deltaY=Za(Rt),z=Math.abs(I)>=i,N=Math.abs(te)>=i;F&&(z||N)&&F(S,I,te,Bt,Rt),z&&(T&&S.deltaX>0&&T(S),w&&S.deltaX<0&&w(S),C&&C(S),M&&S.deltaX<0!=xt<0&&M(S),xt=S.deltaX,Bt[0]=Bt[1]=Bt[2]=0),N&&(P&&S.deltaY>0&&P(S),x&&S.deltaY<0&&x(S),$&&$(S),j&&S.deltaY<0!=nr<0&&j(S),nr=S.deltaY,Rt[0]=Rt[1]=Rt[2]=0),(ee||it)&&(W&&W(S),it&&(g&&it===1&&g(S),m&&m(S),it=0),ee=!1),dt&&!(dt=!1)&&He&&He(S),we&&(oe(S),we=!1),br=0},ci=function(I,te,z){Bt[z]+=I,Rt[z]+=te,S._vx.update(I),S._vy.update(te),c?br||(br=requestAnimationFrame(or)):or()},ui=function(I,te){rt&&!yt&&(S.axis=yt=Math.abs(I)>Math.abs(te)?"x":"y",dt=!0),yt!=="y"&&(Bt[2]+=I,S._vx.update(I,!0)),yt!=="x"&&(Rt[2]+=te,S._vy.update(te,!0)),c?br||(br=requestAnimationFrame(or)):or()},Sr=function(I){if(!$e(I,1)){I=Ni(I,u);var te=I.clientX,z=I.clientY,N=te-S.x,R=z-S.y,q=S.isDragging;S.x=te,S.y=z,(q||(N||R)&&(Math.abs(S.startX-te)>=n||Math.abs(S.startY-z)>=n))&&(it||(it=q?2:1),q||(S.isDragging=!0),ui(N,R))}},Br=S.onPress=function(B){$e(B,1)||B&&B.button||(S.axis=yt=null,Ve.pause(),S.isPressed=!0,B=Ni(B),xt=nr=0,S.startX=S.x=B.clientX,S.startY=S.y=B.clientY,S._vx.reset(),S._vy.reset(),st(Q?o:Se,Vt[1],Sr,yr,!0),S.deltaX=S.deltaY=0,y&&y(S))},K=S.onRelease=function(B){if(!$e(B,1)){nt(Q?o:Se,Vt[1],Sr,!0);var I=!isNaN(S.y-S.startY),te=S.isDragging,z=te&&(Math.abs(S.x-S.startX)>3||Math.abs(S.y-S.startY)>3),N=Ni(B);!z&&I&&(S._vx.reset(),S._vy.reset(),u&&ve&&Xe.delayedCall(.08,function(){if(en()-ar>300&&!B.defaultPrevented){if(B.target.click)B.target.click();else if(Se.createEvent){var R=Se.createEvent("MouseEvents");R.initMouseEvent("click",!0,!0,ht,1,N.screenX,N.screenY,N.clientX,N.clientY,!1,!1,!1,!1,0,null),B.target.dispatchEvent(R)}}})),S.isDragging=S.isGesturing=S.isPressed=!1,f&&te&&!Q&&Ve.restart(!0),it&&or(),k&&te&&k(S),b&&b(S,z)}},Yr=function(I){return I.touches&&I.touches.length>1&&(S.isGesturing=!0)&&ie(I,S.isDragging)},Yt=function(){return(S.isGesturing=!1)||v(S)},Xt=function(I){if(!$e(I)){var te=be(),z=sr();ci((te-xr)*Ie,(z-qr)*Ie,1),xr=te,qr=z,f&&Ve.restart(!0)}},Ut=function(I){if(!$e(I)){I=Ni(I,u),oe&&(we=!0);var te=(I.deltaMode===1?l:I.deltaMode===2?ht.innerHeight:1)*_;ci(I.deltaX*te,I.deltaY*te,0),f&&!Q&&Ve.restart(!0)}},Xr=function(I){if(!$e(I)){var te=I.clientX,z=I.clientY,N=te-S.x,R=z-S.y;S.x=te,S.y=z,ee=!0,f&&Ve.restart(!0),(N||R)&&ui(N,R)}},di=function(I){S.event=I,E(S)},lr=function(I){S.event=I,Y(S)},Ii=function(I){return $e(I)||Ni(I,u)&&de(S)};Ve=S._dc=Xe.delayedCall(h||.25,xn).pause(),S.deltaX=S.deltaY=0,S._vx=Gs(0,50,!0),S._vy=Gs(0,50,!0),S.scrollX=be,S.scrollY=sr,S.isDragging=S.isGesturing=S.isPressed=!1,vl(this),S.enable=function(B){return S.isEnabled||(st(wr?Se:o,"scroll",Ws),s.indexOf("scroll")>=0&&st(wr?Se:o,"scroll",Xt,yr,ze),s.indexOf("wheel")>=0&&st(o,"wheel",Ut,yr,ze),(s.indexOf("touch")>=0&&gl||s.indexOf("pointer")>=0)&&(st(o,Vt[0],Br,yr,ze),st(Se,Vt[2],K),st(Se,Vt[3],K),ve&&st(o,"click",Ri,!0,!0),de&&st(o,"click",Ii),ie&&st(Se,"gesturestart",Yr),v&&st(Se,"gestureend",Yt),E&&st(o,Gr+"enter",di),Y&&st(o,Gr+"leave",lr),W&&st(o,Gr+"move",Xr)),S.isEnabled=!0,S.isDragging=S.isGesturing=S.isPressed=ee=it=!1,S._vx.reset(),S._vy.reset(),xr=be(),qr=sr(),B&&B.type&&Br(B),Re&&Re(S)),S},S.disable=function(){S.isEnabled&&(yi.filter(function(B){return B!==S&&tn(B.target)}).length||nt(wr?Se:o,"scroll",Ws),S.isPressed&&(S._vx.reset(),S._vy.reset(),nt(Q?o:Se,Vt[1],Sr,!0)),nt(wr?Se:o,"scroll",Xt,ze),nt(o,"wheel",Ut,ze),nt(o,Vt[0],Br,ze),nt(Se,Vt[2],K),nt(Se,Vt[3],K),nt(o,"click",Ri,!0),nt(o,"click",Ii),nt(Se,"gesturestart",Yr),nt(Se,"gestureend",Yt),nt(o,Gr+"enter",di),nt(o,Gr+"leave",lr),nt(o,Gr+"move",Xr),S.isEnabled=S.isPressed=S.isDragging=!1,tt&&tt(S))},S.kill=S.revert=function(){S.disable();var B=yi.indexOf(S);B>=0&&yi.splice(B,1),_r===S&&(_r=0)},yi.push(S),Q&&tn(o)&&(_r=S),S.enable(p)},vu(a,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),a})();Ce.version="3.15.1";Ce.create=function(a){return new Ce(a)};Ce.register=wl;Ce.getAll=function(){return yi.slice()};Ce.getById=function(a){return yi.filter(function(e){return e.vars.id===a})[0]};bl()&&Xe.registerPlugin(Ce);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var A,gi,H,se,Ct,ne,xa,ss,vn,rn,Xi,$n,Ke,ps,js,ot,Ja,eo,mi,Sl,Cs,kl,at,Ks,Tl,Cl,Tr,Qs,wa,Ci,Sa,Rr,Zs,$s,Pn=1,Qe=Date.now,Ps=Qe(),qt=0,Ui=0,to=function(e,r,t){var i=kt(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return t["_"+r+"Clamp"]=i,i?e.substr(6,e.length-7):e},ro=function(e,r){return r&&(!kt(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},xu=function a(){return Ui&&requestAnimationFrame(a)},io=function(){return ps=1},no=function(){return ps=0},Qt=function(e){return e},Hi=function(e){return Math.round(e*1e5)/1e5||0},$l=function(){return typeof window<"u"},Pl=function(){return A||$l()&&(A=window.gsap)&&A.registerPlugin&&A},si=function(e){return!!~xa.indexOf(e)},Ol=function(e){return(e==="Height"?Sa:H["inner"+e])||Ct["client"+e]||ne["client"+e]},zl=function(e){return Dr(e,"getBoundingClientRect")||(si(e)?function(){return Vn.width=H.innerWidth,Vn.height=Sa,Vn}:function(){return hr(e)})},wu=function(e,r,t){var i=t.d,n=t.d2,s=t.a;return(s=Dr(e,"getBoundingClientRect"))?function(){return s()[i]}:function(){return(r?Ol(n):e["client"+n])||0}},Su=function(e,r){return!r||~rr.indexOf(e)?zl(e):function(){return Vn}},tr=function(e,r){var t=r.s,i=r.d2,n=r.d,s=r.a;return Math.max(0,(t="scroll"+i)&&(s=Dr(e,t))?s()-zl(e)()[n]:si(e)?(Ct[t]||ne[t])-Ol(i):e[t]-e["offset"+i])},On=function(e,r){for(var t=0;t<mi.length;t+=3)(!r||~r.indexOf(mi[t+1]))&&e(mi[t],mi[t+1],mi[t+2])},kt=function(e){return typeof e=="string"},Je=function(e){return typeof e=="function"},Vi=function(e){return typeof e=="number"},jr=function(e){return typeof e=="object"},qi=function(e,r,t){return e&&e.progress(r?0:1)&&t&&e.pause()},pi=function(e,r,t){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return r(e,t)}):r(e,t);i&&i.totalTime&&(e.callbackAnimation=i)}},hi=Math.abs,Ml="left",Al="top",ka="right",Ta="bottom",ri="width",ii="height",nn="Right",sn="Left",an="Top",on="Bottom",Pe="padding",Et="margin",Di="Width",Ca="Height",Ae="px",Lt=function(e){return H.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},ku=function(e){var r=Lt(e).position;e.style.position=r==="absolute"||r==="fixed"?r:"relative"},so=function(e,r){for(var t in r)t in e||(e[t]=r[t]);return e},hr=function(e,r){var t=r&&Lt(e)[js]!=="matrix(1, 0, 0, 1, 0, 0)"&&A.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return t&&t.progress(0).kill(),i},as=function(e,r){var t=r.d2;return e["offset"+t]||e["client"+t]||0},Dl=function(e){var r=[],t=e.labels,i=e.duration(),n;for(n in t)r.push(t[n]/i);return r},Tu=function(e){return function(r){return A.utils.snap(Dl(e),r)}},$a=function(e){var r=A.utils.snap(e),t=Array.isArray(e)&&e.slice(0).sort(function(i,n){return i-n});return t?function(i,n,s){s===void 0&&(s=.001);var o;if(!n)return r(i);if(n>0){for(i-=s,o=0;o<t.length;o++)if(t[o]>=i)return t[o];return t[o-1]}else for(o=t.length,i+=s;o--;)if(t[o]<=i)return t[o];return t[0]}:function(i,n,s){s===void 0&&(s=.001);var o=r(i);return!n||Math.abs(o-i)<s||o-i<0==n<0?o:r(n<0?i-e:i+e)}},Cu=function(e){return function(r,t){return $a(Dl(e))(r,t.direction)}},zn=function(e,r,t,i){return t.split(",").forEach(function(n){return e(r,n,i)})},Ne=function(e,r,t,i,n){return e.addEventListener(r,t,{passive:!i,capture:!!n})},Fe=function(e,r,t,i){return e.removeEventListener(r,t,!!i)},Mn=function(e,r,t){t=t&&t.wheelHandler,t&&(e(r,"wheel",t),e(r,"touchmove",t))},ao={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},An={toggleActions:"play",anticipatePin:0},os={top:0,left:0,center:.5,bottom:1,right:1},Yn=function(e,r){if(kt(e)){var t=e.indexOf("="),i=~t?+(e.charAt(t-1)+1)*parseFloat(e.substr(t+1)):0;~t&&(e.indexOf("%")>t&&(i*=r/100),e=e.substr(0,t-1)),e=i+(e in os?os[e]*r:~e.indexOf("%")?parseFloat(e)*r/100:parseFloat(e)||0)}return e},Dn=function(e,r,t,i,n,s,o,l){var c=n.startColor,u=n.endColor,f=n.fontSize,h=n.indent,d=n.fontWeight,_=se.createElement("div"),p=si(t)||Dr(t,"pinType")==="fixed",g=e.indexOf("scroller")!==-1,k=p?ne:t.tagName==="IFRAME"?t.contentDocument.body:t,m=e.indexOf("start")!==-1,y=m?c:u,b="border-color:"+y+";font-size:"+f+";color:"+y+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return b+="position:"+((g||l)&&p?"fixed;":"absolute;"),(g||l||!p)&&(b+=(i===De?ka:Ta)+":"+(s+parseFloat(h))+"px;"),o&&(b+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),_._isStart=m,_.setAttribute("class","gsap-marker-"+e+(r?" marker-"+r:"")),_.style.cssText=b,_.innerText=r||r===0?e+"-"+r:e,k.children[0]?k.insertBefore(_,k.children[0]):k.appendChild(_),_._offset=_["offset"+i.op.d2],Xn(_,0,i,m),_},Xn=function(e,r,t,i){var n={display:"block"},s=t[i?"os2":"p2"],o=t[i?"p2":"os2"];e._isFlipped=i,n[t.a+"Percent"]=i?-100:0,n[t.a]=i?"1px":0,n["border"+s+Di]=1,n["border"+o+Di]=0,n[t.p]=r+"px",A.set(e,n)},X=[],Js={},bn,oo=function(){return Qe()-qt>34&&(bn||(bn=requestAnimationFrame(gr)))},_i=function(){(!at||!at.isPressed||at.startX>ne.clientWidth)&&(V.cache++,at?bn||(bn=requestAnimationFrame(gr)):gr(),qt||oi("scrollStart"),qt=Qe())},Os=function(){Cl=H.innerWidth,Tl=H.innerHeight},Wi=function(e){V.cache++,(e===!0||!Ke&&!kl&&!se.fullscreenElement&&!se.webkitFullscreenElement&&(!Ks||Cl!==H.innerWidth||Math.abs(H.innerHeight-Tl)>H.innerHeight*.25))&&ss.restart(!0)},ai={},$u=[],Rl=function a(){return Fe(G,"scrollEnd",a)||Qr(!0)},oi=function(e){return ai[e]&&ai[e].map(function(r){return r()})||$u},St=[],Il=function(e){for(var r=0;r<St.length;r+=5)(!e||St[r+4]&&St[r+4].query===e)&&(St[r].style.cssText=St[r+1],St[r].getBBox&&St[r].setAttribute("transform",St[r+2]||""),St[r+3].uncache=1)},El=function(){V.cache++,V.forEach(function(e){return Je(e)&&(e.rec=e())})},Pa=function(e,r){var t;for(ot=0;ot<X.length;ot++)t=X[ot],t&&(!r||t._ctx===r)&&(e?t.kill(1):t.revert(!0,!0));Rr=!0,r&&Il(r),r||oi("revert")},Ll=function(e,r){V.cache++,(r||!lt)&&V.forEach(function(t){return Je(t)&&t.cacheID++&&(t.rec=0)}),kt(e)&&(wa=e,H.history.scrollRestoration!==e&&(H.history.scrollRestoration=e))},lt,ni=0,lo,Pu=function(){if(lo!==ni){var e=lo=ni;requestAnimationFrame(function(){return e===ni&&Qr(!0)})}},Fl=function(){ne.appendChild(Ci),Sa=!at&&Ci.offsetHeight||H.innerHeight,ne.removeChild(Ci)},co=function(e){return vn(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(r){return r.style.display=e?"none":"block"})},Qr=function(e,r){if(Ct=se.documentElement,ne=se.body,xa=[H,se,Ct,ne],qt&&!e&&!Rr){Ne(G,"scrollEnd",Rl);return}Fl(),lt=G.isRefreshing=!0,Rr||El();var t=oi("refreshInit");Sl&&G.sort(),r||Pa(),V.forEach(function(i){Je(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),X.slice(0).forEach(function(i){return i.refresh()}),Rr=!1,X.forEach(function(i){if(i._subPinOffset&&i.pin){var n=i.vars.horizontal?"offsetWidth":"offsetHeight",s=i.pin[n];i.revert(!0,1),i.adjustPinSpacing(i.pin[n]-s),i.refresh()}}),Zs=1,co(!0),X.forEach(function(i){var n=tr(i.scroller,i._dir),s=i.vars.end==="max"||i._endClamp&&i.end>n,o=i._startClamp&&i.start>=n;(s||o)&&i.setPositions(o?n-1:i.start,s?Math.max(o?n:i.start+1,n):i.end,!0)}),co(!1),Zs=0,t.forEach(function(i){return i&&i.render&&i.render(-1)}),V.forEach(function(i){Je(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Ll(wa,1),ss.pause(),ni++,lt=2,gr(2),X.forEach(function(i){return Je(i.vars.onRefresh)&&i.vars.onRefresh(i)}),lt=G.isRefreshing=!1,oi("refresh")},ea=0,Un=1,ln,gr=function(e){if(e===2||!lt&&!Rr){G.isUpdating=!0,ln&&ln.update(0);var r=X.length,t=Qe(),i=t-Ps>=50,n=r&&X[0].scroll();if(Un=ea>n?-1:1,lt||(ea=n),i&&(qt&&!ps&&t-qt>200&&(qt=0,oi("scrollEnd")),Xi=Ps,Ps=t),Un<0){for(ot=r;ot-- >0;)X[ot]&&X[ot].update(0,i);Un=1}else for(ot=0;ot<r;ot++)X[ot]&&X[ot].update(0,i);G.isUpdating=!1}bn=0},ta=[Ml,Al,Ta,ka,Et+on,Et+nn,Et+an,Et+sn,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Hn=ta.concat([ri,ii,"boxSizing","max"+Di,"max"+Ca,"position",Et,Pe,Pe+an,Pe+nn,Pe+on,Pe+sn]),Ou=function(e,r,t){$i(t);var i=e._gsap;if(i.spacerIsNative)$i(i.spacerState);else if(e._gsap.swappedIn){var n=r.parentNode;n&&(n.insertBefore(e,r),n.removeChild(r))}e._gsap.swappedIn=!1},zs=function(e,r,t,i){if(!e._gsap.swappedIn){for(var n=ta.length,s=r.style,o=e.style,l;n--;)l=ta[n],s[l]=t[l];s.position=t.position==="absolute"?"absolute":"relative",t.display==="inline"&&(s.display="inline-block"),o[Ta]=o[ka]="auto",s.flexBasis=t.flexBasis||"auto",s.overflow="visible",s.boxSizing="border-box",s[ri]=as(e,ut)+Ae,s[ii]=as(e,De)+Ae,s[Pe]=o[Et]=o[Al]=o[Ml]="0",$i(i),o[ri]=o["max"+Di]=t[ri],o[ii]=o["max"+Ca]=t[ii],o[Pe]=t[Pe],e.parentNode!==r&&(e.parentNode.insertBefore(r,e),r.appendChild(e)),e._gsap.swappedIn=!0}},zu=/([A-Z])/g,$i=function(e){if(e){var r=e.t.style,t=e.length,i=0,n,s;for((e.t._gsap||A.core.getCache(e.t)).uncache=1;i<t;i+=2)s=e[i+1],n=e[i],s?r[n]=s:r[n]&&r.removeProperty(n.replace(zu,"-$1").toLowerCase())}},Rn=function(e){for(var r=Hn.length,t=e.style,i=[],n=0;n<r;n++)i.push(Hn[n],t[Hn[n]]);return i.t=e,i},Mu=function(e,r,t){for(var i=[],n=e.length,s=t?8:0,o;s<n;s+=2)o=e[s],i.push(o,o in r?r[o]:e[s+1]);return i.t=e.t,i},Vn={left:0,top:0},uo=function(e,r,t,i,n,s,o,l,c,u,f,h,d,_){Je(e)&&(e=e(l)),kt(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?Yn("0"+e.substr(3),t):0));var p=d?d.time():0,g,k,m;if(d&&d.seek(0),isNaN(e)||(e=+e),Vi(e))d&&(e=A.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,h,e)),o&&Xn(o,t,i,!0);else{Je(r)&&(r=r(l));var y=(e||"0").split(" "),b,T,w,x;m=ft(r,l)||ne,b=hr(m)||{},(!b||!b.left&&!b.top)&&Lt(m).display==="none"&&(x=m.style.display,m.style.display="block",b=hr(m),x?m.style.display=x:m.style.removeProperty("display")),T=Yn(y[0],b[i.d]),w=Yn(y[1]||"0",t),e=b[i.p]-c[i.p]-u+T+n-w,o&&Xn(o,w,i,t-w<20||o._isStart&&w>20),t-=t-w}if(_&&(l[_]=e||-.001,e<0&&(e=0)),s){var P=e+t,C=s._isStart;g="scroll"+i.d2,Xn(s,P,i,C&&P>20||!C&&(f?Math.max(ne[g],Ct[g]):s.parentNode[g])<=P+1),f&&(c=hr(o),f&&(s.style[i.op.p]=c[i.op.p]-i.op.m-s._offset+Ae))}return d&&m&&(g=hr(m),d.seek(h),k=hr(m),d._caScrollDist=g[i.p]-k[i.p],e=e/d._caScrollDist*h),d&&d.seek(p),d?e:Math.round(e)},Au=/(webkit|moz|length|cssText|inset)/i,fo=function(e,r,t,i){if(e.parentNode!==r){var n=e.style,s,o;if(r===ne){e._stOrig=n.cssText,o=Lt(e);for(s in o)!+s&&!Au.test(s)&&o[s]&&typeof n[s]=="string"&&s!=="0"&&(n[s]=o[s]);n.top=t,n.left=i}else n.cssText=e._stOrig;A.core.getCache(e).uncache=1,r.appendChild(e)}},Nl=function(e,r,t){var i=r,n=i;return function(s){var o=Math.round(e());return o!==i&&o!==n&&Math.abs(o-i)>3&&Math.abs(o-n)>3&&(s=o,t&&t()),n=i,i=Math.round(s),i}},In=function(e,r,t){var i={};i[r.p]="+="+t,A.set(e,i)},po=function(e,r){var t=Fr(e,r),i="_scroll"+r.p2,n=function s(o,l,c,u,f){var h=s.tween,d=l.onComplete,_={};c=c||t();var p=Nl(t,c,function(){h.kill(),s.tween=0});return f=u&&f||0,u=u||o-c,h&&h.kill(),l[i]=o,l.inherit=!1,l.modifiers=_,_[i]=function(){return p(c+u*h.ratio+f*h.ratio*h.ratio)},l.onUpdate=function(){V.cache++,s.tween&&gr()},l.onComplete=function(){s.tween=0,d&&d.call(h)},h=s.tween=A.to(e,l),h};return e[i]=t,t.wheelHandler=function(){return n.tween&&n.tween.kill()&&(n.tween=0)},Ne(e,"wheel",t.wheelHandler),G.isTouch&&Ne(e,"touchmove",t.wheelHandler),n},G=(function(){function a(r,t){gi||a.register(A)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Qs(this),this.init(r,t)}var e=a.prototype;return e.init=function(t,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ui){this.update=this.refresh=this.kill=Qt;return}t=so(kt(t)||Vi(t)||t.nodeType?{trigger:t}:t,An);var n=t,s=n.onUpdate,o=n.toggleClass,l=n.id,c=n.onToggle,u=n.onRefresh,f=n.scrub,h=n.trigger,d=n.pin,_=n.pinSpacing,p=n.invalidateOnRefresh,g=n.anticipatePin,k=n.onScrubComplete,m=n.onSnapComplete,y=n.once,b=n.snap,T=n.pinReparent,w=n.pinSpacer,x=n.containerAnimation,P=n.fastScrollEnd,C=n.preventOverlaps,$=t.horizontal||t.containerAnimation&&t.horizontal!==!1?ut:De,F=!f&&f!==0,M=ft(t.scroller||H),j=A.core.getCache(M),E=si(M),Y=("pinType"in t?t.pinType:Dr(M,"pinType")||E&&"fixed")==="fixed",W=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],D=F&&t.toggleActions.split(" "),Q="markers"in t?t.markers:An.markers,ie=E?0:parseFloat(Lt(M)["border"+$.p2+Di])||0,v=this,oe=t.onRefreshInit&&function(){return t.onRefreshInit(v)},Re=wu(M,E,$),tt=Su(M,E),de=0,Ie=0,ze=0,ve=Fr(M,$),rt,He,br,Ve,it,ee,we,dt,yt,S,xt,nr,yr,be,sr,xr,qr,Ee,wr,Se,Bt,Rt,ar,Ri,$e,xn,or,ci,ui,Sr,Br,K,Yr,Yt,Xt,Ut,Xr,di,lr;if(v._startClamp=v._endClamp=!1,v._dir=$,g*=45,v.scroller=M,v.scroll=x?x.time.bind(x):ve,Ve=ve(),Rr&&ve.rec==null&&(ve.rec=Ve),v.vars=t,i=i||t.animation,"refreshPriority"in t&&(Sl=1,t.refreshPriority===-9999&&(ln=v)),j.tweenScroll=j.tweenScroll||{top:po(M,De),left:po(M,ut)},v.tweenTo=rt=j.tweenScroll[$.p],v.scrubDuration=function(z){Yr=Vi(z)&&z,Yr?K?K.duration(z):K=A.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Yr,paused:!0,onComplete:function(){return k&&k(v)}}):(K&&K.progress(1).kill(),K=0)},i&&(i.vars.lazy=!1,i._initted&&!v.isReverted||i.vars.immediateRender!==!1&&t.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),v.animation=i.pause(),i.scrollTrigger=v,v.scrubDuration(f),Sr=0,l||(l=i.vars.id)),b&&((!jr(b)||b.push)&&(b={snapTo:b}),"scrollBehavior"in ne.style&&A.set(E?[ne,Ct]:M,{scrollBehavior:"auto"}),V.forEach(function(z){return Je(z)&&z.target===(E?se.scrollingElement||Ct:M)&&(z.smooth=!1)}),br=Je(b.snapTo)?b.snapTo:b.snapTo==="labels"?Tu(i):b.snapTo==="labelsDirectional"?Cu(i):b.directional!==!1?function(z,N){return $a(b.snapTo)(z,Qe()-Ie<500?0:N.direction)}:A.utils.snap(b.snapTo),Yt=b.duration||{min:.1,max:2},Yt=jr(Yt)?rn(Yt.min,Yt.max):rn(Yt,Yt),Xt=A.delayedCall(b.delay||Yr/2||.1,function(){var z=ve(),N=Qe()-Ie<500,R=rt.tween;if((N||Math.abs(v.getVelocity())<10)&&!R&&!ps&&de!==z){var q=(z-ee)/be,Le=i&&!F?i.totalProgress():q,Z=N?0:(Le-Br)/(Qe()-Xi)*1e3||0,ke=A.utils.clamp(-q,1-q,hi(Z/2)*Z/.185),We=q+(b.inertia===!1?0:ke),ye,fe,ce=b,Ht=ce.onStart,he=ce.onInterrupt,wt=ce.onComplete;if(ye=br(We,v),Vi(ye)||(ye=We),fe=Math.max(0,Math.round(ee+ye*be)),z<=we&&z>=ee&&fe!==z){if(R&&!R._initted&&R.data<=hi(fe-z))return;b.inertia===!1&&(ke=ye-q),rt(fe,{duration:Yt(hi(Math.max(hi(We-Le),hi(ye-Le))*.185/Z/.05||0)),ease:b.ease||"power3",data:hi(fe-z),onInterrupt:function(){return Xt.restart(!0)&&he&&pi(v,he)},onComplete:function(){v.update(),de=ve(),i&&!F&&(K?K.resetTo("totalProgress",ye,i._tTime/i._tDur):i.progress(ye)),Sr=Br=i&&!F?i.totalProgress():v.progress,m&&m(v),wt&&pi(v,wt)}},z,ke*be,fe-z-ke*be),Ht&&pi(v,Ht,rt.tween)}}else v.isActive&&de!==z&&Xt.restart(!0)}).pause()),l&&(Js[l]=v),h=v.trigger=ft(h||d!==!0&&d),lr=h&&h._gsap&&h._gsap.stRevert,lr&&(lr=lr(v)),d=d===!0?h:ft(d),kt(o)&&(o={targets:h,className:o}),d&&(_===!1||_===Et||(_=!_&&d.parentNode&&d.parentNode.style&&Lt(d.parentNode).display==="flex"?!1:Pe),v.pin=d,He=A.core.getCache(d),He.spacer?sr=He.pinState:(w&&(w=ft(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),He.spacerIsNative=!!w,w&&(He.spacerState=Rn(w))),He.spacer=Ee=w||se.createElement("div"),Ee.classList.add("pin-spacer"),l&&Ee.classList.add("pin-spacer-"+l),He.pinState=sr=Rn(d)),t.force3D!==!1&&A.set(d,{force3D:!0}),v.spacer=Ee=He.spacer,ui=Lt(d),Ri=ui[_+$.os2],Se=A.getProperty(d),Bt=A.quickSetter(d,$.a,Ae),zs(d,Ee,ui),qr=Rn(d)),Q){nr=jr(Q)?so(Q,ao):ao,S=Dn("scroller-start",l,M,$,nr,0),xt=Dn("scroller-end",l,M,$,nr,0,S),wr=S["offset"+$.op.d2];var Ii=ft(Dr(M,"content")||M);dt=this.markerStart=Dn("start",l,Ii,$,nr,wr,0,x),yt=this.markerEnd=Dn("end",l,Ii,$,nr,wr,0,x),x&&(di=A.quickSetter([dt,yt],$.a,Ae)),!Y&&!(rr.length&&Dr(M,"fixedMarkers")===!0)&&(ku(E?ne:M),A.set([S,xt],{force3D:!0}),xn=A.quickSetter(S,$.a,Ae),ci=A.quickSetter(xt,$.a,Ae))}if(x){var B=x.vars.onUpdate,I=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){v.update(0,0,1),B&&B.apply(x,I||[])})}if(v.previous=function(){return X[X.indexOf(v)-1]},v.next=function(){return X[X.indexOf(v)+1]},v.revert=function(z,N){if(!N)return v.kill(!0);var R=z!==!1||!v.enabled,q=Ke;R!==v.isReverted&&(R&&(Ut=Math.max(ve(),v.scroll.rec||0),ze=v.progress,Xr=i&&i.progress()),dt&&[dt,yt,S,xt].forEach(function(Le){return Le.style.display=R?"none":"block"}),R&&(Ke=v,v.update(R)),d&&(!T||!v.isActive)&&(R?Ou(d,Ee,sr):zs(d,Ee,Lt(d),$e)),R||v.update(R),Ke=q,v.isReverted=R)},v.refresh=function(z,N,R,q){if(!((Ke||!v.enabled)&&!N)){if(d&&z&&qt){Ne(a,"scrollEnd",Rl);return}!lt&&oe&&oe(v),Ke=v,rt.tween&&!R&&(rt.tween.kill(),rt.tween=0),K&&K.pause(),p&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(kr){return kr.vars.immediateRender&&kr.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),v.isReverted||v.revert(!0,!0),v._subPinOffset=!1;var Le=Re(),Z=tt(),ke=x?x.duration():tr(M,$),We=be<=.01||!be,ye=0,fe=q||0,ce=jr(R)?R.end:t.end,Ht=t.endTrigger||h,he=jr(R)?R.start:t.start||(t.start===0||!h?0:d?"0 0":"0 100%"),wt=v.pinnedContainer=t.pinnedContainer&&ft(t.pinnedContainer,v),Wt=h&&Math.max(0,X.indexOf(v))||0,Be=Wt,Ye,Ge,Ur,wn,je,Me,Gt,gs,Aa,Ei,jt,Li,Sn;for(Q&&jr(R)&&(Li=A.getProperty(S,$.p),Sn=A.getProperty(xt,$.p));Be-- >0;)Me=X[Be],Me.end||Me.refresh(0,1)||(Ke=v),Gt=Me.pin,Gt&&(Gt===h||Gt===d||Gt===wt)&&!Me.isReverted&&(Ei||(Ei=[]),Ei.unshift(Me),Me.revert(!0,!0)),Me!==X[Be]&&(Wt--,Be--);for(Je(he)&&(he=he(v)),he=to(he,"start",v),ee=uo(he,h,Le,$,ve(),dt,S,v,Z,ie,Y,ke,x,v._startClamp&&"_startClamp")||(d?-.001:0),Je(ce)&&(ce=ce(v)),kt(ce)&&!ce.indexOf("+=")&&(~ce.indexOf(" ")?ce=(kt(he)?he.split(" ")[0]:"")+ce:(ye=Yn(ce.substr(2),Le),ce=kt(he)?he:(x?A.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,ee):ee)+ye,Ht=h)),ce=to(ce,"end",v),we=Math.max(ee,uo(ce||(Ht?"100% 0":ke),Ht,Le,$,ve()+ye,yt,xt,v,Z,ie,Y,ke,x,v._endClamp&&"_endClamp"))||-.001,ye=0,Be=Wt;Be--;)Me=X[Be]||{},Gt=Me.pin,Gt&&Me.start-Me._pinPush<=ee&&!x&&Me.end>0&&(Ye=Me.end-(v._startClamp?Math.max(0,Me.start):Me.start),(Gt===h&&Me.start-Me._pinPush<ee||Gt===wt)&&isNaN(he)&&(ye+=Ye*(1-Me.progress)),Gt===d&&(fe+=Ye));if(ee+=ye,we+=ye,v._startClamp&&(v._startClamp+=ye),v._endClamp&&!lt&&(v._endClamp=we||-.001,we=Math.min(we,tr(M,$))),be=we-ee||(ee-=.01)&&.001,We&&(ze=A.utils.clamp(0,1,A.utils.normalize(ee,we,Ut))),v._pinPush=fe,dt&&ye&&(Ye={},Ye[$.a]="+="+ye,wt&&(Ye[$.p]="-="+ve()),A.set([dt,yt],Ye)),d&&!(Zs&&v.end>=tr(M,$)))Ye=Lt(d),wn=$===De,Ur=ve(),Rt=parseFloat(Se($.a))+fe,!ke&&we>1&&(jt=(E?se.scrollingElement||Ct:M).style,jt={style:jt,value:jt["overflow"+$.a.toUpperCase()]},E&&Lt(ne)["overflow"+$.a.toUpperCase()]!=="scroll"&&(jt.style["overflow"+$.a.toUpperCase()]="scroll")),zs(d,Ee,Ye),qr=Rn(d),Ge=hr(d,!0),gs=Y&&Fr(M,wn?ut:De)(),_?($e=[_+$.os2,be+fe+Ae],$e.t=Ee,Be=_===Pe?as(d,$)+be+fe:0,Be&&($e.push($.d,Be+Ae),Ee.style.flexBasis!=="auto"&&(Ee.style.flexBasis=Be+Ae)),$i($e),wt&&X.forEach(function(kr){kr.pin===wt&&kr.vars.pinSpacing!==!1&&(kr._subPinOffset=!0)}),Y&&ve(Ut)):(Be=as(d,$),Be&&Ee.style.flexBasis!=="auto"&&(Ee.style.flexBasis=Be+Ae)),Y&&(je={top:Ge.top+(wn?Ur-ee:gs)+Ae,left:Ge.left+(wn?gs:Ur-ee)+Ae,boxSizing:"border-box",position:"fixed"},je[ri]=je["max"+Di]=Math.ceil(Ge.width)+Ae,je[ii]=je["max"+Ca]=Math.ceil(Ge.height)+Ae,je[Et]=je[Et+an]=je[Et+nn]=je[Et+on]=je[Et+sn]="0",je[Pe]=Ye[Pe],je[Pe+an]=Ye[Pe+an],je[Pe+nn]=Ye[Pe+nn],je[Pe+on]=Ye[Pe+on],je[Pe+sn]=Ye[Pe+sn],xr=Mu(sr,je,T),lt&&ve(0)),i?(Aa=i._initted,Cs(1),i.render(i.duration(),!0,!0),ar=Se($.a)-Rt+be+fe,or=Math.abs(be-ar)>1,Y&&or&&xr.splice(xr.length-2,2),i.render(0,!0,!0),Aa||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Cs(0)):ar=be,jt&&(jt.value?jt.style["overflow"+$.a.toUpperCase()]=jt.value:jt.style.removeProperty("overflow-"+$.a));else if(h&&ve()&&!x)for(Ge=h.parentNode;Ge&&Ge!==ne;)Ge._pinOffset&&(ee-=Ge._pinOffset,we-=Ge._pinOffset),Ge=Ge.parentNode;Ei&&Ei.forEach(function(kr){return kr.revert(!1,!0)}),v.start=ee,v.end=we,Ve=it=lt?Ut:ve(),!x&&!lt&&!Rr&&(Ve<Ut&&ve(Ut),v.scroll.rec=0),v.revert(!1,!0),Ie=Qe(),Xt&&(de=-1,Xt.restart(!0)),Ke=0,i&&F&&(i._initted||Xr)&&i.progress()!==Xr&&i.progress(Xr||0,!0).render(i.time(),!0,!0),(We||ze!==v.progress||x||p||i&&!i._initted)&&(i&&!F&&(i._initted||ze||i.vars.immediateRender!==!1)&&i.totalProgress(x&&ee<-.001&&!ze?A.utils.normalize(ee,we,0):ze,!0),v.progress=We||(Ve-ee)/be===ze?0:ze),d&&_&&(Ee._pinOffset=Math.round(v.progress*ar)),K&&K.invalidate(),isNaN(Li)||(Li-=A.getProperty(S,$.p),Sn-=A.getProperty(xt,$.p),In(S,$,Li),In(dt,$,Li-(q||0)),In(xt,$,Sn),In(yt,$,Sn-(q||0))),We&&!lt&&v.update(),u&&!lt&&!yr&&(yr=!0,u(v),yr=!1)}},v.getVelocity=function(){return(ve()-it)/(Qe()-Xi)*1e3||0},v.endAnimation=function(){qi(v.callbackAnimation),i&&(K?K.progress(1):i.paused()?F||qi(i,v.direction<0,1):qi(i,i.reversed()))},v.labelToScroll=function(z){return i&&i.labels&&(ee||v.refresh()||ee)+i.labels[z]/i.duration()*be||0},v.getTrailing=function(z){var N=X.indexOf(v),R=v.direction>0?X.slice(0,N).reverse():X.slice(N+1);return(kt(z)?R.filter(function(q){return q.vars.preventOverlaps===z}):R).filter(function(q){return v.direction>0?q.end<=ee:q.start>=we})},v.update=function(z,N,R){if(!(x&&!R&&!z)){var q=lt===!0?Ut:v.scroll(),Le=z?0:(q-ee)/be,Z=Le<0?0:Le>1?1:Le||0,ke=v.progress,We,ye,fe,ce,Ht,he,wt,Wt;if(N&&(it=Ve,Ve=x?ve():q,b&&(Br=Sr,Sr=i&&!F?i.totalProgress():Z)),g&&d&&!Ke&&!Pn&&qt&&(!Z&&ee<q+(q-it)/(Qe()-Xi)*g?Z=1e-4:Z===1&&we>q+(q-it)/(Qe()-Xi)*g&&(Z=.9999)),Z!==ke&&v.enabled){if(We=v.isActive=!!Z&&Z<1,ye=!!ke&&ke<1,he=We!==ye,Ht=he||!!Z!=!!ke,v.direction=Z>ke?1:-1,v.progress=Z,Ht&&!Ke&&(fe=Z&&!ke?0:Z===1?1:ke===1?2:3,F&&(ce=!he&&D[fe+1]!=="none"&&D[fe+1]||D[fe],Wt=i&&(ce==="complete"||ce==="reset"||ce in i))),C&&(he||Wt)&&(Wt||f||!i)&&(Je(C)?C(v):v.getTrailing(C).forEach(function(Ur){return Ur.endAnimation()})),F||(K&&!Ke&&!Pn?(K._dp._time-K._start!==K._time&&K.render(K._dp._time-K._start),K.resetTo?K.resetTo("totalProgress",Z,i._tTime/i._tDur):(K.vars.totalProgress=Z,K.invalidate().restart())):i&&i.totalProgress(Z,!!(Ke&&(Ie||z)))),d){if(z&&_&&(Ee.style[_+$.os2]=Ri),!Y)Bt(Hi(Rt+ar*Z));else if(Ht){if(wt=!z&&Z>ke&&we+1>q&&q+1>=tr(M,$),T)if(!z&&(We||wt)){var Be=hr(d,!0),Ye=q-ee;fo(d,ne,Be.top+($===De?Ye:0)+Ae,Be.left+($===De?0:Ye)+Ae)}else fo(d,Ee);$i(We||wt?xr:qr),or&&Z<1&&We||Bt(Rt+(Z===1&&!wt?ar:0))}}b&&!rt.tween&&!Ke&&!Pn&&Xt.restart(!0),o&&(he||y&&Z&&(Z<1||!$s))&&vn(o.targets).forEach(function(Ur){return Ur.classList[We||y?"add":"remove"](o.className)}),s&&!F&&!z&&s(v),Ht&&!Ke?(F&&(Wt&&(ce==="complete"?i.pause().totalProgress(1):ce==="reset"?i.restart(!0).pause():ce==="restart"?i.restart(!0):i[ce]()),s&&s(v)),(he||!$s)&&(c&&he&&pi(v,c),W[fe]&&pi(v,W[fe]),y&&(Z===1?v.kill(!1,1):W[fe]=0),he||(fe=Z===1?1:3,W[fe]&&pi(v,W[fe]))),P&&!We&&Math.abs(v.getVelocity())>(Vi(P)?P:2500)&&(qi(v.callbackAnimation),K?K.progress(1):qi(i,ce==="reverse"?1:!Z,1))):F&&s&&!Ke&&s(v)}if(ci){var Ge=x?q/x.duration()*(x._caScrollDist||0):q;xn(Ge+(S._isFlipped?1:0)),ci(Ge)}di&&di(-q/x.duration()*(x._caScrollDist||0))}},v.enable=function(z,N){v.enabled||(v.enabled=!0,Ne(M,"resize",Wi),E||Ne(M,"scroll",_i),oe&&Ne(a,"refreshInit",oe),z!==!1&&(v.progress=ze=0,Ve=it=de=ve()),N!==!1&&v.refresh())},v.getTween=function(z){return z&&rt?rt.tween:K},v.setPositions=function(z,N,R,q){if(x){var Le=x.scrollTrigger,Z=x.duration(),ke=Le.end-Le.start;z=Le.start+ke*z/Z,N=Le.start+ke*N/Z}v.refresh(!1,!1,{start:ro(z,R&&!!v._startClamp),end:ro(N,R&&!!v._endClamp)},q),v.update()},v.adjustPinSpacing=function(z){if($e&&z){var N=$e.indexOf($.d)+1;$e[N]=parseFloat($e[N])+z+Ae,$e[1]=parseFloat($e[1])+z+Ae,$i($e)}},v.disable=function(z,N){if(z!==!1&&v.revert(!0,!0),v.enabled&&(v.enabled=v.isActive=!1,N||K&&K.pause(),Ut=0,He&&(He.uncache=1),oe&&Fe(a,"refreshInit",oe),Xt&&(Xt.pause(),rt.tween&&rt.tween.kill()&&(rt.tween=0)),!E)){for(var R=X.length;R--;)if(X[R].scroller===M&&X[R]!==v)return;Fe(M,"resize",Wi),E||Fe(M,"scroll",_i)}},v.kill=function(z,N){v.disable(z,N),K&&!N&&K.kill(),l&&delete Js[l];var R=X.indexOf(v);R>=0&&X.splice(R,1),R===ot&&Un>0&&ot--,R=0,X.forEach(function(q){return q.scroller===v.scroller&&(R=1)}),R||lt||Rr||(v.scroll.rec=0),i&&(i.scrollTrigger=null,z&&i.revert({kill:!1}),N||i.kill()),dt&&[dt,yt,S,xt].forEach(function(q){return q.parentNode&&q.parentNode.removeChild(q)}),ln===v&&(ln=0),d&&(He&&(He.uncache=1),R=0,X.forEach(function(q){return q.pin===d&&R++}),R||(He.spacer=0)),t.onKill&&t.onKill(v)},X.push(v),v.enable(!1,!1),lr&&lr(v),i&&i.add&&!be){var te=v.update;v.update=function(){v.update=te,V.cache++,ee||we||v.refresh()},A.delayedCall(.01,v.update),be=.01,ee=we=0}else v.refresh();d&&Pu()},a.register=function(t){return gi||(A=t||Pl(),$l()&&window.document&&a.enable(),gi=Ui),gi},a.defaults=function(t){if(t)for(var i in t)An[i]=t[i];return An},a.disable=function(t,i){Ui=0,X.forEach(function(s){return s[i?"kill":"disable"](t)}),Fe(H,"wheel",_i),Fe(se,"scroll",_i),clearInterval($n),Fe(se,"touchcancel",Qt),Fe(ne,"touchstart",Qt),zn(Fe,se,"pointerdown,touchstart,mousedown",io),zn(Fe,se,"pointerup,touchend,mouseup",no),ss.kill(),On(Fe);for(var n=0;n<V.length;n+=3)Mn(Fe,V[n],V[n+1]),Mn(Fe,V[n],V[n+2])},a.enable=function(){if(H=window,se=document,Ct=se.documentElement,ne=se.body,A){if(vn=A.utils.toArray,rn=A.utils.clamp,Qs=A.core.context||Qt,Cs=A.core.suppressOverwrites||Qt,wa=H.history.scrollRestoration||"auto",ea=H.pageYOffset||0,A.core.globals("ScrollTrigger",a),ne){Ui=1,Ci=document.createElement("div"),Ci.style.height="100vh",Ci.style.position="absolute",Fl(),xu(),Ce.register(A),a.isTouch=Ce.isTouch,Tr=Ce.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Ks=Ce.isTouch===1,Ne(H,"wheel",_i),xa=[H,se,Ct,ne],A.matchMedia?(a.matchMedia=function(u){var f=A.matchMedia(),h;for(h in u)f.add(h,u[h]);return f},A.addEventListener("matchMediaInit",function(){El(),Pa()}),A.addEventListener("matchMediaRevert",function(){return Il()}),A.addEventListener("matchMedia",function(){Qr(0,1),oi("matchMedia")}),A.matchMedia().add("(orientation: portrait)",function(){return Os(),Os})):console.warn("Requires GSAP 3.11.0 or later"),Os(),Ne(se,"scroll",_i);var t=ne.hasAttribute("style"),i=ne.style,n=i.borderTopStyle,s=A.core.Animation.prototype,o,l;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=hr(ne),De.m=Math.round(o.top+De.sc())||0,ut.m=Math.round(o.left+ut.sc())||0,n?i.borderTopStyle=n:i.removeProperty("border-top-style"),t||(ne.setAttribute("style",""),ne.removeAttribute("style")),$n=setInterval(oo,250),A.delayedCall(.5,function(){return Pn=0}),Ne(se,"touchcancel",Qt),Ne(ne,"touchstart",Qt),zn(Ne,se,"pointerdown,touchstart,mousedown",io),zn(Ne,se,"pointerup,touchend,mouseup",no),js=A.utils.checkPrefix("transform"),Hn.push(js),gi=Qe(),ss=A.delayedCall(.2,Qr).pause(),mi=[se,"visibilitychange",function(){var u=H.innerWidth,f=H.innerHeight;se.hidden?(Ja=u,eo=f):(Ja!==u||eo!==f)&&Wi()},se,"DOMContentLoaded",Qr,H,"load",Qr,H,"resize",Wi],On(Ne),X.forEach(function(u){return u.enable(0,1)}),l=0;l<V.length;l+=3)Mn(Fe,V[l],V[l+1]),Mn(Fe,V[l],V[l+2])}else if(se){var c=function u(){a.enable(),se.removeEventListener("DOMContentLoaded",u)};se.addEventListener("DOMContentLoaded",c)}}},a.config=function(t){"limitCallbacks"in t&&($s=!!t.limitCallbacks);var i=t.syncInterval;i&&clearInterval($n)||($n=i)&&setInterval(oo,i),"ignoreMobileResize"in t&&(Ks=a.isTouch===1&&t.ignoreMobileResize),"autoRefreshEvents"in t&&(On(Fe)||On(Ne,t.autoRefreshEvents||"none"),kl=(t.autoRefreshEvents+"").indexOf("resize")===-1)},a.scrollerProxy=function(t,i){var n=ft(t),s=V.indexOf(n),o=si(n);~s&&V.splice(s,o?6:2),i&&(o?rr.unshift(H,i,ne,i,Ct,i):rr.unshift(n,i))},a.clearMatchMedia=function(t){X.forEach(function(i){return i._ctx&&i._ctx.query===t&&i._ctx.kill(!0,!0)})},a.isInViewport=function(t,i,n){var s=(kt(t)?ft(t):t).getBoundingClientRect(),o=s[n?ri:ii]*i||0;return n?s.right-o>0&&s.left+o<H.innerWidth:s.bottom-o>0&&s.top+o<H.innerHeight},a.positionInViewport=function(t,i,n){kt(t)&&(t=ft(t));var s=t.getBoundingClientRect(),o=s[n?ri:ii],l=i==null?o/2:i in os?os[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return n?(s.left+l)/H.innerWidth:(s.top+l)/H.innerHeight},a.killAll=function(t){if(X.slice(0).forEach(function(n){return n.vars.id!=="ScrollSmoother"&&n.kill()}),t!==!0){var i=ai.killAll||[];ai={},i.forEach(function(n){return n()})}},a})();G.version="3.15.1";G.saveStyles=function(a){return a?vn(a).forEach(function(e){if(e&&e.style){var r=St.indexOf(e);r>=0&&St.splice(r,5),St.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),A.core.getCache(e),Qs())}}):St};G.revert=function(a,e){return Pa(!a,e)};G.create=function(a,e){return new G(a,e)};G.refresh=function(a){return a?Wi(!0):(gi||G.register())&&Qr(!0)};G.update=function(a){return++V.cache&&gr(a===!0?2:0)};G.clearScrollMemory=Ll;G.maxScroll=function(a,e){return tr(a,e?ut:De)};G.getScrollFunc=function(a,e){return Fr(ft(a),e?ut:De)};G.getById=function(a){return Js[a]};G.getAll=function(){return X.filter(function(a){return a.vars.id!=="ScrollSmoother"})};G.isScrolling=function(){return!!qt};G.snapDirectional=$a;G.addEventListener=function(a,e){var r=ai[a]||(ai[a]=[]);~r.indexOf(e)||r.push(e)};G.removeEventListener=function(a,e){var r=ai[a],t=r&&r.indexOf(e);t>=0&&r.splice(t,1)};G.batch=function(a,e){var r=[],t={},i=e.interval||.016,n=e.batchMax||1e9,s=function(c,u){var f=[],h=[],d=A.delayedCall(i,function(){u(f,h),f=[],h=[]}).pause();return function(_){f.length||d.restart(!0),f.push(_.trigger),h.push(_),n<=f.length&&d.progress(1)}},o;for(o in e)t[o]=o.substr(0,2)==="on"&&Je(e[o])&&o!=="onRefreshInit"?s(o,e[o]):e[o];return Je(n)&&(n=n(),Ne(G,"refresh",function(){return n=e.batchMax()})),vn(a).forEach(function(l){var c={};for(o in t)c[o]=t[o];c.trigger=l,r.push(G.create(c))}),r};var ho=function(e,r,t,i){return r>i?e(i):r<0&&e(0),t>i?(i-r)/(t-r):t<0?r/(r-t):1},Ms=function a(e,r){r===!0?e.style.removeProperty("touch-action"):e.style.touchAction=r===!0?"auto":r?"pan-"+r+(Ce.isTouch?" pinch-zoom":""):"none",e===Ct&&a(ne,r)},En={auto:1,scroll:1},Du=function(e){var r=e.event,t=e.target,i=e.axis,n=(r.changedTouches?r.changedTouches[0]:r).target,s=n._gsap||A.core.getCache(n),o=Qe(),l;if(!s._isScrollT||o-s._isScrollT>2e3){for(;n&&n!==ne&&(n.scrollHeight<=n.clientHeight&&n.scrollWidth<=n.clientWidth||!(En[(l=Lt(n)).overflowY]||En[l.overflowX]));)n=n.parentNode;s._isScroll=n&&n!==t&&!si(n)&&(En[(l=Lt(n)).overflowY]||En[l.overflowX]),s._isScrollT=o}(s._isScroll||i==="x")&&(r.stopPropagation(),r._gsapAllow=!0)},ql=function(e,r,t,i){return Ce.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:r,onWheel:i=i&&Du,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return t&&Ne(se,Ce.eventTypes[0],go,!1,!0)},onDisable:function(){return Fe(se,Ce.eventTypes[0],go,!0)}})},Ru=/(input|label|select|textarea)/i,_o,go=function(e){var r=Ru.test(e.target.tagName);(r||_o)&&(e._gsapAllow=!0,_o=r)},Iu=function(e){jr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var r=e,t=r.normalizeScrollX,i=r.momentum,n=r.allowNestedScroll,s=r.onRelease,o,l,c=ft(e.target)||Ct,u=A.core.globals().ScrollSmoother,f=u&&u.get(),h=Tr&&(e.content&&ft(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),d=Fr(c,De),_=Fr(c,ut),p=1,g=(Ce.isTouch&&H.visualViewport?H.visualViewport.scale*H.visualViewport.width:H.outerWidth)/H.innerWidth,k=0,m=Je(i)?function(){return i(o)}:function(){return i||2.8},y,b,T=ql(c,e.type,!0,n),w=function(){return b=!1},x=Qt,P=Qt,C=function(){l=tr(c,De),P=rn(Tr?1:0,l),t&&(x=rn(0,tr(c,ut))),y=ni},$=function(){h._gsap.y=Hi(parseFloat(h._gsap.y)+d.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},F=function(){if(b){requestAnimationFrame(w);var Q=Hi(o.deltaY/2),ie=P(d.v-Q);if(h&&ie!==d.v+d.offset){d.offset=ie-d.v;var v=Hi((parseFloat(h&&h._gsap.y)||0)-d.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+v+", 0, 1)",h._gsap.y=v+"px",d.cacheID=V.cache,gr()}return!0}d.offset&&$(),b=!0},M,j,E,Y,W=function(){C(),M.isActive()&&M.vars.scrollY>l&&(d()>l?M.progress(1)&&d(l):M.resetTo("scrollY",l))};return h&&A.set(h,{y:"+=0"}),e.ignoreCheck=function(D){return Tr&&D.type==="touchmove"&&F()||p>1.05&&D.type!=="touchstart"||o.isGesturing||D.touches&&D.touches.length>1},e.onPress=function(){b=!1;var D=p;p=Hi((H.visualViewport&&H.visualViewport.scale||1)/g),M.pause(),D!==p&&Ms(c,p>1.01?!0:t?!1:"x"),j=_(),E=d(),C(),y=ni},e.onRelease=e.onGestureStart=function(D,Q){if(d.offset&&$(),!Q)Y.restart(!0);else{V.cache++;var ie=m(),v,oe;t&&(v=_(),oe=v+ie*.05*-D.velocityX/.227,ie*=ho(_,v,oe,tr(c,ut)),M.vars.scrollX=x(oe)),v=d(),oe=v+ie*.05*-D.velocityY/.227,ie*=ho(d,v,oe,tr(c,De)),M.vars.scrollY=P(oe),M.invalidate().duration(ie).play(.01),(Tr&&M.vars.scrollY>=l||v>=l-1)&&A.to({},{onUpdate:W,duration:ie})}s&&s(D)},e.onWheel=function(){M._ts&&M.pause(),Qe()-k>1e3&&(y=0,k=Qe())},e.onChange=function(D,Q,ie,v,oe){if(ni!==y&&C(),Q&&t&&_(x(v[2]===Q?j+(D.startX-D.x):_()+Q-v[1])),ie){d.offset&&$();var Re=oe[2]===ie,tt=Re?E+D.startY-D.y:d()+ie-oe[1],de=P(tt);Re&&tt!==de&&(E+=de-tt),d(de)}(ie||Q)&&gr()},e.onEnable=function(){Ms(c,t?!1:"x"),G.addEventListener("refresh",W),Ne(H,"resize",W),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=_.smooth=!1),T.enable()},e.onDisable=function(){Ms(c,!0),Fe(H,"resize",W),G.removeEventListener("refresh",W),T.kill()},e.lockAxis=e.lockAxis!==!1,o=new Ce(e),o.iOS=Tr,Tr&&!d()&&d(1),Tr&&A.ticker.add(Qt),Y=o._dc,M=A.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:t?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Nl(d,d(),function(){return M.pause()})},onUpdate:gr,onComplete:Y.vars.onComplete}),o};G.sort=function(a){if(Je(a))return X.sort(a);var e=H.pageYOffset||0;return G.getAll().forEach(function(r){return r._sortY=r.trigger?e+r.trigger.getBoundingClientRect().top:r.start+H.innerHeight}),X.sort(a||function(r,t){return(r.vars.refreshPriority||0)*-1e6+(r.vars.containerAnimation?1e6:r._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})};G.observe=function(a){return new Ce(a)};G.normalizeScroll=function(a){if(typeof a>"u")return at;if(a===!0&&at)return at.enable();if(a===!1){at&&at.kill(),at=a;return}var e=a instanceof Ce?a:Iu(a);return at&&at.target===e.target&&at.kill(),si(e.target)&&(at=e),e};G.core={_getVelocityProp:Gs,_inputObserver:ql,_scrollers:V,_proxies:rr,bridge:{ss:function(){qt||oi("scrollStart"),qt=Qe()},ref:function(){return Ke}}};Pl()&&A.registerPlugin(G);ct.registerPlugin(G);let Wn=null,Gi=null,ji=null,Ki=null,ae=null;function Oa(){return typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function hs(){Gi==null||Gi.kill(),ji==null||ji.kill(),Ki==null||Ki.kill(),Gi=null,ji=null,Ki=null}function ls(a){if(hs(),!a||Oa())return;const e=a.querySelector("[data-sf-shoe]"),r=a.querySelector("[data-sf-shadow]"),t=a.querySelector("[data-sf-orb]");e&&(Gi=ct.to(e,{y:-11,rotation:-4,duration:2.9,repeat:-1,yoyo:!0,ease:"sine.inOut"})),r&&(ji=ct.to(r,{scaleX:.85,opacity:.52,duration:2.9,repeat:-1,yoyo:!0,ease:"sine.inOut"})),t&&(Ki=ct.to(t,{y:-9,x:5,duration:3.6,repeat:-1,yoyo:!0,ease:"sine.inOut"}))}function Bl(){ae==null||ae.kill(),ae=null,hs(),Wn&&(Wn.revert(),Wn=null),G.getAll().forEach(a=>a.kill())}function Eu(a){if(Bl(),!a||!a.querySelector("[data-hero-section]"))return;const r=ct.matchMedia();Wn=ct.context(()=>{r.add("(prefers-reduced-motion: reduce)",()=>{const t=a.querySelectorAll("[data-hero-copy], [data-sf-shoe], [data-sf-orb], [data-reveal-section], [data-reveal-card]");t.length>0&&ct.set(t,{clearProps:"transform,opacity",opacity:1})}),r.add("(prefers-reduced-motion: no-preference)",()=>{const t=a.querySelector("[data-sf-shoe]");t?ct.fromTo(t,{y:20,scale:.9,rotation:-12,opacity:0},{y:0,scale:1,rotation:-7,opacity:1,duration:.62,ease:"power3.out",onComplete:()=>ls(a)}):ls(a),a.querySelectorAll("[data-reveal-section]").forEach(i=>{const n=i.querySelectorAll("[data-reveal-card]");n.length>0&&ct.from(n,{y:20,opacity:0,duration:.55,stagger:.07,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:i,start:"top 88%",once:!0}})})})},a)}function Lu(a,e=1,r=()=>{}){if(!a){r();return}if(Oa()){r();return}ae==null||ae.kill(),hs();const t=a.querySelector("[data-sf-shoe]"),i=a.querySelector("[data-sf-watermark]"),n=a.querySelector("[data-sf-orb]"),s=a.querySelector("[data-sf-neighbor-prev]"),o=a.querySelector("[data-sf-neighbor-next]"),l=a.querySelector("[data-sf-detail]"),c=e>=0?1:-1;ae=ct.timeline({onComplete:()=>{ae=null,ls(a)}}),ae.to(t,{x:c*135,y:12,scale:.74,rotation:-7+c*11,opacity:0,duration:.25,ease:"power2.in"},0),i&&ae.to(i,{y:-14,opacity:0,duration:.2,ease:"power2.in"},0),l&&ae.to(l,{y:-8,opacity:0,duration:.18,ease:"power2.in"},0),(s||o)&&ae.to([s,o].filter(Boolean),{opacity:.2,scale:.68,duration:.2,ease:"power2.in"},0),ae.add(()=>{r(),ct.set(t,{x:-c*150,y:14,scale:.74,rotation:-7-c*12,opacity:0}),i&&ct.set(i,{y:18,opacity:0}),l&&ct.set(l,{y:10,opacity:0})}),ae.to(t,{x:0,y:0,scale:1,rotation:-7,opacity:1,duration:.54,ease:"power3.out"},">"),i&&ae.to(i,{y:0,opacity:1,duration:.44,ease:"power3.out"},"<0.06"),l&&ae.to(l,{y:0,opacity:1,duration:.36,ease:"power2.out"},"<0.04"),n&&ae.fromTo(n,{scale:.8},{scale:1,duration:.48,ease:"back.out(1.7)"},"<"),s&&ae.to(s,{opacity:.68,scale:.76,duration:.44,ease:"power2.out",clearProps:"scale,opacity"},"<0.05"),o&&ae.to(o,{opacity:.68,scale:.76,duration:.44,ease:"power2.out",clearProps:"scale,opacity"},"<0.05")}function Fu(a,e=()=>{}){if(!a||Oa()){e();return}ae==null||ae.kill(),hs();const r=a.querySelector("[data-sf-shoe]"),t=a.querySelector("[data-sf-orb]");ae=ct.timeline({onComplete:()=>{ae=null,ls(a)}}),ae.to(r,{scale:.9,rotation:-12,opacity:.12,duration:.18,ease:"power2.in"}),ae.add(()=>{e()}),ae.to(r,{scale:1,rotation:-7,opacity:1,duration:.42,ease:"back.out(1.3)"}),t&&ae.fromTo(t,{scale:.85},{scale:1,duration:.4,ease:"back.out(1.8)"},"<")}function za(a,e){const r=a.productVariants.filter(s=>s.productId===e),t=new Map,i=new Set;for(const s of r)t.has(s.colorName)||t.set(s.colorName,{colorName:s.colorName,colorHex:s.colorHex}),i.add(s.size);const n=Array.from(i).sort((s,o)=>s-o);return{variants:r,colors:Array.from(t.values()),sizes:n,minSize:n[0]??null,maxSize:n[n.length-1]??null,totalStock:bo(a,e)}}function Nu(a,e="home",r=""){const t=yo(a),i=[{id:"home",href:"#/store",label:"خانه"},{id:"products",href:"#/store/products",label:"فروشگاه"},{id:"size-guide",href:"#/store/size-guide",label:"راهنمای هوشمند سایز"},{id:"cart",href:"#/store/cart",label:"سبد خرید"}];return`
    <div class="store-announcement">
      <div class="container store-announcement__inner">
        <span class="store-announcement__item">
          ${U("truck","icon-sm")}
          <span>ارسال سریع در تهران و سراسر کشور · تعویض رایگان سایز تا ۷ روز</span>
        </span>
        <span class="store-announcement__item tabular-nums">
          ${U("phone","icon-sm")}
          <span>پشتیبانی مشتریان: ${O(As.contact.phone)}</span>
        </span>
      </div>
    </div>

    <header class="store-header">
      <div class="container store-header__inner">
        <a href="#/store" aria-label="صفحه اصلی فروشگاه ${O(As.brandNameEn)}">
          ${vo({subtitle:"کفش ارگونومیک کودک"})}
        </a>

        <nav class="store-nav" aria-label="منوی اصلی فروشگاه">
          ${i.map(n=>`
              <a href="${n.href}" class="store-nav__link ${e===n.id?"is-active":""}">
                ${n.label}
              </a>
            `).join("")}
        </nav>

        <div class="store-header__tools">
          <form class="store-search-pill" data-store-search-form role="search">
            <span class="store-search-pill__icon">${U("search","icon-sm")}</span>
            <input
              type="search"
              name="q"
              value="${O(r)}"
              placeholder="جستجوی مدل، کد یا سایز..."
              aria-label="جست‌وجوی محصولات"
            />
          </form>

          <a
            href="#/store/cart"
            class="store-icon-btn store-icon-btn--cart"
            aria-label="سبد خرید (${$t(t.totalPairs)} جفت)"
          >
            ${U("shopping-bag")}
            <span class="store-icon-btn__badge tabular-nums">${$t(t.totalPairs)}</span>
          </a>

          <button
            type="button"
            class="store-icon-btn store-mobile-toggle"
            data-toggle-mobile-menu
            aria-expanded="false"
            aria-label="باز کردن منوی فروشگاه"
          >
            ${U("menu")}
          </button>
        </div>
      </div>

      <div class="store-mobile-drawer" data-mobile-drawer>
        <form data-store-search-form role="search" style="margin-bottom:var(--space-3);display:flex;gap:0.5rem;">
          <input
            class="input"
            type="search"
            name="q"
            value="${O(r)}"
            placeholder="جستجوی مدل، کد یا سایز..."
            aria-label="جست‌وجو در موبایل"
          />
          <button type="submit" class="btn btn-primary btn-sm">جستجو</button>
        </form>
        <div style="display:flex;flex-direction:column;gap:0.4rem;">
          ${i.map(n=>`
              <a href="${n.href}" class="btn ${e===n.id?"btn-soft":"btn-ghost"}" style="justify-content:flex-start;">
                ${n.label}
              </a>
            `).join("")}
        </div>
      </div>
    </header>
  `}function cs(a,e,r){const t=za(a,e.id),i=r(e.id),n=t.totalStock>0&&t.totalStock<=8,s=t.totalStock===0;return`
    <article class="product-card">
      <a href="#/store/product/${encodeURIComponent(e.id)}" class="product-card__media">
        <img
          src="${i}"
          alt="${O(e.name)}"
          class="product-card__img"
          loading="lazy"
        />
        <div class="product-card__badges">
          ${e.isBestSeller?'<span class="badge badge-coral">پرفروش</span>':""}
          ${e.isNew?'<span class="badge badge-navy">جدید</span>':""}
          ${s?'<span class="badge badge-danger">ناموجود</span>':n?'<span class="badge badge-warning">موجودی محدود</span>':""}
        </div>
      </a>

      <div class="product-card__body">
        <div class="product-card__meta-row">
          <span>${O(e.brand)} · ${O(e.shoeType)}</span>
          <span class="tabular-nums">سایز ${re(t.minSize)} تا ${re(t.maxSize)}</span>
        </div>

        <a href="#/store/product/${encodeURIComponent(e.id)}" class="product-card__title">
          ${O(e.name)}
        </a>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <div class="product-card__colors" title="برای پیش‌نمایش هر رنگ کلیک کنید">
            ${t.colors.map((o,l)=>`<button type="button" class="color-dot" data-card-color-src="${O(r(e.id,o.colorName))}" style="background-color:${o.colorHex};cursor:pointer;${l===0?"box-shadow:0 0 0 2px var(--color-navy);":""}" title="${O(o.colorName)}" aria-label="نمایش رنگ ${O(o.colorName)}"></button>`).join("")}
            ${t.colors.length>1?`<span style="font-size:0.68rem;font-weight:700;color:var(--color-navy);margin-right:0.2rem;" class="tabular-nums">${re(t.colors.length)} رنگ</span>`:""}
          </div>
          <span style="font-size:0.72rem;color:var(--color-text-muted);" class="tabular-nums">
            کد ${O(e.code)}
          </span>
        </div>

        <div class="product-card__footer">
          <div class="product-card__price tabular-nums">${Zt(e.retailPrice)}</div>
          <a href="#/store/product/${encodeURIComponent(e.id)}" class="btn btn-soft btn-sm">
            <span>مشاهده</span>
            ${U("arrow-left","icon-sm")}
          </a>
        </div>
      </div>
    </article>
  `}function qu(){return`
    <footer class="store-footer">
      <div class="container">
        <div class="store-footer__grid">
          <div style="display:flex;flex-direction:column;gap:var(--space-3);">
            ${vo({dark:!0,subtitle:"کفش ارگونومیک کودک"})}
            <p style="font-size:var(--text-xs);color:var(--color-text-inverse-muted);max-width:36ch;line-height:1.8;">
              همراه مطمئن والدین برای انتخاب کفش‌های سبک، استاندارد و ارگونومیک متناسب با رشد طبیعی پای کودکان در ۲ شعبه حضوری و فروش آنلاین.
            </p>
          </div>

          <div>
            <h3 class="store-footer__heading">دسترسی سریع</h3>
            <ul class="store-footer__links">
              <li><a href="#/store">صفحه اصلی</a></li>
              <li><a href="#/store/products">فروشگاه آنلاین (۱۰ مدل)</a></li>
              <li><a href="#/store/products?category=cat-casual">نیم‌بوت و پافر</a></li>
              <li><a href="#/store/products?category=cat-boots">پوتین و بوت</a></li>
            </ul>
          </div>

          <div>
            <h3 class="store-footer__heading">خدمات مشتریان و سایزبندی</h3>
            <ul class="store-footer__links">
              <li><a href="#/store/size-guide">راهنمای هوشمند سایز پا</a></li>
              <li><a href="#/store/cart">سبد خرید و ثبت سفارش</a></li>
              <li><a href="#/store/products?sort=newest">جدیدترین کالکشن فصل</a></li>
              <li><a href="#/store/products?sort=bestseller">پرفروش‌ترین مدل‌ها</a></li>
            </ul>
          </div>

          <div>
            <h3 class="store-footer__heading">شعب و پشتیبانی</h3>
            <ul class="store-footer__links tabular-nums">
              <li>تلفن پشتیبانی: ${O(As.contact.phone)}</li>
              <li>ساعات پاسخ‌گویی: همه‌روزه ۱۰:۰۰ تا ۲۱:۰۰</li>
              <li>شعبه مرکزی: خیابان ولیعصر، تهران</li>
              <li>شعبه دوم: سعادت‌آباد، تهران</li>
            </ul>
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding-top:var(--space-5);font-size:var(--text-xs);color:var(--color-text-inverse-muted);">
          <span>© ۱۴۰۴ PANO SHOE — تمامی حقوق محفوظ است.</span>
          <span>طراحی‌شده با تمرکز بر سلامت و راحتی پای کودک</span>
        </div>
      </div>
    </footer>
  `}const Gn="پیشنهاد سایز صرفاً راهنمای قانون‌محور بر اساس جدول همین مدل و فضای رشد استاندارد است و تناسب قطعی با فرم پنجه یا روی پای کودک را تضمین نمی‌کند.";function Ma(a,e,r=null){const t=Number(e);if(!a||!Array.isArray(a.sizeChart)||a.sizeChart.length===0)return{ok:!1,error:"جدول سایزبندی این محصول تعریف نشده است."};if(!Number.isFinite(t)||t<10||t>26)return{ok:!1,error:"طول پای کودک باید عددی بین ۱۰ تا ۲۶ سانتی‌متر باشد."};const i=r!=null&&r!==""&&Number.isFinite(Number(r)),n=Number(i?r:a.allowanceCm??.8),s=Number((t+n).toFixed(1)),o=[...a.sizeChart].sort((_,p)=>_.innerLengthCm-p.innerLengthCm),l=o[0],c=o[o.length-1];if(s<l.innerLengthCm-.5)return{ok:!0,fitStatus:"below_range",recommended:l,alternative:null,targetInnerLength:s,allowanceCm:n,message:`طول هدف (${re(s)} سانتی‌متر) از کوچک‌ترین سایز این مدل (سایز ${re(l.size)} با طول داخلی ${re(l.innerLengthCm)} سانتی‌متر) کوچک‌تر است.`,disclaimer:Gn};if(s>c.innerLengthCm+.3)return{ok:!0,fitStatus:"above_range",recommended:c,alternative:null,targetInnerLength:s,allowanceCm:n,message:`طول هدف (${re(s)} سانتی‌متر) از بزرگ‌ترین سایز این مدل (سایز ${re(c.size)} با طول داخلی ${re(c.innerLengthCm)} سانتی‌متر) بزرگ‌تر است.`,disclaimer:Gn};const u=o.findIndex(_=>_.innerLengthCm>=s),f=u===-1?o.length-1:u,h=o[f],d=f+1<o.length?o[f+1]:o[f-1]||null;return{ok:!0,fitStatus:"matched",recommended:h,alternative:d,targetInnerLength:s,allowanceCm:n,message:`با در نظر گرفتن ${re(n)} سانتی‌متر فضای رشد (طول داخلی هدف: ${re(s)} سانتی‌متر)، سایز ${re(h.size)} (طول داخلی ${re(h.innerLengthCm)} سانتی‌متر) برای این مدل پیشنهاد می‌شود.`,disclaimer:Gn}}const ra={مشکی:{bg:"radial-gradient(circle at 46% 48%, rgba(27, 54, 104, 0.2) 0%, rgba(226, 232, 240, 0.72) 52%, #F1F5F9 100%)",orb:"#FF6B3D"},"نسکافه‌ای کاراملی":{bg:"radial-gradient(circle at 46% 48%, rgba(181, 148, 114, 0.28) 0%, rgba(246, 237, 226, 0.85) 54%, #FAF6F0 100%)",orb:"#1B3668"},"سفید استخوانی":{bg:"radial-gradient(circle at 46% 48%, rgba(46, 124, 246, 0.2) 0%, rgba(232, 241, 254, 0.88) 54%, #F3F7FD 100%)",orb:"#FF6B3D"},"کرم شیری":{bg:"radial-gradient(circle at 46% 48%, rgba(209, 182, 148, 0.3) 0%, rgba(247, 240, 230, 0.88) 54%, #FBF8F3 100%)",orb:"#1B3668"},"سفید کرمی":{bg:"radial-gradient(circle at 46% 48%, rgba(255, 107, 61, 0.16) 0%, rgba(235, 242, 252, 0.9) 54%, #F2F6FC 100%)",orb:"#FF6B3D"},"سفید براق":{bg:"radial-gradient(circle at 46% 48%, rgba(27, 54, 104, 0.22) 0%, rgba(224, 235, 250, 0.88) 54%, #EDF3FB 100%)",orb:"#1B3668"}};function Bu(a=""){return/\.png(\?|$)/i.test(String(a))}function Yu(a,e,r){const t=a?ra[a]:null;return{bg:(t==null?void 0:t.bg)||e,orb:(t==null?void 0:t.orb)||r}}function Yl(a,e,r={}){const t=s=>a.products.find(o=>o.id===s),i=[{product:t("prd-01"),defaultColor:"مشکی",railLabel:"پوتین قلبی",wordmark:"MIN BOOT",shortTitle:"پوتین بندی لژدار قلبی Min",shortDesc:"چرم نرم ضدآب با زیره آج‌دار سبک در ۳ رنگ پرطرفدار",fallbackOrb:"#FF6B3D",fallbackBg:"radial-gradient(circle at 46% 48%, rgba(27, 54, 104, 0.2) 0%, rgba(226, 232, 240, 0.72) 52%, #F1F5F9 100%)"},{product:t("prd-02"),defaultColor:"مشکی",railLabel:"پافر خزدار",wordmark:"MIU PUFFER",shortTitle:"نیم‌بوت پافر خزدار Miu",shortDesc:"پافر ضدآب بسیار گرم با یقه خز لطیف در ۲ رنگ مشکی و کرم",fallbackOrb:"#FF6B3D",fallbackBg:"radial-gradient(circle at 46% 48%, rgba(212, 181, 148, 0.34) 0%, rgba(246, 239, 230, 0.88) 54%, #FAF6F0 100%)"},{product:t("prd-04"),defaultColor:"سفید کرمی",railLabel:"پافر بندکشی",wordmark:"THE NORTH",shortTitle:"نیم‌بوت بندکشی خزدار North",shortDesc:"عایق کامل سرما با آستر تمام‌خز و بند قفل‌دار مچ پا",fallbackOrb:"#FF6B3D",fallbackBg:ra["سفید کرمی"].bg},{product:t("prd-10"),defaultColor:"سفید براق",railLabel:"بوت ساق‌بلند",wordmark:"TALL BOOT",shortTitle:"بوت ساق‌بلند مجلسی سفید",shortDesc:"چرم سفید دوخت برجسته با سگک مچ پا و زیره مشکی مقاوم",fallbackOrb:"#1B3668",fallbackBg:ra["سفید براق"].bg}].filter(s=>!!s.product),n=a.settings.defaultStoreBranchId||"br-central";return i.map(s=>{var d;const o=za(a,s.product.id),l=r[s.product.id]||s.defaultColor||((d=o.colors[0])==null?void 0:d.colorName)||null,c=e(s.product.id,l),f=!!r[s.product.id]?Yu(l,s.fallbackBg,s.fallbackOrb):{bg:s.fallbackBg,orb:s.fallbackOrb},h=o.variants.find(_=>_.colorName===l&&pr(a,_.id,n)>0)||o.variants[0];return{...s,meta:o,activeColorName:l,imgSrc:c,isPng:Bu(c),ambientBg:f.bg,orbColor:f.orb,quickAddVariantId:(h==null?void 0:h.id)||""}})}function Xl(a){return`
    <h1 id="store-hero-heading" class="sf-rail__detail-title">${O(a.shortTitle)}</h1>
    <p class="sf-rail__detail-desc">${O(a.shortDesc)}</p>
    ${a.meta.colors.length>1?`
      <div class="sf-color-swatches" aria-label="رنگ‌بندی این مدل">
        ${a.meta.colors.map(e=>`
            <button
              type="button"
              class="sf-swatch-dot ${e.colorName===a.activeColorName?"is-active":""}"
              style="background-color:${e.colorHex};"
              data-hero-color-product="${a.product.id}"
              data-hero-color-name="${O(e.colorName)}"
              title="${O(e.colorName)}"
              aria-label="رنگ ${O(e.colorName)}"
            ></button>
          `).join("")}
        <span class="sf-active-color-label" style="font-size:0.7rem;font-weight:700;color:var(--color-navy);">${O(a.activeColorName||"")}</span>
      </div>
    `:""}
  `}function Xu(a,{imageResolver:e,quickSizeState:r,heroSlideIndex:t=0,heroColorByProduct:i={}}){const n=Yl(a,e,i),s=n.length,o=(t%s+s)%s,l=(o-1+s)%s,c=(o+1)%s,u=n[o],f=n[l],h=n[c],d=u.product,_=a.products.filter(y=>y.isNew).slice(0,4),p=a.products.filter(y=>y.isBestSeller).slice(0,4),g=[{catId:"cat-casual",title:"نیم‌بوت و پافر",tint:"mint",img:e("prd-02")},{catId:"cat-boots",title:"پوتین و بوت",tint:"sky",img:e("prd-01")},{catId:"cat-sneaker",title:"کتانی و روزمره",tint:"peach",img:e("prd-06")},{catId:"cat-formal",title:"مجلسی و دخترانه",tint:"lavender",img:e("prd-09")}],k=a.products.find(y=>y.id===r.productId)||a.products[0],m=r.footLengthCm&&k?Ma(k,r.footLengthCm,r.allowanceCm):null;return`
    <div class="store-hero-wrap">
      <div class="container">
        <section class="sf-hero" data-hero-section aria-labelledby="store-hero-heading">
          <div class="sf-hero__ambient" data-sf-ambient style="background:${u.ambientBg};" aria-hidden="true"></div>

          <div class="sf-hero__body">
            <!-- ستون راست (RTL): جستجوی مینیمال + تایپوگرافی توخالی/توپر مدل‌ها -->
            <div class="sf-rail">
              <form class="sf-rail__search" data-store-search-form role="search">
                <span class="sf-rail__search-icon">${U("search","icon-sm")}</span>
                <input
                  type="search"
                  name="q"
                  placeholder="جستجوی مدل کفش..."
                  aria-label="جستجوی سریع مدل کفش"
                />
              </form>

              <div class="sf-cat-list" data-sf-cat-list role="tablist" aria-label="انتخاب مدل شاخص هیرو">
                ${n.map((y,b)=>{const T=b===o,w=re(String(b+1).padStart(2,"0"));return`
                      <button
                        type="button"
                        class="sf-cat-btn ${T?"is-active":""}"
                        data-hero-slide="${b}"
                        role="tab"
                        aria-selected="${T?"true":"false"}"
                      >
                        <span class="sf-cat-btn__num tabular-nums">${w}</span>
                        <span>${O(y.railLabel)}</span>
                      </button>
                    `}).join("")}
              </div>

              <div class="sf-rail__detail" data-sf-detail data-hero-copy>
                ${Xl(u)}
              </div>
            </div>

            <!-- صحنه مرکزی عمق میدان: نام غول‌پیکر کمرنگ + کفش‌های تار کناری + کفش اصلی شناور -->
            <div class="sf-stage" data-sf-stage>
              <div class="sf-watermark" data-sf-watermark aria-hidden="true">${O(u.wordmark)}</div>
              <div class="sf-orb" style="background:${u.orbColor};" data-sf-orb aria-hidden="true"></div>

              <button
                type="button"
                class="sf-neighbor sf-neighbor--prev ${f.isPng?"is-png":""}"
                data-sf-neighbor-prev
                data-hero-prev
                aria-label="مدل قبلی: ${O(f.railLabel)}"
                title="${O(f.shortTitle)}"
              >
                <img src="${f.imgSrc}" alt="" data-sf-neighbor-prev-img />
              </button>

              <div class="sf-center-wrap ${u.isPng?"is-png":""}" data-sf-shoe-wrap>
                <img
                  src="${u.imgSrc}"
                  alt="${O(d.name)} — ${O(u.activeColorName||"")}"
                  class="sf-center-shoe ${u.isPng?"is-png":""}"
                  data-sf-shoe
                />
                <div class="sf-center-shadow" data-sf-shadow aria-hidden="true"></div>
              </div>

              <button
                type="button"
                class="sf-neighbor sf-neighbor--next ${h.isPng?"is-png":""}"
                data-sf-neighbor-next
                data-hero-next
                aria-label="مدل بعدی: ${O(h.railLabel)}"
                title="${O(h.shortTitle)}"
              >
                <img src="${h.imgSrc}" alt="" data-sf-neighbor-next-img />
              </button>
            </div>
          </div>

          <!-- نوار تگ خرید سریع پایین هیرو (سبک Strayfoot + دکمه‌های قبلی و بعدی) -->
          <div class="sf-dock-row">
            <button type="button" class="sf-arrow-btn" data-hero-prev aria-label="مدل قبلی">
              ${U("arrow-right","icon-sm")}
            </button>
            <span class="sf-lace-line" aria-hidden="true"></span>

            <div class="sf-hangtag">
              <a href="#/store/product/${encodeURIComponent(d.id)}" class="sf-hangtag__main" data-sf-dock-link>
                <span class="sf-hangtag__title" data-sf-dock-title>خرید ${O(u.railLabel)}</span>
                <span class="sf-hangtag__price tabular-nums" data-sf-dock-price>${Zt(d.retailPrice)}</span>
              </a>
              <button
                type="button"
                class="sf-hangtag__add"
                data-sf-dock-add
                data-add-to-cart="${O(u.quickAddVariantId)}"
                aria-label="افزودن سریع ${O(d.name)} به سبد خرید"
                title="افزودن سریع به سبد خرید"
              >
                ${U("plus","icon-sm")}
              </button>
            </div>

            <span class="sf-lace-line" aria-hidden="true"></span>
            <button type="button" class="sf-arrow-btn" data-hero-next aria-label="مدل بعدی">
              ${U("arrow-left","icon-sm")}
            </button>

            <div class="sf-dock-aux">
              <a href="#/store/size-guide" class="btn btn-secondary btn-sm">
                ${U("ruler","icon-sm")}
                <span>راهنمای سایز</span>
              </a>
            </div>
          </div>
        </section>

        <section class="trust-strip" data-reveal-section aria-label="مزیت‌های فروشگاه">
          <div class="trust-item" data-reveal-card>
            <span class="trust-item__icon">${U("shield-check")}</span>
            <div>
              <div class="trust-item__title">تضمین اصالت و کیفیت</div>
              <div class="trust-item__sub">متریال استاندارد و ضدحساسیت</div>
            </div>
          </div>
          <div class="trust-item" data-reveal-card>
            <span class="trust-item__icon">${U("refresh-cw")}</span>
            <div>
              <div class="trust-item__title">تعویض رایگان سایز تا ۷ روز</div>
              <div class="trust-item__sub">بدون دغدغه در انتخاب سایز</div>
            </div>
          </div>
          <div class="trust-item" data-reveal-card>
            <span class="trust-item__icon">${U("store")}</span>
            <div>
              <div class="trust-item__title">موجودی آنلاین ۲ شعبه حضوری</div>
              <div class="trust-item__sub">امکان پرو و تحویل در شعب تهران</div>
            </div>
          </div>
          <div class="trust-item" data-reveal-card>
            <span class="trust-item__icon">${U("ruler")}</span>
            <div>
              <div class="trust-item__title">راهنمای هوشمند انتخاب سایز</div>
              <div class="trust-item__sub">تخمین دقیق بر اساس طول کف پا</div>
            </div>
          </div>
        </section>
      </div>
    </div>

    <section class="store-section" data-reveal-section aria-labelledby="cat-heading">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="cat-heading" class="section-head__title">دسته‌بندی‌های محبوب</h2>
            <p class="section-head__sub">انتخاب سریع بر اساس نیاز روزمره، مدرسه، ورزش یا فصل</p>
          </div>
          <a href="#/store/products" class="btn btn-secondary btn-sm">
            <span>مشاهده همه</span>
            ${U("arrow-left","icon-sm")}
          </a>
        </div>

        <div class="category-grid">
          ${g.map(y=>{const b=a.products.filter(T=>T.categoryIds.includes(y.catId)).length;return`
                <a href="#/store/products?category=${encodeURIComponent(y.catId)}" class="category-card category-card--${y.tint}" data-reveal-card>
                  <div class="category-card__stage">
                    <img src="${y.img}" alt="${y.title}" class="category-card__img" loading="lazy" />
                  </div>
                  <div class="category-card__info">
                    <div>
                      <div class="category-card__title">${y.title}</div>
                      <div class="category-card__count tabular-nums">${$t(b)} مدل موجود</div>
                    </div>
                    <span class="category-card__arrow">${U("arrow-left","icon-sm")}</span>
                  </div>
                </a>
              `}).join("")}
        </div>
      </div>
    </section>

    <section class="store-section" data-reveal-section aria-labelledby="new-products-heading">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="new-products-heading" class="section-head__title">پرفروش‌ترین و جدیدترین مدل‌ها</h2>
            <p class="section-head__sub">تازه‌ترین مدل‌های فصل با موجودی لحظه‌ای دو شعبه</p>
          </div>
          <a href="#/store/products" class="btn btn-secondary btn-sm">
            <span>مشاهده کاتالوگ</span>
            ${U("arrow-left","icon-sm")}
          </a>
        </div>
        <div class="product-grid">
          ${_.map(y=>`<div data-reveal-card>${cs(a,y,e)}</div>`).join("")}
        </div>
      </div>
    </section>

    <section class="store-section" aria-labelledby="size-spotlight-heading">
      <div class="container">
        <div class="size-guide-spotlight">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:var(--space-8);align-items:center;">
            <div>
              <span class="badge badge-coral" style="margin-bottom:var(--space-3);">تخمین دقیق سایز در منزل</span>
              <h2 id="size-spotlight-heading" style="font-size:var(--text-h1);font-weight:800;margin-bottom:var(--space-3);color:#FFFFFF;">
                راهنمای هوشمند سایز پای کودک
              </h2>
              <p style="font-size:var(--text-sm);color:rgba(255,255,255,0.82);margin-bottom:var(--space-5);line-height:1.8;">
                طول کف پای کودک را به سانتی‌متر وارد کنید تا سامانه بر اساس جدول سانتی‌متری اختصاصی همان مدل و فضای رشد استاندارد، نزدیک‌ترین سایز را پیشنهاد دهد.
              </p>

              <form data-quick-size-form style="display:flex;flex-direction:column;gap:var(--space-3);">
                <div>
                  <label class="form-label" for="home-size-product" style="color:rgba(255,255,255,0.86);">انتخاب مدل کفش</label>
                  <select id="home-size-product" name="productId" class="select">
                    ${a.products.map(y=>`<option value="${y.id}" ${y.id===k.id?"selected":""}>${O(y.name)} (${O(y.brand)})</option>`).join("")}
                  </select>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-3);">
                  <div>
                    <label class="form-label" for="home-foot-cm" style="color:rgba(255,255,255,0.86);">طول کف پای کودک (سانتی‌متر)</label>
                    <input
                      id="home-foot-cm"
                      name="footLengthCm"
                      type="text"
                      inputmode="decimal"
                      class="input tabular-nums"
                      placeholder="مثلاً ۱۶.۰"
                      value="${O(r.footLengthRaw||"")}"
                      required
                    />
                  </div>
                  <div>
                    <label class="form-label" for="home-allowance" style="color:rgba(255,255,255,0.86);">فضای رشد (سانتی‌متر)</label>
                    <select id="home-allowance" name="allowanceCm" class="select tabular-nums">
                      <option value="0.6" ${Number(r.allowanceCm)===.6?"selected":""}>۰٫۶ سانتی‌متر (فیت)</option>
                      <option value="0.8" ${Number(r.allowanceCm)===.8?"selected":""}>۰٫۸ سانتی‌متر (استاندارد)</option>
                      <option value="1" ${Number(r.allowanceCm)===1?"selected":""}>۱٫۰ سانتی‌متر (راحت‌تر)</option>
                    </select>
                  </div>
                </div>
                <div style="display:flex;gap:var(--space-3);flex-wrap:wrap;margin-top:var(--space-1);">
                  <button type="submit" class="btn btn-coral">
                    ${U("sparkles","icon-sm")}
                    <span>محاسبه سایز پیشنهادی</span>
                  </button>
                  <a href="#/store/size-guide" class="btn btn-secondary">
                    <span>جدول کامل سایزبندی</span>
                  </a>
                </div>
              </form>
            </div>

            <div class="size-result-card">
              ${m&&m.ok?`
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:var(--space-3);">
                  <span class="badge badge-success">نتیجه محاسبه هوشمند</span>
                  ${U("check-circle-2","icon")}
                </div>
                <div style="font-size:2rem;font-weight:800;color:var(--color-navy-deep);margin-bottom:0.35rem;" class="tabular-nums">
                  سایز پیشنهادی: ${re(m.recommended.size)}
                </div>
                <div style="font-size:var(--text-sm);font-weight:700;color:var(--color-coral);margin-bottom:var(--space-3);" class="tabular-nums">
                  طول کفی داخلی مناسب: ${re(m.recommended.innerLengthCm)} سانتی‌متر
                </div>
                <p style="font-size:var(--text-xs);color:var(--color-text-secondary);margin-bottom:var(--space-4);line-height:1.7;">
                  ${O(m.message)}
                </p>
                <a href="#/store/product/${encodeURIComponent(k.id)}?size=${m.recommended.size}" class="btn btn-primary btn-sm" style="width:100%;">
                  <span>مشاهده مدل با سایز ${re(m.recommended.size)}</span>
                  ${U("arrow-left","icon-sm")}
                </a>
                <p style="font-size:0.7rem;color:var(--color-text-muted);margin-top:var(--space-3);">${O(m.disclaimer)}</p>
              `:m&&!m.ok?`<div style="color:var(--color-danger);font-size:var(--text-sm);font-weight:700;">${O(m.error)}</div>`:`
                <div style="text-align:center;padding:var(--space-4) var(--space-2);">
                  <span class="badge badge-sage" style="margin-bottom:var(--space-3);">آماده محاسبه</span>
                  <div style="font-size:1.5rem;font-weight:800;color:var(--color-navy-deep);margin-bottom:0.4rem;" class="tabular-nums">
                    مثال: طول پا ۱۶٫۰ سانتی‌متر ← سایز ۲۷
                  </div>
                  <p style="font-size:var(--text-xs);color:var(--color-text-secondary);line-height:1.8;">
                    عدد طول کف پای کودک را در فرم کنار وارد کنید تا بر اساس جدول دقیق همین مدل و آزادی ۰٫۸ سانتی‌متر، بهترین سایز را نمایش دهیم.
                  </p>
                </div>
              `}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="store-section" aria-labelledby="best-products-heading">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="best-products-heading" class="section-head__title">محبوب‌ترین انتخاب‌های والدین</h2>
            <p class="section-head__sub">مدل‌های پرفروش با بالاترین رضایت در دو شعبه</p>
          </div>
          <a href="#/store/products?sort=bestseller" class="btn btn-secondary btn-sm">
            <span>همه پرفروش‌ها</span>
            ${U("arrow-left","icon-sm")}
          </a>
        </div>
        <div class="product-grid">
          ${p.map(y=>cs(a,y,e)).join("")}
        </div>
      </div>
    </section>

    <section class="store-section" aria-labelledby="branches-heading">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="branches-heading" class="section-head__title">فروش حضوری و پرو در شعب ما</h2>
            <p class="section-head__sub">موجودی آنلاین هر دو شعبه به‌صورت لحظه‌ای همگام است</p>
          </div>
        </div>
        <div class="branches-grid">
          ${a.branches.map((y,b)=>`
              <div class="branch-card">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
                  <h3 style="font-size:var(--text-h3);font-weight:800;color:var(--color-navy-deep);">${O(y.name)}</h3>
                  <span class="badge ${b===0?"badge-info":"badge-coral-soft"}">
                    ${b===0?"موجودی کامل حضوری":"تحویل فوری و پرو"}
                  </span>
                </div>
                <p style="font-size:var(--text-sm);color:var(--color-text-secondary);display:flex;align-items:center;gap:0.4rem;">
                  ${U("map-pin","icon-sm")}
                  <span>${O(y.address)}</span>
                </p>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;padding-top:var(--space-3);border-top:1px solid var(--color-border);font-size:var(--text-xs);color:var(--color-text-secondary);" class="tabular-nums">
                  <span style="display:inline-flex;align-items:center;gap:0.35rem;">
                    ${U("clock","icon-sm")}
                    <span>همه‌روزه ۱۰:۰۰ تا ۲۱:۰۰</span>
                  </span>
                  <span style="display:inline-flex;align-items:center;gap:0.35rem;">
                    ${U("phone","icon-sm")}
                    <span>${O(y.phone)}</span>
                  </span>
                </div>
              </div>
            `).join("")}
        </div>
      </div>
    </section>
  `}function Uu(a,{imageResolver:e,filters:r}){const t=new Map,i=new Set;for(const u of a.productVariants)t.has(u.colorName)||t.set(u.colorName,u.colorHex),i.add(u.size);const n=Array.from(t.entries()).map(([u,f])=>({name:u,hex:f})),s=Array.from(i).sort((u,f)=>u-f),o=(r.q||"").trim().toLowerCase();let l=a.products.filter(u=>{if(o&&!`${u.name} ${u.brand} ${u.code} ${u.shoeType} ${u.material}`.toLowerCase().includes(o)||r.category&&!u.categoryIds.includes(r.category))return!1;const f=a.productVariants.filter(h=>h.productId===u.id);return!(r.color&&!f.some(h=>h.colorName===r.color)||r.size&&!f.some(h=>h.size===Number(r.size))||r.priceRange==="under-1800"&&u.retailPrice>=18e5||r.priceRange==="1800-2200"&&(u.retailPrice<18e5||u.retailPrice>22e5)||r.priceRange==="over-2200"&&u.retailPrice<=22e5||r.inStockOnly&&bo(a,u.id)<=0)});r.sort==="price-asc"?l=[...l].sort((u,f)=>u.retailPrice-f.retailPrice):r.sort==="price-desc"?l=[...l].sort((u,f)=>f.retailPrice-u.retailPrice):r.sort==="bestseller"?l=[...l].sort((u,f)=>Number(f.isBestSeller)-Number(u.isBestSeller)):r.sort==="newest"&&(l=[...l].sort((u,f)=>Number(f.isNew)-Number(u.isNew)));const c=!!(r.q||r.category||r.color||r.size||r.priceRange||r.inStockOnly);return`
    <div class="container store-section">
      <div class="section-head">
        <div>
          <h1 class="section-head__title">فهرست محصولات کفش کودک</h1>
          <p class="section-head__sub tabular-nums">
            نمایش ${$t(l.length)} از ${$t(a.products.length)} مدل آزمایشی — قیمت‌ها متصل به موتور ارزی مدیریت
          </p>
        </div>
        ${c?`<button type="button" class="btn btn-danger-soft btn-sm" data-clear-filters>
                ${U("x","icon-sm")}
                <span>پاک کردن همه فیلترها</span>
              </button>`:""}
      </div>

      <div class="catalog-layout">
        <aside class="filter-panel" aria-label="فیلتر محصولات">
          <div>
            <div class="filter-group__title">جست‌وجو در کاتالوگ</div>
            <input
              id="catalog-search-q"
              name="catalogQuery"
              type="search"
              class="input"
              data-filter-input="q"
              value="${O(r.q||"")}"
              placeholder="نام مدل، برند یا کد..."
              aria-label="جست‌وجو در کاتالوگ"
            />
          </div>

          <div>
            <div class="filter-group__title">دسته‌بندی</div>
            <div class="chip-list">
              <button type="button" class="filter-chip ${r.category?"":"is-active"}" data-filter-btn="category" data-value="">همه دسته‌ها</button>
              ${a.categories.map(u=>`
                  <button
                    type="button"
                    class="filter-chip ${r.category===u.id?"is-active":""}"
                    data-filter-btn="category"
                    data-value="${u.id}"
                  >${O(u.name)}</button>
                `).join("")}
            </div>
          </div>

          <div>
            <div class="filter-group__title">سایز (اروپا)</div>
            <div class="chip-list tabular-nums">
              <button type="button" class="filter-chip ${r.size?"":"is-active"}" data-filter-btn="size" data-value="">همه</button>
              ${s.map(u=>`
                  <button
                    type="button"
                    class="filter-chip ${String(r.size)===String(u)?"is-active":""}"
                    data-filter-btn="size"
                    data-value="${u}"
                  >${re(u)}</button>
                `).join("")}
            </div>
          </div>

          <div>
            <div class="filter-group__title">محدوده قیمت (تومان)</div>
            <div class="chip-list">
              <button type="button" class="filter-chip ${r.priceRange?"":"is-active"}" data-filter-btn="priceRange" data-value="">همه قیمت‌ها</button>
              <button type="button" class="filter-chip ${r.priceRange==="under-1800"?"is-active":""}" data-filter-btn="priceRange" data-value="under-1800">تا ۱٫۸ میلیون</button>
              <button type="button" class="filter-chip ${r.priceRange==="1800-2200"?"is-active":""}" data-filter-btn="priceRange" data-value="1800-2200">۱٫۸ تا ۲٫۲ میلیون</button>
              <button type="button" class="filter-chip ${r.priceRange==="over-2200"?"is-active":""}" data-filter-btn="priceRange" data-value="over-2200">بالای ۲٫۲ میلیون</button>
            </div>
          </div>

          <div>
            <div class="filter-group__title">رنگ</div>
            <div class="chip-list">
              <button type="button" class="filter-chip ${r.color?"":"is-active"}" data-filter-btn="color" data-value="">همه رنگ‌ها</button>
              ${n.slice(0,12).map(u=>`
                  <button
                    type="button"
                    class="filter-chip ${r.color===u.name?"is-active":""}"
                    data-filter-btn="color"
                    data-value="${O(u.name)}"
                  >
                    <span class="color-dot" style="background-color:${u.hex};width:11px;height:11px;"></span>
                    <span>${O(u.name)}</span>
                  </button>
                `).join("")}
            </div>
          </div>

          <label for="catalog-instock-only" style="display:flex;align-items:center;gap:0.55rem;font-size:var(--text-xs);font-weight:600;cursor:pointer;">
            <input id="catalog-instock-only" name="inStockOnly" type="checkbox" data-filter-checkbox="inStockOnly" ${r.inStockOnly?"checked":""} />
            <span>فقط کالاهای موجود در انبار</span>
          </label>
        </aside>

        <div>
          <div class="catalog-toolbar">
            <div style="display:flex;align-items:center;gap:0.5rem;font-size:var(--text-xs);color:var(--color-text-secondary);">
              ${U("sliders-horizontal","icon-sm")}
              <span class="tabular-nums">${$t(l.length)} محصول یافت شد</span>
            </div>

            <div style="display:flex;align-items:center;gap:0.5rem;">
              <label for="catalog-sort" style="font-size:var(--text-xs);color:var(--color-text-secondary);">مرتب‌سازی:</label>
              <select id="catalog-sort" class="select" data-filter-select="sort" style="width:auto;min-height:36px;padding-block:0.3rem;">
                <option value="default" ${!r.sort||r.sort==="default"?"selected":""}>پیش‌فرض فروشگاه</option>
                <option value="newest" ${r.sort==="newest"?"selected":""}>جدیدترین</option>
                <option value="bestseller" ${r.sort==="bestseller"?"selected":""}>پرفروش‌ترین</option>
                <option value="price-asc" ${r.sort==="price-asc"?"selected":""}>ارزان‌ترین</option>
                <option value="price-desc" ${r.sort==="price-desc"?"selected":""}>گران‌ترین</option>
              </select>
            </div>
          </div>

          ${l.length===0?`
            <div class="card card-padded" style="text-align:center;padding-block:var(--space-12);">
              <h3 style="font-size:var(--text-h3);font-weight:800;margin-bottom:0.5rem;">محصولی با این فیلترها پیدا نشد</h3>
              <p style="font-size:var(--text-sm);color:var(--color-text-secondary);margin-bottom:var(--space-4);">فیلترهای انتخابی را تغییر دهید یا همه فیلترها را پاک کنید.</p>
              <button type="button" class="btn btn-primary btn-sm" data-clear-filters>نمایش همه ۱۲ محصول</button>
            </div>
          `:`
            <div class="catalog-grid">
              ${l.map(u=>cs(a,u,e)).join("")}
            </div>
          `}
        </div>
      </div>
    </div>
  `}function Hu(a,e,{imageResolver:r,pdpState:t}){var b,T;const i=a.products.find(w=>w.id===e);if(!i)return`
      <div class="container store-section">
        <div class="card card-padded" style="text-align:center;padding-block:var(--space-12);">
          <h1 style="font-size:var(--text-h2);font-weight:800;margin-bottom:0.5rem;">محصول مورد نظر یافت نشد</h1>
          <a href="#/store/products" class="btn btn-primary btn-sm" style="margin-top:var(--space-3);">بازگشت به فهرست محصولات</a>
        </div>
      </div>
    `;const n=za(a,i.id),s=((b=n.colors.find(w=>w.colorName===t.colorName))==null?void 0:b.colorName)||((T=n.colors[0])==null?void 0:T.colorName),o=n.variants.filter(w=>w.colorName===s).sort((w,x)=>w.size-x.size),l=a.settings.defaultStoreBranchId||"br-central",c=o.find(w=>w.size===Number(t.size))||o.find(w=>pr(a,w.id,l)>0)||o[0],u=c?pr(a,c.id,"br-central"):0,f=c?pr(a,c.id,"br-second"):0,h=c?pr(a,c.id,l):0,d=t.footLengthCm&&i?Ma(i,t.footLengthCm,t.allowanceCm):null,_=a.products.filter(w=>w.id!==i.id&&w.categoryIds.some(x=>i.categoryIds.includes(x))).slice(0,4),p=r(i.id,s),g=Ul(i.id,a),k=t.activeThumb||0,m=[{label:"نمای اصلی استودیو",filter:"none",transform:"scale(1)"},{label:"نمای نزدیک جزئیات",filter:"contrast(1.03)",transform:"scale(1.16)"},{label:"نمای زاویه معکوس",filter:"brightness(1.02)",transform:"scaleX(-1)"}],y=g.length>1?m[0]:m[k]||m[0];return`
    <div class="container store-section">
      <nav aria-label="مسیر صفحه" style="display:flex;align-items:center;gap:0.45rem;font-size:var(--text-xs);color:var(--color-text-secondary);margin-bottom:var(--space-5);flex-wrap:wrap;">
        <a href="#/store">فروشگاه</a>
        <span>/</span>
        <a href="#/store/products">محصولات</a>
        <span>/</span>
        <span style="color:var(--color-text-primary);font-weight:700;">${O(i.name)}</span>
      </nav>

      <div class="pdp-grid">
        <div class="pdp-gallery">
          <div class="pdp-gallery__main">
            <img
              src="${p}"
              alt="${O(i.name)} — ${O(s)}"
              style="filter:${y.filter};transform:${y.transform};transition:transform 300ms ease;"
            />
            <div style="position:absolute;top:var(--space-4);right:var(--space-4);display:flex;gap:0.4rem;">
              ${i.isNew?'<span class="badge badge-navy">مدل جدید</span>':""}
              <span class="badge badge-neutral">کد ${O(i.code)}</span>
            </div>
            ${g.length>1?`<span class="badge badge-coral-soft" style="position:absolute;bottom:var(--space-4);right:var(--space-4);">رنگ انتخابی: ${O(s)}</span>`:""}
          </div>

          <div class="pdp-thumbs">
            ${g.length>1?g.map(w=>`
                      <button
                        type="button"
                        class="pdp-thumb ${w.colorName===s?"is-active":""}"
                        data-pdp-color="${O(w.colorName)}"
                        aria-label="رنگ ${O(w.colorName)}"
                        title="نمایش رنگ ${O(w.colorName)}"
                      >
                        <img src="${w.src}" alt="${O(w.colorName)}" />
                        <span class="pdp-thumb__label">${O(w.colorName)}</span>
                      </button>
                    `).join(""):m.map((w,x)=>`
                      <button
                        type="button"
                        class="pdp-thumb ${k===x?"is-active":""}"
                        data-pdp-thumb="${x}"
                        aria-label="${w.label}"
                      >
                        <img src="${p}" alt="${w.label}" style="transform:${w.transform};" />
                      </button>
                    `).join("")}
          </div>
        </div>

        <div class="pdp-info">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.4rem;">
              <span class="badge badge-sage">${O(i.brand)} • ${O(i.shoeType)}</span>
              <span style="font-size:var(--text-xs);color:var(--color-text-muted);" class="tabular-nums">
                SKU: ${O((c==null?void 0:c.sku)||"—")}
              </span>
            </div>
            <h1 style="font-size:var(--text-h1);font-weight:800;line-height:1.35;">${O(i.name)}</h1>
            <p style="font-size:var(--text-sm);color:var(--color-text-secondary);margin-top:0.5rem;">
              ${O(i.description)}
            </p>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:var(--space-4);border-radius:var(--radius-md);background-color:var(--color-surface-subtle);border:1px solid var(--color-border);flex-wrap:wrap;">
            <div>
              <div style="font-size:var(--text-xs);color:var(--color-text-secondary);">قیمت خرده‌فروشی</div>
              <div style="font-size:1.55rem;font-weight:800;color:var(--color-forest-deep);" class="tabular-nums">
                ${Zt(i.retailPrice)}
              </div>
            </div>
            <div style="text-align:left;">
              ${h>0?`<span class="badge badge-success">موجود در شعبه مرکزی (${$t(u)} جفت)</span>`:'<span class="badge badge-danger">ناموجود در شعبه مرکزی</span>'}
              <div style="font-size:0.74rem;color:var(--color-text-secondary);margin-top:0.3rem;" class="tabular-nums">
                شعبه دوم: ${$t(f)} جفت
              </div>
            </div>
          </div>

          <div>
            <div class="form-label">انتخاب رنگ: <strong style="color:var(--color-text-primary);">${O(s)}</strong></div>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              ${n.colors.map(w=>`
                  <button
                    type="button"
                    class="swatch-btn ${w.colorName===s?"is-active":""}"
                    data-pdp-color="${O(w.colorName)}"
                  >
                    <span class="color-dot" style="background-color:${w.colorHex};"></span>
                    <span>${O(w.colorName)}</span>
                  </button>
                `).join("")}
            </div>
          </div>

          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.45rem;">
              <span class="form-label" style="margin:0;">انتخاب سایز (همراه با طول داخلی کفش):</span>
              <span style="font-size:var(--text-xs);color:var(--color-forest);font-weight:700;">سانتی‌متر اختصاصی همین مدل</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;" class="tabular-nums">
              ${o.map(w=>{var C;const x=pr(a,w.id,l),P=(d==null?void 0:d.ok)&&((C=d.recommended)==null?void 0:C.size)===w.size;return`
                    <button
                      type="button"
                      class="size-btn ${(c==null?void 0:c.id)===w.id?"is-active":""}"
                      data-pdp-size="${w.size}"
                      ${x<=0?"disabled":""}
                      style="${P?"box-shadow:0 0 0 2.5px var(--color-amber);":""}"
                      title="موجودی شعبه مرکزی: ${x} جفت"
                    >
                      <strong>${re(w.size)}</strong>
                      <small>${re(w.innerLengthCm)} سم</small>
                    </button>
                  `}).join("")}
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:var(--space-3);flex-wrap:wrap;">
            <button
              type="button"
              class="btn btn-primary btn-lg"
              style="flex:1;min-width:210px;"
              data-add-to-cart="${O((c==null?void 0:c.id)||"")}"
              ${h<=0?"disabled":""}
            >
              ${U("shopping-cart","icon-sm")}
              <span>${h>0?"افزودن به سبد خرید":"این سایز ناموجود است"}</span>
            </button>
            <a href="#/store/cart" class="btn btn-secondary btn-lg">مشاهده سبد خرید</a>
          </div>

          <!-- راهنمای هوشمند سایز درون صفحه محصول -->
          <div style="background-color:var(--color-tint-mint);border:1px solid var(--color-tint-mint-border);border-radius:var(--radius-lg);padding:var(--space-4);">
            <div style="display:flex;align-items:center;gap:0.45rem;font-weight:800;font-size:var(--text-sm);color:var(--color-forest-deep);margin-bottom:var(--space-3);">
              ${U("ruler","icon-sm")}
              <span>راهنمای هوشمند انتخاب سایز این مدل</span>
            </div>
            <form data-pdp-size-form style="display:grid;grid-template-columns:1fr auto;gap:0.55rem;align-items:end;">
              <div>
                <label class="form-label" for="pdp-foot-input">طول پای کودک به سانتی‌متر (مثلاً ۱۶٫۴)</label>
                <input
                  id="pdp-foot-input"
                  name="footLengthCm"
                  type="text"
                  inputmode="decimal"
                  class="input tabular-nums"
                  placeholder="مثلاً ۱۶.۴"
                  value="${O(t.footLengthRaw||"")}"
                />
              </div>
              <button type="submit" class="btn btn-primary">محاسبه سایز</button>
            </form>
            ${d&&d.ok?`
              <div class="size-result-card">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem;">
                  <span class="badge badge-success">پیشنهاد این مدل: سایز ${re(d.recommended.size)}</span>
                  <button type="button" class="btn btn-soft btn-sm" data-pdp-size="${d.recommended.size}">
                    انتخاب سایز ${re(d.recommended.size)}
                  </button>
                </div>
                <p style="font-size:var(--text-xs);color:var(--color-text-primary);margin-bottom:0.25rem;">${O(d.message)}</p>
                <p style="font-size:0.7rem;color:var(--color-text-muted);">${O(d.disclaimer)}</p>
              </div>
            `:d&&!d.ok?`<p style="font-size:var(--text-xs);color:var(--color-danger);margin-top:0.5rem;">${O(d.error)}</p>`:""}
          </div>

          <!-- مشخصات فنی محصول -->
          <div style="border-top:1px solid var(--color-border);padding-top:var(--space-4);">
            <h2 style="font-size:var(--text-sm);font-weight:800;margin-bottom:var(--space-3);">مشخصات محصول و تنوع انتخاب‌شده</h2>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.55rem;font-size:var(--text-xs);">
              <div style="padding:0.55rem 0.75rem;border-radius:var(--radius-sm);background:var(--color-surface-subtle);"><strong>جنس و زیره:</strong> ${O(i.material)}</div>
              <div style="padding:0.55rem 0.75rem;border-radius:var(--radius-sm);background:var(--color-surface-subtle);"><strong>بارکد آزمایشی:</strong> <span class="tabular-nums">${O((c==null?void 0:c.barcode)||"—")}</span></div>
              <div style="padding:0.55rem 0.75rem;border-radius:var(--radius-sm);background:var(--color-surface-subtle);"><strong>طول داخلی سایز انتخابی:</strong> <span class="tabular-nums">${re((c==null?void 0:c.innerLengthCm)||"—")} سانتی‌متر</span></div>
              <div style="padding:0.55rem 0.75rem;border-radius:var(--radius-sm);background:var(--color-surface-subtle);"><strong>فضای رشد پیشنهادی مدل:</strong> <span class="tabular-nums">${re(i.allowanceCm)} سانتی‌متر</span></div>
            </div>
          </div>
        </div>
      </div>

      ${_.length>0?`
        <section class="store-section" style="padding-bottom:0;">
          <div class="section-head">
            <h2 class="section-head__title">محصولات مشابه</h2>
          </div>
          <div class="product-grid">
            ${_.map(w=>cs(a,w,r)).join("")}
          </div>
        </section>
      `:""}
    </div>
  `}function Vu(a,{quickSizeState:e,imageResolver:r}){const t=a.products.find(n=>n.id===e.productId)||a.products[0],i=e.footLengthCm&&t?Ma(t,e.footLengthCm,e.allowanceCm):null;return`
    <div class="container store-section">
      <div class="section-head">
        <div>
          <h1 class="section-head__title">راهنمای هوشمند انتخاب سایز کفش کودک</h1>
          <p class="section-head__sub">
            هر مدل و برند جدول سانتی‌متری اختصاصی خود را دارد؛ طول پای کودک را وارد کنید تا سایز دقیق همان مدل محاسبه شود.
          </p>
        </div>
        <a href="#/store/products" class="btn btn-secondary btn-sm">مشاهده همه محصولات</a>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:var(--space-6);margin-bottom:var(--space-8);">
        <div class="card card-padded">
          <h2 style="font-size:var(--text-h3);font-weight:800;margin-bottom:var(--space-4);">محاسبه‌گر قانون‌محور سایز</h2>
          <form data-quick-size-form style="display:flex;flex-direction:column;gap:var(--space-4);">
            <div>
              <label class="form-label" for="sg-product">۱. انتخاب مدل کفش مورد نظر</label>
              <select id="sg-product" name="productId" class="select">
                ${a.products.map(n=>`<option value="${n.id}" ${n.id===t.id?"selected":""}>${O(n.name)} — برند ${O(n.brand)}</option>`).join("")}
              </select>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-3);">
              <div>
                <label class="form-label" for="sg-foot">۲. طول پا (سانتی‌متر)</label>
                <input
                  id="sg-foot"
                  name="footLengthCm"
                  type="text"
                  inputmode="decimal"
                  class="input tabular-nums"
                  placeholder="مثلاً ۱۶.۰"
                  value="${O(e.footLengthRaw||"")}"
                  required
                />
              </div>
              <div>
                <label class="form-label" for="sg-allowance">۳. فضای رشد (سانتی‌متر)</label>
                <select id="sg-allowance" name="allowanceCm" class="select tabular-nums">
                  <option value="0.6" ${Number(e.allowanceCm)===.6?"selected":""}>۰٫۶ سانتی‌متر (فیت)</option>
                  <option value="0.8" ${Number(e.allowanceCm)===.8?"selected":""}>۰٫۸ سانتی‌متر (پیشنهادی)</option>
                  <option value="1" ${Number(e.allowanceCm)===1?"selected":""}>۱٫۰ سانتی‌متر (فضای بیشتر)</option>
                </select>
              </div>
            </div>

            <button type="submit" class="btn btn-primary">
              ${U("ruler","icon-sm")}
              <span>محاسبه سایز پیشنهادی</span>
            </button>
          </form>

          ${i&&i.ok?`
            <div class="size-result-card">
              <div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-3);">
                <img src="${r(t.id)}" alt="${O(t.name)}" style="width:62px;height:62px;object-fit:contain;border-radius:12px;background:#f7f5f0;padding:4px;" />
                <div>
                  <div class="badge badge-success" style="margin-bottom:0.25rem;">سایز پیشنهادی: ${re(i.recommended.size)}</div>
                  <div style="font-size:var(--text-xs);font-weight:700;">${O(t.name)}</div>
                </div>
              </div>
              <p style="font-size:var(--text-xs);color:var(--color-text-primary);margin-bottom:0.4rem;">${O(i.message)}</p>
              <a href="#/store/product/${encodeURIComponent(t.id)}?size=${i.recommended.size}" class="btn btn-soft btn-sm" style="width:100%;margin-bottom:0.5rem;">
                <span>مشاهده محصول با سایز ${re(i.recommended.size)}</span>
                ${U("arrow-left","icon-sm")}
              </a>
              <p style="font-size:0.72rem;color:var(--color-text-muted);">${O(i.disclaimer)}</p>
            </div>
          `:i&&!i.ok?`<div class="size-result-card" style="border-color:var(--color-danger);color:var(--color-danger);font-size:var(--text-xs);">${O(i.error)}</div>`:`
            <div class="size-result-card" style="background-color:var(--color-surface-subtle);">
              <p style="font-size:var(--text-xs);color:var(--color-text-secondary);">${O(Gn)}</p>
            </div>
          `}
        </div>

        <div class="card card-padded" style="display:flex;flex-direction:column;gap:var(--space-4);">
          <h2 style="font-size:var(--text-h3);font-weight:800;">جدول سایزبندی اختصاصی مدل انتخاب‌شده</h2>
          <p style="font-size:var(--text-xs);color:var(--color-text-secondary);">
            مدل: <strong>${O(t.name)}</strong> (${O(t.brand)})
          </p>
          <div class="table-wrap">
            <table class="data-table tabular-nums">
              <thead>
                <tr>
                  <th>سایز (اروپا)</th>
                  <th>طول داخلی کفی (سانتی‌متر)</th>
                  <th>طول پای مناسب تقریبی</th>
                </tr>
              </thead>
              <tbody>
                ${t.sizeChart.map(n=>{var c;const s=(i==null?void 0:i.ok)&&((c=i.recommended)==null?void 0:c.size)===n.size,o=Math.max(10,Number((n.innerLengthCm-1).toFixed(1))),l=Number((n.innerLengthCm-.5).toFixed(1));return`
                      <tr style="${s?"background-color:var(--color-tint-mint);font-weight:700;":""}">
                        <td>سایز ${re(n.size)} ${s?'<span class="badge badge-forest" style="margin-right:0.35rem;">پیشنهادی</span>':""}</td>
                        <td>${re(n.innerLengthCm)} سانتی‌متر</td>
                        <td>${re(o)} تا ${re(l)} سانتی‌متر</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>

          <div style="background-color:var(--color-bg-cream);border-radius:var(--radius-md);padding:var(--space-4);">
            <h3 style="font-size:var(--text-sm);font-weight:800;margin-bottom:0.4rem;">روش صحیح اندازه‌گیری پای کودک</h3>
            <ol style="padding-right:1.1rem;list-style:decimal;font-size:var(--text-xs);color:var(--color-text-secondary);display:flex;flex-direction:column;gap:0.3rem;">
              <li>کاغذ سفید را روی زمین صاف کنار دیوار قرار دهید.</li>
              <li>پاشنه پای کودک را به‌آرامی به دیوار تکیه دهید و بلندترین انگشت را علامت بزنید.</li>
              <li>فاصله لبه دیوار تا علامت را با خط‌کش بر حسب سانتی‌متر اندازه بگیرید (هر دو پا را چک کرده و عدد بزرگ‌تر را وارد کنید).</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  `}function Wu(a,{imageResolver:e,cartBranchId:r,lastOrderReceipt:t}){const i=r||a.settings.defaultStoreBranchId||"br-central",n=yo(a,i);return t&&n.items.length===0?`
      <div class="container store-section">
        <div class="card card-padded" style="max-width:680px;margin-inline:auto;text-align:center;display:flex;flex-direction:column;align-items:center;gap:var(--space-4);padding-block:var(--space-10);">
          <div style="width:68px;height:68px;border-radius:50%;background:var(--color-tint-mint);color:var(--color-success);display:flex;align-items:center;justify-content:center;">
            ${U("check-circle-2","icon-lg")}
          </div>
          <span class="badge badge-success">ثبت سفارش آزمایشی موفق</span>
          <h1 style="font-size:var(--text-h1);font-weight:800;">سفارش شماره #${O(t.orderNumber)} با موفقیت ثبت شد</h1>
          <p style="font-size:var(--text-sm);color:var(--color-text-secondary);max-width:52ch;">
            سفارش شما با موفقیت ثبت شد و موجودی شعبه به‌صورت لحظه‌ای به‌روزرسانی گردید. (پرداخت در این نسخه به‌صورت آزمایشی شبیه‌سازی شده است.)
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:var(--space-3);justify-content:center;" class="tabular-nums">
            <span class="badge badge-neutral">مشتری: ${O(t.customerName)}</span>
            <span class="badge badge-neutral">تعداد: ${$t(t.totalPairs)} جفت</span>
            <span class="badge badge-navy">مبلغ کل: ${Zt(t.totalAmount)}</span>
          </div>
          <div style="display:flex;gap:var(--space-3);flex-wrap:wrap;justify-content:center;margin-top:var(--space-3);">
            <a href="#/store" class="btn btn-primary">
              ${U("home","icon-sm")}
              <span>بازگشت به صفحه اصلی</span>
            </a>
            <a href="#/store/products" class="btn btn-secondary">ادامه خرید در فروشگاه</a>
          </div>
        </div>
      </div>
    `:`
    <div class="container store-section">
      <div class="section-head">
        <div>
          <h1 class="section-head__title">سبد خرید</h1>
          <p class="section-head__sub tabular-nums">
            ${$t(n.totalPairs)} جفت کالا در سبد شما — کنترل لحظه‌ای موجودی شعبه
          </p>
        </div>
        <a href="#/store/products" class="btn btn-secondary btn-sm">افزودن محصول دیگر</a>
      </div>

      ${n.items.length===0?`
        <div class="card card-padded" style="text-align:center;padding-block:var(--space-12);display:flex;flex-direction:column;align-items:center;gap:var(--space-4);">
          <div style="width:64px;height:64px;border-radius:50%;background:var(--color-tint-mint);color:var(--color-forest);display:flex;align-items:center;justify-content:center;">
            ${U("shopping-bag","icon-lg")}
          </div>
          <h2 style="font-size:var(--text-h2);font-weight:800;">سبد خرید شما فعلاً خالی است</h2>
          <p style="font-size:var(--text-sm);color:var(--color-text-secondary);max-width:44ch;">
            از میان ۱۲ مدل کفش کودک انتخاب کنید یا با راهنمای هوشمند طول پا، سایز دقیق کودک را پیدا کرده و به سبد بیفزایید.
          </p>
          <div style="display:flex;gap:var(--space-3);flex-wrap:wrap;justify-content:center;">
            <a href="#/store/products" class="btn btn-primary">مشاهده محصولات</a>
            <a href="#/store/size-guide" class="btn btn-secondary">راهنمای هوشمند سایز</a>
          </div>
        </div>
      `:`
        <div class="cart-layout">
          <div class="card">
            <div style="padding:var(--space-4) var(--space-5);border-bottom:1px solid var(--color-border);display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
              <strong>اقلام سبد خرید</strong>
              <div style="display:flex;align-items:center;gap:0.5rem;">
                <label for="cart-branch-select" style="font-size:var(--text-xs);color:var(--color-text-secondary);">شعبه تأمین سفارش:</label>
                <select id="cart-branch-select" class="select" data-cart-branch style="width:auto;min-height:36px;padding-block:0.25rem;">
                  ${a.branches.map(s=>`<option value="${s.id}" ${s.id===i?"selected":""}>${O(s.name)}</option>`).join("")}
                </select>
              </div>
            </div>

            <div>
              ${n.items.map(s=>`
                  <div class="cart-item">
                    <a href="#/store/product/${encodeURIComponent(s.productId)}">
                      <img src="${e(s.productId,s.colorName)}" alt="${O(s.productName)}" class="cart-item__img" />
                    </a>

                    <div style="display:flex;flex-direction:column;gap:0.35rem;">
                      <a href="#/store/product/${encodeURIComponent(s.productId)}" style="font-weight:800;font-size:var(--text-sm);">
                        ${O(s.productName)}
                      </a>
                      <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;font-size:var(--text-xs);color:var(--color-text-secondary);">
                        <span style="display:inline-flex;align-items:center;gap:0.3rem;">
                          <span class="color-dot" style="background-color:${s.colorHex};width:12px;height:12px;"></span>
                          ${O(s.colorName)}
                        </span>
                        <span>•</span>
                        <span class="tabular-nums">سایز ${re(s.size)}</span>
                        <span>•</span>
                        <span class="tabular-nums">موجودی شعبه: ${$t(s.availableStock)} جفت</span>
                      </div>
                      <div class="tabular-nums" style="font-size:var(--text-xs);color:var(--color-forest);font-weight:700;">
                        قیمت واحد: ${Zt(s.unitPrice)}
                      </div>
                      ${s.hasStockIssue?'<span class="badge badge-danger" style="align-self:flex-start;">تعداد درخواستی بیش از موجودی شعبه انتخابی است</span>':""}
                    </div>

                    <div class="cart-item__actions" style="display:flex;flex-direction:column;align-items:flex-end;gap:0.65rem;">
                      <div style="font-weight:800;font-size:var(--text-sm);" class="tabular-nums">
                        ${Zt(s.lineTotal)}
                      </div>
                      <div style="display:flex;align-items:center;gap:0.5rem;">
                        <div class="qty-stepper tabular-nums">
                          <button type="button" data-cart-qty="${O(s.variantId)}" data-next-qty="${s.quantity-1}" aria-label="کاهش تعداد">
                            ${U("minus","icon-sm")}
                          </button>
                          <span>${$t(s.quantity)}</span>
                          <button type="button" data-cart-qty="${O(s.variantId)}" data-next-qty="${s.quantity+1}" ${s.quantity>=s.availableStock?"disabled":""} aria-label="افزایش تعداد">
                            ${U("plus","icon-sm")}
                          </button>
                        </div>
                        <button type="button" class="btn btn-danger-soft btn-sm" data-cart-remove="${O(s.variantId)}" aria-label="حذف کالا">
                          ${U("trash-2","icon-sm")}
                        </button>
                      </div>
                    </div>
                  </div>
                `).join("")}
            </div>
          </div>

          <aside class="card card-padded" style="display:flex;flex-direction:column;gap:var(--space-5);">
            <div>
              <h2 style="font-size:var(--text-h3);font-weight:800;margin-bottom:var(--space-3);">خلاصه و ثبت سفارش آزمایشی</h2>
              <div style="display:flex;flex-direction:column;gap:0.6rem;font-size:var(--text-sm);" class="tabular-nums">
                <div style="display:flex;justify-content:space-between;">
                  <span style="color:var(--color-text-secondary);">جمع اقلام (${$t(n.totalPairs)} جفت)</span>
                  <strong>${Zt(n.subtotal)}</strong>
                </div>
                <div style="display:flex;justify-content:space-between;">
                  <span style="color:var(--color-text-secondary);">هزینه ارسال آزمایشی</span>
                  <strong>${n.shippingCost===0?"رایگان":Zt(n.shippingCost)}</strong>
                </div>
                <div style="display:flex;justify-content:space-between;padding-top:var(--space-3);border-top:1px solid var(--color-border);font-size:1.05rem;">
                  <strong>مبلغ قابل پرداخت</strong>
                  <strong style="color:var(--color-forest-deep);">${Zt(n.totalPayable)}</strong>
                </div>
              </div>
            </div>

            <form data-checkout-form style="display:flex;flex-direction:column;gap:var(--space-3);padding-top:var(--space-3);border-top:1px dashed var(--color-border);">
              <span class="badge badge-warning" style="align-self:flex-start;">
                ${U("info","icon-sm")}
                <span>پرداخت آزمایشی — بدون اتصال به درگاه بانکی واقعی</span>
              </span>

              <div>
                <label class="form-label" for="chk-name">نام و نام خانوادگی (آزمایشی)</label>
                <input id="chk-name" name="customerName" class="input" value="نگار حسینی" required />
              </div>
              <div>
                <label class="form-label" for="chk-phone">شماره تماس آزمایشی</label>
                <input id="chk-phone" name="customerPhone" class="input tabular-nums" value="۰۹۱۲۳۴۵۶۷۸۹" required />
              </div>
              <div>
                <label class="form-label" for="chk-city">شهر</label>
                <input id="chk-city" name="customerCity" class="input" value="تهران" required />
              </div>

              <button type="submit" class="btn btn-primary btn-lg" style="width:100%;margin-top:0.25rem;" ${n.hasAnyStockIssue?"disabled":""}>
                ${U("check-circle-2","icon-sm")}
                <span>ثبت سفارش آزمایشی و کسر موجودی</span>
              </button>
            </form>
          </aside>
        </div>
      `}
    </div>
  `}const L={catalogFilters:{q:"",category:"",color:"",size:"",priceRange:"",inStockOnly:!1,sort:"default"},quickSize:{productId:"prd-01",footLengthRaw:"",footLengthCm:null,allowanceCm:.8},pdp:{productId:null,colorName:null,size:null,activeThumb:0,footLengthRaw:"",footLengthCm:null,allowanceCm:null},cartBranchId:null,lastOrderReceipt:null,heroSlideIndex:0,heroColorByProduct:{}};function Gu(a){var e,r;a.section==="products"&&a.query&&("category"in a.query&&(L.catalogFilters.category=a.query.category||""),"q"in a.query&&(L.catalogFilters.q=a.query.q||""),"sort"in a.query&&(L.catalogFilters.sort=a.query.sort||"default")),a.section==="product"&&a.param&&(L.pdp.productId!==a.param?(L.pdp.productId=a.param,L.pdp.colorName=null,L.pdp.size=(e=a.query)!=null&&e.size?Number(a.query.size):null,L.pdp.activeThumb=0,L.pdp.footLengthRaw="",L.pdp.footLengthCm=null):(r=a.query)!=null&&r.size&&(L.pdp.size=Number(a.query.size)))}function ju(a,e){Gu(e);const r=Ds(a),t=e.section||"home",i=t==="product"?"products":t==="home"?"home":t;let n="";return t==="products"?n=Uu(a,{imageResolver:r,filters:L.catalogFilters}):t==="product"&&e.param?n=Hu(a,e.param,{imageResolver:r,pdpState:L.pdp}):t==="size-guide"?n=Vu(a,{quickSizeState:L.quickSize,imageResolver:r}):t==="cart"?n=Wu(a,{imageResolver:r,cartBranchId:L.cartBranchId,lastOrderReceipt:L.lastOrderReceipt}):n=Xu(a,{imageResolver:r,quickSizeState:L.quickSize,heroSlideIndex:L.heroSlideIndex,heroColorByProduct:L.heroColorByProduct}),`
    <div class="store-page">
      ${Nu(a,i,L.catalogFilters.q)}
      <main id="store-main">${n}</main>
      ${qu()}
    </div>
  `}function Ku(a,e,{hero3dSession:r=null}={}){var o,l,c,u,f,h;a.querySelectorAll("[data-card-color-src]").forEach(d=>{d.addEventListener("click",_=>{_.preventDefault(),_.stopPropagation();const p=d.closest(".product-card"),g=p==null?void 0:p.querySelector(".product-card__img"),k=d.getAttribute("data-card-color-src");g&&k&&(g.src=k),p==null||p.querySelectorAll("[data-card-color-src]").forEach(m=>{m.style.boxShadow=m===d?"0 0 0 2px var(--color-navy)":"none"})})});const t=a.querySelector("[data-hero-section]");if(t){const d=()=>{const m=ur.getState();return Yl(m,Ds(m),L.heroColorByProduct)};d().forEach(m=>{const y=new Image;y.src=m.imgSrc,m.meta.colors.forEach(b=>{const T=new Image;T.src=Ds(ur.getState())(m.product.id,b.colorName)})});const p=()=>{const m=d(),y=m.length;if(y===0)return;const b=(L.heroSlideIndex%y+y)%y,T=(b-1+y)%y,w=(b+1)%y,x=m[b],P=m[T],C=m[w],$=t.querySelector("[data-sf-ambient]");$&&($.style.background=x.ambientBg);const F=t.querySelector("[data-sf-orb]");F&&(F.style.background=x.orbColor);const M=t.querySelector("[data-sf-watermark]");M&&(M.textContent=x.wordmark);const j=t.querySelector("[data-sf-shoe-wrap]"),E=t.querySelector("[data-sf-shoe]");E&&(E.src=x.imgSrc,E.alt=`${x.product.name} — ${x.activeColorName||""}`,E.classList.toggle("is-png",x.isPng)),j&&j.classList.toggle("is-png",x.isPng);const Y=t.querySelector("[data-sf-neighbor-prev]"),W=t.querySelector("[data-sf-neighbor-prev-img]");Y&&(Y.setAttribute("aria-label",`مدل قبلی: ${P.railLabel}`),Y.setAttribute("title",P.shortTitle),Y.classList.toggle("is-png",P.isPng)),W&&(W.src=P.imgSrc);const D=t.querySelector("[data-sf-neighbor-next]"),Q=t.querySelector("[data-sf-neighbor-next-img]");D&&(D.setAttribute("aria-label",`مدل بعدی: ${C.railLabel}`),D.setAttribute("title",C.shortTitle),D.classList.toggle("is-png",C.isPng)),Q&&(Q.src=C.imgSrc),t.querySelectorAll("[data-hero-slide]").forEach(de=>{const ze=Number(de.getAttribute("data-hero-slide"))===b;de.classList.toggle("is-active",ze),de.setAttribute("aria-selected",String(ze))});const ie=t.querySelector("[data-sf-detail]");ie&&(ie.innerHTML=Xl(x),k());const v=t.querySelector("[data-sf-dock-link]"),oe=t.querySelector("[data-sf-dock-title]"),Re=t.querySelector("[data-sf-dock-price]"),tt=t.querySelector("[data-sf-dock-add]");v&&(v.href=`#/store/product/${encodeURIComponent(x.product.id)}`),oe&&(oe.textContent=`خرید ${x.railLabel}`),Re&&(Re.textContent=Zt(x.product.retailPrice)),tt&&(tt.setAttribute("data-add-to-cart",x.quickAddVariantId),tt.setAttribute("aria-label",`افزودن سریع ${x.product.name} به سبد خرید`))},g=(m,y=null)=>{const b=d().length;if(b===0)return;const T=(L.heroSlideIndex%b+b)%b,w=(m%b+b)%b;if(w===T)return;const x=y??(w>T?1:-1);L.heroSlideIndex=w,Lu(t,x,p)},k=()=>{t.querySelectorAll("[data-hero-color-product]").forEach(m=>{m.addEventListener("click",()=>{const y=m.getAttribute("data-hero-color-product"),b=m.getAttribute("data-hero-color-name");!y||!b||L.heroColorByProduct[y]!==b&&(L.heroColorByProduct[y]=b,Fu(t,p))})})};t.querySelectorAll("[data-hero-slide]").forEach(m=>{m.addEventListener("click",()=>{g(Number(m.getAttribute("data-hero-slide"))||0)})}),t.querySelectorAll("[data-hero-prev]").forEach(m=>{m.addEventListener("click",()=>{g(L.heroSlideIndex-1,-1)})}),t.querySelectorAll("[data-hero-next]").forEach(m=>{m.addEventListener("click",()=>{g(L.heroSlideIndex+1,1)})}),k()}const i=a.querySelector("[data-toggle-mobile-menu]"),n=a.querySelector("[data-mobile-drawer]");i==null||i.addEventListener("click",()=>{const d=n==null?void 0:n.classList.toggle("is-open");i.setAttribute("aria-expanded",String(!!d))}),a.querySelectorAll("[data-store-search-form]").forEach(d=>{d.addEventListener("submit",_=>{var g;_.preventDefault();const p=((g=new FormData(d).get("q"))==null?void 0:g.toString().trim())||"";L.catalogFilters.q=p,Da(`#/store/products${p?`?q=${encodeURIComponent(p)}`:""}`)})}),a.querySelectorAll("[data-filter-btn]").forEach(d=>{d.addEventListener("click",()=>{const _=d.getAttribute("data-filter-btn"),p=d.getAttribute("data-value")||"";L.catalogFilters[_]=p,e()})});const s=a.querySelector('[data-filter-input="q"]');s==null||s.addEventListener("input",d=>{L.catalogFilters.q=d.target.value,e();const _=document.querySelector('[data-filter-input="q"]');_&&(_.focus(),_.setSelectionRange(_.value.length,_.value.length))}),(o=a.querySelector('[data-filter-select="sort"]'))==null||o.addEventListener("change",d=>{L.catalogFilters.sort=d.target.value,e()}),(l=a.querySelector('[data-filter-checkbox="inStockOnly"]'))==null||l.addEventListener("change",d=>{L.catalogFilters.inStockOnly=!!d.target.checked,e()}),a.querySelectorAll("[data-clear-filters]").forEach(d=>{d.addEventListener("click",()=>{L.catalogFilters={q:"",category:"",color:"",size:"",priceRange:"",inStockOnly:!1,sort:"default"},Da("#/store/products"),e()})}),a.querySelectorAll("[data-quick-size-form]").forEach(d=>{var _;d.addEventListener("submit",p=>{var T,w;p.preventDefault();const g=new FormData(d),k=((T=g.get("productId"))==null?void 0:T.toString())||"prd-01",m=((w=g.get("footLengthCm"))==null?void 0:w.toString())||"",y=ms(g.get("allowanceCm")),b=ms(m);L.quickSize={productId:k,footLengthRaw:m,footLengthCm:Number.isFinite(b)?b:-1,allowanceCm:Number.isFinite(y)?y:.8},e()}),(_=d.querySelector('select[name="productId"]'))==null||_.addEventListener("change",p=>{L.quickSize.productId=p.target.value,e()})}),a.querySelectorAll("[data-pdp-thumb]").forEach(d=>{d.addEventListener("click",()=>{L.pdp.activeThumb=Number(d.getAttribute("data-pdp-thumb"))||0,e()})}),a.querySelectorAll("[data-pdp-color]").forEach(d=>{d.addEventListener("click",()=>{L.pdp.colorName=d.getAttribute("data-pdp-color"),e()})}),a.querySelectorAll("[data-pdp-size]").forEach(d=>{d.addEventListener("click",()=>{L.pdp.size=Number(d.getAttribute("data-pdp-size")),e()})}),(c=a.querySelector("[data-pdp-size-form]"))==null||c.addEventListener("submit",d=>{var g;d.preventDefault();const _=((g=new FormData(d.currentTarget).get("footLengthCm"))==null?void 0:g.toString())||"",p=ms(_);L.pdp.footLengthRaw=_,L.pdp.footLengthCm=Number.isFinite(p)?p:-1,e()}),(u=a.querySelector("[data-add-to-cart]"))==null||u.addEventListener("click",d=>{const _=d.currentTarget.getAttribute("data-add-to-cart"),p=Wl(ur,{variantId:_,quantity:1});p.ok?(L.lastOrderReceipt=null,cr("محصول با موفقیت به سبد خرید اضافه شد.",{variant:"success"})):cr(p.error,{variant:"danger"})}),(f=a.querySelector("[data-cart-branch]"))==null||f.addEventListener("change",d=>{L.cartBranchId=d.target.value,e()}),a.querySelectorAll("[data-cart-qty]").forEach(d=>{d.addEventListener("click",()=>{const _=d.getAttribute("data-cart-qty"),p=Number(d.getAttribute("data-next-qty")),g=Gl(ur,{variantId:_,quantity:p,branchId:L.cartBranchId});g.ok||cr(g.error,{variant:"danger"})})}),a.querySelectorAll("[data-cart-remove]").forEach(d=>{d.addEventListener("click",()=>{const _=d.getAttribute("data-cart-remove");jl(ur,_),cr("کالا از سبد خرید حذف شد.")})}),(h=a.querySelector("[data-checkout-form]"))==null||h.addEventListener("submit",d=>{var T;d.preventDefault();const _=new FormData(d.currentTarget),p=Kl(_.get("customerName"),{minLength:2,label:"نام و نام خانوادگی"});if(!p.valid){cr(p.error,{variant:"danger"});return}const g=Ql(_.get("customerPhone"));if(!g.valid){cr(g.error,{variant:"danger"});return}const k=((T=_.get("customerCity"))==null?void 0:T.toString().trim())||"تهران",m=ur.getState(),y=m.cart.map(w=>({variantId:w.variantId,quantity:w.quantity})),b=Hl(ur,{customerName:p.value,customerPhone:g.value,customerCity:k,items:y,branchId:L.cartBranchId||m.settings.defaultStoreBranchId});b.ok?(L.lastOrderReceipt=b.order,cr(`سفارش آزمایشی #${b.order.orderNumber} ثبت و موجودی شعبه به‌روزرسانی شد.`,{variant:"success"}),e()):cr(b.error,{variant:"danger"})})}const Ln=document.getElementById("app");function Qu(a=window.location.hash){const e=(a||"#/").replace(/^#/,"")||"/",[r,t=""]=e.split("?"),i=r.split("/").filter(Boolean),n=Object.fromEntries(new URLSearchParams(t).entries());return i.length===0?{env:"store",section:"home",param:null,query:n,raw:e}:i[0]==="store"?{env:"store",section:i[1]||"home",param:i[2]||null,query:n,raw:e}:{env:"store",section:i[0]||"home",param:i[1]||null,query:n,raw:e}}function _s(a={}){Bl();const e=ur.getState(),r=Qu(window.location.hash);Ln.innerHTML=ju(e,r),Vl(Ln),(!r.section||r.section==="home")&&Eu(Ln),Ku(Ln,()=>_s()),(a.source==="broadcast"||a.source==="storage_event")&&cr("قیمت‌ها، موجودی یا تصاویر فروشگاه به‌صورت زنده به‌روزرسانی شد.",{variant:"success"})}ur.subscribe((a,e)=>{_s(e)});window.addEventListener("hashchange",()=>{window.scrollTo({top:0,behavior:"auto"}),_s()});_s();
