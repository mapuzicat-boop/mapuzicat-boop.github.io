const translations = {
  zh: {
    brandName: "石承可",
    navAbout: "關於",
    navStory: "故事",
    navContact: "聯絡",
    heroEyebrow: "吉他手 / 登山新手 / 獨角仙目擊者",
    heroTitle: "石承可，把山風、和弦與奇怪見聞收進同一張名片。",
    heroLede: "他是虛構但很會安排週末的人。平日研究聲音與介面，假日背著吉他去爬山，並堅稱自己曾看過一隻像掌心那麼大的獨角仙。",
    heroCta: "聯絡承可",
    heroAlt: "查看故事",
    heroMetricLabel: "本月練習",
    heroMetricSub: "段山路與和弦進行",
    tickerOne: "指彈吉他",
    tickerTwo: "山徑筆記",
    tickerThree: "超大獨角仙事件",
    tickerFour: "露營咖啡",
    tickerFive: "聲音設計",
    aboutEyebrow: "關於我",
    aboutTitle: "會把步道海拔、吉他調音與晚餐菜單都記進同一本筆記。",
    aboutBody: "石承可是虛構的聲音體驗設計師，住在台北邊緣，最常出現在錄音室、登山口與咖啡店窗邊。他喜歡把日常收集成可分享的段落：一段和弦、一張路線圖、一個關於超大獨角仙的故事。",
    statOne: "首未公開 Demo",
    statTwo: "條登山路線",
    statThree: "次巨大獨角仙目擊",
    storyEyebrow: "事蹟與故事",
    storyTitle: "履歷不一定要很嚴肅，有時候越奇怪越容易被記住。",
    storyOneTitle: "山頂即興演奏計畫",
    storyOneBody: "在虛構的「霧森稜線」完成 12 首清晨指彈，並把風聲、鞋底碎石聲混成一張環境 EP。",
    storyTwoTitle: "超大獨角仙觀察報告",
    storyTwoBody: "承可表示那隻獨角仙「真的很大」，大到同行朋友以為是登山吊飾。此事後來成為他的破冰話題。",
    storyThreeTitle: "週末路線與和弦資料庫",
    storyThreeBody: "整理 80 組適合不同天氣與心情的爬山歌單，從小雨慢走到大太陽攻頂都有對應節奏。",
    featureOneTitle: "山系節奏感",
    featureOneBody: "用坡度決定節拍，用風景安排副歌，讓行程像一首有起伏的曲子。",
    featureTwoTitle: "雙語即時切換",
    featureTwoBody: "繁中與英文不用換頁，所有資料卡、標題與按鈕即刻更新。",
    featureThreeTitle: "亮到眼花的動態",
    featureThreeBody: "粒子、光圈、數字跳動、卡片進場與磁吸按鈕一起上場。",
    contactEyebrow: "聯絡我",
    contactTitle: "想約爬山、找人彈一段開場，或聽完整獨角仙事件，都可以來訊。",
    contactBody: "目前開放聲音設計、活動配樂、登山路線企劃、品牌電子名片與奇妙故事交換。",
    footerText: "© 2026 石承可。此網站與人物資料皆為示範用虛構內容。",
    backTop: "回到頂端"
  },
  en: {
    brandName: "Cheng-Ke Shih",
    navAbout: "About",
    navStory: "Stories",
    navContact: "Contact",
    heroEyebrow: "Guitar Player / Weekend Hiker / Giant Beetle Witness",
    heroTitle: "Cheng-Ke Shih turns mountain air, chords, and odd sightings into one vivid card.",
    heroLede: "He is fictional, but his weekends are extremely well planned. By day he studies sound and interfaces; by weekend he hikes with a guitar and insists he once saw a rhinoceros beetle as large as his palm.",
    heroCta: "Contact Cheng-Ke",
    heroAlt: "Read Stories",
    heroMetricLabel: "Practice this month",
    heroMetricSub: "trail segments and chord progressions",
    tickerOne: "Fingerstyle Guitar",
    tickerTwo: "Trail Notes",
    tickerThree: "Giant Beetle Incident",
    tickerFour: "Camp Coffee",
    tickerFive: "Sound Design",
    aboutEyebrow: "About",
    aboutTitle: "He keeps trail altitude, guitar tuning, and dinner plans in the same notebook.",
    aboutBody: "Cheng-Ke Shih is a fictional sound experience designer living near the edge of Taipei. He is usually found in recording rooms, trailheads, or beside cafe windows. He collects daily life into shareable fragments: a chord, a route map, and one story about an enormous rhinoceros beetle.",
    statOne: "unreleased demos",
    statTwo: "hiking routes",
    statThree: "giant beetle sighting",
    storyEyebrow: "Milestones",
    storyTitle: "A profile does not have to be too serious. Sometimes the strange parts are what people remember.",
    storyOneTitle: "Summit Improvisation Project",
    storyOneBody: "Completed 12 dawn fingerstyle pieces on the fictional Mistwood Ridge, mixing wind and gravel footsteps into an ambient EP.",
    storyTwoTitle: "Giant Beetle Field Report",
    storyTwoBody: "Cheng-Ke says the beetle was genuinely huge, so large that a friend thought it was a hiking charm. It later became his favorite icebreaker.",
    storyThreeTitle: "Weekend Route and Chord Database",
    storyThreeBody: "Curated 80 hiking playlists for different weather and moods, from slow drizzly walks to bright summit pushes.",
    featureOneTitle: "Mountain Rhythm",
    featureOneBody: "Slope sets the beat, scenery places the chorus, and the whole route feels like a song with elevation.",
    featureTwoTitle: "Instant Bilingual Mode",
    featureTwoBody: "Traditional Chinese and English update instantly across cards, headings, and buttons.",
    featureThreeTitle: "Flashy Motion Layer",
    featureThreeBody: "Particles, halos, animated counters, card reveals, and magnetic buttons all perform at once.",
    contactEyebrow: "Contact",
    contactTitle: "Reach out for a hike, an opening guitar riff, or the full giant beetle story.",
    contactBody: "Currently open to sound design, event music, hiking route concepts, digital name cards, and unusual story exchanges.",
    footerText: "© 2026 Cheng-Ke Shih. This website and persona are fictional demo content.",
    backTop: "Back to Top"
  }
};

const root = document.documentElement;
const languageToggle = document.querySelector("#language-toggle");
const languageLabel = document.querySelector("#language-label");
const themeToggle = document.querySelector("#theme-toggle");
const translatable = document.querySelectorAll("[data-i18n]");
const counters = document.querySelectorAll("[data-counter]");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

let currentLanguage = localStorage.getItem("language") || "zh";
let currentTheme = localStorage.getItem("theme") || (prefersLight ? "light" : "dark");

function applyLanguage(language) {
  currentLanguage = language;
  root.lang = language === "zh" ? "zh-Hant" : "en";
  document.title = language === "zh" ? "石承可 | 個人電子名片" : "Cheng-Ke Shih | Digital Name Card";

  translatable.forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[language][key] || node.textContent;
  });

  languageLabel.textContent = language === "zh" ? "EN" : "中";
  localStorage.setItem("language", language);

  if (window.gsap) {
    gsap.fromTo(translatable, { y: 8, opacity: 0.35 }, {
      y: 0,
      opacity: 1,
      duration: 0.38,
      stagger: 0.01,
      ease: "power2.out"
    });
  }
}

function applyTheme(theme) {
  currentTheme = theme;
  root.dataset.theme = theme;
  localStorage.setItem("theme", theme);

  if (window.gsap) {
    gsap.fromTo("body", { filter: "saturate(1.45) brightness(1.06)" }, {
      filter: "saturate(1) brightness(1)",
      duration: 0.55,
      ease: "power2.out"
    });
  }
}

function setupAnimations() {
  if (!window.gsap) {
    counters.forEach((counter) => {
      counter.textContent = counter.dataset.counter;
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.from("[data-animate='drop']", {
    y: -40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  });

  gsap.from(".hero-copy > *", {
    y: 46,
    opacity: 0,
    duration: 1,
    stagger: 0.08,
    ease: "power4.out"
  });

  gsap.from(".portrait-card", {
    scale: 0.78,
    rotate: -8,
    opacity: 0,
    duration: 1.15,
    ease: "elastic.out(1, 0.72)"
  });

  gsap.to(".portrait-card", {
    y: -18,
    rotate: 1.5,
    duration: 3.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".guitar-string", {
    scaleX: 1.05,
    opacity: 0.38,
    duration: 0.18,
    repeat: -1,
    yoyo: true,
    stagger: 0.07,
    ease: "power1.inOut"
  });

  gsap.to(".beetle-body, .beetle-horn", {
    y: -5,
    rotate: "+=4",
    duration: 1.1,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.utils.toArray(".timeline-card, .feature-panel, .stat-card, .contact-card").forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 86%"
      },
      y: 70,
      opacity: 0,
      rotateX: 10,
      duration: 0.82,
      delay: index % 3 * 0.08,
      ease: "power3.out"
    });
  });

  counters.forEach((counter) => {
    const target = Number(counter.dataset.counter);
    const state = { value: 0 };
    gsap.to(state, {
      value: target,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: counter,
        start: "top 88%",
        once: true
      },
      onUpdate: () => {
        counter.textContent = Math.round(state.value);
      }
    });
  });

  gsap.utils.toArray(".magnetic").forEach((item) => {
    item.addEventListener("mousemove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      gsap.to(item, { x: x * 0.18, y: y * 0.22, duration: 0.28, ease: "power2.out" });
    });

    item.addEventListener("mouseleave", () => {
      gsap.to(item, { x: 0, y: 0, duration: 0.42, ease: "elastic.out(1, 0.35)" });
    });
  });
}

function setupParticles() {
  const canvas = document.querySelector("#particle-canvas");
  const context = canvas.getContext("2d");
  const pointer = { x: 0, y: 0 };
  let particles = [];
  let width = 0;
  let height = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    particles = Array.from({ length: Math.min(120, Math.floor(width / 10)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.76,
      vy: (Math.random() - 0.5) * 0.76,
      r: Math.random() * 2.3 + 0.6
    }));
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    const isLight = root.dataset.theme === "light";
    context.fillStyle = isLight ? "rgba(0, 113, 227, 0.26)" : "rgba(0, 212, 255, 0.36)";
    context.strokeStyle = isLight ? "rgba(216, 51, 127, 0.11)" : "rgba(255, 94, 168, 0.14)";

    particles.forEach((particle, index) => {
      const dx = particle.x - pointer.x;
      const dy = particle.y - pointer.y;
      const distance = Math.hypot(dx, dy);

      if (distance < 150) {
        particle.vx += dx * 0.0009;
        particle.vy += dy * 0.0009;
      }

      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vx *= 0.992;
      particle.vy *= 0.992;

      if (particle.x < 0 || particle.x > width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > height) particle.vy *= -1;

      context.beginPath();
      context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
      context.fill();

      for (let next = index + 1; next < particles.length; next += 1) {
        const other = particles[next];
        const gap = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (gap < 105) {
          context.globalAlpha = 1 - gap / 105;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.stroke();
          context.globalAlpha = 1;
        }
      }
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });

  resize();
  draw();
}

languageToggle.addEventListener("click", () => {
  applyLanguage(currentLanguage === "zh" ? "en" : "zh");
});

themeToggle.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

applyTheme(currentTheme);
applyLanguage(currentLanguage);
setupParticles();

window.addEventListener("load", setupAnimations);
