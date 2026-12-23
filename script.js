
// رابط Google Apps Script الخاص بمتجر Garena Shop
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxRRZloWa0UV61ou6b2NWsPInz2YvQTyCXyAkcz9vo3djaXBBp5EKrVTn_IvIm4EcUBbg/exec";

// المنتجات والأسعار
const diamonds = [
  {id:'d110',name:'110 جوهرة',desc:'باقة البداية',price:250,type:'gem',amount:'110'},
  {id:'d220',name:'220 جوهرة',desc:'باقة مزدوجة',price:450,type:'gem',amount:'220'},
  {id:'d330',name:'330 جوهرة',desc:'باقة اللاعبين',price:650,type:'gem',amount:'330'},
  {id:'d440',name:'440 جوهرة',desc:'باقة مميزة',price:850,type:'gem',amount:'440'},
  {id:'d550',name:'550 جوهرة',desc:'باقة المحترفين',price:1050,type:'gem',amount:'550'},
  {id:'d660',name:'660 جوهرة',desc:'باقة النخبة',price:1250,type:'gem',amount:'660'},
  {id:'d5600',name:'5600 جوهرة',desc:'الباقة الكبرى',price:9500,type:'gem',amount:'5600'}
];

const skins = [
  {id:'s1',name:'سكن المحارب القرمزي',desc:'تصميم توضيحي — الكود غير متوفر',price:0,type:'skin'},
  {id:'s2',name:'كود صندوق غامض',desc:'نموذج عرض — ليس كود استبدال صالحاً',price:0,type:'code'},
  {id:'s3',name:'زي النخبة',desc:'صورة توضيحية — تحقق من التوفر',price:0,type:'skin'},
  {id:'s4',name:'بطاقة هدية رقمية',desc:'أضف كوداً حقيقياً قبل البيع',price:500,type:'code'}
];

let cart = [];

const money = n => `${Number(n).toLocaleString('en-US')} دج`;

function art(p) {
  if (p.type === 'gem') return `<div class="gem"><i></i></div>`;
  if (p.type === 'skin') return `<div class="skin-art"><div class="fighter"><i class="hair"></i><i class="head"></i><i class="body"></i><i class="leg left"></i><i class="leg right"></i></div></div>`;
  return `<div class="code-art">▣</div>`;
}

function renderProducts(items, target) {
  document.getElementById(target).innerHTML = items.map(p => `
    <article class="product">
      <div class="product-art">${art(p)}</div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="price">${p.price ? money(p.price) : 'غير متوفر حالياً'}</div>
      <button class="add-button" data-add="${p.id}" ${p.price === 0 ? 'disabled' : ''}>
        ${p.price ? 'أضف إلى السلة' : 'قريباً'}
      </button>
    </article>
  `).join('');
}

renderProducts(diamonds, 'diamondProducts');
renderProducts(skins, 'skinProducts');

// إضافة المنتجات إلى السلة
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]');
  if (!b) return;

  const p = [...diamonds, ...skins].find(x => x.id === b.dataset.add);

  if (p && p.price > 0) {
    cart.push(p);
    renderCart();
    openCart();
  }
});

// عرض السلة
function renderCart() {
  document.getElementById('cartCount').textContent = cart.length;

  document.getElementById('cartItems').innerHTML = cart.length
    ? cart.map((p, i) => `
        <div class="cart-row">
          <span>${p.name}<br><small>${money(p.price)}</small></span>
          <button class="remove" data-remove="${i}">حذف</button>
        </div>
      `).join('')
    : '<p class="empty">السلة فارغة حالياً.</p>';

  document.getElementById('cartTotal').textContent =
    money(cart.reduce((s, p) => s + p.price, 0));
}

// حذف منتج من السلة
document.addEventListener('click', e => {
  const b = e.target.closest('[data-remove]');

  if (b) {
    cart.splice(Number(b.dataset.remove), 1);
    renderCart();
  }
});

// فتح وإغلاق السلة
const drawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('cartOverlay');

function openCart() {
  drawer.classList.add('open');
  overlay.classList.add('show');
}

function closeCart() {
  drawer.classList.remove('open');
  overlay.classList.remove('show');
}

document.getElementById('openCart').onclick = openCart;
document.getElementById('closeCart').onclick = closeCart;
overlay.onclick = closeCart;

// نوافذ الطلب
const orderDialog = document.getElementById('orderDialog');
const summaryDialog = document.getElementById('summaryDialog');

document.getElementById('checkoutButton').onclick = () => {
  if (!cart.length) {
    alert('أضف منتجاً إلى السلة أولاً.');
    return;
  }

  closeCart();
  orderDialog.showModal();
};

document.getElementById('closeDialog').onclick = () => orderDialog.close();

// طلب مكافأة 110 جوهرة
document.getElementById('claimBonus').onclick = () => {
  document.getElementById('bonusClaim').checked = true;
  document.getElementById('playerId').focus();
  orderDialog.showModal();
};

// حماية النصوص المعروضة
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

// إرسال الطلب إلى Google Sheets
document.getElementById('orderForm').addEventListener('submit', async e => {
  e.preventDefault();

  const formMessage = document.getElementById('formMessage');
  const submitButton = e.target.querySelector('button[type="submit"]');

  const id = document.getElementById('playerId').value.trim();
  const name = document.getElementById('playerName').value.trim() || 'غير محدد';
  const bonus = document.getElementById('bonusClaim').checked;

  if (!id) {
    formMessage.textContent = 'يرجى إدخال ID اللاعب.';
    return;
  }

  if (!cart.length && !bonus) {
    formMessage.textContent = 'اختر منتجاً أو حدد طلب المكافأة.';
    return;
  }

  const total = cart.reduce((s, p) => s + p.price, 0);

  const productNames = cart.map(p => p.name).join('، ') ||
    'طلب التحقق من مكافأة 110 جوهرة';

  const data = {
    customer: name,
    playerId: id,
    product: productNames,
    price: total + ' دج',
    bonus: bonus ? 'نعم' : 'لا'
  };

  submitButton.disabled = true;
  submitButton.textContent = 'جارٍ إرسال الطلب...';
  formMessage.textContent = 'يرجى الانتظار...';

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(data)
    });

    document.getElementById('summaryContent').innerHTML = `
      <div class="summary-line">
        <span>اسم اللاعب</span>
        <b>${escapeHtml(name)}</b>
      </div>

      <div class="summary-line">
        <span>ID اللاعب</span>
        <b>${escapeHtml(id)}</b>
      </div>

      <div class="summary-line">
        <span>المنتجات</span>
        <b>${escapeHtml(productNames)}</b>
      </div>

      <div class="summary-line">
        <span>المجموع</span>
        <b>${money(total)}</b>
      </div>

      <div class="summary-line">
        <span>طلب مكافأة 110 جوهرة</span>
        <b>${bonus ? 'نعم — بانتظار التحقق' : 'لا'}</b>
      </div>
    `;

    orderDialog.close();
    summaryDialog.showModal();

  } catch (error) {
    formMessage.textContent =
      'تعذر إرسال الطلب. تحقق من اتصال الإنترنت وحاول مجدداً.';
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'عرض ملخص الطلب';
  }
});

// إغلاق ملخص الطلب
document.getElementById('closeSummary').onclick = () => {
  summaryDialog.close();
};

// إنهاء الطلب وتفريغ السلة
document.getElementById('finishOrder').onclick = () => {
  summaryDialog.close();
  cart = [];
  renderCart();
  document.getElementById('orderForm').reset();
  document.getElementById('formMessage').textContent = '';
};

// تغيير المظهر
document.getElementById('themeToggle').onclick = () => {
  document.body.classList.toggle('light');
};

// تحديث السلة عند فتح الموقع
renderCart();
