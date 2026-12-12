// Obstacle-run mode, rewards, and challenge UI.
(() => {
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function start({
    stage,
    config,
    worldId,
    fairySrc,
    alreadyComplete,
    unlockedProjects,
    onSound = (name) => window.GameSound?.playSound(name),
    onMilestone,
    onComplete,
    onClose,
  }) {
    const world = config.worlds[worldId];
    const projects = window.PORTFOLIO_DATA?.projects;
    if (!world) throw new Error(`Obstacle run configuration is missing for "${worldId}".`);
    if (!Array.isArray(projects) || !Array.isArray(config.milestones)) {
      throw new Error("Obstacle run milestone project data is missing.");
    }
    if (typeof onMilestone !== "function" || typeof onComplete !== "function" || typeof onClose !== "function") {
      throw new Error("Obstacle run callbacks are incomplete.");
    }

    const text = config.ui;
    const pillarCount = config.pillarCount;
    const milestones = new Map(config.milestones.map((milestone) => [milestone.pillar, milestone]));
    const validProjectIndexes = new Set(config.milestones.map((milestone) => milestone.projectIndex));
    const unlockedProjectIndexes = new Set(
      Array.isArray(unlockedProjects)
        ? unlockedProjects.filter((index) => validProjectIndexes.has(index))
        : []
    );
    if (config.milestones.some((milestone) => !projects[milestone.projectIndex])) {
      throw new Error("An obstacle run milestone references a missing project.");
    }

    const state = {
      playing: false,
      closed: false,
      failedTries: 0,
      lastFrame: 0,
      passed: 0,
      spawned: 0,
      checkpoint: 0,
      pillars: [],
      playerY: 0,
      velocityY: 0,
      playerX: 0,
      trailElapsed: 0,
      flapTimeout: 0,
      milestoneDiamonds: 0,
      finishDiamonds: 0,
    };

    const layer = document.createElement("section");
    layer.className = "obstacle-run-overlay";
    layer.dataset.theme = world.theme;
    layer.setAttribute("role", "dialog");
    layer.setAttribute("aria-modal", "true");
    layer.setAttribute("aria-labelledby", "obstacle-run-title");
    layer.innerHTML = `
      <div class="obstacle-run-card">
        <header class="obstacle-run-header">
          <p class="obstacle-run-world"></p>
          <button type="button" class="obstacle-run-close"></button>
        </header>
        <h2 id="obstacle-run-title"></h2>
        <p class="obstacle-run-intro"></p>
        <section class="obstacle-run-start-panel">
          <button type="button" class="obstacle-run-start"></button>
        </section>
        <section class="obstacle-run-play" hidden>
          <div class="obstacle-run-scoreboard">
            <span><small class="obstacle-run-progress-label"></small><strong class="obstacle-run-progress"></strong></span>
            <span><small class="obstacle-run-diamonds-label"></small><strong class="obstacle-run-diamonds"></strong></span>
          </div>
          <section class="obstacle-run-project-progress" aria-labelledby="obstacle-run-projects-title">
            <h3 id="obstacle-run-projects-title"></h3>
            <ul class="obstacle-run-project-list" aria-live="polite"></ul>
          </section>
          <div class="obstacle-run-track" role="img">
            <div class="obstacle-run-pillars" aria-hidden="true"></div>
            <div class="obstacle-run-sparkles" aria-hidden="true"></div>
            <div class="obstacle-run-fairy" aria-hidden="true">
              <span class="obstacle-run-wing obstacle-run-wing-left"></span>
              <span class="obstacle-run-wing obstacle-run-wing-right"></span>
              <img alt="">
            </div>
            <div class="obstacle-run-hit-effect" aria-hidden="true"></div>
            <div class="obstacle-run-ground" aria-hidden="true"></div>
          </div>
          <p class="obstacle-run-status" role="status" aria-live="polite"></p>
          <p class="obstacle-run-controls-copy"></p>
          <div class="obstacle-run-touch-controls">
            <button type="button" data-run-control="flap"></button>
          </div>
        </section>
        <section class="obstacle-run-gift" role="dialog" aria-labelledby="obstacle-run-gift-title" hidden>
          <p class="obstacle-run-gift-kicker"></p>
          <h3 id="obstacle-run-gift-title"></h3>
          <div class="obstacle-run-gift-media">
            <img class="obstacle-run-gift-image" alt="" hidden>
            <span class="obstacle-run-gift-icon" aria-hidden="true"></span>
          </div>
          <p class="obstacle-run-gift-description"></p>
          <p class="obstacle-run-gift-role"></p>
          <ul class="obstacle-run-gift-tags"></ul>
          <p class="obstacle-run-gift-reward" role="status" aria-live="polite"></p>
          <a class="obstacle-run-gift-link" target="_blank" rel="noopener noreferrer" hidden></a>
          <button type="button" class="obstacle-run-gift-close"></button>
        </section>
        <section class="obstacle-run-result" hidden>
          <h3></h3>
          <p class="obstacle-run-reward-popup" role="status" aria-live="polite"></p>
          <p class="obstacle-run-result-copy"></p>
          <div class="obstacle-run-result-actions">
            <button type="button" class="obstacle-run-retry"></button>
            <button type="button" class="obstacle-run-skip" hidden></button>
            <button type="button" class="obstacle-run-return"></button>
          </div>
        </section>
      </div>`;
    stage.append(layer);

    const find = (selector) => layer.querySelector(selector);
    const track = find(".obstacle-run-track");
    const fairy = find(".obstacle-run-fairy");
    const pillarLayer = find(".obstacle-run-pillars");
    const sparkleLayer = find(".obstacle-run-sparkles");
    const projectList = find(".obstacle-run-project-list");
    const giftCard = find(".obstacle-run-gift");
    let animationFrame = 0;
    let hitTimeout = 0;

    find(".obstacle-run-world").textContent = world.label;
    find("#obstacle-run-title").textContent = text.title.replace("{world}", world.label);
    find(".obstacle-run-intro").textContent = text.intro;
    find(".obstacle-run-close").textContent = text.closeButton;
    find(".obstacle-run-close").setAttribute("aria-label", text.close);
    find(".obstacle-run-start").textContent = text.start;
    find(".obstacle-run-progress-label").textContent = text.progress;
    find(".obstacle-run-diamonds-label").textContent = text.diamonds;
    find(".obstacle-run-retry").textContent = text.retry;
    find(".obstacle-run-skip").textContent = text.skip;
    find(".obstacle-run-return").textContent = text.resultClose;
    find(".obstacle-run-controls-copy").textContent = text.controls;
    find('[data-run-control="flap"]').textContent = text.flap;
    find(".obstacle-run-fairy img").src = fairySrc;
    find(".obstacle-run-fairy img").alt = text.fairyAlt;
    find(".obstacle-run-project-progress h3").textContent = text.projectListTitle;
    find(".obstacle-run-gift-kicker").textContent = text.giftKicker;
    find(".obstacle-run-gift-close").textContent = text.giftClose;
    find(".obstacle-run-gift-link").textContent = text.openProject;
    track.setAttribute("aria-label", text.trackLabel.replace("{world}", world.label));
    layer.style.setProperty("--run-player-x", `${config.playerX * 100}%`);
    layer.style.setProperty("--run-pillar-width", `${config.pillarWidth}px`);
    layer.style.setProperty("--run-ground-height", `${config.groundHeight}px`);
    layer.style.setProperty("--run-player-size", `${config.playerRadius * 2}px`);

    function projectTitle(project) {
      return project.boxTitle || project.title.split(" · ")[0];
    }

    function renderProjectList() {
      projectList.replaceChildren(...config.milestones.map((milestone) => {
        const project = projects[milestone.projectIndex];
        const item = document.createElement("li");
        const title = document.createElement("span");
        const status = document.createElement("small");
        const unlocked = unlockedProjectIndexes.has(milestone.projectIndex);
        item.className = `obstacle-run-project-item${unlocked ? " is-unlocked" : ""}`;
        title.textContent = projectTitle(project);
        status.textContent = unlocked ? text.projectUnlocked : text.projectLocked;
        item.append(title, status);
        return item;
      }));
    }

    function trackSize() {
      const bounds = track.getBoundingClientRect();
      return { width: bounds.width, height: bounds.height };
    }

    function updateHud() {
      find(".obstacle-run-progress").textContent = `${state.passed}/${pillarCount}`;
      find(".obstacle-run-diamonds").textContent = String(state.milestoneDiamonds + state.finishDiamonds);
      const tilt = clamp(state.velocityY / 16, -24, 34);
      fairy.style.left = `${state.playerX}px`;
      fairy.style.top = `${state.playerY}px`;
      fairy.style.setProperty("--fairy-tilt", `${tilt}deg`);
    }

    function createSparkle() {
      const sparkle = document.createElement("span");
      sparkle.className = "obstacle-run-sparkle";
      sparkle.textContent = Math.random() > 0.5 ? "✦" : "·";
      sparkle.style.left = `${Math.max(0, state.playerX - config.playerRadius - Math.random() * 18)}px`;
      sparkle.style.top = `${state.playerY + (Math.random() - 0.5) * 28}px`;
      sparkleLayer.append(sparkle);
      window.setTimeout(() => sparkle.remove(), config.sparkleLifetimeMilliseconds);
    }

    function renderGift(milestone, newlyUnlocked) {
      const project = projects[milestone.projectIndex];
      const title = projectTitle(project);
      const image = find(".obstacle-run-gift-image");
      const icon = find(".obstacle-run-gift-icon");
      const link = find(".obstacle-run-gift-link");
      const tags = find(".obstacle-run-gift-tags");

      find("#obstacle-run-gift-title").textContent = title;
      find(".obstacle-run-gift-description").textContent = project.description || text.giftUnavailable;
      find(".obstacle-run-gift-role").textContent = project.role || "";
      find(".obstacle-run-gift-role").hidden = !project.role;
      tags.replaceChildren(...(project.tags || []).map((tag) => {
        const item = document.createElement("li");
        item.textContent = tag;
        return item;
      }));
      if (project.image) {
        image.src = project.image;
        image.alt = project.boxImageAlt || project.imageAlt || title;
        image.hidden = false;
        icon.hidden = true;
      } else {
        image.removeAttribute("src");
        image.alt = "";
        image.hidden = true;
        icon.textContent = project.boxIcon || "✦";
        icon.hidden = false;
      }
      if (project.link) {
        link.href = project.link;
        link.hidden = false;
      } else {
        link.removeAttribute("href");
        link.hidden = true;
      }
      find(".obstacle-run-gift-reward").textContent = newlyUnlocked
        ? text.giftReward.replace("{diamonds}", String(config.milestoneRewardDiamonds))
        : text.giftAlreadyUnlocked;
      find(".obstacle-run-gift").hidden = false;
      find(".obstacle-run-gift-close").focus();
    }

    function openMilestoneGift(milestone) {
      onSound("card-open");
      state.playing = false;
      state.checkpoint = milestone.pillar;
      const newlyUnlocked = !unlockedProjectIndexes.has(milestone.projectIndex);
      if (newlyUnlocked) {
        unlockedProjectIndexes.add(milestone.projectIndex);
        state.milestoneDiamonds += config.milestoneRewardDiamonds;
        onMilestone({
          worldId,
          projectIndex: milestone.projectIndex,
          diamonds: config.milestoneRewardDiamonds,
        });
        find(".obstacle-run-status").textContent = text.milestoneStatus
          .replace("{project}", projectTitle(projects[milestone.projectIndex]));
      } else {
        find(".obstacle-run-status").textContent = text.milestoneStatus
          .replace("{project}", projectTitle(projects[milestone.projectIndex]));
      }
      renderProjectList();
      updateHud();
      renderGift(milestone, newlyUnlocked);
    }

    function clearAttempt() {
      state.passed = state.checkpoint;
      state.spawned = state.checkpoint;
      state.pillars = [];
      state.velocityY = 0;
      state.trailElapsed = 0;
      pillarLayer.replaceChildren();
      sparkleLayer.replaceChildren();
      track.classList.remove("is-hit", "is-flying");
      fairy.classList.remove("is-hit", "is-flapping");
      const { width, height } = trackSize();
      const floorY = height - config.groundHeight;
      state.playerX = width * config.playerX;
      state.playerY = Math.min(floorY - config.playerRadius * 2, Math.max(config.playerRadius * 2, height * 0.43));
      renderProjectList();
      updateHud();
    }

    function showFailure() {
      if (state.closed) return;
      onSound("run-lose");
      find(".obstacle-run-play").hidden = true;
      find(".obstacle-run-result h3").textContent = text.retryTitle;
      find(".obstacle-run-result-copy").textContent = text.retryCopy.replace(
        "{pillar}",
        String(Math.min(state.checkpoint + 1, pillarCount))
      );
      find(".obstacle-run-retry").hidden = false;
      find(".obstacle-run-skip").hidden = state.failedTries < config.failuresBeforeSkip;
      find(".obstacle-run-result").hidden = false;
      find(".obstacle-run-retry").focus();
    }

    function failRun() {
      if (!state.playing || state.closed) return;
      onSound("obstacle-hit");
      state.playing = false;
      state.failedTries += 1;
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      track.classList.add("is-hit");
      fairy.classList.add("is-hit");
      find(".obstacle-run-status").textContent = text.statusHit;
      window.clearTimeout(hitTimeout);
      hitTimeout = window.setTimeout(showFailure, config.collisionEffectMilliseconds);
    }

    function completeRun() {
      state.playing = false;
      onSound("run-win");
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      track.classList.remove("is-flying");
      const reward = alreadyComplete ? 0 : config.rewardDiamonds;
      state.finishDiamonds += reward;
      if (reward > 0) {
        onComplete({ worldId, diamonds: reward, stars: 0, perfect: false });
        find(".obstacle-run-reward-popup").textContent = text.rewardPopup.replace("{diamonds}", String(reward));
      } else {
        find(".obstacle-run-reward-popup").textContent = text.rewardAlreadyClaimed;
      }
      updateHud();
      find(".obstacle-run-play").hidden = true;
      find(".obstacle-run-result h3").textContent = text.completeTitle;
      find(".obstacle-run-result-copy").textContent = text.completeSummary
        .replace("{milestones}", String(state.milestoneDiamonds))
        .replace("{finish}", String(reward));
      find(".obstacle-run-retry").hidden = true;
      find(".obstacle-run-skip").hidden = true;
      find(".obstacle-run-result").hidden = false;
      find(".obstacle-run-return").focus();
    }

    function flap() {
      if (!state.playing || state.closed) return;
      state.velocityY = -config.flapImpulse;
      fairy.classList.remove("is-flapping");
      void fairy.offsetWidth;
      fairy.classList.add("is-flapping");
      window.clearTimeout(state.flapTimeout);
      state.flapTimeout = window.setTimeout(() => fairy.classList.remove("is-flapping"), 220);
      createSparkle();
    }

    function spawnPillar(width, height) {
      const floorY = height - config.groundHeight;
      const gapSize = Math.min(config.gapSize, floorY - config.gapMargin * 2);
      const minCenter = config.gapMargin + gapSize / 2;
      const maxCenter = floorY - config.gapMargin - gapSize / 2;
      const gapCenter = maxCenter > minCenter
        ? minCenter + Math.random() * (maxCenter - minCenter)
        : floorY / 2;
      const gapTop = gapCenter - gapSize / 2;
      const gapBottom = gapCenter + gapSize / 2;
      const pair = document.createElement("div");
      const top = document.createElement("span");
      const bottom = document.createElement("span");
      pair.className = "obstacle-run-pillar-pair";
      top.className = "obstacle-run-pillar obstacle-run-pillar-top";
      bottom.className = "obstacle-run-pillar obstacle-run-pillar-bottom";
      top.style.height = `${Math.max(0, gapTop)}px`;
      bottom.style.top = `${gapBottom}px`;
      bottom.style.height = `${Math.max(0, floorY - gapBottom)}px`;
      pair.append(top, bottom);
      pillarLayer.append(pair);
      state.pillars.push({ element: pair, x: width - config.pillarWidth, gapTop, gapBottom });
      state.spawned += 1;
    }

    function tick(timestamp) {
      animationFrame = 0;
      if (state.closed || !state.playing) return;
      const { width, height } = trackSize();
      if (width <= 0 || height <= 0) {
        animationFrame = window.requestAnimationFrame(tick);
        return;
      }
      const delta = Math.min(config.maximumFrameMilliseconds, timestamp - (state.lastFrame || timestamp)) / 1000;
      state.lastFrame = timestamp;
      const floorY = height - config.groundHeight;
      state.velocityY = Math.min(config.maximumFallSpeed, state.velocityY + config.gravity * delta);
      state.playerY += state.velocityY * delta;
      const upperFlightLimit = config.playerRadius + config.gapMargin;
      if (state.playerY < upperFlightLimit) {
        state.playerY = upperFlightLimit;
        state.velocityY = Math.max(0, state.velocityY);
      }

      if (state.pillars.length === 0) {
        if (state.spawned < pillarCount) spawnPillar(width, height);
      } else {
        const lastPillar = state.pillars[state.pillars.length - 1];
        if (state.spawned < pillarCount && lastPillar.x <= width - config.pillarSpacing - config.pillarWidth) {
          spawnPillar(width, height);
        }
      }

      const playerLeft = state.playerX - config.playerRadius;
      const playerRight = state.playerX + config.playerRadius;
      const playerTop = state.playerY - config.playerRadius;
      const playerBottom = state.playerY + config.playerRadius;
      for (const pillar of state.pillars) {
        pillar.x -= config.pillarSpeed * delta;
        pillar.element.style.transform = `translateX(${pillar.x}px)`;
        const horizontalOverlap = playerRight > pillar.x && playerLeft < pillar.x + config.pillarWidth;
        const outsideGap = playerTop < pillar.gapTop || playerBottom > pillar.gapBottom;
        if (horizontalOverlap && outsideGap) {
          failRun();
          return;
        }
        if (!pillar.passed && pillar.x + config.pillarWidth < playerLeft) {
          pillar.passed = true;
          state.passed += 1;
          onSound("obstacle-pass");
          updateHud();
          const milestone = milestones.get(state.passed);
          if (milestone) {
            openMilestoneGift(milestone);
            return;
          }
          if (state.passed >= pillarCount) {
            completeRun();
            return;
          }
        }
      }
      state.pillars = state.pillars.filter((pillar) => {
        if (pillar.x + config.pillarWidth < 0) {
          pillar.element.remove();
          return false;
        }
        return true;
      });

      if (playerBottom >= floorY) {
        failRun();
        return;
      }

      state.trailElapsed += delta * 1000;
      if (state.trailElapsed >= config.sparkleIntervalMilliseconds) {
        state.trailElapsed = 0;
        createSparkle();
      }
      updateHud();
      animationFrame = window.requestAnimationFrame(tick);
    }

    function closeGift() {
      if (giftCard.hidden || state.closed) return;
      giftCard.hidden = true;
      state.playing = true;
      state.lastFrame = performance.now();
      layer.focus();
      animationFrame = window.requestAnimationFrame(tick);
    }

    function beginRun() {
      if (state.closed) return;
      window.clearTimeout(hitTimeout);
      find(".obstacle-run-start-panel").hidden = true;
      find(".obstacle-run-result").hidden = true;
      find(".obstacle-run-play").hidden = false;
      clearAttempt();
      state.playing = true;
      state.lastFrame = performance.now();
      find(".obstacle-run-status").textContent = text.statusRun;
      track.classList.add("is-flying");
      layer.focus();
      flap();
      animationFrame = window.requestAnimationFrame(tick);
    }

    function handleKeydown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (!giftCard.hidden) closeGift();
        else close();
      } else if (event.code === "Space" || event.key === " ") {
        event.preventDefault();
        flap();
      }
    }

    function close() {
      if (state.closed) return;
      state.closed = true;
      state.playing = false;
      window.clearTimeout(hitTimeout);
      window.clearTimeout(state.flapTimeout);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      layer.remove();
      onClose();
    }

    renderProjectList();
    track.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      flap();
    });
    find('[data-run-control="flap"]').addEventListener("click", flap);
    layer.addEventListener("click", (event) => {
      if (event.target.closest("button, a")) onSound("marker-click");
    });
    find(".obstacle-run-close").addEventListener("click", close);
    find(".obstacle-run-start").addEventListener("click", beginRun);
    find(".obstacle-run-retry").addEventListener("click", beginRun);
    find(".obstacle-run-skip").addEventListener("click", close);
    find(".obstacle-run-return").addEventListener("click", close);
    find(".obstacle-run-gift-close").addEventListener("click", closeGift);
    layer.addEventListener("keydown", handleKeydown);
    layer.addEventListener("click", (event) => {
      if (event.target === layer) close();
    });
    layer.tabIndex = -1;
    find(".obstacle-run-close").focus();

    return { element: layer, close };
  }

  window.ObstacleRuns = { start };
})();
