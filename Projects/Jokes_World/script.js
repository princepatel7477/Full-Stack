const $ = (id) => document.getElementById(id);

const setupEl = $("setup");
const punchlineEl = $("punchline");
const languageSelect = $("language");
const intervalSelect = $("interval");
const nextBtn = $("nextBtn");
const autoToggle = $("autoToggle");
const notice = $("notice");

const hindiJokes = [
  ["टीचर: बताओ, बिजली कहाँ से आती है?","स्टूडेंट: मामा के घर से! टीचर: कैसे? स्टूडेंट: जब भी बिजली जाती है, पापा कहते हैं—सालों ने फिर काट दी!"],
  ["पप्पू: डॉक्टर साहब, मुझे भूलने की बीमारी है।","डॉक्टर: कब से? पप्पू: कब से क्या?"],
  ["टीचर: इतनी देर से स्कूल क्यों आए?","स्टूडेंट: रास्ते में बोर्ड लगा था—आगे स्कूल है, धीरे चलें!"],
  ["दोस्त: तुम्हारी पढ़ाई कैसी चल रही है?","पप्पू: बस चलते-चलते रास्ता भूल गई है!"],
  ["मम्मी: फोन छोड़कर पढ़ाई कर लो।","बेटा: मम्मी, फोन में ही तो पढ़ाई का वीडियो चल रहा है… बस वीडियो के बाद वाला वीडियो भी पढ़ना पड़ता है!"],
  ["टीचर: अगर पृथ्वी गोल है तो गिरते क्यों नहीं?","स्टूडेंट: मैम, हम सब चिपके हुए हैं—गुरुत्वाकर्षण Fevicol है!"],
  ["पापा: रिजल्ट कैसा आया?","बेटा: प्रिंटिंग मिस्टेक है पापा, नंबर उल्टे छप गए होंगे!"],
  ["दोस्त: जिम क्यों नहीं जाते?","मैं: रोज़ जाता हूँ… Google Maps पर रास्ता देखने!"],
  ["टीचर: सबसे ज्यादा नशा किस चीज़ में होता है?","स्टूडेंट: किताबों में, खोलते ही नींद आ जाती है!"],
  ["पत्नी: सुनो, मेरी याददाश्त बहुत कमजोर हो गई है।","पति: कब से? पत्नी: कब से क्या?"],
  ["पप्पू: वाई-फाई का पासवर्ड क्या है?","दुकानदार: पहले कुछ ऑर्डर करो। पप्पू: ठीक है, एक पासवर्ड दे दो!"],
  ["टीचर: बताओ, मेहनत का फल क्या होता है?","स्टूडेंट: आम… क्योंकि मेहनत करने वाला आम आदमी ही होता है!"],
  ["दोस्त: तू इतना खुश क्यों है?","मैं: आज अलार्म बजने से पहले उठ गया। दोस्त: वाह! मैं: हाँ, अलार्म बंद करने के लिए!"],
  ["मम्मी: बाजार से धनिया ले आना और सुन, पैसे संभालकर रखना।","बेटा: ठीक है। मम्मी: धनिया कहाँ है? बेटा: पैसे संभालकर रख लिए!"],
  ["टीचर: चाँद पर पहला कदम किसने रखा?","स्टूडेंट: नील आर्मस्ट्रांग ने। टीचर: दूसरा कदम? स्टूडेंट: दूसरे पैर ने!"],
  ["दोस्त: तुम्हारा फोन इतना गर्म क्यों है?","मैं: उसमें बहुत सारे रिश्ते हैं… सबकी कॉल आती रहती है!"],
  ["पापा: दिनभर क्या करते रहते हो?","बेटा: कुछ नहीं पापा। पापा: तो थक कैसे जाते हो? बेटा: कुछ नहीं करते-करते!"],
  ["टीचर: पानी का फॉर्मूला बताओ।","स्टूडेंट: H I J K L M N O. टीचर: ये क्या है? स्टूडेंट: H to O!"],
  ["दोस्त: तुम्हारी लाइफ में कोई टेंशन है?","मैं: हाँ, मोबाइल 1% पर है और चार्जर दूसरे कमरे में!"],
  ["टीचर: होमवर्क कहाँ है?","स्टूडेंट: मैम, घर पर ही है… इसलिए तो होमवर्क कहते हैं!"]
];

let timer = null;
let autoEnabled = true;
let loading = false;
let currentJoke = null;
let jokeCount = 0;
let noticeTimer;

function showNotice(message) {
  notice.textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => notice.textContent = "", 2200);
}

function getSaved() {
  try { return JSON.parse(localStorage.getItem("jokesWorldSaved") || "[]"); }
  catch { return []; }
}

function storeSaved(items) {
  localStorage.setItem("jokesWorldSaved", JSON.stringify(items));
  renderSaved();
}

function renderJoke(joke) {
  currentJoke = joke;
  jokeCount += 1;
  setupEl.textContent = joke.setup;
  punchlineEl.textContent = joke.punchline;
  $("counter").textContent = `JOKE #${String(jokeCount).padStart(3, "0")}`;
  $("emoji").textContent = ["😂", "🤣", "😄", "🤭", "😎"][((jokeCount - 1) % 5)];
  $("punchLabel").textContent = languageSelect.value === "hi" ? "मज़ेदार जवाब" : "THE PUNCHLINE";
}

async function getJoke() {
  if (loading) return;
  loading = true;
  nextBtn.disabled = true;
  setupEl.textContent = languageSelect.value === "hi" ? "एक मज़ेदार चुटकुला ढूँढ रहे हैं..." : "Finding a fresh laugh...";
  punchlineEl.textContent = "";

  try {
    let joke;
    if (languageSelect.value === "hi") {
      const pair = hindiJokes[Math.floor(Math.random() * hindiJokes.length)];
      joke = { setup: pair[0], punchline: pair[1], language: "hi", type: "built-in" };
    } else {
      const response = await fetch("https://official-joke-api.appspot.com/random_joke");
      if (!response.ok) throw new Error("API unavailable");
      const data = await response.json();
      joke = { setup: data.setup, punchline: data.punchline, language: "en", type: "api" };
    }
    renderJoke(joke);
  } catch {
    setupEl.textContent = languageSelect.value === "hi" ? "चुटकुला लोड नहीं हो पाया।" : "Couldn't load a joke right now.";
    punchlineEl.textContent = languageSelect.value === "hi" ? "कृपया दोबारा कोशिश करें।" : "Please check your internet and try again.";
  } finally {
    loading = false;
    nextBtn.disabled = false;
  }
}

function startAuto() {
  clearInterval(timer);
  timer = setInterval(getJoke, Number(intervalSelect.value));
  autoEnabled = true;
  autoToggle.classList.add("on");
  autoToggle.setAttribute("aria-label", "Pause auto jokes");
  $("autoStatus").textContent = `A new ${languageSelect.value === "hi" ? "Hindi" : "English"} joke every ${Number(intervalSelect.value) / 1000} seconds`;
}

function stopAuto() {
  clearInterval(timer);
  timer = null;
  autoEnabled = false;
  autoToggle.classList.remove("on");
  autoToggle.setAttribute("aria-label", "Start auto jokes");
  $("autoStatus").textContent = "Auto jokes are paused";
}

function saveJoke(joke, message = "Joke saved to your collection!") {
  if (!joke) return;
  const saved = getSaved();
  const exists = saved.some(item => item.setup === joke.setup && item.punchline === joke.punchline);
  if (exists) return showNotice("This joke is already saved!");
  saved.unshift({ ...joke, id: Date.now() });
  storeSaved(saved);
  showNotice(message);
}

function renderSaved() {
  const saved = getSaved();
  $("savedCount").textContent = saved.length;
  const list = $("savedList");
  if (!saved.length) {
    list.innerHTML = '<div class="empty-state"><span>📚</span><strong>Your collection is waiting!</strong><p>Save a joke you love or write your own.</p></div>';
    return;
  }
  list.replaceChildren();
  saved.forEach(item => {
    const article = document.createElement("article");
    article.className = "saved-item";
    const top = document.createElement("div");
    top.className = "saved-item-top";
    const lang = document.createElement("span");
    lang.className = "saved-lang";
    lang.textContent = item.language === "hi" ? "हिन्दी" : "ENGLISH";
    const actions = document.createElement("div");
    actions.className = "saved-actions";
    const copy = document.createElement("button");
    copy.textContent = "Copy";
    copy.addEventListener("click", () => copyText(`${item.setup}\n${item.punchline}`));
    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.addEventListener("click", () => storeSaved(getSaved().filter(j => j.id !== item.id)));
    actions.append(copy, remove);
    top.append(lang, actions);
    const setup = document.createElement("p");
    setup.textContent = item.setup;
    const punchline = document.createElement("p");
    punchline.className = "saved-answer";
    punchline.textContent = item.punchline;
    article.append(top, setup, punchline);
    list.append(article);
  });
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showNotice("Copied!");
  } catch {
    showNotice("Clipboard is not available in this browser.");
  }
}

nextBtn.addEventListener("click", getJoke);
$("saveCurrent").addEventListener("click", () => saveJoke(currentJoke));
$("copyCurrent").addEventListener("click", () => currentJoke && copyText(`${currentJoke.setup}\n${currentJoke.punchline}`));
$("shareCurrent").addEventListener("click", async () => {
  if (!currentJoke) return;
  const text = `${currentJoke.setup}\n${currentJoke.punchline}`;
  if (navigator.share) {
    try { await navigator.share({ title: "A joke for you!", text }); }
    catch (error) { if (error.name !== "AbortError") showNotice("Sharing failed."); }
  } else copyText(text);
});

autoToggle.addEventListener("click", () => autoEnabled ? stopAuto() : startAuto());
intervalSelect.addEventListener("change", () => autoEnabled && startAuto());

languageSelect.addEventListener("change", () => {
  $("formLanguage").textContent = `Language: ${languageSelect.value === "hi" ? "हिन्दी" : "English"}`;
  $("mySetup").placeholder = languageSelect.value === "hi" ? "यहाँ चुटकुले का सवाल लिखें..." : "Write the setup or question...";
  $("myPunchline").placeholder = languageSelect.value === "hi" ? "यहाँ मज़ेदार जवाब लिखें..." : "Write the funny ending...";
  if (autoEnabled) startAuto();
  getJoke();
});

$("jokeForm").addEventListener("submit", event => {
  event.preventDefault();
  const setup = $("mySetup").value.trim();
  const punchline = $("myPunchline").value.trim();
  if (!setup || !punchline) return;
  saveJoke({ setup, punchline, language: languageSelect.value, type: "custom" }, "Your joke has been saved!");
  $("jokeForm").reset();
});

$("clearSaved").addEventListener("click", () => {
  if (!getSaved().length) return showNotice("Your collection is already empty.");
  if (confirm("Delete all saved jokes from this browser?")) {
    localStorage.removeItem("jokesWorldSaved");
    renderSaved();
    showNotice("All saved jokes cleared.");
  }
});

renderSaved();
getJoke();
startAuto();
