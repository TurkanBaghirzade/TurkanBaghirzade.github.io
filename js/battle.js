/* Isolated, deterministic battle state machine for the Ice Queen encounter. */
(() => {
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function start({ stage, data, diamonds, unlockedSkills = [], unlockedCombos = [], onReturn, onWin }) {
    const rules = data.bossBattle;
    const text = rules.ui;
    const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timers = new Set();
    const startingDiamonds = Math.max(0, Number(diamonds) || 0);
    const state = {
      phase: "difficulty",
      difficulty: null,
      playerHp: rules.playerHp,
      queenHp: rules.queenHp,
      queenPhaseId: rules.phases[0].id,
      diamonds: startingDiamonds,
      starEnergy: 0,
      formTurns: 0,
      usedSkills: [],
      revivesUsed: 0,
      playerFrozen: false,
      queenFrozen: false,
      shieldCharges: 0,
      wardDamage: 0,
      lastPowerId: null,
      processing: true,
      questionOpen: false,
      dodgeLane: null,
      turn: 0,
      ended: false,
      challenge: null,
    };

    const root = document.createElement("section");
    root.className = "boss-battle-layer battle-engine";
    root.setAttribute("aria-label", text.battleLabel);
    root.tabIndex = -1;
    root.style.setProperty("--battle-phase-change-duration", `${rules.animations.phaseChangeMilliseconds}ms`);
    root.innerHTML = `
      <header class="battle-topbar">
        <div class="fighter-hud hero-hud">
          <div class="battle-hp-label"><span class="battle-fighter-name"></span><strong data-player-hp></strong></div>
          <div class="battle-hp-bar"><span class="battle-hp-fill battle-hero-hp"></span></div>
          <div class="battle-resource-line"><span class="battle-status-effects" aria-live="polite"></span><span class="battle-diamond-chip">💎 <b data-diamonds></b></span></div>
        </div>
        <div class="battle-round"><span class="battle-round-label"></span><strong class="battle-phase-label"></strong></div>
        <div class="fighter-hud queen-hud">
          <div class="battle-hp-label"><span class="battle-queen-name"></span><strong data-queen-hp></strong></div>
          <div class="battle-hp-bar battle-queen-bar"><span class="battle-hp-fill battle-queen-hp"></span></div>
          <div class="battle-queen-status" aria-live="polite"></div>
        </div>
      </header>
      <div class="battle-arena">
        <article class="battle-character-card battle-hero-card">
          <div class="battle-fairy"><span class="battle-light-aura"></span><img src="assets/golden-sun-fairy-transparent.png" alt=""></div>
          <h3 class="battle-hero-caption"></h3>
        </article>
        <div class="battle-versus" aria-hidden="true">✦</div>
        <article class="battle-character-card battle-queen-card">
          <div class="ice-queen queen-pose-idle" role="img"></div>
          <h3 class="battle-queen-caption"></h3>
        </article>
      </div>
      <section class="battle-dodge-warning" aria-live="assertive" hidden>
        <p class="battle-warning-message"></p>
        <div class="battle-dodge-lanes">
          <button type="button" class="battle-dodge" data-lane="left"></button>
          <button type="button" class="battle-dodge" data-lane="right"></button>
        </div>
      </section>
      <div class="battle-phase-change" aria-live="assertive"></div>
      <div class="battle-intro" aria-hidden="true"><span class="battle-intro-title"></span><strong class="battle-fight-word"></strong></div>
      <p class="battle-status" aria-live="polite"></p>
      <section class="battle-starlight">
        <div class="battle-star-label"><span class="battle-star-title"></span><strong class="battle-star-count"></strong></div>
        <div class="battle-star-bar"><span class="battle-star-fill"></span></div>
        <p class="battle-form-copy"></p>
        <button type="button" class="battle-form-button"></button>
      </section>
      <section class="battle-power-menu"><h3 class="battle-power-title"></h3><div class="battle-power-list"></div></section>
      <section class="battle-skill-menu"><h3 class="battle-skill-title"></h3><div class="battle-skill-list"></div></section>
      <section class="battle-combo-menu"><h3 class="battle-combo-title"></h3><ul class="battle-combo-list"></ul><p class="battle-combo-empty"></p></section>
      <button type="button" class="battle-energy-challenge-trigger" hidden></button>
      <section class="battle-difficulty-overlay" role="dialog" aria-modal="true" aria-labelledby="battle-difficulty-title">
        <h2 id="battle-difficulty-title"></h2><p class="battle-difficulty-help"></p><div class="battle-difficulty-options"></div>
      </section>
      <section class="battle-energy-challenge" role="dialog" aria-modal="true" aria-labelledby="battle-energy-title" hidden>
        <p class="battle-question-kicker"></p><h2 id="battle-energy-title"></h2><p class="battle-energy-intro"></p>
        <div class="battle-energy-star" aria-hidden="true">✦</div><p class="battle-energy-status" role="status" aria-live="polite"></p>
        <button type="button" class="battle-energy-start"></button><button type="button" class="battle-energy-tap" disabled></button>
        <button type="button" class="battle-energy-retry" hidden></button><button type="button" class="battle-energy-close"></button>
      </section>
      <section class="revive-question" role="dialog" aria-modal="true" aria-labelledby="revive-question-title" hidden>
        <p class="battle-question-kicker revive-question-kicker"></p><h2 id="revive-question-title"></h2><div class="revive-options"></div><p class="revive-feedback" aria-live="polite"></p>
      </section>
      <section class="battle-result" role="dialog" aria-modal="true" aria-labelledby="battle-result-title" hidden>
        <p class="battle-question-kicker battle-result-kicker"></p><h2 id="battle-result-title"></h2><p class="battle-result-copy"></p>
        <div class="battle-result-actions"><button type="button" class="battle-retry"></button><button type="button" class="battle-return"></button></div>
      </section>`;
    stage.append(root);

    const query = (selector) => root.querySelector(selector);
    const schedule = (callback, delay) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        if (!state.ended) callback();
      }, motionReduced.matches ? 0 : delay);
      timers.add(timer);
      return timer;
    };
    const clearTimers = () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
    const phaseForHp = () => {
      return rules.phases.find((phase) => state.queenHp >= phase.minQueenHp && state.queenHp <= phase.maxQueenHp) || rules.phases[0];
    };
    const currentCost = (power) => Math.max(rules.minimumPowerCost, power.cost - (state.formTurns > 0 ? rules.starlight.costReduction : 0));
    const activeCombos = () => rules.combos.filter((combo) => unlockedCombos.includes(combo.id));
    const phaseName = (phase) => phase && text.phase
      .replace("{phase}", String(phase.id))
      .replace("{name}", phase.name);

    query(".battle-fighter-name").textContent = text.you;
    query(".battle-queen-name").textContent = text.queen;
    query(".battle-hero-caption").textContent = text.you;
    query(".battle-queen-caption").textContent = text.queen;
    query(".battle-fairy img").alt = text.you;
    query(".ice-queen").setAttribute("aria-label", text.queen);
    query(".battle-round-label").textContent = text.round;
    query(".battle-intro-title").textContent = text.intro;
    query(".battle-fight-word").textContent = text.fight;
    query(".battle-star-title").textContent = text.starlightLabel;
    query(".battle-power-title").textContent = text.powers;
    query(".battle-skill-title").textContent = text.abilities;
    query(".battle-combo-title").textContent = text.combos;
    query(".battle-combo-empty").textContent = text.noCombos;
    query(".battle-difficulty-overlay h2").textContent = text.difficultyTitle;
    query(".battle-difficulty-help").textContent = text.difficultyHelp;
    query(".revive-question .revive-question-kicker").textContent = text.reviveKicker;
    query(".battle-result-kicker").textContent = text.resultKicker;
    query(".battle-energy-challenge .battle-question-kicker").textContent = text.challengeTitle;
    query(".battle-energy-challenge h2").textContent = text.challengeTitle;
    query(".battle-energy-intro").textContent = text.challengeIntro;
    query(".battle-energy-start").textContent = text.challengeStart;
    query(".battle-energy-tap").textContent = text.challengeTap;
    query(".battle-energy-retry").textContent = text.challengeRetry;
    query(".battle-energy-close").textContent = text.challengeClose;
    query(".battle-energy-challenge-trigger").textContent = text.noEnergy;
    query(".battle-form-copy").textContent = text.formDescription;
    query(".battle-form-button").textContent = text.formActivate;
    query(".battle-return").textContent = text.return;
    query(".battle-retry").textContent = text.retry;
    queryAll(".battle-dodge").forEach((button) => {
      button.textContent = button.dataset.lane === "left" ? text.dodgeLeft : text.dodgeRight;
    });

    const powers = rules.attacks;
    const powerList = query(".battle-power-list");
    powers.forEach((power) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "battle-power";
      button.dataset.power = power.id;
      const name = document.createElement("span");
      name.className = "battle-power-name";
      name.textContent = power.name;
      const description = document.createElement("span");
      description.className = "battle-power-description";
      description.textContent = `${power.damage} ${text.damage}`;
      const cost = document.createElement("strong");
      cost.className = "battle-power-cost";
      button.append(name, description, cost);
      button.addEventListener("click", () => usePower(power));
      powerList.append(button);
    });

    const abilityList = query(".battle-skill-list");
    const abilities = rules.skills.filter((skill) => unlockedSkills.includes(skill.id));
    abilities.forEach((skill) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "battle-skill";
      button.dataset.skill = skill.id;
      const name = document.createElement("strong");
      name.className = "battle-skill-name";
      name.textContent = skill.name;
      const description = document.createElement("span");
      description.className = "battle-skill-description";
      description.textContent = skill.description;
      const cost = document.createElement("span");
      cost.className = "battle-skill-cost";
      button.append(name, description, cost);
      button.addEventListener("click", () => useSkill(skill));
      abilityList.append(button);
    });

    const difficultyList = query(".battle-difficulty-options");
    rules.difficulty.forEach((difficulty) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "battle-difficulty-choice";
      const label = document.createElement("strong");
      label.textContent = difficulty.label;
      const description = document.createElement("span");
      description.textContent = difficulty.description;
      button.append(label, description);
      button.addEventListener("click", () => beginFight(difficulty));
      difficultyList.append(button);
    });

    query(".battle-return").addEventListener("click", onReturn);
    query(".battle-retry").addEventListener("click", resetBattle);
    query(".battle-form-button").addEventListener("click", activateForm);
    query(".battle-energy-challenge-trigger").addEventListener("click", openEnergyChallenge);
    query(".battle-energy-start").addEventListener("click", startEnergyChallenge);
    query(".battle-energy-retry").addEventListener("click", startEnergyChallenge);
    query(".battle-energy-close").addEventListener("click", closeEnergyChallenge);
    queryAll(".battle-dodge").forEach((button) => button.addEventListener("click", () => chooseDodge(button.dataset.lane)));
    root.addEventListener("keydown", handleBattleKeydown);
    root.addEventListener("pointerdown", handleBattlePointer);
    root.querySelectorAll(".battle-result, .revive-question, .battle-difficulty-overlay, .battle-energy-challenge")
      .forEach((panel) => panel.addEventListener("click", (event) => {
        if (event.target === panel && panel === query(".battle-energy-challenge")) closeEnergyChallenge();
      }));

    function queryAll(selector) {
      return root.querySelectorAll(selector);
    }

    function updateCombos() {
      const list = query(".battle-combo-list");
      list.replaceChildren();
      activeCombos().forEach((combo) => {
        const item = document.createElement("li");
        const name = document.createElement("strong");
        name.textContent = combo.name;
        const sequence = document.createElement("span");
        sequence.textContent = combo.sequence.map((id) => powers.find((power) => power.id === id)?.name || id).join(" → ");
        item.append(name, sequence);
        list.append(item);
      });
      query(".battle-combo-empty").hidden = list.childElementCount > 0;
    }

    function update() {
      const phase = rules.phases.find((entry) => entry.id === state.queenPhaseId) || phaseForHp();
      query("[data-player-hp]").textContent = `${state.playerHp} / ${rules.playerHp}`;
      query("[data-queen-hp]").textContent = `${state.queenHp} / ${rules.queenHp}`;
      query(".battle-hero-hp").style.width = `${(state.playerHp / rules.playerHp) * 100}%`;
      query(".battle-queen-hp").style.width = `${(state.queenHp / rules.queenHp) * 100}%`;
      query("[data-diamonds]").textContent = String(state.diamonds);
      query(".battle-phase-label").textContent = phaseName(phase);
      query(".battle-queen-card").classList.toggle("queen-frozen", state.queenFrozen);
      root.classList.toggle("queen-phase-three", state.queenPhaseId === rules.phases[rules.phases.length - 1].id);
      const statusEffects = [];
      if (state.playerFrozen) statusEffects.push(text.freezeStatus);
      if (state.shieldCharges > 0) statusEffects.push(text.shieldReady);
      if (state.wardDamage > 0) statusEffects.push(text.wardReady.replace("{damage}", String(state.wardDamage)));
      query(".battle-status-effects").textContent = statusEffects.join(" ");
      query(".battle-queen-status").textContent = state.queenFrozen ? text.queenFrozen : "";
      query(".battle-star-count").textContent = state.formTurns > 0
        ? text.formActive.replace("{turns}", String(state.formTurns))
        : `${state.starEnergy} / ${rules.starlight.threshold}`;
      query(".battle-star-fill").style.width = `${Math.min(100, (state.starEnergy / rules.starlight.threshold) * 100)}%`;
      query(".battle-form-button").hidden = state.formTurns > 0 || state.starEnergy < rules.starlight.threshold;
      query(".battle-form-button").disabled = state.phase !== "player" || state.processing || state.ended;
      queryAll(".battle-power").forEach((button) => {
        const power = powers.find((entry) => entry.id === button.dataset.power);
        const cost = currentCost(power);
        button.querySelector(".battle-power-cost").textContent = `💎 ${cost}`;
        button.disabled = state.phase !== "player" || state.processing || state.questionOpen || state.ended || state.diamonds < cost;
        button.classList.toggle("is-unaffordable", state.diamonds < cost);
        button.classList.toggle("is-combo-ready", activeCombos().some((combo) => combo.sequence[0] === state.lastPowerId && combo.sequence[1] === power.id));
      });
      queryAll(".battle-skill").forEach((button) => {
        const skill = rules.skills.find((entry) => entry.id === button.dataset.skill);
        button.querySelector(".battle-skill-cost").textContent = `💎 ${skill.cost}`;
        const used = state.usedSkills.includes(skill.id);
        button.disabled = state.phase !== "player" || state.processing || state.questionOpen || state.ended || used || state.diamonds < skill.cost;
        button.classList.toggle("is-used", used);
        button.classList.toggle("is-unaffordable", state.diamonds < skill.cost);
      });
      const noPowerAffordable = powers.every((power) => state.diamonds < currentCost(power));
      const challengeButton = query(".battle-energy-challenge-trigger");
      challengeButton.hidden = !noPowerAffordable || state.phase !== "player" || state.ended;
      challengeButton.disabled = state.processing || state.questionOpen;
      query(".battle-dodge-warning").hidden = state.phase !== "dodge" || state.ended;
      queryAll(".battle-dodge").forEach((button) => {
        button.disabled = state.phase !== "dodge" || state.processing || state.dodgeLane !== null;
        button.classList.toggle("is-selected", button.dataset.lane === state.dodgeLane);
      });
      updateCombos();
    }

    function playParticles(kind, target) {
      root.classList.remove("battle-shake", "particles-sun", "particles-ice", "particles-dodge", "particles-combo");
      void root.offsetWidth;
      root.classList.add("battle-shake", `particles-${kind}`);
      if (target) target.classList.add("is-hit");
      schedule(() => {
        root.classList.remove("battle-shake", `particles-${kind}`);
        if (target) target.classList.remove("is-hit");
      }, rules.animations.particleMilliseconds);
    }

    function showDamage(target, amount, kind) {
      const card = target === "player" ? query(".battle-hero-card") : query(".battle-queen-card");
      const marker = document.createElement("span");
      marker.className = `battle-damage-number damage-${kind}`;
      marker.textContent = `-${amount}`;
      card.append(marker);
      schedule(() => marker.remove(), rules.animations.damageNumberMilliseconds);
    }

    function end(result) {
      if (state.ended) return;
      state.ended = true;
      state.phase = result;
      state.processing = true;
      clearTimers();
      query(".battle-energy-challenge").hidden = true;
      query(".revive-question").hidden = true;
      query(".battle-dodge-warning").hidden = true;
      root.classList.toggle("battle-ko", result === "lose");
      root.classList.toggle("battle-victory", result === "win");
      query(".battle-result").hidden = false;
      query("#battle-result-title").textContent = result === "win" ? text.win : text.lose;
      query(".battle-result-copy").textContent = result === "win" ? text.winCopy : text.loseCopy;
      query(".battle-retry").hidden = result === "win";
      update();
      query(".battle-return").focus();
      if (result === "win") onWin?.();
    }

    function beginFight(difficulty) {
      if (state.phase !== "difficulty" || state.ended) return;
      state.difficulty = difficulty;
      state.phase = "player";
      state.processing = true;
      query(".battle-difficulty-overlay").hidden = true;
      root.focus();
      query(".battle-intro").classList.add("is-visible");
      update();
      schedule(() => {
        query(".battle-intro").classList.remove("is-visible");
        state.processing = false;
        query(".battle-status").textContent = text.choose;
        update();
      }, rules.introMilliseconds);
    }

    function transitionPhase(previousId) {
      const phases = rules.phases
        .filter((phase) => phase.id > previousId && state.queenHp <= phase.maxQueenHp)
        .sort((first, second) => first.id - second.id);
      if (!phases.length) return 0;
      const showPhase = (index) => {
        const phase = phases[index];
        state.queenPhaseId = phase.id;
        root.classList.add("phase-shift");
        query(".battle-phase-change").textContent = text.phaseChange.replace("{phase}", String(phase.id));
        query(".battle-phase-change").classList.add("is-visible");
        playParticles("ice");
        update();
        schedule(() => {
          query(".battle-phase-change").classList.remove("is-visible");
          if (index + 1 < phases.length) showPhase(index + 1);
          else root.classList.remove("phase-shift");
        }, rules.animations.phaseChangeMilliseconds);
      };
      showPhase(0);
      return phases.length * rules.animations.phaseChangeMilliseconds;
    }

    function addStarlight(amount) {
      state.starEnergy = clamp(state.starEnergy + amount, 0, rules.starlight.threshold);
    }

    function consumeFormTurn() {
      if (state.formTurns <= 0) return;
      state.formTurns -= 1;
      if (state.formTurns === 0) {
        root.classList.remove("starlight-form");
        query(".battle-status").textContent = text.formEnded;
      }
    }

    function applyPlayerDamage(amount) {
      const applied = Math.min(state.playerHp, Math.max(0, amount));
      state.playerHp = clamp(state.playerHp - applied, 0, rules.playerHp);
      if (applied > 0) showDamage("player", applied, "ice");
      return applied;
    }

    function openReviveQuestion() {
      if (state.revivesUsed >= rules.reviveCount || state.playerHp > rules.reviveThreshold) return false;
      state.revivesUsed += 1;
      state.questionOpen = true;
      state.processing = true;
      state.phase = "question";
      const question = rules.questions[Math.floor(Math.random() * rules.questions.length)];
      const correctOptions = question.options.filter((option) => option === question.answer);
      if (correctOptions.length !== 1 || question.options.length !== 4) {
        throw new Error(`Revive question "${question.prompt}" must provide four choices and exactly one correct answer.`);
      }
      const panel = query(".revive-question");
      query("#revive-question-title").textContent = question.prompt;
      query(".revive-feedback").textContent = "";
      const options = query(".revive-options");
      options.replaceChildren();
      [...question.options].sort(() => Math.random() - 0.5).forEach((answer) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "revive-option";
        button.textContent = answer;
        button.addEventListener("click", () => answerRevive(button, answer === question.answer));
        options.append(button);
      });
      query(".battle-status").textContent = text.questionStatus
        .replace("{hp}", String(state.playerHp))
        .replace("{heal}", String(rules.reviveAmount));
      panel.hidden = false;
      state.processing = false;
      update();
      options.querySelector("button")?.focus();
      return true;
    }

    function answerRevive(button, correct) {
      if (state.processing || !state.questionOpen || state.ended) return;
      state.processing = true;
      queryAll(".revive-option").forEach((option) => { option.disabled = true; });
      if (correct) {
        state.playerHp = clamp(state.playerHp + rules.reviveAmount, 0, rules.playerHp);
        query(".revive-feedback").textContent = text.answerCorrect.replace("{hp}", String(rules.reviveAmount));
        playParticles("sun", query(".battle-hero-card"));
      } else {
        query(".revive-feedback").textContent = text.answerWrong;
      }
      update();
      schedule(() => {
        query(".revive-question").hidden = true;
        state.questionOpen = false;
        if (state.playerHp <= 0) {
          end("lose");
          return;
        }
        state.phase = "player";
        state.processing = false;
        query(".battle-status").textContent = text.choose;
        update();
        button.blur();
      }, rules.animations.questionMilliseconds);
    }

    function startQueenTurn() {
      if (state.ended) return;
      state.phase = "enemy";
      state.processing = true;
      state.turn += 1;
      state.dodgeLane = null;
      const phase = phaseForHp();
      const attack = phase.attacks[Math.floor(Math.random() * phase.attacks.length)];
      const lane = Math.random() < rules.dodge.leftLaneProbability ? "left" : "right";
      const warning = query(".battle-dodge-warning");
      const dodgeText = text.warning.replace("{attack}", attack.name).replace("{lane}", lane);
      query(".battle-warning-message").textContent = dodgeText;
      queryAll(".battle-dodge").forEach((button) => {
        button.classList.remove("is-hazard");
        button.classList.toggle("is-hazard", button.dataset.lane === lane);
      });
      root.classList.remove("lane-left", "lane-right");
      root.classList.add(`lane-${lane}`);
      warning.hidden = false;
      state.phase = "dodge";
      state.processing = false;
      update();
      root.focus();
      const warningTime = Math.max(
        rules.dodge.minimumWarningMilliseconds,
        Math.round(state.difficulty.warningMilliseconds / phase.speedMultiplier)
      );
      schedule(() => resolveQueenAttack(attack, lane), warningTime);
    }

    function chooseDodge(lane) {
      if (state.phase !== "dodge" || state.processing || state.dodgeLane !== null || state.ended) return;
      state.dodgeLane = lane;
      query(".battle-status").textContent = text.dodgeChosen.replace("{lane}", lane);
      update();
    }

    function resolveQueenAttack(attack, lane) {
      if (state.ended || state.phase !== "dodge") return;
      state.processing = true;
      const warning = query(".battle-dodge-warning");
      warning.hidden = true;
      const hero = query(".battle-hero-card");
      const queen = query(".battle-queen-card");
      queen.classList.add("is-attacking", "queen-casting");
      schedule(() => {
        queen.classList.remove("is-attacking", "queen-casting");
        if (state.dodgeLane !== null && state.dodgeLane !== lane) {
          state.diamonds += rules.dodge.diamondBonus;
          addStarlight(rules.starlight.perDodge);
          query(".battle-status").textContent = text.dodgeSuccess.replace("{diamonds}", String(rules.dodge.diamondBonus));
          playParticles("dodge", hero);
          state.playerFrozen = false;
          update();
          schedule(() => {
            state.phase = "player";
            state.processing = false;
            query(".battle-status").textContent = text.choose;
            update();
          }, rules.animations.enemyRecoveryMilliseconds);
          return;
        }
        let damage = Math.round(attack.damage * state.difficulty.damageMultiplier * phaseForHp().damageMultiplier);
        const messages = [text.hitStatus.replace("{attack}", attack.name)];
        if (state.shieldCharges > 0) {
          state.shieldCharges -= 1;
          damage = 0;
          messages.push(text.shieldBreak);
        } else if (state.wardDamage > 0) {
          const softened = Math.min(state.wardDamage, damage);
          damage -= softened;
          state.wardDamage = 0;
          messages.push(text.wardReady.replace("{damage}", String(softened)));
        }
        if (state.playerFrozen && damage > 0) {
          damage += rules.frozenPlayer.extraDamage;
          state.playerFrozen = false;
          messages.push(text.frozenExtra);
        }
        if (damage > 0) {
          hero.classList.add("is-hit");
          playParticles("ice", hero);
          const applied = applyPlayerDamage(damage);
          messages[0] = text.hitStatus.replace("{attack}", attack.name).replace("{damage}", String(applied));
        }
        if (Math.random() < attack.freezeChance) {
          state.playerFrozen = true;
          messages.push(text.freezeStatus);
        }
        query(".battle-status").textContent = messages.join(" ");
        update();
        schedule(() => {
          hero.classList.remove("is-hit");
          if (openReviveQuestion()) return;
          if (state.playerHp <= 0) {
            end("lose");
            return;
          }
          state.phase = "player";
          state.processing = false;
          query(".battle-status").textContent = text.choose;
          update();
        }, rules.animations.enemyRecoveryMilliseconds);
      }, rules.animations.enemyStrikeMilliseconds);
    }

    function usePower(power) {
      const cost = currentCost(power);
      if (state.phase !== "player" || state.processing || state.questionOpen || state.ended || state.diamonds < cost) return;
      state.processing = true;
      state.diamonds -= cost;
      state.phase = "player-action";
      const previousPhase = phaseForHp().id;
      let damage = power.damage * (state.formTurns > 0 ? rules.starlight.damageMultiplier : 1);
      const messages = [text.powerUse.replace("{power}", power.name)];
      if (state.queenFrozen) {
        damage *= rules.weakness.frozenQueenMultiplier;
        state.queenFrozen = false;
        messages.push(text.melted);
      }
      let combo = activeCombos().find((item) => item.sequence[0] === state.lastPowerId && item.sequence[1] === power.id);
      if (combo) {
        const bonus = Math.round(combo.bonusDamage * (state.formTurns > 0 ? rules.starlight.damageMultiplier : 1));
        damage += bonus;
        messages.push(text.combo.replace("{name}", combo.name).replace("{damage}", String(bonus)));
        root.classList.add("combo-flash");
      }
      damage = Math.round(damage);
      const hero = query(".battle-hero-card");
      const queen = query(".battle-queen-card");
      hero.classList.add("is-attacking");
      query(".battle-status").textContent = messages.join(" ");
      update();
      schedule(() => {
        hero.classList.remove("is-attacking");
        queen.classList.add("is-hit");
        state.queenHp = clamp(state.queenHp - damage, 0, rules.queenHp);
        addStarlight(rules.starlight.perHit);
        showDamage("queen", damage, combo ? "combo" : "sun");
        playParticles(combo ? "combo" : "sun", queen);
        if (state.queenHp <= 0) {
          end("win");
          return;
        }
        const phaseChangeDelay = transitionPhase(previousPhase);
        if (power.effect === "freezeQueen") {
          state.queenFrozen = true;
          query(".battle-queen-status").textContent = text.queenFrozen;
        }
        state.lastPowerId = power.id;
        consumeFormTurn();
        query(".battle-status").textContent = [
          text.powerDamage.replace("{power}", power.name).replace("{damage}", String(damage)),
          ...messages.slice(1),
          ...(power.effect === "freezeQueen" ? [text.queenFrozen] : []),
        ].join(" ");
        update();
        schedule(() => {
          queen.classList.remove("is-hit");
          root.classList.remove("combo-flash");
          if (phaseChangeDelay) {
            schedule(startQueenTurn, phaseChangeDelay);
          } else {
            startQueenTurn();
          }
        }, rules.animations.playerRecoveryMilliseconds);
      }, rules.animations.playerStrikeMilliseconds);
    }

    function useSkill(skill) {
      if (state.phase !== "player" || state.processing || state.questionOpen || state.ended
        || state.usedSkills.includes(skill.id) || state.diamonds < skill.cost) return;
      state.processing = true;
      state.phase = "player-action";
      state.diamonds -= skill.cost;
      state.usedSkills.push(skill.id);
      state.lastPowerId = null;
      const previousPhase = phaseForHp().id;
      let damage = 0;
      let effectMessage = "";
      switch (skill.effect) {
        case "shield":
          state.shieldCharges += skill.amount;
          effectMessage = skill.effectCopy;
          break;
        case "heal":
          state.playerHp = clamp(state.playerHp + skill.amount, 0, rules.playerHp);
          effectMessage = skill.effectCopy.replace("{amount}", String(skill.amount));
          break;
        case "starlight":
          addStarlight(skill.amount);
          effectMessage = skill.effectCopy.replace("{amount}", String(skill.amount));
          break;
        case "melt":
          state.playerFrozen = false;
          state.diamonds += skill.amount;
          effectMessage = skill.effectCopy.replace("{amount}", String(skill.amount));
          break;
        case "damage":
          damage = Math.round(skill.amount * (state.formTurns > 0 ? rules.starlight.damageMultiplier : 1));
          state.queenHp = clamp(state.queenHp - damage, 0, rules.queenHp);
          addStarlight(rules.starlight.perHit);
          effectMessage = skill.effectCopy.replace("{amount}", String(damage));
          break;
        case "ward":
          state.wardDamage = skill.amount;
          effectMessage = skill.effectCopy.replace("{amount}", String(skill.amount));
          break;
        default:
          throw new Error(`Unknown battle skill effect "${skill.effect}".`);
      }
      const hero = query(".battle-hero-card");
      const queen = query(".battle-queen-card");
      if (damage > 0) {
        queen.classList.add("is-hit");
        showDamage("queen", damage, "sun");
        playParticles("sun", queen);
      }
      query(".battle-status").textContent = effectMessage;
      update();
      if (damage > 0 && state.queenHp <= 0) {
        end("win");
        return;
      }
      const phaseChangeDelay = transitionPhase(previousPhase);
      consumeFormTurn();
      schedule(() => {
        hero.classList.remove("is-attacking");
        queen.classList.remove("is-hit");
        if (phaseChangeDelay) schedule(startQueenTurn, phaseChangeDelay);
        else startQueenTurn();
      }, rules.animations.playerRecoveryMilliseconds);
    }

    function activateForm() {
      if (state.phase !== "player" || state.processing || state.ended || state.formTurns > 0
        || state.starEnergy < rules.starlight.threshold) return;
      state.starEnergy = 0;
      state.formTurns = rules.starlight.turns;
      root.classList.add("starlight-form");
      query(".battle-status").textContent = text.formActivate;
      playParticles("sun");
      update();
    }

    function openEnergyChallenge() {
      if (state.phase !== "player" || state.processing || state.ended) return;
      state.phase = "energy-challenge";
      state.processing = true;
      state.challenge = { round: 0, hits: 0, ready: false, active: false };
      query(".battle-energy-start").hidden = false;
      query(".battle-energy-retry").hidden = true;
      query(".battle-energy-tap").disabled = true;
      query(".battle-energy-status").textContent = text.challengeWait;
      query(".battle-energy-challenge").hidden = false;
      query(".battle-energy-start").focus();
      update();
    }

    function closeEnergyChallenge() {
      if (state.phase !== "energy-challenge" || state.ended) return;
      clearTimers();
      state.phase = "player";
      state.processing = false;
      state.challenge = null;
      query(".battle-energy-challenge").hidden = true;
      query(".battle-status").textContent = text.choose;
      update();
    }

    function finishEnergyChallenge() {
      const challenge = state.challenge;
      if (!challenge) return;
      challenge.active = false;
      query(".battle-energy-tap").disabled = true;
      query(".battle-energy-retry").hidden = challenge.hits >= rules.energyChallenge.requiredHits;
      if (challenge.hits >= rules.energyChallenge.requiredHits) {
        state.diamonds += rules.energyChallenge.rewardDiamonds;
        query(".battle-energy-status").textContent = text.challengeWin.replace("{diamonds}", String(rules.energyChallenge.rewardDiamonds));
        playParticles("sun");
      } else {
        query(".battle-energy-status").textContent = text.challengeMiss;
        query(".battle-energy-retry").hidden = false;
      }
      state.phase = "energy-challenge";
      state.processing = false;
      update();
    }

    function serveEnergyRound() {
      const challenge = state.challenge;
      if (!challenge?.active) return;
      if (challenge.round >= rules.energyChallenge.rounds) {
        finishEnergyChallenge();
        return;
      }
      challenge.round += 1;
      challenge.ready = false;
      query(".battle-energy-tap").disabled = true;
      query(".battle-energy-status").textContent = text.challengeWait;
      schedule(() => {
        if (!challenge.active) return;
        challenge.ready = true;
        query(".battle-energy-tap").disabled = false;
        query(".battle-energy-challenge").classList.add("is-glowing");
        query(".battle-energy-status").textContent = text.challengeReady;
        schedule(() => {
          if (!challenge.ready) return;
          challenge.ready = false;
          query(".battle-energy-tap").disabled = true;
          query(".battle-energy-challenge").classList.remove("is-glowing");
          query(".battle-energy-status").textContent = text.challengeMiss;
          schedule(serveEnergyRound, rules.energyChallenge.betweenRoundsMilliseconds);
        }, rules.energyChallenge.hitWindowMilliseconds);
      }, rules.energyChallenge.leadInMilliseconds);
    }

    function startEnergyChallenge() {
      if (state.phase !== "energy-challenge" || state.ended) return;
      clearTimers();
      state.challenge = { round: 0, hits: 0, ready: false, active: true };
      query(".battle-energy-start").hidden = true;
      query(".battle-energy-retry").hidden = true;
      query(".battle-energy-tap").disabled = true;
      query(".battle-energy-status").textContent = text.challengeWait;
      serveEnergyRound();
    }

    function chooseEnergyTap() {
      const challenge = state.challenge;
      if (!challenge?.active || !challenge.ready) return;
      challenge.ready = false;
      challenge.hits += 1;
      query(".battle-energy-tap").disabled = true;
      query(".battle-energy-challenge").classList.remove("is-glowing");
      query(".battle-energy-status").textContent = text.challengeHit;
      schedule(serveEnergyRound, rules.energyChallenge.betweenRoundsMilliseconds);
    }

    function handleBattleKeydown(event) {
      if (state.phase === "dodge" && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventDefault();
        chooseDodge(event.key === "ArrowLeft" ? "left" : "right");
      } else if (state.phase === "energy-challenge" && (event.key === " " || event.key === "Enter")) {
        if (event.target === query(".battle-energy-tap")) return;
        event.preventDefault();
        chooseEnergyTap();
      }
    }

    function handleBattlePointer(event) {
      if (state.phase === "dodge" && event.target.closest(".battle-arena")) {
        const rect = query(".battle-arena").getBoundingClientRect();
        chooseDodge(event.clientX < rect.left + rect.width / 2 ? "left" : "right");
      }
    }

    function resetBattle() {
      if (state.phase !== "lose" || !state.ended) return;
      clearTimers();
      Object.assign(state, {
        phase: "difficulty",
        difficulty: null,
        playerHp: rules.playerHp,
        queenHp: rules.queenHp,
        queenPhaseId: rules.phases[0].id,
        diamonds: startingDiamonds,
        starEnergy: 0,
        formTurns: 0,
        usedSkills: [],
        revivesUsed: 0,
        playerFrozen: false,
        queenFrozen: false,
        shieldCharges: 0,
        wardDamage: 0,
        lastPowerId: null,
        processing: true,
        questionOpen: false,
        dodgeLane: null,
        turn: 0,
        ended: false,
        challenge: null,
      });
      root.classList.remove("battle-ko", "battle-victory", "battle-shake", "starlight-form", "queen-phase-three", "phase-shift", "combo-flash");
      query(".battle-result").hidden = true;
      query(".revive-question").hidden = true;
      query(".battle-energy-challenge").hidden = true;
      query(".battle-difficulty-overlay").hidden = false;
      query(".battle-intro").classList.remove("is-visible");
      query(".battle-queen-card").classList.remove("queen-defeated", "is-hit", "is-attacking", "queen-casting", "queen-frozen");
      query(".battle-hero-card").classList.remove("is-hit", "is-attacking");
      query(".battle-status").textContent = "";
      update();
    }

    query(".battle-energy-tap").addEventListener("click", chooseEnergyTap);
    update();
    updateCombos();
    return {
      element: root,
      state,
      destroy() {
        clearTimers();
        root.removeEventListener("keydown", handleBattleKeydown);
        root.removeEventListener("pointerdown", handleBattlePointer);
        root.remove();
      },
    };
  }

  window.BattleGame = { start };
})();
