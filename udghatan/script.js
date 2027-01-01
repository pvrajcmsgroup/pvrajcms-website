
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

let ceremonyStarted = false;
let sceneTimer = null;
let mantraPlayer = null;
let ribbonTimers = [];
let remembranceTimers = [];

/* ==========================================
   SCENE TIMINGS - TOTAL 450 SECONDS
========================================== */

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

console.log("Total Ceremony Duration:", totalCeremonySeconds);


/* ==========================================
   GAYATRI MANTRA - YOUTUBE PLAYER
========================================== */

function playMusic() {
  if (mantraPlayer) return;

  const player = document.createElement("iframe");

  player.id = "pvGayatriMantraPlayer";

  player.src =
    "https://www.youtube.com/embed/nwRoHC83wx0" +
    "?autoplay=1&controls=1&rel=0&playsinline=1";

  player.title = "Gayatri Mantra - Anuradha Paudwal - T-Series Bhakti Sagar";

  player.allow =
    "autoplay; encrypted-media; picture-in-picture; fullscreen";

  player.allowFullscreen = true;

  player.style.cssText = `
    position:fixed;
    width:220px;
    height:124px;
    right:12px;
    bottom:12px;
    z-index:10000;
    border:2px solid #d9b45b;
    border-radius:10px;
    background:#06152f;
    box-shadow:0 0 20px rgba(255,215,100,.35);
  `;

  document.body.appendChild(player);
  mantraPlayer = player;

  setTimeout(() => {
    if (mantraPlayer) {
      mantraPlayer.remove();
      mantraPlayer = null;
    }
  }, 450000);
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

function clearRibbonTimers() {
  ribbonTimers.forEach(timer => clearTimeout(timer));
  ribbonTimers = [];
}

function clearRemembranceTimers() {
  remembranceTimers.forEach(timer => clearTimeout(timer));
  remembranceTimers = [];
}

function hideAllScenes() {
  if (welcomeScreen) {
    welcomeScreen.hidden = true;
  }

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
   SCENE 1 - HAVAN / WELCOME
========================================== */

function startWelcomeScene() {
  if (!showScene(scenes.welcome)) return;

  console.log("Scene 1: Havan and Welcome");

  scheduleNext(
    startFamilyScene,
    timings.welcome
  );
}


/* ==========================================
   SCENE 2 - FAMILY ARRIVAL
========================================== */

function startFamilyScene() {
  if (!showScene(scenes.family)) return;

  console.log("Scene 2: Family Arrival");

  const cards = scenes.family.querySelectorAll(
    ".family-demo-card"
  );

  cards.forEach(card => {
    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "";
  });

  scheduleNext(
    startRemembranceScene,
    timings.family
  );
}


/* ==========================================
   SCENE 3 - SEVEN FAMILY REMEMBRANCE
   ONE PHOTO EVERY 5 SECONDS
========================================== */

const remembrancePortraits = [
  "assets/family/demo-female-01.png",
  "assets/family/demo-female-02.png",
  "assets/family/demo-male-01.png",
  "assets/family/demo-male-02.png",
  "assets/family/demo-male-03.png",
  "assets/family/demo-male-04.png",
  "assets/family/demo-male-05.png"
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
    console.error("Remembrance containers missing.");
    return;
  }

  clearRemembranceTimers();

  gallery.innerHTML = "";

  livingBlock.hidden = true;

  livingBlock.classList.remove(
    "living-family-reveal",
    "is-visible"
  );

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

    /*
      हर फोटो पिछले फोटो के 5 सेकंड बाद आएगी।
      पहली फोटो 0.25 सेकंड पर आएगी।
    */

    const arrivalTimer = setTimeout(() => {
      if (stage.hidden) return;

      card.classList.add("portrait-visible");

      console.log(
        "Divya Jyoti Arrival:",
        index + 1,
        "at",
        index * 5,
        "seconds"
      );
    }, index * 5000 + 250);

    remembranceTimers.push(arrivalTimer);
  });

  /*
    सातवीं फोटो के आने के बाद जीवित परिवार
    की फोटो दिखाई जाएगी।
  */

  const livingTimer = setTimeout(() => {
    if (stage.hidden) return;

    livingBlock.hidden = false;

    requestAnimationFrame(() => {
      livingBlock.classList.add("living-family-reveal");
      livingBlock.classList.add("is-visible");
    });

  }, 37500);

  remembranceTimers.push(livingTimer);

  console.log(
    "Seven remembrance photos scheduled at 5-second intervals."
  );
}

function startRemembranceScene() {
  if (!showScene(scenes.remembrance)) return;

  console.log("Scene 3: Family Remembrance");

  playRemembranceSequence();

  scheduleNext(
    startRibbonScene,
    timings.remembrance
  );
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
    z-index:100;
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
    z-index:101;
  `;

  stage.appendChild(layer);

  for (let i = 0; i < 24; i++) {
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
   FLOWER GARLANDS AFTER RIBBON CUT
========================================== */

function createRibbonFlowerGarlands(stage) {
  if (!stage) return;

  const oldGarlands = stage.querySelector(
    ".ribbon-flower-garlands"
  );

  if (oldGarlands) oldGarlands.remove();

  const garlandLayer = document.createElement("div");
  garlandLayer.className = "ribbon-flower-garlands";
  garlandLayer.setAttribute("aria-hidden", "true");

  garlandLayer.style.cssText = `
    position:absolute;
    top:0;
    left:3%;
    right:3%;
    height:240px;
    display:flex;
    justify-content:space-around;
    align-items:flex-start;
    overflow:hidden;
    pointer-events:none;
    z-index:130;
  `;

  const garlandFlowers = ["🌸", "🌼", "🌺", "🌷"];

  for (let i = 0; i < 7; i++) {
    const garland = document.createElement("div");
    garland.className = "ribbon-flower-garland";

    garland.style.cssText = `
      display:flex;
      flex-direction:column;
      align-items:center;
      transform-origin:top center;
      animation:pvGarlandDrop 2.1s ${i * 0.13}s cubic-bezier(.2,.8,.2,1) both;
      filter:drop-shadow(0 2px 4px rgba(0,0,0,.35));
    `;

    const thread = document.createElement("span");
    thread.textContent = "│";

    thread.style.cssText = `
      color:#d8b34e;
      font-size:32px;
      line-height:22px;
    `;

    garland.appendChild(thread);

    for (let j = 0; j < 5; j++) {
      const flower = document.createElement("span");

      flower.textContent =
        garlandFlowers[(i + j) % garlandFlowers.length];

      flower.style.cssText = `
        font-size:25px;
        line-height:23px;
      `;

      garland.appendChild(flower);
    }

    garlandLayer.appendChild(garland);
  }

  stage.appendChild(garlandLayer);
}


/* ==========================================
   RIBBON CUTTING ANIMATION
========================================== */

function prepareRibbonCutting() {
  const stage = scenes.ribbon;
  if (!stage) return;

  clearRibbonTimers();

  const ribbonArea = stage.querySelector(
    ".ribbon-ceremony-area"
  );

  const ribbonLine = stage.querySelector(".ribbon-line");
  const leftRibbon = stage.querySelector(".ribbon-left");
  const rightRibbon = stage.querySelector(".ribbon-right");
  const scissors = stage.querySelector(".ribbon-scissors");
  const bow = stage.querySelector(".ribbon-bow");

  if (!ribbonLine || !leftRibbon || !rightRibbon || !scissors) {
    console.warn(
      "Ribbon decorations not found in index.html."
    );
    return;
  }

  if (ribbonArea) {
    ribbonArea.classList.remove("ribbon-cutting");
  }

  ribbonLine.style.cssText = `
    display:flex !important;
    position:relative;
    width:min(650px,90%);
    height:48px;
    margin:18px auto;
    align-items:center;
    justify-content:center;
    z-index:120;
  `;

  [leftRibbon, rightRibbon].forEach(part => {
    part.style.cssText = `
      display:block !important;
      width:50%;
      height:18px;
      background:linear-gradient(180deg,#ffed9b,#d71935,#9d071c);
      border:1px solid #ffd76a;
      box-shadow:0 3px 12px rgba(0,0,0,.35);
      transition:transform 1.8s ease,opacity 1.8s ease;
    `;
  });

  scissors.style.cssText = `
    display:block !important;
    position:absolute;
    left:50%;
    top:-48px;
    transform:translateX(-50%) rotate(-35deg) scale(.6);
    font-size:42px;
    opacity:0;
    z-index:125;
    transition:all 1.2s ease;
    filter:drop-shadow(0 0 10px gold);
  `;

  if (bow) {
    bow.style.cssText = `
      display:block !important;
      position:absolute;
      left:50%;
      top:50%;
      transform:translate(-50%,-50%);
      font-size:38px;
      z-index:126;
      transition:opacity .5s ease, transform .7s ease;
    `;
  }

  leftRibbon.style.transform = "translateX(0)";
  rightRibbon.style.transform = "translateX(0)";
  leftRibbon.style.opacity = "1";
  rightRibbon.style.opacity = "1";
  scissors.style.opacity = "0";

  if (bow) {
    bow.style.opacity = "1";
    bow.style.transform = "translate(-50%,-50%)";
  }

  const oldGarlands = stage.querySelector(
    ".ribbon-flower-garlands"
  );

  if (oldGarlands) oldGarlands.remove();

  const message = stage.querySelector(
    ".ribbon-action-message"
  );

  if (message) {
    message.classList.remove("ribbon-cut-success");
  }

  // कैंची रिबन की ओर आएगी।
  ribbonTimers.push(setTimeout(() => {
    if (stage.hidden) return;

    scissors.style.opacity = "1";
    scissors.style.transform =
      "translateX(-50%) rotate(0deg) scale(1)";

  }, 8000));

  // कैंची रिबन काटेगी।
  ribbonTimers.push(setTimeout(() => {
    if (stage.hidden) return;

    scissors.style.transform =
      "translateX(-50%) rotate(35deg) scale(1.15)";

    if (bow) {
      bow.style.opacity = "0";
      bow.style.transform =
        "translate(-50%,-50%) scale(.2)";
    }

    leftRibbon.style.transform =
      "translate(-90px,-18px) rotate(-15deg)";

    rightRibbon.style.transform =
      "translate(90px,18px) rotate(15deg)";

    leftRibbon.style.opacity = ".25";
    rightRibbon.style.opacity = ".25";

    if (ribbonArea) {
      ribbonArea.classList.add("ribbon-cutting");
    }

    if (message) {
      message.classList.add("ribbon-cut-success");
    }

    console.log("Ribbon cutting animation completed.");

  }, 12500));

  // रिबन कटने के बाद फूलों की लड़ी नीचे आएगी।
  ribbonTimers.push(setTimeout(() => {
    if (stage.hidden) return;

    createRibbonFlowerGarlands(stage);

    console.log("Flower garlands dropped after ribbon cutting.");

  }, 14000));
}


/* ==========================================
   SCENE 4 - GRAND INAUGURATION
========================================== */

function startRibbonScene() {
  if (!showScene(scenes.ribbon)) return;

  console.log("Scene 4: Grand Inauguration Started");

  createPetals();
  createFireworks();
  prepareRibbonCutting();

  scheduleNext(
    startServicesScene,
    timings.ribbon
  );
}


/* ==========================================
   SCENE 5 - SERVICES REVEAL
========================================== */

function startServicesScene() {
  if (!showScene(scenes.services)) return;

  console.log("Scene 5: PVrajCMS Services Reveal");

  const cards = scenes.services.querySelectorAll(
    ".service-reveal-card"
  );

  cards.forEach(card => {
    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "";
  });

  scheduleNext(
    startFinalScene,
    timings.services
  );
}


/* ==========================================
   SCENE 6 - FINAL FAMILY MESSAGE
========================================== */

function startFinalScene() {
  if (!showScene(scenes.final)) return;

  console.log("Scene 6: Final Family Message");

  scheduleNext(
    startThankYouScene,
    timings.final
  );
}


/* ==========================================
   SCENE 7 - THANK YOU
========================================== */

function startThankYouScene() {
  if (!showScene(scenes.thanks)) return;

  console.log("Scene 7: Thank You");

  scheduleNext(
    finishCeremony,
    timings.thanks
  );
}

function finishCeremony() {
  clearSceneTimer();
  clearRibbonTimers();
  clearRemembranceTimers();

  console.log(
    "PVrajCMS Digital Inauguration Completed"
  );

  console.log(
    "Total duration: 450 seconds (7 minutes 30 seconds)"
  );
}


/* ==========================================
   START CEREMONY
========================================== */

if (startButton) {
  startButton.addEventListener(
    "click",
    function () {

      if (ceremonyStarted) return;

      ceremonyStarted = true;

      startButton.disabled = true;

      startButton.textContent =
        "समारोह शुरू हो रहा है...";

      playMusic();

      startWelcomeScene();
    }
  );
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

@keyframes pvGarlandDrop {
  0% {
    transform:translateY(-260px) rotate(-12deg);
    opacity:0;
  }

  65% {
    transform:translateY(12px) rotate(5deg);
    opacity:1;
  }

  82% {
    transform:translateY(-5px) rotate(-3deg);
  }

  100% {
    transform:translateY(0) rotate(0);
    opacity:1;
  }
}

.ribbon-action-message {
  transition:all 1s ease;
}

.ribbon-cut-success {
  animation:pvRibbonSuccess 1.5s ease both;
}

@keyframes pvRibbonSuccess {
  0% {
    transform:scale(.8);
    opacity:.2;
  }

  100% {
    transform:scale(1);
    opacity:1;
    text-shadow:0 0 18px rgba(255,215,100,.7);
  }
}

`;

document.head.appendChild(animationStyle);


/* ==========================================
   CLEANUP
========================================== */

window.addEventListener("beforeunload", function () {
  clearSceneTimer();
  clearRibbonTimers();
  clearRemembranceTimers();
});


/* ==========================================
   PROJECT READY
========================================== */

console.log(
  "PVrajCMS Digital Inauguration Ready"
);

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

  const flowers = [
    "🌸",
    "🌼",
    "🌺",
    "🌷",
    "✿"
  ];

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

  console.log(
    "PVrajCMS: Continuous flower rain enabled."
  );

})();
