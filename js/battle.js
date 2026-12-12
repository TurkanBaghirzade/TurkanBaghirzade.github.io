(() => {
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function start({ stage, data, diamonds, unlockedSkills = [], onReturn, onWin }) {
    const rules = data.bossBattle.realTime;
    const text = data.bossBattle.realTimeUi;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!rules || !text || typeof onReturn !== "function" || typeof onWin !== "function") {
      throw new Error("The real-time Ice Queen battle configuration is incomplete.");
    }

    const startingDiamonds = Math.max(0, Number(diamonds) || 0);
    const activeSkills = new Set(unlockedSkills);
    const skillBonusCopy = {
      "skill-python": text.bonusPython,
      "skill-c": text.bonusC,
      "skill-javascript": text.bonusJavaScript,
      "skill-html": text.bonusHtml,
      "skill-css": text.bonusCss,
      "skill-linux": text.bonusLinux,
    };
    const state = {
      phase: "practice",
      round: 1,
      playerWins: 0,
      queenWins: 0,
      playerHp: rules.playerHp,
      queenHp: rules.queenHp,
      diamonds: startingDiamonds,
      energy: 0,
      timerMilliseconds: rules.roundDurationSeconds * 1000,
      phaseClockMilliseconds: 0,
      hitStopMilliseconds: 0,
      phaseNoticeMilliseconds: 0,
      comboMilliseconds: 0,
      comboHits: 0,
      lastComboHitAt: 0,
      queenPhaseId: rules.phases[0].id,
      status: text.skillsUsed,
      pressed: new Set(),
      lastDirectionTap: { a: 0, d: 0 },
      lastMoveId: null,
      repeatedMoveCount: 0,
      pythonHealUsed: false,
      cssBurstUses: 0,
      shieldCharges: 0,
      winNotified: false,
      ended: false,
      player: {
        x: 0, y: 0, velocityY: 0, grounded: true, facing: 1, targetX: null,
        attack: null, dashMilliseconds: 0, dashDirection: 1,
        dashCooldownMilliseconds: 0, invulnerableMilliseconds: 0,
      },
      queen: {
        x: 0, attack: null, attackCooldownMilliseconds: 0,
        decisionMilliseconds: 0, blockingMilliseconds: 0,
        reactionBlockCooldownMilliseconds: 0, dashMilliseconds: 0,
        dashDirection: -1,
        nextAttackIndex: 0,
        lastAttackId: null,
      },
      projectiles: [],
      currentQuestion: null,
    };

    const root = document.createElement("section");
    root.className = "boss-battle-layer real-time-battle";
    root.setAttribute("role", "region");
    root.setAttribute("aria-label", text.label);
    root.tabIndex = 0;
    root.style.setProperty("--rtb-round-intro-duration", `${rules.roundIntroMilliseconds}ms`);
    root.style.setProperty("--rtb-knockout-duration", `${rules.knockoutHoldMilliseconds}ms`);
    root.style.setProperty("--rtb-final-hit-duration", `${rules.finalHitEffectMilliseconds}ms`);
    root.style.setProperty("--rtb-ko-scale", String(rules.knockoutSlowScale));
    root.innerHTML = `
      <header class="rtb-hud">
        <section class="rtb-fighter-hud rtb-player-hud" aria-label="${text.playerName}">
          <span class="rtb-portrait" aria-hidden="true"></span>
          <div class="rtb-health-info">
            <div class="rtb-health-name"><strong></strong><span>${text.playerHp}</span></div>
            <div class="rtb-health-track"><span class="rtb-player-health"></span></div>
            <div class="rtb-resource-row"><span class="rtb-diamonds"></span><span class="rtb-energy-count"></span></div>
          </div>
        </section>
        <section class="rtb-match-hud" aria-label="${text.label}">
          <strong class="rtb-round"></strong>
          <span class="rtb-timer-label">${text.timer}</span>
          <strong class="rtb-timer"></strong>
          <span class="rtb-score"></span>
        </section>
        <section class="rtb-fighter-hud rtb-queen-hud" aria-label="${text.queenName}">
          <div class="rtb-health-info">
            <div class="rtb-health-name"><span>${text.queenHp}</span><strong></strong></div>
            <div class="rtb-health-track"><span class="rtb-queen-health"></span></div>
            <div class="rtb-resource-row rtb-queen-phase"></div>
          </div>
          <span class="rtb-portrait" aria-hidden="true"></span>
        </section>
        <a class="rtb-exit" href="about.html"></a>
      </header>
      <div class="rtb-arena" role="group" aria-label="${text.label}">
        <div class="rtb-moon"></div>
        <div class="rtb-crystal-spires" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="rtb-warning" role="alert" hidden></div>
        <div class="rtb-danger-lane" aria-hidden="true" hidden></div>
        <div class="rtb-danger-lane" aria-hidden="true" hidden></div>
        <div class="rtb-round-banner" aria-live="assertive" hidden></div>
        <div class="rtb-final-burst" aria-hidden="true"></div>
        <div class="rtb-fighter rtb-player">
          <span class="rtb-fighter-aura"></span>
          <span class="rtb-fighter-art"><img alt=""></span>
          <span class="rtb-fighter-shadow"></span>
        </div>
        <div class="rtb-fighter rtb-queen">
          <span class="rtb-fighter-aura"></span>
          <span class="rtb-fighter-art rtb-queen-art" role="img">
            <i class="rtb-queen-hair"></i><i class="rtb-queen-gown"></i><i class="rtb-queen-face"></i>
            <i class="rtb-queen-collar"></i><i class="rtb-queen-crown"></i>
          </span>
          <span class="rtb-fighter-shadow"></span>
        </div>
        <div class="rtb-floor"></div>
        <div class="rtb-projectiles" aria-hidden="true"></div>
      </div>
      <section class="rtb-status-row">
        <p class="rtb-status" role="status" aria-live="polite"></p>
        <div class="rtb-energy-meter">
          <div class="rtb-energy-label"><span></span><strong></strong></div>
          <div class="rtb-energy-track"><span class="rtb-energy-fill"></span></div>
        </div>
        <p class="rtb-combo" aria-live="polite" hidden></p>
      </section>
      <section class="rtb-lower">
        <div class="rtb-actions" aria-label="${text.controlsTitle}"></div>
        <div class="rtb-touch-controls" aria-label="${text.controlsTitle}">
          <button type="button" class="rtb-touch-key" data-hold="a"></button>
          <button type="button" class="rtb-touch-key" data-hold="d"></button>
          <button type="button" class="rtb-touch-key" data-hold="w"></button>
          <button type="button" class="rtb-touch-key" data-hold="s"></button>
          <button type="button" class="rtb-touch-key rtb-touch-dodge" data-hold="shift"></button>
          <button type="button" class="rtb-touch-move" data-move="punch"></button>
          <button type="button" class="rtb-touch-move" data-move="kick"></button>
          <button type="button" class="rtb-touch-move" data-move="light"></button>
          <button type="button" class="rtb-touch-move" data-move="special"></button>
          <button type="button" class="rtb-touch-move" data-move="super"></button>
        </div>
        <section class="rtb-skills">
          <h2></h2>
          <ul class="rtb-skill-list"></ul>
        </section>
      </section>
      <section class="rtb-practice" role="dialog" aria-modal="false" aria-labelledby="rtb-practice-title">
        <div class="rtb-panel-card">
          <p class="rtb-kicker"></p>
          <h2 id="rtb-practice-title"></h2>
          <p class="rtb-practice-copy"></p>
          <button type="button" class="rtb-start"></button>
          <button type="button" class="rtb-skip"></button>
          <a class="rtb-panel-exit" href="about.html"></a>
        </div>
      </section>
      <section class="rtb-result" role="dialog" aria-modal="false" aria-labelledby="rtb-result-title" hidden>
        <div class="rtb-panel-card">
          <p class="rtb-kicker"></p>
          <h2 id="rtb-result-title"></h2>
          <p class="rtb-result-copy"></p>
          <div class="rtb-result-actions">
            <button type="button" class="rtb-retry"></button>
            <button type="button" class="rtb-return"></button>
            <a class="rtb-panel-exit" href="about.html"></a>
          </div>
        </div>
      </section>`;
    root.insertAdjacentHTML("beforeend", `<section class="rtb-diamond-question" role="dialog" aria-modal="false" aria-labelledby="rtb-diamond-question-title" hidden><div class="rtb-panel-card"><p class="rtb-kicker"></p><h2 id="rtb-diamond-question-title"></h2><p class="rtb-diamond-question-prompt"></p><div class="rtb-diamond-question-options"></div><p class="rtb-diamond-question-feedback" aria-live="polite"></p></div></section>`);
    stage.append(root);

    const query = (selector) => root.querySelector(selector);
    const queryAll = (selector) => [...root.querySelectorAll(selector)];
    const arena = query(".rtb-arena");
    const playerElement = query(".rtb-player");
    const queenElement = query(".rtb-queen");
    const timers = new Set();
    let frame = 0;
    let lastFrameAt = 0;

    function schedule(callback, delay) {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        if (!state.ended) callback();
      }, reducedMotion.matches ? 0 : delay);
      timers.add(timer);
      return timer;
    }

    function setStatus(message) {
      state.status = message;
      query(".rtb-status").textContent = message;
    }

    function phaseForQueen() {
      const ratio = state.queenHp / rules.queenHp;
      return rules.phases.find((phase) => ratio >= phase.minimumHpRatio) || rules.phases[rules.phases.length - 1];
    }

    function skill(id) {
      return activeSkills.has(id) ? rules.skills[id] : null;
    }

    function lightCost() {
      const discount = skill("skill-html");
      const base = rules.moves.light.diamondCost;
      return discount ? Math.max(discount.minimumCost, base - discount.amount) : base;
    }

    function moveCost(id) {
      return id === "light" ? lightCost() : rules.moves[id].diamondCost;
    }

    function formatted(template, values) {
      return Object.entries(values).reduce(
        (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
        template
      );
    }

    function buildMoveButton(moveId, className = "rtb-action") {
      const move = rules.moves[moveId];
      const button = document.createElement("button");
      button.type = "button";
      button.className = className;
      button.dataset.move = moveId;
      const title = document.createElement("strong");
      title.className = "rtb-action-name";
      title.textContent = move.name;
      const hint = document.createElement("span");
      hint.className = "rtb-action-hint";
      hint.textContent = text.moveKeys[moveId];
      const cost = document.createElement("small");
      cost.className = "rtb-action-cost";
      button.append(title, hint, cost);
      button.addEventListener("click", () => useMove(moveId));
      return button;
    }

    query(".rtb-player-hud .rtb-health-name strong").textContent = text.playerName;
    query(".rtb-queen-hud .rtb-health-name strong").textContent = text.queenName;
    query(".rtb-player-hud .rtb-portrait").textContent = text.playerPortrait;
    query(".rtb-queen-hud .rtb-portrait").textContent = text.queenPortrait;
    query(".rtb-player .rtb-fighter-art img").src = "assets/golden-sun-fairy-transparent.png";
    query(".rtb-player .rtb-fighter-art img").alt = text.playerName;
    query(".rtb-queen-art").setAttribute("aria-label", text.queenName);
    query(".rtb-energy-label span").textContent = text.power;
    query(".rtb-skills h2").textContent = text.skillsTitle;
    query(".rtb-practice .rtb-kicker").textContent = text.label;
    query(".rtb-practice h2").textContent = text.practiceTitle;
    query(".rtb-practice-copy").textContent = text.practiceHint;
    query(".rtb-start").textContent = text.startFight;
    query(".rtb-skip").textContent = text.skipFight;
    query(".rtb-result .rtb-kicker").textContent = text.label;
    query(".rtb-retry").textContent = text.retry;
    query(".rtb-return").textContent = text.return;
    query(".rtb-exit").textContent = text.exitGame;
    queryAll(".rtb-panel-exit").forEach((link) => { link.textContent = text.exitGame; });
    query(".rtb-diamond-question .rtb-kicker").textContent = text.diamondQuestionKicker;
    query("#rtb-diamond-question-title").textContent = text.diamondQuestionTitle;

    const actions = query(".rtb-actions");
    ["punch", "kick", "light", "special", "super"].forEach((moveId) => {
      actions.append(buildMoveButton(moveId));
    });
    queryAll(".rtb-touch-move").forEach((button) => {
      const action = buildMoveButton(button.dataset.move, "rtb-touch-move-button");
      button.replaceWith(action);
    });
    const touchKeys = {
      a: [text.touchLeft, text.touchLeftLabel],
      d: [text.touchRight, text.touchRightLabel],
      w: [text.touchJump, text.touchJumpLabel],
      s: [text.touchBlock, text.touchBlockLabel],
      shift: [text.touchDodge, text.touchDodgeLabel],
    };
    queryAll(".rtb-touch-key").forEach((button) => {
      const [label, accessibleLabel] = touchKeys[button.dataset.hold];
      button.textContent = label;
      button.setAttribute("aria-label", accessibleLabel);
    });
    const skillList = query(".rtb-skill-list");
    const skillLabels = [];
    for (const [id, label] of Object.entries(skillBonusCopy)) {
      if (!activeSkills.has(id)) continue;
      const item = document.createElement(id === "skill-python" ? "button" : "li");
      if (id === "skill-python") {
        item.type = "button";
        item.className = "rtb-skill-action";
        item.setAttribute("aria-label", text.bonusPython);
        item.addEventListener("click", usePythonHeal);
      }
      item.textContent = label;
      item.dataset.skill = id;
      skillLabels.push(item);
    }
    if (skillLabels.length) skillList.replaceChildren(...skillLabels);
    else {
      const item = document.createElement("li");
      item.className = "rtb-no-skills";
      item.textContent = text.noSkills;
      skillList.append(item);
    }

    function measureArena() {
      return arena.getBoundingClientRect();
    }

    let lastArenaWidth = 0;
    const arenaResizeObserver = typeof ResizeObserver === "function"
      ? new ResizeObserver(() => {
        const width = measureArena().width;
        if (!width) return;
        if (!lastArenaWidth || state.phase === "practice") {
          setFighterPositions();
        } else if (Math.abs(width - lastArenaWidth) >= 1) {
          const scale = width / lastArenaWidth;
          const minX = rules.arena.edgePadding;
          const maxX = Math.max(minX, width - rules.arena.edgePadding);
          state.player.x = clamp(state.player.x * scale, minX, maxX);
          state.queen.x = clamp(state.queen.x * scale, minX, maxX);
        }
        lastArenaWidth = width;
        renderUi();
      })
      : null;

    function setFighterPositions() {
      const bounds = measureArena();
      const minX = rules.arena.edgePadding;
      const maxPlayerX = bounds.width - rules.arena.edgePadding;
      state.player.x = clamp(bounds.width * rules.arena.playerStartRatio, minX, maxPlayerX);
      state.queen.x = clamp(bounds.width * rules.arena.queenStartRatio, minX, maxPlayerX);
      state.player.y = 0;
      state.player.velocityY = 0;
      state.player.grounded = true;
      state.player.facing = 1;
      state.player.targetX = null;
      state.queen.attack = null;
      state.queen.blockingMilliseconds = 0;
      state.queen.dashMilliseconds = 0;
      state.projectiles.forEach((projectile) => projectile.element.remove());
      state.projectiles = [];
    }

    function moveCss() {
      playerElement.style.left = `${state.player.x}px`;
      playerElement.style.bottom = `${state.player.y}px`;
      queenElement.style.left = `${state.queen.x}px`;
      playerElement.classList.toggle("faces-left", state.player.facing < 0);
      queenElement.classList.toggle("faces-right", state.queen.x < state.player.x);
    }

    function setBanner(message, visible = true, duration = rules.roundIntroMilliseconds) {
      const banner = query(".rtb-round-banner");
      banner.textContent = message;
      banner.hidden = !visible;
      if (visible) {
        banner.style.setProperty("--rtb-banner-duration", `${duration}ms`);
        banner.classList.remove("is-showing");
        void banner.offsetWidth;
        banner.classList.add("is-showing");
      }
    }

    function renderUi() {
      const phase = phaseForQueen();
      const playerHpPercent = clamp((state.playerHp / rules.playerHp) * 100, 0, 100);
      const queenHpPercent = clamp((state.queenHp / rules.queenHp) * 100, 0, 100);
      query(".rtb-player-health").style.width = `${playerHpPercent}%`;
      query(".rtb-queen-health").style.width = `${queenHpPercent}%`;
      query(".rtb-player-hud .rtb-health-track").setAttribute("aria-label", `${text.playerHp}: ${state.playerHp}`);
      query(".rtb-queen-hud .rtb-health-track").setAttribute("aria-label", `${text.queenHp}: ${state.queenHp}`);
      query(".rtb-round").textContent = formatted(text.round, { round: state.round, total: rules.totalRounds });
      query(".rtb-match-hud").setAttribute("aria-label", formatted(text.round, { round: state.round, total: rules.totalRounds }));
      query(".rtb-score").textContent = formatted(text.score, { player: state.playerWins, queen: state.queenWins });
      query(".rtb-timer").textContent = String(Math.ceil(state.timerMilliseconds / 1000)).padStart(2, "0");
      query(".rtb-diamonds").textContent = `${text.diamondIcon} ${text.diamonds}: ${state.diamonds}`;
      query(".rtb-energy-count").textContent = `${text.power}: ${Math.floor(state.energy)}%`;
      query(".rtb-queen-phase").textContent = formatted(text.phaseChange, { phase: phase.id, name: phase.name });
      query(".rtb-energy-label strong").textContent = state.energy >= rules.energy.maximum
        ? text.powerReady
        : `${Math.floor(state.energy)} / ${rules.energy.maximum}`;
      query(".rtb-energy-fill").style.width = `${clamp(state.energy / rules.energy.maximum * 100, 0, 100)}%`;
      query(".rtb-status").textContent = state.status;
      query(".rtb-combo").textContent = formatted(text.combo, { count: state.comboHits });
      query(".rtb-combo").hidden = state.comboHits < 2 || state.comboMilliseconds <= 0;
      query(".rtb-warning").textContent = state.queen.attack
        ? formatted(text.warning, { attack: state.queen.attack.move.name })
        : "";
      query(".rtb-warning").hidden = !state.queen.attack;
      query(".rtb-danger-lane").hidden = state.queen.attack?.move.type !== "spikes";
      root.dataset.queenAttack = state.queen.attack?.move.id || "";
      root.classList.toggle("rtb-warning-spikes", state.queen.attack?.move.type === "spikes");
      root.classList.toggle("rtb-phase-three", phase.id === rules.phases[rules.phases.length - 1].id);
      root.classList.toggle("rtb-player-blocking", state.pressed.has("s"));
      root.classList.toggle("rtb-queen-blocking", state.queen.blockingMilliseconds > 0);
      root.classList.toggle("rtb-player-airborne", !state.player.grounded);
      root.classList.toggle("rtb-player-dashing", state.player.dashMilliseconds > 0);
      root.classList.toggle("rtb-queen-dashing", state.queen.dashMilliseconds > 0);
      root.classList.toggle("rtb-phase-shift", state.phaseNoticeMilliseconds > 0);
      playerElement.classList.toggle("is-attacking", Boolean(state.player.attack));
      queenElement.classList.toggle("is-attacking", Boolean(state.queen.attack));
      moveCss();

      queryAll("[data-move]").forEach((button) => {
        const moveId = button.dataset.move;
        const disabledForPhase = state.phase !== "fight" || Boolean(state.player.attack);
        const cost = moveCost(moveId);
        const noDiamonds = cost > state.diamonds;
        const noSuper = moveId === "super" && state.energy < rules.energy.superCost;
        button.disabled = disabledForPhase || noDiamonds || noSuper;
        const costText = moveId === "super"
          ? formatted(text.superCostFormat, { cost: rules.energy.superCost, diamonds: cost })
          : text.freeMove;
        const displayedCost = cost > 0 ? `${cost} ${text.diamondIcon}` : costText;
        button.querySelector(".rtb-action-cost").textContent = displayedCost;
        button.classList.toggle("is-unavailable", noDiamonds || noSuper);
      });
    }

    function addDamageNumber(target, amount, kind) {
      const number = document.createElement("span");
      number.className = `rtb-damage-number ${kind}`;
      number.textContent = `-${amount}`;
      number.style.left = `${target.x}px`;
      number.style.bottom = `${target === state.player ? state.player.y : 0}px`;
      number.style.setProperty("--rtb-damage-life", `${rules.effects.damageNumberMilliseconds}ms`);
      arena.append(number);
      number.addEventListener("animationend", () => number.remove(), { once: true });
    }

    function createBurst(x, y, kind) {
      const count = rules.effects.particleCount;
      for (let index = 0; index < count; index += 1) {
        const particle = document.createElement("i");
        particle.className = `rtb-particle ${kind}`;
        particle.style.left = `${x}px`;
        particle.style.bottom = `${Math.max(28, y + 100)}px`;
        particle.style.setProperty("--particle-angle", `${(360 / count) * index}deg`);
        particle.style.setProperty("--particle-life", `${rules.effects.particleMilliseconds}ms`);
        arena.append(particle);
        particle.addEventListener("animationend", () => particle.remove(), { once: true });
      }
    }

    function flash(target, kind) {
      const element = target === state.player ? playerElement : queenElement;
      element.classList.remove("is-hit");
      void element.offsetWidth;
      element.classList.add("is-hit");
      root.classList.add("rtb-shake");
      schedule(() => {
        element.classList.remove("is-hit");
        root.classList.remove("rtb-shake");
      }, rules.effects.hitFlashMilliseconds);
      createBurst(target.x, target === state.player ? state.player.y : 0, kind);
    }

    function setEnergy(amount) {
      state.energy = clamp(state.energy + amount, 0, rules.energy.maximum);
      if (state.energy >= rules.energy.maximum) setStatus(text.superReady);
    }

    function changeQueenPhase() {
      const next = phaseForQueen();
      if (next.id === state.queenPhaseId) return;
      state.queenPhaseId = next.id;
      state.phaseNoticeMilliseconds = rules.roundIntroMilliseconds;
      setStatus(formatted(text.phaseChange, { phase: next.id, name: next.name }));
      setBanner(formatted(text.phaseChange, { phase: next.id, name: next.name }), true, rules.roundIntroMilliseconds);
    }

    function finishRound(winner, knockout = true) {
      if (state.phase !== "fight") return;
      state.phase = "ko";
      state.phaseClockMilliseconds = knockout
        ? rules.knockoutHoldMilliseconds
        : rules.betweenRoundMilliseconds;
      state.roundWinner = winner;
      if (winner === "player") {
        state.playerWins += 1;
        setStatus(formatted(text.roundWon, { round: state.round }));
      } else {
        state.queenWins += 1;
        setStatus(formatted(text.roundLost, { round: state.round }));
      }
      const willEndMatch = state.playerWins >= rules.winsToMatch || state.queenWins >= rules.winsToMatch;
      if (knockout) {
        root.classList.add("rtb-ko");
        root.classList.toggle("rtb-final-queen-falls", winner === "player");
        root.classList.toggle("rtb-final-player-falls", winner === "queen");
        setBanner(
          willEndMatch ? (winner === "player" ? text.finalHit : text.queenFinalHit) : text.knockout,
          true,
          willEndMatch ? rules.finalHitEffectMilliseconds : rules.knockoutHoldMilliseconds
        );
        state.hitStopMilliseconds = willEndMatch ? rules.finalHitStopMilliseconds : rules.hitStopMilliseconds;
        if (willEndMatch) {
          root.classList.add("rtb-final-hit");
          state.phaseClockMilliseconds = rules.finalHitEffectMilliseconds;
          createBurst(measureArena().width / 2, 0, winner === "player" ? "light" : "frost");
        }
      } else {
        setBanner(text.timeUp, true, rules.betweenRoundMilliseconds);
      }
      state.player.attack = null;
      state.queen.attack = null;
      renderUi();
    }

    function showMatchResult(winner) {
      state.phase = "result";
      root.classList.remove("rtb-ko", "rtb-final-hit");
      root.classList.remove("rtb-final-queen-falls", "rtb-final-player-falls");
      query(".rtb-practice").hidden = true;
      query(".rtb-diamond-question").hidden = true;
      query(".rtb-result").hidden = false;
      query(".rtb-result h2").textContent = winner === "player" ? text.matchWin : text.matchLose;
      query(".rtb-result-copy").textContent = winner === "player" ? text.winCopy : text.loseCopy;
      query(".rtb-retry").hidden = false;
      query(".rtb-return").hidden = false;
      if (winner === "player" && !state.winNotified) {
        state.winNotified = true;
        onWin();
      }
      query(winner === "player" ? ".rtb-return" : ".rtb-retry").focus();
    }

    function advanceRound() {
      root.classList.remove("rtb-ko", "rtb-final-hit");
      if (state.playerWins >= rules.winsToMatch) {
        showMatchResult("player");
      } else if (state.queenWins >= rules.winsToMatch) {
        showMatchResult("queen");
      } else {
        state.round += 1;
        startRound();
      }
    }

    function startRound() {
      state.phase = "intro";
      state.phaseClockMilliseconds = rules.roundIntroMilliseconds;
      state.hitStopMilliseconds = 0;
      state.playerHp = rules.playerHp;
      state.queenHp = rules.queenHp;
      state.timerMilliseconds = rules.roundDurationSeconds * 1000;
      state.comboHits = 0;
      state.comboMilliseconds = 0;
      state.lastMoveId = null;
      state.repeatedMoveCount = 0;
      state.player.attack = null;
      state.player.dashMilliseconds = 0;
      state.player.dashCooldownMilliseconds = 0;
      state.player.invulnerableMilliseconds = 0;
      state.queen.attack = null;
      state.queen.attackCooldownMilliseconds = rules.queenAI.attackCooldownMilliseconds;
      state.queen.decisionMilliseconds = 0;
      state.queen.blockingMilliseconds = 0;
      state.queen.reactionBlockCooldownMilliseconds = 0;
      state.queen.dashMilliseconds = 0;
      state.queen.nextAttackIndex = 0;
      state.queen.lastAttackId = null;
      state.queenPhaseId = rules.phases[0].id;
      state.phaseNoticeMilliseconds = 0;
      state.shieldCharges = skill("skill-c")?.chargesPerRound || 0;
      state.cssBurstUses = skill("skill-css")?.usesPerRound || 0;
      setFighterPositions();
      setBanner(formatted(text.introRound, { round: state.round }), true, rules.roundIntroMilliseconds);
      setStatus(text.fight);
      renderUi();
    }

    function beginMatch() {
      if (state.phase !== "practice" && state.phase !== "result") return;
      state.playerWins = 0;
      state.queenWins = 0;
      state.diamonds = startingDiamonds;
      state.energy = 0;
      state.pythonHealUsed = false;
      state.pressed.clear();
      state.phase = "intro";
      query(".rtb-practice").hidden = true;
      query(".rtb-result").hidden = true;
      root.classList.remove("rtb-ko", "rtb-final-hit", "rtb-phase-three", "rtb-final-queen-falls", "rtb-final-player-falls");
      root.focus();
      startRound();
    }

    function restartMatch() {
      state.winNotified = false;
      beginMatch();
    }

    function startDash(direction) {
      if (state.phase !== "fight" || state.player.dashCooldownMilliseconds > 0) return;
      state.player.dashDirection = direction;
      state.player.dashMilliseconds = rules.player.dashMilliseconds * (skill("skill-javascript")?.durationMultiplier || 1);
      state.player.dashCooldownMilliseconds = rules.player.dashCooldownMilliseconds;
      state.player.invulnerableMilliseconds = state.player.dashMilliseconds;
    }

    function jump() {
      if (state.phase !== "fight" || !state.player.grounded) return;
      state.player.velocityY = rules.player.jumpVelocity;
      state.player.grounded = false;
      root.classList.add("rtb-jump-flash");
      schedule(() => root.classList.remove("rtb-jump-flash"), rules.effects.hitFlashMilliseconds);
    }

    function directionPressed(key) {
      const now = performance.now();
      const lastTap = state.lastDirectionTap[key];
      state.lastDirectionTap[key] = now;
      if (lastTap && now - lastTap <= rules.player.doubleTapMilliseconds) {
        startDash(key === "a" ? -1 : 1);
      }
    }

    function currentLightCost() {
      return lightCost();
    }

    function usePythonHeal() {
      if (state.phase !== "fight") return;
      const healSkill = skill("skill-python");
      if (!healSkill) return;
      if (state.pythonHealUsed) {
        setStatus(text.skillHealUsed);
        return;
      }
      if (state.playerHp >= rules.playerHp) {
        setStatus(text.skillHealFull);
        return;
      }
      state.playerHp = Math.min(rules.playerHp, state.playerHp + healSkill.amount);
      state.pythonHealUsed = true;
      setStatus(formatted(text.skillHeal, { amount: healSkill.amount }));
      createBurst(state.player.x, state.player.y, "light");
      renderUi();
    }

    function moveToArenaPoint(event) {
      if (state.phase !== "fight" || event.button !== 0) return;
      const bounds = measureArena();
      const minX = rules.arena.edgePadding;
      const maxX = Math.max(minX, bounds.width - rules.arena.edgePadding);
      const queenDirection = Math.sign(state.queen.x - state.player.x) || state.player.facing;
      const gap = rules.arena.playerHalfWidth + rules.arena.queenHalfWidth + 18;
      const queenEdge = state.queen.x - queenDirection * gap;
      const targetMax = queenDirection > 0 ? Math.min(maxX, queenEdge) : maxX;
      const targetMin = queenDirection < 0 ? Math.max(minX, queenEdge) : minX;
      state.player.targetX = clamp(event.clientX - bounds.left, targetMin, targetMax);
      root.focus({ preventScroll: true });
    }

    function useMove(moveId) {
      if (state.phase !== "fight" || state.player.attack) return;
      const move = rules.moves[moveId];
      if (!move) return;

      const cost = moveId === "light" ? currentLightCost() : move.diamondCost;
      if (cost > state.diamonds) {
        setStatus(formatted(text.noDiamonds, { move: move.name }));
        return;
      }
      if (moveId === "super" && state.energy < rules.energy.superCost) {
        setStatus(text.noPower);
        return;
      }
      state.player.facing = Math.sign(state.queen.x - state.player.x) || state.player.facing;
      state.diamonds -= cost;
      if (moveId === "super") state.energy = Math.max(0, state.energy - rules.energy.superCost);

      if (state.lastMoveId === moveId) state.repeatedMoveCount += 1;
      else {
        state.lastMoveId = moveId;
        state.repeatedMoveCount = 1;
      }
      const readByQueen = state.repeatedMoveCount >= rules.queenAI.blockRepeatedMoveAt;
      if (readByQueen) {
        state.queen.blockingMilliseconds = Math.max(
          state.queen.blockingMilliseconds,
          rules.queenAI.blockDurationMilliseconds
        );
        setStatus(text.blockedQueen);
      }
      state.player.attack = {
        id: moveId,
        move,
        elapsed: 0,
        hit: false,
        readByQueen,
      };
      if (!readByQueen) setStatus(move.name);
      renderUi();
    }

    function playerMoveHitsQueen(move) {
      const horizontalDistance = Math.abs(state.queen.x - state.player.x);
      const verticalDistance = Math.abs(state.player.y);
      const facingQueen = Math.sign(state.queen.x - state.player.x) === state.player.facing;
      return facingQueen
        && horizontalDistance <= move.range + rules.arena.playerHalfWidth + rules.arena.queenHalfWidth
        && verticalDistance <= rules.arena.verticalHitTolerance;
    }

    function launchPlayerProjectile(move, attackState) {
      const direction = Math.sign(state.queen.x - state.player.x) || state.player.facing;
      const radius = move.projectileRadius || rules.queenAI.projectileRadius;
      const element = document.createElement("i");
      element.className = "rtb-sun-projectile";
      element.style.width = `${radius * 2}px`;
      query(".rtb-projectiles").append(element);
      state.projectiles.push({
        owner: "player",
        element,
        x: state.player.x + direction * rules.arena.playerHalfWidth,
        y: state.player.y + rules.queenAI.projectileStartHeight + 70,
        direction,
        damage: move.damage,
        name: move.name,
        move,
        readByQueen: attackState.readByQueen,
        speed: move.projectileSpeed || rules.queenAI.projectileSpeed,
        radius,
        age: 0,
      });
      setStatus(formatted(text.projectileLaunched, { move: move.name }));
    }

    function addPlayerCombo(move) {
      const now = performance.now();
      if (now - state.lastComboHitAt <= move.comboWindowMilliseconds) state.comboHits += 1;
      else state.comboHits = 1;
      state.lastComboHitAt = now;
      state.comboMilliseconds = move.comboWindowMilliseconds;
      if (state.comboHits > 1) {
        setStatus(formatted(text.playerCombo, { hits: state.comboHits }));
        root.classList.add("rtb-combo-flash");
        schedule(() => root.classList.remove("rtb-combo-flash"), rules.effects.hitFlashMilliseconds);
      }
    }

    function damageQueen(move, fromProjectile = false, readByQueen = false) {
      if (!fromProjectile && !playerMoveHitsQueen(move)) {
        setStatus(text.outOfRange);
        return;
      }
      let damage = move.damage;
      const blocking = state.queen.blockingMilliseconds > 0
        || readByQueen
        || Boolean(state.player.attack?.readByQueen);
      if (blocking) damage = Math.max(rules.queenAI.minimumBlockedDamage, Math.round(damage * rules.queenAI.blockDamageMultiplier));
      if (skill("skill-css") && state.cssBurstUses > 0) {
        damage += skill("skill-css").amount;
        state.cssBurstUses -= 1;
        setStatus(formatted(text.skillBurst, { amount: skill("skill-css").amount }));
        createBurst(state.queen.x, 0, "light");
      } else {
        setStatus(formatted(text.hitQueen, { attack: move.name, damage }));
      }
      state.queenHp = Math.max(0, state.queenHp - damage);
      addDamageNumber(state.queen, damage, "rtb-player-damage");
      flash(state.queen, "light");
      setEnergy(rules.energy.perHit);
      setEnergy(damage * rules.energy.perDamage);
      state.hitStopMilliseconds = move.id === "super" ? rules.finalHitStopMilliseconds : rules.hitStopMilliseconds;
      state.queen.x = clamp(
        state.queen.x + state.player.facing * move.knockback,
        rules.arena.edgePadding,
        measureArena().width - rules.arena.edgePadding
      );
      addPlayerCombo(move);
      changeQueenPhase();
      if (state.queenHp <= 0) finishRound("player");
    }

    function hurtPlayer(damage, attack, options = {}) {
      if (state.phase !== "fight" || state.player.invulnerableMilliseconds > 0) return false;
      let finalDamage = damage;
      let message = formatted(text.hitPlayer, { attack: attack.name, damage: finalDamage });
      const groundedHit = options.groundedOnly && !state.player.grounded;
      const laneMiss = Number.isFinite(options.laneTarget)
        && Math.abs(state.player.x - options.laneTarget) > attack.laneHalfWidth;
      if (groundedHit || laneMiss) {
        setStatus(text.queenDash);
        return false;
      }
      if (state.shieldCharges > 0) {
        state.shieldCharges -= 1;
        finalDamage = 0;
        message = text.shieldSuccess;
      } else if (state.pressed.has("s")) {
        const blockMultiplier = skill("skill-linux")?.damageMultiplier || 1;
        finalDamage = Math.max(rules.queenAI.minimumBlockedDamage, Math.round(finalDamage * blockMultiplier));
        message = formatted(text.guardSuccess, { damage: damage - finalDamage });
      }
      state.playerHp = Math.max(0, state.playerHp - finalDamage);
      if (finalDamage > 0) {
        addDamageNumber(state.player, finalDamage, "rtb-queen-damage");
        flash(state.player, "frost");
      }
      setEnergy(finalDamage * rules.energy.perDamage);
      setStatus(message);
      if (!state.pythonHealUsed && skill("skill-python") && state.playerHp <= skill("skill-python").triggerHp) {
        const healAmount = skill("skill-python").amount;
        state.playerHp = Math.min(rules.playerHp, state.playerHp + healAmount);
        state.pythonHealUsed = true;
        setStatus(formatted(text.skillHeal, { amount: healAmount }));
        createBurst(state.player.x, state.player.y, "light");
      }
      if (state.playerHp <= 0) finishRound("queen");
      return finalDamage > 0;
    }

    function finishQueenAttack() {
      if (!state.queen.attack) return;
      const attackState = state.queen.attack;
      const attack = attackState.move;
      const distance = Math.abs(state.player.x - state.queen.x);
      if (attack.type === "projectile") {
        const projectile = document.createElement("i");
        projectile.className = "rtb-ice-projectile";
        query(".rtb-projectiles").append(projectile);
        state.projectiles.push({
          owner: "queen",
          element: projectile,
          x: state.queen.x,
          y: rules.queenAI.projectileStartHeight,
          direction: Math.sign(state.player.x - state.queen.x) || -1,
          damage: attack.damage,
          name: attack.name,
          speed: rules.queenAI.projectileSpeed,
          radius: rules.queenAI.projectileRadius,
          age: 0,
        });
      } else if (attack.type === "teleport") {
        const direction = Math.sign(state.player.x - state.queen.x) || -1;
        state.queen.x = clamp(
          state.player.x - direction * attack.teleportDistance,
          rules.arena.edgePadding,
          measureArena().width - rules.arena.edgePadding
        );
        state.queen.dashMilliseconds = rules.queenAI.dashDurationMilliseconds;
        root.classList.add("rtb-queen-dashing");
        const newDistance = Math.abs(state.player.x - state.queen.x);
        if (newDistance <= attack.range + rules.arena.playerHalfWidth
          && state.player.dashMilliseconds <= 0
          && state.player.grounded) {
          hurtPlayer(attack.damage, attack);
        } else {
          setStatus(text.queenDash);
        }
      } else if (attack.type === "spikes") {
        const target = attackState.targetX;
        if (Math.abs(state.player.x - target) <= attack.laneHalfWidth
          && state.player.grounded
          && state.player.dashMilliseconds <= 0) {
          hurtPlayer(attack.damage, attack, { laneTarget: target });
        } else {
          setStatus(text.queenDash);
        }
        createBurst(target, 0, "frost");
      } else if (attack.type === "wave") {
        if (distance <= attack.range && state.player.grounded) {
          hurtPlayer(attack.damage, attack, { groundedOnly: true });
        } else {
          setStatus(text.queenDash);
        }
        root.classList.add("rtb-wave");
        schedule(() => root.classList.remove("rtb-wave"), rules.effects.hitFlashMilliseconds * 2);
      } else if (attack.type === "combo") {
        if (distance <= attack.range && state.player.dashMilliseconds <= 0) {
          attackState.hitsLeft = attack.hits;
          attackState.nextHitMilliseconds = attackState.elapsed;
          setStatus(formatted(text.queenCombo, { hits: attack.hits }));
        } else {
          state.queen.attack = null;
        }
      } else if (attack.type === "melee") {
        if (distance <= attack.range && state.player.dashMilliseconds <= 0) hurtPlayer(attack.damage, attack);
        else setStatus(text.queenDash);
      }
      if (attack.type !== "combo") {
        state.queen.attack = null;
        state.queen.attackCooldownMilliseconds = attackState.cooldownMilliseconds;
      }
    }

    function startQueenAttack(attack) {
      state.queen.attack = {
        move: attack,
        elapsed: 0,
        targetX: state.player.x,
        hitsLeft: 0,
        nextHitMilliseconds: 0,
        cooldownMilliseconds: attack.cooldownMilliseconds / phaseForQueen().speedMultiplier,
      };
      state.queen.attackCooldownMilliseconds = state.queen.attack.cooldownMilliseconds;
      if (attack.type === "spikes") {
        const lane = query(".rtb-danger-lane");
        lane.style.left = `${state.player.x - attack.laneHalfWidth}px`;
        lane.style.width = `${attack.laneHalfWidth * 2}px`;
      }
      setStatus(formatted(text.warning, { attack: attack.name }));
    }

    function queenAi(deltaMilliseconds) {
      const queen = state.queen;
      queen.blockingMilliseconds = Math.max(0, queen.blockingMilliseconds - deltaMilliseconds);
      queen.reactionBlockCooldownMilliseconds = Math.max(0, queen.reactionBlockCooldownMilliseconds - deltaMilliseconds);
      queen.attackCooldownMilliseconds = Math.max(0, queen.attackCooldownMilliseconds - deltaMilliseconds);
      queen.decisionMilliseconds -= deltaMilliseconds;
      queen.dashMilliseconds = Math.max(0, queen.dashMilliseconds - deltaMilliseconds);

      if (state.player.attack && !state.player.attack.hit && queen.reactionBlockCooldownMilliseconds <= 0
        && state.player.attack.elapsed <= rules.queenAI.reactWindowMilliseconds) {
        const repeatedMove = state.player.attack.readByQueen;
        if (repeatedMove || state.player.attack.move.damage >= 14) {
          queen.blockingMilliseconds = rules.queenAI.blockDurationMilliseconds;
          queen.reactionBlockCooldownMilliseconds = rules.queenAI.reactionBlockCooldownMilliseconds;
          if (!repeatedMove) setStatus(text.queenGuard);
        }
      }
      if (queen.attack || queen.decisionMilliseconds > 0) return;

      const distance = Math.abs(state.player.x - queen.x);
      const directionToPlayer = Math.sign(state.player.x - queen.x) || -1;
      const phase = phaseForQueen();
      if (distance > rules.queenAI.approachDistance) {
        queen.x += directionToPlayer * rules.queenAI.moveSpeed * phase.speedMultiplier * deltaMilliseconds / 1000;
      } else if (distance < rules.queenAI.retreatDistance
        && state.player.attack
        && state.player.attack.move.damage >= 22
        && queen.dashMilliseconds <= 0) {
        queen.x = clamp(
          queen.x - directionToPlayer * rules.queenAI.dashDistance,
          rules.arena.edgePadding,
          measureArena().width - rules.arena.edgePadding
        );
        queen.dashMilliseconds = rules.queenAI.dashDurationMilliseconds;
        queen.dashDirection = -directionToPlayer;
        setStatus(text.queenDash);
      }

      if (queen.attackCooldownMilliseconds > 0) {
        queen.decisionMilliseconds = rules.queenAI.decisionMilliseconds;
        return;
      }
      const preferredTypes = distance > rules.queenAI.approachDistance
        ? ["projectile", "spikes", "wave"]
        : ["melee", "combo", "teleport", "wave"];
      const preferredAttacks = phase.attacks.filter((candidate) => preferredTypes.includes(candidate.type));
      const availableAttacks = (preferredAttacks.length ? preferredAttacks : phase.attacks)
        .filter((candidate) => candidate.id !== queen.lastAttackId);
      const attackSequence = availableAttacks.length ? availableAttacks : phase.attacks;
      const attack = attackSequence[queen.nextAttackIndex % attackSequence.length];
      queen.nextAttackIndex += 1;
      queen.lastAttackId = attack.id;
      queen.decisionMilliseconds = rules.queenAI.decisionMilliseconds / phase.speedMultiplier;
      startQueenAttack(attack);
    }

    function updatePlayer(deltaSeconds, deltaMilliseconds) {
      const player = state.player;
      player.dashCooldownMilliseconds = Math.max(0, player.dashCooldownMilliseconds - deltaMilliseconds);
      player.dashMilliseconds = Math.max(0, player.dashMilliseconds - deltaMilliseconds);
      player.invulnerableMilliseconds = Math.max(0, player.invulnerableMilliseconds - deltaMilliseconds);
      const manualDirection = Number(state.pressed.has("d")) - Number(state.pressed.has("a"));
      if (manualDirection) player.targetX = null;
      let direction = manualDirection || (player.targetX === null ? 0 : Math.sign(player.targetX - player.x));
      if (direction) player.facing = direction;
      if (player.dashMilliseconds > 0) {
        const dashBonus = skill("skill-javascript")?.speedMultiplier || 1;
        player.x += player.dashDirection * rules.player.dashSpeed * dashBonus * deltaSeconds;
      } else if (direction) {
        const airMultiplier = player.grounded ? 1 : rules.player.airControlMultiplier;
        player.x += direction * rules.player.moveSpeed * airMultiplier * deltaSeconds;
      }
      if (player.targetX !== null
        && ((direction > 0 && player.x >= player.targetX) || (direction < 0 && player.x <= player.targetX) || direction === 0)) {
        player.x = player.targetX;
        player.targetX = null;
      }
      player.velocityY -= rules.player.gravity * deltaSeconds;
      player.y += player.velocityY * deltaSeconds;
      if (player.y <= 0) {
        player.y = 0;
        player.velocityY = 0;
        player.grounded = true;
      } else {
        player.grounded = false;
      }
      const width = measureArena().width;
      player.x = clamp(player.x, rules.arena.edgePadding, width - rules.arena.edgePadding);
    }

    function updatePlayerAttack(deltaMilliseconds) {
      const attackState = state.player.attack;
      if (!attackState) return;
      const move = attackState.move;
      attackState.elapsed += deltaMilliseconds;
      if (!attackState.hit && attackState.elapsed >= move.windupMilliseconds) {
        attackState.hit = true;
        if (move.type === "projectile") launchPlayerProjectile(move, attackState);
        else damageQueen(move);
      }
      if (attackState.elapsed >= move.windupMilliseconds + move.activeMilliseconds + move.recoveryMilliseconds) {
        state.player.attack = null;
      }
    }

    function updateQueenAttack(deltaMilliseconds) {
      const attackState = state.queen.attack;
      if (!attackState) return;
      const attack = attackState.move;
      attackState.elapsed += deltaMilliseconds;
      if (attack.type === "combo" && attackState.hitsLeft > 0
        && attackState.elapsed >= attackState.nextHitMilliseconds) {
        hurtPlayer(attack.damage, attack);
        attackState.hitsLeft -= 1;
        attackState.nextHitMilliseconds += attack.hitIntervalMilliseconds;
        if (attackState.hitsLeft <= 0) {
          state.queen.attack = null;
          return;
        }
      } else if (attackState.elapsed >= attack.windupMilliseconds && attackState.hitsLeft === 0) {
        finishQueenAttack();
      }
    }

    function updateProjectiles(deltaSeconds, deltaMilliseconds) {
      const width = measureArena().width;
      state.projectiles = state.projectiles.filter((projectile) => {
        projectile.x += projectile.direction * projectile.speed * deltaSeconds;
        projectile.age += deltaMilliseconds;
        projectile.element.style.left = `${projectile.x}px`;
        projectile.element.style.bottom = `${projectile.y}px`;
        const playerProjectile = projectile.owner === "player";
        const target = playerProjectile ? state.queen : state.player;
        const targetHalfWidth = playerProjectile ? rules.arena.queenHalfWidth : rules.arena.playerHalfWidth;
        const withinReach = Math.abs(projectile.x - target.x)
          <= targetHalfWidth + projectile.radius;
        if (withinReach) {
          if (playerProjectile) {
            damageQueen(projectile.move, true, projectile.readByQueen);
          } else if (state.player.dashMilliseconds <= 0 && state.player.y < rules.queenAI.projectileRadius * 2) {
            hurtPlayer(projectile.damage, { name: projectile.name });
          } else {
            setStatus(text.queenDash);
          }
          projectile.element.remove();
          return false;
        }
        if (projectile.age >= rules.queenAI.projectileLifeMilliseconds
          || projectile.x < 0 || projectile.x > width) {
          projectile.element.remove();
          return false;
        }
        return true;
      });
    }

    function openDiamondQuestion() {
      const pool = data.bossBattle.questions || [];
      if (state.phase !== "fight" || !pool.length) return;
      const question = pool[Math.floor(Math.random() * pool.length)];
      state.currentQuestion = question;
      state.phase = "resource-question";
      state.pressed.clear();
      query(".rtb-diamond-question-prompt").textContent = question.prompt;
      query(".rtb-diamond-question-feedback").textContent = "";
      const choices = [...question.options];
      for (let index = choices.length - 1; index > 0; index -= 1) {
        const swap = Math.floor(Math.random() * (index + 1));
        [choices[index], choices[swap]] = [choices[swap], choices[index]];
      }
      const optionList = query(".rtb-diamond-question-options");
      optionList.replaceChildren();
      choices.forEach((choice) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "rtb-question-choice";
        button.textContent = choice;
        button.addEventListener("click", () => {
          if (state.phase !== "resource-question" || state.currentQuestion !== question) return;
          optionList.querySelectorAll("button").forEach((item) => { item.disabled = true; });
          if (choice === question.answer) {
            state.diamonds += text.diamondReward;
            query(".rtb-diamond-question-feedback").textContent = formatted(text.diamondQuestionCorrect, { diamonds: text.diamondReward });
            query(".rtb-diamond-question").hidden = true;
            state.currentQuestion = null;
            state.phase = "fight";
            setStatus(formatted(text.diamondQuestionCorrect, { diamonds: text.diamondReward }));
            renderUi();
          } else {
            query(".rtb-diamond-question-feedback").textContent = text.diamondQuestionWrong;
            schedule(() => {
              state.queenWins = rules.winsToMatch;
              showMatchResult("queen");
            }, 700);
          }
        });
        optionList.append(button);
      });
      query(".rtb-diamond-question").hidden = false;
      setStatus(text.diamondQuestionTitle);
      renderUi();
      optionList.querySelector("button")?.focus();
    }

    function maybeAskForDiamonds() {
      if (state.phase !== "fight" || state.player.attack || state.queen.attack || state.projectiles.length) return;
      if (state.diamonds > 0) return;
      openDiamondQuestion();
    }

    function step(deltaMilliseconds) {
      if (state.phaseNoticeMilliseconds > 0) {
        state.phaseNoticeMilliseconds = Math.max(0, state.phaseNoticeMilliseconds - deltaMilliseconds);
      }
      if (state.comboMilliseconds > 0) {
        state.comboMilliseconds = Math.max(0, state.comboMilliseconds - deltaMilliseconds);
        if (state.comboMilliseconds === 0) state.comboHits = 0;
      }
      if (state.phase === "intro" || state.phase === "between" || state.phase === "ko") {
        state.phaseClockMilliseconds -= deltaMilliseconds;
        if (state.phaseClockMilliseconds <= 0) {
          if (state.phase === "intro") {
            state.phase = "fight";
            setBanner("", false);
            setStatus(text.fight);
          } else if (state.phase === "between") {
            startRound();
          } else {
            advanceRound();
          }
        }
        renderUi();
        return;
      }
      if (state.phase !== "fight") return;

      state.timerMilliseconds = Math.max(0, state.timerMilliseconds - deltaMilliseconds);
      if (state.timerMilliseconds <= 0) {
        finishRound(state.playerHp > state.queenHp ? "player" : "queen", false);
        return;
      }
      if (state.hitStopMilliseconds > 0) {
        state.hitStopMilliseconds = Math.max(0, state.hitStopMilliseconds - deltaMilliseconds);
        renderUi();
        return;
      }
      const scaledMilliseconds = deltaMilliseconds;
      const scaledSeconds = scaledMilliseconds / 1000;
      updatePlayer(scaledSeconds, scaledMilliseconds);
      queenAi(scaledMilliseconds);
      updatePlayerAttack(scaledMilliseconds);
      updateQueenAttack(scaledMilliseconds);
      updateProjectiles(scaledSeconds, scaledMilliseconds);
      maybeAskForDiamonds();
      if (state.phase === "fight") renderUi();
    }

    function tick(timestamp) {
      if (state.ended) return;
      const elapsed = lastFrameAt ? Math.min(timestamp - lastFrameAt, 50) : 0;
      lastFrameAt = timestamp;
      step(elapsed);
      frame = window.requestAnimationFrame(tick);
    }

    function beginLoop() {
      if (frame) window.cancelAnimationFrame(frame);
      lastFrameAt = 0;
      frame = window.requestAnimationFrame(tick);
    }

    function handleActionKey(key) {
      if (key === "w") jump();
      else if (key === "shift") startDash(Math.sign(state.player.x - state.queen.x) || -1);
      else if (key === "z") {
        const specialInput = (state.pressed.has("d") || state.pressed.has("ArrowRight"))
          && (state.pressed.has("ArrowDown") || state.pressed.has("s"));
        useMove(specialInput ? "special" : "punch");
      } else if (key === "x") useMove("kick");
      else if (key === "c") useMove("light");
      else if (key === "v") useMove("super");
    }

    function normalizeKey(key) {
      return key.length === 1 ? key.toLowerCase() : key;
    }

    function handleKeyDown(event) {
      const key = normalizeKey(event.key);
      if (state.phase === "practice" && (event.key === "Enter" || event.key === " " || event.code === "Space")) {
        if (event.target.closest?.(".rtb-skip")) return;
        event.preventDefault();
        beginMatch();
        return;
      }
      const supported = ["a", "d", "w", "s", "shift", "z", "x", "c", "v", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"];
      if (!supported.includes(key)) return;
      event.preventDefault();
      root.focus({ preventScroll: true });
      if (event.repeat) return;
      state.pressed.add(key);
      if (key === "a" || key === "d") directionPressed(key);
      if (["w", "shift", "z", "x", "c", "v"].includes(key)) handleActionKey(key);
      renderUi();
    }

    function handleKeyUp(event) {
      state.pressed.delete(normalizeKey(event.key));
      renderUi();
    }

    function clearHeldKeys() {
      state.pressed.clear();
      renderUi();
    }

    function handleTouchHoldStart(event) {
      const button = event.currentTarget;
      const key = button.dataset.hold;
      event.preventDefault();
      button.setPointerCapture?.(event.pointerId);
      if (key === "w") {
        jump();
        return;
      }
      if (key === "shift") {
        startDash(Math.sign(state.player.x - state.queen.x) || -1);
        return;
      }
      state.pressed.add(key);
      if (key === "a" || key === "d") directionPressed(key);
      renderUi();
    }

    function handleTouchHoldEnd(event) {
      const button = event.currentTarget;
      const key = button.dataset.hold;
      if (key !== "w") state.pressed.delete(key);
      renderUi();
    }

    function destroy() {
      if (state.ended) return;
      state.ended = true;
      if (frame) window.cancelAnimationFrame(frame);
      arenaResizeObserver?.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
      root.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", clearHeldKeys);
      root.remove();
    }

    const startButton = query(".rtb-start");
    startButton.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || state.phase !== "practice") return;
      event.preventDefault();
      beginMatch();
    });
    startButton.addEventListener("click", beginMatch);
    query(".rtb-skip").addEventListener("click", () => {
      const cvUrl = new URL(data.gameProgress.cv.href, document.baseURI).href;
      window.open(cvUrl, "_blank", "noopener,noreferrer");
    });
    query(".rtb-retry").addEventListener("click", restartMatch);
    query(".rtb-return").addEventListener("click", onReturn);
    queryAll(".rtb-touch-key").forEach((button) => {
      button.addEventListener("pointerdown", handleTouchHoldStart);
      button.addEventListener("pointerup", handleTouchHoldEnd);
      button.addEventListener("pointercancel", handleTouchHoldEnd);
      button.addEventListener("lostpointercapture", handleTouchHoldEnd);
    });
    arena.addEventListener("pointerdown", moveToArenaPoint);
    root.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", clearHeldKeys);
    root.addEventListener("pointerdown", (event) => {
      if (event.target === root) root.focus({ preventScroll: true });
    });

    setFighterPositions();
    if (arenaResizeObserver) arenaResizeObserver.observe(arena);
    else {
      window.requestAnimationFrame(() => {
        if (state.ended) return;
        setFighterPositions();
        renderUi();
      });
    }
    beginLoop();
    startButton.focus();

    return {
      element: root,
      state,
      destroy,
    };
  }

  window.BattleGame = { start };
})();
