const stage = document.querySelector(".game-stage");
const player = document.querySelector("[data-player]");

if (stage && player) {
  const data = window.PORTFOLIO_DATA || {};
  const copy = data.worlds || {};
  const liveMessage = document.querySelector(".stage-live");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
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
  const visitedScenes = new Set(["home"]);
  sceneNav.innerHTML = `<div class="scene-nav-items">${navItems.map((item) => `<button type="button" class="scene-nav-item" data-scene="${item.id}">${item.label}</button>`).join("")}</div><span class="scene-visit-count" aria-live="polite"></span>`;
  stage.append(sceneNav);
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

  const pixie = document.createElement("span");
  pixie.className = "pixie-companion";
  pixie.setAttribute("aria-hidden", "true");
  pixie.innerHTML = '<span class="pixie-wing pixie-wing-left"></span><span class="pixie-wing pixie-wing-right"></span><span class="pixie-core">✦</span>';
  stage.append(pixie);
  const pickaxe = document.createElement("span");
  pickaxe.className = "fairy-pickaxe";
  pickaxe.setAttribute("aria-hidden", "true");
  player.append(pickaxe);

  const mapCloseButton = worldMap.querySelector(".world-map-close");
  let worldMapOpen = false;
  if (hudTitle && copy.homeTitle) hudTitle.textContent = copy.homeTitle;
  if (intro && copy.homeIntro) intro.textContent = copy.homeIntro;
  if (stageLink) stageLink.hidden = true;
  if (edgeLink) edgeLink.hidden = true;
  stage.style.setProperty("--stage-image", 'url("picture/home.jpeg")');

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
    if (entering || transitioning || digging || battleWorld || worldMapOpen) return;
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
    visitedScenes.add(id);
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
  }

  function readMagicBag() {
    try {
      const saved = JSON.parse(localStorage.getItem(magicBagKey) || "[]");
      const validIds = new Set((window.PORTFOLIO_DATA?.skillsScene?.items || []).map((item) => item.id));
      return Array.isArray(saved) ? [...new Set(saved.filter((id) => validIds.has(id)))] : [];
    } catch {
      return [];
    }
  }

  function updateMagicBag() {
    if (!magicBagPanel) return;
    const skillItems = data.skillsScene.items;
    const unlocked = skillItems.filter((item) => unlockedSkills.includes(item.id));
    const diamonds = unlocked.length * data.bossBattle.diamondsPerTreasure;
    magicBagPanel.querySelector(".magic-bag-count").textContent = `${unlocked.length}/${skillItems.length}`;
    magicBagPanel.querySelector(".mine-diamond-count").textContent = String(diamonds);
    const bossPortal = mineHotspots?.querySelector(".boss-portal");
    if (bossPortal) bossPortal.hidden = unlocked.length < skillItems.length;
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
    try { localStorage.setItem(magicBagKey, JSON.stringify(unlockedSkills)); } catch { /* Keep this session's unlocks. */ }
    updateMagicBag();
  }

  function openSkillReveal(item, button) {
    if (!skillRevealOverlay) return;
    skillRevealReturnFocus = button;
    skillRevealOverlay.querySelector(".skill-reveal-category").textContent = item.category;
    skillRevealOverlay.querySelector(".skill-reveal-icon").textContent = item.icon;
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
    const height = stage.clientHeight;
    const half = player.offsetWidth / 2 + 8;
    x = Math.max(half, Math.min(width - half, x));
    y = Math.max(player.offsetHeight * 0.58, Math.min(walkBottom(), y));
    player.style.left = `${x - player.offsetWidth / 2}px`;
    player.style.top = `${y - player.offsetHeight}px`;
    player.style.bottom = "auto";
    player.style.transform = "none";
    const pixieX = Math.max(20, Math.min(width - 20, x + (player.classList.contains("faces-left") ? -45 : 45)));
    pixie.style.left = `${pixieX}px`;
    pixie.style.top = `${Math.max(104, y - player.offsetHeight * 0.72)}px`;
  }

  function requestWalk(px, py, action = null) {
    if (entering || transitioning || digging || battleWorld || worldMapOpen || cardOverlay?.hidden === false || skillRevealOverlay?.hidden === false) return;
    targetX = Math.max(stage.clientWidth * 0.04, Math.min(stage.clientWidth * 0.96, px));
    const floorTop = currentLibrary || mineWorld ? 0.73 : 0.56;
    targetY = Math.max(stage.clientHeight * floorTop, Math.min(walkBottom(), py));
    arrivalAction = action;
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
      stage.style.setProperty("--stage-image", 'url("picture/background.jpeg")');
      stage.classList.add("is-castle-world");
      castleWorld = true;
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
      stage.dataset.actionHint = "Explore the castles · Enter the Mine to dig for skills";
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

  function addCastleHotspots() {
    castleHotspots?.remove();
    castleHotspots = document.createElement("div");
    castleHotspots.className = "castle-hotspots";
    const castles = [
      { id: "school", icon: "🏰", label: "Holberton Castle · School Library", x: 0.26, y: 0.4, walkX: 0.26, walkY: 0.84 },
      { id: "university", icon: "🏰", label: "ADA University Castle · University Library", x: 0.76, y: 0.4, walkX: 0.76, walkY: 0.84 },
      { id: "mine", icon: "⛏️", label: "Enter the Skill Mine", x: 0.51, y: 0.59, walkX: 0.51, walkY: 0.84 },
    ];
    castles.forEach((castle) => {
      const className = castle.id === "mine" ? "scene-object castle-object mine-entrance" : "scene-object castle-object";
      const button = makeSceneObject(castle, className, castleHotspots);
      button.addEventListener("click", () => castle.id === "mine" ? enterMine(button) : enterLibrary(castle.id, button));
    });
    stage.append(castleHotspots);
  }

  function addMineHotspots() {
    mineHotspots?.remove();
    mineHotspots = document.createElement("div");
    mineHotspots.className = "castle-hotspots mine-hotspots";
    const nameplate = document.createElement("div");
    nameplate.className = "mine-nameplate";
    nameplate.innerHTML = `<strong>${data.skillsScene.title}</strong><small>${data.skillsScene.subtitle}</small>`;
    mineHotspots.append(nameplate);
    data.skillsScene.items.forEach(addCastleDigSite);
    const exit = { id: "mine-exit", icon: "🚪", label: "Return to Castle World", x: 0.09, y: 0.48, walkX: 0.15, walkY: 0.84 };
    const exitButton = makeSceneObject(exit, "scene-object castle-object mine-exit", mineHotspots);
    exitButton.addEventListener("click", returnToCastle);
    const bossPortal = { id: "boss-portal", icon: "❄", label: "Ice Queen's Gate", x: 0.51, y: 0.39, walkX: 0.51, walkY: 0.84 };
    const bossPortalButton = makeSceneObject(bossPortal, "scene-object castle-object boss-portal", mineHotspots);
    bossPortalButton.hidden = true;
    bossPortalButton.setAttribute("aria-label", "Enter the Ice Queen's surprise battle");
    bossPortalButton.addEventListener("click", enterBossBattle);
    stage.append(mineHotspots);

    magicBagPanel = document.createElement("aside");
    magicBagPanel.className = "magic-bag-panel castle-treasure-panel";
    magicBagPanel.setAttribute("aria-label", "Skills and hobbies uncovered in the Mine");
    magicBagPanel.innerHTML = `<div class="magic-bag-heading"><span>${data.skillsScene.magicBag.title}</span><strong class="magic-bag-count"></strong></div><p class="mine-diamond-counter">💎 ${data.skillsScene.magicBag.diamondLabel}: <strong class="mine-diamond-count">0</strong></p><ul class="magic-bag-list"></ul>`;
    stage.append(magicBagPanel);
    updateMagicBag();

    skillRevealOverlay?.remove();
    skillRevealOverlay = document.createElement("div");
    skillRevealOverlay.className = "skill-reveal-overlay";
    skillRevealOverlay.hidden = true;
    skillRevealOverlay.innerHTML = '<section class="skill-reveal-card" role="dialog" aria-modal="true" aria-labelledby="skill-reveal-title"><button class="skill-reveal-close" type="button" aria-label="Close treasure card">×</button><span class="skill-reveal-icon" aria-hidden="true"></span><p class="skill-reveal-category"></p><h2 class="skill-reveal-title" id="skill-reveal-title"></h2><p class="skill-reveal-description"></p></section>';
    stage.append(skillRevealOverlay);
    skillRevealClose = skillRevealOverlay.querySelector(".skill-reveal-close");
    skillRevealClose.addEventListener("click", closeSkillReveal);
    skillRevealOverlay.addEventListener("click", (event) => {
      if (event.target === skillRevealOverlay) closeSkillReveal();
    });
  }

  function collectedDiamonds() {
    return unlockedSkills.length * data.bossBattle.diamondsPerTreasure;
  }

  function enterBossBattle() {
    if (!mineWorld || transitioning || digging || unlockedSkills.length !== data.skillsScene.items.length) return;
    transitioning = true;
    walking = false;
    arrivalAction = null;
    controls.clear();
    player.classList.remove("is-moving");
    fade.classList.add("is-active");
    window.setTimeout(() => {
      mineWorld = false;
      battleWorld = true;
      stage.classList.add("is-boss-battle");
      battleState = createBattleState();
      buildBattleLayer();
      updateBattleUI();
      if (liveMessage) liveMessage.textContent = "Surprise! The Ice Queen challenges the light fairy.";
      transitioning = false;
      window.setTimeout(() => fade.classList.remove("is-active"), reduceMotion.matches ? 0 : 70);
    }, reduceMotion.matches ? 0 : 450);
  }

  function createBattleState() {
    const rules = data.bossBattle;
    return {
      playerHp: rules.playerHp,
      queenHp: rules.queenHp,
      diamonds: collectedDiamonds(),
      startingDiamonds: collectedDiamonds(),
      queenAttackIndex: 0,
      reviveQuestionsUsed: 0,
      usedQuestionIds: [],
      guard: 0,
      waitingForAnswer: false,
      processing: false,
      ended: false,
    };
  }

  function buildBattleLayer() {
    bossBattleLayer?.remove();
    bossBattleLayer = document.createElement("section");
    bossBattleLayer.className = "boss-battle-layer";
    bossBattleLayer.setAttribute("aria-label", "Surprise boss battle against the Ice Queen");
    bossBattleLayer.innerHTML = `
      <header class="battle-heading">
        <p>✦ SURPRISE ENCOUNTER ✦</p>
        <h2>${data.bossBattle.title}</h2>
        <p class="battle-energy">💎 Battle diamonds: <strong class="battle-energy-count"></strong></p>
      </header>
      <div class="battle-arena">
        <article class="battle-character-card battle-hero-card">
          <div class="battle-fairy" role="img" aria-label="Turkan, the light fairy">
            <span class="battle-light-aura" aria-hidden="true"></span>
            <img src="assets/turkan-fairy.png?v=2" alt="">
          </div>
          <h3>Turkan · Light Fairy</h3>
          <div class="battle-hp-label"><span>HP</span><strong class="battle-hero-hp-text"></strong></div>
          <div class="battle-hp-bar" role="progressbar" aria-label="Light fairy health" aria-valuemin="0" aria-valuemax="100">
            <span class="battle-hp-fill battle-hero-hp"></span>
          </div>
        </article>
        <div class="battle-versus" aria-hidden="true">VS</div>
        <article class="battle-character-card battle-queen-card">
          <div class="ice-queen" role="img" aria-label="An original Ice Queen with a crystal crown and flowing frost-blue gown">
            <span class="ice-queen-crown" aria-hidden="true">✦</span>
            <span class="ice-queen-hair" aria-hidden="true"></span>
            <span class="ice-queen-face" aria-hidden="true"></span>
            <span class="ice-queen-gown" aria-hidden="true"></span>
            <span class="ice-queen-crystal" aria-hidden="true">❄</span>
          </div>
          <h3>The Ice Queen</h3>
          <div class="battle-hp-label"><span>HP</span><strong class="battle-queen-hp-text"></strong></div>
          <div class="battle-hp-bar battle-queen-bar" role="progressbar" aria-label="Ice Queen health" aria-valuemin="0" aria-valuemax="100">
            <span class="battle-hp-fill battle-queen-hp"></span>
          </div>
        </article>
      </div>
      <p class="battle-status" aria-live="polite">Choose a light power.</p>
      <section class="battle-power-menu" aria-label="Choose a fairy power">
        <h3>Your powers</h3>
        <div class="battle-power-list"></div>
        <button type="button" class="battle-wait" hidden>Wait for the Ice Queen's turn · free</button>
      </section>
      <section class="revive-question" role="dialog" aria-modal="true" aria-labelledby="revive-question-title" hidden>
        <p class="battle-question-kicker">A memory from the Mine</p>
        <h3 id="revive-question-title"></h3>
        <div class="revive-options"></div>
        <p class="revive-feedback" aria-live="polite"></p>
      </section>
      <section class="battle-result" role="dialog" aria-modal="true" aria-labelledby="battle-result-title" hidden>
        <p class="battle-question-kicker">THE STARDUST DUEL</p>
        <h3 id="battle-result-title"></h3>
        <p class="battle-result-copy"></p>
        <div class="battle-result-actions">
          <button type="button" class="battle-retry">Try again</button>
          <button type="button" class="battle-return">Return to Castle World</button>
        </div>
      </section>
    `;
    stage.append(bossBattleLayer);
    const powerList = bossBattleLayer.querySelector(".battle-power-list");
    data.bossBattle.powers.forEach((power) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "battle-power";
      button.dataset.power = power.id;
      button.setAttribute("aria-label", `${power.name}, costs ${power.cost} diamonds`);
      button.innerHTML = `<span class="battle-power-name">${power.name}</span><span class="battle-power-description">${power.description}</span><strong class="battle-power-cost">💎 ${power.cost}</strong>`;
      button.addEventListener("click", () => useBattlePower(power));
      powerList.append(button);
    });
    bossBattleLayer.querySelector(".battle-wait").addEventListener("click", waitForBattleAttack);
    bossBattleLayer.querySelector(".battle-retry").addEventListener("click", restartBattle);
    bossBattleLayer.querySelector(".battle-return").addEventListener("click", returnToCastle);
  }

  function updateBattleUI() {
    if (!bossBattleLayer || !battleState) return;
    const heroFill = bossBattleLayer.querySelector(".battle-hero-hp");
    const queenFill = bossBattleLayer.querySelector(".battle-queen-hp");
    const heroBar = heroFill.parentElement;
    const queenBar = queenFill.parentElement;
    const heroHp = Math.max(0, battleState.playerHp);
    const queenHp = Math.max(0, battleState.queenHp);
    heroFill.style.width = `${heroHp}%`;
    queenFill.style.width = `${queenHp}%`;
    heroBar.setAttribute("aria-valuenow", String(heroHp));
    queenBar.setAttribute("aria-valuenow", String(queenHp));
    bossBattleLayer.querySelector(".battle-hero-hp-text").textContent = `${heroHp} / ${data.bossBattle.playerHp}`;
    bossBattleLayer.querySelector(".battle-queen-hp-text").textContent = `${queenHp} / ${data.bossBattle.queenHp}`;
    bossBattleLayer.querySelector(".battle-energy-count").textContent = String(battleState.diamonds);
    let hasAffordablePower = false;
    bossBattleLayer.querySelectorAll(".battle-power").forEach((button) => {
      const power = data.bossBattle.powers.find((entry) => entry.id === button.dataset.power);
      const unavailable = battleState.diamonds < power.cost;
      if (!unavailable) hasAffordablePower = true;
      button.disabled = unavailable || battleState.processing || battleState.waitingForAnswer || battleState.ended;
      button.classList.toggle("is-unaffordable", unavailable);
    });
    const waitButton = bossBattleLayer.querySelector(".battle-wait");
    waitButton.hidden = hasAffordablePower || battleState.processing || battleState.waitingForAnswer || battleState.ended;
    waitButton.disabled = battleState.processing || battleState.waitingForAnswer || battleState.ended;
  }

  function showBattleDamage(target, damage) {
    if (!damage) return;
    const number = document.createElement("span");
    number.className = "battle-damage-number";
    number.setAttribute("aria-hidden", "true");
    number.textContent = `−${damage}`;
    target.append(number);
    window.setTimeout(() => number.remove(), reduceMotion.matches ? 100 : 850);
  }

  function useBattlePower(power) {
    if (!battleState || battleState.ended || battleState.processing || battleState.waitingForAnswer || battleState.diamonds < power.cost) return;
    battleState.processing = true;
    battleState.diamonds -= power.cost;
    updateBattleUI();
    const hero = bossBattleLayer.querySelector(".battle-hero-card");
    const queen = bossBattleLayer.querySelector(".battle-queen-card");
    hero.classList.add("is-attacking");
    bossBattleLayer.querySelector(".battle-status").textContent = `${power.name}!`;
    window.setTimeout(() => {
      hero.classList.remove("is-attacking");
      if (power.damage) {
        queen.classList.add("is-hit");
        battleState.queenHp = Math.max(0, battleState.queenHp - power.damage);
        showBattleDamage(queen, power.damage);
        bossBattleLayer.querySelector(".battle-status").textContent = `${power.name} deals ${power.damage} damage.`;
      } else {
        battleState.guard = power.block;
        bossBattleLayer.querySelector(".battle-status").textContent = `Your ward is ready to soften the Ice Queen's next attack.`;
      }
      updateBattleUI();
      window.setTimeout(() => queen.classList.remove("is-hit"), reduceMotion.matches ? 0 : 420);
      if (battleState.queenHp <= 0) {
        finishBattle("win");
        return;
      }
      window.setTimeout(queenTurn, reduceMotion.matches ? 0 : 520);
    }, reduceMotion.matches ? 0 : 420);
  }

  function queenTurn() {
    if (!battleState || battleState.ended) return;
    const attack = data.bossBattle.queenAttacks[battleState.queenAttackIndex % data.bossBattle.queenAttacks.length];
    battleState.queenAttackIndex += 1;
    const queen = bossBattleLayer.querySelector(".battle-queen-card");
    const hero = bossBattleLayer.querySelector(".battle-hero-card");
    queen.classList.add("is-attacking");
    bossBattleLayer.querySelector(".battle-status").textContent = `The Ice Queen casts ${attack.name}!`;
    window.setTimeout(() => {
      queen.classList.remove("is-attacking");
      hero.classList.add("is-hit");
      const damage = Math.max(0, attack.damage - battleState.guard);
      battleState.guard = 0;
      battleState.playerHp = Math.max(0, battleState.playerHp - damage);
      showBattleDamage(hero, damage);
      bossBattleLayer.querySelector(".battle-status").textContent = damage < attack.damage
        ? `${attack.name} hits, but your ward absorbs ${attack.damage - damage} damage.`
        : `${attack.name} deals ${damage} damage.`;
      updateBattleUI();
      window.setTimeout(() => hero.classList.remove("is-hit"), reduceMotion.matches ? 0 : 420);
      battleState.processing = false;
      if (battleState.playerHp <= data.bossBattle.reviveThreshold && showReviveQuestion()) return;
      if (battleState.playerHp <= 0) {
        finishBattle("lose");
        return;
      }
      updateBattleUI();
    }, reduceMotion.matches ? 0 : 420);
  }

  function waitForBattleAttack() {
    if (!battleState || battleState.ended || battleState.processing || battleState.waitingForAnswer) return;
    const canUsePower = data.bossBattle.powers.some((power) => battleState.diamonds >= power.cost);
    if (canUsePower) return;
    battleState.processing = true;
    bossBattleLayer.querySelector(".battle-status").textContent = "You brace for the Ice Queen's next attack.";
    updateBattleUI();
    window.setTimeout(queenTurn, reduceMotion.matches ? 0 : 420);
  }

  function showReviveQuestion() {
    if (!battleState || battleState.reviveQuestionsUsed >= data.bossBattle.maxRevives) return false;
    const question = data.bossBattle.questions.find((entry) =>
      unlockedSkills.includes(entry.skillId) && !battleState.usedQuestionIds.includes(entry.skillId));
    if (!question) return false;
    const answer = data.skillsScene.items.find((item) => item.id === question.skillId);
    if (!answer) return false;
    battleState.reviveQuestionsUsed += 1;
    battleState.usedQuestionIds.push(question.skillId);
    battleState.waitingForAnswer = true;
    const questionPanel = bossBattleLayer.querySelector(".revive-question");
    questionPanel.querySelector("#revive-question-title").textContent = question.prompt;
    questionPanel.querySelector(".revive-feedback").textContent = "";
    const options = [
      answer,
      ...data.skillsScene.items
        .filter((item) => unlockedSkills.includes(item.id) && item.id !== answer.id)
        .slice(0, 3),
    ];
    options.sort(() => Math.random() - 0.5);
    const optionList = questionPanel.querySelector(".revive-options");
    optionList.replaceChildren();
    options.forEach((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "revive-option";
      button.textContent = item.label;
      button.dataset.correct = String(item.id === answer.id);
      button.addEventListener("click", () => answerReviveQuestion(button.dataset.correct === "true"));
      optionList.append(button);
    });
    questionPanel.hidden = false;
    bossBattleLayer.querySelector(".battle-status").textContent = "Your mine memories may restore your light!";
    updateBattleUI();
    optionList.querySelector("button")?.focus();
    return true;
  }

  function answerReviveQuestion(correct) {
    if (!battleState?.waitingForAnswer) return;
    battleState.waitingForAnswer = false;
    bossBattleLayer.querySelector(".revive-question").hidden = true;
    if (correct) {
      battleState.playerHp = Math.min(data.bossBattle.playerHp, battleState.playerHp + data.bossBattle.reviveAmount);
      bossBattleLayer.querySelector(".battle-status").textContent = `Correct! Your light returns: +${data.bossBattle.reviveAmount} HP.`;
    } else {
      bossBattleLayer.querySelector(".battle-status").textContent = "Not quite. No HP restored this time.";
    }
    if (battleState.playerHp <= 0) {
      finishBattle("lose");
      return;
    }
    updateBattleUI();
  }

  function finishBattle(result) {
    if (!battleState || battleState.ended) return;
    battleState.ended = true;
    battleState.processing = false;
    battleState.waitingForAnswer = false;
    bossBattleLayer.querySelector(".revive-question").hidden = true;
    const panel = bossBattleLayer.querySelector(".battle-result");
    panel.querySelector("#battle-result-title").textContent = result === "win" ? "The light wins!" : "The Ice Queen prevails.";
    panel.querySelector(".battle-result-copy").textContent = result === "win"
      ? "You broke through the frost and protected your sparkle."
      : "Gather your courage, then try the duel again.";
    panel.hidden = false;
    updateBattleUI();
    panel.querySelector(".battle-retry").focus();
  }

  function restartBattle() {
    if (!battleWorld || !bossBattleLayer) return;
    battleState = createBattleState();
    bossBattleLayer.querySelector(".battle-result").hidden = true;
    bossBattleLayer.querySelector(".battle-status").textContent = "Choose a light power.";
    updateBattleUI();
  }

  function clearBossBattle() {
    battleWorld = false;
    battleState = null;
    bossBattleLayer?.remove();
    bossBattleLayer = null;
    stage.classList.remove("is-boss-battle");
  }

  function enterMine(entranceButton = null) {
    if (transitioning || digging || mineWorld || battleWorld) return;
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
      stage.style.setProperty("--stage-image", `url("${data.skillsScene.background}")`);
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
      stage.dataset.actionHint = "The Mine · Click a buried sparkle to dig for a skill or hobby";
      addMineHotspots();
      syncSceneNav();
      renderPlayer();
      window.setTimeout(() => fade.classList.remove("is-active"), reduceMotion.matches ? 0 : 70);
    }, reduceMotion.matches ? 0 : 450);
  }

  function enterLibrary(id, doorButton) {
    if (transitioning || digging || currentLibrary || mineWorld || battleWorld) return;
    const library = sceneDefinition(id);
    if (!library) return;
    transitioning = true;
    doorButton.classList.add("is-opening");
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
      stage.style.setProperty("--stage-image", `url("${library.background}")`);
      if (hudTitle) hudTitle.textContent = library.title;
      if (worldBadge) worldBadge.textContent = id === "school" ? "HOLBERTON ✦" : "ADA UNIVERSITY ✦";
      if (hudProgress) hudProgress.textContent = id === "school" ? "SCHOOL LIBRARY · 03 / 05" : "UNIVERSITY LIBRARY · 04 / 05";
      if (kicker) kicker.textContent = library.subtitle;
      if (heading) heading.textContent = library.title;
      if (intro) intro.textContent = library.intro;
      x = stage.clientWidth * 0.5;
      y = Math.min(stage.clientHeight * 0.91, walkBottom());
      targetX = x;
      targetY = y;
      walking = false;
      arrivalAction = null;
      transitioning = false;
      player.classList.remove("is-moving");
      addLibraryScene(library);
      syncSceneNav();
      stage.dataset.actionHint = "Scroll or use ← → to walk · Click a glowing book or shelf";
      if (liveMessage) liveMessage.textContent = `${library.title} opened.`;
      renderPlayer();
      window.setTimeout(() => fade.classList.remove("is-active"), reduceMotion.matches ? 0 : 70);
    }, reduceMotion.matches ? 0 : 450);
  }

  function addLibraryScene(library) {
    libraryLayer?.remove();
    libraryLayer = document.createElement("div");
    libraryLayer.className = "library-layer";
    libraryLayer.innerHTML = `<div class="library-nameplate"><strong>${library.title}</strong><small>${library.subtitle}</small></div><div class="library-hotspots"></div><p class="library-hint" aria-live="polite">${library.intro}</p>`;
    stage.append(libraryLayer);
    const hotspotLayer = libraryLayer.querySelector(".library-hotspots");
    library.items.forEach((item) => {
      const button = makeSceneObject(item, `scene-object library-object library-object-${item.id}`, hotspotLayer);
      button.addEventListener("click", () => walkToLibraryObject(item));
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
    card.innerHTML = '<button class="library-card-close" type="button" aria-label="Close card">×</button><div class="library-card-media"><img alt=""><p class="library-image-note" hidden></p></div><div class="library-card-content"><p class="library-card-eyebrow"></p><h2 id="library-card-title"></h2><dl class="library-card-fields"></dl><a class="library-card-link" hidden></a></div>';
    cardOverlay.append(card);
    stage.append(cardOverlay);
    cardOverlay.addEventListener("click", (event) => { if (event.target === cardOverlay) closeLibraryCard(); });
    card.querySelector(".library-card-close").addEventListener("click", closeLibraryCard);
  }

  function walkToLibraryObject(item) {
    if (transitioning || !currentLibrary || cardOverlay?.hidden === false) return;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    requestWalk(item.walkX * width, item.walkY * height, () => openLibraryCard(item));
  }

  function openLibraryCard(item) {
    if (!cardOverlay || cardOverlay.hidden === false) return;
    const library = sceneDefinition();
    const card = cardOverlay.querySelector(".library-info-card");
    const image = card.querySelector(".library-card-media img");
    const media = image.closest(".library-card-media");
    const note = card.querySelector(".library-image-note");
    const link = card.querySelector(".library-card-link");
    card.querySelector(".library-card-eyebrow").textContent = library.subtitle;
    card.querySelector("#library-card-title").textContent = item.title;
    image.hidden = !item.image;
    media.hidden = !item.image;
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
      link.textContent = "Open project ↗";
    }
    cardOverlay.hidden = false;
    walking = false;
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
      if (hint) hint.textContent = "Walk the library floor · Click a glowing book or shelf";
    }
  }

  function returnToCastle() {
    if (transitioning || digging || (!currentLibrary && !mineWorld && !battleWorld)) return;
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
      stage.style.setProperty("--stage-image", 'url("picture/background.jpeg")');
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
      stage.dataset.actionHint = "Castle World · Enter the Mine to dig for skills";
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
    if (transitioning || digging || (!castleWorld && !currentLibrary && !mineWorld && !battleWorld)) return;
    transitioning = true;
    fade.classList.add("is-active");
    window.setTimeout(() => {
      if (battleWorld) clearBossBattle();
      if (mineWorld || mineHotspots) clearMineScene();
      currentLibrary = null;
      castleWorld = false;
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
      stage.style.setProperty("--stage-image", 'url("picture/home.jpeg")');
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
      stage.dataset.actionHint = "Scroll or use ← → to travel · Click the door to enter";
      markSceneVisited("home");
      renderPlayer();
      window.setTimeout(() => fade.classList.remove("is-active"), reduceMotion.matches ? 0 : 70);
    }, reduceMotion.matches ? 0 : 420);
  }

  function navigateToScene(id, button) {
    if (digging || battleWorld || skillRevealOverlay?.hidden === false) return;
    if (id === "home") {
      returnHome();
      return;
    }
    if (id === "mine") {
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
      const length = Math.hypot(direction[0], direction[1]) || 1;
      x = Math.max(width * 0.04, Math.min(width * 0.96, x + (direction[0] / length) * 235 * dt));
      y = Math.max(height * (currentLibrary || mineWorld ? 0.73 : 0.56), Math.min(walkBottom(), y + (direction[1] / length) * 235 * dt));
      targetX = x;
      targetY = y;
    } else if (walking) {
      const dx = targetX - x;
      const dy = targetY - y;
      const distance = Math.hypot(dx, dy);
      const step = (entering ? 270 : 225) * dt;
      if (distance <= step + 1) {
        x = targetX;
        y = targetY;
        walking = false;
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
  markSceneVisited("home");
  stage.addEventListener("pointerdown", (event) => {
    if (event.target.closest("a, button, .library-card-overlay, .skill-reveal-overlay, .magic-bag-panel, .boss-battle-layer")) return;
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
    if (worldMapOpen || entering || transitioning || digging || battleWorld || cardOverlay?.hidden === false || skillRevealOverlay?.hidden === false || !event.deltaY) return;
    const distance = Math.min(190, Math.max(70, Math.abs(event.deltaY) * 0.45));
    requestWalk(x + (event.deltaY < 0 ? distance : -distance), y);
  }, { passive: false, capture: true });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && skillRevealOverlay?.hidden === false) {
      event.preventDefault();
      closeSkillReveal();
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
          else walkToLibraryObject(nearby);
        }
        return;
      }
      if (castleWorld && castleHotspots) {
        const nearest = [...castleHotspots.querySelectorAll(".castle-object")].sort((a, b) => {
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
      if (battleWorld) return;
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
  stage.dataset.actionHint = "Scroll or use ← → to travel · Click to walk";
  if (liveMessage) liveMessage.textContent = "Scroll up or down, use the arrow keys, or click to walk. Open the Map book to travel between worlds.";
  updateWorldMap();
  renderPlayer();
}
