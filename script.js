// ------------------------------
// Questions
// ------------------------------
// ------------------------------
// Questions (20 Typing, 20 Fill, 20 Choice)
// ------------------------------
const questions = [
  // -------- Typing Questions --------
  { jp: "私はりんごを食べます", romaji: "watashi wa ringo o tabemasu", en: "I eat apples", type: "typing" },
  { jp: "水を飲みます", romaji: "mizu o nomimasu", en: "I drink water", type: "typing" },
  { jp: "犬がいます", romaji: "inu ga imasu", en: "There is a dog", type: "typing" },
  { jp: "ゲームをします", romaji: "geemu o shimasu", en: "I play games", type: "typing" },
  { jp: "今日は寒いです", romaji: "kyou wa samui desu", en: "It is cold today", type: "typing" },
  { jp: "私は本を読みます", romaji: "watashi wa hon o yomimasu", en: "I read a book", type: "typing" },
  { jp: "彼は学校へ行きます", romaji: "kare wa gakkou e ikimasu", en: "He goes to school", type: "typing" },
  { jp: "猫が好きです", romaji: "neko ga suki desu", en: "I like cats", type: "typing" },
  { jp: "今日は雨です", romaji: "kyou wa ame desu", en: "It is raining today", type: "typing" },
  { jp: "私はパンを食べます", romaji: "watashi wa pan o tabemasu", en: "I eat bread", type: "typing" },
  { jp: "彼女は医者です", romaji: "kanojo wa isha desu", en: "She is a doctor", type: "typing" },
  { jp: "私はお茶を飲みます", romaji: "watashi wa ocha o nomimasu", en: "I drink tea", type: "typing" },
  { jp: "今日は暑いです", romaji: "kyou wa atsui desu", en: "It is hot today", type: "typing" },
  { jp: "私は映画を見ます", romaji: "watashi wa eiga o mimasu", en: "I watch a movie", type: "typing" },
  { jp: "彼は先生です", romaji: "kare wa sensei desu", en: "He is a teacher", type: "typing" },
  { jp: "私は音楽を聞きます", romaji: "watashi wa ongaku o kikimasu", en: "I listen to music", type: "typing" },
  { jp: "今日は晴れです", romaji: "kyou wa hare desu", en: "It is sunny today", type: "typing" },
  { jp: "私は手紙を書きます", romaji: "watashi wa tegami o kakimasu", en: "I write a letter", type: "typing" },
  { jp: "彼は車を運転します", romaji: "kare wa kuruma o untenshimasu", en: "He drives a car", type: "typing" },
  { jp: "私は魚を食べます", romaji: "watashi wa sakana o tabemasu", en: "I eat fish", type: "typing" },

  // -------- Fill-in-the-blank Questions --------
  { jp: "私は＿＿を飲みます", answer: "おちゃ", romaji: "ocha", en: "I drink tea", type: "fill", script: "hiragana" },
  { jp: "彼は＿＿へ行きます", answer: "がっこう", romaji: "gakkou", en: "He goes to school", type: "fill", script: "hiragana" },
  { jp: "私は＿＿を読みます", answer: "ほん", romaji: "hon", en: "I read a book", type: "fill", script: "hiragana" },
  { jp: "私は＿＿を見ます", answer: "テレビ", romaji: "terebi", en: "I watch TV", type: "fill", script: "katakana" },
  { jp: "私は＿＿を食べます", answer: "パン", romaji: "pan", en: "I eat bread", type: "fill", script: "katakana" },
  { jp: "彼女は＿＿です", answer: "せんせい", romaji: "sensei", en: "She is a teacher", type: "fill", script: "hiragana" },
  { jp: "私は＿＿を聞きます", answer: "おんがく", romaji: "ongaku", en: "I listen to music", type: "fill", script: "hiragana" },
  { jp: "彼は＿＿を運転します", answer: "くるま", romaji: "kuruma", en: "He drives a car", type: "fill", script: "hiragana" },
  { jp: "私は＿＿を書きます", answer: "てがみ", romaji: "tegami", en: "I write a letter", type: "fill", script: "hiragana" },
  { jp: "今日は＿＿です", answer: "あつい", romaji: "atsui", en: "It is hot today", type: "fill", script: "hiragana" },
  { jp: "今日は＿＿です", answer: "さむい", romaji: "samui", en: "It is cold today", type: "fill", script: "hiragana" },
  { jp: "今日は＿＿です", answer: "はれ", romaji: "hare", en: "It is sunny today", type: "fill", script: "hiragana" },
  { jp: "今日は＿＿です", answer: "あめ", romaji: "ame", en: "It is raining today", type: "fill", script: "hiragana" },
  { jp: "私は＿＿を飲みます", answer: "みず", romaji: "mizu", en: "I drink water", type: "fill", script: "hiragana" },
  { jp: "私は＿＿を食べます", answer: "さかな", romaji: "sakana", en: "I eat fish", type: "fill", script: "hiragana" },
  { jp: "私は＿＿を見ます", answer: "えいが", romaji: "eiga", en: "I watch a movie", type: "fill", script: "hiragana" },
  { jp: "彼は＿＿です", answer: "いしゃ", romaji: "isha", en: "He is a doctor", type: "fill", script: "hiragana" },
  { jp: "彼女は＿＿です", answer: "がくせい", romaji: "gakusei", en: "She is a student", type: "fill", script: "hiragana" },
  { jp: "私は＿＿をします", answer: "げーむ", romaji: "geemu", en: "I play games", type: "fill", script: "katakana" },
  { jp: "猫が＿＿です", answer: "すき", romaji: "suki", en: "I like cats", type: "fill", script: "hiragana" },

  // -------- Multiple Choice Questions --------
  { jp: "猫が好きです", choices: ["I like cats", "I eat cats", "I have a cat"], correct: "I like cats", type: "choice" },
  { jp: "彼女は学生です", choices: ["She is a teacher", "She is a student", "She is a doctor"], correct: "She is a student", type: "choice" },
  { jp: "今日は暑いです", choices: ["It is cold today", "It is hot today", "It is raining today"], correct: "It is hot today", type: "choice" },
  { jp: "彼は先生です", choices: ["He is a student", "He is a teacher", "He is a doctor"], correct: "He is a teacher", type: "choice" },
  { jp: "今日は雨です", choices: ["It is sunny today", "It is raining today", "It is cold today"], correct: "It is raining today", type: "choice" },
  { jp: "私はパンを食べます", choices: ["I eat bread", "I eat rice", "I eat fish"], correct: "I eat bread", type: "choice" },
  { jp: "私はお茶を飲みます", choices: ["I drink tea", "I drink water", "I drink juice"], correct: "I drink tea", type: "choice" },
  { jp: "彼女は先生です", choices: ["She is a teacher", "She is a student", "She is a doctor"], correct: "She is a teacher", type: "choice" },
  { jp: "私は映画を見ます", choices: ["I watch a movie", "I watch TV", "I read a book"], correct: "I watch a movie", type: "choice" },
  { jp: "彼は医者です", choices: ["He is a student", "He is a teacher", "He is a doctor"], correct: "He is a doctor", type: "choice" },
  { jp: "今日は晴れです", choices: ["It is sunny today", "It is cold today", "It is hot today"], correct: "It is sunny today", type: "choice" },
  { jp: "私は手紙を書きます", choices: ["I write a letter", "I write a book", "I write music"], correct: "I write a letter", type: "choice" },
  { jp: "彼は車を運転します", choices: ["He drives a car", "He drives a bike", "He drives a train"], correct: "He drives a car", type: "choice" },
  { jp: "私は魚を食べます", choices: ["I eat fish", "I eat meat", "I eat bread"], correct: "I eat fish", type: "choice" },
  { jp: "私は音楽を聞きます", choices: ["I listen to music", "I listen to TV", "I listen to books"], correct: "I listen to music", type: "choice" },
  { jp: "今日は寒いです", choices: ["It is cold today", "It is hot today", "It is raining today"], correct: "It is cold today", type: "choice" },
  { jp: "私は水を飲みます", choices: ["I drink water", "I drink tea", "I drink juice"], correct: "I drink water", type: "choice" },
  { jp: "私は本を読みます", choices: ["I read a book", "I read a newspaper", "I read a magazine"], correct: "I read a book", type: "choice" },
  { jp: "彼は学校へ行きます", choices: ["He goes to school", "He goes to work", "He goes home"], correct: "He goes to school", type: "choice" },
  { jp: "私はゲームをします", choices: ["I play games", "I play music", "I play sports"], correct: "I play games", type: "choice" }
];

let score = 0;
let currentQ = {};
let lastQIndex = -1;

// ------------------------------
// Romaji → Kana Converter
// ------------------------------
const romajiMap = {
  "a":"あ","i":"い","u":"う","e":"え","o":"お",
  "ka":"か","ki":"き","ku":"く","ke":"け","ko":"こ","kya":"きゃ","kyu":"きゅ","kyo":"きょ",
  "sa":"さ","shi":"し","su":"す","se":"せ","so":"そ","sha":"しゃ","shu":"しゅ","sho":"しょ",
  "ta":"た","chi":"ち","tsu":"つ","te":"て","to":"と","cha":"ちゃ","chu":"ちゅ","cho":"ちょ",
  "na":"な","ni":"に","nu":"ぬ","ne":"ね","no":"の","nya":"にゃ","nyu":"にゅ","nyo":"にょ",
  "ha":"は","hi":"ひ","fu":"ふ","he":"へ","ho":"ほ","hya":"ひゃ","hyu":"ひゅ","hyo":"ひょ",
  "ma":"ま","mi":"み","mu":"む","me":"め","mo":"も","mya":"みゃ","myu":"みゅ","myo":"みょ",
  "ya":"や","yu":"ゆ","yo":"よ",
  "ra":"ら","ri":"り","ru":"る","re":"れ","ro":"ろ","rya":"りゃ","ryu":"りゅ","ryo":"りょ",
  "wa":"わ","wo":"を",
  "ga":"が","gi":"ぎ","gu":"ぐ","ge":"げ","go":"ご","gya":"ぎゃ","gyu":"ぎゅ","gyo":"ぎょ",
  "za":"ざ","ji":"じ","zu":"ず","ze":"ぜ","zo":"ぞ","ja":"じゃ","ju":"じゅ","jo":"じょ",
  "da":"だ","de":"で","do":"ど","di":"ぢ","du":"づ",
  "ba":"ば","bi":"び","bu":"ぶ","be":"べ","bo":"ぼ","bya":"びゃ","byu":"びゅ","byo":"びょ",
  "pa":"ぱ","pi":"ぴ","pu":"ぷ","pe":"ぺ","po":"ぽ","pya":"ぴゃ","pyu":"ぴゅ","pyo":"ぴょ",
  "n":"ん","xtsu":"っ","ltsu":"っ"
};

function romajiToHiragana(input) {
  input = input.toLowerCase();
  let result = "";
  for (let i = 0; i < input.length;) {
    if (i + 1 < input.length && input[i] === input[i+1] && /[bcdfghjklmnpqrstvwxyz]/.test(input[i])) {
      result += "っ"; i++; continue;
    }
    let three = input.substring(i, i+3);
    if (romajiMap[three]) { result += romajiMap[three]; i+=3; continue; }
    let two = input.substring(i, i+2);
    if (romajiMap[two]) { result += romajiMap[two]; i+=2; continue; }
    let one = input.substring(i, i+1);
    if (romajiMap[one]) { result += romajiMap[one]; i+=1; continue; }
    result += input[i]; i++;
  }
  return result;
}

function hiraganaToKatakana(str) {
  return str.replace(/[\u3041-\u3096]/g, ch =>
    String.fromCharCode(ch.charCodeAt(0) + 0x60)
  );
}

function romajiToKana(input, script) {
  let hiragana = romajiToHiragana(input);
  if (script === "katakana") return hiraganaToKatakana(hiragana);
  return hiragana;
}

// ------------------------------
// Start button
// ------------------------------
document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("homepage").style.display = "none";
  document.getElementById("gameArea").style.display = "block";
  nextQuestion();
});

// ------------------------------
// Real-time romaji → kana conversion
// ------------------------------
const inputBox = document.getElementById("answer");
inputBox.addEventListener("input", () => {
  if (currentQ.type === "fill" || currentQ.type === "typing") {
    const cursorPos = inputBox.selectionStart;
    const script = currentQ.script || "hiragana";
    inputBox.value = romajiToKana(inputBox.value, script);
    inputBox.setSelectionRange(cursorPos, cursorPos);
  }
});

// ------------------------------
// Load a random question (no consecutive repeats)
// ------------------------------
function nextQuestion() {
  let index;
  do {
    index = Math.floor(Math.random() * questions.length);
  } while (index === lastQIndex && questions.length > 1);
  lastQIndex = index;
  currentQ = questions[index];

  const sentenceEl = document.getElementById("sentence");
  const answerEl = document.getElementById("answer");

  sentenceEl.innerHTML = currentQ.jp;
  answerEl.value = "";
  answerEl.style.display = (currentQ.type === "choice") ? "none" : "inline-block";
  answerEl.placeholder = (currentQ.type === "typing") ? "Escreve o que vês 🙂" : "";

  if (currentQ.type === "choice") {
    const btns = currentQ.choices.map(c => `<button onclick="checkChoice('${c}')">${c}</button>`).join("");
    sentenceEl.innerHTML += "<br>" + btns;
  }
}

// ------------------------------
// Check answers
// ------------------------------
function checkAnswer() {
  const ans = inputBox.value.trim();

  if (currentQ.type === "typing") {
    if (ans === currentQ.jp) {
      increaseScore();
    } else {
      decreaseScore();
      const romajiHint = currentQ.romaji ? `|\n${currentQ.romaji}` : "";
      alert(`❌ :( A resposta correta era:\n${currentQ.jp}\n${romajiHint}`);
      nextQuestion();
    }
  } else if (currentQ.type === "fill") {
    if (ans === currentQ.answer) {
      increaseScore();
    } else {
      decreaseScore();
      const romajiHint = currentQ.romaji ? `|\n${currentQ.romaji}` : "";
      alert(`❌ :( A resposta correta era:\n${currentQ.answer}\n${romajiHint}`);
      nextQuestion();
    }
  }
}

function checkChoice(choice) {
  if (choice === currentQ.correct) {
    increaseScore();
  } else {
    decreaseScore();
    alert(`❌ :( A resposta correta era:\n${currentQ.correct}`);
    nextQuestion();
  }
}

// ------------------------------
// Score & stickers
// ------------------------------
function increaseScore() {
  score++;
  document.getElementById("score").innerText = score;
  if (score % 3 === 0) unlockSticker();
  alert("✅ Correct!");
  nextQuestion();
}

function decreaseScore() {
  score--;
  if (score < 0) score = 0;
  document.getElementById("score").innerText = score;
}

function unlockSticker() {
  const stickers = ["🐱","🍣","🎌","🍵","🌸"];
  const newSticker = stickers[Math.floor(Math.random() * stickers.length)];
  document.getElementById("stickers").innerHTML += `<span class="sticker">${newSticker}</span>`;
}
