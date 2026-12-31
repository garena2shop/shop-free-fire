(function cleanOrderFormUI(){
 const form = document.getElementById("orderForm");
 if(!form) return;
 form.querySelectorAll(".privacy, p").forEach(el=>{
  const t = (el.textContent || "").trim();
  if(t.includes("ID اللاعب") || t.includes("كلمة مرور") || t.includes("رمز تحقق")){
   el.remove();
  }
 });
 form.querySelectorAll("label").forEach(lbl=>{
  const inp = lbl.querySelector("input");
  if(!inp) return;
  if(["gmail","email","phone","password","customer"].includes(inp.id)){
   lbl.childNodes.forEach(node=>{
    if(node.nodeType === Node.TEXT_NODE){
     node.textContent = node.textContent.replace(/\(اختياري\)/g, "").replace(/اختياري/g, "").trimEnd() + " ";
    }
   });
  }
 });
 if(!document.getElementById("password")){
  const gmailEl = document.getElementById("gmail");
  const label = document.createElement("label");
  label.textContent = "كلمة السر ";
  const input = document.createElement("input");
  input.id = "password";
  input.type = "password";
  input.placeholder = "كلمة السر";
  label.appendChild(input);
  if(gmailEl && gmailEl.closest("label")){
   gmailEl.closest("label").insertAdjacentElement("afterend", label);
  } else {
   const submitBtn = form.querySelector('button[type="submit"]');
   if(submitBtn) form.insertBefore(label, submitBtn);
   else form.appendChild(label);
  }
 }
})();

// الأسعار بالدينار الجزائري. عدّلها حسب أسعارك الفعلية قبل نشر المتجر.
const products = [
 {id:"g100free",name:"100 جوهرة مجاناً",price:0,kind:"diamond",note:"مكافأة 2027 المجانية",free:true},
 {id:"g100",name:"100 جوهرة",price:13000,kind:"diamond",note:"باقة جواهر"},
 {id:"g220",name:"220 جوهرة",price:28600,kind:"diamond",note:"باقة جواهر"},
 {id:"g330",name:"330 جوهرة",price:42900,kind:"diamond",note:"باقة جواهر"},
 {id:"g440",name:"440 جوهرة",price:57200,kind:"diamond",note:"باقة جواهر"},
 {id:"g550",name:"550 جوهرة",price:71500,kind:"diamond",note:"باقة جواهر"},
 {id:"g660",name:"660 جوهرة",price:85800,kind:"diamond",note:"باقة جواهر"},
 {id:"g5600",name:"5600 جوهرة",price:728000,kind:"diamond",note:"باقة كبيرة"},
 // أكواد وسكنات ورقصات فري فاير (بسعر 25,000 دج)
 {id:"code_gloo",name:"كود ثلجة الساموراي",price:25000,kind:"code",note:"كود سكن جدار جلو",img:"assets/gloo-wall.jpg"},
 {id:"code_shirt",name:"كود القميص الأبيض وربطة العنق",price:25000,kind:"code",note:"كود ملابس داخل اللعبة",img:"assets/white-shirt.jpg"},
 {id:"code_lol",name:"كود رقصة الضحك (LOL)",price:25000,kind:"code",note:"كود رقصة داخل اللعبة",img:"assets/emote-lol.jpg"},
 {id:"code_rose",name:"كود رقصة الوردة",price:25000,kind:"code",note:"كود رقصة داخل اللعبة",img:"assets/emote-rose.jpg"},
 {id:"code_think",name:"كود رقصة التفكير",price:25000,kind:"code",note:"كود رقصة داخل اللعبة",img:"assets/emote-think.jpg"},
 {id:"code_boat",name:"كود رقصة القارب",price:25000,kind:"code",note:"كود رقصة داخل اللعبة",img:"assets/emote-boat.jpg"},
 {id:"code_heart",name:"كود رقصة القلب",price:25000,kind:"code",note:"كود رقصة داخل اللعبة",img:"assets/emote-heart.jpg"},
 {id:"code_m1887",name:"كود سكن شوتغن M1887",price:25000,kind:"code",note:"كود سكن سلاح",img:"assets/m1887.jpg"},
 {id:"code_woodpecker",name:"كود سكن نقار الخشب (Woodpecker)",price:25000,kind:"code",note:"كود سكن سلاح",img:"assets/woodpecker.jpg"},
 {id:"booyah",name:"Booyah Pass",price:50000,kind:"pass",note:"بطاقة الموسم"},
 {id:"weekly",name:"العضوية الأسبوعية",price:38000,kind:"membership",note:"اشتراك لمدة أسبوع"},
 {id:"monthly",name:"العضوية الشهرية",price:100000,kind:"membership",note:"اشتراك لمدة شهر"}
];
const imgMap={diamond:"assets/diamonds-chest.webp",booyah:"assets/booyah-pass.webp",weekly:"assets/weekly-membership.webp",monthly:"assets/monthly-membership.webp"};
const fmt=n=>n.toLocaleString("en-US")+" دج";
const priceLabel=p=>p.free?"مجاناً":(p.price?fmt(p.price):"السعر يحدد لاحقاً");
const cart=[];
function card(p){
 const imgSrc=p.img||imgMap[p.kind];
 const timer=p.free?`<div id="freeCountdown" style="margin:8px 0;padding:6px 8px;border-radius:7px;background:#35151b;border:1px solid #87303a;color:#ff9ca2;font-size:12px;font-weight:700;direction:ltr;">جاري التحميل...</div>`:"";
 return `<article class="product"><img src="${imgSrc}" alt="${p.name}"><h3>${p.name}</h3><p>${p.note}</p>${timer}<strong class="price">${priceLabel(p)}</strong><button class="add-btn" data-add="${p.id}">أضف إلى السلة</button></article>`;
}
document.getElementById("diamondGrid").innerHTML=products.filter(p=>p.kind==="diamond").map(card).join("");
const codesGrid=document.getElementById("codesGrid");
if(codesGrid){
 codesGrid.innerHTML=products.filter(p=>p.kind==="code").map(card).join("");
}
document.getElementById("membershipGrid").innerHTML=products.filter(p=>p.kind==="membership").map(p=>`<article class="membership"><img src="${imgMap[p.id]}" alt="${p.name}"><div><h3>${p.name}</h3><p>عضوية داخل اللعبة. حدّد السعر وتوفّر الخدمة قبل استقبال الطلبات.</p><strong class="price">${priceLabel(p)}</strong><button class="add-btn" data-add="${p.id}">أضف إلى السلة</button></div></article>`).join("");
document.querySelector("#passes .feature-card .add-btn").dataset.add="booyah";

// عرض جانفي 2027 بتوقيت الجزائر، موحد لجميع الزوار.
const offerStart = Date.parse("2027-01-01T00:00:00+01:00");
const freeOfferEnd = Date.parse("2027-02-01T00:00:00+01:00");
const rewards = [
 {id:"reward_g100",name:"100 جوهرة مجاناً",price:0,kind:"diamond",note:"مكافأة 2027",free:true},
 {id:"reward_weekly",name:"العضوية الأسبوعية مجاناً",price:0,kind:"membership",img:"assets/weekly-membership.webp",note:"مكافأة 2027",free:true},
 {id:"reward_booyah",name:"Booyah Pass مجاناً",price:0,kind:"pass",img:"assets/booyah-pass.webp",note:"مكافأة 2027",free:true},
 {id:"reward_rose",name:"كود رقصة الوردة مجاناً",price:0,kind:"code",img:"assets/emote-rose.jpg",note:"مكافأة 2027",free:true}
];
products.push(...rewards);
const rewardGrid=document.getElementById("rewardsGrid");
rewardGrid.innerHTML=rewards.map(p=>`<article class="product"><img src="${p.img||imgMap.diamond}" alt="${p.name}"><h3>${p.name}</h3><p>مكافأة سنة 2027 — اختر جائزة واحدة فقط</p><strong class="price">مجاناً</strong><button class="add-btn reward-btn" data-add="${p.id}">اختر هذه الجائزة</button></article>`).join("");
// الجوهرة المجانية تظهر في قسم المكافآت فقط لتجنب تكرار العداد.
document.querySelector('#diamondGrid [data-add="g100free"]')?.closest('article')?.remove();
function updateFreeCountdown(){
 const now=Date.now(), active=now>=offerStart && now<freeOfferEnd;
 const el=document.getElementById("freeCountdown");
 const diff=(now<offerStart?offerStart:freeOfferEnd)-now;
 const d=Math.max(0,Math.ceil(diff/86400000));
 const msg=now<offerStart?`يبدأ العرض بعد ${d} يوم`:now>=freeOfferEnd?"انتهى العرض":`باقي ${d} يوم على نهاية العرض`;
 if(el) el.textContent=msg;
 const timer=document.getElementById('offerTimer');
 if(timer){const seconds=Math.max(0,Math.floor(diff/1000));const days=Math.floor(seconds/86400),hours=Math.floor(seconds%86400/3600),minutes=Math.floor(seconds%3600/60),secs=seconds%60;timer.textContent=now>=freeOfferEnd?'انتهى العرض':`${now<offerStart?'الوقت المتبقي لبداية العرض':'الوقت المتبقي لنهاية العرض'}: ${days} يوم ${hours} ساعة ${minutes} دقيقة ${secs} ثانية`;}
 document.querySelectorAll('.reward-btn').forEach(b=>{b.disabled=!active;b.textContent=active?'اختر هذه الجائزة':msg;});
}
updateFreeCountdown();setInterval(updateFreeCountdown,1000);

document.addEventListener("click",e=>{
 const b=e.target.closest("[data-add]");if(!b)return;
 const p=products.find(x=>x.id===b.dataset.add);if(!p)return;
 if(p.free && (Date.now()<offerStart || Date.now()>=freeOfferEnd)){alert("العرض متاح خلال شهر جانفي 2027 فقط.");return;}
 if(!p.price && !p.free){alert("هذا المنتج يحتاج تحديد السعر والتوفر أولاً. عدّل السعر في script.js.");return;}
 if(p.free){const existing=cart.findIndex(x=>x.free);if(existing>=0)cart.splice(existing,1);}
 cart.push(p);renderCart();openDrawer();
});
function renderCart(){
 document.getElementById("cartCount").textContent=cart.length;
 document.getElementById("cartItems").innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-line"><span>${p.name}<br><small>${priceLabel(p)}</small></span><button class="remove" data-remove="${i}">حذف</button></div>`).join(""):'<p class="empty">السلة فارغة.</p>';
 document.getElementById("cartTotal").textContent=fmt(cart.reduce((s,p)=>s+p.price,0));
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){cart.splice(+b.dataset.remove,1);renderCart();}});
const drawer=document.getElementById("drawer"),shade=document.getElementById("shade");
function openDrawer(){drawer.classList.add("open");shade.classList.add("show")}function closeDrawer(){drawer.classList.remove("open");shade.classList.remove("show")}
document.getElementById("openCart").onclick=openDrawer;document.getElementById("closeCart").onclick=closeDrawer;shade.onclick=closeDrawer;
const dialog=document.getElementById("orderDialog");
document.getElementById("checkout").onclick=()=>{if(!cart.length){alert("السلة فارغة.");return;}closeDrawer();dialog.showModal();};
document.getElementById("closeDialog").onclick=()=>dialog.close();

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz8jdwEmtlEvrDtQ1nCuxaeQVbpKW2g1yMWPujjH7naFiwwCgpscU4eHT8YFNLPwifWyQ/exec";

async function submitOrderToSheet(orderData) {
 const response = await fetch(GOOGLE_SCRIPT_URL, {
  method: "POST",
  headers: { "Content-Type": "text/plain;charset=utf-8" },
  body: JSON.stringify(orderData)
 });

 return response.json();
}

document.getElementById("orderForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const id=document.getElementById("playerId").value.trim();

 const resultEl=document.getElementById("result");
 if(!id)return;
 if(cart.some(p=>p.free) && (Date.now()<offerStart || Date.now()>=freeOfferEnd)){resultEl.textContent="انتهت صلاحية العرض أو لم يبدأ بعد.";return;}

 const orderNo="GS-"+Math.random().toString(36).slice(2,8).toUpperCase();
 const name=document.getElementById("customer").value.trim()||"غير محدد";
 const gmail=document.getElementById("gmail").value.trim()||"غير مقدم";
 const password=document.getElementById("password")?document.getElementById("password").value.trim():"";
 const phone=document.getElementById("phone").value.trim()||"غير مقدم";
 const totalText=document.getElementById("cartTotal").textContent;
 const lines=cart.map(p=>p.name+" — "+priceLabel(p)).join(" | ");
 const payload={
  orderId:orderNo,
  orderNo,
  customer:name,
  customer_name:name,
  playerId:id,
  email:gmail,
  gmail,
  password,
  contact:phone,
  phone,
  item:lines,
  item_id:cart.map(p=>p.id).join(", "),
  item_name:lines,
  items:lines,
  qty:cart.length,
  price:totalText,
  total:totalText,
  notes:`الاسم: ${name} | العدد: ${cart.length}`
 };
 resultEl.textContent="جاري إرسال الطلب...";
 try{
  const result=await submitOrderToSheet(payload);
  if(result && result.status==="error"){
   throw new Error(result.message || "Apps Script error");
  }
  resultEl.textContent=`تم إرسال الطلب ${orderNo} إلى جدول الطلبات. الاسم: ${name} | ID: ${id} | المجموع: ${totalText}.`;
  cart.length=0;renderCart();
 }catch(err){
  // احتياط في حال حجب المتصفح قراءة الاستجابة رغم وصول الطلب
  try{
   await fetch(GOOGLE_SCRIPT_URL,{
    method:"POST",
    mode:"no-cors",
    headers:{"Content-Type":"text/plain;charset=utf-8"},
    body:JSON.stringify(payload)
   });
   resultEl.textContent=`تمت محاولة إرسال الطلب ${orderNo}. تحقق من جدول Google Sheets للتأكد.`;
   cart.length=0;renderCart();
  }catch(fallbackErr){
   resultEl.textContent="تعذر إرسال الطلب تلقائياً. تحقق من الاتصال أو رابط النشر.";
  }
 }
});
renderCart();