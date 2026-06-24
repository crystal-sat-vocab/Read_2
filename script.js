const passageText = `At the school art fair, the student council president tried to allay parents' concerns about the crowded hallway. She asked volunteers to remain affable and to adhere to the event plan. One teacher, known for her aesthetic sense, helped adorn the entrance with banners and lights, creating an aerial theme for the exhibit. Meanwhile, an advocate for the gardening club gave a short speech about agriculture and its value to the community. Although one aggrieved parent complained with noticeable acrimony, the organizers responded with alacrity and solved the issue quickly. By the end of the evening, even the most adamant critics admitted that the event had been a success.`;

const vocab = [
  {word:'allay', pos:'v.', zh:'缓解；减轻', en:'to reduce fear, worry, or suspicion', ex:'The president tried to allay parents’ concerns.'},
  {word:'affable', pos:'adj.', zh:'和蔼可亲的；友善的', en:'friendly and easy to talk to', ex:'Volunteers were asked to remain affable.'},
  {word:'adhere', pos:'v.', zh:'遵守；坚持；粘附', en:'to follow a rule or plan', ex:'They had to adhere to the event plan.'},
  {word:'aesthetic', pos:'adj./n.', zh:'审美的；美学', en:'related to beauty or artistic taste', ex:'The teacher had strong aesthetic sense.'},
  {word:'adorn', pos:'v.', zh:'装饰；点缀', en:'to decorate', ex:'They adorned the entrance with lights.'},
  {word:'aerial', pos:'adj.', zh:'空中的；航空的', en:'related to the air or seen from above', ex:'The exhibit used an aerial theme.'},
  {word:'advocate', pos:'n./v.', zh:'支持者；提倡', en:'a person who supports an idea; to support', ex:'An advocate spoke for the gardening club.'},
  {word:'agriculture', pos:'n.', zh:'农业', en:'farming and the growing of crops', ex:'The speech explained the value of agriculture.'},
  {word:'aggrieved', pos:'adj.', zh:'感到委屈的；受害的', en:'feeling unfairly treated', ex:'One aggrieved parent complained.'},
  {word:'acrimony', pos:'n.', zh:'尖刻；怨气；恶言', en:'bitterness or anger in speech', ex:'The complaint had noticeable acrimony.'},
  {word:'alacrity', pos:'n.', zh:'敏捷；欣然；迅速', en:'quick and cheerful readiness', ex:'The organizers responded with alacrity.'},
  {word:'adamant', pos:'adj.', zh:'坚定的；固执的', en:'refusing to change one’s mind', ex:'Even adamant critics admitted success.'}
];

const voiceSelect = document.getElementById('voiceSelect');
const rateRange = document.getElementById('rateRange');
const rateValue = document.getElementById('rateValue');
const realAudio = document.getElementById('realAudio');
let voices = [];

function loadVoices() {
  voices = speechSynthesis.getVoices();
  voiceSelect.innerHTML = '';
  const englishVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
  const sorted = englishVoices.sort((a,b) => naturalScore(b) - naturalScore(a));
  sorted.forEach((voice, index) => {
    const option = document.createElement('option');
    option.value = voices.indexOf(voice);
    option.textContent = `${voice.name} — ${voice.lang}`;
    voiceSelect.appendChild(option);
    if (index === 0) option.selected = true;
  });
}

function naturalScore(v) {
  const n = (v.name || '').toLowerCase();
  let score = 0;
  ['natural','online','neural','jenny','aria','michelle','samantha','google','microsoft','premium','enhanced'].forEach(k => {
    if (n.includes(k)) score += 10;
  });
  if (v.lang === 'en-US') score += 3;
  if (v.localService === false) score += 2;
  return score;
}

if ('speechSynthesis' in window) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}

function speak(text) {
  if (realAudio && realAudio.querySelector('source')) {
    // Try MP3 first. If read2.mp3 is missing, browser will fall back to speech synthesis after error.
  }
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  const selected = voices[Number(voiceSelect.value)] || voices.find(v => v.lang === 'en-US');
  if (selected) utter.voice = selected;
  utter.lang = 'en-US';
  utter.rate = Number(rateRange.value);
  utter.pitch = 1.02;
  utter.volume = 1;
  speechSynthesis.speak(utter);
}

function playPassage() {
  // If a real MP3 named read2.mp3 exists, use it. Otherwise use the best browser voice.
  realAudio.pause();
  realAudio.currentTime = 0;
  realAudio.play().then(() => {
    speechSynthesis.cancel();
  }).catch(() => {
    speak(passageText);
  });
}

document.getElementById('playPassage').addEventListener('click', playPassage);
document.getElementById('pauseSpeech').addEventListener('click', () => { speechSynthesis.pause(); if (!realAudio.paused) realAudio.pause(); });
document.getElementById('resumeSpeech').addEventListener('click', () => { speechSynthesis.resume(); if (realAudio.currentTime > 0 && realAudio.paused) realAudio.play(); });
document.getElementById('stopSpeech').addEventListener('click', () => { speechSynthesis.cancel(); realAudio.pause(); realAudio.currentTime = 0; });
rateRange.addEventListener('input', () => rateValue.textContent = rateRange.value);

function renderVocab() {
  const grid = document.getElementById('vocabGrid');
  vocab.forEach(item => {
    const div = document.createElement('div');
    div.className = 'vocab-card';
    div.innerHTML = `<h3>${item.word}</h3><p class="pos">${item.pos} ${item.zh}</p><p>${item.en}</p><p class="example">${item.ex}</p><button class="speak-word">🔊 发音</button>`;
    div.querySelector('button').addEventListener('click', () => speak(item.word));
    grid.appendChild(div);
  });
}
renderVocab();

function checkMainIdea() {
  const selected = document.querySelector('input[name="q1"]:checked');
  const fb = document.getElementById('q1Feedback');
  if (!selected) { fb.textContent = '请先选择一个答案。'; return; }
  if (selected.value === 'B') {
    fb.textContent = '正确。文章重点是组织者冷静、迅速地解决问题，并让艺术展取得成功。';
    fb.style.color = '#27632a';
  } else {
    fb.textContent = '再想一想：文章最后强调 critics admitted the event had been a success。';
    fb.style.color = '#9b2c2c';
  }
}

function toggleAnswers() {
  document.getElementById('answers').classList.toggle('hidden');
}
