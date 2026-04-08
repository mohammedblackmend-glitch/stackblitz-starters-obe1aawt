// نظام البيانات المحلي
const Store = {
  get: (k) => JSON.parse(localStorage.getItem(k)) || [],
  set: (k, d) => localStorage.setItem(k, JSON.stringify(d)),
  products: [],
  sales: []
};

// الـ Router للتبديل بين الصفحات
function router(page) {
  const view = document.getElementById('app');
  if (page === 'dash') renderDash(view);
  if (page === 'pos') renderPOS(view);
}

function renderDash(view) {
  view.innerHTML = `
    <div class="p-6">
      <h1 class="text-2xl font-black text-indigo-500 mb-6">لوحة التحكم</h1>
      <div class="bg-slate-900 p-6 rounded-3xl border border-slate-800">
        <p class="text-slate-400">إجمالي المبيعات</p>
        <h2 class="text-4xl font-bold">0.00 دج</h2>
      </div>
    </div>
  `;
}

function renderPOS(view) {
  view.innerHTML = `
    <div class="p-6">
      <div id="reader" class="rounded-3xl overflow-hidden border-2 border-indigo-500 mb-4"></div>
      <button onclick="initScanner()" class="w-full bg-indigo-600 p-4 rounded-2xl font-bold">تشغيل السكنار</button>
    </div>
  `;
}

// تشغيل السكنار باحترافية
async function initScanner() {
  const html5QrCode = new Html5Qrcode("reader");
  try {
    await html5QrCode.start(
      { facingMode: "environment" },
      { fps: 15, qrbox: 250 },
      (text) => {
        alert("Barcode Detected: " + text);
        // هنا تضيف منطق البيع
      }
    );
  } catch (err) {
    alert("تأكد من إعطاء صلاحية الكاميرا للمتصفح: " + err);
  }
}

// البداية
window.onload = () => router('dash');
