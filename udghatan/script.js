
"use strict";

/* ==========================================
   PVRAJCMS GROUP
   DIGITAL INAUGURATION CONTROLLER
   TOTAL DURATION: 7 MINUTES 30 SECONDS
========================================== */

const welcomeScreen = document.getElementById("welcomeScreen");
const startButton = document.getElementById("startCeremony");

const scenes = {
  welcome: document.getElementById("ceremonyStage"),
  family: document.getElementById("familyArrivalStage"),
  remembrance: document.getElementById("remembranceStage"),
  ribbon: document.getElementById("ribbonCuttingStage"),
  services: document.getElementById("servicesRevealStage"),
  final: document.getElementById("finalMessageStage"),
  thanks: document.getElementById("thankYouStage")
};

const musicUpload = document.getElementById("musicUpload");
const backgroundMusic = document.getElementById("backgroundMusic");

let ceremonyStarted = false;
let sceneTimer = null;
let musicURL = null;
let effectTimers = [];

const timings = {
  welcome: 60,
  family: 75,
  remembrance: 90,
  ribbon: 75,
  services: 60,
  final: 60,
  thanks: 30
};

const totalCeremonySeconds = Object.values(timings)
  .reduce((total, seconds) => total + seconds, 0);

console.log("Total Ceremony Duration:", totalCeremonySeconds, "seconds");

/* ==========================================
   BACKGROUND MUSIC
========================================== */

if (musicUpload && backgroundMusic) {
  musicUpload.addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;

    if (!file.type.startsWith("audio/")) {
      alert("कृपया MP3 या WAV Audio File चुनें।");
      this.value = "";
      return;
    }

    if (musicURL) URL.revokeObjectURL(musicURL);

    musicURL = URL.createObjectURL(file);
    backgroundMusic.src = musicURL;
    backgroundMusic.loop = true;
    backgroundMusic.load();

    console.log("Background music selected:", file.name);
    alert("Background Music सफलतापूर्वक चुन लिया गया है।");
  });
}

async function playMusic() {
  if (!backgroundMusic || !backgroundMusic.src) return;

  try {
    await backgroundMusic.play();
  } catch (error) {
    console.warn("Music playback could not start:", error);
  }
}

/* ==========================================
   SCENE MANAGEMENT
========================================== */

function clearSceneTimer() {
  if (sceneTimer !== null) {
    clearTimeout(sceneTimer);
    sceneTimer = null;
  }
}

function clearEffectTimers() {
  effectTimers.forEach(timer => clearTimeout(timer));
  effectTimers = [];
}

function hideAllScenes() {
  if (welcomeScreen) welcomeScreen.hidden = true;

  Object.values(scenes).forEach(scene => {
    if (scene) scene.hidden = true;
  });
}

function showScene(scene) {
  if (!scene) {
    console.error("Scene element not found.");
    return false;
  }

  clearSceneTimer();
  hideAllScenes();
  scene.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  return true;
}

function scheduleNext(callback, seconds) {
  clearSceneTimer();

  sceneTimer = setTimeout(() => {
    sceneTimer = null;
    callback();
  }, seconds * 1000);
}

/* ==========================================
   SCENE 1 - WELCOME + SACRED MANTRAS
========================================== */

function createHavanMantraFlow() {
  const stage = scenes.welcome;
  if (!stage) return;

  const oldLayer = stage.querySelector(".havan-mantra-layer");
  if (oldLayer) oldLayer.remove();

  const layer = document.createElement("div");
  layer.className = "havan-mantra-layer";
  layer.setAttribute("aria-hidden", "true");

  const sacredLines = [
    { text: "ॐ", om: true },
    { text: "ॐ नमः शिवाय" },
    { text: "ॐ सर्वे भवन्तु सुखिनः" },
    { text: "शांति • शांति • शांति" },
    { text: "ॐ", om: true },
    { text: "सर्वे सन्तु निरामयाः" },
    { text: "लोकाः समस्ताः सुखिनो भवन्तु" },
    { text: "ॐ शान्तिः शान्तिः शान्तिः" }
  ];

  sacredLines.forEach((item, index) => {
    const mantra = document.createElement("span");

    mantra.className = "havan-mantra" + (item.om ? " om" : "");
    mantra.textContent = item.text;

    mantra.style.setProperty(
      "--mantra-left",
      (5 + (index * 13) % 82) + "%"
    );

    mantra.style.setProperty(
      "--mantra-duration",
      (13 + (index % 4) * 2) + "s"
    );

    mantra.style.setProperty(
      "--mantra-delay",
      (index * 1.7) + "s"
    );

    mantra.style.setProperty(
      "--mantra-drift",
      ((index % 2 ? 1 : -1) * (25 + index * 5)) + "px"
    );

    layer.appendChild(mantra);
  });

  stage.appendChild(layer);
}

function startWelcomeScene() {
  if (!showScene(scenes.welcome)) return;

  createHavanMantraFlow();

  console.log("Scene 1: Welcome and Havan");

  scheduleNext(startFamilyScene, timings.welcome);
}

/* ==========================================
   SCENE 2 - FAMILY ARRIVAL
========================================== */

function startFamilyScene() {
  if (!showScene(scenes.family)) return;

  console.log("Scene 2: Family Arrival");

  const cards = scenes.family.querySelectorAll(".family-demo-card");

  cards.forEach(card => {
    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "";
  });

  scheduleNext(startRemembranceScene, timings.family);
}

/* ==========================================
   SCENE 3 - SEVEN FAMILY REMEMBRANCE PHOTOS

   CONFIRMED GITHUB FILE LOCATIONS:
   udghatan/assets/demo-female-01.jpg
   udghatan/assets/demo-female-02.jpg
   udghatan/assets/demo-male-01.jpg
   udghatan/assets/demo-male-02.jpg
   udghatan/assets/demo-male-03.jpg
   udghatan/assets/demo-male-04.jpg
   udghatan/assets/demo-male-05.jpg
========================================== */

const remembrancePortraits = [
  "assets/demo-female-01.jpg",
  "assets/demo-female-02.jpg",
  "assets/demo-male-01.jpg",
  "assets/demo-male-02.jpg",
  "assets/demo-male-03.jpg",
  "assets/demo-male-04.jpg",
  "assets/demo-male-05.jpg"
];

function playRemembranceSequence() {
  const stage = scenes.remembrance;

  const gallery = stage
    ? stage.querySelector("#remembrancePortraits")
    : null;

  const livingBlock = stage
    ? stage.querySelector("#livingFamilyBlock")
    : null;

  if (!gallery || !livingBlock) {
    console.error("Scene 3 containers missing:", {
      galleryFound: !!gallery,
      livingBlockFound: !!livingBlock
    });
    return;
  }

  clearEffectTimers();

  gallery.innerHTML = "";

  livingBlock.hidden = true;
  livingBlock.classList.remove("living-family-reveal");

  remembrancePortraits.forEach((src, index) => {
    const card = document.createElement("figure");
    card.className = "remembrance-person";

    const glow = document.createElement("div");
    glow.className = "remembrance-divine-glow";

    const rays = document.createElement("div");
    rays.className = "remembrance-light-rays";

    const img = document.createElement("img");

    img.className = "remembrance-person-photo";
    img.src = src;
    img.alt = "परिवार के दिवंगत सदस्य " + (index + 1);
    img.loading = "eager";

    img.onerror = function () {
      console.error("PHOTO NOT FOUND:", img.src);
      card.classList.add("photo-error");
      img.alt = "फोटो नहीं मिली: " + src;
    };

    const petals = document.createElement("div");
    petals.className = "remembrance-petals";

    for (let i = 0; i < 12; i++) {
      const petal = document.createElement("span");

      petal.textContent = "🌸";

      petal.style.setProperty(
        "--petal-left",
        Math.random() * 100 + "%"
      );

      petal.style.setProperty(
        "--petal-speed",
        (3 + Math.random() * 3) + "s"
      );

      petal.style.setProperty(
        "--petal-delay",
        Math.random() * 3 + "s"
      );

      petals.appendChild(petal);
    }

    card.appendChild(glow);
    card.appendChild(rays);
    card.appendChild(img);
    card.appendChild(petals);

    gallery.appendChild(card);

    const revealTimer = setTimeout(() => {
      card.classList.add("portrait-visible");
    }, index * 1700 + 250);

    effectTimers.push(revealTimer);
  });

  const livingTimer = setTimeout(() => {
    livingBlock.hidden = false;

    requestAnimationFrame(() => {
      livingBlock.classList.add("living-family-reveal");
    });

    console.log("Living family photo revealed.");
  }, 13500);

  effectTimers.push(livingTimer);

  console.log("Scene 3: Seven remembrance photos started.");
}

function startRemembranceScene() {
  if (!showScene(scenes.remembrance)) return;

  console.log("Scene 3: Family Remembrance");

  playRemembranceSequence();

  scheduleNext(startRibbonScene, timings.remembrance);
}

/* ==========================================
   FLOWER PETAL EFFECT
========================================== */

function createPetals() {
  const stage = scenes.ribbon;
  if (!stage) return;

  const oldLayer = stage.querySelector(".petal-layer");
  if (oldLayer) oldLayer.remove();

  const layer = document.createElement("div");
  layer.className = "petal-layer";

  layer.style.cssText = `
    position:absolute;
    inset:0;
    overflow:hidden;
    pointer-events:none;
    z-index:10;
  `;

  stage.appendChild(layer);

  const colors = [
    "#ff6b9d",
    "#ffb347",
    "#fff0a8",
    "#ff4d6d",
    "#ffd166",
    "#ffffff"
  ];

  for (let i = 0; i < 90; i++) {
    const petal = document.createElement("span");

    const size = 8 + Math.random() * 13;
    const duration = 3.5 + Math.random() * 3.5;
    const delay = Math.random() * 2.5;
    const horizontal = -100 + Math.random() * 200;

    petal.style.cssText = `
      position:absolute;
      top:-25px;
      left:${Math.random() * 100}%;
      width:${size}px;
      height:${size * 0.7}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      border-radius:70% 10% 70% 10%;
      opacity:0;
      box-shadow:0 0 7px rgba(255,255,255,.3);
      animation:pvPetalFall ${duration}s ${delay}s linear infinite;
      --petal-x:${horizontal}px;
    `;

    layer.appendChild(petal);
  }
}

/* ==========================================
   GOLDEN FIREWORKS
========================================== */

function createFireworks() {
  const stage = scenes.ribbon;
  if (!stage) return;

  const oldLayer = stage.querySelector(".firework-layer");
  if (oldLayer) oldLayer.remove();

  const layer = document.createElement("div");
  layer.className = "firework-layer";

  layer.style.cssText = `
    position:absolute;
    inset:0;
    overflow:hidden;
    pointer-events:none;
    z-index:11;
  `;

  stage.appendChild(layer);

  for (let i = 0; i < 18; i++) {
    const spark = document.createElement("span");

    spark.textContent = "✦";

    spark.style.cssText = `
      position:absolute;
      left:${5 + Math.random() * 90}%;
      top:${8 + Math.random() * 65}%;
      color:#ffd76a;
      font-size:${18 + Math.random() * 30}px;
      text-shadow:0 0 15px #ffd76a;
      animation:pvFirework 1.7s ${Math.random() * 2}s ease-in-out infinite;
    `;

    layer.appendChild(spark);
  }
}

/* ==========================================
   SCENE 4 - GRAND INAUGURATION
========================================== */

function startRibbonScene() {
  if (!showScene(scenes.ribbon)) return;

  console.log("Scene 4: Grand Inauguration Started");

  createPetals();
  createFireworks();

  scheduleNext(startServicesScene, timings.ribbon);
}

/* ==========================================
   SCENE 5 - SERVICES REVEAL
========================================== */

function startServicesScene() {
  if (!showScene(scenes.services)) return;

  console.log("Scene 5: PVrajCMS Services Reveal");

  const cards = scenes.services.querySelectorAll(".service-reveal-card");

  cards.forEach(card => {
    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "";
  });

  scheduleNext(startFinalScene, timings.services);
}

/* ==========================================
   SCENE 6 - FINAL FAMILY MESSAGE
========================================== */

function startFinalScene() {
  if (!showScene(scenes.final)) return;

  console.log("Scene 6: Final Family Message");

  scheduleNext(startThankYouScene, timings.final);
}

/* ==========================================
   SCENE 7 - THANK YOU
========================================== */

function startThankYouScene() {
  if (!showScene(scenes.thanks)) return;

  console.log("Scene 7: Thank You");

  scheduleNext(finishCeremony, timings.thanks);
}

function finishCeremony() {
  clearSceneTimer();

  console.log("PVrajCMS Digital Inauguration Completed");
  console.log("Total duration: 450 seconds (7 minutes 30 seconds)");
}

/* ==========================================
   START CEREMONY
========================================== */

if (startButton) {
  startButton.addEventListener("click", async function () {
    if (ceremonyStarted) return;

    ceremonyStarted = true;

    startButton.disabled = true;
    startButton.textContent = "समारोह शुरू हो रहा है...";

    await playMusic();

    startWelcomeScene();
  });
} else {
  console.error("Start Ceremony button not found.");
}

/* ==========================================
   DYNAMIC ANIMATION CSS
========================================== */

const animationStyle = document.createElement("style");

animationStyle.textContent = `
@keyframes pvPetalFall {
  0% {
    transform:translate3d(0,-30px,0) rotate(0deg);
    opacity:0;
  }

  10% {
    opacity:1;
  }

  100% {
    transform:translate3d(var(--petal-x),110vh,0) rotate(720deg);
    opacity:.15;
  }
}

@keyframes pvFirework {
  0%, 100% {
    opacity:0;
    transform:scale(.3) rotate(0deg);
  }

  50% {
    opacity:1;
    transform:scale(1.5) rotate(90deg);
  }
}

.ribbon-left,
.ribbon-right,
.ribbon-scissors {
  will-change:transform;
}
`;

document.head.appendChild(animationStyle);

/* ==========================================
   CLEANUP
========================================== */

window.addEventListener("beforeunload", function () {
  clearSceneTimer();
  clearEffectTimers();

  if (musicURL) {
    URL.revokeObjectURL(musicURL);
  }
});

/* ==========================================
   PROJECT READY
========================================== */

console.log("PVrajCMS Digital Inauguration Ready");

console.log(
  "Seven scenes configured for 450 seconds (7 minutes 30 seconds)."
);

/* ==========================================
   CONTINUOUS FLOWER RAIN
========================================== */

(function startGlobalFlowerRain() {
  const flowerLayer = document.createElement("div");

  flowerLayer.id = "pvGlobalFlowerRain";

  flowerLayer.style.cssText = `
    position:fixed;
    inset:0;
    width:100%;
    height:100%;
    overflow:hidden;
    pointer-events:none;
    z-index:9999;
  `;

  document.body.appendChild(flowerLayer);

  const flowers = ["🌸", "🌼", "🌺", "🌷", "✿"];

  function createFlower() {
    const flower = document.createElement("span");

    flower.textContent =
      flowers[Math.floor(Math.random() * flowers.length)];

    const size = 13 + Math.random() * 17;
    const duration = 6 + Math.random() * 7;
    const horizontal = -100 + Math.random() * 200;

    flower.style.cssText = `
      position:absolute;
      top:-40px;
      left:${Math.random() * 100}%;
      font-size:${size}px;
      opacity:${0.55 + Math.random() * 0.4};
      filter:drop-shadow(0 0 5px rgba(255,220,150,.5));
      animation:pvGlobalFlowerFall ${duration}s linear forwards;
      --flower-drift:${horizontal}px;
    `;

    flowerLayer.appendChild(flower);

    setTimeout(() => {
      flower.remove();
    }, duration * 1000 + 500);
  }

  const flowerStyle = document.createElement("style");

  flowerStyle.textContent = `
    @keyframes pvGlobalFlowerFall {
      0% {
        transform:translate3d(0,-20px,0) rotate(0deg);
        opacity:0;
      }

      10% {
        opacity:.9;
      }

      50% {
        transform:translate3d(
          calc(var(--flower-drift) / 2),
          50vh,
          0
        ) rotate(180deg);
      }

      100% {
        transform:translate3d(
          var(--flower-drift),
          110vh,
          0
        ) rotate(360deg);
        opacity:0;
      }
    }
  `;

  document.head.appendChild(flowerStyle);

  for (let i = 0; i < 22; i++) {
    setTimeout(createFlower, i * 250);
  }

  setInterval(createFlower, 420);

  console.log("PVrajCMS: Continuous flower rain enabled.");
})();
