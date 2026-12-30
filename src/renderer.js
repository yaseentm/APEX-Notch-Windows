const status = document.getElementById('status');
const hint = document.getElementById('hint');
const input = document.getElementById('message');
const form = document.getElementById('form');
const mic = document.getElementById('mic');
const pinButton = document.getElementById('pin');

let recognition = null;
let isListening = false;
let pinned = true;

document.getElementById('minimize').addEventListener('click', () => {
  window.apexDesktop.minimize();
});

document.getElementById('close').addEventListener('click', () => {
  window.apexDesktop.close();
});

pinButton.addEventListener('click', () => {
  pinned = !pinned;
  window.apexDesktop.setAlwaysOnTop(pinned);
  pinButton.style.color = pinned ? '#aab2c6' : '#806bff';
  pinButton.title = pinned ? 'إلغاء التثبيت في المقدمة' : 'إبقاء النافذة في المقدمة';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;

  status.textContent = 'تم استلام رسالتك';
  hint.textContent = value;
  input.value = '';
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function showSpeechError(error) {
  const messages = {
    'not-allowed': 'اسمح للبرنامج باستخدام الميكروفون من إعدادات Windows.',
    'service-not-allowed': 'خدمة التعرف الصوتي غير مسموح بها.',
    'network': 'تعذر الاتصال بخدمة التعرف الصوتي. تحقق من الإنترنت.',
    'no-speech': 'لم أسمع صوتاً. حاول التحدث بوضوح.',
    'audio-capture': 'لم يتم العثور على ميكروفون متاح.',
    'aborted': 'تم إيقاف الاستماع.'
  };

  status.textContent = 'تعذر إكمال الاستماع';
  hint.textContent = messages[error] || 'تحقق من الميكروفون وإعدادات الخصوصية والاتصال.';
}

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = 'ar-SA';
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isListening = true;
    mic.classList.add('active');
    status.textContent = 'أستمع إليك...';
    hint.textContent = 'تحدث الآن';
  };

  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      transcript += event.results[i][0].transcript;
    }

    if (transcript.trim()) {
      input.value = transcript.trim();
      status.textContent = 'تم التعرف على الصوت';
      hint.textContent = transcript.trim();
    }
  };

  recognition.onerror = (event) => {
    showSpeechError(event.error);
  };

  recognition.onend = () => {
    isListening = false;
    mic.classList.remove('active');
  };

  mic.addEventListener('click', () => {
    if (isListening) {
      recognition.stop();
      return;
    }

    try {
      recognition.start();
    } catch (error) {
      showSpeechError(error && error.name === 'InvalidStateError' ? 'aborted' : 'unknown');
    }
  });
} else {
  mic.disabled = true;
  mic.title = 'التعرف الصوتي غير مدعوم في هذا الإصدار';
  status.textContent = 'التعرف الصوتي غير متاح';
  hint.textContent = 'يمكنك استخدام مربع الكتابة بدلاً من الميكروفون.';
}
