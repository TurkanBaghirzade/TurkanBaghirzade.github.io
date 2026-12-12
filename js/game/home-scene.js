// Scene navigation, fairy movement, mine, libraries, and game UI.
const stage = document.querySelector(".game-stage");
const player = document.querySelector("[data-player]");

if (stage && player) {
  const data = window.PORTFOLIO_DATA || {};
  const copy = data.worlds || {};
  // Stage URLs are consumed by css/styles.css, so they must be relative to that stylesheet.
  const stageImageValue = (imagePath) => `url("../${String(imagePath).replace(/^\.\//, "")}")`;
  const progressCopy = data.gameProgress;
  const liveMessage = document.querySelector(".stage-live");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const gameProgressKey = "turkan-fairy-game-progress-v1";
  let storageErrorNotified = false;
  let storageWarning = null;

  function reportStorageError(error) {
    console.error("Could not save game progress.", error);
    if (storageErrorNotified) return;
    storageErrorNotified = true;
    if (liveMessage) liveMessage.textContent = progressCopy.storage.saveError;
    if (storageWarning) {
      storageWarning.textContent = progressCopy.storage.saveError;
      storageWarning.hidden = false;
    }
  }

  function readGameProgress() {
    const defaults = {
      version: 1,
      achievements: [],
      visitedScenes: [],
      knowledgeCrystals: [],
      completedObstacles: [],
      unlockedCombos: [],
      obstacleDiamonds: 0,
      completedRuns: [],
      unlockedRunProjects: [],
      runDiamonds: 0,
      queenDefeated: false,
      muted: false,
    };
    try {
      const saved = JSON.parse(localStorage.getItem(gameProgressKey) || "null");
      if (!saved || saved.version !== defaults.version) return defaults;
      const validAchievements = new Set(progressCopy.achievements.map((item) => item.id));
      const validScenes = new Set(["home", "castle", "university", "school", "mine"]);
      const validKnowledgeCrystals = new Set(data.libraries.university.crystalIds);
      const validObstacles = new Set(data.bossBattle.obstacles.map((item) => item.id));
      const validCombos = new Set(data.bossBattle.combos.map((item) => item.id));
      const validRunProjects = new Set(data.obstacleRuns.milestones.map((item) => item.projectIndex));
      return {
        ...defaults,
        achievements: Array.isArray(saved.achievements) ? [...new Set(saved.achievements.filter((id) => validAchievements.has(id)))] : [],
        visitedScenes: Array.isArray(saved.visitedScenes) ? [...new Set(saved.visitedScenes.filter((id) => validScenes.has(id)))] : [],
        knowledgeCrystals: Array.isArray(saved.knowledgeCrystals) ? [...new Set(saved.knowledgeCrystals.filter((id) => validKnowledgeCrystals.has(id)))] : [],
        completedObstacles: Array.isArray(saved.completedObstacles) ? [...new Set(saved.completedObstacles.filter((id) => validObstacles.has(id)))] : [],
        unlockedCombos: Array.isArray(saved.unlockedCombos) ? [...new Set(saved.unlockedCombos.filter((id) => validCombos.has(id)))] : [],
        obstacleDiamonds: Number.isSafeInteger(saved.obstacleDiamonds) && saved.obstacleDiamonds > 0 ? saved.obstacleDiamonds : 0,
        completedRuns: Array.isArray(saved.completedRuns) ? [...new Set(saved.completedRuns.filter((id) => data.obstacleRuns.worlds[id]))] : [],
        unlockedRunProjects: Array.isArray(saved.unlockedRunProjects) ? [...new Set(saved.unlockedRunProjects.filter((index) => validRunProjects.has(index)))] : [],
        runDiamonds: Number.isSafeInteger(saved.runDiamonds) && saved.runDiamonds > 0 ? saved.runDiamonds : 0,
        queenDefeated: saved.queenDefeated === true,
        muted: saved.muted === true,
      };
    } catch (error) {
      reportStorageError(error);
      return defaults;
    }
  }

  let gameProgress = readGameProgress();
  const fade = document.createElement("div");
  fade.className = "stage-transition";
  fade.setAttribute("aria-hidden", "true");
  document.body.append(fade);

  const gate = document.createElement("button");
  gate.type = "button";
  gate.className = "portal-door world-gate";
  gate.setAttribute("aria-label", copy.homeDoor || "Enter the Castle World");
  gate.innerHTML = `<span class="portal-ring" aria-hidden="true"></span><span class="gate-leaf gate-leaf-left" aria-hidden="true"></span><span class="gate-leaf gate-leaf-right" aria-hidden="true"></span><span class="portal-label">${copy.homeDoor || "ENTER THE CASTLE WORLD"} <span aria-hidden="true">✦</span></span>`;
  stage.append(gate);

  const hudTitle = document.querySelector(".hud-title");
  const worldBadge = document.querySelector(".world-badge");
  const hudProgress = document.querySelector(".hud-progress");
  const kicker = document.querySelector(".stage-kicker");
  const heading = document.querySelector("#stage-title");
  const intro = document.querySelector(".stage-copy > p:not(.stage-kicker)");
  const stageLink = document.querySelector(".stage-link");
  const edgeLink = document.querySelector(".edge-hint");
  const sceneNav = document.createElement("nav");
  sceneNav.className = "scene-nav";
  sceneNav.setAttribute("aria-label", "Game scenes");
  const navItems = data.sceneNavigation?.items || [
    { id: "home", label: "Home" }, { id: "university", label: "University Library" },
    { id: "school", label: "School Library" }, { id: "mine", label: "Mine" },
  ];
  const visitedScenes = new Set(["home", ...gameProgress.visitedScenes]);
  sceneNav.innerHTML = `<div class="scene-nav-items">${navItems.map((item) => `<button type="button" class="scene-nav-item" data-scene="${item.id}">${item.label}</button>`).join("")}</div><span class="scene-visit-count" aria-live="polite"></span>`;
  stage.append(sceneNav);
  const sceneTaskHint = document.createElement("p");
  sceneTaskHint.className = "scene-task-hint";
  sceneTaskHint.setAttribute("aria-live", "polite");
  stage.append(sceneTaskHint);
  const mapPlaces = [
    { id: "home", label: "Home", shortLabel: "Home", x: 12, y: 56 },
    { id: "castle", label: "Castle World", shortLabel: "Castle", x: 35, y: 38 },
    { id: "university", label: "University Library", shortLabel: "ADA", x: 62, y: 24 },
    { id: "school", label: "School Library", shortLabel: "School", x: 84, y: 52 },
    { id: "mine", label: "The Mine", shortLabel: "Mine", x: 55, y: 76 },
  ];
  const mapTrigger = document.createElement("button");
  mapTrigger.type = "button";
  mapTrigger.className = "world-map-trigger";
  mapTrigger.setAttribute("aria-label", "Open the enchanted world map");
  mapTrigger.setAttribute("aria-controls", "world-map-overlay");
  mapTrigger.setAttribute("aria-expanded", "false");
  mapTrigger.innerHTML = '<span class="map-book-glyph" aria-hidden="true"><span class="map-book-rune">✦</span></span><span class="map-book-label">Map</span><span class="map-book-spark" aria-hidden="true">✧</span>';
  stage.append(mapTrigger);

  const worldMap = document.createElement("div");
  worldMap.className = "world-map-overlay";
  worldMap.id = "world-map-overlay";
  worldMap.hidden = true;
  worldMap.innerHTML = `
    <section class="world-map-book" role="dialog" aria-modal="true" aria-labelledby="world-map-title">
      <header class="world-map-header">
        <div><p class="world-map-kicker">✦ THE ENCHANTED ATLAS ✦</p><h2 id="world-map-title">The Starlight Map</h2><p>Choose a world from the pages of my magical atlas.</p></div>
        <button class="world-map-close" type="button" aria-label="Close the map">×</button>
      </header>
      <div class="world-map-art" aria-label="Map of Turkan’s portfolio worlds">
        <svg class="world-map-path" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
          <path class="map-route-shadow" d="M120 280 C205 255 245 166 345 185 S500 119 620 120 S765 143 840 260 M345 185 C382 267 438 353 550 380"/>
          <path class="map-route" d="M120 280 C205 255 245 166 345 185 S500 119 620 120 S765 143 840 260 M345 185 C382 267 438 353 550 380"/>
          <path class="map-island island-one" d="M83 263 C105 224 168 220 190 253 C206 276 176 307 133 312 C96 316 66 296 83 263Z"/>
          <path class="map-island island-two" d="M282 154 C307 120 365 123 396 151 C424 179 400 220 356 229 C312 236 269 204 282 154Z"/>
          <path class="map-island island-three" d="M560 91 C590 57 652 65 674 98 C697 130 667 159 621 160 C578 160 539 132 560 91Z"/>
          <path class="map-island island-four" d="M782 222 C812 188 867 203 888 236 C908 269 878 298 836 302 C795 306 762 265 782 222Z"/>
          <path class="map-island island-five" d="M493 362 C512 326 576 326 604 354 C632 382 602 419 555 426 C516 432 476 404 493 362Z"/>
        </svg>
        <div class="world-map-places"></div>
      </div>
      <footer class="world-map-footer"><span class="map-current-marker" aria-hidden="true"></span><span class="map-current-label"></span><span class="world-map-hint">Your current world glows brightest</span></footer>
    </section>
  `;
  const worldMapPlaces = worldMap.querySelector(".world-map-places");
  mapPlaces.forEach((place) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "world-map-place";
    button.dataset.mapPlace = place.id;
    button.style.left = `${place.x}%`;
    button.style.top = `${place.y}%`;
    button.setAttribute("aria-label", `Travel to ${place.label}`);
    button.innerHTML = `<span class="world-map-place-dot" aria-hidden="true"></span><span class="world-map-place-label">${place.label}</span>`;
    worldMapPlaces.append(button);
  });
  document.body.append(worldMap);

  const miniMap = document.createElement("aside");
  miniMap.className = "mini-world-map";
  miniMap.setAttribute("aria-label", "Mini world map");
  miniMap.innerHTML = `
    <span class="mini-map-heading">ENCHANTED ATLAS <span class="mini-map-location"></span></span>
    <div class="mini-map-art" aria-hidden="true">
      <svg viewBox="0 0 1000 500" preserveAspectRatio="none"><path d="M100 270 C190 245 215 160 330 185 S475 117 570 110 S760 130 810 210 S710 330 630 375 S365 370 330 185"/></svg>
      ${mapPlaces.map((place) => `<span class="mini-map-place" data-map-place="${place.id}" style="left:${place.x}%;top:${place.y}%"><span>${place.shortLabel}</span></span>`).join("")}
    </div>
  `;
  stage.append(miniMap);

  const pixie = document.createElement("button");
  pixie.type = "button";
  pixie.className = "pixie-companion";
  pixie.setAttribute("aria-label", progressCopy.guide.buttonLabel);
  pixie.setAttribute("aria-controls", "pixie-quest-overlay");
  pixie.setAttribute("aria-expanded", "false");
  pixie.innerHTML = '<span class="pixie-wing pixie-wing-left"></span><span class="pixie-wing pixie-wing-right"></span><span class="pixie-core">✦</span>';
  stage.append(pixie);

  const questOverlay = document.createElement("div");
  questOverlay.className = "pixie-quest-overlay";
  questOverlay.id = "pixie-quest-overlay";
  questOverlay.hidden = true;
  questOverlay.innerHTML = `
    <section class="pixie-quest-card" role="dialog" aria-modal="true" aria-labelledby="pixie-quest-title">
      <header class="pixie-quest-header">
        <h2 id="pixie-quest-title"></h2>
        <button class="pixie-quest-close" type="button"></button>
      </header>
      <ol class="pixie-quest-list"></ol>
      <h3 class="pixie-badges-title"></h3>
      <ul class="pixie-badges-list"></ul>
    </section>
  `;
  stage.append(questOverlay);

  const gameControls = document.createElement("div");
  gameControls.className = "game-system-controls";
  const soundButton = document.createElement("button");
  soundButton.type = "button";
  soundButton.className = "game-sound-toggle";
  const cvButton = document.createElement("button");
  cvButton.type = "button";
  cvButton.className = "game-cv-control";
  cvButton.disabled = true;
  gameControls.append(soundButton, cvButton);
  const obstacleRunButton = document.createElement("button");
  obstacleRunButton.type = "button";
  obstacleRunButton.className = "game-obstacle-run";
  gameControls.append(obstacleRunButton);
  stage.append(gameControls);

  const achievementToast = document.createElement("aside");
  achievementToast.className = "game-achievement-toast";
  achievementToast.setAttribute("role", "status");
  achievementToast.setAttribute("aria-live", "polite");
  achievementToast.hidden = true;
  achievementToast.innerHTML = '<span class="achievement-toast-icon" aria-hidden="true"></span><span class="achievement-toast-copy"><strong></strong><small></small></span>';
  stage.append(achievementToast);

  storageWarning = document.createElement("aside");
  storageWarning.className = "game-save-warning";
  storageWarning.setAttribute("role", "alert");
  storageWarning.hidden = !storageErrorNotified;
  if (storageErrorNotified) storageWarning.textContent = progressCopy.storage.saveError;
  stage.append(storageWarning);

  const goalSummary = document.querySelector("[data-goal-summary]");
  const pickaxe = document.createElement("span");
  pickaxe.className = "fairy-pickaxe";
  pickaxe.setAttribute("aria-hidden", "true");
  player.append(pickaxe);

  const mapCloseButton = worldMap.querySelector(".world-map-close");
  let worldMapOpen = false;
  let questOpen = false;
  let obstacleLayer = null;
  let obstacleReturnFocus = null;
  let obstacleTimers = [];
  let obstacleState = null;
  let obstacleRun = null;
  let obstacleRunLayer = null;
  let achievementTimer = 0;
  let audioContext = null;
  let audioMasterGain = null;
  let musicTimer = 0;
  let musicNoteIndex = 0;
  let audioUnavailableReported = false;
  let cvControl = cvButton;
  if (hudTitle && copy.homeTitle) hudTitle.textContent = copy.homeTitle;
  if (intro && copy.homeIntro) intro.textContent = copy.homeIntro;
  if (stageLink) stageLink.hidden = true;
  if (edgeLink) edgeLink.hidden = true;
  stage.style.setProperty("--stage-image", stageImageValue("images/backgrounds/home.jpeg"));

  const controls = new Set();
  const keyDirections = new Map([
    ["ArrowLeft", [-1, 0]], ["a", [-1, 0]], ["A", [-1, 0]],
    ["ArrowRight", [1, 0]], ["d", [1, 0]], ["D", [1, 0]],
    ["ArrowUp", [0, -1]], ["w", [0, -1]], ["W", [0, -1]],
    ["ArrowDown", [0, 1]], ["s", [0, 1]], ["S", [0, 1]],
  ]);
  let x = stage.clientWidth * 0.88;
  let y = stage.clientHeight * 0.84;
  let targetX = x;
  let targetY = y;
  let walkingSpeed = 0;
  let walking = false;
  let entering = false;
  let transitioning = false;
  let castleWorld = false;
  let mineWorld = false;
  let pointerId = null;
  let animationFrame = 0;
  let previousFrame = 0;
  let currentLibrary = null;
  let castleHotspots = null;
  let mineHotspots = null;
  let battleWorld = false;
  let bossBattleLayer = null;
  let battleState = null;
  let battleController = null;
  let libraryLayer = null;
  let cardOverlay = null;
  let skillRevealOverlay = null;
  let skillRevealClose = null;
  let skillRevealReturnFocus = null;
  let digging = false;
  let magicBagPanel = null;
  let lastNearbyId = "";
  let arrivalAction = null;
  const magicBagKey = "turkan-castle-treasures-v1";
  let unlockedSkills = readMagicBag();
  let lastDustAt = 0;

  function currentPlaceId() {
    return currentLibrary || (mineWorld ? "mine" : (castleWorld ? "castle" : "home"));
  }

  function currentFloor() {
    return data.sceneFloors[currentPlaceId()] || data.sceneFloors.home;
  }

  function floorBottom() {
    return Math.min(stage.clientHeight * currentFloor().bottom, walkBottom());
  }

  function setSceneHint(message = null) {
    const placeId = currentPlaceId();
    const hint = message || (placeId === "home"
      ? data.home.sceneHint
      : (placeId === "castle"
        ? copy.sceneHint
        : (placeId === "mine" ? data.skillsScene.sceneHint : data.libraries[placeId].hint)));
    sceneTaskHint.textContent = hint;
    stage.dataset.actionHint = hint;
  }

  function collectedKnowledgeCrystals() {
    return gameProgress.knowledgeCrystals.length;
  }

  function isMineUnlocked() {
    return collectedKnowledgeCrystals() === data.libraries.university.crystalIds.length;
  }

  function updateKnowledgeCrystalCounter() {
    if (!libraryLayer || currentLibrary !== "university") return;
    libraryLayer.querySelector(".knowledge-crystal-count").textContent = data.knowledgeCrystals.counter
      .replace("{current}", String(collectedKnowledgeCrystals()))
      .replace("{total}", String(data.libraries.university.crystalIds.length));
  }

  function collectKnowledgeCrystal(item) {
    if (currentLibrary !== "university" || !data.libraries.university.crystalIds.includes(item.id)
      || gameProgress.knowledgeCrystals.includes(item.id)) return;
    gameProgress.knowledgeCrystals.push(item.id);
    saveGameProgress();
    updateKnowledgeCrystalCounter();
    const collected = collectedKnowledgeCrystals();
    const total = data.libraries.university.crystalIds.length;
    const counter = data.knowledgeCrystals.counter
      .replace("{current}", String(collected))
      .replace("{total}", String(total));
    setSceneHint(collected === total
      ? data.knowledgeCrystals.mineUnlockedHint
      : data.knowledgeCrystals.collectedHint.replace("{counter}", counter));
    if (liveMessage) liveMessage.textContent = sceneTaskHint.textContent;
  }

  function updateObstacleRunButton() {
    const world = data.obstacleRuns.worlds[currentPlaceId()];
    obstacleRunButton.textContent = data.obstacleRuns.ui.button;
    obstacleRunButton.setAttribute("aria-label", data.obstacleRuns.ui.buttonAria.replace("{world}", world.label));
  }

  function openObstacleRun() {
    if (entering || transitioning || digging || battleWorld || questOpen || obstacleLayer || obstacleRunLayer) return;
    controls.clear();
    walking = false;
    arrivalAction = null;
    player.classList.remove("is-moving");
    const worldId = currentPlaceId();
    obstacleRun = window.ObstacleRuns.start({
      stage,
      config: data.obstacleRuns,
      worldId,
      fairySrc: player.querySelector("img").src,
      alreadyComplete: gameProgress.completedRuns.includes(worldId),
      unlockedProjects: gameProgress.unlockedRunProjects,
      onMilestone: (result) => {
        if (gameProgress.unlockedRunProjects.includes(result.projectIndex)) return;
        gameProgress.unlockedRunProjects.push(result.projectIndex);
        gameProgress.runDiamonds += result.diamonds;
        saveGameProgress();
        updateMagicBag();
      },
      onComplete: (result) => {
        if (!gameProgress.completedRuns.includes(result.worldId)) {
          gameProgress.completedRuns.push(result.worldId);
        }
        gameProgress.runDiamonds += result.diamonds;
        saveGameProgress();
        updateMagicBag();
        syncAchievements();
      },
      onClose: () => {
        obstacleRun = null;
        obstacleRunLayer = null;
        obstacleRunButton.focus();
      },
    });
    obstacleRunLayer = obstacleRun.element;
  }

  function updateWorldMap() {
    const activeId = currentPlaceId();
    const place = mapPlaces.find((entry) => entry.id === activeId);
    mapTrigger.dataset.currentPlace = activeId;
    worldMap.querySelector(".map-current-label").textContent = `You are here: ${place?.label || "Home"}`;
    miniMap.querySelector(".mini-map-location").textContent = place?.shortLabel || "Home";
    const destinations = mapPlaces.map((entry) => entry.label).join(", ");
    miniMap.setAttribute("aria-label", `Mini world map showing ${destinations}. Current location: ${place?.label || "Home"}.`);
    worldMapPlaces.querySelectorAll(".world-map-place").forEach((button) => {
      const current = button.dataset.mapPlace === activeId;
      button.classList.toggle("is-current", current);
      if (current) button.setAttribute("aria-current", "location");
      else button.removeAttribute("aria-current");
    });
    miniMap.querySelectorAll(".mini-map-place").forEach((marker) => {
      marker.classList.toggle("is-current", marker.dataset.mapPlace === activeId);
    });
  }

  function openWorldMap() {
    if (entering || transitioning || digging || battleWorld || obstacleLayer || obstacleRunLayer || worldMapOpen) return;
    if (questOpen) setQuestJournal(false, false);
    if (cardOverlay?.hidden === false) closeLibraryCard();
    if (skillRevealOverlay?.hidden === false) closeSkillReveal();
    worldMapOpen = true;
    walking = false;
    arrivalAction = null;
    controls.clear();
    player.classList.remove("is-moving");
    updateWorldMap();
    worldMap.hidden = false;
    mapTrigger.setAttribute("aria-expanded", "true");
    mapCloseButton.focus();
  }

  function closeWorldMap(restoreFocus = true) {
    if (!worldMapOpen) return;
    worldMapOpen = false;
    worldMap.hidden = true;
    mapTrigger.setAttribute("aria-expanded", "false");
    if (restoreFocus) mapTrigger.focus();
  }

  function celebrateArrival() {
    const burst = document.createElement("span");
    burst.className = "arrival-burst";
    burst.setAttribute("aria-hidden", "true");
    burst.style.left = `${x}px`;
    burst.style.top = `${Math.max(100, y - player.offsetHeight * 0.62)}px`;
    for (let index = 0; index < 12; index += 1) {
      const spark = document.createElement("span");
      spark.textContent = index % 3 === 0 ? "✧" : "✦";
      spark.style.setProperty("--spark-angle", `${index * 30}deg`);
      spark.style.setProperty("--spark-delay", `${(index % 4) * 24}ms`);
      burst.append(spark);
    }
    stage.append(burst);
    window.setTimeout(() => burst.remove(), reduceMotion.matches ? 100 : 1100);
  }

  function leaveFairyDust(timestamp) {
    if (timestamp - lastDustAt < 90) return;
    lastDustAt = timestamp;
    const dustTrail = stage.querySelectorAll(".fairy-dust");
    if (dustTrail.length >= 14) dustTrail[0].remove();
    const dust = document.createElement("span");
    dust.className = "fairy-dust";
    dust.setAttribute("aria-hidden", "true");
    dust.textContent = Math.random() > 0.65 ? "✧" : "✦";
    const direction = player.classList.contains("faces-left") ? 1 : -1;
    dust.style.left = `${x + direction * (20 + Math.random() * 18)}px`;
    dust.style.top = `${y - 10 - Math.random() * 14}px`;
    dust.style.setProperty("--dust-drift", `${direction * (12 + Math.random() * 16)}px`);
    stage.append(dust);
    window.setTimeout(() => dust.remove(), reduceMotion.matches ? 100 : 900);
  }

  function walkBottom() {
    return stage.clientHeight - (sceneNav?.offsetHeight || 0) - 18;
  }

  function markSceneVisited(id) {
    const isNewVisit = !visitedScenes.has(id);
    visitedScenes.add(id);
    if (isNewVisit) saveGameProgress();
    if (id !== "home") celebrateArrival();
    const activeScene = id === "castle" ? "home" : id;
    const count = sceneNav.querySelector(".scene-visit-count");
    count.textContent = `${data.sceneNavigation?.progressLabel || "Scenes visited"} ${visitedScenes.size}/5`;
    sceneNav.querySelectorAll(".scene-nav-item").forEach((button) => {
      const active = button.dataset.scene === activeScene;
      button.classList.toggle("is-current", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    updateWorldMap();
    updateObstacleRunButton();
    setSceneHint();
  }

  function syncSceneNav() {
    const id = currentLibrary || (mineWorld ? "mine" : "home");
    sceneNav.querySelectorAll(".scene-nav-item").forEach((button) => {
      const active = button.dataset.scene === id;
      button.classList.toggle("is-current", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    updateWorldMap();
    updateObstacleRunButton();
    setSceneHint();
  }

  function saveGameProgress() {
    try {
      gameProgress.visitedScenes = [...visitedScenes];
      localStorage.setItem(gameProgressKey, JSON.stringify(gameProgress));
    } catch (error) {
      reportStorageError(error);
    }
  }

  function saveMagicBag() {
    try {
      localStorage.setItem(magicBagKey, JSON.stringify(unlockedSkills));
    } catch (error) {
      reportStorageError(error);
    }
  }

  function isCvUnlocked() {
    return unlockedSkills.length === data.skillsScene.items.length && gameProgress.queenDefeated;
  }

  function mineDiamonds() {
    return unlockedSkills.length * data.bossBattle.diamondsPerTreasure;
  }

  function questProgress(id) {
    const skillTotal = data.skillsScene.items.length;
    const obstacleRunQuest = progressCopy.quests.find((quest) => quest.id === "obstacle-run");
    const values = {
      "mine-diamonds": [Math.min(mineDiamonds(), 3), 3],
      "all-skills": [Math.min(unlockedSkills.length, skillTotal), skillTotal],
      "obstacle-run": [Math.min(gameProgress.completedRuns.length, obstacleRunQuest.target), obstacleRunQuest.target],
      "ice-queen": [gameProgress.queenDefeated ? 1 : 0, 1],
      cv: [isCvUnlocked() ? 1 : 0, 1],
    };
    const [current, target] = values[id] || [0, 1];
    return { current, target, complete: current >= target };
  }

  function renderGoalSummary() {
    if (!goalSummary) return;
    const goal = progressCopy.goal;
    const title = document.createElement("h2");
    title.textContent = goal.title;
    const steps = document.createElement("ol");
    goal.steps.forEach((step) => {
      const item = document.createElement("li");
      item.textContent = step;
      steps.append(item);
    });
    goalSummary.replaceChildren(title, steps);
    goalSummary.hidden = castleWorld || currentLibrary !== null || mineWorld || battleWorld;
  }

  function setGoalSummaryVisible(visible) {
    if (goalSummary) goalSummary.hidden = !visible;
  }

  function updateCvControl() {
    const unlocked = isCvUnlocked();
    if (unlocked && cvControl.tagName !== "A") {
      const link = document.createElement("a");
      link.className = "game-cv-control";
      link.href = progressCopy.cv.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      cvControl.replaceWith(link);
      cvControl = link;
    } else if (!unlocked && cvControl.tagName !== "BUTTON") {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "game-cv-control";
      button.disabled = true;
      cvControl.replaceWith(button);
      cvControl = button;
    }
    cvControl.textContent = unlocked ? progressCopy.cv.openLabel : progressCopy.cv.lockedLabel;
    cvControl.setAttribute("aria-label", unlocked ? progressCopy.cv.openAria : progressCopy.cv.lockedAria);
    if (!unlocked) cvControl.disabled = true;
  }

  function updateSoundControl() {
    const muted = gameProgress.muted;
    soundButton.textContent = muted ? progressCopy.audio.soundOffLabel : progressCopy.audio.soundOnLabel;
    soundButton.setAttribute("aria-label", muted ? progressCopy.audio.soundOffAria : progressCopy.audio.soundOnAria);
    soundButton.setAttribute("aria-pressed", String(muted));
  }

  function reportAudioUnavailable(error = null) {
    if (audioUnavailableReported) return;
    audioUnavailableReported = true;
    if (error) console.error("Could not start the portfolio audio.", error);
    if (liveMessage) liveMessage.textContent = progressCopy.audio.unsupportedMessage;
  }

  function startAmbientAudio() {
    if (gameProgress.muted) return;
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      reportAudioUnavailable();
      return;
    }
    try {
      if (!audioContext) {
        audioContext = new AudioContextConstructor();
        audioMasterGain = audioContext.createGain();
        audioMasterGain.gain.value = 0.12;
        audioMasterGain.connect(audioContext.destination);
        [174.61, 220, 261.63].forEach((frequency, index) => {
          const oscillator = audioContext.createOscillator();
          const voiceGain = audioContext.createGain();
          oscillator.type = "sine";
          oscillator.frequency.value = frequency;
          voiceGain.gain.value = [0.07, 0.045, 0.025][index];
          oscillator.connect(voiceGain);
          voiceGain.connect(audioMasterGain);
          oscillator.start();
        });
      } else {
        audioMasterGain.gain.setTargetAtTime(0.12, audioContext.currentTime, 0.18);
      }
      if (audioContext.state === "suspended") {
        audioContext.resume().catch(reportAudioUnavailable);
      }
      if (!musicTimer) musicTimer = window.setInterval(playAmbientNote, 1500);
    } catch (error) {
      reportAudioUnavailable(error);
    }
  }

  function playAmbientNote() {
    if (gameProgress.muted || !audioContext || audioContext.state !== "running" || !audioMasterGain) return;
    const notes = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 493.88, 587.33];
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.value = notes[musicNoteIndex % notes.length];
    musicNoteIndex += 1;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
    oscillator.connect(gain);
    gain.connect(audioMasterGain);
    oscillator.start(now);
    oscillator.stop(now + 0.68);
  }

  function playSoundEffect(kind) {
    if (gameProgress.muted || !audioContext || !audioMasterGain) return;
    const frequencies = { badge: 880, dig: 620, return: 740, victory: 1046, sparkle: 980 };
    const frequency = frequencies[kind];
    if (!frequency) return;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.2, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    oscillator.connect(gain);
    gain.connect(audioMasterGain);
    oscillator.start(now);
    oscillator.stop(now + 0.3);
  }

  function toggleSound() {
    gameProgress.muted = !gameProgress.muted;
    saveGameProgress();
    updateSoundControl();
    if (gameProgress.muted) {
      if (audioContext && audioMasterGain) audioMasterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.08);
      window.clearInterval(musicTimer);
      musicTimer = 0;
    } else {
      startAmbientAudio();
    }
  }

  function updateQuestJournal() {
    const list = questOverlay.querySelector(".pixie-quest-list");
    list.replaceChildren();
    let activeQuest = null;
    progressCopy.quests.forEach((quest) => {
      const progress = questProgress(quest.id);
      if (!progress.complete && !activeQuest) activeQuest = quest;
      const item = document.createElement("li");
      item.className = progress.complete ? "is-complete" : "";
      const title = document.createElement("span");
      title.className = "pixie-quest-name";
      title.textContent = quest.title;
      const count = document.createElement("strong");
      count.className = "pixie-quest-progress";
      count.textContent = progressCopy.guide.progressFormat
        .replace("{current}", String(progress.current))
        .replace("{target}", String(progress.target));
      item.append(title, count);
      list.append(item);
    });

    const hint = activeQuest ? activeQuest.hint : progressCopy.guide.completeLine;
    pixie.dataset.quest = hint;
    pixie.title = hint;
    pixie.setAttribute("aria-label", `${progressCopy.guide.buttonLabel}. ${hint}`);

    const badges = questOverlay.querySelector(".pixie-badges-list");
    badges.replaceChildren();
    progressCopy.achievements.forEach((achievement) => {
      const earned = gameProgress.achievements.includes(achievement.id);
      const badge = document.createElement("li");
      badge.className = earned ? "is-earned" : "is-locked";
      badge.title = earned ? achievement.description : progressCopy.guide.lockedBadgeLabel;
      badge.setAttribute("aria-label", `${achievement.title}: ${earned ? achievement.description : progressCopy.guide.lockedBadgeLabel}`);
      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = achievement.icon;
      const name = document.createElement("span");
      name.textContent = achievement.title;
      badge.append(icon, name);
      badges.append(badge);
    });
  }

  function setQuestJournal(open, restoreFocus = true) {
    questOpen = open;
    questOverlay.hidden = !open;
    pixie.setAttribute("aria-expanded", String(open));
    if (open) {
      walking = false;
      arrivalAction = null;
      controls.clear();
      player.classList.remove("is-moving");
      questOverlay.querySelector(".pixie-quest-close").focus();
    }
    else if (restoreFocus) pixie.focus();
  }

  function unlockAchievement(id) {
    if (gameProgress.achievements.includes(id)) return;
    const achievement = progressCopy.achievements.find((item) => item.id === id);
    if (!achievement) return;
    gameProgress.achievements.push(id);
    saveGameProgress();
    updateQuestJournal();
    achievementToast.querySelector(".achievement-toast-icon").textContent = achievement.icon;
    achievementToast.querySelector(".achievement-toast-copy strong").textContent = achievement.title;
    achievementToast.querySelector(".achievement-toast-copy small").textContent = achievement.description;
    achievementToast.hidden = false;
    window.clearTimeout(achievementTimer);
    achievementTimer = window.setTimeout(() => { achievementToast.hidden = true; }, 4200);
    playSoundEffect("badge");
  }

  function syncAchievements() {
    if (mineDiamonds() >= 3) unlockAchievement("mine-spark");
    if (unlockedSkills.length === data.skillsScene.items.length) unlockAchievement("skill-seeker");
    if (gameProgress.completedRuns.length > 0) unlockAchievement("starlight-runner");
    if (gameProgress.queenDefeated) unlockAchievement("ice-queen-slayer");
    if (isCvUnlocked()) unlockAchievement("cv-unlocked");
    updateCvControl();
    updateQuestJournal();
  }

  function readMagicBag() {
    try {
      const saved = JSON.parse(localStorage.getItem(magicBagKey) || "[]");
      const validIds = new Set((window.PORTFOLIO_DATA?.skillsScene?.items || []).map((item) => item.id));
      return Array.isArray(saved) ? [...new Set(saved.filter((id) => validIds.has(id)))] : [];
    } catch (error) {
      reportStorageError(error);
      return [];
    }
  }

  function updateMagicBag() {
    if (!magicBagPanel) return;
    const skillItems = data.skillsScene.items;
    const unlocked = skillItems.filter((item) => unlockedSkills.includes(item.id));
    const diamonds = collectedDiamonds();
    magicBagPanel.querySelector(".magic-bag-count").textContent = `${unlocked.length}/${skillItems.length}`;
    magicBagPanel.querySelector(".mine-diamond-count").textContent = String(diamonds);
    const battleGate = magicBagPanel.querySelector(".mine-battle-trigger");
    battleGate.hidden = false;
    const list = magicBagPanel.querySelector(".magic-bag-list");
    list.replaceChildren();
    if (!unlocked.length) {
      const empty = document.createElement("li");
      empty.className = "magic-bag-empty";
      empty.textContent = data.skillsScene.magicBag.empty;
      list.append(empty);
    } else {
      unlocked.forEach((item) => {
        const badge = document.createElement("li");
        badge.className = "magic-bag-item";
        badge.textContent = `${item.icon} ${item.label}`;
        list.append(badge);
      });
    }
  }

  function unlockSkill(item) {
    if (!mineWorld || !data.skillsScene.items.some((skill) => skill.id === item.id) || unlockedSkills.includes(item.id)) return;
    unlockedSkills.push(item.id);
    saveMagicBag();
    saveGameProgress();
    updateMagicBag();
    syncAchievements();
    playSoundEffect("dig");
  }

  function openSkillReveal(item, button) {
    if (!skillRevealOverlay) return;
    skillRevealReturnFocus = button;
    skillRevealOverlay.querySelector(".skill-reveal-title").textContent = item.title;
    skillRevealOverlay.querySelector(".skill-reveal-description").textContent = item.description;
    skillRevealOverlay.hidden = false;
    skillRevealClose.focus();
    if (liveMessage) liveMessage.textContent = `${item.title} uncovered in the Mine.`;
  }

  function closeSkillReveal() {
    if (!skillRevealOverlay || skillRevealOverlay.hidden) return;
    skillRevealOverlay.hidden = true;
    if (skillRevealReturnFocus?.isConnected) skillRevealReturnFocus.focus();
  }

  function walkToDigSite(item, button) {
    if (digging || !mineWorld) return;
    requestWalk(item.walkX * stage.clientWidth, item.walkY * stage.clientHeight, () => {
      if (unlockedSkills.includes(item.id)) {
        openSkillReveal(item, button);
        return;
      }
      digging = true;
      walking = false;
      controls.clear();
      player.classList.remove("is-moving");
      player.classList.add("is-digging");
      button.classList.add("is-digging");
      stage.dataset.actionHint = `Digging in the mine for ${item.label}…`;
      if (liveMessage) liveMessage.textContent = `The fairy is digging for ${item.label}.`;
      window.setTimeout(() => {
        digging = false;
        player.classList.remove("is-digging");
        button.classList.remove("is-digging");
        button.classList.remove("is-buried");
        button.classList.add("is-revealed");
        button.style.top = `${(item.y - 0.06) * 100}%`;
        button.querySelector(".object-icon").textContent = item.icon;
        button.querySelector(".object-label").textContent = item.label;
        button.setAttribute("aria-label", `Explore ${item.label}`);
        unlockSkill(item);
        celebrateArrival();
        const remaining = data.skillsScene.items.some((skill) => !unlockedSkills.includes(skill.id));
        stage.dataset.actionHint = remaining ? "The Mine · Click another buried sparkle to dig" : "Every mine treasure uncovered!";
        const stepAsideX = item.x < 0.5 ? item.x + 0.2 : item.x - 0.2;
        requestWalk(stepAsideX * stage.clientWidth, y, () => openSkillReveal(item, button));
      }, reduceMotion.matches ? 0 : 1250);
    });
  }

  function addCastleDigSite(item) {
    const revealed = unlockedSkills.includes(item.id);
    const marker = {
      ...item,
      icon: revealed ? item.icon : "✧",
      label: revealed ? item.label : "Buried sparkle",
    };
    const button = makeSceneObject(marker, `scene-object castle-object castle-dig-site ${revealed ? "is-revealed" : "is-buried"}`, mineHotspots);
    button.addEventListener("click", () => {
      if (revealed || unlockedSkills.includes(item.id)) {
        requestWalk(item.walkX * stage.clientWidth, item.walkY * stage.clientHeight, () => openSkillReveal(item, button));
      } else {
        walkToDigSite(item, button);
      }
    });
  }

  function sceneDefinition(id = currentLibrary) {
    return id === "mine" ? data.skillsScene : (data.libraries || {})[id];
  }

  function renderPlayer() {
    const width = stage.clientWidth;
    const half = player.offsetWidth / 2 + 8;
    const floor = currentFloor();
    x = Math.max(width * floor.left + half, Math.min(width * floor.right - half, x));
    y = Math.max(stage.clientHeight * floor.top, Math.min(floorBottom(), y));
    player.style.left = `${x - player.offsetWidth / 2}px`;
    player.style.top = `${y - player.offsetHeight}px`;
    player.style.bottom = "auto";
    player.style.transform = "none";
    const pixieOffset = player.offsetWidth * 0.45;
    const pixieX = Math.max(20, Math.min(width - 20, x + (player.classList.contains("faces-left") ? -pixieOffset : pixieOffset)));
    pixie.style.left = `${pixieX}px`;
    pixie.style.top = `${Math.max(104, y - player.offsetHeight * 0.72)}px`;
    pixie.classList.toggle("is-right", pixieX > width * 0.68);
  }

  function requestWalk(px, py, action = null) {
    if (entering || transitioning || digging || battleWorld || worldMapOpen || questOpen || obstacleLayer || obstacleRunLayer || cardOverlay?.hidden === false || skillRevealOverlay?.hidden === false) return;
    const floor = currentFloor();
    const half = player.offsetWidth / 2 + 8;
    targetX = Math.max(stage.clientWidth * floor.left + half, Math.min(stage.clientWidth * floor.right - half, px));
    targetY = Math.max(stage.clientHeight * floor.top, Math.min(floorBottom(), py));
    arrivalAction = action;
    if (!walking) walkingSpeed = 0;
    walking = true;
    player.classList.add("is-moving");
    player.classList.toggle("faces-left", targetX < x);
    requestFrame();
  }

  function requestFrame() {
    if (!animationFrame) animationFrame = window.requestAnimationFrame(tick);
  }

  function enterCastle() {
    if (entering || transitioning || castleWorld) return;
    entering = true;
    controls.clear();
    gate.classList.add("is-opening");
    targetX = stage.clientWidth * 0.51;
    targetY = stage.clientHeight * 0.75;
    walkingSpeed = 0;
    walking = true;
    player.classList.add("is-moving");
    player.classList.toggle("faces-left", targetX < x);
    if (liveMessage) liveMessage.textContent = "The gate opens. The fairy walks into the Castle World.";
    requestFrame();
  }

  function revealCastle() {
    transitioning = true;
    fade.classList.add("is-active");
    window.setTimeout(() => {
      stage.style.setProperty("--stage-image", stageImageValue("images/backgrounds/background.jpeg"));
      stage.classList.add("is-castle-world");
      castleWorld = true;
      setGoalSummaryVisible(false);
      player.classList.add("has-pickaxe");
      markSceneVisited("castle");
      gate.remove();
      if (hudTitle) hudTitle.textContent = copy.castleTitle || "Castle World";
      if (worldBadge) worldBadge.textContent = "WORLD 02 ✦";
      if (hudProgress) hudProgress.textContent = "CASTLE WORLD · 02 / 05";
      if (kicker) kicker.textContent = copy.castleKicker || "A new world opens";
      if (heading) heading.innerHTML = copy.castleHeading || "Welcome to the<br><span>Castle World.</span>";
      if (intro) intro.textContent = copy.castleIntro || "The towers are waiting.";
      x = stage.clientWidth * 0.51;
      y = Math.min(stage.clientHeight * 0.84, walkBottom());
      targetX = x;
      targetY = y;
      walking = false;
      entering = false;
      transitioning = false;
      player.classList.remove("is-moving");
      setSceneHint();
      if (liveMessage) liveMessage.textContent = "You arrived in the Castle World.";
      renderPlayer();
      addCastleHotspots();
      syncSceneNav();
      window.setTimeout(() => fade.classList.remove("is-active"), reduceMotion.matches ? 0 : 70);
    }, reduceMotion.matches ? 0 : 450);
  }

  function makeSceneObject(object, className, parent) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.dataset.object = object.id;
    button.dataset.walkX = String(object.walkX ?? object.x);
    button.dataset.walkY = String(object.walkY ?? object.y);
    button.style.left = `${object.x * 100}%`;
    button.style.top = `${object.y * 100}%`;
    button.setAttribute("aria-label", object.label);
    button.innerHTML = `<span class="object-glow" aria-hidden="true"></span><span class="object-icon" aria-hidden="true">${object.icon}</span><span class="object-label">${object.label}</span>`;
    parent.append(button);
    return button;
  }

  function clearObstacleTimers() {
    obstacleTimers.forEach((timer) => window.clearTimeout(timer));
    obstacleTimers = [];
  }

  function scheduleObstacle(callback, delay) {
    const timer = window.setTimeout(() => {
      obstacleTimers = obstacleTimers.filter((activeTimer) => activeTimer !== timer);
      if (obstacleLayer) callback();
    }, delay);
    obstacleTimers.push(timer);
  }

  function finishObstacleChallenge() {
    if (!obstacleLayer || !obstacleState) return;
    obstacleState.playing = false;
    const passed = obstacleState.hits >= obstacleState.obstacle.requiredHits;
    const retry = obstacleLayer.querySelector(".obstacle-retry");
    const tap = obstacleLayer.querySelector(".obstacle-tap");
    tap.disabled = true;
    retry.hidden = passed;
    if (passed) {
      const { obstacle } = obstacleState;
      if (!gameProgress.completedObstacles.includes(obstacle.id)) {
        gameProgress.completedObstacles.push(obstacle.id);
        gameProgress.unlockedCombos.push(obstacle.comboId);
        gameProgress.obstacleDiamonds += obstacle.rewardDiamonds;
        saveGameProgress();
        obstacleReturnFocus?.classList.add("is-complete");
      }
      const combo = data.bossBattle.combos.find((item) => item.id === obstacle.comboId);
      obstacleLayer.querySelector(".obstacle-status").textContent = data.bossBattle.ui.obstacleWin
        .replace("{diamonds}", String(obstacle.rewardDiamonds))
        .replace("{combo}", combo?.name || obstacle.comboId);
    } else {
      obstacleLayer.querySelector(".obstacle-status").textContent = data.bossBattle.ui.obstacleMiss;
    }
  }

  function serveObstacleRound() {
    if (!obstacleLayer || !obstacleState?.playing) return;
    const { obstacle } = obstacleState;
    if (obstacleState.round >= obstacle.rounds) {
      finishObstacleChallenge();
      return;
    }
    obstacleState.round += 1;
    obstacleState.ready = false;
    const tap = obstacleLayer.querySelector(".obstacle-tap");
    tap.disabled = true;
    obstacleLayer.querySelector(".obstacle-status").textContent = data.bossBattle.ui.obstacleWait;
    scheduleObstacle(() => {
      if (!obstacleState?.playing) return;
      obstacleState.ready = true;
      tap.disabled = false;
      obstacleLayer.classList.add("is-glowing");
      obstacleLayer.querySelector(".obstacle-status").textContent = data.bossBattle.ui.obstacleReady;
      scheduleObstacle(() => {
        if (!obstacleState?.ready) return;
        obstacleState.ready = false;
        tap.disabled = true;
        obstacleLayer.classList.remove("is-glowing");
        obstacleLayer.querySelector(".obstacle-status").textContent = data.bossBattle.ui.obstacleMiss;
        scheduleObstacle(serveObstacleRound, obstacle.betweenRoundsMilliseconds);
      }, obstacle.hitWindowMilliseconds);
    }, obstacle.leadInMilliseconds);
  }

  function startObstacleChallenge() {
    if (!obstacleLayer || !obstacleState) return;
    clearObstacleTimers();
    obstacleState = { ...obstacleState, round: 0, hits: 0, ready: false, playing: true };
    obstacleLayer.querySelector(".obstacle-start").hidden = true;
    obstacleLayer.querySelector(".obstacle-retry").hidden = true;
    obstacleLayer.querySelector(".obstacle-tap").disabled = true;
    obstacleLayer.querySelector(".obstacle-status").textContent = data.bossBattle.ui.obstacleWait;
    serveObstacleRound();
  }

  function closeObstacleChallenge(restoreFocus = true) {
    if (!obstacleLayer) return;
    clearObstacleTimers();
    obstacleLayer.remove();
    obstacleLayer = null;
    obstacleState = null;
    if (restoreFocus && obstacleReturnFocus?.isConnected) obstacleReturnFocus.focus();
    obstacleReturnFocus = null;
  }

  function openObstacleChallenge(obstacle, button) {
    if (transitioning || battleWorld || questOpen || obstacleLayer || obstacleRunLayer) return;
    if (gameProgress.completedObstacles.includes(obstacle.id)) return;
    controls.clear();
    walking = false;
    arrivalAction = null;
    player.classList.remove("is-moving");
    obstacleReturnFocus = button;
    obstacleState = { obstacle, round: 0, hits: 0, ready: false, playing: false };
    obstacleLayer = document.createElement("div");
    obstacleLayer.className = "battle-obstacle-overlay";
    obstacleLayer.innerHTML = `
      <section class="battle-obstacle-card" role="dialog" aria-modal="true" aria-labelledby="obstacle-title">
        <p class="obstacle-kicker"></p>
        <h2 class="obstacle-title" id="obstacle-title"></h2>
        <p class="obstacle-description"></p>
        <div class="obstacle-crystal" aria-hidden="true">✦</div>
        <p class="obstacle-status" role="status" aria-live="polite"></p>
        <button class="obstacle-start" type="button"></button>
        <button class="obstacle-tap" type="button" disabled></button>
        <button class="obstacle-retry" type="button" hidden></button>
        <button class="obstacle-close" type="button"></button>
      </section>`;
    stage.append(obstacleLayer);
    obstacleLayer.querySelector(".obstacle-kicker").textContent = data.bossBattle.ui.obstacleTitle;
    obstacleLayer.querySelector(".obstacle-title").textContent = obstacle.label;
    obstacleLayer.querySelector(".obstacle-description").textContent = obstacle.description;
    obstacleLayer.querySelector(".obstacle-start").textContent = data.bossBattle.ui.obstacleStart;
    obstacleLayer.querySelector(".obstacle-tap").textContent = data.bossBattle.ui.challengeTap;
    obstacleLayer.querySelector(".obstacle-retry").textContent = data.bossBattle.ui.obstacleRetry;
    obstacleLayer.querySelector(".obstacle-close").textContent = data.bossBattle.ui.obstacleClose;
    obstacleLayer.querySelector(".obstacle-start").addEventListener("click", startObstacleChallenge);
    obstacleLayer.querySelector(".obstacle-retry").addEventListener("click", startObstacleChallenge);
    obstacleLayer.querySelector(".obstacle-close").addEventListener("click", () => closeObstacleChallenge());
    obstacleLayer.querySelector(".obstacle-tap").addEventListener("click", () => {
      if (!obstacleState?.playing || !obstacleState.ready) return;
      obstacleState.ready = false;
      obstacleState.hits += 1;
      obstacleLayer.querySelector(".obstacle-tap").disabled = true;
      obstacleLayer.classList.remove("is-glowing");
      obstacleLayer.querySelector(".obstacle-status").textContent = data.bossBattle.ui.obstacleHit;
      scheduleObstacle(serveObstacleRound, obstacleState.obstacle.betweenRoundsMilliseconds);
    });
    obstacleLayer.querySelector(".obstacle-close").focus();
  }

  function addCastleHotspots() {
    castleHotspots?.remove();
    castleHotspots = document.createElement("div");
    castleHotspots.className = "castle-hotspots";
    const castles = [
      { id: "school", icon: "🏰", label: "Holberton Castle · School Library", x: 0.26, y: 0.4, walkX: 0.26, walkY: 0.84 },
      { id: "university", icon: "🏰", label: "ADA University Castle · University Library", x: 0.76, y: 0.4, walkX: 0.76, walkY: 0.84 },
      {
        id: "mine",
        icon: "⛏️",
        label: isMineUnlocked() ? data.knowledgeCrystals.castleMineLabel : data.knowledgeCrystals.castleMineLockedLabel,
        x: 0.51, y: 0.59, walkX: 0.51, walkY: 0.84,
      },
    ];
    castles.forEach((castle) => {
      const className = castle.id === "mine" ? "scene-object castle-object mine-entrance" : "scene-object castle-object";
      const button = makeSceneObject(castle, className, castleHotspots);
      if (castle.id === "mine") {
        button.classList.toggle("is-locked", !isMineUnlocked());
        button.addEventListener("click", () => enterMine(button));
      }
      else button.addEventListener("click", () => enterLibrary(castle.id, button));
    });
    data.bossBattle.obstacles.filter((obstacle) => obstacle.world === "castle" && !gameProgress.completedObstacles.includes(obstacle.id)).forEach((obstacle) => {
      const button = makeSceneObject(obstacle, "scene-object castle-object battle-obstacle", castleHotspots);
      button.addEventListener("click", () => openObstacleChallenge(obstacle, button));
    });
    stage.append(castleHotspots);
  }

  function addMineHotspots() {
    mineHotspots?.remove();
    mineHotspots = document.createElement("div");
    mineHotspots.className = "castle-hotspots mine-hotspots";
    const nameplate = document.createElement("div");
    nameplate.className = "mine-nameplate";
    nameplate.innerHTML = `<strong>${data.skillsScene.title}</strong><small>${data.skillsScene.subtitle}</small><small class="mine-scene-hint"></small>`;
    nameplate.querySelector(".mine-scene-hint").textContent = data.skillsScene.sceneHint;
    mineHotspots.append(nameplate);
    data.skillsScene.items.forEach(addCastleDigSite);
    const exit = { id: "mine-exit", icon: "🚪", label: "Return to Castle World", x: 0.09, y: 0.48, walkX: 0.15, walkY: 0.84 };
    const exitButton = makeSceneObject(exit, "scene-object castle-object mine-exit", mineHotspots);
    exitButton.addEventListener("click", returnToCastle);
    stage.append(mineHotspots);

    magicBagPanel = document.createElement("aside");
    magicBagPanel.className = "magic-bag-panel castle-treasure-panel";
    magicBagPanel.setAttribute("aria-label", "Skills and hobbies uncovered in the Mine");
    magicBagPanel.innerHTML = `<div class="magic-bag-heading"><span>${data.skillsScene.magicBag.title}</span><strong class="magic-bag-count"></strong></div><p class="mine-diamond-counter">💎 ${data.skillsScene.magicBag.diamondLabel}: <strong class="mine-diamond-count">0</strong></p><ul class="magic-bag-list"></ul><button class="mine-battle-trigger" type="button" hidden></button>`;
    stage.append(magicBagPanel);
    const battleGate = magicBagPanel.querySelector(".mine-battle-trigger");
    battleGate.textContent = progressCopy.battleGate.label;
    battleGate.setAttribute("aria-label", progressCopy.battleGate.ariaLabel);
    battleGate.addEventListener("click", enterBossBattle);
    updateMagicBag();

    skillRevealOverlay?.remove();
    skillRevealOverlay = document.createElement("div");
    skillRevealOverlay.className = "skill-reveal-overlay";
    skillRevealOverlay.hidden = true;
    skillRevealOverlay.innerHTML = '<section class="skill-reveal-card" role="dialog" aria-modal="true" aria-labelledby="skill-reveal-title"><button class="skill-reveal-close" type="button">×</button><h2 class="skill-reveal-title" id="skill-reveal-title"></h2><p class="skill-reveal-description"></p></section>';
    stage.append(skillRevealOverlay);
    skillRevealClose = skillRevealOverlay.querySelector(".skill-reveal-close");
    skillRevealClose.setAttribute("aria-label", data.skillsScene.revealClose);
    skillRevealClose.addEventListener("click", closeSkillReveal);
    skillRevealOverlay.addEventListener("click", (event) => {
      if (event.target === skillRevealOverlay) closeSkillReveal();
    });
  }

  function collectedDiamonds() {
    const mineTotal = mineDiamonds();
    return mineTotal + gameProgress.obstacleDiamonds + gameProgress.runDiamonds;
  }

  function enterBossBattle() {
    if (!mineWorld || transitioning || digging) return;
    transitioning = true;
    walking = false;
    arrivalAction = null;
    controls.clear();
    player.classList.remove("is-moving");
    fade.classList.add("is-active");
    window.setTimeout(() => {
      mineWorld = false;
      battleWorld = true;
      document.body.classList.add("is-boss-battle");
      stage.classList.add("is-boss-battle");
      buildBattleLayer();
      if (liveMessage) liveMessage.textContent = data.bossBattle.ui.surpriseStatus;
      transitioning = false;
      window.setTimeout(() => fade.classList.remove("is-active"), reduceMotion.matches ? 0 : 70);
    }, reduceMotion.matches ? 0 : 450);
  }

  function buildBattleLayer() {
    battleController?.destroy();
    battleController = window.BattleGame.start({
      stage,
      data,
      diamonds: collectedDiamonds(),
      unlockedSkills,
      unlockedCombos: gameProgress.unlockedCombos,
      onReturn: returnToCastle,
      onWin: () => {
        gameProgress.queenDefeated = true;
        saveGameProgress();
        syncAchievements();
        playSoundEffect("victory");
      },
    });
    bossBattleLayer = battleController.element;
    battleState = battleController.state;
  }
  function clearBossBattle() {
    battleWorld = false;
    document.body.classList.remove("is-boss-battle");
    battleController?.destroy();
    battleController = null;
    battleState = null;
    bossBattleLayer?.remove();
    bossBattleLayer = null;
    stage.classList.remove("is-boss-battle");
  }

  function enterMine(entranceButton = null) {
    if (transitioning || digging || mineWorld || battleWorld) return;
    if (!isMineUnlocked()) {
      setSceneHint(data.knowledgeCrystals.mineLockedHint);
      if (liveMessage) liveMessage.textContent = data.knowledgeCrystals.mineLockedHint;
      entranceButton?.classList.add("is-blocked");
      window.setTimeout(() => entranceButton?.classList.remove("is-blocked"), 900);
      return;
    }
    setGoalSummaryVisible(false);
    if (!castleWorld) {
      castleWorld = true;
      gate.remove();
      stage.classList.add("is-castle-world");
    }
    transitioning = true;
    entranceButton?.classList.add("is-opening");
    if (liveMessage) liveMessage.textContent = "The mine entrance opens. Time to uncover some treasures.";
    fade.classList.add("is-active");
    window.setTimeout(() => {
      castleHotspots?.remove();
      castleHotspots = null;
      currentLibrary = null;
      mineWorld = true;
      markSceneVisited("mine");
      stage.classList.remove("is-library");
      stage.classList.add("is-mine");
      player.classList.add("has-pickaxe");
      stage.style.setProperty("--stage-image", stageImageValue(data.skillsScene.background));
      if (hudTitle) hudTitle.textContent = data.skillsScene.title;
      if (worldBadge) worldBadge.textContent = "THE MINE ✦";
      if (hudProgress) hudProgress.textContent = "THE MINE · 05 / 05";
      if (kicker) kicker.textContent = data.skillsScene.subtitle;
      if (heading) heading.textContent = data.skillsScene.title;
      if (intro) intro.textContent = data.skillsScene.intro;
      x = stage.clientWidth * 0.51;
      y = Math.min(stage.clientHeight * 0.84, walkBottom());
      targetX = x;
      targetY = y;
      walking = false;
      transitioning = false;
      player.classList.remove("is-moving");
      setSceneHint();
      addMineHotspots();
      syncSceneNav();
      renderPlayer();
      window.setTimeout(() => fade.classList.remove("is-active"), reduceMotion.matches ? 0 : 70);
    }, reduceMotion.matches ? 0 : 450);
  }

  function enterLibrary(id, doorButton) {
    if (transitioning || digging || currentLibrary || mineWorld || battleWorld) return;
    setGoalSummaryVisible(false);
    const library = sceneDefinition(id);
    if (!library) return;
    transitioning = true;
    walking = false;
    walkingSpeed = 0;
    arrivalAction = null;
    controls.clear();
    player.classList.remove("is-moving", "is-flying");
    doorButton?.classList.add("is-opening");
    if (liveMessage) liveMessage.textContent = `Opening ${library.title}.`;
    fade.classList.add("is-active");
    window.setTimeout(() => {
      castleHotspots?.remove();
      magicBagPanel?.remove();
      magicBagPanel = null;
      skillRevealOverlay?.remove();
      skillRevealOverlay = null;
      skillRevealClose = null;
      currentLibrary = id;
      markSceneVisited(id);
      stage.classList.add("is-library");
      player.classList.remove("has-pickaxe");
      stage.style.setProperty("--stage-image", stageImageValue(library.background));
      if (hudTitle) hudTitle.textContent = library.title;
      if (worldBadge) worldBadge.textContent = id === "school" ? "HOLBERTON ✦" : "ADA UNIVERSITY ✦";
      if (hudProgress) hudProgress.textContent = id === "school" ? "SCHOOL LIBRARY · 03 / 05" : "UNIVERSITY LIBRARY · 04 / 05";
      if (kicker) kicker.textContent = library.subtitle;
      if (heading) heading.textContent = library.title;
      if (intro) intro.textContent = library.intro;
      x = stage.clientWidth * 0.5;
      y = Math.min(stage.clientHeight * 0.65, floorBottom());
      targetX = x;
      targetY = y;
      walking = false;
      arrivalAction = null;
      transitioning = false;
      player.classList.remove("is-moving");
      addLibraryScene(library);
      syncSceneNav();
      setSceneHint();
      if (liveMessage) liveMessage.textContent = `${library.title} opened.`;
      renderPlayer();
      window.setTimeout(() => fade.classList.remove("is-active"), reduceMotion.matches ? 0 : 70);
    }, reduceMotion.matches ? 0 : 450);
  }

  function addLibraryScene(library) {
    libraryLayer?.remove();
    libraryLayer = document.createElement("div");
    libraryLayer.className = "library-layer";
    libraryLayer.innerHTML = `<div class="library-nameplate"><strong>${library.title}</strong><small>${library.subtitle}</small></div>${currentLibrary === "university" ? `<aside class="knowledge-crystal-counter" aria-live="polite"><strong class="knowledge-crystal-label"></strong><span class="knowledge-crystal-count"></span></aside>` : ""}<div class="library-hotspots"></div><p class="library-hint" aria-live="polite">${library.hint || library.intro}</p>`;
    stage.append(libraryLayer);
    if (currentLibrary === "university") {
      libraryLayer.querySelector(".knowledge-crystal-label").textContent = data.knowledgeCrystals.label;
      updateKnowledgeCrystalCounter();
    }
    const hotspotLayer = libraryLayer.querySelector(".library-hotspots");
    library.items.forEach((item) => {
      const button = makeSceneObject(item, `scene-object library-object library-object-${item.id}`, hotspotLayer);
      button.addEventListener("click", () => openLibraryCard(item));
    });
    data.bossBattle.obstacles.filter((obstacle) => obstacle.world === currentLibrary && !gameProgress.completedObstacles.includes(obstacle.id)).forEach((obstacle) => {
      const button = makeSceneObject(obstacle, `scene-object library-object battle-obstacle battle-obstacle-${obstacle.id}`, hotspotLayer);
      button.addEventListener("click", () => openObstacleChallenge(obstacle, button));
    });
    const exit = { id: "library-exit", icon: "🚪", label: "Return to Castle World", x: 0.09, y: 0.73, walkX: 0.15, walkY: 0.89 };
    const exitButton = makeSceneObject(exit, "scene-object scene-object-exit library-exit", hotspotLayer);
    exitButton.addEventListener("click", returnToCastle);
    cardOverlay = document.createElement("div");
    cardOverlay.className = "library-card-overlay";
    cardOverlay.hidden = true;
    const card = document.createElement("section");
    card.className = "library-info-card";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-modal", "true");
    card.setAttribute("aria-labelledby", "library-card-title");
    card.innerHTML = '<button class="library-card-close" type="button" aria-label="Close card">×</button><div class="library-card-media"><img alt=""><p class="library-image-note" hidden></p></div><div class="library-card-content"><p class="library-card-eyebrow"></p><h2 id="library-card-title"></h2><dl class="library-card-fields"></dl><a class="library-card-link library-project-link" hidden></a><a class="library-card-link library-video-link" hidden></a></div>';
    cardOverlay.append(card);
    stage.append(cardOverlay);
    cardOverlay.addEventListener("click", (event) => { if (event.target === cardOverlay) closeLibraryCard(); });
    card.querySelector(".library-card-close").addEventListener("click", closeLibraryCard);
  }

  function openLibraryCard(item) {
    if (transitioning || !currentLibrary || !cardOverlay || cardOverlay.hidden === false) return;
    const library = sceneDefinition();
    const card = cardOverlay.querySelector(".library-info-card");
    const image = card.querySelector(".library-card-media img");
    const media = image.closest(".library-card-media");
    const note = card.querySelector(".library-image-note");
    const link = card.querySelector(".library-card-link");
    const videoLink = card.querySelector(".library-video-link");
    card.querySelector(".library-card-eyebrow").textContent = library.subtitle;
    card.querySelector("#library-card-title").textContent = item.title;
    collectKnowledgeCrystal(item);
    image.hidden = !item.image;
    media.hidden = !item.image;
    media.classList.toggle("is-contained", item.imageFit === "contain");
    image.src = item.image || "";
    image.alt = item.imageAlt || "";
    note.hidden = !item.screenshotNote;
    note.textContent = item.screenshotNote || "";
    const fields = card.querySelector(".library-card-fields");
    fields.replaceChildren();
    item.fields.forEach((field) => {
      const group = document.createElement("div");
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = field.label;
      description.textContent = field.value;
      group.append(term, description);
      fields.append(group);
    });
    link.hidden = !item.link;
    if (item.link) {
      link.href = item.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = item.linkLabel || "Open project ↗";
    }
    videoLink.hidden = !item.video;
    if (item.video) {
      videoLink.href = item.video;
      videoLink.target = "_blank";
      videoLink.rel = "noopener noreferrer";
      videoLink.textContent = data.projectsPage.videoLabel;
    }
    cardOverlay.hidden = false;
    walking = false;
    walkingSpeed = 0;
    targetX = x;
    targetY = y;
    arrivalAction = null;
    controls.clear();
    player.classList.remove("is-moving");
    card.querySelector(".library-card-close").focus();
  }

  function closeLibraryCard() {
    if (!cardOverlay || cardOverlay.hidden) return;
    cardOverlay.hidden = true;
    lastNearbyId = nearestLibraryObject()?.id || "";
  }

  function nearestLibraryObject() {
    if (!currentLibrary) return null;
    const library = sceneDefinition();
    const objects = [...library.items, { id: "library-exit", label: "Return to Castle World", walkX: 0.15, walkY: 0.89 }];
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    return objects.find((item) => Math.hypot(x - item.walkX * width, y - item.walkY * height) < 76) || null;
  }

  function updateLibraryProximity() {
    if (!currentLibrary || !libraryLayer || cardOverlay?.hidden === false) return;
    const nearby = nearestLibraryObject();
    const hint = libraryLayer.querySelector(".library-hint");
    if (nearby) {
      hint.textContent = `Nearby: ${nearby.label} · Press E or click to open`;
      if (nearby.id !== "library-exit" && nearby.id !== lastNearbyId) {
        lastNearbyId = nearby.id;
        openLibraryCard(sceneDefinition().items.find((item) => item.id === nearby.id));
      }
    } else {
      lastNearbyId = "";
      if (hint) hint.textContent = sceneDefinition().hint;
    }
  }

  function returnToCastle() {
    if (transitioning || digging || obstacleLayer || obstacleRunLayer || (!currentLibrary && !mineWorld && !battleWorld)) return;
    transitioning = true;
    fade.classList.add("is-active");
    window.setTimeout(() => {
      if (battleWorld) clearBossBattle();
      if (mineWorld || mineHotspots) clearMineScene();
      currentLibrary = null;
      markSceneVisited("castle");
      libraryLayer?.remove();
      cardOverlay?.remove();
      libraryLayer = null;
      cardOverlay = null;
      stage.classList.remove("is-library", "is-mine");
      player.classList.add("has-pickaxe");
      stage.style.setProperty("--stage-image", stageImageValue("images/backgrounds/background.jpeg"));
      if (hudTitle) hudTitle.textContent = copy.castleTitle || "Castle World";
      if (worldBadge) worldBadge.textContent = "WORLD 02 ✦";
      if (hudProgress) hudProgress.textContent = "CASTLE WORLD · 02 / 05";
      if (kicker) kicker.textContent = copy.castleKicker || "A new world opens";
      if (heading) heading.innerHTML = copy.castleHeading || "Welcome to the<br><span>Castle World.</span>";
      if (intro) intro.textContent = copy.castleIntro || "The towers are waiting.";
      x = stage.clientWidth * 0.51;
      y = stage.clientHeight * 0.84;
      targetX = x;
      targetY = y;
      transitioning = false;
      setSceneHint();
      renderPlayer();
      addCastleHotspots();
      syncSceneNav();
      window.setTimeout(() => fade.classList.remove("is-active"), reduceMotion.matches ? 0 : 70);
    }, reduceMotion.matches ? 0 : 420);
  }

  function clearMineScene() {
    mineWorld = false;
    mineHotspots?.remove();
    mineHotspots = null;
    magicBagPanel?.remove();
    magicBagPanel = null;
    skillRevealOverlay?.remove();
    skillRevealOverlay = null;
    skillRevealClose = null;
    skillRevealReturnFocus = null;
    player.classList.remove("is-digging");
    stage.classList.remove("is-mine");
  }

  function returnHome() {
    if (transitioning || digging || obstacleLayer || obstacleRunLayer || (!castleWorld && !currentLibrary && !mineWorld && !battleWorld)) return;
    transitioning = true;
    fade.classList.add("is-active");
    window.setTimeout(() => {
      if (battleWorld) clearBossBattle();
      if (mineWorld || mineHotspots) clearMineScene();
      currentLibrary = null;
      castleWorld = false;
      setGoalSummaryVisible(true);
      libraryLayer?.remove();
      cardOverlay?.remove();
      libraryLayer = null;
      cardOverlay = null;
      magicBagPanel?.remove();
      magicBagPanel = null;
      skillRevealOverlay?.remove();
      skillRevealOverlay = null;
      skillRevealClose = null;
      player.classList.remove("has-pickaxe", "is-digging");
      castleHotspots?.remove();
      castleHotspots = null;
      stage.classList.remove("is-library", "is-castle-world", "is-mine", "is-boss-battle");
      stage.style.setProperty("--stage-image", stageImageValue("images/backgrounds/home.jpeg"));
      if (gate.parentElement !== stage) stage.append(gate);
      gate.classList.remove("is-opening");
      if (hudTitle) hudTitle.textContent = copy.homeTitle || "The little door to adventure";
      if (worldBadge) worldBadge.textContent = "WORLD 01 ✦";
      if (hudProgress) hudProgress.textContent = "HOME · 01 / 05";
      if (kicker) kicker.textContent = data.home?.kicker || "A curious mind in her making";
      if (heading) heading.innerHTML = data.home?.title || "Hi, I’m Turkan.<br><span>I make ideas feel possible.</span>";
      if (intro) intro.textContent = copy.homeIntro || "Step through the glowing doorway and discover the Castle World.";
      x = stage.clientWidth * 0.88;
      y = Math.min(stage.clientHeight * 0.84, walkBottom());
      targetX = x;
      targetY = y;
      walking = false;
      entering = false;
      transitioning = false;
      player.classList.remove("is-moving");
      markSceneVisited("home");
      setSceneHint();
      renderPlayer();
      window.setTimeout(() => fade.classList.remove("is-active"), reduceMotion.matches ? 0 : 70);
    }, reduceMotion.matches ? 0 : 420);
  }

  function navigateToScene(id, button) {
    if (digging || battleWorld || questOpen || obstacleLayer || obstacleRunLayer || skillRevealOverlay?.hidden === false) return;
    if (id === "home") {
      returnHome();
      return;
    }
    if (id === "mine") {
      if (!isMineUnlocked()) {
        setSceneHint(data.knowledgeCrystals.mineLockedHint);
        if (liveMessage) liveMessage.textContent = data.knowledgeCrystals.mineLockedHint;
        return;
      }
      if (mineWorld || transitioning) return;
      if (currentLibrary) {
        transitioning = true;
        fade.classList.add("is-active");
        window.setTimeout(() => {
          libraryLayer?.remove();
          cardOverlay?.remove();
          libraryLayer = null;
          cardOverlay = null;
          currentLibrary = null;
          stage.classList.remove("is-library");
          transitioning = false;
          enterMine(button);
        }, reduceMotion.matches ? 0 : 420);
      } else {
        enterMine(button);
      }
      return;
    }
    if (currentLibrary === id || transitioning) return;
    if (mineWorld) {
      transitioning = true;
      fade.classList.add("is-active");
      window.setTimeout(() => {
        clearMineScene();
        transitioning = false;
        enterLibrary(id, button);
      }, reduceMotion.matches ? 0 : 420);
      return;
    }
    if (!currentLibrary) {
      if (!castleWorld) {
        castleWorld = true;
        gate.remove();
        stage.classList.add("is-castle-world");
      }
      markSceneVisited("castle");
      enterLibrary(id, button);
      return;
    }
    transitioning = true;
    fade.classList.add("is-active");
    window.setTimeout(() => {
      libraryLayer?.remove();
      cardOverlay?.remove();
      libraryLayer = null;
      cardOverlay = null;
      currentLibrary = null;
      stage.classList.remove("is-library");
      transitioning = false;
      enterLibrary(id, button);
    }, reduceMotion.matches ? 0 : 420);
  }

  function navigateToMapPlace(id, button) {
    closeWorldMap();
    if (id === "home") {
      if (castleWorld || currentLibrary) returnHome();
      return;
    }
    if (id === "castle") {
      if (currentLibrary || mineWorld) returnToCastle();
      else if (!castleWorld) enterCastle();
      return;
    }
    navigateToScene(id, button);
  }

  function tick(timestamp) {
    animationFrame = 0;
    const dt = Math.min(0.04, Math.max(0, (timestamp - (previousFrame || timestamp)) / 1000));
    previousFrame = timestamp;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const direction = [...controls].reduce((sum, key) => [sum[0] + keyDirections.get(key)[0], sum[1] + keyDirections.get(key)[1]], [0, 0]);

    if (!entering && (direction[0] || direction[1])) {
      walkingSpeed = 0;
      const length = Math.hypot(direction[0], direction[1]) || 1;
      const floor = currentFloor();
      const half = player.offsetWidth / 2 + 8;
      x = Math.max(width * floor.left + half, Math.min(width * floor.right - half, x + (direction[0] / length) * 235 * dt));
      y = Math.max(height * floor.top, Math.min(floorBottom(), y + (direction[1] / length) * 235 * dt));
      targetX = x;
      targetY = y;
    } else if (walking) {
      const dx = targetX - x;
      const dy = targetY - y;
      const distance = Math.hypot(dx, dy);
      const maxSpeed = entering ? 270 : 235;
      const desiredSpeed = Math.min(maxSpeed, Math.sqrt(2 * 1250 * distance));
      const speedChange = Math.min(Math.abs(desiredSpeed - walkingSpeed), 1250 * dt);
      walkingSpeed += Math.sign(desiredSpeed - walkingSpeed) * speedChange;
      const step = walkingSpeed * dt;
      if (distance <= Math.max(step, 1)) {
        x = targetX;
        y = targetY;
        walking = false;
        walkingSpeed = 0;
        player.classList.remove("is-moving");
        if (entering) revealCastle();
        else if (arrivalAction) {
          const action = arrivalAction;
          arrivalAction = null;
          action();
        }
      } else if (distance > 0) {
        x += (dx / distance) * step;
        y += (dy / distance) * step;
        player.classList.toggle("faces-left", dx < 0);
      }
    }

    renderPlayer();
    if (walking || controls.size) leaveFairyDust(timestamp);
    updateLibraryProximity();
    if (walking || controls.size) requestFrame();
    else previousFrame = 0;
  }

  gate.addEventListener("click", enterCastle);
  mapTrigger.addEventListener("click", openWorldMap);
  mapCloseButton.addEventListener("click", () => closeWorldMap());
  worldMap.addEventListener("click", (event) => {
    if (event.target === worldMap) closeWorldMap();
  });
  worldMapPlaces.querySelectorAll(".world-map-place").forEach((button) => {
    button.addEventListener("click", () => navigateToMapPlace(button.dataset.mapPlace, button));
  });
  sceneNav.querySelectorAll(".scene-nav-item").forEach((button) => {
    button.addEventListener("click", () => navigateToScene(button.dataset.scene, button));
  });
  questOverlay.querySelector("#pixie-quest-title").textContent = progressCopy.guide.panelTitle;
  const questCloseButton = questOverlay.querySelector(".pixie-quest-close");
  questCloseButton.textContent = progressCopy.guide.closeButton;
  questCloseButton.setAttribute("aria-label", progressCopy.guide.closeLabel);
  questOverlay.querySelector(".pixie-badges-title").textContent = progressCopy.guide.badgesTitle;
  questCloseButton.addEventListener("click", () => setQuestJournal(false));
  questOverlay.addEventListener("click", (event) => {
    if (event.target === questOverlay) setQuestJournal(false);
  });
  pixie.addEventListener("click", () => setQuestJournal(!questOpen));
  soundButton.addEventListener("click", toggleSound);
  obstacleRunButton.addEventListener("click", openObstacleRun);
  document.addEventListener("pointerdown", startAmbientAudio, { once: true, capture: true });
  document.addEventListener("keydown", startAmbientAudio, { once: true, capture: true });
  updateSoundControl();
  updateCvControl();
  renderGoalSummary();
  updateQuestJournal();
  syncAchievements();
  markSceneVisited("home");
  stage.addEventListener("pointerdown", (event) => {
    if (event.target.closest("a, button, .library-card-overlay, .skill-reveal-overlay, .magic-bag-panel, .boss-battle-layer, .pixie-quest-overlay, .obstacle-run-overlay, .battle-obstacle-overlay, .game-achievement-toast, .game-save-warning")) return;
    if (battleWorld) return;
    pointerId = event.pointerId;
    stage.setPointerCapture(pointerId);
    const rect = stage.getBoundingClientRect();
    requestWalk(event.clientX - rect.left, event.clientY - rect.top);
  });
  stage.addEventListener("pointermove", (event) => {
    if (event.pointerId !== pointerId) return;
    const rect = stage.getBoundingClientRect();
    requestWalk(event.clientX - rect.left, event.clientY - rect.top);
  });
  const releasePointer = (event) => { if (event.pointerId === pointerId) pointerId = null; };
  stage.addEventListener("pointerup", releasePointer);
  stage.addEventListener("pointercancel", releasePointer);
  window.addEventListener("wheel", (event) => {
    event.preventDefault();
    if (worldMapOpen || entering || transitioning || digging || battleWorld || questOpen || obstacleLayer || obstacleRunLayer || cardOverlay?.hidden === false || skillRevealOverlay?.hidden === false || !event.deltaY) return;
    const distance = Math.min(190, Math.max(70, Math.abs(event.deltaY) * 0.45));
    requestWalk(x + (event.deltaY < 0 ? distance : -distance), y);
  }, { passive: false, capture: true });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && skillRevealOverlay?.hidden === false) {
      event.preventDefault();
      closeSkillReveal();
      return;
    }
    if (obstacleRunLayer) return;
    if (event.key === "Escape" && obstacleLayer) {
      event.preventDefault();
      closeObstacleChallenge();
      return;
    }
    if (event.key === "Escape" && questOpen) {
      event.preventDefault();
      setQuestJournal(false);
      return;
    }
    if (questOpen || obstacleLayer || obstacleRunLayer) {
      if (keyDirections.has(event.key)) event.preventDefault();
      return;
    }
    if (entering || transitioning) return;
    if (battleWorld && keyDirections.has(event.key)) {
      event.preventDefault();
      return;
    }
    if (digging) return;
    if (event.key === "Escape" && worldMapOpen) {
      event.preventDefault();
      closeWorldMap();
      return;
    }
    if (worldMapOpen) return;
    if (event.key === "Escape" && cardOverlay?.hidden === false) {
      event.preventDefault();
      closeLibraryCard();
      return;
    }
    if (cardOverlay?.hidden === false || skillRevealOverlay?.hidden === false) return;
    if (event.key === "e" || event.key === "E") {
      if (currentLibrary) {
        const nearby = nearestLibraryObject();
        if (nearby) {
          event.preventDefault();
          if (nearby.id === "library-exit") returnToCastle();
          else openLibraryCard(nearby);
        }
        return;
      }
      if (castleWorld && castleHotspots) {
        const nearest = [...castleHotspots.querySelectorAll(".castle-object:not([hidden])")].sort((a, b) => {
          const da = Math.hypot(x - Number(a.dataset.walkX) * stage.clientWidth, y - Number(a.dataset.walkY) * stage.clientHeight);
          const db = Math.hypot(x - Number(b.dataset.walkX) * stage.clientWidth, y - Number(b.dataset.walkY) * stage.clientHeight);
          return da - db;
        })[0];
        if (nearest) {
          const distance = Math.hypot(x - Number(nearest.dataset.walkX) * stage.clientWidth, y - Number(nearest.dataset.walkY) * stage.clientHeight);
          if (distance < 160) { event.preventDefault(); nearest.click(); }
        }
        return;
      }
      const nearGate = Math.hypot(x - stage.clientWidth * 0.51, y - stage.clientHeight * 0.64) < 155;
      if (nearGate) { event.preventDefault(); enterCastle(); }
      return;
    }
    if (!keyDirections.has(event.key)) return;
    event.preventDefault();
    walking = false;
    walkingSpeed = 0;
    arrivalAction = null;
    controls.add(event.key);
    player.classList.add("is-moving");
    requestFrame();
  });
  window.addEventListener("keyup", (event) => {
    controls.delete(event.key);
    if (!controls.size && !walking) player.classList.remove("is-moving");
  });
  window.addEventListener("blur", () => controls.clear());

  document.querySelectorAll("[data-move]").forEach((button) => {
    const key = button.dataset.move === "left" ? "ArrowLeft" : "ArrowRight";
    button.addEventListener("pointerdown", (event) => {
      if (battleWorld || questOpen || obstacleRunLayer) return;
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      controls.add(key);
      player.classList.add("is-moving");
      requestFrame();
    });
    const release = () => controls.delete(key);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
  });
  window.addEventListener("resize", renderPlayer);
  setSceneHint();
  if (liveMessage) liveMessage.textContent = "Scroll up or down, use the arrow keys, or click to walk. Open the Map book to travel between worlds.";
  updateWorldMap();
  renderPlayer();
}
