/* Multi-page Sunday School app — The Tower of Babel */

const PAGES = ["home", "worship", "story", "verse", "game", "copy"];

const STORY = [
  {
    title: "同一种语言",
    img: "assets/new-story-1.png",
    alt: "大洪水过后，人们住在一起",
    bubble: "",
    lines: [
      "很久以前，大洪水过后，",
      "世界上的人都住在一起。",
      "大家说同一种语言，沟通很容易。",
    ],
    ask: "一起说：「我们说同一种话！」",
    words: ["语言", "一起"],
    teacher:
      "创世记 11:1。洪水过后，人类仍是一个大家庭。强调：大家能听懂彼此，一起生活。",
  },
  {
    title: "来到示拿",
    img: "assets/new-story-2.png",
    alt: "人们来到示拿平原",
    bubble: "我们走到平原上。",
    lines: [
      "有一天，大家来到示拿平原。",
      "那里又宽又平，适合安家。",
      "人们决定在这里一起住下来。",
    ],
    ask: "张开双手：「好大的平原！」",
    words: ["示拿", "平原"],
    teacher:
      "创世记 11:2。示拿是一片平原。神本来希望人分散各地、照顾全地。先让孩子看见这片宽阔的地。",
  },
  {
    title: "建造巴别塔",
    img: "assets/new-story-3.png",
    alt: "人们用砖头建造高塔",
    bubble: "来吧，我们建造一座塔！",
    lines: [
      "人们用泥土烧成砖头。",
      "他们要造一座高耸入云的塔。",
      "他们想让全天下都看见自己很了不起。",
    ],
    ask: "做搬砖头的动作：「一块、两块！」",
    words: ["砖头", "巴别塔"],
    teacher:
      "创世记 11:3-4。轻轻讲骄傲：聪明是好事，但只想炫耀自己，就会离开神的安排。不要吓孩子。",
  },
  {
    title: "神下来观看",
    img: "assets/new-story-4.png",
    alt: "神从天上看巴别塔和城市",
    bubble: "",
    lines: [
      "神希望人分散各地，照顾世界。",
      "可是人们骄傲，不肯听神的安排。",
      "神从天上下来，观看这座城和塔。",
    ],
    ask: "抬头看看：「神都看见了。」",
    words: ["骄傲", "建造"],
    teacher:
      "创世记 11:5-6。神观看，不是因为看不见，而是要处理人的骄傲。语气平静，不要讲成可怕的审判故事。",
  },
  {
    title: "语言变乱了",
    img: "assets/new-story-5.png",
    alt: "工地上的人彼此听不懂",
    bubble: "你在说什么？",
    lines: [
      "神变乱了人们的语言。",
      "有人喊「递砖头」，别人却听不懂。",
      "工地乱成一团，高塔再也建不下去。",
    ],
    ask: "捂住耳朵，再摊开手：「听不懂！」",
    words: ["变乱", "听不懂"],
    teacher:
      "创世记 11:7-8。可用有趣的方式：一人说「砖头」，另一人做出听不懂的表情。重点是合作停下来了。",
  },
  {
    title: "分散到各地",
    img: "assets/new-story-6.png",
    alt: "家人离开未完成的巴别塔",
    bubble: "巴别就是变乱。",
    lines: [
      "大家放下砖头，寻找听得懂的同伴。",
      "他们带着家人，分散到世界各地。",
      "那座没建完的塔，就叫巴别塔。",
    ],
    ask: "向不同方向挥手：「再见，我们去新地方！」",
    words: ["分散", "国家"],
    teacher:
      "创世记 11:8-9。巴别意思是变乱。从此有了许多语言和国家。神仍看顾分散各地的人。",
  },
  {
    title: "我们学到什么",
    img: "assets/new-lesson.png",
    alt: "小朋友抬头仰望耶和华",
    bubble: "",
    lines: [
      "骄傲建造高塔，并不能让人靠近神。",
      "谦卑比炫耀更重要。我们要等候耶和华。",
      "凡等候耶和华的，耶和华必施恩给他。",
    ],
    ask: "一起说金句：「耶和华必施恩给他。」",
    words: ["金句", "谦卑"],
    teacher:
      "这是故事里的小结。请孩子用自己的话说：不要骄傲、要谦卑、要等候耶和华。金句是耶利米哀歌 3:25。",
  },
];

const WORD_DETAILS = {
  语言: {
    title: "语言",
    body: "语言就是我们说话用的话。起初大家都说同一种语言，后来神变乱了天下的语言。",
  },
  一起: {
    title: "一起",
    body: "一起就是大家在同一个地方。洪水过后，人们住在一起，彼此沟通很容易。",
  },
  示拿: {
    title: "示拿",
    body: "示拿是一片平原的名字。人们走到那里，就在那片宽阔的地上住下来。",
  },
  平原: {
    title: "平原",
    body: "平原是又宽又平的土地。示拿平原很大，人们可以在那里建造城市。",
  },
  砖头: {
    title: "砖头",
    body: "人们把泥土烧成砖头，一块一块叠起来，用来建造城市和高塔。",
  },
  巴别塔: {
    title: "巴别塔",
    body: "巴别塔是人们想建到天上的高塔。巴别就是变乱的意思，因为神在那里变乱了语言。",
  },
  骄傲: {
    title: "骄傲",
    body: "骄傲就是只想炫耀自己、不听神的安排。聪明是好事，骄傲却会让人离开神。",
  },
  建造: {
    title: "建造",
    body: "建造就是一起动手把东西做起来。团结合作很好，但要用来做合神心意的事。",
  },
  变乱: {
    title: "变乱",
    body: "变乱就是忽然变得不一样、听不懂。神变乱语言，高塔就建不下去了。",
  },
  听不懂: {
    title: "听不懂",
    body: "听不懂就是别人说话，自己却不明白。语言变乱以后，工地上谁也听不懂谁。",
  },
  分散: {
    title: "分散",
    body: "分散就是离开同一个地方，往各地去住。人们找到听得懂的同伴，就带着家人离开。",
  },
  国家: {
    title: "国家",
    body: "人们分散以后，世界上有了许多语言，也有了许多国家和民族。",
  },
  金句: {
    title: "金句",
    body: "金句是要记住的圣经话语。今天的金句是：耶和华必施恩给他。",
  },
  谦卑: {
    title: "谦卑",
    body: "谦卑就是不炫耀自己，愿意等候耶和华。谦卑比骄傲更蒙神喜悦。",
  },
};

const MATCH_PAIRS = [
  { id: "language", a: "语言", b: "同一种话", ok: "起初大家都说同一种语言！", hint: "💡 提示：语言 ❤️ 同一种话" },
  { id: "plain", a: "示拿", b: "大平原", ok: "人们来到示拿平原！", hint: "💡 提示：示拿 ❤️ 大平原" },
  { id: "tower", a: "巴别塔", b: "高耸入云", ok: "人们要建造高耸入云的塔！", hint: "💡 提示：巴别塔 ❤️ 高耸入云" },
  { id: "pride", a: "骄傲", b: "炫耀自己", ok: "骄傲的人想炫耀自己！", hint: "💡 提示：骄傲 ❤️ 炫耀自己" },
  { id: "confuse", a: "变乱", b: "听不懂", ok: "语言变乱，大家就听不懂！", hint: "💡 提示：变乱 ❤️ 听不懂" },
  { id: "verse", a: "金句", b: "必施恩给他", ok: "耶和华必施恩给他！", hint: "💡 提示：金句 ❤️ 必施恩给他" },
];

const VERSE_LEVELS = {
  young: {
    label: "啓幼級 · 1–6岁",
    zh: "「耶和华必施恩给他。」",
    zhShort: "耶和华必施恩给他",
    en: "“The LORD is good to those who look to Him.”",
    ref: "——耶利米哀歌三 25—— · Lamentations 3:25",
    refShort: "耶利米哀歌 3:25",
    homeEyebrow: "本周课程 · 创世记 11 · 耶利米哀歌 3:25",
    explain1:
      "人骄傲建造巴别塔，神却看顾等候祂的人（耶利米哀歌三 25）。",
    explain2: "我们抬头仰望耶和华，祂必施恩。",
    path: ["耶", "和", "华", "必", "施", "恩", "给", "他"],
    decoys: ["你", "吗", "火", "鸟", "跑", "看"],
    audio: [
      "assets/audio/verse-young-zh.mp3",
      "assets/audio/verse-young-en.mp3",
      "assets/audio/verse-young-ref-zh.mp3",
      "assets/audio/verse-young-ref-en.mp3",
    ],
    completeSfx: "assets/audio/sfx-complete-young.mp3",
  },
  older: {
    label: "初小級 · 7–8岁",
    zh: "「凡等候耶和华，心里寻求他的，耶和华必施恩给他。」",
    zhShort: "凡等候耶和华，心里寻求他的，耶和华必施恩给他",
    en: "“The LORD is good to those who look to Him.”",
    ref: "——耶利米哀歌三 25—— · Lamentations 3:25",
    refShort: "耶利米哀歌 3:25",
    homeEyebrow: "本周课程 · 创世记 11 · 耶利米哀歌 3:25",
    explain1:
      "教材金句：「凡等候耶和华，心里寻求他的，耶和华必施恩给他。」（耶利米哀歌三 25）。",
    explain2: "巴别塔的人想靠自己升高。我们却要等候耶和华、心里寻求祂。",
    path: ["凡", "等", "候", "耶", "和", "华", "心", "里", "寻", "求", "他", "的", "耶", "和", "华", "必", "施", "恩", "给", "他"],
    decoys: ["你", "吗", "火", "鸟", "跑", "看"],
    audio: [
      "assets/audio/verse-older-zh.mp3",
      "assets/audio/verse-older-en.mp3",
      "assets/audio/verse-older-ref-zh.mp3",
      "assets/audio/verse-older-ref-en.mp3",
    ],
    completeSfx: "assets/audio/sfx-complete-older.mp3",
  },
};

let verseLevel = "young";
try {
  const saved = sessionStorage.getItem("verseLevel");
  if (saved === "young" || saved === "older") verseLevel = saved;
} catch (_) {
  /* ignore */
}

function getVerse() {
  return VERSE_LEVELS[verseLevel] || VERSE_LEVELS.young;
}

function currentPathAnswer() {
  return getVerse().path;
}

function currentPathDecoys() {
  return getVerse().decoys;
}

function setVerseLevel(level) {
  if (!VERSE_LEVELS[level]) return;
  verseLevel = level;
  try {
    sessionStorage.setItem("verseLevel", level);
  } catch (_) {
    /* ignore */
  }
  applyVerseLevel();
  if (document.getElementById("page-verse")?.classList.contains("is-active")) {
    setupPathGame();
  }
}

function applyVerseLevel() {
  const v = getVerse();
  document.querySelectorAll(".level-btn").forEach((btn) => {
    btn.classList.toggle("is-on", btn.dataset.level === verseLevel);
  });

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("home-eyebrow", v.homeEyebrow);
  setText("home-verse-card", v.zhShort);
  setText("verse-zh", v.zh);
  setText("verse-en", v.en);
  setText("verse-ref", v.ref);
  setText("verse-explain-1", v.explain1);
  setText("verse-explain-2", v.explain2);
  setText("copy-zh", v.zh);
  setText("copy-en", v.en);
  setText("copy-ref", v.ref);
  setText("bible-gem-verse", v.zh);
}

document.body.addEventListener("click", (e) => {
  const btn = e.target.closest(".level-btn");
  if (!btn) return;
  e.preventDefault();
  setVerseLevel(btn.dataset.level);
});

/* ---------- routing ---------- */
const nav = document.getElementById("site-nav");
const navToggle = document.getElementById("nav-toggle");

function showPage(name) {
  if (!PAGES.includes(name)) name = "home";

  if (typeof stopKidsAudio === "function") stopKidsAudio();

  document.querySelectorAll(".page").forEach((page) => {
    const active = page.dataset.page === name;
    page.classList.toggle("is-active", active);
    page.hidden = !active;
  });

  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.nav === name);
  });

  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.toggle("is-storybook", name === "story");
  closeSectionMenu();
  closePrayerPop();
  if (name !== "story") hideBibleGem();
  window.scrollTo({ top: 0, behavior: "instant" in document.documentElement.style ? "instant" : "auto" });

  if (name === "worship") setupWorship();
  else stopWorshipVideo();

  if (name === "story") renderStory();
  if (name === "verse") setupPathGame();
  if (name === "game") setupGameHub();
}

function pageFromHash() {
  const hash = (location.hash || "#home").replace("#", "");
  if (hash === "quiz") return "game";
  return PAGES.includes(hash) ? hash : "home";
}

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

document.body.addEventListener("click", (e) => {
  const link = e.target.closest("[data-nav]");
  if (!link) return;
  e.preventDefault();
  const name = link.dataset.nav;
  location.hash = name;
  showPage(name);
});

window.addEventListener("hashchange", () => showPage(pageFromHash()));

/* ---------- worship ---------- */
const WORSHIP_SONGS = [
  {
    id: "_AEfTT4Etow",
    title: "美好的创造",
    hint: "拍手唱歌",
    embedTitle: "【美好的創造 Beautifully Made】敬拜MV - 讚美之泉兒童敬拜讚美 (10)",
    lyrics: [
      "请看影片，一起唱。",
      "神创造了我，我要欢喜赞美。",
    ],
  },
  {
    id: "0MWwOBy-zzY",
    title: "不动摇的信心",
    hint: "刚强壮胆",
    embedTitle: "【不動搖的信心 Unshakeable Faith】敬拜MV - 讚美之泉兒童敬拜讚美 (12)",
    lyrics: [
      "请看影片，一起唱。",
      "神的应许不改变，我们要坚定相信。",
    ],
  },
  {
    id: "KH7FTAeHSj4",
    title: "太阳出来了",
    hint: "微笑赞美",
    embedTitle: "【太陽出來了 The Sun Is Shining Now】敬拜MV - 讚美之泉兒童敬拜讚美 (12)",
    lyrics: [
      "请看影片，一起唱。",
      "耶稣爱我们，心里可以欢喜。",
    ],
  },
];

let worshipIndex = 0;
const worshipPicks = document.getElementById("worship-picks");
const worshipIframe = document.getElementById("worship-iframe");
const worshipLyrics = document.getElementById("worship-lyrics");
const worshipTitle = document.getElementById("worship-title");
const worshipPrev = document.getElementById("worship-prev");
const worshipNext = document.getElementById("worship-next");

const worshipFrame = document.getElementById("worship-frame");
const worshipFullscreenBtn = document.getElementById("worship-fullscreen");
const worshipYtOpen = document.getElementById("worship-yt-open");
const worshipYtThumb = document.getElementById("worship-yt-thumb");
const worshipOpenNote = document.getElementById("worship-open-note");

function canEmbedYoutube() {
  return location.protocol === "http:" || location.protocol === "https:";
}

function youtubeWatchUrl(videoId) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

function youtubeThumbUrl(videoId) {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

function worshipEmbedUrl(videoId, autoplay = false) {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    fs: "1",
    controls: "1",
    enablejsapi: "1",
    autoplay: autoplay ? "1" : "0",
  });
  if (canEmbedYoutube() && location.origin && location.origin !== "null") {
    params.set("origin", location.origin);
  }
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

function isVideoFullscreen() {
  const el = document.fullscreenElement || document.webkitFullscreenElement;
  return el === worshipFrame || el === worshipIframe;
}

function bindWorshipLinks(song) {
  const watch = youtubeWatchUrl(song.id);
  if (worshipYtOpen) {
    worshipYtOpen.href = watch;
    worshipYtOpen.setAttribute("aria-label", `在 YouTube 播放 ${song.title}`);
  }
  if (worshipYtThumb) {
    worshipYtThumb.src = youtubeThumbUrl(song.id);
    worshipYtThumb.alt = song.title;
  }
}

function openWorshipOnYoutube() {
  const song = WORSHIP_SONGS[worshipIndex];
  if (!song) return;
  window.open(youtubeWatchUrl(song.id), "_blank", "noopener,noreferrer");
}

function loadWorshipVideo(autoplay) {
  const song = WORSHIP_SONGS[worshipIndex];
  if (!song) return;
  bindWorshipLinks(song);

  const embed = canEmbedYoutube();
  if (worshipOpenNote) worshipOpenNote.hidden = embed;
  if (worshipYtOpen) worshipYtOpen.hidden = embed;
  if (worshipIframe) worshipIframe.hidden = !embed;
  if (worshipFrame) worshipFrame.classList.toggle("is-youtube-open", !embed);
  if (worshipFullscreenBtn) {
    worshipFullscreenBtn.textContent = embed ? "全屏播放" : "在 YouTube 打开";
  }

  if (!embed) {
    if (worshipIframe) worshipIframe.removeAttribute("src");
    return;
  }

  worshipIframe.setAttribute("allowfullscreen", "");
  worshipIframe.allowFullscreen = true;
  worshipIframe.setAttribute(
    "allow",
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
  );
  worshipIframe.title = song.embedTitle;
  worshipIframe.src = worshipEmbedUrl(song.id, autoplay);
}

async function enterVideoFullscreen() {
  if (!canEmbedYoutube()) {
    openWorshipOnYoutube();
    return;
  }
  if (isVideoFullscreen()) return;
  const target = worshipIframe || worshipFrame;
  try {
    if (target.requestFullscreen) await target.requestFullscreen();
    else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen();
  } catch (_) {
    if (worshipFrame && worshipFrame.requestFullscreen) {
      try {
        await worshipFrame.requestFullscreen();
      } catch (err) {
        /* browser blocked fullscreen */
      }
    }
  }
}

function stopWorshipVideo() {
  if (worshipIframe) {
    worshipIframe.removeAttribute("src");
  }
  if (isVideoFullscreen()) {
    if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  }
}

function renderWorshipSong(index) {
  const song = WORSHIP_SONGS[index];
  if (!song || !worshipIframe || !worshipLyrics) return;
  worshipIndex = index;
  loadWorshipVideo(isVideoFullscreen());
  if (worshipTitle) worshipTitle.textContent = `${index + 1}. ${song.title}`;

  worshipLyrics.innerHTML = song.lyrics
    .map((line) => (line ? `<p>${line}</p>` : '<p class="worship-lyrics__gap" aria-hidden="true"></p>'))
    .join("");

  [...worshipPicks.querySelectorAll(".worship-pick")].forEach((btn, i) => {
    const on = i === index;
    btn.classList.toggle("is-on", on);
    btn.setAttribute("aria-selected", String(on));
    btn.tabIndex = on ? 0 : -1;
  });

  const atStart = index === 0;
  const atEnd = index === WORSHIP_SONGS.length - 1;
  if (worshipPrev) worshipPrev.disabled = atStart;
  if (worshipNext) worshipNext.textContent = atEnd ? "下一页：故事" : "下一首 →";
}

function setupWorship() {
  if (!worshipPicks) return;
  if (!worshipPicks.childElementCount) {
    WORSHIP_SONGS.forEach((song, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "worship-pick";
      btn.setAttribute("role", "tab");
      btn.innerHTML = `<strong>${i + 1}. ${song.title}</strong><em>${song.hint}</em>`;
      btn.addEventListener("click", () => renderWorshipSong(i));
      worshipPicks.appendChild(btn);
    });
  }
  renderWorshipSong(worshipIndex);
}

function worshipNextAction() {
  if (worshipIndex < WORSHIP_SONGS.length - 1) renderWorshipSong(worshipIndex + 1);
  else {
    location.hash = "story";
    showPage("story");
  }
}

function worshipPrevAction() {
  if (worshipIndex > 0) renderWorshipSong(worshipIndex - 1);
}

if (worshipPrev) worshipPrev.addEventListener("click", worshipPrevAction);
if (worshipNext) worshipNext.addEventListener("click", worshipNextAction);
if (worshipFullscreenBtn) {
  worshipFullscreenBtn.addEventListener("click", () => {
    enterVideoFullscreen();
  });
}

/* ---------- story ---------- */
let storyIndex = 0;
let flipping = false;
const storyTitle = document.getElementById("story-title");
const storyLabel = document.getElementById("story-step-label");
const storyImg = document.getElementById("story-img");
const storyText = document.getElementById("story-text");
const storyAsk = document.getElementById("story-ask");
const teacherTipBody = document.getElementById("teacher-tip-body");
const storyPrev = document.getElementById("story-prev");
const storyNext = document.getElementById("story-next");
const storyPrevBtn = document.getElementById("story-prev-btn");
const storyNextBtn = document.getElementById("story-next-btn");
const flipbookFrame = document.getElementById("flipbook-frame");
const flipDots = document.getElementById("flip-dots");
const storyPageLeft = document.getElementById("story-page-left");
const storyPageRight = document.getElementById("story-page-right");
const storyWords = document.getElementById("story-words");
const storyWordDetail = document.getElementById("story-word-detail");
const bakScroll = document.getElementById("bak-scroll");
const storyReadHint = document.getElementById("story-read-hint");
let storyTextOpen = false;

function fillStoryContent(item) {
  if (storyTitle) storyTitle.textContent = item.title;
  if (storyLabel) storyLabel.textContent = `第 ${storyIndex + 1} 页 / 共 ${STORY.length} 页`;
  storyImg.src = item.img;
  storyImg.alt = item.alt;
  if (storyPageLeft) storyPageLeft.textContent = `${storyIndex + 1} / ${STORY.length}`;
  if (storyPageRight) storyPageRight.textContent = "";

  const bubble = item.bubble
    ? `<p class="story-bubble">${item.bubble}</p>`
    : "";
  storyText.innerHTML =
    bubble + item.lines.map((line) => `<p class="story-line">${line}</p>`).join("");

  if (item.ask) {
    storyAsk.hidden = false;
    storyAsk.textContent = item.ask;
  } else {
    storyAsk.hidden = true;
    storyAsk.textContent = "";
  }

  if (teacherTipBody) teacherTipBody.textContent = item.teacher || "";

  if (storyWords) {
    const words = item.words || [];
    storyWords.hidden = words.length === 0;
    storyWords.innerHTML = words
      .map((word) => `<button type="button" class="word-chip" data-word="${word}">${word}</button>`)
      .join("");
  }
  if (storyWordDetail) {
    storyWordDetail.hidden = true;
    storyWordDetail.textContent = "";
  }

  const atStart = storyIndex === 0;
  const atEnd = storyIndex === STORY.length - 1;
  storyPrev.disabled = atStart;
  if (storyPrevBtn) storyPrevBtn.disabled = atStart;
  if (storyNextBtn) storyNextBtn.textContent = atEnd ? "圣经宝石 →" : "下一页 →";
  storyNext.setAttribute("aria-label", atEnd ? "打开圣经宝石" : "下一页");
}

function setStoryTextOpen(open) {
  storyTextOpen = open;
  if (bakScroll) bakScroll.hidden = !open;
  if (storyBookBtn) storyBookBtn.setAttribute("aria-pressed", String(open));
  if (storyReadHint) storyReadHint.hidden = open;
  document.body.classList.toggle("is-reading", open);
}

function renderStory() {
  fillStoryContent(STORY[storyIndex]);
  setStoryTextOpen(storyTextOpen);
}

function buildFlipDots() {}

function goStory(nextIndex, dir = "next") {
  if (flipping) return;
  if (nextIndex < 0 || nextIndex >= STORY.length) return;
  if (nextIndex === storyIndex) return;

  flipping = true;
  const direction = nextIndex > storyIndex ? "next" : "prev";
  const animDir = dir === "auto" ? direction : dir;

  flipbookFrame.classList.remove("is-flip-next", "is-flip-prev");
  void flipbookFrame.offsetWidth;
  flipbookFrame.classList.add(animDir === "next" ? "is-flip-next" : "is-flip-prev");

  const mid = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 280;
  window.setTimeout(() => {
    storyIndex = nextIndex;
    fillStoryContent(STORY[storyIndex]);
  }, mid);

  window.setTimeout(() => {
    flipbookFrame.classList.remove("is-flip-next", "is-flip-prev");
    flipping = false;
  }, mid + 320);
}

function storyNextAction() {
  if (storyIndex < STORY.length - 1) goStory(storyIndex + 1, "next");
  else showBibleGem();
}

function storyPrevAction() {
  if (storyIndex > 0) goStory(storyIndex - 1, "prev");
}

storyPrev.addEventListener("click", storyPrevAction);
storyNext.addEventListener("click", storyNextAction);
if (storyPrevBtn) storyPrevBtn.addEventListener("click", storyPrevAction);
if (storyNextBtn) storyNextBtn.addEventListener("click", storyNextAction);

const sectionMenu = document.getElementById("section-menu");
const floatMenuBtn = document.getElementById("float-menu");
const storyMenuBtn = document.getElementById("story-menu-btn");
const sectionMenuClose = document.getElementById("section-menu-close");
const storyBookBtn = document.getElementById("story-book-btn");
const prayerPop = document.getElementById("prayer-pop");
const prayerPopClose = document.getElementById("prayer-pop-close");
const openPrayerBtn = document.getElementById("open-prayer");
const bibleGem = document.getElementById("bible-gem");
const bibleGemClose = document.getElementById("bible-gem-close");
const bibleGemContinue = document.getElementById("bible-gem-continue");
const bibleGemVerse = document.getElementById("bible-gem-verse");

function openSectionMenu() {
  if (!sectionMenu) return;
  sectionMenu.hidden = false;
}

function closeSectionMenu() {
  if (!sectionMenu) return;
  sectionMenu.hidden = true;
}

function openPrayerPop() {
  closeSectionMenu();
  if (prayerPop) prayerPop.hidden = false;
}

function closePrayerPop() {
  if (prayerPop) prayerPop.hidden = true;
}

function showBibleGem() {
  if (!bibleGem) return;
  if (bibleGemVerse) bibleGemVerse.textContent = getVerse().zh;
  bibleGem.hidden = false;
}

function hideBibleGem() {
  if (!bibleGem) return;
  bibleGem.hidden = true;
}

if (floatMenuBtn) floatMenuBtn.addEventListener("click", openSectionMenu);
if (storyMenuBtn) storyMenuBtn.addEventListener("click", openSectionMenu);
if (sectionMenuClose) sectionMenuClose.addEventListener("click", closeSectionMenu);
if (sectionMenu) {
  sectionMenu.addEventListener("click", (e) => {
    if (e.target === sectionMenu) closeSectionMenu();
  });
}
if (storyBookBtn) {
  storyBookBtn.addEventListener("click", () => setStoryTextOpen(!storyTextOpen));
}
if (openPrayerBtn) openPrayerBtn.addEventListener("click", openPrayerPop);
if (prayerPopClose) prayerPopClose.addEventListener("click", closePrayerPop);
if (prayerPop) {
  prayerPop.addEventListener("click", (e) => {
    if (e.target === prayerPop) closePrayerPop();
  });
}
if (bibleGemClose) bibleGemClose.addEventListener("click", hideBibleGem);
if (bibleGemContinue) {
  bibleGemContinue.addEventListener("click", () => {
    hideBibleGem();
    location.hash = "verse";
    showPage("verse");
  });
}

let touchX = null;
flipbookFrame.addEventListener(
  "touchstart",
  (e) => {
    touchX = e.changedTouches[0].clientX;
  },
  { passive: true }
);
flipbookFrame.addEventListener(
  "touchend",
  (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 50) return;
    if (dx < 0) storyNextAction();
    else storyPrevAction();
  },
  { passive: true }
);

document.addEventListener("keydown", (e) => {
  const storyPage = document.getElementById("page-story");
  if (!storyPage || !storyPage.classList.contains("is-active")) return;
  if (e.key === "ArrowRight") {
    e.preventDefault();
    storyNextAction();
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    storyPrevAction();
  }
});

buildFlipDots();

/* ---------- verse speech + path ---------- */
const speakBtn = document.getElementById("speak-verse");
const pathTrail = document.getElementById("path-trail");
const pathBuild = document.getElementById("path-build");
const pathFeedback = document.getElementById("path-feedback");
const pathUndo = document.getElementById("path-undo");
const pathReset = document.getElementById("path-reset");

let pathPicked = [];
let pathTiles = [];

/* Pre-recorded gentle kid-friendly neural audio only (no adult browser TTS) */
const CHAR_AUDIO = {
  凡: "assets/audio/char-fan.mp3",
  等: "assets/audio/char-deng.mp3",
  候: "assets/audio/char-hou.mp3",
  耶: "assets/audio/char-ye.mp3",
  和: "assets/audio/char-he.mp3",
  华: "assets/audio/char-hua.mp3",
  心: "assets/audio/char-xin.mp3",
  里: "assets/audio/char-li.mp3",
  寻: "assets/audio/char-xun.mp3",
  求: "assets/audio/char-qiu.mp3",
  他: "assets/audio/char-ta.mp3",
  的: "assets/audio/char-de.mp3",
  必: "assets/audio/char-bi.mp3",
  施: "assets/audio/char-shi.mp3",
  恩: "assets/audio/char-en.mp3",
  给: "assets/audio/char-gei.mp3",
  你: "assets/audio/char-ni.mp3",
  吗: "assets/audio/char-ma.mp3",
  火: "assets/audio/char-fire.mp3",
  鸟: "assets/audio/char-niao.mp3",
  跑: "assets/audio/char-pao.mp3",
  看: "assets/audio/char-kan.mp3",
};

const SFX_OK = "assets/audio/sfx-ok.mp3";
const SFX_NO = "assets/audio/sfx-no.mp3";

const WORD_AUDIO = {
  语言: "assets/audio/word-yuyan.mp3",
  一起: "assets/audio/word-yiqi.mp3",
  示拿: "assets/audio/word-shina.mp3",
  平原: "assets/audio/word-pingyuan.mp3",
  砖头: "assets/audio/word-zhuantou.mp3",
  巴别塔: "assets/audio/word-babieta.mp3",
  骄傲: "assets/audio/word-jiaoao.mp3",
  建造: "assets/audio/word-jianzao.mp3",
  变乱: "assets/audio/word-bianluan.mp3",
  听不懂: "assets/audio/word-tingbudong.mp3",
  分散: "assets/audio/word-fensan.mp3",
  国家: "assets/audio/word-guojia.mp3",
  金句: "assets/audio/word-jinju.mp3",
  谦卑: "assets/audio/word-qianbei.mp3",
};

let kidsAudioPlayer = null;
let kidsAudioToken = 0;

function stopKidsAudio() {
  kidsAudioToken += 1;
  if (kidsAudioPlayer) {
    kidsAudioPlayer.onended = null;
    kidsAudioPlayer.onerror = null;
    try {
      kidsAudioPlayer.pause();
    } catch (_) {
      /* ignore */
    }
    kidsAudioPlayer = null;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function playKidsSrc(src, onEnded) {
  const token = kidsAudioToken;
  const audio = new Audio(src);
  kidsAudioPlayer = audio;
  audio.onended = () => {
    if (token !== kidsAudioToken) return;
    kidsAudioPlayer = null;
    if (onEnded) onEnded();
  };
  audio.onerror = () => {
    if (token !== kidsAudioToken) return;
    kidsAudioPlayer = null;
    if (onEnded) onEnded();
  };
  audio.play().catch(() => {
    if (token !== kidsAudioToken) return;
    kidsAudioPlayer = null;
    if (onEnded) onEnded();
  });
}

function playKidsSequence(srcs) {
  stopKidsAudio();
  let i = 0;
  const playNext = () => {
    if (i >= srcs.length) return;
    const src = srcs[i];
    i += 1;
    playKidsSrc(src, playNext);
  };
  playNext();
}

function speakVerseKids() {
  playKidsSequence(getVerse().audio);
}

function playAnswerFeedback(ok) {
  stopKidsAudio();
  playKidsSrc(ok ? SFX_OK : SFX_NO);
}

function playCharThenFeedback(char, ok, complete = false) {
  const charSrc = CHAR_AUDIO[char];
  const sfx = !ok ? SFX_NO : complete ? getVerse().completeSfx : SFX_OK;
  if (charSrc) playKidsSequence([charSrc, sfx]);
  else {
    stopKidsAudio();
    playKidsSrc(sfx);
  }
}

speakBtn.addEventListener("click", () => {
  speakVerseKids();
});

const speakCopyBtn = document.getElementById("speak-copy");
if (speakCopyBtn) {
  speakCopyBtn.addEventListener("click", () => {
    speakVerseKids();
  });
}

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderPathBuild() {
  pathBuild.textContent = pathPicked.length ? pathPicked.join("") : "请开始点字 →";
}

function showPathFeedback(ok, msg) {
  pathFeedback.hidden = false;
  pathFeedback.textContent = msg;
  pathFeedback.className = `path-game__feedback ${ok ? "is-ok" : "is-no"}`;
}

function onPathChipClick(tile) {
  const answer = currentPathAnswer();
  if (tile.used || pathPicked.length >= answer.length) return;
  const nextExpected = answer[pathPicked.length];
  if (tile.char !== nextExpected) {
    playCharThenFeedback(tile.char, false);
    tile.btn.classList.add("is-wrong");
    showPathFeedback(false, tile.decoy ? "这是小陷阱！找正确的字～" : "顺序不对，再看看～");
    setTimeout(() => tile.btn.classList.remove("is-wrong"), 400);
    return;
  }
  const willComplete = pathPicked.length + 1 === answer.length;
  playCharThenFeedback(tile.char, true, willComplete);
  tile.used = true;
  tile.btn.classList.add("is-used");
  tile.btn.disabled = true;
  pathPicked.push(tile.char);
  renderPathBuild();
  if (willComplete) {
    showPathFeedback(true, `太棒了！${getVerse().zh}`);
  } else {
    showPathFeedback(true, "对！继续往前走～");
  }
}

function setupPathGame() {
  pathPicked = [];
  pathFeedback.hidden = true;
  pathFeedback.textContent = "";
  renderPathBuild();
  const pool = [
    ...currentPathAnswer().map((char) => ({ char, decoy: false })),
    ...currentPathDecoys().map((char) => ({ char, decoy: true })),
  ];
  pathTiles = shuffle(pool).map((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `path-chip${item.decoy ? " is-decoy" : ""}`;
    btn.textContent = item.char;
    const tile = { ...item, btn, used: false };
    btn.addEventListener("click", () => onPathChipClick(tile));
    return tile;
  });
  pathTrail.innerHTML = "";
  pathTiles.forEach((tile) => pathTrail.appendChild(tile.btn));
}

pathUndo.addEventListener("click", () => {
  if (!pathPicked.length) return;
  const removed = pathPicked.pop();
  for (let i = pathTiles.length - 1; i >= 0; i -= 1) {
    const tile = pathTiles[i];
    if (tile.used && tile.char === removed) {
      tile.used = false;
      tile.btn.disabled = false;
      tile.btn.classList.remove("is-used", "is-wrong");
      break;
    }
  }
  renderPathBuild();
  pathFeedback.hidden = true;
});

pathReset.addEventListener("click", setupPathGame);

/* ---------- words ---------- */
function speakWordKids(key) {
  const src = WORD_AUDIO[key];
  if (!src) return;
  stopKidsAudio();
  playKidsSrc(src);
}

document.body.addEventListener("click", (e) => {
  const btn = e.target.closest(".story-words .word-chip");
  if (!btn) return;
  document.querySelectorAll(".story-words .word-chip").forEach((el) => el.classList.remove("is-on"));
  btn.classList.add("is-on");
  const key = btn.dataset.word;
  const detail = WORD_DETAILS[key];
  if (detail && storyWordDetail) {
    storyWordDetail.hidden = false;
    storyWordDetail.textContent = `${detail.title}：${detail.body}`;
  }
  speakWordKids(key);
});

/* ---------- Matching pairs (Wordwall-style) ---------- */
const matchPanel = document.getElementById("match-panel");
const matchResult = document.getElementById("match-result");
const matchGrid = document.getElementById("match-grid");
const matchCount = document.getElementById("match-count");
const matchBar = document.getElementById("match-bar");
const matchBadge = document.getElementById("match-badge");
const matchFeedback = document.getElementById("match-feedback");
const matchRestart = document.getElementById("match-restart");
const matchHint = document.getElementById("match-hint");
const matchResultTitle = document.getElementById("match-result-title");
const matchResultScore = document.getElementById("match-result-score");

let matchDone = 0;
let matchLocked = false;
let matchPicked = [];
let matchCards = [];

function updateMatchProgress() {
  matchCount.textContent = `已配 ${matchDone} / ${MATCH_PAIRS.length} 对`;
  matchBar.style.width = `${(matchDone / MATCH_PAIRS.length) * 100}%`;
}

function showMatchFeedback(ok, msg, kind) {
  matchFeedback.hidden = false;
  matchFeedback.textContent = msg;
  const tone = kind || (ok ? "is-ok" : "is-no");
  matchFeedback.className = `match-feedback ${tone}`;
}

function clearMatchHints() {
  matchCards.forEach((card) => card.btn.classList.remove("is-hint"));
}

function showMatchHint() {
  if (matchLocked || matchDone >= MATCH_PAIRS.length) return;

  clearMatchHints();

  let targetPairId = null;
  if (matchPicked.length === 1) {
    targetPairId = matchPicked[0].pairId;
  } else {
    const leftover = MATCH_PAIRS.filter((pair) =>
      matchCards.some((card) => card.pairId === pair.id && !card.matched)
    );
    if (!leftover.length) return;
    targetPairId = leftover[Math.floor(Math.random() * leftover.length)].id;
  }

  const pairCards = matchCards.filter((card) => card.pairId === targetPairId && !card.matched);
  pairCards.forEach((card) => card.btn.classList.add("is-hint"));
  const pair = MATCH_PAIRS.find((p) => p.id === targetPairId);
  showMatchFeedback(true, pair ? pair.hint : "💡 看看会闪的两张～", "is-hint");
  matchBadge.textContent = "这两张是一对哦～";
}

function showMatchResult() {
  matchPanel.hidden = true;
  matchResult.hidden = false;
  matchResultScore.textContent = `配成了 ${MATCH_PAIRS.length} 对！`;
  matchResultTitle.textContent = "超级棒！";
  playAnswerFeedback(true);
}

function onMatchCardClick(card) {
  if (matchLocked || card.matched || card.btn.classList.contains("is-picked")) return;
  if (matchPicked.length >= 2) return;

  clearMatchHints();
  card.btn.classList.add("is-picked");
  matchPicked.push(card);

  if (matchPicked.length === 1) {
    matchBadge.textContent = "再点一张配对～";
    return;
  }

  matchLocked = true;
  const [first, second] = matchPicked;
  const ok = first.pairId === second.pairId;
  if (ok) {
    first.matched = true;
    second.matched = true;
    first.btn.classList.add("is-matched");
    second.btn.classList.add("is-matched");
    first.btn.classList.remove("is-picked");
    second.btn.classList.remove("is-picked");
    first.btn.disabled = true;
    second.btn.disabled = true;
    matchDone += 1;
    updateMatchProgress();
    const pair = MATCH_PAIRS.find((p) => p.id === first.pairId);
    playAnswerFeedback(true);
    showMatchFeedback(true, `⭐ ${pair ? pair.ok : "配对成功！"}`);
    matchBadge.textContent = matchDone >= MATCH_PAIRS.length ? "全部配好了！" : "全班一起找：下一对？";
    matchPicked = [];
    matchLocked = false;
    if (matchDone >= MATCH_PAIRS.length) {
      if (matchHint) matchHint.disabled = true;
      window.setTimeout(showMatchResult, 700);
    }
  } else {
    playAnswerFeedback(false);
    showMatchFeedback(false, "💪 不是一对，再看看～");
    first.btn.classList.add("is-wrong");
    second.btn.classList.add("is-wrong");
    window.setTimeout(() => {
      first.btn.classList.remove("is-picked", "is-wrong");
      second.btn.classList.remove("is-picked", "is-wrong");
      matchPicked = [];
      matchLocked = false;
      matchBadge.textContent = "全班一起找：哪两张是一对？";
      matchFeedback.hidden = true;
    }, 700);
  }
}

function renderMatch() {
  stopKidsAudio();
  matchDone = 0;
  matchLocked = false;
  matchPicked = [];
  matchPanel.hidden = false;
  matchResult.hidden = true;
  matchFeedback.hidden = true;
  matchFeedback.textContent = "";
  matchBadge.textContent = "全班一起找：哪两张是一对？";
  if (matchHint) matchHint.disabled = false;
  updateMatchProgress();

  const pool = [];
  MATCH_PAIRS.forEach((pair) => {
    pool.push({ pairId: pair.id, text: pair.a });
    pool.push({ pairId: pair.id, text: pair.b });
  });
  matchCards = shuffle(pool).map((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "match-card";
    btn.textContent = item.text;
    const card = { ...item, btn, matched: false };
    btn.addEventListener("click", () => onMatchCardClick(card));
    return card;
  });
  matchGrid.innerHTML = "";
  matchCards.forEach((card) => matchGrid.appendChild(card.btn));
}

if (matchRestart) matchRestart.addEventListener("click", renderMatch);
if (matchHint) matchHint.addEventListener("click", showMatchHint);

/* ---------- Superbook-style games ---------- */
const SEARCH_WORDS = ["巴别塔", "语言", "砖头", "谦卑"];
const SEARCH_SIZE = 8;
const SEARCH_FILL = ["天", "地", "城", "人", "家", "光", "云", "石", "门", "心"];
const TRIVIA = [
  { q: "起初，世界上的人说几种语言？", answers: ["一种", "十种", "一百种"], ok: 0 },
  { q: "人们来到哪一片平原？", answers: ["示拿", "埃及", "迦南"], ok: 0 },
  { q: "人们用什么建造高塔？", answers: ["砖头", "冰块", "树叶"], ok: 0 },
  { q: "神为什么变乱人们的语言？", answers: ["因为人们骄傲", "因为人们太安静", "因为人们迷路"], ok: 0 },
  { q: "金句说：耶和华必____给他。", answers: ["施恩", "砖头", "高塔"], ok: 0 },
];

const gamePicks = document.getElementById("game-picks");
const gameSearch = document.getElementById("game-search");
const gameTrivia = document.getElementById("game-trivia");
const gameScramble = document.getElementById("game-scramble");
const gameBack = document.getElementById("game-back");
const searchGrid = document.getElementById("search-grid");
const searchWordList = document.getElementById("search-word-list");
const searchFeedback = document.getElementById("search-feedback");
const searchReset = document.getElementById("search-reset");
const triviaCount = document.getElementById("trivia-count");
const triviaQuestion = document.getElementById("trivia-question");
const triviaAnswers = document.getElementById("trivia-answers");
const triviaFeedback = document.getElementById("trivia-feedback");
const scrambleBuild = document.getElementById("scramble-build");
const scrambleTrail = document.getElementById("scramble-trail");
const scrambleFeedback = document.getElementById("scramble-feedback");
const scrambleReset = document.getElementById("scramble-reset");

let searchCells = [];
let searchFound = [];
let searchStart = null;
let triviaIndex = 0;
let triviaScore = 0;
let scramblePicked = [];
let scrambleTiles = [];

function setupGameHub() {
  if (gamePicks) gamePicks.hidden = false;
  if (gameSearch) gameSearch.hidden = true;
  if (gameTrivia) gameTrivia.hidden = true;
  if (gameScramble) gameScramble.hidden = true;
  if (gameBack) gameBack.hidden = true;
}

function openGame(name) {
  if (gamePicks) gamePicks.hidden = true;
  if (gameSearch) gameSearch.hidden = name !== "search";
  if (gameTrivia) gameTrivia.hidden = name !== "trivia";
  if (gameScramble) gameScramble.hidden = name !== "scramble";
  if (gameBack) gameBack.hidden = false;
  if (name === "search") setupWordSearch();
  if (name === "trivia") setupTrivia();
  if (name === "scramble") setupScramble();
}

function randomFillChar() {
  return SEARCH_FILL[Math.floor(Math.random() * SEARCH_FILL.length)];
}

function setupWordSearch() {
  searchFound = [];
  searchStart = null;
  const grid = Array.from({ length: SEARCH_SIZE }, () => Array(SEARCH_SIZE).fill(""));
  SEARCH_WORDS.forEach((word) => {
    const chars = [...word];
    let placed = false;
    for (let tries = 0; tries < 80 && !placed; tries += 1) {
      const horizontal = Math.random() > 0.5;
      const row = Math.floor(Math.random() * SEARCH_SIZE);
      const col = Math.floor(Math.random() * SEARCH_SIZE);
      const endRow = horizontal ? row : row + chars.length - 1;
      const endCol = horizontal ? col + chars.length - 1 : col;
      if (endRow >= SEARCH_SIZE || endCol >= SEARCH_SIZE) continue;
      let fits = true;
      chars.forEach((ch, i) => {
        const r = horizontal ? row : row + i;
        const c = horizontal ? col + i : col;
        if (grid[r][c] && grid[r][c] !== ch) fits = false;
      });
      if (!fits) continue;
      chars.forEach((ch, i) => {
        const r = horizontal ? row : row + i;
        const c = horizontal ? col + i : col;
        grid[r][c] = ch;
      });
      placed = true;
    }
  });
  searchCells = [];
  if (searchGrid) searchGrid.innerHTML = "";
  for (let r = 0; r < SEARCH_SIZE; r += 1) {
    for (let c = 0; c < SEARCH_SIZE; c += 1) {
      if (!grid[r][c]) grid[r][c] = randomFillChar();
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-cell";
      btn.textContent = grid[r][c];
      btn.dataset.row = String(r);
      btn.dataset.col = String(c);
      btn.addEventListener("click", () => onSearchCell(btn));
      searchCells.push(btn);
      if (searchGrid) searchGrid.appendChild(btn);
    }
  }
  renderSearchWords();
  if (searchFeedback) searchFeedback.hidden = true;
}

function renderSearchWords() {
  if (!searchWordList) return;
  searchWordList.innerHTML = SEARCH_WORDS.map((word) => {
    const found = searchFound.includes(word);
    return `<span class="${found ? "is-found" : ""}">${word}</span>`;
  }).join("");
}

function cellsBetween(a, b) {
  const r1 = Number(a.dataset.row);
  const c1 = Number(a.dataset.col);
  const r2 = Number(b.dataset.row);
  const c2 = Number(b.dataset.col);
  if (r1 !== r2 && c1 !== c2) return [];
  const cells = [];
  if (r1 === r2) {
    const start = Math.min(c1, c2);
    const end = Math.max(c1, c2);
    for (let c = start; c <= end; c += 1) {
      cells.push(searchCells.find((cell) => Number(cell.dataset.row) === r1 && Number(cell.dataset.col) === c));
    }
    if (c1 > c2) cells.reverse();
  } else {
    const start = Math.min(r1, r2);
    const end = Math.max(r1, r2);
    for (let r = start; r <= end; r += 1) {
      cells.push(searchCells.find((cell) => Number(cell.dataset.row) === r && Number(cell.dataset.col) === c1));
    }
    if (r1 > r2) cells.reverse();
  }
  return cells.filter(Boolean);
}

function onSearchCell(btn) {
  searchCells.forEach((cell) => cell.classList.remove("is-pick"));
  if (!searchStart) {
    searchStart = btn;
    btn.classList.add("is-pick");
    return;
  }
  const path = cellsBetween(searchStart, btn);
  const text = path.map((cell) => cell.textContent).join("");
  const reverse = [...text].reverse().join("");
  const hit = SEARCH_WORDS.find((word) => word === text || word === reverse);
  if (hit && !searchFound.includes(hit)) {
    searchFound.push(hit);
    path.forEach((cell) => cell.classList.add("is-found"));
    if (searchFeedback) {
      searchFeedback.hidden = false;
      searchFeedback.className = "game-feedback is-ok";
      searchFeedback.textContent = `找到了：${hit}`;
    }
    playAnswerFeedback(true);
    renderSearchWords();
    if (searchFound.length === SEARCH_WORDS.length && searchFeedback) {
      searchFeedback.textContent = "全部找到了！真棒！";
    }
  } else {
    if (searchFeedback) {
      searchFeedback.hidden = false;
      searchFeedback.className = "game-feedback is-no";
      searchFeedback.textContent = "还不是今天的词语，再试一次。";
    }
    playAnswerFeedback(false);
  }
  searchStart = null;
}

function setupTrivia() {
  triviaIndex = 0;
  triviaScore = 0;
  renderTrivia();
}

function renderTrivia() {
  const item = TRIVIA[triviaIndex];
  if (!item) {
    if (triviaCount) triviaCount.textContent = "问答完成";
    if (triviaQuestion) triviaQuestion.textContent = `答对 ${triviaScore} / ${TRIVIA.length} 题`;
    if (triviaAnswers) triviaAnswers.innerHTML = "";
    if (triviaFeedback) {
      triviaFeedback.hidden = false;
      triviaFeedback.className = "game-feedback is-ok";
      triviaFeedback.textContent = "等候耶和华，祂必施恩！";
    }
    return;
  }
  if (triviaCount) triviaCount.textContent = `第 ${triviaIndex + 1} 题 / 共 ${TRIVIA.length} 题`;
  if (triviaQuestion) triviaQuestion.textContent = item.q;
  if (triviaFeedback) triviaFeedback.hidden = true;
  if (!triviaAnswers) return;
  triviaAnswers.innerHTML = "";
  item.answers.forEach((answer, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "trivia-answer";
    btn.textContent = answer;
    btn.addEventListener("click", () => {
      const ok = i === item.ok;
      if (ok) triviaScore += 1;
      playAnswerFeedback(ok);
      if (triviaFeedback) {
        triviaFeedback.hidden = false;
        triviaFeedback.className = `game-feedback ${ok ? "is-ok" : "is-no"}`;
        triviaFeedback.textContent = ok ? "答对了！" : `再想想，答案是：${item.answers[item.ok]}`;
      }
      window.setTimeout(() => {
        triviaIndex += 1;
        renderTrivia();
      }, 900);
    });
    triviaAnswers.appendChild(btn);
  });
}

function setupScramble() {
  scramblePicked = [];
  if (scrambleFeedback) scrambleFeedback.hidden = true;
  if (scrambleBuild) scrambleBuild.textContent = "请开始点字 →";
  const answer = getVerse().path;
  scrambleTiles = shuffle(answer.map((char, i) => ({ char, id: `${char}-${i}` }))).map((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "path-chip";
    btn.textContent = item.char;
    const tile = { ...item, btn, used: false };
    btn.addEventListener("click", () => onScrambleChip(tile));
    return tile;
  });
  if (scrambleTrail) {
    scrambleTrail.innerHTML = "";
    scrambleTiles.forEach((tile) => scrambleTrail.appendChild(tile.btn));
  }
}

function onScrambleChip(tile) {
  const answer = getVerse().path;
  if (tile.used || scramblePicked.length >= answer.length) return;
  const nextExpected = answer[scramblePicked.length];
  if (tile.char !== nextExpected) {
    playCharThenFeedback(tile.char, false);
    tile.btn.classList.add("is-wrong");
    if (scrambleFeedback) {
      scrambleFeedback.hidden = false;
      scrambleFeedback.className = "game-feedback is-no";
      scrambleFeedback.textContent = "顺序不对，再看看～";
    }
    window.setTimeout(() => tile.btn.classList.remove("is-wrong"), 400);
    return;
  }
  playCharThenFeedback(tile.char, true, scramblePicked.length + 1 === answer.length);
  tile.used = true;
  tile.btn.classList.add("is-used");
  tile.btn.disabled = true;
  scramblePicked.push(tile.char);
  if (scrambleBuild) scrambleBuild.textContent = scramblePicked.join("");
  if (scrambleFeedback) {
    scrambleFeedback.hidden = false;
    scrambleFeedback.className = "game-feedback is-ok";
    scrambleFeedback.textContent =
      scramblePicked.length === answer.length ? `太棒了！${getVerse().zh}` : "对！继续～";
  }
}

if (gamePicks) {
  gamePicks.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-game]");
    if (!btn) return;
    openGame(btn.dataset.game);
  });
}
if (gameBack) gameBack.addEventListener("click", setupGameHub);
if (searchReset) searchReset.addEventListener("click", setupWordSearch);
if (scrambleReset) scrambleReset.addEventListener("click", setupScramble);

/* ---------- boot ---------- */
applyVerseLevel();
setupPathGame();
showPage(pageFromHash());

/* ---------- fullscreen / projector ---------- */
const fsBtn = document.getElementById("btn-fullscreen");
const fsExit = document.getElementById("fs-exit");
const fsLabel = fsBtn.querySelector(".btn-fullscreen__label");
let projectorFallback = false;

function isFullscreen() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}

function syncFullscreenUI() {
  const videoOn = typeof isVideoFullscreen === "function" && isVideoFullscreen();
  const on = (isFullscreen() && !videoOn) || projectorFallback;
  document.body.classList.toggle("is-projector", on);
  fsBtn.setAttribute("aria-pressed", String(on || videoOn));
  fsLabel.textContent = on || videoOn ? "退出全屏" : "全屏";
  fsExit.hidden = !on;
  fsExit.textContent = projectorFallback && !isFullscreen() ? "退出放大" : "退出全屏 · Esc";
}

async function enterFullscreen() {
  const root = document.documentElement;
  try {
    if (root.requestFullscreen) await root.requestFullscreen();
    else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
    else projectorFallback = true;
  } catch (_) {
    projectorFallback = true;
  }
  syncFullscreenUI();
}

async function exitFullscreen() {
  projectorFallback = false;
  try {
    if (isFullscreen()) {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  } catch (_) {
    /* ignore */
  }
  syncFullscreenUI();
}

async function toggleFullscreen() {
  if (isFullscreen() || projectorFallback) await exitFullscreen();
  else await enterFullscreen();
}

fsBtn.addEventListener("click", toggleFullscreen);
fsExit.addEventListener("click", exitFullscreen);

document.addEventListener("fullscreenchange", () => {
  if (!isFullscreen()) projectorFallback = false;
  syncFullscreenUI();
});
document.addEventListener("webkitfullscreenchange", () => {
  if (!isFullscreen()) projectorFallback = false;
  syncFullscreenUI();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (projectorFallback) exitFullscreen();
    return;
  }
  if (e.key === "f" || e.key === "F") {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    e.preventDefault();
    if (isFullscreen() || projectorFallback) {
      exitFullscreen();
      return;
    }
    const worshipPage = document.getElementById("page-worship");
    if (worshipPage && worshipPage.classList.contains("is-active")) enterVideoFullscreen();
    else toggleFullscreen();
  }
});
