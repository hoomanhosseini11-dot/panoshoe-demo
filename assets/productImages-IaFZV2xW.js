(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();const k=Object.freeze({brandNameEn:"PANO SHOE",brandNameFa:"پانو شو",brandSubtitle:"کفش کودک",brandTagline:"راحتی در حرکت، آرامش برای شما",isTemporaryBrand:!0,temporaryBrandNote:"نام موقت و تأییدنشده — صرفاً جهت نمایش دمو",projectTitle:"دموی سامانه یکپارچه فروش کفش کودک",clientName:"جناب آقای پاکیزه‌کار",developerName:"هومن حسینی",currencyLabel:"تومان",locale:"fa-IR",calendar:"persian",demoVersion:"0.1.0-demo",demoDisclaimerShort:"نسخه دموی آزمایشی پیش از قرارداد — داده‌ها ساختگی هستند و در مرورگر شما ذخیره می‌شوند.",contact:{phone:"۰۲۱-۸۸۴۵۱۲۰۰",supportHours:"شنبه تا پنجشنبه، ۹ تا ۲۰",address:"تهران، خیابان ولیعصر، مرکز تخصصی کفش کودک (نشانی آزمایشی)",instagram:"@panoshoe.demo"}});function de(e="brand-logo-svg"){return`
    <svg class="${e}" viewBox="0 0 44 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 23.5C5 20.5 7 18.5 10.5 18.5H15.5L21 9.5C21.8 8.2 23.5 8.1 24.4 9.2L26.5 11.7C28.8 14.3 32 15.6 35.8 16C38.4 16.3 40 18.1 40 20.7V23.5C40 25.4 38.4 27 36.5 27H8.5C6.6 27 5 25.4 5 23.5Z" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M6.5 23H38.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
      <path d="M23 13.5L26 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M20.5 16.5L23.5 18.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="13" cy="21" r="1.5" fill="currentColor"/>
    </svg>
  `}const le=["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"];function T(e){return e==null?"":String(e).replace(/\d/g,r=>le[Number(r)])}function Ot(e){return e==null?"":String(e).replace(/[۰-۹]/g,r=>String(r.charCodeAt(0)-1776)).replace(/[٠-٩]/g,r=>String(r.charCodeAt(0)-1632)).replace(/٫|،/g,".")}function ue(e){const r=Number(e);return Number.isFinite(r)?new Intl.NumberFormat("fa-IR").format(r):T("0")}function he(e,{compact:r=!1}={}){const t=Number(e);if(!Number.isFinite(t))return`۰ ${k.currencyLabel}`;if(r&&Math.abs(t)>=1e9){const a=(t/1e9).toFixed(2).replace(/\.00$/,"").replace(".","٫");return`${T(a)} میلیارد ${k.currencyLabel}`}if(r&&Math.abs(t)>=1e6){const a=(t/1e6).toFixed(1).replace(/\.0$/,"").replace(".","٫");return`${T(a)} میلیون ${k.currencyLabel}`}return`${ue(Math.round(t))} ${k.currencyLabel}`}function qt(e){return he(e,{compact:!0})}function Rt(e,{includeTime:r=!1}={}){if(!e)return"—";const t=new Date(e);if(Number.isNaN(t.getTime()))return"—";const a=r?{year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}:{year:"numeric",month:"long",day:"numeric"};try{return new Intl.DateTimeFormat("fa-IR-u-ca-persian",a).format(t)}catch{return T(t.toISOString().slice(0,10))}}function z(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function N(e="id"){const r=Math.random().toString(36).slice(2,7),t=Date.now().toString(36).slice(-4);return`${e}-${t}${r}`}function O(e,r=1e4){const t=Number(r)>0?Number(r):1e3;return Math.round(e/t)*t}function $(e,r,t){const a=Number(e)||0,o=Number(r)||0,s=Number((t==null?void 0:t.shippingAndCustomsPerPairUsd)??2.5),n=Number((t==null?void 0:t.fixedOverheadToman)??95e3),c=Number((t==null?void 0:t.retailMarginPercent)??48),d=Number((t==null?void 0:t.partnerMarginPercent)??22),h=Number((t==null?void 0:t.wholesaleMarginPercent)??14),g=Number((t==null?void 0:t.roundingStepToman)??1e4),u=(a+s)*o+n,C=O(u*(1+c/100),g),w=O(u*(1+d/100),g),A=O(u*(1+h/100),g);return{landedCostToman:Math.round(u),retailPrice:C,partnerPrice:w,wholesalePrice:A}}function $t(e,r,t=null){const a={...e.pricingRules,...t||{}},o=Number(r);return e.products.map(s=>{const n=$(s.usdCost,o,a),c=s.retailPrice>0?(n.retailPrice-s.retailPrice)/s.retailPrice*100:0;return{productId:s.id,code:s.code,name:s.name,usdCost:s.usdCost,oldRetail:s.retailPrice,newRetail:n.retailPrice,oldPartner:s.partnerPrice,newPartner:n.partnerPrice,oldWholesale:s.wholesalePrice,newWholesale:n.wholesalePrice,landedCostToman:n.landedCostToman,retailDiffPercent:c}})}function Ht(e,{newRate:r,rules:t,note:a=""}){const o=Number(r);return!Number.isFinite(o)||o<=0?{ok:!1,error:"نرخ ارز باید عددی بزرگ‌تر از صفر باشد."}:e.update(s=>{const n={...s.pricingRules,...t||{}};s.pricingRules=n;const c=new Date().toISOString();return s.exchangeRates.usdToToman=o,s.exchangeRates.updatedAt=c,s.exchangeRates.history.unshift({id:N("rate"),rate:o,updatedAt:c,note:(a==null?void 0:a.trim())||"تغییر نرخ ارز توسط مدیر"}),s.products.forEach(d=>{const h=$(d.usdCost,o,n);d.retailPrice=h.retailPrice,d.partnerPrice=h.partnerPrice,d.wholesalePrice=h.wholesalePrice}),{ok:!0,updatedCount:s.products.length,newRate:o}},{action:"pricing_updated"})}const K=2;function V(){const r={shippingAndCustomsPerPairUsd:2.5,fixedOverheadToman:95e3,retailMarginPercent:48,partnerMarginPercent:22,wholesaleMarginPercent:14,roundingStepToman:1e4},t={currency:"USD",usdToToman:9e4,updatedAt:"2026-12-20T09:30:00.000Z",history:[{id:"rate-1",rate:84e3,updatedAt:"2026-11-28T08:00:00.000Z",note:"نرخ مبنای ابتدای آذر"},{id:"rate-2",rate:87500,updatedAt:"2026-12-10T10:15:00.000Z",note:"به‌روزرسانی میان‌دوره واردات"},{id:"rate-3",rate:9e4,updatedAt:"2026-12-20T09:30:00.000Z",note:"نرخ پایه فعلی دمو"}]},a={schemaVersion:K,defaultStoreBranchId:"br-central",defaultWholesaleBranchId:"br-central",lowStockThreshold:6,defaultAllowanceCm:.8,demoNoticeEnabled:!0,activePartnerId:"wh-1"},o=[{id:"br-central",code:"BR-01",name:"شعبه مرکزی ولیعصر",city:"تهران",address:"تهران، خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۴۱۲",phone:"۰۲۱-۸۸۴۵۱۲۰۱",manager:"سعید کریمی",isPrimary:!0,active:!0},{id:"br-second",code:"BR-02",name:"شعبه غرب سعادت‌آباد",city:"تهران",address:"تهران، سعادت‌آباد، مجتمع تجاری سرو، طبقه همکف",phone:"۰۲۱-۲۲۳۶۴۸۹۰",manager:"نیلوفر شریفی",isPrimary:!1,active:!0}],s=[{id:"cat-casual",slug:"puffer-boots",name:"نیم‌بوت و پافر",shortTitle:"نیم‌بوت و پافر زمستانی",tint:"mint",description:"نیم‌بوت‌های گرم، ضدآب و فوق‌سبک پافر برای پاییز و زمستان"},{id:"cat-boots",slug:"boots",name:"پوتین و بوت",shortTitle:"پوتین و بوت کودک",tint:"sky",description:"پوتین‌های بندی و بوت‌های ساق‌بلند مقاوم با زیره ضدلغزش"},{id:"cat-sneaker",slug:"sneaker",name:"کتانی کودک",shortTitle:"کتانی و روزمره",tint:"peach",description:"کتانی‌های راحت، ساقدار و انعطاف‌پذیر برای استفاده روزانه"},{id:"cat-formal",slug:"formal",name:"کفش مجلسی",shortTitle:"مجلسی و مهمانی",tint:"lavender",description:"مدل‌های شیک و لطیف دخترانه مخصوص مهمانی و مراسم"},{id:"cat-girls",slug:"girls",name:"کفش دخترانه",shortTitle:"کفش دخترانه",tint:"lavender",description:"طراحی ظریف و رنگ‌بندی جذاب مخصوص دختران"},{id:"cat-boys",slug:"boys",name:"کفش پسرانه",shortTitle:"کفش پسرانه",tint:"sky",description:"مدل‌های بادوام و گرم برای تحرک بالای پسران"}],n=[{size:24,innerLengthCm:15.2},{size:25,innerLengthCm:15.8},{size:26,innerLengthCm:16.5},{size:27,innerLengthCm:17.2},{size:28,innerLengthCm:17.8},{size:29,innerLengthCm:18.5}],c=[{size:25,innerLengthCm:16.1},{size:26,innerLengthCm:16.8},{size:27,innerLengthCm:17.5},{size:28,innerLengthCm:18.2},{size:29,innerLengthCm:18.9},{size:30,innerLengthCm:19.6}],d=[{size:27,innerLengthCm:17},{size:28,innerLengthCm:17.7},{size:29,innerLengthCm:18.4},{size:30,innerLengthCm:19.1},{size:31,innerLengthCm:19.8},{size:32,innerLengthCm:20.5}],g=[{id:"prd-01",code:"P-401",slug:"min-heart-combat-boot",name:"پوتین بندی لژدار قلبی مدل Min",brand:"Pano Kids",shoeType:"پوتین و بوت",categoryIds:["cat-boots","cat-girls","cat-formal"],material:"چرم نرم ضدآب، زیره لژدار ضدلغزش و آویز قلبی برجسته",description:"پوتین شیک و مقاوم کودکانه در ۳ رنگ پرطرفدار (مشکی، نسکافه‌ای کاراملی و سفید استخوانی) با بند محکم و زیره آج‌دار سبک.",usdCost:17.5,allowanceCm:.9,sizeChart:d,image:"./assets/products/20BE2C97-3309-42FB-B6DA-9EEEA560CF8A.jpeg",accentBg:"#F4F6FA",isNew:!0,isBestSeller:!0,colors:[{name:"مشکی",hex:"#1E2022",code:"BK"},{name:"نسکافه‌ای کاراملی",hex:"#B59472",code:"CM"},{name:"سفید استخوانی",hex:"#F2EFE9",code:"WH"}],stockProfile:[12,10,14,9,7,5]},{id:"prd-02",code:"P-402",slug:"miu-fur-puffer-boot",name:"نیم‌بوت پافر خزدار مدل Miu",brand:"Miu Kids",shoeType:"نیم‌بوت و پافر",categoryIds:["cat-casual","cat-girls"],material:"رویه پافر ضدآب لطیف، یقه خز نرم و زیره ضدلغزش سبک",description:"نیم‌بوت زمستانی بسیار گرم و سبک با لبه خزدار نرم در ۲ رنگ کرم شیری و مشکی؛ مناسب روزهای سرد و برفی.",usdCost:16,allowanceCm:.9,sizeChart:c,image:"./assets/products/04749FB7-CFC6-4F31-8B9F-C952F6FE9D0D.jpeg",accentBg:"#F4F6FA",isNew:!0,isBestSeller:!0,colors:[{name:"کرم شیری",hex:"#EDE6D8",code:"CR"},{name:"مشکی",hex:"#1E2022",code:"BK"}],stockProfile:[10,12,11,8,6,4]},{id:"prd-03",code:"P-403",slug:"alo-velcro-snow-boot",name:"نیم‌بوت پافر چسبی مدل Alo",brand:"Alo Kids",shoeType:"نیم‌بوت و پافر",categoryIds:["cat-casual","cat-boys","cat-girls"],material:"رویه پافر مات مقاوم در برابر رطوبت، چسب پهن و زیره لژدار سفید",description:"طراحی مدرن و اسپرت با چسب پهن برای پوشیدن سریع و مستقل توسط کودک؛ عرضه شده در ۲ رنگ مشکی و بژ استخوانی.",usdCost:16.5,allowanceCm:.9,sizeChart:c,image:"./assets/products/1DCF8EAE-A613-48DC-9B52-8BF2051CF5DA.jpeg",accentBg:"#F4F6FA",isNew:!0,isBestSeller:!0,colors:[{name:"مشکی زیره سفید",hex:"#22252A",code:"BK"},{name:"بژ استخوانی",hex:"#E5DDD0",code:"BG"}],stockProfile:[9,11,13,8,5,3]},{id:"prd-04",code:"P-404",slug:"north-drawstring-snow-boot",name:"نیم‌بوت پافر بندکشی خزدار مدل North",brand:"North Kids",shoeType:"نیم‌بوت و پافر",categoryIds:["cat-casual","cat-boys","cat-girls"],material:"پافر عایق سرما، آستر تمام‌خز، بند کشی قفل‌دار و دوخت تزئینی",description:"محافظت حداکثری در برابر سرما و نفوذ برف با بند کشی قابل تنظیم در مچ پا؛ در ۲ رنگ مشکی و سفید کرمی.",usdCost:15.8,allowanceCm:1,sizeChart:n,image:"./assets/products/3A030390-ED76-4711-8277-C077BB5C8B5C.jpeg",accentBg:"#F4F6FA",isNew:!0,isBestSeller:!1,colors:[{name:"مشکی",hex:"#1C1E21",code:"BK"},{name:"سفید کرمی",hex:"#F2EFE9",code:"WH"}],stockProfile:[8,10,12,9,5,4]},{id:"prd-05",code:"P-405",slug:"lsdaduck-winter-puffer-boot",name:"بوت زمستانی پافر اردکی مدل Duck",brand:"LsdaDuck",shoeType:"نیم‌بوت و پافر",categoryIds:["cat-casual","cat-boys","cat-girls"],material:"رویه پافر نرم، گارد محافظ پنجه ضدآب و آستر پشمی گرم",description:"بوت سبک و بسیار گرم ویژه کودکان خردسال با محافظ پنجه مقاوم در برابر ضربه و خیس شدن؛ در ۲ رنگ سرمه‌ای و صورتی کالباسی.",usdCost:14.5,allowanceCm:.8,sizeChart:[{size:22,innerLengthCm:13.9},{size:23,innerLengthCm:14.6},{size:24,innerLengthCm:15.2},{size:25,innerLengthCm:15.9},{size:26,innerLengthCm:16.5}],image:"./assets/products/9AB6DB6C-F58A-485F-8A97-4EBF8D8C62BF.jpeg",accentBg:"#F4F6FA",isNew:!1,isBestSeller:!0,colors:[{name:"سرمه‌ای",hex:"#1B3152",code:"NV"},{name:"صورتی کالباسی",hex:"#D9A79F",code:"PK"}],stockProfile:[10,12,11,8,5]},{id:"prd-06",code:"K-501",slug:"smile-teddy-hightop-sneaker",name:"کتانی ساقدار عروسکی تدی مدل Smile",brand:"Pano Kids",shoeType:"کتانی کودک",categoryIds:["cat-sneaker","cat-boys","cat-girls"],material:"چرم نرم سرمه‌ای، پنجه لاستیکی محافظ کرم، بند و چسب تدی",description:"کتانی ساقدار فوق‌العاده محبوب با عروسک تدی روی چسب و محافظ پنجه ضخیم برای محافظت از انگشتان پای کودک.",usdCost:14.8,allowanceCm:.8,sizeChart:n,image:"./assets/products/1FE0CDA7-1E6F-42FC-B9E6-09D12F59903E.jpeg",accentBg:"#F4F6FA",isNew:!0,isBestSeller:!0,colors:[{name:"سرمه‌ای و کرم",hex:"#253752",code:"NV"}],stockProfile:[12,14,10,9,6,4]},{id:"prd-07",code:"P-407",slug:"jeep-black-winter-boot",name:"نیم‌بوت پافر زمستانی مدل Jeep",brand:"Jeep Kids",shoeType:"نیم‌بوت و پافر",categoryIds:["cat-casual","cat-boys"],material:"پافر ضدآب مشکی، زیره کرم آج‌دار با میخ‌های ضدلغزش قرمز و زیپ داخلی",description:"نیم‌بوت تخصصی زمستانی با عایق حرارتی قوی، زیپ بغل برای پوشیدن راحت و چسبندگی عالی روی سطوح لغزنده.",usdCost:16.8,allowanceCm:.9,sizeChart:d,image:"./assets/products/81935D69-B78E-4414-AAEA-75C0D5C2D7D5.jpeg",accentBg:"#F4F6FA",isNew:!1,isBestSeller:!0,colors:[{name:"مشکی زیره کرم",hex:"#202328",code:"BK"}],stockProfile:[7,9,11,8,5,3]},{id:"prd-08",code:"P-408",slug:"fashion-knit-collar-boot",name:"نیم‌بوت لوزی بافت جورابی مدل Fashion",brand:"Fashion Kids",shoeType:"کتانی کودک",categoryIds:["cat-sneaker","cat-casual","cat-girls","cat-boys"],material:"رویه چرم دوخت لوزی سفید، ساق بافت کشی نسکافه‌ای و زیره یک‌تکه نرم",description:"نیم‌بوت بدون بند با ساق بافت کشی گرم که به‌راحتی پوشیده می‌شود و استایل مینیمال و بسیار شیکی به کودک می‌دهد.",usdCost:13.8,allowanceCm:.8,sizeChart:n,image:"./assets/products/A8C1EC1C-ADC5-4425-8B74-C9F2BECAB052.jpeg",accentBg:"#F4F6FA",isNew:!0,isBestSeller:!1,colors:[{name:"سفید و بافت نسکافه‌ای",hex:"#EFECE6",code:"WH"}],stockProfile:[9,11,10,7,6,3]},{id:"prd-09",code:"G-301",slug:"lilac-quilted-bow-flat",name:"کفش مجلسی پاپیون‌دار لوزی یاسی",brand:"LuluFeet",shoeType:"کفش مجلسی",categoryIds:["cat-formal","cat-girls"],material:"چرم لمه‌ای دوخت لوزی یاسی، پاپیون حریر لطیف، بند چسبی و زیره انعطاف‌پذیر",description:"کفش مجلسی بسیار لطیف و سبک دخترانه با رنگ یاسی پاستلی و پاپیون توردار؛ راحت برای مهمانی‌های طولانی بدون خستگی پا.",usdCost:13,allowanceCm:.6,sizeChart:n,image:"./assets/products/0B7F5F67-07A7-4CB3-B1BB-19E58547DD4D.jpeg",accentBg:"#F4F6FA",isNew:!0,isBestSeller:!1,colors:[{name:"یاسی پاستلی",hex:"#D8B7DF",code:"LV"}],stockProfile:[8,10,12,9,5,3]},{id:"prd-10",code:"G-302",slug:"quilted-white-tall-boot",name:"بوت ساق‌بلند مجلسی سگک‌دار سفید",brand:"LuluFeet",shoeType:"پوتین و بوت",categoryIds:["cat-boots","cat-formal","cat-girls"],material:"چرم سفید دوخت برجسته، سگک مچ پا، زیپ بغل و زیره مشکی مقاوم",description:"بوت ساق‌بلند مجلسی بسیار چشم‌نواز دخترانه با دوخت هندسی روی ساق و زیره استاندارد برای مجالس و فصل سرد.",usdCost:19.5,allowanceCm:.9,sizeChart:d,image:"./assets/products/FE9AB18A-C725-46F5-A5FA-00DD95DB174E.jpeg",accentBg:"#F4F6FA",isNew:!0,isBestSeller:!0,colors:[{name:"سفید براق",hex:"#F5F6F8",code:"WH"}],stockProfile:[6,8,10,9,5,2]}],u=[],C=[],w=[];let A=626010010001;for(const i of g){const v=$(i.usdCost,9e4,r);u.push({id:i.id,code:i.code,slug:i.slug,name:i.name,brand:i.brand,shoeType:i.shoeType,categoryIds:i.categoryIds,material:i.material,description:i.description,image:i.image,accentBg:i.accentBg,usdCost:i.usdCost,retailPrice:v.retailPrice,partnerPrice:v.partnerPrice,wholesalePrice:v.wholesalePrice,allowanceCm:i.allowanceCm,sizeChart:i.sizeChart,isNew:i.isNew,isBestSeller:i.isBestSeller,active:!0}),i.colors.forEach((b,I)=>{i.sizeChart.forEach((P,D)=>{const M=`${i.id}-${b.code.toLowerCase()}-${P.size}`,E=`PS-${i.code}-${b.code}-${P.size}`,L=String(A++);C.push({id:M,productId:i.id,colorName:b.name,colorHex:b.hex,size:P.size,innerLengthCm:P.innerLengthCm,sku:E,barcode:L});const j=i.stockProfile[D]??6,ie=Math.max(0,j-I*2),ce=Math.max(0,Math.floor(j*.65)-I);w.push({id:`inv-${M}-br-central`,variantId:M,productId:i.id,branchId:"br-central",quantity:ie,lowStockThreshold:a.lowStockThreshold}),w.push({id:`inv-${M}-br-second`,variantId:M,productId:i.id,branchId:"br-second",quantity:ce,lowStockThreshold:a.lowStockThreshold})})})}const F=[{id:"cust-1",name:"مریم قاسمی",phone:"09123401122",city:"تهران",lastPurchasedSize:28,createdAt:"2026-10-14T10:00:00.000Z"},{id:"cust-2",name:"رضا مرادی",phone:"09124587710",city:"کرج",lastPurchasedSize:27,createdAt:"2026-10-22T14:20:00.000Z"},{id:"cust-3",name:"الهام کریمی",phone:"09127893345",city:"تهران",lastPurchasedSize:26,createdAt:"2026-11-03T09:10:00.000Z"},{id:"cust-4",name:"سارا محمدی",phone:"09196521840",city:"اصفهان",lastPurchasedSize:25,createdAt:"2026-11-18T16:40:00.000Z"},{id:"cust-5",name:"امیرحسین نادری",phone:"09125548901",city:"شیراز",lastPurchasedSize:29,createdAt:"2026-12-01T11:30:00.000Z"}],x=[{id:"wh-1",name:"علی رضایی",businessName:"کفش کودک بهار",phone:"09121048821",city:"تهران",tier:"همکار ویژه",priceLevel:"partner",creditLimit:18e7,currentDebt:6e7,targetAnnualVolume:4e8,achievedVolume:268e6,createdAt:"2026-08-10T08:00:00.000Z"},{id:"wh-2",name:"حسین محمودی",businessName:"گالری کودک ستاره",phone:"09153129044",city:"مشهد",tier:"همکار طلایی",priceLevel:"wholesale",creditLimit:25e7,currentDebt:95e6,targetAnnualVolume:5e8,achievedVolume:39e7,createdAt:"2026-07-05T08:00:00.000Z"},{id:"wh-3",name:"فاطمه احمدی",businessName:"بوتیک نی‌نی‌مد",phone:"09132187765",city:"اصفهان",tier:"همکار نقره‌ای",priceLevel:"partner",creditLimit:12e7,currentDebt:28e6,targetAnnualVolume:25e7,achievedVolume:142e6,createdAt:"2026-09-12T08:00:00.000Z"}],B=Object.fromEntries(u.map(i=>[i.id,i])),y=(i,v)=>C.find(b=>b.productId===i&&b.size===v)||C.find(b=>b.productId===i),l=[{id:"ord-48291",orderNumber:"۴۸۲۹۱",type:"wholesale",channel:"wholesale",customerId:null,wholesaleCustomerId:"wh-1",customerName:"علی رضایی (کفش کودک بهار)",branchId:"br-central",paymentMethod:"credit",status:"delivered",createdAt:"2026-12-08T10:15:00.000Z",items:[{pid:"prd-01",size:28,qty:10,priceKey:"partnerPrice"},{pid:"prd-01",size:29,qty:8,priceKey:"partnerPrice"}]},{id:"ord-48292",orderNumber:"۴۸۲۹۲",type:"retail",channel:"storefront",customerId:"cust-4",wholesaleCustomerId:null,customerName:"سارا محمدی",branchId:"br-second",paymentMethod:"cash_demo",status:"delivered",createdAt:"2026-12-11T15:40:00.000Z",items:[{pid:"prd-08",size:25,qty:1,priceKey:"retailPrice"}]},{id:"ord-48293",orderNumber:"۴۸۲۹۳",type:"wholesale",channel:"wholesale",customerId:null,wholesaleCustomerId:"wh-2",customerName:"حسین محمودی (گالری کودک ستاره)",branchId:"br-central",paymentMethod:"credit",status:"shipped",createdAt:"2026-12-14T11:05:00.000Z",items:[{pid:"prd-03",size:27,qty:12,priceKey:"wholesalePrice"},{pid:"prd-05",size:24,qty:10,priceKey:"wholesalePrice"}]},{id:"ord-48294",orderNumber:"۴۸۲۹۴",type:"retail",channel:"storefront",customerId:"cust-5",wholesaleCustomerId:null,customerName:"امیرحسین نادری",branchId:"br-second",paymentMethod:"cash_demo",status:"delivered",createdAt:"2026-12-16T18:20:00.000Z",items:[{pid:"prd-10",size:29,qty:1,priceKey:"retailPrice"},{pid:"prd-09",size:26,qty:1,priceKey:"retailPrice"}]},{id:"ord-48295",orderNumber:"۴۸۲۹۵",type:"retail",channel:"storefront",customerId:"cust-3",wholesaleCustomerId:null,customerName:"الهام کریمی",branchId:"br-central",paymentMethod:"cash_demo",status:"preparing",createdAt:"2026-12-19T12:10:00.000Z",items:[{pid:"prd-06",size:26,qty:1,priceKey:"retailPrice"},{pid:"prd-04",size:25,qty:1,priceKey:"retailPrice"}]},{id:"ord-48296",orderNumber:"۴۸۲۹۶",type:"retail",channel:"storefront",customerId:"cust-2",wholesaleCustomerId:null,customerName:"رضا مرادی",branchId:"br-second",paymentMethod:"cash_demo",status:"paid",createdAt:"2026-12-21T09:50:00.000Z",items:[{pid:"prd-02",size:27,qty:1,priceKey:"retailPrice"}]},{id:"ord-48297",orderNumber:"۴۸۲۹۷",type:"retail",channel:"storefront",customerId:"cust-1",wholesaleCustomerId:null,customerName:"مریم قاسمی",branchId:"br-central",paymentMethod:"cash_demo",status:"shipped",createdAt:"2026-12-23T14:25:00.000Z",items:[{pid:"prd-01",size:28,qty:1,priceKey:"retailPrice"}]},{id:"ord-48298",orderNumber:"۴۸۲۹۸",type:"wholesale",channel:"wholesale",customerId:null,wholesaleCustomerId:"wh-1",customerName:"علی رضایی (کفش کودک بهار)",branchId:"br-central",paymentMethod:"credit",status:"preparing",createdAt:"2026-12-24T11:30:00.000Z",items:[{pid:"prd-07",size:28,qty:6,priceKey:"partnerPrice"},{pid:"prd-07",size:29,qty:6,priceKey:"partnerPrice"}]}],p=[],m=[],f=[];for(const i of l){let v=0,b=0;i.items.forEach((I,P)=>{const D=B[I.pid],M=y(I.pid,I.size),E=D[I.priceKey],L=E*I.qty;v+=L,b+=I.qty,m.push({id:`oi-${i.id}-${P+1}`,orderId:i.id,productId:D.id,variantId:M.id,productName:D.name,colorName:M.colorName,size:M.size,sku:M.sku,quantity:I.qty,unitPrice:E,lineTotal:L}),f.push({id:`invtx-${i.id}-${P+1}`,variantId:M.id,productId:D.id,branchId:i.branchId,type:i.type==="wholesale"?"sale_wholesale":"sale_retail",delta:-I.qty,referenceId:i.id,note:`ثبت سفارش #${i.orderNumber}`,createdAt:i.createdAt})}),p.push({id:i.id,orderNumber:i.orderNumber,type:i.type,channel:i.channel,customerId:i.customerId,wholesaleCustomerId:i.wholesaleCustomerId,customerName:i.customerName,branchId:i.branchId,paymentMethod:i.paymentMethod,status:i.status,totalAmount:v,totalPairs:b,createdAt:i.createdAt,statusHistory:[{status:"pending",at:i.createdAt,note:"ثبت اولیه سفارش آزمایشی"},...i.status!=="pending"?[{status:i.status,at:i.createdAt,note:"به‌روزرسانی وضعیت آزمایشی"}]:[]]})}return{settings:a,categories:s,branches:o,products:u,productVariants:C,inventory:w,exchangeRates:t,pricingRules:r,customers:F,wholesaleCustomers:x,orders:p,orderItems:m,creditTransactions:[{id:"crtx-1",wholesaleCustomerId:"wh-1",type:"order_debit",amount:85e6,balanceAfter:85e6,referenceId:"ord-48291",note:"سفارش اعتباری عمده #۴۸۲۹۱",createdAt:"2026-12-08T10:15:00.000Z"},{id:"crtx-2",wholesaleCustomerId:"wh-1",type:"settlement",amount:-25e6,balanceAfter:6e7,referenceId:"settle-101",note:"تسویه آزمایشی بخشی از بدهی همکار",createdAt:"2026-12-18T13:00:00.000Z"},{id:"crtx-3",wholesaleCustomerId:"wh-2",type:"order_debit",amount:95e6,balanceAfter:95e6,referenceId:"ord-48293",note:"سفارش اعتباری عمده #۴۸۲۹۳",createdAt:"2026-12-14T11:05:00.000Z"},{id:"crtx-4",wholesaleCustomerId:"wh-3",type:"order_debit",amount:28e6,balanceAfter:28e6,referenceId:"ord-init-3",note:"مانده اولیه اعتباری دوره قبل (آزمایشی)",createdAt:"2026-12-02T09:00:00.000Z"}],inventoryTransactions:f,mediaOverrides:{products:{},categories:{},heroModelUrl:""},cart:[],lastUpdatedAt:new Date().toISOString()}}const q="panoshoe_demo_state_v1",pe="panoshoe_demo_sync_v1";function me(e){return typeof structuredClone=="function"?structuredClone(e):JSON.parse(JSON.stringify(e))}function ge(e){return e&&typeof e=="object"&&e.settings&&e.settings.schemaVersion===K&&Array.isArray(e.products)&&Array.isArray(e.productVariants)&&Array.isArray(e.inventory)&&Array.isArray(e.orders)&&Array.isArray(e.orderItems)&&Array.isArray(e.wholesaleCustomers)}class ye{constructor(){this.listeners=new Set,this.channel=null,this.state=this.loadFromStorage(),this.initCrossTabSync()}loadFromStorage(){try{const t=window.localStorage.getItem(q);if(t){const a=JSON.parse(t);if(ge(a))return!a.mediaOverrides||typeof a.mediaOverrides!="object"?a.mediaOverrides={products:{},categories:{},heroModelUrl:""}:(a.mediaOverrides.products=a.mediaOverrides.products||{},a.mediaOverrides.categories=a.mediaOverrides.categories||{},a.mediaOverrides.heroModelUrl=a.mediaOverrides.heroModelUrl||""),a}}catch(t){console.warn("[DemoStore] خطا در خواندن LocalStorage؛ بازگشت به داده‌های پایه:",t)}const r=V();return this.saveToStorage(r),r}saveToStorage(r){try{window.localStorage.setItem(q,JSON.stringify(r))}catch(t){console.error("[DemoStore] خطا در ذخیره LocalStorage:",t)}}initCrossTabSync(){if(!(typeof window>"u")){if("BroadcastChannel"in window)try{this.channel=new BroadcastChannel(pe),this.channel.onmessage=r=>{var t;((t=r==null?void 0:r.data)==null?void 0:t.type)==="STATE_UPDATED"&&this.reloadFromStorage("broadcast")}}catch{this.channel=null}window.addEventListener("storage",r=>{r.key===q&&r.newValue&&this.reloadFromStorage("storage_event")})}}reloadFromStorage(r="external"){const t=this.loadFromStorage();this.state=t,this.notify({source:r})}getState(){return this.state}update(r,t={}){const a=me(this.state),o=r(a);if(a.lastUpdatedAt=new Date().toISOString(),this.state=a,this.saveToStorage(a),this.channel)try{this.channel.postMessage({type:"STATE_UPDATED",at:a.lastUpdatedAt,action:t.action||"update"})}catch{}return this.notify({source:"local",...t}),o}reset(){const r=V();if(this.state=r,this.saveToStorage(r),this.channel)try{this.channel.postMessage({type:"STATE_UPDATED",at:r.lastUpdatedAt,action:"reset"})}catch{}return this.notify({source:"reset",action:"reset"}),r}subscribe(r){return this.listeners.add(r),()=>this.listeners.delete(r)}notify(r){for(const t of this.listeners)try{t(this.state,r)}catch(a){console.error("[DemoStore] خطا در listener:",a)}}}const jt=new ye;/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=([e,r,t])=>{const a=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(r).forEach(o=>{a.setAttribute(o,String(r[o]))}),t!=null&&t.length&&t.forEach(o=>{const s=W(o);a.appendChild(s)}),a},fe=(e,r={})=>{const a={...J,...r};return W(["svg",a,e])};/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=e=>Array.from(e.attributes).reduce((r,t)=>(r[t.name]=t.value,r),{}),Ce=e=>typeof e=="string"?e:!e||!e.class?"":e.class&&typeof e.class=="string"?e.class.split(" "):e.class&&Array.isArray(e.class)?e.class:"",we=e=>e.flatMap(Ce).map(t=>t.trim()).filter(Boolean).filter((t,a,o)=>o.indexOf(t)===a).join(" "),Ae=e=>e.replace(/(\w)(\w*)(_|-|\s*)/g,(r,t,a)=>t.toUpperCase()+a.toLowerCase()),U=(e,{nameAttr:r,icons:t,attrs:a})=>{var u;const o=e.getAttribute(r);if(o==null)return;const s=Ae(o),n=t[s];if(!n)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);const c=be(e),d={...J,"data-lucide":o,...a,...c},h=we(["lucide",`lucide-${o}`,c,a]);h&&Object.assign(d,{class:h});const g=fe(n,d);return(u=e.parentNode)==null?void 0:u.replaceChild(g,e)};/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Me=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ne=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Se=[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"}],["path",{d:"M10 6h4"}],["path",{d:"M10 10h4"}],["path",{d:"M10 14h4"}],["path",{d:"M10 18h4"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pe=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const De=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ke=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Te=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee=[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ze=[["line",{x1:"12",x2:"12",y1:"2",y2:"22"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _e=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oe=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qe=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Re=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $e=[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const He=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ve=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ue=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ze=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ke=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const We=[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}],["polyline",{points:"16 17 21 12 16 7"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ge=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qe=[["line",{x1:"4",x2:"20",y1:"12",y2:"12"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xe=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"}],["path",{d:"M12 22V12"}],["polyline",{points:"3.29 7 12 12 20.71 7"}],["path",{d:"m7.5 4.27 9 5.15"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const et=[["path",{d:"M12 20h9"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ot=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st=[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const it=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt=[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"}],["path",{d:"M3 6h18"}],["path",{d:"M16 10a4 4 0 0 1-8 0"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ut=[["circle",{cx:"8",cy:"21",r:"1"}],["circle",{cx:"19",cy:"21",r:"1"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ht=[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pt=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mt=[["path",{d:"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"}],["path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"}],["path",{d:"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"}],["path",{d:"M2 7h20"}],["path",{d:"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yt=[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17"}],["polyline",{points:"16 7 22 7 22 13"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ft=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"}],["path",{d:"M15 18H9"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"}],["circle",{cx:"17",cy:"18",r:"2"}],["circle",{cx:"7",cy:"18",r:"2"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"17 8 12 3 7 8"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wt=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["polyline",{points:"16 11 18 13 22 9"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const At=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const It=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mt=({icons:e={},nameAttr:r="data-lucide",attrs:t={}}={})=>{if(!Object.values(e).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");const a=document.querySelectorAll(`[${r}]`);if(Array.from(a).forEach(o=>U(o,{nameAttr:r,icons:e,attrs:t})),r==="data-lucide"){const o=document.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(s=>U(s,{nameAttr:"icon-name",icons:e,attrs:t})))}},Ft={ArrowLeft:ve,ArrowRight:Ie,BadgeCheck:Me,BarChart3:Be,Bell:Fe,Box:xe,Boxes:Ne,Building2:Se,Check:De,CheckCircle2:Te,ChevronLeft:ke,Clock:Ee,CreditCard:Le,DollarSign:ze,Download:_e,Edit3:et,Eye:Oe,FileText:qe,Filter:Re,Headphones:$e,Heart:He,Home:je,Image:Ve,Info:Ue,Layers:Ze,LayoutDashboard:Ke,Lock:Je,LogOut:We,MapPin:Ge,Menu:Qe,Minus:Ye,Package:Xe,Phone:tt,PieChart:Pe,Plus:rt,RefreshCw:at,RotateCcw:nt,Ruler:ot,Search:st,Settings:it,Shield:dt,ShieldCheck:ct,ShoppingBag:lt,ShoppingCart:ut,SlidersHorizontal:ht,Sparkles:pt,Store:mt,Trash2:gt,TrendingUp:yt,Truck:bt,Upload:Ct,UserCheck:wt,Users:At,Wallet:vt,X:It,AlertTriangle:ft};function _(e,r=""){return`<i data-lucide="${e}" class="icon ${r}" aria-hidden="true"></i>`}function G(e=document){Mt({icons:Ft,attrs:{"stroke-width":2},nameAttr:"data-lucide"})}function Vt(e,{variant:r="default",duration:t=3600}={}){const a=document.getElementById("toast-root");if(!a)return;const o=r==="success"?"check-circle-2":r==="danger"||r==="warning"?"alert-triangle":"info",s=document.createElement("div");s.className=`toast ${r!=="default"?`toast--${r}`:""}`,s.setAttribute("role","status"),s.innerHTML=`
    ${_(o)}
    <span>${z(e)}</span>
  `,a.appendChild(s),G(s),window.setTimeout(()=>{s.style.opacity="0",s.style.transform="translateY(8px)",s.style.transition="opacity 180ms ease, transform 180ms ease",window.setTimeout(()=>s.remove(),200)},t)}function xt({title:e,bodyHtml:r,footerHtml:t="",onMount:a=null}){var c;const o=document.getElementById("modal-root");if(!o)return()=>{};const s=()=>{o.innerHTML="",document.removeEventListener("keydown",n)},n=d=>{d.key==="Escape"&&s()};return o.innerHTML=`
    <div class="modal-backdrop" data-modal-backdrop>
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
        <div class="modal-header">
          <h3 id="modal-heading" class="modal-title">${z(e)}</h3>
          <button type="button" class="btn btn-ghost btn-sm" data-modal-close aria-label="بستن پنجره">
            ${_("x")}
          </button>
        </div>
        <div class="modal-body">${r}</div>
        ${t?`<div class="modal-footer">${t}</div>`:""}
      </div>
    </div>
  `,G(o),document.addEventListener("keydown",n),(c=o.querySelector("[data-modal-backdrop]"))==null||c.addEventListener("click",d=>{d.target.hasAttribute("data-modal-backdrop")&&s()}),o.querySelectorAll("[data-modal-close]").forEach(d=>{d.addEventListener("click",s)}),typeof a=="function"&&a(o,s),s}function Ut(e){xt({title:"بازنشانی کامل داده‌های دمو",bodyHtml:`
      <p style="color: var(--color-text-secondary); font-size: var(--text-sm); margin-bottom: var(--space-3);">
        با تأیید این عملیات، تمام تغییرات آزمایشی شما (سفارش‌های ثبت‌شده، تغییرات نرخ ارز، موجودی شعب، بدهی همکاران و سبد خرید) به وضعیت اولیه بازمی‌گردد.
      </p>
      <div class="badge badge-warning">
        ${_("alert-triangle","icon-sm")}
        <span>داده‌های دمو صرفاً در مرورگر فعلی ذخیره می‌شوند.</span>
      </div>
    `,footerHtml:`
      <button type="button" class="btn btn-secondary btn-sm" data-modal-close>انصراف</button>
      <button type="button" class="btn btn-danger-soft btn-sm" data-confirm-reset>
        ${_("refresh-cw","icon-sm")}
        <span>بازنشانی کامل دمو</span>
      </button>
    `,onMount:(r,t)=>{var a;(a=r.querySelector("[data-confirm-reset]"))==null||a.addEventListener("click",()=>{e(),t()})}})}function Zt({dark:e=!1,subtitle:r=k.brandSubtitle}={}){return`
    <span class="brand-lockup" style="display:inline-flex;align-items:center;gap:0.6rem;color:${e?"#FFFFFF":"var(--color-navy-deep)"};">
      <span style="display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:12px;background:${e?"rgba(255,255,255,0.12)":"var(--color-navy-deep)"};color:${e?"#FF6B3D":"#FFFFFF"};">
        ${de("brand-logo-svg")}
      </span>
      <span style="display:flex;flex-direction:column;line-height:1.15;">
        <strong style="font-size:0.98rem;font-weight:800;letter-spacing:0.02em;">${z(k.brandNameEn)}</strong>
        <small style="font-size:0.7rem;opacity:${e?"0.8":"0.72"};font-weight:600;">${z(r)}</small>
      </span>
    </span>
  `}function Kt(e,r,t){const a=e.inventory.find(o=>o.variantId===r&&o.branchId===t);return a?a.quantity:0}function Jt(e,r,t=null){return e.inventory.filter(a=>a.productId===r&&(t?a.branchId===t:!0)).reduce((a,o)=>a+o.quantity,0)}function Wt(e){return e.inventory.reduce((r,t)=>r+t.quantity,0)}function Gt(e,r=null){const t=r??e.settings.lowStockThreshold??6,a=Object.fromEntries(e.products.map(n=>[n.id,n])),o=Object.fromEntries(e.branches.map(n=>[n.id,n])),s=Object.fromEntries(e.productVariants.map(n=>[n.id,n]));return e.inventory.filter(n=>n.quantity<=t).map(n=>{const c=a[n.productId],d=s[n.variantId],h=o[n.branchId];return{inventoryId:n.id,productId:n.productId,variantId:n.variantId,branchId:n.branchId,productName:(c==null?void 0:c.name)||"—",productCode:(c==null?void 0:c.code)||"—",productImage:(c==null?void 0:c.image)||"",colorName:(d==null?void 0:d.colorName)||"—",size:(d==null?void 0:d.size)||"—",sku:(d==null?void 0:d.sku)||"—",branchName:(h==null?void 0:h.name)||"—",quantity:n.quantity,isOutOfStock:n.quantity===0}}).sort((n,c)=>n.quantity-c.quantity)}function Qt(e,{variantId:r,branchId:t,newQuantity:a=null,delta:o=null,note:s="اصلاح دستی موجودی"}){return e.update(n=>{const c=n.inventory.find(g=>g.variantId===r&&g.branchId===t);if(!c)return{ok:!1,error:"رکورد موجودی برای این تنوع و شعبه یافت نشد."};const d=a!==null?Number(a):c.quantity+Number(o||0);if(!Number.isInteger(d)||d<0)return{ok:!1,error:"موجودی نمی‌تواند منفی یا غیرصحیح باشد."};const h=d-c.quantity;return h===0?{ok:!0,quantity:c.quantity,unchanged:!0}:(c.quantity=d,n.inventoryTransactions.unshift({id:N("invtx"),variantId:c.variantId,productId:c.productId,branchId:c.branchId,type:h>0?"restock":"manual_adjust",delta:h,referenceId:null,note:s,createdAt:new Date().toISOString()}),{ok:!0,quantity:c.quantity,delta:h})},{action:"inventory_adjusted"})}function Nt(e){if(!e)return{creditLimit:0,currentDebt:0,remainingCredit:0,usagePercent:0};const r=Math.max(0,Number(e.creditLimit)||0),t=Math.max(0,Number(e.currentDebt)||0),a=Math.max(0,r-t),o=r>0?Math.min(100,Math.round(t/r*100)):0;return{creditLimit:r,currentDebt:t,remainingCredit:a,usagePercent:o}}function St(e,r){const t=Nt(e),a=Number(r)||0;return a<=0?{allowed:!1,error:"مبلغ سفارش باید بیشتر از صفر باشد.",summary:t}:a>t.remainingCredit?{allowed:!1,error:"مبلغ سفارش از اعتبار باقی‌مانده همکار بیشتر است و ثبت سفارش اعتباری مجاز نیست.",summary:t}:{allowed:!0,summary:t}}function Yt(e,{partnerId:r,amount:t,note:a=""}){const o=Math.round(Number(t));return!Number.isFinite(o)||o<=0?{ok:!1,error:"مبلغ تسویه باید عددی بزرگ‌تر از صفر باشد."}:e.update(s=>{const n=s.wholesaleCustomers.find(d=>d.id===r);if(!n)return{ok:!1,error:"همکار مورد نظر یافت نشد."};if(n.currentDebt<=0)return{ok:!1,error:"این همکار در حال حاضر بدهی فعالی ندارد."};if(o>n.currentDebt)return{ok:!1,error:"مبلغ تسویه نمی‌تواند از بدهی فعلی همکار بیشتر باشد."};n.currentDebt-=o;const c=new Date().toISOString();return s.creditTransactions.unshift({id:N("crtx"),wholesaleCustomerId:n.id,type:"settlement",amount:-o,balanceAfter:n.currentDebt,referenceId:N("settle"),note:(a==null?void 0:a.trim())||"ثبت تسویه آزمایشی توسط مدیر",createdAt:c}),{ok:!0,partnerId:n.id,settledAmount:o,newDebt:n.currentDebt,remainingCredit:Math.max(0,n.creditLimit-n.currentDebt)}},{action:"partner_settlement"})}const Z=Object.freeze({pending:{label:"در انتظار تأیید",badge:"badge-neutral"},paid:{label:"پرداخت‌شده (آزمایشی)",badge:"badge-success"},preparing:{label:"در حال آماده‌سازی",badge:"badge-warning"},shipped:{label:"در حال ارسال",badge:"badge-info"},delivered:{label:"تحویل‌شده",badge:"badge-sage"},cancelled:{label:"لغوشده",badge:"badge-danger"}});function Q(e){return e.reduce((a,o)=>{const s=String(o.id||"").replace(/\D/g,""),n=Number(s);return Number.isFinite(n)&&n>a?n:a},48298)+1}function Xt(e,{customerName:r,customerPhone:t,customerCity:a="تهران",items:o,branchId:s=null}){return!Array.isArray(o)||o.length===0?{ok:!1,error:"سبد خرید خالی است."}:e.update(n=>{const c=s||n.settings.defaultStoreBranchId||"br-central",d=Object.fromEntries(n.products.map(l=>[l.id,l])),h=Object.fromEntries(n.productVariants.map(l=>[l.id,l]));for(const l of o){const p=Number(l.quantity);if(!Number.isInteger(p)||p<=0)return{ok:!1,error:"تعداد سفارش هر کالا باید عدد صحیح مثبت باشد."};const m=n.inventory.find(f=>f.variantId===l.variantId&&f.branchId===c);if(!m||m.quantity<p){const f=h[l.variantId];return{ok:!1,error:`موجودی شعبه برای ${(f==null?void 0:f.sku)||l.variantId} کافی نیست.`}}}let g=n.customers.find(l=>l.phone===t);const u=h[o[0].variantId];g?(g.name=r.trim()||g.name,u!=null&&u.size&&(g.lastPurchasedSize=u.size)):(g={id:N("cust"),name:r.trim(),phone:t.trim(),city:a.trim()||"تهران",lastPurchasedSize:(u==null?void 0:u.size)??null,createdAt:new Date().toISOString()},n.customers.unshift(g));const C=Q(n.orders),w=`ord-${C}`,A=T(C),F=new Date().toISOString();let x=0,B=0;for(const l of o){const p=Number(l.quantity),m=h[l.variantId],f=d[m.productId],S=n.inventory.find(b=>b.variantId===m.id&&b.branchId===c);S.quantity-=p;const i=f.retailPrice,v=i*p;x+=v,B+=p,n.orderItems.push({id:N("oi"),orderId:w,productId:f.id,variantId:m.id,productName:f.name,colorName:m.colorName,size:m.size,sku:m.sku,quantity:p,unitPrice:i,lineTotal:v}),n.inventoryTransactions.unshift({id:N("invtx"),variantId:m.id,productId:f.id,branchId:c,type:"sale_retail",delta:-p,referenceId:w,note:`فروش اینترنتی آزمایشی #${A}`,createdAt:F})}const y={id:w,orderNumber:A,type:"retail",channel:"storefront",customerId:g.id,wholesaleCustomerId:null,customerName:g.name,branchId:c,paymentMethod:"cash_demo",status:"paid",totalAmount:x,totalPairs:B,createdAt:F,statusHistory:[{status:"pending",at:F,note:"ثبت سفارش در فروشگاه اینترنتی (آزمایشی)"},{status:"paid",at:F,note:"تأیید پرداخت آزمایشی (بدون درگاه واقعی)"}]};return n.orders.unshift(y),n.cart=[],{ok:!0,order:y}},{action:"retail_order_placed"})}function er(e,{partnerId:r,items:t,paymentMethod:a="credit",branchId:o=null}){return!Array.isArray(t)||t.length===0?{ok:!1,error:"هیچ تعدادی در جدول سفارش گروهی انتخاب نشده است."}:e.update(s=>{const n=s.wholesaleCustomers.find(y=>y.id===r);if(!n)return{ok:!1,error:"حساب همکار انتخاب‌شده معتبر نیست."};const c=o||s.settings.defaultWholesaleBranchId||"br-central",d=Object.fromEntries(s.products.map(y=>[y.id,y])),h=Object.fromEntries(s.productVariants.map(y=>[y.id,y])),g=n.priceLevel==="wholesale"?"wholesalePrice":"partnerPrice";let u=0,C=0;for(const y of t){const l=Number(y.quantity);if(!Number.isInteger(l)||l<=0)return{ok:!1,error:"تعداد انتخاب‌شده باید عدد صحیح مثبت باشد."};const p=h[y.variantId];if(!p)return{ok:!1,error:"تنوع محصول نامعتبر است."};const m=s.inventory.find(S=>S.variantId===p.id&&S.branchId===c);if(!m||m.quantity<l)return{ok:!1,error:`موجودی شعبه برای ${p.sku} (${(m==null?void 0:m.quantity)??0} جفت) کمتر از تعداد درخواستی است.`};const f=d[p.productId];u+=f[g]*l,C+=l}if(a==="credit"){const y=St(n,u);if(!y.allowed)return{ok:!1,error:y.error}}const w=Q(s.orders),A=`ord-${w}`,F=T(w),x=new Date().toISOString();for(const y of t){const l=Number(y.quantity),p=h[y.variantId],m=d[p.productId],f=s.inventory.find(i=>i.variantId===p.id&&i.branchId===c);f.quantity-=l;const S=m[g];s.orderItems.push({id:N("oi"),orderId:A,productId:m.id,variantId:p.id,productName:m.name,colorName:p.colorName,size:p.size,sku:p.sku,quantity:l,unitPrice:S,lineTotal:S*l}),s.inventoryTransactions.unshift({id:N("invtx"),variantId:p.id,productId:m.id,branchId:c,type:"sale_wholesale",delta:-l,referenceId:A,note:`سفارش عمده همکار #${F}`,createdAt:x})}a==="credit"&&(n.currentDebt+=u,s.creditTransactions.unshift({id:N("crtx"),wholesaleCustomerId:n.id,type:"order_debit",amount:u,balanceAfter:n.currentDebt,referenceId:A,note:`سفارش عمده اعتباری #${F}`,createdAt:x})),n.achievedVolume=(n.achievedVolume||0)+u;const B={id:A,orderNumber:F,type:"wholesale",channel:"wholesale",customerId:null,wholesaleCustomerId:n.id,customerName:`${n.name} (${n.businessName})`,branchId:c,paymentMethod:a,status:a==="credit"?"preparing":"paid",totalAmount:u,totalPairs:C,createdAt:x,statusHistory:[{status:"pending",at:x,note:a==="credit"?"ثبت سفارش گروهی اعتباری در پنل همکاران":"ثبت سفارش گروهی نقدی (آزمایشی) در پنل همکاران"},{status:a==="credit"?"preparing":"paid",at:x,note:a==="credit"?"تأیید سقف اعتبار و ارسال به واحد آماده‌سازی":"تأیید پرداخت نقدی آزمایشی"}]};return s.orders.unshift(B),{ok:!0,order:B}},{action:"wholesale_order_placed"})}function tr(e,{orderId:r,newStatus:t,note:a=""}){return Z[t]?e.update(o=>{const s=o.orders.find(n=>n.id===r);return s?(s.status=t,s.statusHistory.push({status:t,at:new Date().toISOString(),note:(a==null?void 0:a.trim())||`تغییر وضعیت به «${Z[t].label}»`}),{ok:!0,order:s}):{ok:!1,error:"سفارش مورد نظر یافت نشد."}},{action:"order_status_updated"}):{ok:!1,error:"وضعیت انتخاب‌شده نامعتبر است."}}const H=""+new URL("min-black-BrZznzXK.png",import.meta.url).href,Bt=""+new URL("713964E4-1D9C-4C85-8424-0FF6D1E7273A-Bo1OS_OJ.jpeg",import.meta.url).href,Pt=""+new URL("F6DEA5CB-B36D-4FF1-982C-0A41DDAD6ECF-Ddi7mrJg.jpeg",import.meta.url).href,Dt=""+new URL("04749FB7-CFC6-4F31-8B9F-C952F6FE9D0D-B-dciczo.jpeg",import.meta.url).href,Y=""+new URL("miu-black-DUHRJU3D.png",import.meta.url).href,X=""+new URL("1DCF8EAE-A613-48DC-9B52-8BF2051CF5DA-BVekPQh5.jpeg",import.meta.url).href,kt=""+new URL("D906C549-A6EB-484C-8B3C-33B39C3BC3D0-vea5Jpyu.jpeg",import.meta.url).href,Tt=""+new URL("3A030390-ED76-4711-8277-C077BB5C8B5C-CJBG1C7V.jpeg",import.meta.url).href,ee=""+new URL("north-cream-B9c0F04Q.png",import.meta.url).href,te=""+new URL("9AB6DB6C-F58A-485F-8A97-4EBF8D8C62BF-CdTcocfy.jpeg",import.meta.url).href,Et=""+new URL("3895AF62-797F-4355-BE65-F5F6888E76BC-DQa-tz3R.jpeg",import.meta.url).href,re=""+new URL("1FE0CDA7-1E6F-42FC-B9E6-09D12F59903E-DrULpLP1.jpeg",import.meta.url).href,ae=""+new URL("81935D69-B78E-4414-AAEA-75C0D5C2D7D5-CTrxbCDj.jpeg",import.meta.url).href,ne=""+new URL("A8C1EC1C-ADC5-4425-8B74-C9F2BECAB052-BMzRRvUP.jpeg",import.meta.url).href,oe=""+new URL("0B7F5F67-07A7-4CB3-B1BB-19E58547DD4D-Cwr9D-wf.jpeg",import.meta.url).href,se=""+new URL("tall-white-boot-B9Lus4YZ.png",import.meta.url).href,Lt={"prd-01":H,"prd-02":Y,"prd-03":X,"prd-04":ee,"prd-05":te,"prd-06":re,"prd-07":ae,"prd-08":ne,"prd-09":oe,"prd-10":se},R={"prd-01":{مشکی:H,"نسکافه‌ای کاراملی":Bt,"سفید استخوانی":Pt},"prd-02":{مشکی:Y,"کرم شیری":Dt},"prd-03":{"مشکی زیره سفید":X,"بژ استخوانی":kt},"prd-04":{"سفید کرمی":ee,مشکی:Tt},"prd-05":{سرمه‌ای:te,"صورتی کالباسی":Et},"prd-06":{"سرمه‌ای و کرم":re},"prd-07":{"مشکی زیره کرم":ae},"prd-08":{"سفید و بافت نسکافه‌ای":ne},"prd-09":{"یاسی پاستلی":oe},"prd-10":{"سفید براق":se}};function zt(e,r=null){var t;return r&&((t=R[e])!=null&&t[r])?R[e][r]:Lt[e]||H}function _t(e,r=null,t=null){var o,s;const a=(s=(o=r==null?void 0:r.mediaOverrides)==null?void 0:o.products)==null?void 0:s[e];return a&&typeof a=="string"&&a.trim()?a.trim():zt(e,t)}function rr(e,r=null){var s,n;const t=(n=(s=r==null?void 0:r.mediaOverrides)==null?void 0:s.products)==null?void 0:n[e];if(t&&typeof t=="string"&&t.trim())return[];const a=R[e];if(!a)return[];const o=Object.entries(a).map(([c,d])=>({colorName:c,src:d}));return o.length>1?o:[]}function ar(e){return(r,t=null)=>_t(r,e,t)}function nr(e,r){var t,a;return!!((a=(t=r==null?void 0:r.mediaOverrides)==null?void 0:t.products)!=null&&a[e])}export{Kt as A,Ot as B,k as C,rr as D,Xt as E,er as F,Z as O,Gt as a,Rt as b,he as c,qt as d,z as e,ue as f,Wt as g,Jt as h,_ as i,nr as j,Nt as k,ar as l,G as m,Vt as n,Ht as o,$t as p,Qt as q,Zt as r,jt as s,T as t,tr as u,Ut as v,xt as w,Yt as x,N as y,$ as z};
