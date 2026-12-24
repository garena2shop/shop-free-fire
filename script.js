// الأسعار بالدينار الجزائري. عدّلها حسب أسعارك الفعلية قبل نشر المتجر.
const products = [
 {id:"g100free",name:"100 جوهرة مجاناً",price:0,kind:"diamond",note:"عرض ترحيبي مجاني",free:true},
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

// عداد تنازلي 7 أيام لعرض 100 جوهرة مجاناً
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const COUNTDOWN_KEY = "garena_free_100_end";
let freeOfferEnd = Number(localStorage.getItem(COUNTDOWN_KEY));
if (!freeOfferEnd || Number.isNaN(freeOfferEnd)) {
 freeOfferEnd = Date.now() + SEVEN_DAYS_MS;
 localStorage.setItem(COUNTDOWN_KEY, String(freeOfferEnd));
}
function updateFreeCountdown() {
 const el = document.getElementById("freeCountdown");
 if (!el) return;
 const diff = freeOfferEnd - Date.now();
 if (diff <= 0) {
  el.textContent = "انتهى العرض";
  const btn = document.querySelector('[data-add="g100free"]');
  if (btn) {
   btn.disabled = true;
   btn.textContent = "انتهى العرض";
   btn.style.opacity = "0.6";
   btn.style.cursor = "not-allowed";
  }
  return;
 }
 const d = Math.floor(diff / (1000 * 60 * 60 * 24));
 const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
 const m = Math.floor((diff / (1000 * 60)) % 60);
 const s = Math.floor((diff / 1000) % 60);
 const pad = n => String(n).padStart(2, "0");
 el.textContent = `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
}
updateFreeCountdown();
setInterval(updateFreeCountdown, 1000);

document.addEventListener("click",e=>{
 const b=e.target.closest("[data-add]");if(!b)return;
 const p=products.find(x=>x.id===b.dataset.add);if(!p)return;
 if(p.free && freeOfferEnd - Date.now() <= 0){alert("انتهت مدة عرض 100 جوهرة مجاناً.");return;}
 if(!p.price && !p.free){alert("هذا المنتج يحتاج تحديد السعر والتوفر أولاً. عدّل السعر في script.js.");return;}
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

// اتركها "" لقبول أي كلمة سر غير فارغة، أو ضع كلمة سر محددة (للاستخدام التجريبي فقط)
const SITE_PASSWORD = "";

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbypwNwbcznI7MsExSDv0Gu83FJuo6TkyPbswMzOug6Q9Q0DPEvFukF-B1uXEcXB_GcR7A/exec";

document.getElementById("orderForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const id=document.getElementById("playerId").value.trim();
 const sitePassword=document.getElementById("sitePassword").value;
 const resultEl=document.getElementById("result");
 if(!id)return;
 if(!sitePassword.trim()){resultEl.textContent="أدخل كلمة سر.";return;}
 if(SITE_PASSWORD && sitePassword!==SITE_PASSWORD){resultEl.textContent="كلمة السر غير صحيحة.";return;}
 const orderNo="GS-"+Math.random().toString(36).slice(2,8).toUpperCase();
 const name=document.getElementById("customer").value.trim()||"غير محدد";
 const gmail=document.getElementById("gmail").value.trim()||"غير مقدم";
 const phone=document.getElementById("phone").value.trim()||"غير مقدم";
 const totalText=document.getElementById("cartTotal").textContent;
 const lines=cart.map(p=>p.name+" — "+priceLabel(p)).join(" | ");
 const payload={
  orderNo,
  customer:name,
  playerId:id,
  gmail,
  password:sitePassword,
  phone,
  items:lines,
  total:totalText
 };
 resultEl.textContent="جاري إرسال الطلب...";
 try{
  await fetch(APPS_SCRIPT_URL,{
   method:"POST",
   mode:"no-cors",
   headers:{"Content-Type":"text/plain;charset=utf-8"},
   body:JSON.stringify(payload)
  });
  resultEl.textContent=`تم إرسال الطلب ${orderNo} إلى جدول الطلبات. الاسم: ${name} | ID: ${id} | المجموع: ${totalText}.`;
  cart.length=0;renderCart();
 }catch(err){
  resultEl.textContent="تعذر إرسال الطلب تلقائياً. تحقق من الاتصال أو رابط النشر.";
 }
});
renderCart();
