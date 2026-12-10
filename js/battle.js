/* Isolated, deterministic battle state machine for the Ice Queen encounter. */
(() => {
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function start({ stage, data, diamonds, onReturn }) {
    const rules = data.bossBattle;
    const text = rules.ui;
    const state = {
      phase: "player", playerHp: 100, queenHp: 100,
      diamonds: Math.max(0, Number(diamonds) || 0), askedRevive: false,
      processing: true, questionOpen: false, turn: 0,
    };
    const root = document.createElement("section");
    root.className = "boss-battle-layer battle-engine";
    root.setAttribute("aria-label", text.battleLabel);
    root.innerHTML = `
      <header class="battle-topbar">
        <div class="fighter-hud hero-hud"><div class="battle-hp-label"><span>${text.you}</span><strong data-player-hp></strong></div><div class="battle-hp-bar"><span class="battle-hp-fill battle-hero-hp"></span></div><div class="battle-resource-line"><span class="battle-hearts" aria-label="Hearts remaining"></span><span class="battle-diamond-chip">💎 <b data-diamonds></b></span></div></div>
        <div class="battle-round"><span>${text.round}</span><strong class="battle-timer">${text.fightLabel}</strong></div>
        <div class="fighter-hud queen-hud"><div class="battle-hp-label"><span>${text.queen}</span><strong data-queen-hp></strong></div><div class="battle-hp-bar battle-queen-bar"><span class="battle-hp-fill battle-queen-hp"></span></div></div>
      </header>
      <div class="battle-arena">
        <article class="battle-character-card battle-hero-card"><div class="battle-fairy"><span class="battle-light-aura"></span><img src="assets/golden-sun-fairy-transparent.png" alt="Golden Sun Fairy"></div><h3>${text.you}</h3></article>
        <div class="battle-versus" aria-hidden="true">✦</div>
        <article class="battle-character-card battle-queen-card"><div class="ice-queen queen-pose-idle" role="img" aria-label="Ice Fairy Queen"><span class="queen-ice-aura"></span><span class="queen-ice-spikes"></span></div><h3>${text.queen}</h3></article>
      </div>
      <div class="battle-intro"><span>${text.intro}</span><strong>${text.fight}</strong></div>
      <div class="battle-particles" aria-hidden="true"></div>
      <p class="battle-status" aria-live="polite">${text.choose}</p>
      <section class="battle-power-menu"><h3>${text.powers}</h3><div class="battle-power-list"></div></section>
      <section class="revive-question" role="dialog" aria-modal="true" aria-labelledby="revive-question-title" hidden><p class="battle-question-kicker">${text.reviveKicker}</p><h3 id="revive-question-title"></h3><div class="revive-options"></div><p class="revive-feedback" aria-live="polite"></p></section>
      <section class="battle-result" role="dialog" aria-modal="true" aria-labelledby="battle-result-title" hidden><p class="battle-question-kicker">${text.resultKicker}</p><h3 id="battle-result-title"></h3><p class="battle-result-copy"></p><div class="battle-result-actions"><button type="button" class="battle-return">${text.return}</button></div></section>`;
    stage.append(root);

    const powers = rules.attacks;
    const list = root.querySelector(".battle-power-list");
    powers.forEach((power) => {
      const button = document.createElement("button");
      button.type = "button"; button.className = "battle-power"; button.dataset.power = power.id;
      button.innerHTML = `<span class="battle-power-name">${power.name}</span><span class="battle-power-description">${power.damage} ${text.damage}</span><strong class="battle-power-cost">${power.cost ? `💎 ${power.cost}` : text.free}</strong>`;
      button.addEventListener("click", () => playerAttack(power));
      list.append(button);
    });
    const startingDiamonds = state.diamonds;
    root.querySelector(".battle-return").addEventListener("click", onReturn);
    if (rules.ui.retry) {
      const retry = document.createElement("button");
      retry.type = "button"; retry.className = "battle-retry"; retry.textContent = rules.ui.retry;
      root.querySelector(".battle-result-actions").prepend(retry);
      retry.addEventListener("click", () => {
        if (state.processing) return;
        Object.assign(state, { phase: "player", playerHp: 100, queenHp: 100, diamonds: startingDiamonds, askedRevive: false, processing: false, questionOpen: false, turn: 0 });
        root.classList.remove("battle-ko", "battle-victory", "battle-shake");
        root.querySelector(".battle-result").hidden = true;
        root.querySelector(".revive-question").hidden = true;
        root.querySelector(".battle-queen-card").classList.remove("queen-defeated", "is-hit", "is-attacking", "queen-casting");
        root.querySelector(".battle-status").textContent = text.choose;
        update();
      });
    }

    function update() {
      root.querySelector("[data-player-hp]").textContent = `${state.playerHp} / 100`;
      root.querySelector("[data-queen-hp]").textContent = `${state.queenHp} / 100`;
      root.querySelector(".battle-hero-hp").style.width = `${state.playerHp}%`;
      root.querySelector(".battle-queen-hp").style.width = `${state.queenHp}%`;
      root.querySelector("[data-diamonds]").textContent = String(state.diamonds);
      const hearts = Math.ceil(state.playerHp / 20);
      root.querySelector(".battle-hearts").textContent = `${"♥ ".repeat(hearts).trim() || "♡"}`;
      root.querySelector(".battle-hearts").setAttribute("aria-label", `${hearts} hearts remaining`);
      root.querySelectorAll(".battle-power").forEach((button) => {
        const power = powers.find((entry) => entry.id === button.dataset.power);
        const locked = state.diamonds < power.cost;
        button.disabled = locked || state.phase !== "player" || state.processing || state.questionOpen;
        button.classList.toggle("is-unaffordable", locked);
      });
    }

    function particles(kind) {
      root.classList.remove("battle-shake");
      void root.offsetWidth;
      root.classList.add("battle-shake", `particles-${kind}`);
      window.setTimeout(() => root.classList.remove("battle-shake", `particles-${kind}`), 500);
    }

    function end(result) {
      state.phase = result;
      state.processing = false;
      root.classList.toggle("battle-ko", result === "lose");
      root.classList.toggle("battle-victory", result === "win");
      root.querySelector(".battle-result").hidden = false;
      root.querySelector("#battle-result-title").textContent = result === "win" ? text.win : text.lose;
      root.querySelector(".battle-result-copy").textContent = result === "win" ? text.winCopy : text.loseCopy;
      const retry = root.querySelector(".battle-retry");
      if (retry) retry.hidden = result === "win";
      root.querySelector(".battle-return").focus();
      update();
    }

    function askRevive() {
      if (state.askedRevive || state.playerHp >= 40) return false;
      state.askedRevive = true;
      state.questionOpen = true;
      state.processing = false;
      state.phase = "player";
      const question = rules.questions[Math.floor(Math.random() * rules.questions.length)];
      const panel = root.querySelector(".revive-question");
      panel.querySelector("#revive-question-title").textContent = question.prompt;
      panel.querySelector(".revive-feedback").textContent = "";
      const distractors = [...rules.learnedSkills].filter((skill) => skill !== question.answer).sort(() => Math.random() - 0.5).slice(0, 3);
      const answers = [question.answer, ...distractors].sort(() => Math.random() - 0.5);
      const choices = panel.querySelector(".revive-options");
      choices.replaceChildren();
      answers.forEach((answer) => {
        const button = document.createElement("button");
        button.type = "button"; button.className = "revive-option"; button.textContent = answer;
        button.addEventListener("click", () => {
          if (state.processing || !state.questionOpen) return;
          state.processing = true;
          choices.querySelectorAll("button").forEach((choice) => { choice.disabled = true; });
          if (answer === question.answer) {
            state.playerHp = clamp(state.playerHp + 50, 0, 100);
            panel.querySelector(".revive-feedback").textContent = text.answerCorrect.replace("{hp}", "50");
            particles("sun");
          } else {
            panel.querySelector(".revive-feedback").textContent = text.answerWrong;
          }
          update();
          window.setTimeout(() => {
            panel.hidden = true;
            state.questionOpen = false;
            state.processing = false;
            if (state.playerHp <= 0) end("lose");
            else { state.phase = "player"; root.querySelector(".battle-status").textContent = text.choose; update(); }
          }, 700);
        });
        choices.append(button);
      });
      panel.hidden = false;
      root.querySelector(".battle-status").textContent = text.questionStatus;
      update();
      choices.querySelector("button")?.focus();
      return true;
    }

    function enemyAttack() {
      if (state.phase !== "enemy" || state.processing) return;
      state.processing = true;
      const queen = root.querySelector(".battle-queen-card");
      const hero = root.querySelector(".battle-hero-card");
      const base = 10 + Math.floor(Math.random() * 9);
      const frozen = Math.random() < 0.32;
      const damage = clamp(base + (frozen ? 4 + Math.floor(Math.random() * 5) : 0), 0, state.playerHp);
      root.querySelector(".battle-status").textContent = frozen ? text.freezeTelegraph : text.attackTelegraph;
      queen.classList.add("queen-casting");
      window.setTimeout(() => {
        queen.classList.remove("queen-casting");
        hero.classList.add("is-hit");
        particles(frozen ? "ice" : "sun");
        state.playerHp = clamp(state.playerHp - damage, 0, 100);
        root.querySelector(".battle-status").textContent = frozen
          ? text.freezeDamage.replace("{damage}", String(damage))
          : text.enemyDamage.replace("{damage}", String(damage));
        update();
        window.setTimeout(() => hero.classList.remove("is-hit"), 360);
        window.setTimeout(() => {
          state.processing = false;
          if (askRevive()) return;
          if (state.playerHp <= 0) { end("lose"); return; }
          state.phase = "player";
          root.querySelector(".battle-status").textContent = text.choose;
          update();
        }, 420);
      }, 430);
    }

    function playerAttack(power) {
      if (state.phase !== "player" || state.processing || state.questionOpen || state.diamonds < power.cost) return;
      state.processing = true;
      state.diamonds -= power.cost;
      state.phase = "enemy";
      update();
      const hero = root.querySelector(".battle-hero-card");
      const queen = root.querySelector(".battle-queen-card");
      hero.classList.add("is-attacking");
      root.querySelector(".battle-status").textContent = text.powerUse.replace("{power}", power.name);
      window.setTimeout(() => {
        hero.classList.remove("is-attacking");
        queen.classList.add("is-hit");
        particles("sun");
        state.queenHp = clamp(state.queenHp - power.damage, 0, 100);
        root.querySelector(".battle-status").textContent = text.powerDamage.replace("{power}", power.name).replace("{damage}", String(power.damage));
        update();
        if (state.queenHp === 0) {
          window.setTimeout(() => { queen.classList.remove("is-hit"); queen.classList.add("queen-defeated"); }, 240);
          window.setTimeout(() => end("win"), 900);
          return;
        }
        window.setTimeout(() => queen.classList.remove("is-hit"), 360);
        window.setTimeout(() => { state.processing = false; enemyAttack(); }, 420);
      }, 420);
    }

    update();
    window.setTimeout(() => { state.processing = false; root.querySelector(".battle-intro")?.classList.add("intro-done"); update(); }, 1450);
    return { element: root, state, destroy() { root.remove(); } };
  }

  window.BattleGame = { start };
})();
