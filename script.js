// 实时时间更新函数
function updateClock() {
  const now = new Date();
  const h = now.getHours().toString().padStart(2, "0");
  const m = now.getMinutes().toString().padStart(2, "0");
  const s = now.getSeconds().toString().padStart(2, "0");
  document.querySelector("#realTimeClock span").innerText = `${h}:${m}:${s}`;
}
// 初始化并每秒刷新时间
updateClock();
setInterval(updateClock, 1000);

// 导航栏
const pages = ["home", "about", "project", "quotes", "merch"];
let currentPage = "home";

function goPage(name) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  document.getElementById("page-" + name).classList.add("active");
  document
    .getElementById("back-home-btn")
    .classList.toggle("visible", name !== "home");
  currentPage = name;
  window.scrollTo(0, 0);

  // 进入语录页面时启动弹幕
  if (name === "quotes") {
    startDanmaku();
  } else {
    stopDanmaku();
  }
}

function goHome() {
  goPage("home");
}

//登录注册
function openModal(tab) {
  document.getElementById("modal-overlay").classList.add("open");
  switchTab(tab);
}
function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
}
function closeModalOutside(e) {
  if (e.target === document.getElementById("modal-overlay")) closeModal();
}
function switchTab(tab) {
  document
    .getElementById("tab-login")
    .classList.toggle("active", tab === "login");
  document
    .getElementById("tab-register")
    .classList.toggle("active", tab === "register");
  document
    .getElementById("form-login")
    .classList.toggle("active", tab === "login");
  document
    .getElementById("form-register")
    .classList.toggle("active", tab === "register");
}

function showToast(msg, duration = 2500) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), duration);
}

// 简单模拟登录逻辑
function handleLogin() {
  const user = document.getElementById("login-user").value.trim();
  const pass = document.getElementById("login-pass").value;

  if (!user || !pass) {
    showToast("请填写账号和密码");
    return;
  }

  const stored = JSON.parse(localStorage.getItem("sl_users") || "{}");
  let targetUser = null;

  // 遍历所有用户
  for (let key in stored) {
    const u = stored[key];
    // 输入的是邮箱或用户名，都能匹配
    if (
      u.email.toLowerCase() === user.toLowerCase() ||
      u.name.toLowerCase() === user.toLowerCase()
    ) {
      targetUser = u;
      break;
    }
  }

  if (!targetUser) {
    showToast("账号不存在，请先注册");
    return;
  }

  if (targetUser.pass !== pass) {
    showToast("密码错误，请重试");
    return;
  }

  closeModal();
  showToast("欢迎回来，" + targetUser.name + "！");
}

// 注册逻辑
function handleRegister() {
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const pass = document.getElementById("reg-pass").value;
  const pass2 = document.getElementById("reg-pass2").value;

  if (!name || !email || !pass || !pass2) {
    showToast("请完整填写所有信息");
    return;
  }
  if (pass.length < 6) {
    showToast("密码至少需要 6 位");
    return;
  }
  if (pass !== pass2) {
    showToast("两次密码不一致");
    return;
  }
  if (!email.includes("@")) {
    showToast("请输入有效的邮箱地址");
    return;
  }

  const stored = JSON.parse(localStorage.getItem("sl_users") || "{}");
  const key = email.toLowerCase();

  if (stored[key]) {
    showToast("该邮箱已注册");
    return;
  }

  stored[key] = { name, email, pass };
  localStorage.setItem("sl_users", JSON.stringify(stored));

  closeModal();
  showToast("注册成功！欢迎加入，" + name + "！");
}

// 关闭
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

//剧情
let aboutExpanded = false;
function toggleAboutMore() {
  aboutExpanded = !aboutExpanded;
  const p2 = document.getElementById("about-p2");
  const imgWrap = document.getElementById("about-img-wrap");
  const btn = document.getElementById("about-more-btn");
  if (aboutExpanded) {
    p2.classList.add("expanded");
    imgWrap.classList.add("hidden");
    btn.textContent = "收起剧情 ↑";
  } else {
    p2.classList.remove("expanded");
    imgWrap.classList.remove("hidden");
    btn.textContent = "更多剧情 ↓";
  }
}

// 翻转卡片
function flipCard(container) {
  const card = container.querySelector(".card");
  card.classList.toggle("flipped");
}

// 更多角色
let extraExpanded = false;
function toggleExtraChars() {
  extraExpanded = !extraExpanded;
  const extra = document.getElementById("extra-chars");
  const btn = document.getElementById("more-chars-btn");
  extra.classList.toggle("visible", extraExpanded);
  btn.textContent = extraExpanded ? "收起角色 ↑" : "更多角色 ↓";
}

// 语录部分
// 角色语录数据库
const quotesDatabase = {
  mizumi: [
    "我这个人啊，虽然经常会摔个鼻青脸肿，但摔得多了，也非常擅长爬起来。",
    "我觉得一个地方的记忆，同样承载着人的记忆，正因如此，我一定会爱上这个地方。",
    "即使是为了自己而奋斗，但有朋友知道自己的努力还是很叫人高兴的。",
    "努力可以增加自信，但相信努力总会得到回报是非常可怕的一件事。",
  ],
  shima: [
    "你不需要半开玩笑的，这是很了不起的目标。",
    "我会把令人犹豫的事当成不重要的事，决不退让的重大事项，其实很少才对。",
    "固执于明知道不合适的方法才是真正的白费时间，不是吗？",
  ],
  yuzuki: ["和她们在一起时我才更能够做我自己。"],
  mika: [
    "因为我是参加了就要赢的类型。",
    "但喜欢上一个人，有时感觉就像在祈望自己没有的东西。",
  ],
};

// 弹幕内容库
const danmakuContent = [
  "我不懂别人的内心，所以，我要慢慢来",
  "惊人的发现与成果，往往寓于这样的专心耕耘之中",
  "我觉得一个地方的记忆，同样承载着人的记忆，正因如此，我一定会爱上这个地方",
  "即使是为了自己而奋斗，但有朋友知道自己的努力还是很叫人高兴的",
  "努力可以增加自信，但相信努力总会得到回报是非常可怕的一件事",
  "当你感到不安的时候，哪怕是一点点的善意，怎么说呢，都能让人感到非常开心",
  "那是旁人的想法，但是对全力挑战的你而言不是意义重大吗",
  "对知道你有努力的我而言也很重要",
];

let currentChar = "mizumi";
let currentQuoteIndex = 0;
let danmakuEnabled = true;
let danmakuInterval;

// 角色切换
document.querySelectorAll(".char-avatar").forEach((avatar) => {
  avatar.addEventListener("click", () => {
    document
      .querySelectorAll(".char-avatar")
      .forEach((a) => a.classList.remove("active"));
    avatar.classList.add("active");
    currentChar = avatar.dataset.char;
    currentQuoteIndex = 0;
    showQuoteWithTyping();
  });
});

// 下一条语录
document.getElementById("next-quote-btn").addEventListener("click", () => {
  currentQuoteIndex =
    (currentQuoteIndex + 1) % quotesDatabase[currentChar].length;
  showQuoteWithTyping();
});

// 弹幕开关
document.getElementById("danmaku-toggle-btn").addEventListener("click", () => {
  danmakuEnabled = !danmakuEnabled;
  const btn = document.getElementById("danmaku-toggle-btn");
  btn.classList.toggle("active", danmakuEnabled);
  btn.textContent = danmakuEnabled ? "弹幕: 开" : "弹幕: 关";

  if (danmakuEnabled && currentPage === "quotes") {
    startDanmaku();
  } else {
    stopDanmaku();
  }
});

// 打字机效果显示语录
function showQuoteWithTyping() {
  const quoteText = document.getElementById("quote-text");
  const quoteAuthor = document.getElementById("quote-author");
  const text = quotesDatabase[currentChar][currentQuoteIndex];
  const author = `—— ${getCharName(currentChar)}`;

  // 清空内容并更新作者名字
  quoteText.innerHTML = "";
  quoteAuthor.textContent = author;
  quoteAuthor.style.opacity = "0";

  // 打字机效果
  let i = 0;
  const typing = setInterval(() => {
    if (i < text.length) {
      quoteText.innerHTML =
        text.substring(0, i + 1) + '<span class="typing-cursor"></span>';
      i++;
    } else {
      clearInterval(typing);
      // 显示作者
      quoteAuthor.style.opacity = "1";
    }
  }, 80);
}

// 获取角色中文名
function getCharName(char) {
  const names = {
    mizumi: "岩仓美津未",
    shima: "志摩聪介",
    yuzuki: "村重结月",
    mika: "江头美佳",
  };
  return names[char];
}

// 启动弹幕
function startDanmaku() {
  if (!danmakuEnabled) return;

  // 先清除现有弹幕
  const container = document.getElementById("danmaku-container");
  container.innerHTML = "";

  // 每隔1-2秒生成一条弹幕
  danmakuInterval = setInterval(
    () => {
      createDanmaku();
    },
    Math.random() * 1000 + 1000,
  );

  // 立即生成几条弹幕
  for (let i = 0; i < 3; i++) {
    setTimeout(() => createDanmaku(), i * 500);
  }
}

// 停止弹幕
function stopDanmaku() {
  clearInterval(danmakuInterval);
  const container = document.getElementById("danmaku-container");
  container.innerHTML = "";
}

// 创建单条弹幕
function createDanmaku() {
  if (!danmakuEnabled || currentPage !== "quotes") return;

  const container = document.getElementById("danmaku-container");
  const danmaku = document.createElement("div");
  danmaku.className = "danmaku";

  // 随机选择弹幕内容
  const text =
    danmakuContent[Math.floor(Math.random() * danmakuContent.length)];
  danmaku.textContent = text;

  // 随机位置和速度
  const top = Math.random() * 80 + 10; // 10%-90% 高度
  const duration = Math.random() * 10 + 10; // 10-20秒
  const fontSize = Math.random() * 4 + 12; // 12-16px

  danmaku.style.top = `${top}%`;
  danmaku.style.fontSize = `${fontSize}px`;
  danmaku.style.animationDuration = `${duration}s`;

  container.appendChild(danmaku);

  // 动画结束后移除
  setTimeout(() => {
    if (danmaku.parentNode) {
      danmaku.parentNode.removeChild(danmaku);
    }
  }, duration * 1000);
}

// 周边搜索功能
let currentCategory = "all";
let currentSearchTerm = "";

function searchMerch() {
  const searchInput = document.getElementById("merch-search");
  const clearBtn = document.getElementById("search-clear");
  currentSearchTerm = searchInput.value.toLowerCase().trim();

  clearBtn.style.display = currentSearchTerm ? "block" : "none";
  filterAndDisplayMerch();
}

function clearSearch() {
  document.getElementById("merch-search").value = "";
  currentSearchTerm = "";
  document.getElementById("search-clear").style.display = "none";
  filterAndDisplayMerch();
}

function filterMerch(category) {
  currentCategory = category;

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });

  filterAndDisplayMerch();
}

function filterAndDisplayMerch() {
  const cards = document.querySelectorAll(".merch-card");
  const noResults = document.getElementById("no-results");
  let visibleCount = 0;

  cards.forEach((card) => {
    const cardCategory = card.dataset.category;
    const cardName = card.dataset.name.toLowerCase();

    const categoryMatch =
      currentCategory === "all" || cardCategory === currentCategory;
    const searchMatch = cardName.includes(currentSearchTerm);

    if (categoryMatch && searchMatch) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  noResults.style.display = visibleCount === 0 ? "block" : "none";
}

function resetSearch() {
  currentCategory = "all";
  currentSearchTerm = "";
  document.getElementById("merch-search").value = "";
  document.getElementById("search-clear").style.display = "none";

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === "all");
  });

  filterAndDisplayMerch();
}

// 进入周边页面时重置搜索状态
const originalGoPage = goPage;
goPage = function (name) {
  originalGoPage(name);
  if (name === "merch") {
    resetSearch();
  }
};

// 页面加载时初始化第一条语录
document.addEventListener("DOMContentLoaded", () => {
  showQuoteWithTyping();
});
