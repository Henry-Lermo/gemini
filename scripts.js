document.addEventListener('DOMContentLoaded', () => {
  // --- NAVEGACIÓN (solo actúa si usas la versión de 1 solo archivo con data-target) ---
  const tabButtons = document.querySelectorAll('.tab-btn[data-target]');
  const screens = document.querySelectorAll('.screen');
  const bottomNavItems = document.querySelectorAll('.bottom-nav .nav-item[data-nav]');

  function switchScreen(targetScreenId) {
    if (!targetScreenId) return;
    screens.forEach(screen => screen.classList.remove('active'));

    const targetScreen = document.getElementById(targetScreenId);
    if (targetScreen) {
      targetScreen.classList.add('active');
    }

    tabButtons.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-target') === targetScreenId);
    });

    bottomNavItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-nav') === targetScreenId);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => switchScreen(btn.getAttribute('data-target')));
  });

  bottomNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      switchScreen(item.getAttribute('data-nav'));
    });
  });

  // --- PANTALLA 2: SLIDER DE SUELDO ---
  const salaryRange = document.querySelector('.custom-range');
  const salaryVal = document.querySelector('.salary-val');
  const sliderFill = document.querySelector('.slider-track-fill');

  function updateSlider() {
    if (!salaryRange || !salaryVal || !sliderFill) return;
    const val = parseInt(salaryRange.value, 10);
    salaryVal.textContent = `S/ ${val.toLocaleString('es-PE')}`;

    const min = parseInt(salaryRange.min, 10);
    const max = parseInt(salaryRange.max, 10);
    const percent = ((val - min) / (max - min)) * 100;
    sliderFill.style.width = `${percent}%`;
  }

  if (salaryRange) {
    salaryRange.addEventListener('input', updateSlider);
    updateSlider();
  }

  // --- PANTALLA 3: ACCESIBILIDAD ---
  const btnFontDecrease = document.getElementById('btn-font-decrease');
  const btnFontIncrease = document.getElementById('btn-font-increase');
  const btnToggleContrast = document.getElementById('btn-toggle-contrast');
  const btnSpeak = document.getElementById('btn-speak');
  const chkClearLang = document.getElementById('chk-clear-lang');

  let baseFontSize = 100;

  if (btnFontIncrease) {
    btnFontIncrease.addEventListener('click', () => {
      if (baseFontSize < 130) {
        baseFontSize += 10;
        document.body.style.fontSize = `${baseFontSize}%`;
        showToast(`Tamaño de letra aumentado al ${baseFontSize}%`);
      }
    });
  }

  if (btnFontDecrease) {
    btnFontDecrease.addEventListener('click', () => {
      if (baseFontSize > 85) {
        baseFontSize -= 10;
        document.body.style.fontSize = `${baseFontSize}%`;
        showToast(`Tamaño de letra disminuido al ${baseFontSize}%`);
      }
    });
  }

  if (btnToggleContrast) {
    btnToggleContrast.addEventListener('click', () => {
      document.body.classList.toggle('high-contrast');
      const isHigh = document.body.classList.contains('high-contrast');
      showToast(isHigh ? 'Modo Alto Contraste activado' : 'Modo normal restaurado');
    });
  }

  if (btnSpeak) {
    btnSpeak.addEventListener('click', () => {
      const textToRead = "Tu postulación a Asistente Administrativo Clínica Vida fue registrada. Código 0021. No necesitas enviarla otra vez. Estado actual: Entrevista programada para el 10 de diciembre a las 10 de la mañana. Te avisaremos por SMS.";
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(textToRead);
        utterance.lang = 'es-ES';
        window.speechSynthesis.speak(utterance);
        showToast('Reproduciendo audio...');
      } else {
        showToast('Lectura por voz no soportada en este navegador');
      }
    });
  }

  if (chkClearLang) {
    chkClearLang.addEventListener('change', () => {
      showToast(chkClearLang.checked ? 'Modo lenguaje claro simplificado activado' : 'Modo normal restaurado');
    });
  }

  // --- NOTIFICACIONES (TOAST) ---
  const toast = document.getElementById('toast');
  let toastTimeout;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  const actionButtons = document.querySelectorAll('.btn');
  actionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('tab-btn') || btn.classList.contains('nav-item')) return;
      showToast(`Acción iniciada: "${btn.textContent.trim()}"`);
    });
  });
});