// Copy and configuration shared by the classic portfolio and game scenes.
/* Shared portfolio copy for the normal site and game worlds. */
window.PORTFOLIO_DATA = {
  home: {
    kicker: "A curious mind in her making",
    title: "Hi, I’m Turkan.<br><span>First-year IT student at ADA University.</span>",
    intro: "I study Information Technology at ADA University. I completed Holberton School’s Computer Science program with a 94% final grade on a 100% scholarship.",
    classicIntro: "Hi, I'm Türkan. I'm a first-year IT student at ADA University, expecting to graduate in 2030. I'm only at the start of my road, but it looks bright from here.",
    note: "C | Python | JavaScript | React | HTML5 | CSS3 | Linux | Git | GitHub | VS Code | Cursor",
    caption: "First-year IT student · ADA University",
    glance: ["C · Python", "JavaScript · React", "HTML5 · CSS3 · Linux", "GitHub"],
    welcomeKicker: "About me",
    welcome: "I study Information Technology at ADA University and completed Holberton School’s Computer Science program with a 94% final grade.",
    gameTitle: "The first sparkle",
    gameLink: "Begin the adventure",
    sceneHint: "Hint: Walk to the glowing Castle gate to start your journey."
  },
  about: {
    kicker: "My journey · information technology",
    title: "My journey in IT.",
    intro: "I study Information Technology at ADA University. I completed Holberton School’s Computer Science program on a 100% scholarship, with a 94% final grade.",
    educationTitle: "Where I’ve studied",
    education: [
      { label: "CURRENT STUDIES", title: "ADA University", detail: "Information Technology (2025-2030)", result: "I entered ADA University in 2025 after studying in the EAP program, and I'm now in my first year as an IT student." },
      { label: "COMPLETED PROGRAM", title: "Holberton School", detail: "Computer Science", result: "Completed on a 100% scholarship, graduated with 94%." },
      { label: "COMPLETED PROGRAM", title: "Ingress Academy", detail: "IT Specialist", result: "I completed the IT Specialist program to build a strong base for my career." }
    ],
    skillGroups: {
      programming: ["C", "Python", "JavaScript"],
      web: ["React", "HTML5", "CSS3"],
      tools: ["Linux", "Git", "GitHub", "VS Code", "Cursor"],
      itSpecialistTraining: ["Computer hardware", "Operating systems", "Virtualization", "Networking"],
      soft: ["Problem-solving", "Teamwork", "Critical thinking", "Adaptability", "Presentation skills"],
      languages: ["Azerbaijani · Native", "English · Intermediate (B1)", "Korean · Beginner"]
    },
    skillsLabel: "Skills",
    skillsHeading: "Skills, tools, and languages",
    programmingLabel: "Programming",
    webLabel: "Web",
    toolsLabel: "Technical tools",
    itSpecialistTrainingLabel: "IT Specialist Training · Ingress Academy",
    ingressSkillsLabel: "Course skills",
    softSkillsLabel: "Soft skills",
    languagesLabel: "Languages",
    experienceTitle: "Projects & experience",
    experienceIntro: "Projects and team events from my studies.",
    experience: [
      { category: "HOLBERTON · 24-HOUR GAMEHATON", title: "Encore", text: "My team built Encore, a web application, from scratch during Holberton’s 24-hour GameHaton. I worked on the front end, helped develop the project concept, and coordinated the pitch presentation.", role: "Frontend · presentation and team coordination" },
      { category: "HOLBERTON · FINAL PROJECT", title: "GoKarabakh", text: "GoKarabakh is a tourism and service platform from my Holberton School final project. I built responsive interfaces and interactive web views. I worked with the team using Git and GitHub to integrate the frontend and deliver the release.", role: "Frontend Developer" },
      { category: "YOUTH FOUNDATION · IDEATHON", title: "“Növbədə sən”", text: "Our team of 5 took part in the Youth Foundation’s “Human-Centered Cities” Ideathon. We developed a QR queue concept for bus stops: people scan a posted code to take a place in line. I contributed to concept and product ideation.", role: "Team member · concept and product ideation" }
    ],
    volunteer: {
      category: "VOLUNTEER",
      title: "Alheraz Group · Karting Event",
      text: "I helped organize an Alheraz Group karting event, guided participants, and coordinated with other teams.",
      role: "Volunteer",
      image: "images/projects/alhezars.jpeg",
      imageAlt: "Graphic with the word Volunteer and colorful raised hands.",
      imageCaption: "Alheraz Group · Karting Event"
    },
    hobbies: "Outside class, I make time for badminton and drawing.",
    heroTags: ["Computer Science", "IT Specialist Training"]
  },
  projects: [
    { title: "Logic Gates", group: "university", boxIcon: "⊳", tags: ["AND", "OR", "NOT"], description: "In this project we built AND, OR and NOT logic gates on a breadboard, using LEDs, transistors and resistors. We worked as a team and finished the project together. I was the team leader and built the OR gate. I also edited about half of the project video.", role: "Ada University · Project 1", image: "images/projects/project_1.jpg", imageAlt: "Team photo from the Logic Gates project.", imageCaption: "Logic Gates", video: "https://youtu.be/qCbFAT3L8-U?si=jrjMcKtAnC06nl0p" },
    { title: "Hour of AI", group: "university", boxIcon: "✧", tags: ["Bug Arena", "Algorithms"], description: "We visited Children's Home No. 1, which we chose because we felt the children there needed this kind of activity more. We introduced them to Bug Arena and explained what an algorithm is. I explained the Square algorithm to the children, and I also helped with editing the project video.", role: "Ada University · Project 2", image: "images/projects/project_2.jpg", imageAlt: "Image from the Hour of AI project.", imageCaption: "Hour of AI", video: "https://youtu.be/IEVpVx6bn1g", imageFit: "contain" },
    { title: "Robotics", group: "university", boxIcon: "⚙", tags: ["LEGO", "Complex Path", "Square Path"], description: "The goal was to give a ready-made LEGO robot code so it could complete a Complex Path and a Square Path. We wrote the code in MakeCode, downloaded it, and tested it on the robot. I also helped edit the project video.", role: "Ada University · Project 3", image: "images/projects/project_3.jpg", imageAlt: "A LEGO robot following a taped path on the floor.", imageCaption: "Robotics", video: "https://youtu.be/y-geQwusOCI?si=lejBto_P8vUhdj-e" },
    { title: "Encore · GameHaton", group: "team", boxIcon: "🎮", tags: ["24-hour hackathon", "Web application", "Presentation"], description: "Our team built Encore, a web application, from scratch during Holberton’s 24-hour GameHaton. I worked on the front end, helped develop the project concept, and coordinated the pitch presentation.", role: "Holberton School · Frontend and presentation", image: "images/projects/gamehaton.png", imageAlt: "GameHaton controller and puzzle-piece artwork", imageCaption: "Encore · GameHaton", imageFit: "contain", link: "https://github.com/BL4Y3-exe/GameHaton", linkLabel: "View on GitHub" },
    { title: "GoKarabakh", group: "team", boxIcon: "🧭", tags: ["Tourism", "Services", "Frontend"], description: "GoKarabakh is a tourism and service platform from my Holberton School final project. I built responsive interfaces and interactive web views. I worked with the team using Git and GitHub to integrate the frontend and deliver the release.", role: "Holberton School · Frontend Developer", image: "images/projects/gokarabakh.png", imageAlt: "GoKarabakh homepage screenshot", imageCaption: "GoKarabakh", imageFit: "contain", link: "https://gokarabakh.kerimvtamerlan.workers.dev/", linkLabel: "View project" },
    { title: "“Növbədə sən”", group: "team", boxIcon: "⌗", tags: ["QR code", "Queue access", "Product ideation"], description: "Our team of 5 took part in the Youth Foundation’s “Human-Centered Cities” Ideathon. We developed a QR queue concept for bus stops: people scan a posted code to take a place in line. I contributed to concept and product ideation.", role: "Youth Foundation · Human-Centered Cities Ideathon", image: "images/projects/ideahaton.jpeg", imageAlt: "Urban Planning Ideathon team photo", imageCaption: "Youth Foundation Ideathon" }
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
    technologyTags: "Project themes and tools",
    repositoryLabel: "GitHub repository ↗",
    videoLabel: "Watch project video ↗",
  },
  gameObjects: [
    {
      id: "education", icon: "📚", label: "Open the books", title: "A lesson in learning",
      body: "I study Information Technology at ADA University. I completed Holberton School’s Computer Science program on a 100% scholarship, with a 94% final grade. I also completed Ingress Academy’s IT Specialist Training Program in computer hardware, operating systems, virtualization, and networking.",
      image: "images/profile/turkan-portrait.jpg", alt: "Turkan outdoors in a yellow top", x: 0.37, y: 0.59, walkX: 0.25, walkY: 0.89
    },
    {
      id: "skills", icon: "✎", label: "Read the blackboard", title: "Tools in my kit",
      body: "My programming and web skills include C, Python, JavaScript, React, HTML5, and CSS3. My tools include Linux, Git, GitHub, VS Code, and Cursor. My IT Specialist Training at Ingress Academy covered computer hardware, operating systems, virtualization, and networking.",
      image: "images/backgrounds/skills.jpeg", alt: "A visual from Turkan’s skills portfolio", x: 0.84, y: 0.56, walkX: 0.77, walkY: 0.79
    },
    {
      id: "projects", icon: "🏆", label: "Inspect the trophy shelf", title: "Projects and hackathons",
      body: "Logic Gates, Hour of AI, Robotics, Encore at GameHaton, GoKarabakh, and the “Növbədə sən” Ideathon.",
      image: "images/projects/project_1.jpg", alt: "Turkan and her teammates working together on a university project", x: 0.68, y: 0.65, walkX: 0.73, walkY: 0.91
    },
    {
      id: "outside-code", icon: "✧", label: "Browse the sketchbook", title: "Away from the screen",
      body: "Outside class and projects, I enjoy badminton and drawing.",
      image: "images/profile/personality.jpeg", alt: "Turkan’s original fairy character concept", x: 0.48, y: 0.7, walkX: 0.45, walkY: 0.92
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
      subtitle: "HOLBERTON SCHOOL · COMPUTER SCIENCE",
      background: "images/backgrounds/library.jpeg",
      intro: "My Holberton School projects.",
      hint: "Hint: Walk around the library floor and open a project shelf to read its card.",
      items: [
        {
          id: "gamehaton", icon: "🎮", label: "GameHaton", title: "GameHaton · Game Hackathon",
          x: 0.82, y: 0.55, walkX: 0.8, walkY: 0.88,
          image: "images/projects/gamehaton.png", imageAlt: "GameHaton controller and puzzle-piece artwork", imageFit: "contain",
          fields: [ { label: "Project", value: "Our team built Encore, a web application, from scratch during a 24-hour hackathon." }, { label: "My role", value: "I worked on the front end, helped develop the concept, and coordinated the pitch presentation." } ],
          link: "https://github.com/BL4Y3-exe/GameHaton", linkLabel: "View on GitHub ↗"
        },
        {
          id: "gogarabakh", icon: "🧭", label: "GoKarabakh", title: "GoKarabakh",
          x: 0.53, y: 0.69, walkX: 0.51, walkY: 0.89,
          image: "images/projects/gokarabakh.png", imageAlt: "GoKarabakh homepage screenshot", imageFit: "contain",
          fields: [ { label: "What we built", value: "A platform that brings together services in Karabakh." }, { label: "My role", value: "Frontend Developer." } ],
          link: "https://gokarabakh.kerimvtamerlan.workers.dev/", linkLabel: "View project ↗"
        },
        {
          id: "ideathon", icon: "⌗", label: "IdeaHaton", title: "IdeaHaton · “Növbədə sən”",
          x: 0.28, y: 0.58, walkX: 0.28, walkY: 0.89,
          image: "images/projects/ideahaton.jpeg", imageAlt: "Urban Planning Ideathon team photo",
          fields: [
            { label: "Project", value: "“Növbədə sən” at the Youth Foundation’s “Human-Centered Cities” Ideathon. Our team had 5 members." },
            { label: "Idea", value: "Papers with QR codes are posted at stops. People scan a code to take a place in the queue." },
            { label: "My role", value: "Team member focused on concept and product ideation." }
          ]
        }
      ]
    },
    university: {
      title: "University Library",
      subtitle: "ADA UNIVERSITY · COURSE PROJECTS",
      background: "images/backgrounds/projects.jpeg",
      intro: "Projects from my IT studies at ADA University.",
      hint: "Hint: Open each of the 3 project cards to collect its knowledge crystal.",
      crystalIds: ["logic-gates", "hour-of-code", "robotics"],
      items: [
        {
          id: "logic-gates", icon: "📗", label: "Project 1 · Logic Gates", title: "Project 1: Logic Gates",
          x: 0.22, y: 0.43, walkX: 0.18, walkY: 0.88,
          image: "images/projects/project_1.jpg", imageAlt: "Turkan and teammates working at a lab table for their Logic Gates project.",
          screenshotNote: "Team photo from the Logic Gates project.",
          fields: [
            { label: "Description", value: "In this project we built AND, OR and NOT logic gates on a breadboard, using LEDs, transistors and resistors. We worked as a team and finished the project together. I was the team leader and built the OR gate. I also edited about half of the project video." }
          ],
          video: "https://youtu.be/qCbFAT3L8-U?si=jrjMcKtAnC06nl0p"
        },
        {
          id: "hour-of-code", icon: "📙", label: "Project 2 · Hour of AI", title: "Project 2: Hour of AI",
          x: 0.78, y: 0.43, walkX: 0.82, walkY: 0.88,
          image: "images/projects/project_2.jpg", imageAlt: "Hour of AI project image", imageFit: "contain",
          screenshotNote: "Hour of AI",
          fields: [
            { label: "Description", value: "We visited Children's Home No. 1, which we chose because we felt the children there needed this kind of activity more. We introduced them to Bug Arena and explained what an algorithm is. I explained the Square algorithm to the children, and I also helped with editing the project video." }
          ],
          video: "https://youtu.be/IEVpVx6bn1g"
        },
        {
          id: "robotics", icon: "🤖", label: "Project 3 · Robotics", title: "Project 3: Robotics",
          x: 0.53, y: 0.65, walkX: 0.54, walkY: 0.92,
          image: "images/projects/project_3.jpg", imageAlt: "A LEGO robot following a taped path on the floor.",
          screenshotNote: "LEGO robot completing the robotics path challenge.",
          fields: [
            { label: "Description", value: "The goal was to give a ready-made LEGO robot code so it could complete a Complex Path and a Square Path. We wrote the code in MakeCode, downloaded it, and tested it on the robot. I also helped edit the project video." }
          ],
          video: "https://youtu.be/y-geQwusOCI?si=lejBto_P8vUhdj-e"
        }
      ]
    }
  },
  skillsScene: {
    title: "The Skill Mine",
    subtitle: "SKILLS AND HOBBIES · UNEARTHED ONE BY ONE",
    background: "images/backgrounds/skills.jpeg",
    intro: "Take the pickaxe and uncover my skills and hobbies, one buried sparkle at a time.",
    sceneHint: "Hint: Click a buried sparkle to dig, then read the skill card you uncover.",
    revealClose: "Close skill card",
    magicBag: {
      title: "Treasures",
      diamondLabel: "Battle diamonds",
      empty: "The mine is quiet. Dig at a buried sparkle to uncover your first treasure.",
      resetLabel: "Reset Mine progress",
      resetConfirm: "Reset all Mine skills and the diamonds earned from them? You can dig for them again. Other game progress will stay saved."
    },
    items: [
      { id: "skill-c", icon: "C", label: "C", title: "C", category: "Skill", description: "A low-level language for programs close to the hardware.", x: 0.28, y: 0.38, mobile: { x: 0.50, y: 0.40 }, compact: { x: 0.50, y: 0.48 }, walkX: 0.13, walkY: 0.84 },
      { id: "skill-python", icon: "Py", label: "Python", title: "Python", category: "Skill", description: "A general-purpose language for scripts, data, and back-end work.", x: 0.50, y: 0.46, mobile: { x: 0.90, y: 0.48 }, compact: { x: 0.90, y: 0.54 }, walkX: 0.37, walkY: 0.84 },
      { id: "skill-javascript", icon: "JS", label: "JavaScript", title: "JavaScript", category: "Skill", description: "A programming language that makes websites interactive on the front end.", x: 0.72, y: 0.38, mobile: { x: 0.50, y: 0.56 }, compact: { x: 0.50, y: 0.60 }, walkX: 0.63, walkY: 0.84 },
      { id: "skill-html", icon: "5", label: "HTML", title: "HTML", category: "Skill", description: "The structure of web pages.", x: 0.91, y: 0.38, mobile: { x: 0.90, y: 0.56 }, compact: { x: 0.90, y: 0.60 }, walkX: 0.87, walkY: 0.84 },
      { id: "skill-css", icon: "3", label: "CSS", title: "CSS", category: "Skill", description: "Styles and lays out web pages.", x: 0.12, y: 0.68, mobile: { x: 0.23, y: 0.72 }, compact: { x: 0.23, y: 0.72 }, walkX: 0.17, walkY: 0.84 },
      { id: "skill-linux", icon: "L", label: "Linux", title: "Linux", category: "Skill", description: "An operating system used for servers and development.", x: 0.33, y: 0.68, mobile: { x: 0.90, y: 0.72 }, compact: { x: 0.90, y: 0.72 }, walkX: 0.41, walkY: 0.88 },
      { id: "skill-hardware", icon: "HW", label: "Computer Hardware", title: "Computer Hardware", category: "Ingress Academy course", description: "The physical parts of a computer and how they work together.", x: 0.69, y: 0.68, mobile: { x: 0.23, y: 0.87 }, compact: { x: 0.23, y: 0.84 }, walkX: 0.65, walkY: 0.88 },
      { id: "skill-operating-systems", icon: "OS", label: "Operating Systems", title: "Operating Systems", category: "Ingress Academy course", description: "Software that manages computer hardware and applications.", x: 0.90, y: 0.68, mobile: { x: 0.90, y: 0.87 }, compact: { x: 0.90, y: 0.84 }, walkX: 0.89, walkY: 0.88 }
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
      exitGame: "Back to Portfolio",
      touchDodge: "DODGE",
      touchDodgeLabel: "Dodge away from the Ice Queen",
      freeMove: "",
      superCostFormat: "{diamonds} 💎",
      moveKeys: { punch: "Z", kick: "X", light: "C", special: "↓ + → + Z", super: "V" },
      playerHp: "LIGHT",
      queenHp: "FROST",
      round: "ROUND {round} / {total}",
      score: "WINS {player} — {queen}",
      timer: "TIME",
      diamonds: "DIAMONDS",
      power: "STARDUST",
      powerReady: "STARDUST FULL",
      combo: "HIT STREAK ×{count}",
      practiceTitle: "Before the first bell",
      practiceHint: "Move with A/D, jump with W, block with S, dodge with Shift, and attack with Z/X. C and ↓ + → + Z use diamonds. V costs 3 diamonds.",
      startFight: "Start the duel",
      skipFight: "Skip fight, show CV",
      introRound: "ROUND {round} — FIGHT!",
      fight: "FIGHT!",
      warning: "{attack} is winding up — react now!",
      phaseChange: "PHASE {phase} · {name}",
      guardSuccess: "You guarded {damage} damage.",
      hitPlayer: "{attack} lands for {damage}.",
      hitQueen: "{attack} connects for {damage}.",
      blockedQueen: "The Queen read that repeated move and blocked it.",
      queenGuard: "The Ice Queen guards!",
      queenDash: "The Ice Queen slips away!",
      noDiamonds: "Not enough diamonds for {move}. Collect more in the Mine.",
      noPower: "Aurora Break costs 3 diamonds.",
      superReady: "Your Stardust meter is full.",
      outOfRange: "Move closer to land that strike.",
      projectileLaunched: "{move} is flying toward the Ice Queen!",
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
      difficultyTitle: "Choose difficulty",
      difficultyEasy: "Easy",
      difficultyNormal: "Normal",
      difficultyHard: "Hard",
      move: "Move",
      jump: "Jump",
      block: "Block",
      punch: "Punch",
      kick: "Kick",
      light: "Light power",
      special: "Special",
      super: "Super",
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
      cvAlt: "Open Turkan's CV in a new tab",
      diamondQuestionKicker: "Starlight reserve",
      diamondQuestionTitle: "Your diamonds are spent. Answer a skills question to continue.",
      diamondQuestionCorrect: "Correct! +{diamonds} diamonds. The fight continues.",
      diamondQuestionWrong: "Not quite. The Ice Queen wins this round.",
      diamondReward: 4,
      comebackKicker: "A little starlight remains",
      comebackTitle: "Quick portfolio question",
      comebackCorrect: "Correct! +{diamonds} diamond, +{hp} HP, and {stardust} Stardust.",
      comebackWrong: "Not quite. The duel continues.",
      comebackClose: "Continue the duel",
      comebackDiamondReward: 1,
      comebackHpRestore: 50, // Old -> new: 18 -> 50 HP on a correct comeback answer.
      comebackStardustRestore: 20,
      skillHeal: "Python restores {amount} HP!"
    },
    realTime: {
      // Tune battle numbers here; Normal is the fixed duel preset shown to players.
      playerHp: 100,
      queenHp: 135,
      totalRounds: 1,
      winsToMatch: 1,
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
        doubleTapMilliseconds: 260,
        blockDamageMultiplier: 0.58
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
        // Previously reduced special damage is preserved: Dawnflare 30 -> 27, Aurora 58 -> 48.
        punch: {
          name: "Radiant Jab", damage: 9, diamondCost: 0, range: 158,
          windupMilliseconds: 95, activeMilliseconds: 90, recoveryMilliseconds: 260,
          knockback: 20, energyGain: 10, comboWindowMilliseconds: 820
        },
        kick: {
          name: "Comet Kick", damage: 14, diamondCost: 0, range: 180,
          windupMilliseconds: 190, activeMilliseconds: 120, recoveryMilliseconds: 370,
          knockback: 34, energyGain: 14, comboWindowMilliseconds: 820
        },
        light: {
          name: "Prism Bolt", damage: 22, diamondCost: 2, type: "projectile", projectileSpeed: 820, projectileRadius: 20,
          windupMilliseconds: 260, activeMilliseconds: 110, recoveryMilliseconds: 440,
          knockback: 48, energyGain: 18, comboWindowMilliseconds: 900
        },
        special: {
          name: "Dawnflare Arc", damage: 27, diamondCost: 3, type: "projectile", projectileSpeed: 790, projectileRadius: 24,
          windupMilliseconds: 340, activeMilliseconds: 140, recoveryMilliseconds: 560,
          knockback: 65, energyGain: 22, comboWindowMilliseconds: 950
        },
        super: {
          name: "Aurora Break", damage: 48, diamondCost: 3, type: "projectile", projectileSpeed: 900, projectileRadius: 30,
          windupMilliseconds: 520, activeMilliseconds: 180, recoveryMilliseconds: 780,
          knockback: 100, energyGain: 0, comboWindowMilliseconds: 1200
        }
      },
      queenAI: {
        moveSpeed: 148,
        approachDistance: 330,
        retreatDistance: 152,
        decisionMilliseconds: 220,
        attackCooldownMilliseconds: 450,
        reactWindowMilliseconds: 220,
        blockRepeatedMoveAt: 3,
        blockDurationMilliseconds: 650,
        blockDamageMultiplier: 0.3,
        reactionBlockCooldownMilliseconds: 900,
        dashSpeed: 530,
        dashDistance: 150,
        dashDurationMilliseconds: 230,
        projectileSpeed: 465,
        projectileRadius: 22,
        projectileLifeMilliseconds: 1800,
        projectileStartHeight: 62,
        minimumBlockedDamage: 1,
        // More possible choices add attack variety; a small repeat chance keeps patterns less predictable.
        attackOrderChoices: 2,
        attackRepeatChance: 0.12
      },
      // Easy is forgiving, Normal is the default, and Hard keeps the original challenge.
      difficultyDefault: "normal",
      difficultyModes: {
        easy: {
          playerHp: 145, queenHp: 88, playerDamageMultiplier: 1.24,
          queenDamageMultiplier: 0.62, queenWindupMultiplier: 1.4,
          queenCooldownMultiplier: 1.32, queenDecisionMultiplier: 1.3,
          queenReactWindowMultiplier: 0.72, queenReactionCooldownMultiplier: 1.5,
          queenPhaseSpeedMultiplier: 0.86, blockDamageMultiplier: 0.28,
          dashMilliseconds: 260, dashCooldownMilliseconds: 300,
          diamondCostMultiplier: 0.65
        },
        normal: {
          // Old -> new Normal tuning: Queen HP 150 -> 145; player damage x1.05 -> x1.10;
          // Queen damage x0.86 -> x0.80; cooldown and decision multipliers x1.08 -> x1.12 (slower);
          // phase speed x0.94 -> x0.90. Major attack wind-up remains x1.00.
          // Diamond costs: Prism Bolt 3 -> 2; Aurora Break 4 -> 3. Easy/Hard remain distinct.
          playerHp: 125, queenHp: 145, playerDamageMultiplier: 1.1,
          queenDamageMultiplier: 0.8, queenWindupMultiplier: 1,
          queenCooldownMultiplier: 1.12, queenDecisionMultiplier: 1.12,
          queenReactWindowMultiplier: 0.8, queenReactionCooldownMultiplier: 1.3,
          queenPhaseSpeedMultiplier: 0.9, blockDamageMultiplier: 0.38,
          dashMilliseconds: 225, dashCooldownMilliseconds: 350,
          diamondCostMultiplier: 1
        },
        hard: {
          playerHp: 110, queenHp: 132, playerDamageMultiplier: 1,
          queenDamageMultiplier: 0.94, queenWindupMultiplier: 1.06,
          queenCooldownMultiplier: 1.08, queenDecisionMultiplier: 1,
          queenReactWindowMultiplier: 0.94, queenReactionCooldownMultiplier: 1.08,
          queenPhaseSpeedMultiplier: 1.04, blockDamageMultiplier: 0.48,
          dashMilliseconds: 195, dashCooldownMilliseconds: 410,
          diamondCostMultiplier: 1
        }
      },
      // Mine skills now support combat without adding extra skill buttons to the arena.
      skills: {
        "skill-python": { healAmount: 18, healTriggerHp: 38 },
        "skill-c": { blockDamageMultiplier: 0.25 },
        "skill-javascript": { dashCooldownMultiplier: 0.78 },
        "skill-html": { diamondDiscount: 1 },
        "skill-css": { playerDamageMultiplier: 1.1 },
        "skill-linux": { blockDamageMultiplier: 0.3 }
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
      ]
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
    ],
    lowHpQuiz: {
      triggerHp: 25,
      // Correct answers restore up to 50 HP once per battle; the pool is simple skill and project recall.
      questions: [
        { prompt: "Which of these did I learn at Holberton?", options: ["Python", "Java", "Docker", "Swift"], answer: "Python" },
        { prompt: "Which of these did I learn at Holberton?", options: ["C", "Java", "Docker", "Swift"], answer: "C" },
        { prompt: "Which of these did I learn at Holberton?", options: ["JavaScript", "Java", "Docker", "Swift"], answer: "JavaScript" },
        { prompt: "Which web skill is on my skills list?", options: ["HTML", "Java", "Docker", "Swift"], answer: "HTML" },
        { prompt: "Which tool is on my skills list?", options: ["Linux", "Docker", "Swift", "Java"], answer: "Linux" },
        { prompt: "Which topic did I study at Ingress Academy?", options: ["Virtualization", "Docker", "Swift", "Java"], answer: "Virtualization" },
        { prompt: "Which topic did I study at Ingress Academy?", options: ["Computer hardware", "Docker", "Swift", "Java"], answer: "Computer hardware" },
        { prompt: "Which project did I build with a LEGO robot?", options: ["Robotics", "Logic Gates", "Hour of AI", "GoKarabakh"], answer: "Robotics" },
        { prompt: "Which project did I explain the Square algorithm in?", options: ["Hour of AI", "Robotics", "Logic Gates", "GoKarabakh"], answer: "Hour of AI" },
        { prompt: "What was my role in the Logic Gates project?", options: ["Team leader; I built the OR gate", "I explained the Square algorithm", "I coded a LEGO robot in MakeCode", "I built GoKarabakh"], answer: "Team leader; I built the OR gate" }
      ]
    },
    questions: [
      { prompt: "Which of these did I learn at Holberton?", options: ["Python", "Java", "Docker", "Swift"], answer: "Python" },
      { prompt: "Which of these did I learn at Holberton?", options: ["JavaScript", "Java", "Docker", "Swift"], answer: "JavaScript" },
      { prompt: "Which of these did I learn at Holberton?", options: ["C", "Java", "Docker", "Swift"], answer: "C" },
      { prompt: "Which topic did I study at Ingress Academy?", options: ["Networking", "Docker", "Swift", "Java"], answer: "Networking" },
      { prompt: "Which project did I build with a LEGO robot?", options: ["Robotics", "Logic Gates", "Hour of AI", "GoKarabakh"], answer: "Robotics" },
      { prompt: "Which project did I explain the Square algorithm in?", options: ["Hour of AI", "Robotics", "Logic Gates", "GoKarabakh"], answer: "Hour of AI" }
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
      href: "docs/turkan-baghirzade-resume.pdf",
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
  contact: {
    navLabel: "Contact",
    kicker: "CONTACT",
    title: "Find me online.",
    intro: "You can find my professional profiles here.",
    githubLabel: "GitHub",
    githubUrl: "https://github.com/TurkanBaghirzade",
    linkedinLabel: "LinkedIn",
    linkedinUrl: "https://linkedin.com/in/turkan-baghirzade-514835374"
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

const ingressSkillCards = document.querySelector("[data-ingress-skill-cards]");
if (ingressSkillCards) {
  const skills = window.PORTFOLIO_DATA.skillsScene.items.filter((skill) => skill.category === "Ingress Academy course");
  const escapeSkillText = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  ingressSkillCards.innerHTML = skills.map((skill, index) => {
    const descriptionId = `ingress-skill-description-${index + 1}`;
    return `<article class="journey-ingress-skill"><button type="button" class="journey-ingress-skill-button" aria-expanded="false" aria-controls="${descriptionId}">${escapeSkillText(skill.title)}</button><p id="${descriptionId}" class="journey-ingress-skill-description" hidden>${escapeSkillText(skill.description)}</p></article>`;
  }).join("");
  ingressSkillCards.addEventListener("click", (event) => {
    const button = event.target.closest(".journey-ingress-skill-button");
    if (!button || !ingressSkillCards.contains(button)) return;
    const description = document.getElementById(button.getAttribute("aria-controls"));
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    description.hidden = expanded;
  });
}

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

  if (projects.length !== 6 || projects.some((project) => !project.title || !project.description || !project.group || !project.boxIcon || !Array.isArray(project.tags)) ||
      projects.filter((project) => project.group === "university").length !== 3 ||
      projects.filter((project) => project.group === "team").length !== 3) {
    throw new Error("Project cards must include six projects, their groups, and tags.");
  }

  projectsGrid.setAttribute("aria-label", projectsPage.projectGroupLabel);
  projectsGrid.innerHTML = groups.map((group) => {
    const items = projects.map((project, index) => ({ project, index })).filter(({ project }) => project.group === group.id);
    const boxes = items.map(({ project, index }) => {
      const title = project.boxTitle || project.title;
      const panelId = `project-box-panel-${index + 1}`;
      const preview = project.image
        ? `<img class="magic-box-preview${project.imageFit === "contain" ? " is-contained" : ""}" src="${escapeHtml(project.image)}" alt="" aria-hidden="true" loading="lazy" decoding="async">`
        : "";
      const image = project.image
        ? `<figure class="magic-box-art${project.imageFit === "contain" ? " is-contained" : ""}"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.boxImageAlt || project.imageAlt || "")}" loading="lazy" decoding="async">${project.boxImageCaption || project.imageCaption ? `<figcaption>${escapeHtml(project.boxImageCaption || project.imageCaption)}</figcaption>` : ""}</figure>`
        : `<div class="magic-box-art magic-box-icon-art" aria-hidden="true"><span>${escapeHtml(project.boxIcon)}</span></div>`;
      const tags = project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("");
      const repository = project.link
        ? `<a class="magic-box-repository" href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.linkLabel || projectsPage.repositoryLabel)}</a>`
        : "";
      const video = project.video
        ? `<a class="magic-box-repository magic-box-video" href="${escapeHtml(project.video)}" target="_blank" rel="noopener noreferrer">${escapeHtml(projectsPage.videoLabel)}</a>`
        : "";

      return `<article class="magic-project-box">
        <button class="magic-box-lid${preview ? " has-preview" : ""}" type="button" aria-expanded="false" aria-controls="${panelId}" aria-label="${escapeHtml(projectsPage.openBox)}: ${escapeHtml(title)}" data-open-label="${escapeHtml(projectsPage.openBox)}" data-close-label="${escapeHtml(projectsPage.closeBox)}" data-project-title="${escapeHtml(title)}">
          ${preview}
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
            ${video}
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
