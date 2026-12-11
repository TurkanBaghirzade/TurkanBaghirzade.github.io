/* Shared portfolio copy for the normal site and game worlds. */
window.PORTFOLIO_DATA = {
  home: {
    kicker: "A curious mind in her making",
    title: "Hi, I’m Turkan.<br><span>First-year IT student at ADA University.</span>",
    intro: "I’m studying Information Technology at ADA University and completed Holberton School’s nine-month Computer Science program on a full scholarship, graduating with 94%.",
    note: "C · Python · JavaScript · React · HTML5/CSS3 · Linux · Shell · Git/GitHub",
    caption: "First-year IT student · ADA University",
    glance: ["C · Python", "JavaScript · React", "HTML5 · CSS3 · Linux", "Shell · Git/GitHub"],
    welcomeKicker: "About me",
    welcome: "I’m a first-year Information Technology student at ADA University. I enjoy practical software projects, learning new tools, and working with a team.",
    gameTitle: "The first sparkle",
    gameLink: "Begin the adventure",
    sceneHint: "Hint: Walk to the glowing Castle gate to start your journey."
  },
  about: {
    kicker: "My journey · IT and computer science",
    title: "My journey in IT.",
    intro: "I’m a first-year Information Technology student at ADA University, and I completed Holberton School’s nine-month Computer Science program.",
    educationTitle: "Where I’ve studied",
    education: [
      { label: "CURRENT STUDIES", title: "ADA University", detail: "Bachelor of Science in Information Technology · First year", result: "Admission score · 675 / 700" },
      { label: "COMPLETED PROGRAM", title: "Holberton School", detail: "Nine-month Computer Science program", result: "Full scholarship · Graduated with 94%" }
    ],
    experienceTitle: "Projects & experience",
    experienceIntro: "A few projects, team events, and volunteer work from my time learning and building with others.",
    experience: [
      { category: "HACKATHON · CAREERAI", title: "CareerAI", text: "A CV-planning and mock-interview platform. I worked on the frontend and backend, including the React and CSS interface.", role: "Frontend + backend · React, CSS" },
      { category: "24-HOUR GAMEATHON", title: "Encore", text: "A web service for rediscovering games you own, tracking free games and discounts, and choosing what to play next. I contributed to the web app and presented the idea.", role: "Web app contribution · presentation" },
      { category: "HACKATHON", title: "GoGarabakh", text: "A Karabakh travel platform for reservations, tours, AI trip planning, and the KarabakhCoin concept. I worked on the frontend.", role: "Frontend developer" },
      { category: "URBAN PLANNING IDEATHON", title: "“Növbədə sən”", text: "Our five-person team proposed QR tickets for bus-stop queues: scan the posted code to take a place in line.", role: "Five-person team" },
      { category: "HACKATHON", title: "AI4 Business Management", text: "A project focused on helping businesses choose suitable hackathon ideas more easily.", role: "Team project" }
    ],
    volunteer: {
      category: "VOLUNTEER",
      title: "Alheraz Group · Karting Event",
      text: "I volunteered at an Alheraz Group karting event.",
      role: "Volunteer"
    },
    hobbies: "Outside class, I make time for badminton and drawing."
  },
  projects: [
    { title: "Logic Gates", group: "university", boxIcon: "⊳", tags: ["Digital logic", "OR gate", "Team project"], description: "For Project 1, I built the OR gate and helped edit the project.", role: "ADA University · Project 1", image: "picture/projects_pictures/project_1.jpg", imageAlt: "Turkan and her teammates working together at a lab table for their Logic Gates project.", imageCaption: "Logic Gates · team project" },
    { title: "Hour of Code · Bug Arena", boxTitle: "Hour of AI", group: "university", boxIcon: "✧", tags: ["Bug Arena", "Algorithms", "Teaching"], description: "For Project 2, we visited Children’s Home No. 1 and used Bug Arena to teach algorithms. I explained the Square algorithm; our lessons also included Random and Back and Forth.", role: "ADA University · Project 2", image: "picture/projects_pictures/project_2.jpg", imageAlt: "Turkan and her teammates presenting their Hour of Code lesson in front of an ADA University projection.", boxImageAlt: "Turkan and her teammates presenting their Hour of AI lesson in front of an ADA University projection.", imageCaption: "Hour of Code · teaching algorithms", boxImageCaption: "Hour of AI · teaching algorithms", imageFit: "contain" },
    { title: "Robotics", group: "university", boxIcon: "⚙", tags: ["LEGO robotics", "Path programming", "Team project"], description: "For Project 3, we programmed a LEGO robot to follow a Complex Path and a Square Path.", role: "ADA University · Project 3", image: "picture/projects_pictures/project_3.jpg", imageAlt: "A LEGO robotics project following a taped path across the floor.", imageCaption: "Robotics · LEGO path challenge" },
    { title: "CareerAI · CV Planning and Mock Interviews", group: "team", boxIcon: "✧", tags: ["React", "CSS", "Frontend + backend"], description: "A platform focused on CV planning and mock-interview practice. I worked on the backend and frontend, building the interface with React and CSS.", role: "Frontend and backend developer · React, CSS", link: "https://github.com/EugeneKhalizade/CareerAI" },
    { title: "Encore · Gameathon", group: "team", boxIcon: "🎮", tags: ["Game discovery", "Web app", "24-hour gameathon"], description: "A game-discovery web app from a 24-hour gameathon. It helps players rediscover games they own, track free games and discounts, and decide what to play next. I contributed to the web app and presented the idea.", role: "Presentation and coordination · 24-hour team project", link: "https://github.com/BL4Y3-exe/GameHaton" },
    { title: "GoGarabakh", group: "team", boxIcon: "🧭", tags: ["Frontend", "Reservations", "AI tour planner"], description: "A Karabakh travel platform bringing together reservations, tours, an AI tour planner, and a KarabakhCoin concept. I worked on the frontend.", role: "Frontend developer · hackathon project" },
    { title: "“Növbədə sən” · Urban Planning Ideathon", group: "team", boxIcon: "⌗", tags: ["QR tickets", "Urban planning", "Team project"], description: "Our five-person team proposed QR-code queue tickets at bus stops. People could scan a posted code to take a place in line.", role: "Five-person ideathon team" },
    { title: "AI4 Business Management", group: "team", boxIcon: "✺", tags: ["Business management", "Idea selection", "Hackathon"], description: "A hackathon project focused on helping businesses choose suitable hackathon ideas more easily.", role: "Hackathon project" }
  ],
  projectsPage: {
    kicker: "Coursework",
    title: "Projects I’ve learned by building.",
    intro: "Coursework, hackathons, and team ideas from my studies at ADA University and Holberton School.",
    courseProject: "COURSE PROJECT",
    projectOne: "PROJECT 1",
    projectTwo: "PROJECT 2",
    projectThree: "PROJECT 3",
    projectGroupLabel: "Coursework, hackathons, and team projects",
    universityGroup: "University projects",
    teamGroup: "Hackathons and team events",
    openBox: "Open the magic box",
    closeBox: "Close the magic box",
    technologyTags: "Technology and project tags",
    repositoryLabel: "GitHub repository ↗",
  },
  gameObjects: [
    {
      id: "education", icon: "📚", label: "Open the books", title: "A lesson in learning",
      body: "I’m a first-year Information Technology student at ADA University. I completed Holberton School’s nine-month Computer Science program on a full scholarship, graduating with 94%.",
      image: "picture/Turkan-portrait.jpg", alt: "Turkan outdoors in a yellow top", x: 0.37, y: 0.59, walkX: 0.25, walkY: 0.89
    },
    {
      id: "skills", icon: "✎", label: "Read the blackboard", title: "Tools in my kit",
      body: "C, Python, JavaScript, React, HTML5, CSS3, Linux, Shell, Git, and GitHub.",
      image: "picture/skills.jpeg", alt: "A visual from Turkan’s skills portfolio", x: 0.84, y: 0.56, walkX: 0.77, walkY: 0.79
    },
    {
      id: "projects", icon: "🏆", label: "Inspect the trophy shelf", title: "Projects and hackathons",
      body: "Logic Gates, Hour of Code, Robotics, CareerAI, Encore, GoGarabakh, AI4 Business Management, and the “Növbədə sən” Urban Planning Ideathon.",
      image: "picture/projects_pictures/project_1.jpg", alt: "Turkan and her teammates working together on a university project", x: 0.68, y: 0.65, walkX: 0.73, walkY: 0.91
    },
    {
      id: "outside-code", icon: "✧", label: "Browse the sketchbook", title: "Away from the screen",
      body: "Outside class and projects, I enjoy badminton and drawing.",
      image: "picture/personality.jpeg", alt: "Turkan’s original fairy character concept", x: 0.48, y: 0.7, walkX: 0.45, walkY: 0.92
    }
  ],
  worlds: {
    homeDoor: "ENTER THE CASTLE WORLD",
    homeTitle: "The little door to adventure",
    homeIntro: "Step through the glowing doorway and discover the Castle World.",
    castleTitle: "Castle World",
    castleKicker: "A new world opens",
    castleHeading: "Welcome to the<br><span>Castle World.</span>",
    castleIntro: "Explore the two castles, then follow the path to the mine where my skills and hobbies are waiting to be uncovered.",
    sceneHint: "Hint: Open all 3 project cards in the University Library to collect knowledge crystals and unlock the Mine."
  },
  libraries: {
    school: {
      title: "School Library",
      subtitle: "HOLBERTON SCHOOL · NINE-MONTH CS PROGRAM",
      background: "picture/library.jpeg",
      intro: "My Holberton School projects.",
      hint: "Hint: Walk around the library floor and open a project shelf to read its card.",
      items: [
        {
          id: "career-ai", icon: "📘", label: "CareerAI", title: "CareerAI · Mock Interview Platform",
          x: 0.38, y: 0.56, walkX: 0.23, walkY: 0.89,
          image: "picture/projects.jpeg", imageAlt: "Portfolio artwork for Turkan’s project work",
          fields: [ { label: "What we built", value: "A platform focused on CV planning and mock-interview practice." }, { label: "My role", value: "I worked on the frontend and backend, and built the interface with React and CSS." }, { label: "Tools", value: "React, CSS, Git, and GitHub." } ],
          link: "https://github.com/EugeneKhalizade/CareerAI"
        },
        {
          id: "encore", icon: "🏆", label: "Encore · 24-hour Gameathon", title: "Encore · 24-hour Gameathon",
          x: 0.82, y: 0.55, walkX: 0.8, walkY: 0.88,
          image: "picture/projects.jpeg", imageAlt: "Portfolio artwork for Turkan’s gameathon project",
          fields: [ { label: "What we built", value: "A game-discovery web app for finding games you already own, free games, discounts, and what to play next." }, { label: "My role", value: "I contributed to the web app and handled presentation and coordination during the 24-hour gameathon." } ],
          link: "https://github.com/BL4Y3-exe/GameHaton"
        },
        {
          id: "gogarabakh", icon: "🧭", label: "GoGarabakh", title: "GoGarabakh · Travel Platform",
          x: 0.53, y: 0.69, walkX: 0.51, walkY: 0.89,
          image: "picture/projects.jpeg", imageAlt: "Portfolio artwork for Turkan’s frontend project",
          fields: [ { label: "What we built", value: "A Karabakh travel platform with reservations, tours, an AI tour planner, and a KarabakhCoin concept." }, { label: "My role", value: "Frontend developer." } ]
        }
      ]
    },
    university: {
      title: "University Library",
      subtitle: "ADA UNIVERSITY · COURSE PROJECTS",
      background: "picture/projects.jpeg",
      intro: "Projects from my IT studies at ADA University.",
      hint: "Hint: Open each of the 3 project cards to collect its knowledge crystal.",
      crystalIds: ["logic-gates", "hour-of-code", "robotics"],
      items: [
        {
          id: "logic-gates", icon: "📗", label: "Project 1 · Logic Gates", title: "Project 1: Logic Gates",
          x: 0.22, y: 0.43, walkX: 0.18, walkY: 0.88,
          image: "picture/projects_pictures/project_1.jpg", imageAlt: "Turkan and teammates working at a lab table for their Logic Gates project.",
          screenshotNote: "Team photo from the Logic Gates project.",
          fields: [
            { label: "Description", value: "I built the OR gate and helped edit the project." }
          ]
        },
        {
          id: "hour-of-code", icon: "📙", label: "Project 2 · Hour of Code", title: "Project 2: Hour of Code",
          x: 0.78, y: 0.43, walkX: 0.82, walkY: 0.88,
          image: "picture/projects_pictures/project_2.jpg", imageAlt: "Turkan and teammates presenting their Hour of Code lesson at ADA University.", imageFit: "contain",
          screenshotNote: "Team presentation for the Hour of Code project.",
          fields: [
            { label: "Description", value: "For Project 2, we visited Children’s Home No. 1 and used Bug Arena to teach algorithms. I explained the Square algorithm; our lessons also included Random and Back and Forth." }
          ]
        },
        {
          id: "robotics", icon: "🤖", label: "Project 3 · Robotics", title: "Project 3: Robotics",
          x: 0.53, y: 0.65, walkX: 0.54, walkY: 0.92,
          image: "picture/projects_pictures/project_3.jpg", imageAlt: "A LEGO robot following a taped path on the floor.",
          screenshotNote: "LEGO robot completing the robotics path challenge.",
          fields: [
            { label: "Description", value: "For Project 3, we programmed a LEGO robot to follow a Complex Path and a Square Path." }
          ]
        }
      ]
    }
  },
  skillsScene: {
    title: "The Skill Mine",
    subtitle: "SKILLS AND HOBBIES · UNEARTHED ONE BY ONE",
    background: "picture/skills.jpeg",
    intro: "Take the pickaxe and uncover my skills and hobbies, one buried sparkle at a time.",
    sceneHint: "Hint: Click a buried sparkle to dig, then read the skill card you uncover.",
    magicBag: {
      title: "Treasures",
      diamondLabel: "Battle diamonds",
      empty: "The mine is quiet. Dig at a buried sparkle to uncover your first treasure."
    },
    items: [
      { id: "skill-c", icon: "C", label: "C", title: "C", category: "Skill", description: "C is a general-purpose programming language that gives direct control over how a program uses memory. It is used to build operating systems, embedded software, and efficient command-line programs. At Holberton, I learned C through programming exercises; [add a project or concept you want to highlight].", x: 0.1, y: 0.62, walkX: 0.1, walkY: 0.84 },
      { id: "skill-python", icon: "Py", label: "Python", title: "Python", category: "Skill", description: "Python is a readable, general-purpose programming language with a large ecosystem of libraries. It is often used for automation, data work, web services, and scripting. At Holberton, I learned Python through programming exercises; [add a project or concept you want to highlight].", x: 0.28, y: 0.62, walkX: 0.28, walkY: 0.84 },
      { id: "skill-javascript", icon: "JS", label: "JavaScript", title: "JavaScript", category: "Skill", description: "JavaScript is the front-end language that makes web pages interactive. It is used to respond to user actions, update page content, and build browser-based applications. At Holberton, I learned JavaScript through web development exercises; [add a project or concept you want to highlight].", x: 0.46, y: 0.62, walkX: 0.46, walkY: 0.84 },
      { id: "skill-html", icon: "5", label: "HTML", title: "HTML", category: "Skill", description: "HTML is the markup language that gives web pages their structure and meaning. It is used to organize headings, text, links, forms, images, and other page content. At Holberton, I learned HTML while building web pages; [add a project or concept you want to highlight].", x: 0.64, y: 0.62, walkX: 0.64, walkY: 0.84 },
      { id: "skill-css", icon: "3", label: "CSS", title: "CSS", category: "Skill", description: "CSS is the style-sheet language used to control how web pages look and adapt to different screens. It is used for layouts, colors, typography, and responsive design. At Holberton, I learned CSS while styling web projects; [add a project or concept you want to highlight].", x: 0.82, y: 0.62, walkX: 0.82, walkY: 0.84 },
      { id: "skill-linux", icon: "L", label: "Linux", title: "Linux", category: "Skill", description: "Linux is an open-source operating system commonly used on servers and in software development. Its command line helps developers navigate files, run programs, and manage development tools. At Holberton, I learned Linux command-line workflows; [add a project or concept you want to highlight].", x: 0.1, y: 0.73, walkX: 0.1, walkY: 0.88 }
    ]
  },
  sceneFloors: {
    home: { left: 0.04, right: 0.96, top: 0.54, bottom: 0.9 },
    castle: { left: 0.04, right: 0.96, top: 0.5, bottom: 0.9 },
    university: { left: 0.06, right: 0.94, top: 0.56, bottom: 0.91 },
    school: { left: 0.06, right: 0.94, top: 0.56, bottom: 0.91 },
    mine: { left: 0.04, right: 0.96, top: 0.55, bottom: 0.9 }
  },
  knowledgeCrystals: {
    label: "Knowledge Crystals",
    counter: "Crystals {current}/{total}",
    collectedHint: "Knowledge crystal collected · {counter}. Open the remaining project shelves.",
    castleMineLabel: "Enter the Skill Mine",
    castleMineLockedLabel: "Mine · Collect 3 crystals",
    mineLockedHint: "The Mine door is still sealed. Open all 3 University project cards to collect their knowledge crystals.",
    mineUnlockedHint: "All 3 knowledge crystals glow together. The Mine door is open!"
  },
  bossBattle: {
    ui: {
      surpriseStatus: "Surprise! The Ice Queen challenges the light fairy.",
      challengeTap: "Tap the crystal!",
      obstacleTitle: "Scene obstacle", obstacleStart: "Begin the timing challenge",
      obstacleReady: "Tap the crystal now!", obstacleWait: "Wait for its glow…",
      obstacleHit: "The obstacle weakens!", obstacleMiss: "Not yet. Keep trying.",
      obstacleWin: "Obstacle passed! +{diamonds} diamonds · combo unlocked: {combo}.",
      obstacleRetry: "Try again", obstacleClose: "Close challenge",
      obstacleComplete: "This obstacle is already passed.",
      enemyDefeated: "The Ice Queen has fallen!"
    },
    realTimeUi: {
      label: "Stardust Arena",
      title: "The Ice Queen",
      playerName: "Turkan · Light Fairy",
      queenName: "The Ice Queen",
      playerPortrait: "☼",
      queenPortrait: "❄",
      diamondIcon: "💎",
      freeMove: "",
      superCostFormat: "{cost}% POWER + {diamonds} 💎",
      moveKeys: { punch: "Z", kick: "X", light: "C", special: "↓ + → + Z", super: "V" },
      playerHp: "LIGHT",
      queenHp: "FROST",
      round: "ROUND {round} / {total}",
      score: "WINS {player} — {queen}",
      timer: "TIME",
      diamonds: "DIAMONDS",
      power: "STARDUST",
      powerReady: "SUPER READY",
      combo: "HIT STREAK ×{count}",
      practiceTitle: "Before the first bell",
      practiceHint: "Click the arena or use A/D to move. Jump with W, block with S, and use Z/X/C for attacks. C spends diamonds; V needs a full Stardust bar. Arrow Down + D + Z unleashes your special. Double-tap A or D to dash.",
      startFight: "Start the duel",
      skipFight: "Skip fight, show CV",
      introRound: "ROUND {round} — FIGHT!",
      fight: "FIGHT!",
      warning: "{attack} is winding up — react now!",
      phaseChange: "PHASE {phase} · {name}",
      guardSuccess: "You guarded {damage} damage.",
      shieldSuccess: "Your C skill shield stopped the hit!",
      hitPlayer: "{attack} lands for {damage}.",
      hitQueen: "{attack} connects for {damage}.",
      blockedQueen: "The Queen read that repeated move and blocked it.",
      queenGuard: "The Ice Queen guards!",
      queenDash: "The Ice Queen slips away!",
      noDiamonds: "Not enough diamonds for {move}. Collect more in the Mine.",
      noPower: "Fill the Stardust bar to use your super.",
      superReady: "Stardust is full. Press V for your super!",
      outOfRange: "Move closer to land that strike.",
      roundWon: "ROUND {round} · YOUR POINT",
      roundLost: "ROUND {round} · QUEEN'S POINT",
      timeUp: "Time!",
      knockout: "K.O.",
      finalHit: "STARDUST BREAK!",
      queenFinalHit: "FROSTFALL!",
      matchWin: "You win!",
      matchLose: "Try again",
      winCopy: "You outplayed the Ice Queen. Your CV is unlocked!",
      loseCopy: "Go back and collect more diamonds, then return when you are ready.",
      retry: "Retry",
      return: "Return to Castle World",
      controlsTitle: "Fight controls",
      move: "Move",
      jump: "Jump",
      block: "Block",
      punch: "Punch",
      kick: "Kick",
      light: "Light power",
      special: "Special",
      super: "Super",
      skillsTitle: "Mine skills active",
      noSkills: "No Mine skills equipped yet.",
      bonusPython: "Python · click to heal once per round",
      bonusC: "C · one-hit crystal guard each round",
      bonusJavaScript: "JavaScript · faster dash",
      bonusHtml: "HTML · cheaper light power",
      bonusCss: "CSS · one sparkle burst each round",
      bonusLinux: "Linux · stronger blocks",
      touchLeft: "←",
      touchRight: "→",
      touchLeftLabel: "A · Move left",
      touchRightLabel: "D · Move right",
      touchJumpLabel: "W · Jump",
      touchBlockLabel: "S · Block",
      touchJump: "Jump",
      touchBlock: "Block",
      touchPunch: "Punch",
      touchKick: "Kick",
      touchLight: "Light",
      touchSpecial: "Special",
      touchSuper: "Super",
      queenCombo: "ICE COMBO ×{hits}",
      playerCombo: "LIGHT COMBO ×{hits}",
      skillHeal: "Python restores {amount} HP!",
      skillHealFull: "Python can heal after you lose HP.",
      skillHealUsed: "Python's heal has already been used this round.",
      skillBurst: "CSS Sparkle Burst adds {amount} damage!",
      skillsUsed: "Your Mine skills are ready when you need them.",
      cvAlt: "Open Turkan's CV in a new tab",
      diamondQuestionKicker: "Starlight reserve",
      diamondQuestionTitle: "Your diamonds are spent. Answer a skills question to continue.",
      diamondQuestionCorrect: "Correct! +{diamonds} diamonds. The fight continues.",
      diamondQuestionWrong: "Not quite. The Ice Queen wins this round.",
      diamondReward: 4
    },
    realTime: {
      playerHp: 100,
      queenHp: 135,
      totalRounds: 3,
      winsToMatch: 2,
      roundDurationSeconds: 55,
      roundIntroMilliseconds: 1350,
      betweenRoundMilliseconds: 1250,
      knockoutHoldMilliseconds: 1050,
      knockoutSlowScale: 0.22,
      hitStopMilliseconds: 90,
      finalHitStopMilliseconds: 190,
      finalHitEffectMilliseconds: 1450,
      arena: {
        playerStartRatio: 0.19,
        queenStartRatio: 0.81,
        edgePadding: 72,
        playerHalfWidth: 42,
        queenHalfWidth: 48,
        verticalHitTolerance: 118
      },
      player: {
        moveSpeed: 250,
        airControlMultiplier: 0.78,
        jumpVelocity: 620,
        gravity: 1550,
        dashSpeed: 650,
        dashMilliseconds: 180,
        dashCooldownMilliseconds: 420,
        doubleTapMilliseconds: 260
      },
      energy: {
        maximum: 100,
        perHit: 18,
        perDamage: 0.28,
        superCost: 100
      },
      effects: {
        particleCount: 12,
        particleMilliseconds: 620,
        hitFlashMilliseconds: 180,
        damageNumberMilliseconds: 720
      },
      moves: {
        punch: {
          name: "Radiant Jab", damage: 9, diamondCost: 1, range: 158,
          windupMilliseconds: 95, activeMilliseconds: 90, recoveryMilliseconds: 260,
          knockback: 20, energyGain: 10, comboWindowMilliseconds: 820
        },
        kick: {
          name: "Comet Kick", damage: 14, diamondCost: 2, range: 180,
          windupMilliseconds: 190, activeMilliseconds: 120, recoveryMilliseconds: 370,
          knockback: 34, energyGain: 14, comboWindowMilliseconds: 820
        },
        light: {
          name: "Prism Bolt", damage: 22, diamondCost: 3, range: 420,
          windupMilliseconds: 260, activeMilliseconds: 110, recoveryMilliseconds: 440,
          knockback: 48, energyGain: 18, comboWindowMilliseconds: 900
        },
        special: {
          name: "Dawnflare Arc", damage: 30, diamondCost: 3, range: 235,
          windupMilliseconds: 340, activeMilliseconds: 140, recoveryMilliseconds: 560,
          knockback: 65, energyGain: 22, comboWindowMilliseconds: 950
        },
        super: {
          name: "Aurora Break", damage: 58, diamondCost: 5, range: 470,
          windupMilliseconds: 520, activeMilliseconds: 180, recoveryMilliseconds: 780,
          knockback: 100, energyGain: 0, comboWindowMilliseconds: 1200
        }
      },
      queenAI: {
        moveSpeed: 142,
        approachDistance: 330,
        retreatDistance: 152,
        decisionMilliseconds: 240,
        attackCooldownMilliseconds: 460,
        reactWindowMilliseconds: 240,
        blockRepeatedMoveAt: 2,
        blockDurationMilliseconds: 680,
        blockDamageMultiplier: 0.18,
        reactionBlockChance: 0.16,
        reactionBlockCooldownMilliseconds: 950,
        dashSpeed: 530,
        dashDistance: 150,
        dashDurationMilliseconds: 230,
        projectileSpeed: 465,
        projectileRadius: 22,
        projectileLifeMilliseconds: 1800,
        projectileStartHeight: 62,
        minimumBlockedDamage: 1
      },
      phases: [
        {
          id: 1, name: "Frost Scout", minimumHpRatio: 0.66, speedMultiplier: 1,
          attacks: [
            { id: "ice-shot", name: "Ice Shot", type: "projectile", damage: 13, range: 850, windupMilliseconds: 760, recoveryMilliseconds: 700, cooldownMilliseconds: 1120 },
            { id: "shard-swipe", name: "Glacier Swipe", type: "melee", damage: 16, range: 205, windupMilliseconds: 620, recoveryMilliseconds: 520, cooldownMilliseconds: 950 }
          ]
        },
        {
          id: 2, name: "Rising Winter", minimumHpRatio: 0.34, speedMultiplier: 1.18,
          attacks: [
            { id: "freezing-wave", name: "Freezing Wave", type: "wave", damage: 21, range: 580, windupMilliseconds: 680, recoveryMilliseconds: 740, cooldownMilliseconds: 1050 },
            { id: "ice-spikes", name: "Ice Spikes", type: "spikes", damage: 19, range: 680, laneHalfWidth: 92, windupMilliseconds: 820, recoveryMilliseconds: 690, cooldownMilliseconds: 1080 },
            { id: "ice-shot", name: "Ice Shot", type: "projectile", damage: 17, range: 900, windupMilliseconds: 620, recoveryMilliseconds: 580, cooldownMilliseconds: 920 }
          ]
        },
        {
          id: 3, name: "Queen's Fury", minimumHpRatio: 0, speedMultiplier: 1.42,
          attacks: [
            { id: "teleport-strike", name: "Mirrorstep Strike", type: "teleport", damage: 27, range: 280, teleportDistance: 118, windupMilliseconds: 720, recoveryMilliseconds: 700, cooldownMilliseconds: 1150 },
            { id: "shard-combo", name: "Shiverstorm Combo", type: "combo", damage: 9, hits: 3, hitIntervalMilliseconds: 205, range: 235, windupMilliseconds: 650, recoveryMilliseconds: 780, cooldownMilliseconds: 1320 },
            { id: "ice-spikes", name: "Crownfall Spikes", type: "spikes", damage: 25, range: 760, laneHalfWidth: 106, windupMilliseconds: 700, recoveryMilliseconds: 650, cooldownMilliseconds: 980 }
          ]
        }
      ],
      skills: {
        "skill-python": { name: "Python", effect: "heal", amount: 24, triggerHp: 34 },
        "skill-c": { name: "C", effect: "shield", chargesPerRound: 1 },
        "skill-javascript": { name: "JavaScript", effect: "dash", speedMultiplier: 1.35, durationMultiplier: 1.2 },
        "skill-html": { name: "HTML", effect: "discount", amount: 1, minimumCost: 1 },
        "skill-css": { name: "CSS", effect: "burst", amount: 9, usesPerRound: 1 },
        "skill-linux": { name: "Linux", effect: "block", damageMultiplier: 0.42 }
      }
    },
    diamondsPerTreasure: 2,
    combos: [
      { id: "lunar-flare", name: "Lunar Flare", sequence: ["light-strike", "sun-beam"], bonusDamage: 20 },
      { id: "prism-shatter", name: "Prism Shatter", sequence: ["prism-snare", "sun-beam"], bonusDamage: 24 },
      { id: "sunrise-cascade", name: "Sunrise Cascade", sequence: ["sun-beam", "light-strike"], bonusDamage: 18 }
    ],
    obstacles: [
      {
        id: "cursed-crystal", world: "castle", icon: "🔮", label: "Cursed Crystal", description: "Tap the crystal only while its heart shines.", comboId: "sunrise-cascade",
        x: 0.88, y: 0.61, walkX: 0.86, walkY: 0.84, rewardDiamonds: 2,
        rounds: 3, requiredHits: 2, leadInMilliseconds: 650, hitWindowMilliseconds: 950, betweenRoundsMilliseconds: 300
      },
      {
        id: "ice-wall", world: "school", icon: "🧊", label: "Ice Wall", description: "Strike the wall during the brief warm flash.", comboId: "lunar-flare",
        x: 0.5, y: 0.3, walkX: 0.5, walkY: 0.82, rewardDiamonds: 2,
        rounds: 3, requiredHits: 2, leadInMilliseconds: 650, hitWindowMilliseconds: 950, betweenRoundsMilliseconds: 300
      },
      {
        id: "frozen-door", world: "university", icon: "❄️", label: "Frozen Door", description: "Tap when the lock's light turns gold.", comboId: "prism-shatter",
        x: 0.5, y: 0.3, walkX: 0.5, walkY: 0.82, rewardDiamonds: 2,
        rounds: 3, requiredHits: 2, leadInMilliseconds: 650, hitWindowMilliseconds: 950, betweenRoundsMilliseconds: 300
      }
    ],
    questions: [
      { prompt: "In Python, what does list(range(2, 5)) produce?", options: ["[2, 3, 4]", "[2, 3, 4, 5]", "[0, 1, 2, 3, 4]", "[3, 4, 5]"], answer: "[2, 3, 4]" },
      { prompt: "In C, which symbol ends a typical statement?", options: [";", ":", ".", ","], answer: ";" },
      { prompt: "In JavaScript, which method adds an item to the end of an array?", options: ["push()", "shift()", "slice()", "map()"], answer: "push()" },
      { prompt: "Which HTML element is used for the main page heading?", options: ["<h1>", "<head>", "<title>", "<meta>"], answer: "<h1>" },
      { prompt: "Which CSS property changes the text color?", options: ["color", "font-style", "background", "display"], answer: "color" },
      { prompt: "Which Linux command lists files in the current directory?", options: ["ls", "cd", "pwd", "mkdir"], answer: "ls" }
    ]
  },
  gameProgress: {
    goal: {
      title: "Your three-step quest",
      steps: [
        "Collect all six skills in the Mine",
        "Defeat the Ice Queen",
        "Unlock Turkan’s CV"
      ]
    },
    guide: {
      buttonLabel: "Open the pixie’s quest journal",
      panelTitle: "Pixie’s quest journal",
      closeLabel: "Close the quest journal",
      closeButton: "×",
      badgesTitle: "Starlight badges",
      lockedBadgeLabel: "Not earned yet",
      progressFormat: "{current} / {target}",
      completeLine: "Every quest is complete. Your starlight shines bright!"
    },
    quests: [
      { id: "mine-diamonds", title: "Find 3 diamonds in the Mine", hint: "Find 3 diamonds in the Mine." },
      { id: "all-skills", title: "Uncover every Mine skill", hint: "Keep digging until every skill is yours." },
      { id: "obstacle-run", title: "Complete an obstacle run", hint: "Choose a world and run its obstacle course.", target: 1 },
      { id: "ice-queen", title: "Defeat the Ice Queen", hint: "Collect every skill, then face the Ice Queen." },
      { id: "cv", title: "Unlock Turkan’s CV", hint: "Collect every skill and win the Ice Queen battle." }
    ],
    achievements: [
      { id: "mine-spark", icon: "💎", title: "Mine Spark", description: "Found at least 3 diamonds in the Mine." },
      { id: "skill-seeker", icon: "📖", title: "Skill Seeker", description: "Uncovered every skill in the Mine." },
      { id: "starlight-runner", icon: "✨", title: "Starlight Runner", description: "Completed a world's obstacle run." },
      { id: "ice-queen-slayer", icon: "❄️", title: "Ice Queen Slayer", description: "Won the battle against the Ice Queen." },
      { id: "cv-unlocked", icon: "📄", title: "CV Unlocked", description: "Completed the quest and unlocked Turkan’s CV." }
    ],
    audio: {
      soundOnLabel: "Mute sound",
      soundOffLabel: "Turn sound on",
      soundOnAria: "Mute background music and sound effects",
      soundOffAria: "Turn on background music and sound effects",
      unsupportedMessage: "This browser does not support Web Audio. Game progress still saves."
    },
    cv: {
      href: "picture/cv/Turkan_cv.pdf",
      lockedLabel: "CV locked",
      openLabel: "Open CV ↗",
      lockedAria: "CV locked. Collect all Mine skills and defeat the Ice Queen to unlock it.",
      openAria: "Open Turkan’s CV in a new tab"
    },
    battleGate: {
      label: "Ice Queen’s Gate",
      ariaLabel: "Enter the Ice Queen battle"
    },
    storage: {
      saveError: "Progress could not be saved in this browser. You can keep playing, but it may not persist."
    }
  },
  obstacleRuns: {
    ui: {
      button: "Obstacle Run",
      buttonAria: "Start an obstacle run in {world}",
      closeButton: "×",
      title: "{world} · Starlight Run",
      intro: "Fly through 20 glowing crystal pillars. Tap, click, or press Space to flap upward.",
      controls: "Tap, click, or press Space to flap. Avoid every crystal pillar and the ground.",
      start: "Start flight",
      close: "Leave run",
      flap: "Flap",
      fairyAlt: "Turkan’s fairy flying between glowing crystal pillars",
      trackLabel: "Flappy flight through {world}",
      progress: "Pillars passed",
      diamonds: "Diamonds earned",
      statusRun: "Flap to stay aloft!",
      statusHit: "A crystal hit! Try again.",
      retryTitle: "Try again",
      retryCopy: "Restart from pillar {pillar}. Your unlocked project gifts are saved.",
      retry: "Try again",
      skip: "Skip",
      resultClose: "Return to the world",
      completeTitle: "Flight complete!",
      rewardPopup: "+{diamonds} diamonds!",
      rewardAlreadyClaimed: "You have already earned this section’s diamond reward.",
      projectListTitle: "Project gifts",
      projectLocked: "Locked",
      projectUnlocked: "Unlocked",
      giftKicker: "MILESTONE PROJECT GIFT",
      giftClose: "Continue flight",
      giftReward: "+{diamonds} diamond added!",
      giftAlreadyUnlocked: "This project gift is already unlocked.",
      giftUnavailable: "Project information is unavailable.",
      openProject: "View project",
      milestoneStatus: "Project gift unlocked: {project}",
      completeSummary: "Project gifts: {milestones} diamonds · Finish reward: {finish} diamonds.",
    },
    gravity: 980,
    flapImpulse: 300,
    maximumFallSpeed: 540,
    maximumFrameMilliseconds: 50,
    playerRadius: 18,
    playerX: 0.22,
    pillarWidth: 54,
    gapSize: 138,
    gapMargin: 18,
    pillarSpacing: 235,
    pillarSpeed: 170,
    pillarCount: 20,
    groundHeight: 30,
    failuresBeforeSkip: 3,
    rewardDiamonds: 2,
    milestoneRewardDiamonds: 1,
    milestones: [
      { pillar: 4, projectIndex: 0 },
      { pillar: 5, projectIndex: 1 },
      { pillar: 8, projectIndex: 2 },
      { pillar: 12, projectIndex: 3 },
      { pillar: 15, projectIndex: 4 },
      { pillar: 18, projectIndex: 5 }
    ],
    collisionEffectMilliseconds: 420,
    sparkleIntervalMilliseconds: 120,
    sparkleLifetimeMilliseconds: 500,
    worlds: {
      home: {
        label: "Home",
        theme: "home"
      },
      castle: {
        label: "Castle World",
        theme: "castle"
      },
      university: {
        label: "University Library",
        theme: "university"
      },
      school: {
        label: "School Library",
        theme: "school"
      },
      mine: {
        label: "The Mine",
        theme: "mine"
      }
    }
  },
  sceneNavigation: {
    items: [
      { id: "home", label: "Home" },
      { id: "university", label: "University Library" },
      { id: "school", label: "School Library" },
      { id: "mine", label: "Mine" }
    ],
    progressLabel: "Scenes visited"
  },
  footer: {
    githubLabel: "GitHub",
    githubUrl: "https://github.com/TurkanBaghirzade",
    tagline: "Still learning. Still making. ✧",
    copyright: "Turkan Baghirzade · Made with curiosity and a little stardust."
  }
};

document.querySelectorAll("[data-copy]").forEach((node) => {
  const value = node.dataset.copy.split(".").reduce((entry, key) => entry && entry[key], window.PORTFOLIO_DATA);
  if (Array.isArray(value)) {
    const index = Number(node.dataset.copyIndex || node.dataset.copy.split(".").pop());
    node.textContent = value[index] || "";
  } else if (typeof value === "string") {
    node.innerHTML = value;
  }
});

document.querySelectorAll("[data-image]").forEach((node) => {
  const value = node.dataset.image.split(".").reduce((entry, key) => entry && entry[key], window.PORTFOLIO_DATA);
  if (typeof value === "string" && value) node.src = value;
});
document.querySelectorAll("[data-image-alt]").forEach((node) => {
  const value = node.dataset.imageAlt.split(".").reduce((entry, key) => entry && entry[key], window.PORTFOLIO_DATA);
  if (typeof value === "string") node.alt = value;
});
document.querySelectorAll("[data-href]").forEach((node) => {
  const value = node.dataset.href.split(".").reduce((entry, key) => entry && entry[key], window.PORTFOLIO_DATA);
  if (typeof value === "string") node.href = value;
});

const projectsGrid = document.querySelector("[data-project-groups]");
if (projectsGrid) {
  const portfolioData = window.PORTFOLIO_DATA;
  if (!portfolioData || !Array.isArray(portfolioData.projects) || !portfolioData.projectsPage) {
    throw new Error("Project box data is missing from the portfolio.");
  }

  const { projects, projectsPage } = portfolioData;
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const groups = [
    { id: "university", label: projectsPage.universityGroup },
    { id: "team", label: projectsPage.teamGroup }
  ];

  if (projects.length !== 8 || projects.some((project) => !project.title || !project.description || !project.group || !project.boxIcon || !Array.isArray(project.tags)) ||
      projects.filter((project) => project.group === "university").length !== 3 ||
      projects.filter((project) => project.group === "team").length !== 5) {
    throw new Error("Project box data must include all eight projects, groups, and tags.");
  }

  projectsGrid.setAttribute("aria-label", projectsPage.projectGroupLabel);
  projectsGrid.innerHTML = groups.map((group) => {
    const items = projects.map((project, index) => ({ project, index })).filter(({ project }) => project.group === group.id);
    const boxes = items.map(({ project, index }) => {
      const title = project.boxTitle || project.title;
      const panelId = `project-box-panel-${index + 1}`;
      const image = project.image
        ? `<figure class="magic-box-art${project.imageFit === "contain" ? " is-contained" : ""}"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.boxImageAlt || project.imageAlt || "")}" loading="lazy" decoding="async">${project.boxImageCaption || project.imageCaption ? `<figcaption>${escapeHtml(project.boxImageCaption || project.imageCaption)}</figcaption>` : ""}</figure>`
        : `<div class="magic-box-art magic-box-icon-art" aria-hidden="true"><span>${escapeHtml(project.boxIcon)}</span></div>`;
      const tags = project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("");
      const repository = project.link
        ? `<a class="magic-box-repository" href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(projectsPage.repositoryLabel)}</a>`
        : "";

      return `<article class="magic-project-box">
        <button class="magic-box-lid" type="button" aria-expanded="false" aria-controls="${panelId}" aria-label="${escapeHtml(projectsPage.openBox)}: ${escapeHtml(title)}" data-open-label="${escapeHtml(projectsPage.openBox)}" data-close-label="${escapeHtml(projectsPage.closeBox)}" data-project-title="${escapeHtml(title)}">
          <span class="magic-box-gem" aria-hidden="true">${escapeHtml(project.boxIcon)}</span>
          <span class="magic-box-title">${escapeHtml(title)}</span>
          <span class="magic-box-action">${escapeHtml(projectsPage.openBox)}</span>
        </button>
        <div class="magic-box-content" id="${panelId}" hidden>
          ${image}
          <div class="magic-box-details">
            <h3>${escapeHtml(title)}</h3>
            <p class="magic-box-description">${escapeHtml(project.description)}</p>
            <ul class="magic-box-tags" aria-label="${escapeHtml(projectsPage.technologyTags)}">${tags}</ul>
            <p class="magic-box-role">${escapeHtml(project.role)}</p>
            ${repository}
          </div>
        </div>
      </article>`;
    }).join("");

    return `<section class="magic-project-group" data-project-group="${group.id}" aria-label="${escapeHtml(group.label)}">
      <h2 class="magic-project-group-label">${escapeHtml(group.label)}</h2>
      <div class="magic-project-grid">${boxes}</div>
    </section>`;
  }).join("");

  projectsGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".magic-box-lid");
    if (!button || !projectsGrid.contains(button)) return;

    const isOpen = button.getAttribute("aria-expanded") === "true";
    const box = button.closest(".magic-project-box");
    const panel = box.querySelector(".magic-box-content");
    button.setAttribute("aria-expanded", String(!isOpen));
    button.setAttribute("aria-label", `${isOpen ? button.dataset.openLabel : button.dataset.closeLabel}: ${button.dataset.projectTitle}`);
    button.querySelector(".magic-box-action").textContent = isOpen ? button.dataset.openLabel : button.dataset.closeLabel;
    box.classList.toggle("is-open", !isOpen);
    panel.hidden = isOpen;
  });
}

