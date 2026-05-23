// ============================================
// OAB PREP DASHBOARD - JavaScript
// ============================================

// ─── STATE MANAGEMENT ─────────────────────
const state = {
  currentPage: 'dashboard',
  timerRunning: false,
  timerSeconds: 0,
  timerInterval: null,
  examDate: new Date('2026-11-15'),
  userData: {
    name: 'Estudante OAB',
    email: 'estudante@oab.com',
    level: 12,
    xp: 8240,
    streak: 12,
  },
};

// ─── INIT ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initializeNavigation();
  initializeTimer();
  initializeCharts();
  updateCountdown();
  loadSettings();
  setupEventListeners();
});

// ─── NAVIGATION ───────────────────────────
function initializeNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const pageId = item.dataset.page;
      switchPage(pageId);
    });
  });
}

function switchPage(pageId) {
  // Update nav items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === pageId) {
      item.classList.add('active');
    }
  });

  // Update pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active');
    state.currentPage = pageId;
  }

  // Update topbar
  const titles = {
    dashboard: { title: 'Dashboard', subtitle: 'Bem-vindo de volta! Continuar estudando.' },
    study: { title: 'Estudar', subtitle: 'Suas sessões de estudo recentes' },
    timer: { title: 'Cronômetro de Estudo', subtitle: 'Gerencie seu tempo de estudo' },
    schedule: { title: 'Cronograma', subtitle: 'Seu planejamento semanal' },
    progress: { title: 'Progresso', subtitle: 'Acompanhe sua evolução' },
    settings: { title: 'Configurações', subtitle: 'Personalize sua experiência' },
  };
  
  const pageInfo = titles[pageId];
  if (pageInfo) {
    document.getElementById('pageTitle').textContent = pageInfo.title;
    document.getElementById('pageSubtitle').textContent = pageInfo.subtitle;
  }
}

// ─── COUNTDOWN ────────────────────────────
function updateCountdown() {
  const now = new Date();
  const daysLeft = Math.ceil((state.examDate - now) / (1000 * 60 * 60 * 24));
  
  document.getElementById('daysCountdown').textContent = daysLeft;
  document.getElementById('motivationDays').textContent = daysLeft;
}

// Update countdown every day
setInterval(updateCountdown, 1000 * 60 * 60);

// ─── TIMER ────────────────────────────────
function initializeTimer() {
  const toggleBtn = document.getElementById('timerToggle');
  const resetBtn = document.getElementById('timerReset');
  const minutesInput = document.getElementById('timerMinutes');
  const subjectSelect = document.getElementById('subjectSelect');

  toggleBtn.addEventListener('click', toggleTimer);
  resetBtn.addEventListener('click', resetTimer);
  minutesInput.addEventListener('change', (e) => {
    if (!state.timerRunning) {
      state.timerSeconds = parseInt(e.target.value) * 60;
      updateTimerDisplay();
    }
  });
  subjectSelect.addEventListener('change', (e) => {
    document.getElementById('timerSubject').textContent = e.target.value;
  });
}

function toggleTimer() {
  if (state.timerRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function startTimer() {
  if (state.timerSeconds <= 0) {
    state.timerSeconds = parseInt(document.getElementById('timerMinutes').value) * 60;
  }
  
  state.timerRunning = true;
  document.getElementById('timerToggle').textContent = '⏸';
  
  state.timerInterval = setInterval(() => {
    state.timerSeconds--;
    updateTimerDisplay();
    
    if (state.timerSeconds <= 0) {
      pauseTimer();
      completeSession();
    }
  }, 1000);
}

function pauseTimer() {
  state.timerRunning = false;
  document.getElementById('timerToggle').textContent = '▶';
  clearInterval(state.timerInterval);
}

function resetTimer() {
  pauseTimer();
  state.timerSeconds = parseInt(document.getElementById('timerMinutes').value) * 60;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const hours = Math.floor(state.timerSeconds / 3600);
  const minutes = Math.floor((state.timerSeconds % 3600) / 60);
  const seconds = state.timerSeconds % 60;
  
  const display = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  document.getElementById('timerDisplay').textContent = display;
}

function completeSession() {
  alert('Parabéns! Sessão de estudo concluída! 🎉');
  const subject = document.getElementById('subjectSelect').value;
  const duration = document.getElementById('timerMinutes').value;
  
  // Add to history
  addToHistory(subject, duration);
  
  // Reset
  resetTimer();
}

function addToHistory(subject, duration) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('pt-BR');
  const dateStr = now.toLocaleDateString('pt-BR');
  
  const historyHTML = `
    <div class="session-row">
      <div class="session-dot" style="background: var(--gold);"></div>
      <div class="session-info">
        <div class="session-subject">${subject}</div>
        <div class="session-meta">${dateStr} • ${timeStr}</div>
      </div>
      <div class="session-time">${duration}m</div>
    </div>
  `;
  
  const historyContainer = document.getElementById('sessionHistory');
  historyContainer.insertAdjacentHTML('afterbegin', historyHTML);
}

// ─── CHARTS ───────────────────────────────
function initializeCharts() {
  // Schedule Chart
  const scheduleCtx = document.getElementById('scheduleChart');
  if (scheduleCtx) {
    new Chart(scheduleCtx, {
      type: 'bar',
      data: {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab', 'Dom'],
        datasets: [{
          label: 'Horas de Estudo',
          data: [2.5, 3, 2.8, 3.2, 2.9, 1.5, 0.5],
          backgroundColor: [
            '#C9A96E',
            '#C9A96E',
            '#C9A96E',
            '#C9A96E',
            '#C9A96E',
            '#E8A0B0',
            '#E8A0B0',
          ],
          borderRadius: 8,
          borderSkipped: false,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 4,
            grid: { color: '#EEEEF2' },
            ticks: { color: '#9898B0' },
          },
          x: {
            grid: { display: false },
            ticks: { color: '#9898B0' },
          },
        },
      },
    });
  }

  // Progress Chart
  const progressCtx = document.getElementById('progressChart');
  if (progressCtx) {
    new Chart(progressCtx, {
      type: 'line',
      data: {
        labels: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Hoje'],
        datasets: [{
          label: 'Taxa de Acerto %',
          data: [82, 84, 85, 86, 87, 88, 87],
          borderColor: '#C9A96E',
          backgroundColor: 'rgba(201, 169, 110, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#C9A96E',
          pointRadius: 5,
          pointHoverRadius: 7,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            grid: { color: '#EEEEF2' },
            ticks: { color: '#9898B0' },
          },
          x: {
            grid: { display: false },
            ticks: { color: '#9898B0' },
          },
        },
      },
    });
  }
}

// ─── SETTINGS ─────────────────────────────
function setupEventListeners() {
  const saveBtn = document.getElementById('saveBtnSettings');
  const resetBtn = document.getElementById('resetBtnSettings');
  
  if (saveBtn) {
    saveBtn.addEventListener('click', saveSettings);
  }
  
  if (resetBtn) {
    resetBtn.addEventListener('click', resetSettings);
  }
}

function saveSettings() {
  const name = document.getElementById('userName')?.value;
  const email = document.getElementById('userEmail')?.value;
  const examDate = document.getElementById('examDate')?.value;
  
  if (name) state.userData.name = name;
  if (email) state.userData.email = email;
  if (examDate) {
    state.examDate = new Date(examDate);
    updateCountdown();
  }
  
  localStorage.setItem('oabPrepData', JSON.stringify(state.userData));
  localStorage.setItem('oabPrepExamDate', examDate);
  
  alert('✅ Configurações salvas com sucesso!');
}

function loadSettings() {
  const savedData = localStorage.getItem('oabPrepData');
  const savedExamDate = localStorage.getItem('oabPrepExamDate');
  
  if (savedData) {
    state.userData = { ...state.userData, ...JSON.parse(savedData) };
  }
  
  if (savedExamDate) {
    state.examDate = new Date(savedExamDate);
  }
  
  // Update UI
  const userNameInput = document.getElementById('userName');
  const userEmailInput = document.getElementById('userEmail');
  const examDateInput = document.getElementById('examDate');
  
  if (userNameInput) userNameInput.value = state.userData.name;
  if (userEmailInput) userEmailInput.value = state.userData.email;
  if (examDateInput) examDateInput.value = state.examDate.toISOString().split('T')[0];
  
  updateCountdown();
}

function resetSettings() {
  if (confirm('Tem certeza? Isso irá resetar todos os seus dados.')) {
    localStorage.clear();
    state.userData = {
      name: 'Estudante OAB',
      email: 'estudante@oab.com',
      level: 12,
      xp: 8240,
      streak: 12,
    };
    state.examDate = new Date('2026-11-15');
    loadSettings();
    alert('✅ Dados resetados!');
  }
}

// ─── KEYBOARD SHORTCUTS ───────────────────
document.addEventListener('keydown', (e) => {
  // Space to toggle timer
  if (e.code === 'Space' && state.currentPage === 'timer') {
    e.preventDefault();
    toggleTimer();
  }
  
  // Escape to pause timer
  if (e.code === 'Escape' && state.timerRunning) {
    pauseTimer();
  }
});

// ─── UTILITY FUNCTIONS ────────────────────
function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getRandomMotivation() {
  const quotes = [
    { text: '"A perseverança é o caminho do êxito."', author: '— Carlos Drummond de Andrade' },
    { text: '"O sucesso é a soma de pequenos esforços repetidos."', author: '— Robert Collier' },
    { text: '"Quem tem pressa morre sozinho."', author: '— Provérbio Popular' },
    { text: '"A educação é a arma mais poderosa."', author: '— Nelson Mandela' },
  ];
  return quotes[Math.floor(Math.random() * quotes.length)];
}

// Console message
console.log('%c🎓 OAB Prep Dashboard', 'font-size: 18px; color: #C9A96E; font-weight: bold;');
console.log('%cBem-vindo ao seu centro de controle!', 'color: #5A5A7A;');
