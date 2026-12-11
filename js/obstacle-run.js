(() => {
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function start({ stage, config, worldId, fairySrc, alreadyComplete, onComplete, onClose }) {
    const world = config.worlds[worldId];
    if (!world) throw new Error(`Obstacle run configuration is missing for "${worldId}".`);

    const text = config.ui;
    const state = {
      playing: false,
      paused: false,
      closed: false,
      elapsed: 0,
      lastFrame: 0,
      lane: config.startingLane,
      jumpUntil: 0,
      stars: 0,
      diamonds: 0,
      streak: 0,
      comboDiamonds: 0,
      hits: 0,
      difficulty: null,
      events: [],
      puzzleIndex: -1,
      completed: alreadyComplete,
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
        <section class="obstacle-run-difficulty">
          <h3></h3>
          <div class="obstacle-run-difficulty-options"></div>
          <button type="button" class="obstacle-run-start" disabled></button>
        </section>
        <section class="obstacle-run-play" hidden>
          <div class="obstacle-run-scoreboard">
            <span><small class="obstacle-run-progress-label"></small><strong class="obstacle-run-progress"></strong></span>
            <span><small class="obstacle-run-stars-label"></small><strong class="obstacle-run-stars"></strong></span>
            <span><small class="obstacle-run-diamonds-label"></small><strong class="obstacle-run-diamonds"></strong></span>
            <span><small class="obstacle-run-combo-label"></small><strong class="obstacle-run-combo"></strong></span>
          </div>
          <div class="obstacle-run-track" role="img">
            <div class="obstacle-run-lane-lines" aria-hidden="true"></div>
            <div class="obstacle-run-entities" aria-hidden="true"></div>
            <img class="obstacle-run-fairy" alt="">
            <span class="obstacle-run-finish" aria-hidden="true">✦</span>
          </div>
          <p class="obstacle-run-status" role="status" aria-live="polite"></p>
          <p class="obstacle-run-controls-copy"></p>
          <div class="obstacle-run-touch-controls">
            <button type="button" data-run-control="up"></button>
            <button type="button" data-run-control="jump"></button>
            <button type="button" data-run-control="down"></button>
          </div>
        </section>
        <section class="obstacle-run-puzzle" role="dialog" aria-modal="true" aria-labelledby="obstacle-run-puzzle-title" hidden>
          <p class="obstacle-run-puzzle-kicker"></p>
          <h3 id="obstacle-run-puzzle-title"></h3>
          <p class="obstacle-run-puzzle-prompt"></p>
          <div class="obstacle-run-puzzle-choices"></div>
          <p class="obstacle-run-puzzle-feedback" role="status" aria-live="polite"></p>
        </section>
        <section class="obstacle-run-result" hidden>
          <h3></h3>
          <p class="obstacle-run-result-copy"></p>
          <p class="obstacle-run-perfect"></p>
          <div class="obstacle-run-result-actions">
            <button type="button" class="obstacle-run-retry"></button>
            <button type="button" class="obstacle-run-return"></button>
          </div>
        </section>
      </div>`;
    stage.append(layer);

    const find = (selector) => layer.querySelector(selector);
    const difficultyList = find(".obstacle-run-difficulty-options");
    const entityLayer = find(".obstacle-run-entities");
    const eventElements = [];
    let animationFrame = 0;

    find(".obstacle-run-world").textContent = world.label;
    find("#obstacle-run-title").textContent = text.title.replace("{world}", world.label);
    find(".obstacle-run-intro").textContent = text.intro;
    find(".obstacle-run-close").textContent = text.closeButton;
    find(".obstacle-run-close").setAttribute("aria-label", text.close);
    find(".obstacle-run-difficulty h3").textContent = text.difficultyTitle;
    find(".obstacle-run-start").textContent = text.start;
    find(".obstacle-run-progress-label").textContent = text.progress;
    find(".obstacle-run-stars-label").textContent = text.stars;
    find(".obstacle-run-diamonds-label").textContent = text.diamonds;
    find(".obstacle-run-combo-label").textContent = text.combo;
    find(".obstacle-run-controls-copy").textContent = text.controls;
    find('[data-run-control="up"]').textContent = text.up;
    find('[data-run-control="jump"]').textContent = text.jump;
    find('[data-run-control="down"]').textContent = text.down;
    find(".obstacle-run-puzzle-kicker").textContent = text.puzzleTitle;
    find(".obstacle-run-result h3").textContent = text.finishTitle;
    find(".obstacle-run-retry").textContent = text.retry;
    find(".obstacle-run-return").textContent = text.resultClose;
    find(".obstacle-run-fairy").src = fairySrc;
    find(".obstacle-run-fairy").alt = text.fairyAlt;
    find(".obstacle-run-track").setAttribute("aria-label", text.trackLabel.replace("{world}", world.label));
    layer.style.setProperty("--run-lane-count", String(config.lanes));
    layer.style.setProperty("--run-lane", String(state.lane));
    layer.style.setProperty("--run-preview", `${config.previewMilliseconds}ms`);

    config.difficulties.forEach((difficulty) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "obstacle-run-difficulty-choice";
      button.dataset.difficulty = difficulty.id;
      const label = document.createElement("strong");
      label.textContent = difficulty.label;
      const description = document.createElement("span");
      description.textContent = difficulty.description;
      button.append(label, description);
      button.addEventListener("click", () => {
        state.difficulty = difficulty;
        difficultyList.querySelectorAll("button").forEach((choice) => {
          choice.setAttribute("aria-pressed", String(choice === button));
        });
        find(".obstacle-run-start").disabled = false;
      });
      difficultyList.append(button);
    });

    world.events.forEach((event, index) => {
      const item = document.createElement("span");
      item.className = `obstacle-run-event is-${event.kind}`;
      item.dataset.eventIndex = String(index);
      item.style.setProperty("--event-lane", String(event.lane ?? config.startingLane));
      item.textContent = event.icon;
      item.title = event.kind === "puzzle" ? config.puzzles[event.puzzleId].title : text.eventLabels[event.kind];
      entityLayer.append(item);
      eventElements.push(item);
    });

    function updateHud() {
      const duration = state.difficulty
        ? world.durationMilliseconds * state.difficulty.durationMultiplier
        : world.durationMilliseconds;
      find(".obstacle-run-progress").textContent = `${Math.min(100, Math.floor(state.elapsed / duration * 100))}%`;
      find(".obstacle-run-stars").textContent = String(state.stars);
      find(".obstacle-run-diamonds").textContent = String(state.diamonds + state.comboDiamonds);
      find(".obstacle-run-combo").textContent = String(state.streak);
      layer.style.setProperty("--run-lane", String(state.lane));
      find(".obstacle-run-fairy").classList.toggle("is-jumping", state.elapsed < state.jumpUntil);
    }

    function addStreak() {
      state.streak += 1;
      if (state.streak % config.comboBonusEvery === 0) {
        state.comboDiamonds += config.comboBonusDiamonds;
        find(".obstacle-run-status").textContent = text.comboBonus
          .replace("{count}", String(state.streak))
          .replace("{diamonds}", String(config.comboBonusDiamonds));
      }
    }

    function answerPuzzle(choice) {
      if (!state.paused || state.closed) return;
      const puzzle = config.puzzles[state.events[state.puzzleIndex].puzzleId];
      const correct = choice === puzzle.answer;
      const feedback = find(".obstacle-run-puzzle-feedback");
      find(".obstacle-run-puzzle-choices").querySelectorAll("button").forEach((button) => { button.disabled = true; });
      if (correct) {
        state.diamonds += puzzle.rewardDiamonds;
        addStreak();
        feedback.textContent = text.puzzleReward.replace("{diamonds}", String(puzzle.rewardDiamonds));
        find(".obstacle-run-status").textContent = text.puzzleReward.replace("{diamonds}", String(puzzle.rewardDiamonds));
      } else {
        state.hits += 1;
        state.streak = 0;
        feedback.textContent = text.puzzleWrong;
        find(".obstacle-run-status").textContent = text.puzzleWrong;
      }
      updateHud();
      window.setTimeout(() => {
        if (state.closed) return;
        find(".obstacle-run-puzzle").hidden = true;
        state.paused = false;
        state.lastFrame = performance.now();
        animationFrame = window.requestAnimationFrame(tick);
      }, config.puzzleFeedbackMilliseconds);
    }

    function resolveEvent(event, index) {
      const element = eventElements[index];
      element.classList.add("is-resolved");
      if (event.kind === "puzzle") {
        state.paused = true;
        state.puzzleIndex = index;
        const puzzle = config.puzzles[event.puzzleId];
        find("#obstacle-run-puzzle-title").textContent = puzzle.title;
        find(".obstacle-run-puzzle-prompt").textContent = puzzle.prompt;
        find(".obstacle-run-puzzle-feedback").textContent = "";
        const choices = find(".obstacle-run-puzzle-choices");
        choices.replaceChildren();
        puzzle.choices.forEach((choice) => {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = choice;
          button.addEventListener("click", () => answerPuzzle(choice));
          choices.append(button);
        });
        find(".obstacle-run-puzzle").hidden = false;
        choices.querySelector("button")?.focus();
        return;
      }

      const sameLane = state.lane === event.lane;
      if (event.kind === "obstacle") {
        if (sameLane && state.elapsed >= state.jumpUntil) {
          state.hits += 1;
          state.streak = 0;
          find(".obstacle-run-status").textContent = text.statusHit;
          find(".obstacle-run-card").classList.add("has-bumped");
          window.setTimeout(() => find(".obstacle-run-card").classList.remove("has-bumped"), config.bumpFeedbackMilliseconds);
        } else {
          addStreak();
          find(".obstacle-run-status").textContent = text.statusAvoid;
        }
      } else if (sameLane) {
        if (event.kind === "star") {
          state.stars += event.reward;
          find(".obstacle-run-status").textContent = text.statusStar;
        } else {
          state.diamonds += event.reward;
          find(".obstacle-run-status").textContent = text.statusDiamond;
        }
        addStreak();
      }
      updateHud();
    }

    function finishRun() {
      state.playing = false;
      const perfect = state.hits === 0;
      const firstClear = !state.completed;
      const reward = firstClear
        ? state.diamonds + state.comboDiamonds + (perfect ? config.perfectBonusDiamonds : 0)
        : 0;
      find(".obstacle-run-play").hidden = true;
      find(".obstacle-run-result").hidden = false;
      find(".obstacle-run-result-copy").textContent = firstClear
        ? text.finishReward
          .replace("{stars}", String(state.stars))
          .replace("{diamonds}", String(reward))
        : text.finishPractice;
      find(".obstacle-run-perfect").textContent = perfect && firstClear
        ? text.finishPerfect.replace("{diamonds}", String(config.perfectBonusDiamonds))
        : (perfect ? "" : text.finishHits.replace("{hits}", String(state.hits)));
      find(".obstacle-run-retry").hidden = false;
      find(".obstacle-run-return").focus();
      if (firstClear) {
        state.completed = true;
        onComplete({ worldId, diamonds: reward, stars: state.stars, perfect });
      }
    }

    function tick(timestamp) {
      animationFrame = 0;
      if (state.closed || !state.playing) return;
      if (state.paused) {
        state.lastFrame = timestamp;
        animationFrame = window.requestAnimationFrame(tick);
        return;
      }
      const delta = Math.min(config.maximumFrameMilliseconds, timestamp - (state.lastFrame || timestamp));
      state.lastFrame = timestamp;
      state.elapsed += delta;
      const duration = world.durationMilliseconds * state.difficulty.durationMultiplier;

      state.events.forEach((event, index) => {
        if (event.resolved) return;
        const crossed = state.elapsed >= event.atMilliseconds;
        eventElements[index].hidden = event.atMilliseconds - state.elapsed > config.previewMilliseconds;
        eventElements[index].style.left = `${clamp((event.atMilliseconds - state.elapsed) / config.previewMilliseconds * 100, -12, 108)}%`;
        if (crossed) {
          event.resolved = true;
          resolveEvent(event, index);
        }
      });
      updateHud();
      if (state.paused) return;
      if (state.elapsed >= duration) {
        finishRun();
        return;
      }
      animationFrame = window.requestAnimationFrame(tick);
    }

    function beginRun() {
      if (!state.difficulty || state.closed) return;
      state.playing = true;
      state.elapsed = 0;
      state.lastFrame = performance.now();
      state.lane = config.startingLane;
      state.jumpUntil = 0;
      state.stars = 0;
      state.diamonds = 0;
      state.streak = 0;
      state.comboDiamonds = 0;
      state.hits = 0;
      state.paused = false;
      state.puzzleIndex = -1;
      state.events = world.events.map((event) => ({
        ...event,
        atMilliseconds: event.atMilliseconds * state.difficulty.durationMultiplier,
        resolved: false,
      }));
      eventElements.forEach((element) => {
        element.hidden = true;
        element.classList.remove("is-resolved");
      });
      find(".obstacle-run-difficulty").hidden = true;
      find(".obstacle-run-result").hidden = true;
      find(".obstacle-run-play").hidden = false;
      find(".obstacle-run-status").textContent = text.statusRun;
      find(".obstacle-run-track").classList.add("is-running");
      updateHud();
      layer.focus();
      animationFrame = window.requestAnimationFrame(tick);
    }

    function moveLane(direction) {
      if (!state.playing || state.paused || state.closed) return;
      state.lane = clamp(state.lane + direction, 0, config.lanes - 1);
      updateHud();
    }

    function jump() {
      if (!state.playing || state.paused || state.closed) return;
      state.jumpUntil = state.elapsed + config.jumpMilliseconds * state.difficulty.durationMultiplier;
      updateHud();
    }

    function handleKeydown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
        event.preventDefault();
        moveLane(-1);
      } else if (event.key === "ArrowDown" || event.key === "s" || event.key === "S") {
        event.preventDefault();
        moveLane(1);
      } else if (event.key === " " || event.key === "ArrowRight") {
        event.preventDefault();
        jump();
      }
    }

    function close() {
      if (state.closed) return;
      state.closed = true;
      state.playing = false;
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      layer.remove();
      onClose();
    }

    find(".obstacle-run-close").addEventListener("click", close);
    find(".obstacle-run-start").addEventListener("click", beginRun);
    find(".obstacle-run-retry").addEventListener("click", () => {
      find(".obstacle-run-result").hidden = true;
      find(".obstacle-run-difficulty").hidden = false;
    });
    find(".obstacle-run-return").addEventListener("click", close);
    find('[data-run-control="up"]').addEventListener("click", () => moveLane(-1));
    find('[data-run-control="jump"]').addEventListener("click", jump);
    find('[data-run-control="down"]').addEventListener("click", () => moveLane(1));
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
