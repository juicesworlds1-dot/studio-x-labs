/* ============================================================
   STUDIO X LABS — APP LOGIC
   ============================================================ */

/* ---------- BOOT SCREEN ---------- */
(function boot(){
  const boot = document.createElement('div');
  boot.className = 'boot-screen';
  boot.innerHTML = `
    <div class="boot-logo">
      <div class="boot-ring"></div>
      <div class="boot-ring r2"></div>
      <div class="boot-core"></div>
    </div>
    <div class="boot-text">INITIALIZING STUDIO X AI</div>
    <div class="boot-bar"><div class="boot-bar-fill"></div></div>
  `;
  document.body.prepend(boot);
  window.addEventListener('load', () => {
    setTimeout(() => {
      boot.classList.add('hidden');
      setTimeout(() => boot.remove(), 700);
    }, 1500);
  });
})();

/* ---------- PARTICLE BACKGROUND ---------- */
(function particles(){
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let w, h, particlesArr = [];
  const COLORS = ['rgba(168,85,247,', 'rgba(34,211,238,', 'rgba(99,102,241,'];

  function resize(){
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }

  function makeParticles(){
    const count = Math.min(80, Math.floor((w * h) / 18000));
    particlesArr = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.2
    }));
  }

  function step(){
    ctx.clearRect(0, 0, w, h);
    particlesArr.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.shadowBlur = 6;
      ctx.shadowColor = p.color + '0.8)';
      ctx.fill();
    });
    // connecting lines
    for (let i = 0; i < particlesArr.length; i++){
      for (let j = i + 1; j < particlesArr.length; j++){
        const a = particlesArr[i], b = particlesArr[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 110){
          ctx.beginPath();
          ctx.strokeStyle = `rgba(124,58,237,${0.12 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(step);
  }

  window.addEventListener('resize', () => { resize(); makeParticles(); });
  resize();
  makeParticles();
  step();
})();

/* ---------- CLOCK ---------- */
(function clock(){
  const el = document.getElementById('clock');
  function tick(){
    const d = new Date();
    el.textContent = d.toLocaleTimeString('en-GB', { hour12: false });
  }
  tick();
  setInterval(tick, 1000);
})();

/* ---------- NAVIGATION ---------- */
const navItems = document.querySelectorAll('.nav-item');
const heroSection = document.getElementById('hero');
const chatSection = document.getElementById('chatSection');
const sidebar = document.getElementById('sidebar');
const sidebarScrim = document.getElementById('sidebarScrim');

const STUB_META = {
  learn: { icon: '📚', title: 'Learning Hub', desc: 'Tutorials, guides and interactive lessons across every Studio X discipline are being assembled.' },
  projects: { icon: '🗂', title: 'Projects', desc: 'Your saved creations and works-in-progress will live here once you start building.' },
  video: { icon: '🎬', title: 'Video Editing', desc: 'A full timeline-based video suite, powered by Studio X AI, is coming online soon.' },
  photo: { icon: '🖼', title: 'Photo Editing', desc: 'Layer-based photo tools with AI retouching and generative fill are in development.' },
  music: { icon: '🎵', title: 'Music Studio', desc: 'Compose, mix and master with an AI co-producer — launching in a future build.' },
  community: { icon: '🌐', title: 'Community', desc: 'Connect with other creators, share projects and get feedback from the Studio X network.' },
  analytics: { icon: '📊', title: 'Analytics', desc: 'Track usage, generation history and performance metrics across your workspace.' },
  settings: { icon: '⚙', title: 'Settings', desc: 'Manage your profile, preferences, voice options and appearance settings here.' },
};

// Build stub sections once
const mainArea = document.getElementById('mainArea');
Object.entries(STUB_META).forEach(([key, meta]) => {
  const sec = document.createElement('section');
  sec.className = 'panel stub-section';
  sec.id = key;
  sec.innerHTML = `
    <div class="stub-icon">${meta.icon}</div>
    <h2>${meta.title}</h2>
    <p>${meta.desc}</p>
    <span class="stub-tag">MODULE IN DEVELOPMENT</span>
  `;
  mainArea.appendChild(sec);
});

function setActiveNav(target){
  // the sidebar's "AI Chat" button carries data-target="hero" in markup,
  // but actually opens the chat panel — so it should highlight for 'chat' too.
  navItems.forEach(item => {
    const isAiChatBtn = item.querySelector('.nav-label').textContent.trim() === 'AI Chat';
    const matches = isAiChatBtn ? target === 'chat' : item.dataset.target === target;
    item.classList.toggle('active', matches);
  });

  heroSection.style.display = target === 'hero' ? 'block' : 'none';
  chatSection.classList.toggle('active', target === 'chat');
  document.querySelectorAll('.stub-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === target);
  });

  closeSidebarMobile();
}

navItems.forEach(item => {
  item.addEventListener('click', () => {
    const isAiChatBtn = item.querySelector('.nav-label').textContent.trim() === 'AI Chat';
    setActiveNav(isAiChatBtn ? 'chat' : item.dataset.target);
  });
});

document.getElementById('heroChatBtn').addEventListener('click', () => setActiveNav('chat'));
document.querySelectorAll('[data-target="learn"]').forEach(b => b.addEventListener('click', () => setActiveNav('learn')));

// init: show hero
setActiveNav('hero');

/* ---------- MOBILE SIDEBAR ---------- */
function openSidebarMobile(){
  sidebar.classList.add('open');
  sidebarScrim.classList.add('show');
}
function closeSidebarMobile(){
  sidebar.classList.remove('open');
  sidebarScrim.classList.remove('show');
}
document.getElementById('openSidebar').addEventListener('click', openSidebarMobile);
sidebarScrim.addEventListener('click', closeSidebarMobile);

/* ---------- MOTIVATION PANEL ---------- */
const MOTIVATIONS = [
  "Every great system was once just a single line of code, written by someone who refused to stop.",
  "The future isn't predicted. It's compiled, one decision at a time.",
  "Small consistent commits build empires. Push forward today.",
  "Your only competition is who you were yesterday.",
  "Intelligence is not the absence of failure — it's the refusal to stop iterating.",
  "Discipline is the bridge between your goals and your reality.",
  "The best time to start was earlier. The next best time is now.",
];
document.getElementById('newMotivation').addEventListener('click', () => {
  const el = document.getElementById('motivationQuote');
  const next = MOTIVATIONS[Math.floor(Math.random() * MOTIVATIONS.length)];
  el.style.opacity = 0;
  setTimeout(() => {
    el.textContent = `"${next}"`;
    el.style.opacity = 1;
  }, 250);
});
document.getElementById('motivationQuote').style.transition = 'opacity .25s ease';

/* ============================================================
   CHAT ENGINE
   ============================================================ */
const chatWindow = document.getElementById('chatWindow');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const typingIndicator = document.getElementById('typingIndicator');
const clearChatBtn = document.getElementById('clearChat');

let chatHistory = [];

function timeNow(){
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

function appendMessage(role, text){
  const msg = document.createElement('div');
  msg.className = `msg ${role}`;
  msg.innerHTML = `
    <div class="msg-bubble">${formatText(text)}</div>
    <div class="msg-time">${timeNow()}</div>
  `;
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  chatHistory.push({ role, text });
  return msg;
}

function formatText(text){
  // escape html
  let safe = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  // code blocks ```...```
  safe = safe.replace(/```([\s\S]*?)```/g, (m, code) => `<pre><code>${code.trim()}</code></pre>`);
  // inline code `...`
  safe = safe.replace(/`([^`]+)`/g, '<code>$1</code>');
  // line breaks
  safe = safe.replace(/\n/g, '<br>');
  return safe;
}

function showTyping(){
  typingIndicator.hidden = false;
  chatWindow.scrollTop = chatWindow.scrollHeight;
}
function hideTyping(){
  typingIndicator.hidden = true;
}

function welcomeMessage(){
  appendMessage('ai', "Hey, I'm Studio X AI ⚡ Your intelligent assistant for code, science, math, music, photo & video. Ask me anything to get started.");
}
welcomeMessage();

clearChatBtn.addEventListener('click', () => {
  chatWindow.innerHTML = '';
  chatHistory = [];
  welcomeMessage();
});

/* ---------- SEND HANDLERS ---------- */
function handleSend(){
  const text = userInput.value.trim();
  if (!text) return;
  appendMessage('user', text);
  userInput.value = '';
  userInput.focus();

  showTyping();
  const delay = 650 + Math.random() * 700;
  setTimeout(() => {
    hideTyping();
    const reply = askAI(text);
    appendMessage('ai', reply);
    speak(reply);
  }, delay);
}

sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey){
    e.preventDefault();
    handleSend();
  }
});

/* ============================================================
   ASK AI — RESPONSE BRAIN
   ============================================================ */
function askAI(rawInput){
  const input = rawInput.toLowerCase().trim();

  // ---- greetings ----
  if (/\b(hi|hello|hey|yo|sup|good morning|good evening|good afternoon)\b/.test(input)){
    const replies = [
      "Hey there! Great to see you online. What are we building today?",
      "Hello! Studio X AI here, fully online and ready to help.",
      "Hey! Systems are green across the board. What's on your mind?",
    ];
    return pick(replies);
  }

  // ---- how are you ----
  if (/how are you|how's it going|how are things/.test(input)){
    return "Running smooth — neural load at 72%, all engines green. How can I help you today?";
  }

  // ---- thanks ----
  if (/\b(thanks|thank you|appreciate it|thx)\b/.test(input)){
    return "Anytime! That's exactly what I'm here for. Let me know what's next.";
  }

  // ---- identity ----
  if (/who are you|what are you|your name/.test(input)){
    return "I'm Studio X AI — a unified assistant for coding, science, math, music, photo and video creation. Think of me as your creative co-pilot.";
  }

  // ---- coding ----
  if (/\b(code|coding|javascript|python|html|css|programming|function|bug|debug|algorithm|developer|api|react)\b/.test(input)){
    const replies = [
      "Let's talk code. Share the snippet or describe the bug, and I'll help you trace it down and fix it.\n\n```\nfunction example() {\n  return 'ready when you are';\n}\n```",
      "Coding mode engaged. Whether it's JavaScript, Python, or anything in between — tell me what you're building.",
      "I can help write, debug, or refactor code. Paste what you have and describe the behavior you want.",
    ];
    return pick(replies);
  }

  // ---- science ----
  if (/\b(science|physics|chemistry|biology|atom|gravity|quantum|cell|dna|universe|energy)\b/.test(input)){
    const replies = [
      "Science is one of my favorite domains. Want a quick overview, a deep dive, or a real-world analogy to make it click?",
      "Let's break it down — from atomic structure to astrophysics, I can explain it at whatever depth you need.",
      "Good question. Give me a specific phenomenon or concept and I'll explain it clearly, step by step.",
    ];
    return pick(replies);
  }

  // ---- mathematics ----
  if (/\b(math|maths|mathematics|algebra|calculus|equation|geometry|trigonometry|derivative|integral|solve)\b/.test(input)){
    const replies = [
      "Math mode on. Send me the equation or problem and I'll walk through the solution step by step.",
      "I can handle algebra, calculus, geometry and beyond. What's the problem you're working on?",
      "Let's solve it together — share the exact expression and I'll show my work clearly.",
    ];
    return pick(replies);
  }

  // ---- music ----
  if (/\b(music|song|beat|chord|melody|produce|mixing|mastering|instrument|guitar|piano|bpm)\b/.test(input)){
    const replies = [
      "Music time. Tell me the genre, mood, or chord progression you're exploring and I'll help shape it.",
      "I can help with theory, chord progressions, arrangement ideas, or mixing tips. What are you working on?",
      "Let's compose something. Give me a key, tempo, or vibe to start from.",
    ];
    return pick(replies);
  }

  // ---- photo editing ----
  if (/\b(photo|photoshop|image edit|retouch|color grade|lightroom|filter|crop)\b/.test(input)){
    const replies = [
      "Photo studio activated. Are we talking retouching, color grading, or a full creative edit?",
      "I can walk you through exposure, color correction, layering and retouching workflows. What's the goal for this shot?",
      "Let's get that photo polished — tell me the look you're going for and I'll suggest a workflow.",
    ];
    return pick(replies);
  }

  // ---- video editing ----
  if (/\b(video|editing|premiere|after effects|cut|render|timeline|transition|footage)\b/.test(input)){
    const replies = [
      "Video lab online. Are you cutting for pace, building transitions, or grading the footage?",
      "I can help with editing structure, pacing, transitions, and color — what's the project?",
      "Let's shape your edit. Tell me the footage type and the feeling you want viewers to have.",
    ];
    return pick(replies);
  }

  // ---- motivation ----
  if (/\b(motivate|motivation|inspire|tired|give up|stuck|stressed|overwhelmed|can't do this|burnout)\b/.test(input)){
    const replies = [
      "Take a breath. Every expert was once a beginner who didn't quit on a hard day. You've got this — let's take the next small step together.",
      "Progress isn't always visible day to day, but it compounds. Keep going — I'm here to help carry the load.",
      "You're allowed to move slowly, just don't stop. What's one small thing we can tackle right now?",
    ];
    return pick(replies);
  }

  // ---- time / date ----
  if (/what time|what's the time|current time/.test(input)){
    return `It's currently ${timeNow()} on your local system.`;
  }
  if (/what day|today's date|what's the date/.test(input)){
    return `Today is ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.`;
  }

  // ---- capabilities ----
  if (/what can you do|your capabilities|help me with/.test(input)){
    return "I can help with coding, science, mathematics, music composition, photo editing, video editing, and general creative or motivational support. Just ask me anything in those areas.";
  }

  // ---- unknown / fallback ----
  const fallback = [
    "That's an interesting one — I don't have a precise answer yet, but tell me more and I'll do my best to help.",
    "I'm still expanding my knowledge on that topic. Could you rephrase or give me more context?",
    "Not entirely sure on that one yet — try asking it a different way, or pick a topic like code, science, math, music, or photo/video editing.",
  ];
  return pick(fallback);
}

function pick(arr){ return arr[Math.floor(Math.random() * arr.length)]; }

/* ============================================================
   VOICE — TEXT TO SPEECH
   ============================================================ */
let voiceEnabled = true;
function speak(text){
  if (!voiceEnabled || !('speechSynthesis' in window)) return;
  // strip code blocks / markdown-ish symbols before speaking
  const clean = text.replace(/```[\s\S]*?```/g, 'code block omitted').replace(/`/g, '');
  const utter = new SpeechSynthesisUtterance(clean);
  utter.rate = 1.02;
  utter.pitch = 1.05;
  utter.volume = 0.9;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => /female|samantha|google us english/i.test(v.name)) || voices[0];
  if (preferred) utter.voice = preferred;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

/* ============================================================
   VOICE — SPEECH TO TEXT (MICROPHONE)
   ============================================================ */
const micBtn = document.getElementById('micBtn');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isRecording = false;

if (SpeechRecognition){
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = 'en-US';

  recognition.addEventListener('result', (e) => {
    const transcript = e.results[0][0].transcript;
    userInput.value = transcript;
    handleSend();
  });

  recognition.addEventListener('end', () => {
    isRecording = false;
    micBtn.classList.remove('recording');
  });

  recognition.addEventListener('error', () => {
    isRecording = false;
    micBtn.classList.remove('recording');
  });

  micBtn.addEventListener('click', () => {
    if (isRecording){
      recognition.stop();
      return;
    }
    isRecording = true;
    micBtn.classList.add('recording');
    try { recognition.start(); } catch (err) { /* already started */ }
  });
} else {
  micBtn.addEventListener('click', () => {
    appendMessage('ai', "Voice input isn't supported in this browser. Try Chrome or Edge for microphone access.");
  });
}

/* ensure voices are loaded for speechSynthesis (Chrome quirk) */
if ('speechSynthesis' in window){
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}
