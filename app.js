'use strict';

const STORAGE_KEY = 'vitalLifeDemoStateV1';
const DEMO_USER = {
  email: 'demo@vitallife.test',
  password: 'Healthy123!',
  name: 'Demo Tester'
};

const baseTips = [
  { id: 1, category: 'Nutrition', title: 'Build a balanced plate', body: 'Combine vegetables, protein, whole grains, and healthy fats to support energy throughout the day.' },
  { id: 2, category: 'Fitness', title: 'Start with a walk', body: 'A 20-minute brisk walk can support cardiovascular fitness and daily movement consistency.' },
  { id: 3, category: 'Sleep', title: 'Create a fixed sleep routine', body: 'Going to bed and waking up at similar times can improve sleep quality and recovery.' },
  { id: 4, category: 'Mental Health', title: 'Try a short breathing break', body: 'Two minutes of slow breathing can help reduce stress and improve focus.' },
  { id: 5, category: 'Nutrition', title: 'Drink water regularly', body: 'Hydration supports digestion, concentration, and physical performance.' },
  { id: 6, category: 'Fitness', title: 'Use progressive overload safely', body: 'Increase exercise intensity gradually and allow enough recovery between sessions.' }
];

let tips = [...baseTips];
let state = loadState();

const translations = {
  en: {
    navHome: 'Home', navWellness: 'Wellness', navTools: 'Tools', navHabits: 'Habits', navAppointments: 'Appointments', navTestingLab: 'Testing Lab', navPrivacy: 'Privacy',
    loginBtn: 'Login', heroEyebrow: 'Health, habit, and lifestyle management', heroTitle: 'A complete demo website for manual software testing practice.',
    heroText: 'Track habits, calculate BMI, book wellness consultations, test login validation, check responsiveness, and run API performance experiments from one simple website.',
    startTesting: 'Start Testing', openLab: 'Open Testing Lab', todayHealth: 'Today’s Health Snapshot', habitScore: 'Habit score', waterGoal: 'Water goal', sleepGoal: 'Sleep target', appointments: 'Appointments',
    wellnessEyebrow: 'Wellness content', wellnessTitle: 'Lifestyle Articles and Search', wellnessText: 'Use this section for smoke, sanity, interface, performance, regression, compatibility, usability, and localization testing.', searchPlaceholder: 'Search nutrition, sleep, fitness...',
    toolsEyebrow: 'Interactive tools', toolsTitle: 'BMI, Hydration, and Calorie Tools', toolsText: 'These tools are useful for unit testing, boundary value testing, validation testing, interface testing, and regression testing.',
    habitsEyebrow: 'Habit tracker', habitsTitle: 'Create and Track Daily Habits', habitsText: 'Add, complete, delete, export, import, and reset data for functional, volume, recovery, and reliability testing.',
    appointmentEyebrow: 'Booking and forms', appointmentTitle: 'Wellness Consultation Request', appointmentText: 'This form supports validation, integration, acceptance, interface, usability, security, and compliance testing.',
    labEyebrow: 'Non-functional testing lab', labTitle: 'Performance, Load, Stress, Volume, Recovery, and Reliability Tools', labText: 'Run this site through the optional Node server for API-based testing. Static mode still supports UI performance and volume testing.',
    privacyEyebrow: 'Compliance notice', privacyTitle: 'Privacy, Disclaimer, and Accessibility'
  },
  bn: {
    navHome: 'হোম', navWellness: 'ওয়েলনেস', navTools: 'টুলস', navHabits: 'অভ্যাস', navAppointments: 'অ্যাপয়েন্টমেন্ট', navTestingLab: 'টেস্টিং ল্যাব', navPrivacy: 'প্রাইভেসি',
    loginBtn: 'লগইন', heroEyebrow: 'স্বাস্থ্য, অভ্যাস ও লাইফস্টাইল ম্যানেজমেন্ট', heroTitle: 'ম্যানুয়াল সফটওয়্যার টেস্টিং প্র্যাকটিসের জন্য একটি পূর্ণ ডেমো ওয়েবসাইট।',
    heroText: 'অভ্যাস ট্র্যাক করুন, BMI হিসাব করুন, ওয়েলনেস কনসালটেশন বুক করুন, লগইন ভ্যালিডেশন পরীক্ষা করুন, রেসপন্সিভনেস দেখুন এবং API পারফরম্যান্স পরীক্ষা করুন।',
    startTesting: 'টেস্টিং শুরু করুন', openLab: 'টেস্টিং ল্যাব খুলুন', todayHealth: 'আজকের স্বাস্থ্য সারাংশ', habitScore: 'অভ্যাস স্কোর', waterGoal: 'পানির লক্ষ্য', sleepGoal: 'ঘুমের লক্ষ্য', appointments: 'অ্যাপয়েন্টমেন্ট',
    wellnessEyebrow: 'ওয়েলনেস কনটেন্ট', wellnessTitle: 'লাইফস্টাইল আর্টিকেল ও সার্চ', wellnessText: 'স্মোক, স্যানিটি, ইন্টারফেস, পারফরম্যান্স, রিগ্রেশন, কম্প্যাটিবিলিটি, ইউজেবিলিটি এবং লোকালাইজেশন টেস্টিংয়ের জন্য এই অংশ ব্যবহার করুন।', searchPlaceholder: 'নিউট্রিশন, ঘুম, ফিটনেস সার্চ করুন...',
    toolsEyebrow: 'ইন্টারঅ্যাক্টিভ টুলস', toolsTitle: 'BMI, হাইড্রেশন ও ক্যালরি টুলস', toolsText: 'ইউনিট, বাউন্ডারি ভ্যালু, ভ্যালিডেশন, ইন্টারফেস ও রিগ্রেশন টেস্টিংয়ের জন্য এই টুলগুলো ব্যবহার করা যায়।',
    habitsEyebrow: 'অভ্যাস ট্র্যাকার', habitsTitle: 'দৈনিক অভ্যাস তৈরি ও ট্র্যাক করুন', habitsText: 'ফাংশনাল, ভলিউম, রিকভারি এবং রিলায়েবিলিটি টেস্টিংয়ের জন্য ডেটা যোগ, সম্পন্ন, ডিলিট, এক্সপোর্ট, ইমপোর্ট ও রিসেট করুন।',
    appointmentEyebrow: 'বুকিং ও ফর্ম', appointmentTitle: 'ওয়েলনেস কনসালটেশন রিকোয়েস্ট', appointmentText: 'এই ফর্ম ভ্যালিডেশন, ইন্টিগ্রেশন, অ্যাকসেপটেন্স, ইন্টারফেস, ইউজেবিলিটি, সিকিউরিটি ও কমপ্লায়েন্স টেস্টিং সাপোর্ট করে।',
    labEyebrow: 'নন-ফাংশনাল টেস্টিং ল্যাব', labTitle: 'পারফরম্যান্স, লোড, স্ট্রেস, ভলিউম, রিকভারি ও রিলায়েবিলিটি টুলস', labText: 'API টেস্টিং করতে ঐচ্ছিক Node server দিয়ে সাইট চালান। Static mode-এও UI performance ও volume testing করা যায়।',
    privacyEyebrow: 'কমপ্লায়েন্স নোটিশ', privacyTitle: 'প্রাইভেসি, ডিসক্লেইমার ও অ্যাক্সেসিবিলিটি'
  }
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      habits: Array.isArray(saved?.habits) ? saved.habits : [],
      appointments: Array.isArray(saved?.appointments) ? saved.appointments : [],
      journals: Array.isArray(saved?.journals) ? saved.journals : [],
      volumeLogs: Array.isArray(saved?.volumeLogs) ? saved.volumeLogs : [],
      session: saved?.session || null,
      theme: saved?.theme || 'light',
      lang: saved?.lang || 'en'
    };
  } catch (error) {
    console.warn('Could not load state. Starting with empty state.', error);
    return { habits: [], appointments: [], journals: [], volumeLogs: [], session: null, theme: 'light', lang: 'en' };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateHeroStats();
}

function escapeHTML(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function formatDate(dateString) {
  if (!dateString) return 'No date';
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return 'Invalid date';
  return date.toLocaleDateString(state.lang === 'bn' ? 'bn-BD' : 'en-GB', { year: 'numeric', month: 'short', day: 'numeric' });
}

function calculateBMI(heightCm, weightKg) {
  const heightM = heightCm / 100;
  if (heightCm < 50 || heightCm > 250 || weightKg < 10 || weightKg > 300) {
    throw new Error('Height or weight is outside the accepted range.');
  }
  const bmi = weightKg / (heightM * heightM);
  let category = 'Normal';
  if (bmi < 18.5) category = 'Underweight';
  if (bmi >= 25) category = 'Overweight';
  if (bmi >= 30) category = 'Obese';
  return { bmi: Number(bmi.toFixed(1)), category };
}

function calculateWaterGoal(weightKg, activityLevel) {
  if (weightKg < 10 || weightKg > 300) throw new Error('Weight is outside the accepted range.');
  const activityBonus = { low: 0, medium: 0.35, high: 0.7 }[activityLevel] || 0;
  return Number(((weightKg * 0.035) + activityBonus).toFixed(2));
}

function estimateCalories(age, goal) {
  if (age < 12 || age > 100) throw new Error('Age is outside the accepted range.');
  let base = 2000;
  if (age < 18) base = 2200;
  if (age > 55) base = 1800;
  const adjustment = { lose: -350, maintain: 0, gain: 350 }[goal] || 0;
  return base + adjustment;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.innerHTML = `<p>${escapeHTML(message)}</p>`;
  window.setTimeout(() => { toast.innerHTML = ''; }, 3000);
}

function renderTips() {
  const start = performance.now();
  const query = document.getElementById('tipSearch').value.trim().toLowerCase();
  const category = document.getElementById('categoryFilter').value;
  const grid = document.getElementById('tipsGrid');

  const filtered = tips.filter((tip) => {
    const matchesQuery = `${tip.title} ${tip.body} ${tip.category}`.toLowerCase().includes(query);
    const matchesCategory = category === 'all' || tip.category === category;
    return matchesQuery && matchesCategory;
  });

  const fragment = document.createDocumentFragment();
  filtered.slice(0, 1000).forEach((tip) => {
    const article = document.createElement('article');
    article.className = 'article-card';
    article.innerHTML = `
      <span class="tag">${escapeHTML(tip.category)}</span>
      <h3>${escapeHTML(tip.title)}</h3>
      <p>${escapeHTML(tip.body)}</p>
    `;
    fragment.appendChild(article);
  });
  grid.replaceChildren(fragment);

  const end = performance.now();
  document.getElementById('performanceMessage').textContent = `${filtered.length} result(s) rendered in ${(end - start).toFixed(2)} ms.`;
}

function generateLargeTipSet() {
  const categories = ['Nutrition', 'Fitness', 'Sleep', 'Mental Health'];
  tips = Array.from({ length: 1000 }, (_, index) => ({
    id: index + 1,
    category: categories[index % categories.length],
    title: `Healthy lifestyle article ${index + 1}`,
    body: `This generated article is created for performance testing, search testing, category filtering, and browser rendering checks. Record number ${index + 1}.`
  }));
  renderTips();
  showToast('1,000 articles generated for performance testing.');
}

function renderHabits() {
  const list = document.getElementById('habitList');
  if (state.habits.length === 0) {
    list.innerHTML = '<li>No habits added yet.</li>';
  } else {
    list.innerHTML = state.habits.map((habit) => `
      <li>
        <div class="item-title">${escapeHTML(habit.name)}</div>
        <div class="item-meta">${escapeHTML(habit.category)} · ${habit.completed ? 'Completed' : 'Pending'}</div>
        <div class="item-actions">
          <button class="secondary-btn small" type="button" data-action="toggle-habit" data-id="${habit.id}">${habit.completed ? 'Mark Pending' : 'Mark Complete'}</button>
          <button class="danger-btn small" type="button" data-action="delete-habit" data-id="${habit.id}">Delete</button>
        </div>
      </li>
    `).join('');
  }
  const completed = state.habits.filter((habit) => habit.completed).length;
  const percent = state.habits.length ? Math.round((completed / state.habits.length) * 100) : 0;
  document.getElementById('habitProgressBar').style.width = `${percent}%`;
  document.getElementById('habitScore').textContent = `${percent}%`;
}

function renderAppointments() {
  const list = document.getElementById('appointmentList');
  if (state.appointments.length === 0) {
    list.innerHTML = '<li>No appointment requests yet.</li>';
  } else {
    list.innerHTML = state.appointments.map((appointment) => `
      <li>
        <div class="item-title">${escapeHTML(appointment.fullName)} — ${escapeHTML(appointment.consultType)}</div>
        <div class="item-meta">${formatDate(appointment.date)} · ${escapeHTML(appointment.email)} · ${escapeHTML(appointment.phone)}</div>
        <p>${escapeHTML(appointment.message)}</p>
        <div class="item-actions">
          <button class="danger-btn small" type="button" data-action="delete-appointment" data-id="${appointment.id}">Delete</button>
        </div>
      </li>
    `).join('');
  }
  document.getElementById('appointmentCount').textContent = String(state.appointments.length);
}

function renderJournals() {
  const list = document.getElementById('journalList');
  if (state.journals.length === 0) {
    list.innerHTML = '<li>No journal entries yet.</li>';
    return;
  }
  list.innerHTML = state.journals.map((entry) => `
    <li>
      <div class="item-title">${escapeHTML(entry.mood)}</div>
      <div class="item-meta">${new Date(entry.createdAt).toLocaleString()}</div>
      <p>${escapeHTML(entry.text)}</p>
      <div class="item-actions">
        <button class="danger-btn small" type="button" data-action="delete-journal" data-id="${entry.id}">Delete</button>
      </div>
    </li>
  `).join('');
}

function updateHeroStats() {
  const completed = state.habits.filter((habit) => habit.completed).length;
  const percent = state.habits.length ? Math.round((completed / state.habits.length) * 100) : 0;
  document.getElementById('habitScore').textContent = `${percent}%`;
  document.getElementById('appointmentCount').textContent = String(state.appointments.length);
}

function setLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang][key]) element.textContent = translations[lang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const key = element.getAttribute('data-i18n-placeholder');
    if (translations[lang][key]) element.placeholder = translations[lang][key];
  });
  document.getElementById('languageToggle').textContent = lang === 'en' ? 'বাংলা' : 'English';
  renderAppointments();
  saveState();
}

function setTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('themeToggle').textContent = theme === 'dark' ? '☀️' : '🌙';
  saveState();
}

function initializeForms() {
  document.getElementById('bmiForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const height = Number(document.getElementById('height').value);
    const weight = Number(document.getElementById('weight').value);
    const result = document.getElementById('bmiResult');
    try {
      const bmi = calculateBMI(height, weight);
      result.textContent = `Your BMI is ${bmi.bmi}. Category: ${bmi.category}.`;
    } catch (error) {
      result.textContent = `Error: ${error.message}`;
    }
  });

  document.getElementById('waterForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const weight = Number(document.getElementById('waterWeight').value);
    const activity = document.getElementById('activityLevel').value;
    const result = document.getElementById('waterResult');
    try {
      const water = calculateWaterGoal(weight, activity);
      result.textContent = `Recommended daily water goal: ${water} litres.`;
      document.getElementById('waterGoal').textContent = `${water}L`;
    } catch (error) {
      result.textContent = `Error: ${error.message}`;
    }
  });

  document.getElementById('calorieForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const age = Number(document.getElementById('age').value);
    const goal = document.getElementById('goal').value;
    const result = document.getElementById('calorieResult');
    try {
      const calories = estimateCalories(age, goal);
      result.textContent = `Estimated daily calories: ${calories} kcal.`;
    } catch (error) {
      result.textContent = `Error: ${error.message}`;
    }
  });

  document.getElementById('habitForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('habitName').value.trim();
    const category = document.getElementById('habitCategory').value;
    if (!name || name.length > 60) {
      showToast('Habit name is required and must be under 60 characters.');
      return;
    }
    state.habits.push({ id: crypto.randomUUID(), name, category, completed: false, createdAt: new Date().toISOString() });
    event.target.reset();
    saveState();
    renderHabits();
    showToast('Habit added successfully.');
  });

  document.getElementById('appointmentForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    const error = document.getElementById('appointmentError');
    const data = Object.fromEntries(new FormData(form).entries());
    const selectedDate = new Date(`${data.appointmentDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!form.checkValidity()) {
      error.textContent = 'Please complete all required fields correctly.';
      form.reportValidity();
      return;
    }
    if (!isValidEmail(data.email)) {
      error.textContent = 'Please enter a valid email address.';
      return;
    }
    if (selectedDate < today) {
      error.textContent = 'Appointment date cannot be in the past.';
      return;
    }
    error.textContent = '';
    state.appointments.push({
      id: crypto.randomUUID(),
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      consultType: data.consultType,
      date: data.appointmentDate,
      message: data.message,
      createdAt: new Date().toISOString()
    });
    form.reset();
    saveState();
    renderAppointments();
    showToast('Appointment request submitted.');
  });

  document.getElementById('journalForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const text = document.getElementById('journalText').value.trim();
    const mood = document.getElementById('mood').value;
    if (!text) {
      showToast('Journal entry cannot be empty.');
      return;
    }
    state.journals.unshift({ id: crypto.randomUUID(), mood, text, createdAt: new Date().toISOString() });
    event.target.reset();
    saveState();
    renderJournals();
    showToast('Journal saved safely.');
  });
}

function initializeListActions() {
  document.body.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    const id = target.dataset.id;

    if (action === 'toggle-habit') {
      state.habits = state.habits.map((habit) => habit.id === id ? { ...habit, completed: !habit.completed } : habit);
      saveState();
      renderHabits();
    }
    if (action === 'delete-habit') {
      state.habits = state.habits.filter((habit) => habit.id !== id);
      saveState();
      renderHabits();
    }
    if (action === 'delete-appointment') {
      state.appointments = state.appointments.filter((appointment) => appointment.id !== id);
      saveState();
      renderAppointments();
    }
    if (action === 'delete-journal') {
      state.journals = state.journals.filter((entry) => entry.id !== id);
      saveState();
      renderJournals();
    }
  });
}

function initializeAuth() {
  const dialog = document.getElementById('loginDialog');
  document.getElementById('loginOpen').addEventListener('click', () => {
    if (state.session) {
      state.session = null;
      saveState();
      document.getElementById('loginOpen').textContent = translations[state.lang].loginBtn;
      showToast('Logged out.');
      return;
    }
    dialog.showModal();
  });

  document.getElementById('showPassword').addEventListener('click', () => {
    const input = document.getElementById('loginPassword');
    input.type = input.type === 'password' ? 'text' : 'password';
    document.getElementById('showPassword').textContent = input.type === 'password' ? 'Show' : 'Hide';
  });

  document.getElementById('loginForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const message = document.getElementById('loginMessage');

    if (!isValidEmail(email)) {
      message.textContent = 'Invalid email format.';
      return;
    }
    if (password.length < 8) {
      message.textContent = 'Password must be at least 8 characters.';
      return;
    }
    if (email !== DEMO_USER.email || password !== DEMO_USER.password) {
      message.textContent = 'Incorrect email or password.';
      return;
    }
    state.session = { email, name: DEMO_USER.name, loggedInAt: new Date().toISOString() };
    saveState();
    document.getElementById('loginOpen').textContent = 'Logout';
    message.textContent = '';
    event.target.reset();
    dialog.close();
    showToast(`Welcome, ${DEMO_USER.name}.`);
  });

  if (state.session) {
    document.getElementById('loginOpen').textContent = 'Logout';
  }
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 5000) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    return response;
  } finally {
    window.clearTimeout(timeout);
  }
}

async function checkApiStatus() {
  const output = document.getElementById('apiOutput');
  output.textContent = 'Checking API...';
  try {
    const response = await fetchWithTimeout('/api/status');
    const data = await response.json();
    output.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    output.textContent = `API check failed. If you opened index.html directly, run: node server.js\n\nError: ${error.message}`;
  }
}

async function retryFailedApi() {
  const output = document.getElementById('apiOutput');
  output.textContent = 'Testing recovery with retry logic...';
  const urls = ['/api/error', '/api/status'];
  const logs = [];
  for (const url of urls) {
    try {
      const response = await fetchWithTimeout(url, {}, 3000);
      logs.push(`${url}: HTTP ${response.status}`);
      if (response.ok) break;
    } catch (error) {
      logs.push(`${url}: ${error.message}`);
    }
  }
  output.textContent = logs.join('\n') + '\nRecovery test completed.';
}

async function runLoadTest() {
  const endpoint = document.getElementById('loadEndpoint').value;
  const total = Math.min(Number(document.getElementById('requestCount').value) || 1, 500);
  const concurrency = Math.min(Number(document.getElementById('concurrency').value) || 1, 50);
  const output = document.getElementById('loadOutput');
  output.textContent = `Running ${total} request(s) with concurrency ${concurrency}...`;

  let completed = 0;
  let success = 0;
  let failed = 0;
  const times = [];

  async function runOne() {
    const start = performance.now();
    try {
      const response = await fetchWithTimeout(endpoint, {}, 8000);
      if (response.ok) success += 1; else failed += 1;
      await response.text();
    } catch (error) {
      failed += 1;
    } finally {
      times.push(performance.now() - start);
      completed += 1;
      output.textContent = `Completed ${completed}/${total}...`;
    }
  }

  const queue = Array.from({ length: total }, (_, index) => index);
  const workers = Array.from({ length: concurrency }, async () => {
    while (queue.length) {
      queue.shift();
      await runOne();
    }
  });

  const startAll = performance.now();
  await Promise.all(workers);
  const totalTime = performance.now() - startAll;
  const min = Math.min(...times).toFixed(2);
  const max = Math.max(...times).toFixed(2);
  const avg = (times.reduce((sum, item) => sum + item, 0) / times.length).toFixed(2);
  output.textContent = JSON.stringify({ endpoint, total, concurrency, success, failed, totalTimeMs: Number(totalTime.toFixed(2)), minMs: Number(min), avgMs: Number(avg), maxMs: Number(max) }, null, 2);
}

function generateVolumeLogs() {
  const count = Math.min(Number(document.getElementById('volumeCount').value) || 1000, 10000);
  const start = performance.now();
  state.volumeLogs = Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    date: new Date(Date.now() - index * 86400000).toISOString().slice(0, 10),
    steps: 3000 + (index % 10000),
    waterLitres: Number((1.5 + (index % 30) / 10).toFixed(1)),
    sleepHours: Number((5 + (index % 5) * 0.5).toFixed(1)),
    mood: ['Good', 'Average', 'Stressed', 'Energetic'][index % 4]
  }));
  saveState();
  const end = performance.now();
  document.getElementById('volumeResult').textContent = `${count} records generated and saved in ${(end - start).toFixed(2)} ms.`;
}

function clearVolumeLogs() {
  state.volumeLogs = [];
  saveState();
  document.getElementById('volumeResult').textContent = 'Volume logs cleared.';
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `vitallife-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  document.getElementById('recoveryResult').textContent = 'Backup exported successfully.';
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      state = {
        habits: Array.isArray(imported.habits) ? imported.habits : [],
        appointments: Array.isArray(imported.appointments) ? imported.appointments : [],
        journals: Array.isArray(imported.journals) ? imported.journals : [],
        volumeLogs: Array.isArray(imported.volumeLogs) ? imported.volumeLogs : [],
        session: imported.session || null,
        theme: imported.theme || 'light',
        lang: imported.lang || 'en'
      };
      saveState();
      renderAll();
      setTheme(state.theme);
      setLanguage(state.lang);
      document.getElementById('recoveryResult').textContent = 'Backup imported successfully.';
    } catch (error) {
      document.getElementById('recoveryResult').textContent = `Import failed: ${error.message}`;
    }
  };
  reader.readAsText(file);
}

function resetData() {
  const confirmed = window.confirm('Reset all demo data stored in this browser?');
  if (!confirmed) return;
  state = { habits: [], appointments: [], journals: [], volumeLogs: [], session: null, theme: 'light', lang: 'en' };
  saveState();
  localStorage.removeItem(STORAGE_KEY);
  renderAll();
  setTheme('light');
  setLanguage('en');
  document.getElementById('loginOpen').textContent = 'Login';
  document.getElementById('recoveryResult').textContent = 'Demo data reset completed.';
}

function initializeTestingLab() {
  document.getElementById('apiStatusBtn').addEventListener('click', checkApiStatus);
  document.getElementById('retryApiBtn').addEventListener('click', retryFailedApi);
  document.getElementById('runLoadTest').addEventListener('click', runLoadTest);
  document.getElementById('generateVolume').addEventListener('click', generateVolumeLogs);
  document.getElementById('clearVolume').addEventListener('click', clearVolumeLogs);
  document.getElementById('exportData').addEventListener('click', exportData);
  document.getElementById('importData').addEventListener('change', importData);
  document.getElementById('resetData').addEventListener('click', resetData);
}

function initializeNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.addEventListener('click', (event) => {
    if (event.target.tagName === 'A') {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.getElementById('languageToggle').addEventListener('click', () => {
    setLanguage(state.lang === 'en' ? 'bn' : 'en');
  });

  document.getElementById('themeToggle').addEventListener('click', () => {
    setTheme(state.theme === 'dark' ? 'light' : 'dark');
  });
}

function renderAll() {
  renderTips();
  renderHabits();
  renderAppointments();
  renderJournals();
  updateHeroStats();
}

function initialize() {
  document.getElementById('year').textContent = String(new Date().getFullYear());
  document.getElementById('tipSearch').addEventListener('input', renderTips);
  document.getElementById('categoryFilter').addEventListener('change', renderTips);
  document.getElementById('generateTips').addEventListener('click', generateLargeTipSet);
  initializeForms();
  initializeListActions();
  initializeAuth();
  initializeTestingLab();
  initializeNavigation();
  setTheme(state.theme);
  setLanguage(state.lang);
  renderAll();
}

document.addEventListener('DOMContentLoaded', initialize);

// Expose selected pure functions for manual unit testing in the browser console.
window.vitalLifeTestUtils = {
  calculateBMI,
  calculateWaterGoal,
  estimateCalories,
  isValidEmail,
  escapeHTML
};
