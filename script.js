// الأسعار بالدينار الجزائري. عدّلها حسب أسعارك الفعلية قبل نشر المتجر.
const products = [
 {id:"g100",name:"100 جوهرة",price:13000,kind:"diamond",note:"باقة جواهر"},
 {id:"g220",name:"220 جوهرة",price:28600,kind:"diamond",note:"باقة جواهر"},
 {id:"g330",name:"330 جوهرة",price:42900,kind:"diamond",note:"باقة جواهر"},
 {id:"g440",name:"440 جوهرة",price:57200,kind:"diamond",note:"باقة جواهر"},
 {id:"g550",name:"550 جوهرة",price:71500,kind:"diamond",note:"باقة جواهر"},
 {id:"g660",name:"660 جوهرة",price:85800,kind:"diamond",note:"باقة جواهر"},
 {id:"g5600",name:"5600 جوهرة",price:728000,kind:"diamond",note:"باقة كبيرة"},
 {id:"booyah",name:"Booyah Pass",price:50000,kind:"pass",note:"بطاقة الموسم"},
 {id:"weekly",name:"العضوية الأسبوعية",price:38000,kind:"membership",note:"اشتراك لمدة أسبوع"},
 {id:"monthly",name:"العضوية الشهرية",price:100000,kind:"membership",note:"اشتراك لمدة شهر"}
];
const imgMap={diamond:"assets/diamonds-chest.webp",booyah:"assets/booyah-pass.webp",weekly:"assets/weekly-membership.webp",monthly:"assets/monthly-membership.webp"};
const fmt=n=>n.toLocaleString("en-US")+" دج";
const cart=[];
function card(p){return `<article class="product"><img src="${imgMap[p.kind]}" alt="${p.name}"><h3>${p.name}</h3><p>${p.note}</p><strong class="price">${p.price?fmt(p.price):"السعر يحدد لاحقاً"}</strong><button class="add-btn" data-add="${p.id}">أضف إلى السلة</button></article>`}
document.getElementById("diamondGrid").innerHTML=products.filter(p=>p.kind==="diamond").map(card).join("");
document.getElementById("membershipGrid").innerHTML=products.filter(p=>p.kind==="membership").map(p=>`<article class="membership"><img src="${imgMap[p.id]}" alt="${p.name}"><div><h3>${p.name}</h3><p>عضوية داخل اللعبة. حدّد السعر وتوفّر الخدمة قبل استقبال الطلبات.</p><strong class="price">${p.price?fmt(p.price):"السعر يحدد لاحقاً"}</strong><button class="add-btn" data-add="${p.id}">أضف إلى السلة</button></div></article>`).join("");
document.querySelector("#passes .feature-card .add-btn").dataset.add="booyah";
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-add]");if(!b)return;
 const p=products.find(x=>x.id===b.dataset.add);if(!p)return;
 if(!p.price){alert("هذا المنتج يحتاج تحديد السعر والتوفر أولاً. عدّل السعر في script.js.");return;}
 cart.push(p);renderCart();openDrawer();
});
function renderCart(){
 document.getElementById("cartCount").textContent=cart.length;
 document.getElementById("cartItems").innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-line"><span>${p.name}<br><small>${fmt(p.price)}</small></span><button class="remove" data-remove="${i}">حذف</button></div>`).join(""):'<p class="empty">السلة فارغة.</p>';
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

document.getElementById("orderForm").addEventListener("submit",e=>{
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
 const lines=cart.map(p=>p.name+" — "+fmt(p.price)).join("\n");
 const passStatus=SITE_PASSWORD?"تم التحقق":"مُدخلة (بدون تحقق مسبق)";
 resultEl.textContent=`تم تسجيل الطلب التجريبي ${orderNo}. الاسم: ${name} | ID: ${id} | Gmail: ${gmail} | الهاتف: ${phone} | كلمة سر: ${passStatus}. المنتجات: ${lines}. هذه النسخة لا ترسل الطلب إلى خادم ولا تنفذ الشحن أو الدفع.`;
 cart.length=0;renderCart();
});
renderCart();