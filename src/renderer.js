const status = document.getElementById('status');
const hint = document.getElementById('hint');
const input = document.getElementById('message');
const form = document.getElementById('form');
const mic = document.getElementById('mic');
let recognition = null;
document.getElementById('minimize').addEventListener('click', () => window.apexDesktop.minimize());
document.getElementById('close').addEventListener('click', () => window.apexDesktop.close());
let pinned = true;
document.getElementById('pin').addEventListener('click', (e) => { pinned = !pinned; window.apexDesktop.setAlwaysOnTop(pinned); e.currentTarget.style.color = pinned ? '#aab2c6' : '#806bff'; });
form.addEventListener('submit', (e) => { e.preventDefault(); const value = input.value.trim(); if (!value) return; status.textContent = 'تم استلام رسالتك'; hint.textContent = value; input.value = ''; });
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = 'ar-SA';
  recognition.interimResults = false;
  recognition.onstart = () => { mic.classList.add('active'); status.textContent = 'أستمع إليك...'; hint.textContent = 'تحدث الآن'; };
  recognition.onresult = (event) => { const spoken = event.results[0][0].transcript; input.value = spoken; status.textContent = 'تم التعرف على الصوت'; hint.textContent = spoken; };
  recognition.onerror = (event) => { status.textContent = 'تعذر استخدام الميكروفون'; hint.textContent = event.error === 'not-allowed' ? 'يرجى السماح بالوصول إلى الميكروفون' : 'تحقق من الميكروفون والاتصال'; };
  recognition.onend = () => mic.classList.remove('active');
  mic.addEventListener('click', () => { try { recognition.start(); } catch (_) { recognition.stop(); } });
} else {
  mic.disabled = true; mic.title = 'التعرف الصوتي غير مدعوم في هذا الإصدار';
  hint.textContent = 'استخدم مربع الكتابة — التعرف الصوتي غير متاح هنا';
}
