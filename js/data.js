/* Shared portfolio copy for the normal site and game worlds. */
window.PORTFOLIO_DATA = {
  home: {
    kicker: "A curious mind in her making",
    title: "Hi, I’m Turkan.<br><span>I study IT at Ada University.</span>",
    intro: "I studied Computer Science at Holberton School on a 100% scholarship and graduated with 94%.",
    note: "Languages and tools: C, Python, JavaScript, HTML, CSS, Linux.",
    caption: "IT student · Ada University",
    glance: ["C", "Python", "JavaScript", "HTML · CSS · Linux"],
    welcomeKicker: "About me",
    welcome: "I study IT at Ada University.",
    gameTitle: "The first sparkle",
    gameLink: "Begin the adventure"
  },
  about: {
    kicker: "About me",
    title: "I study IT at Ada University.",
    intro: "I studied Computer Science at Holberton School on a 100% scholarship and graduated with 94%.",
    hackathonsTitle: "Hackathons and projects",
    hackathonsIntro: "My projects at Holberton School and the Urban Planning Ideathon.",
    hackathons: [
      { title: "Game Hackathon", text: "I gave the presentation and worked on the front end. TODO: date, team size, what we built." },
      { title: "Career AI", text: "Our team built a program that analyzes CVs. I worked as the front-end developer and built the front end. TODO: date, team size, technologies." },
      { title: "GoGarabakh", text: "A platform that brings together services in Karabakh. I worked on the front end. TODO: project link, technologies, team size." },
      { title: "Urban Planning Ideathon", text: "Our team of 5 took part. Our project was called “Növbədə sən”. The idea: a paper with a QR code is posted at stops, and people scan it to take a place in the queue. TODO: organizer, date, English name, my role." }
    ],
    cards: [
      "I study IT at Ada University.",
      "I studied Computer Science at Holberton School on a 100% scholarship and graduated with 94%.",
      "Languages and tools: C, Python, JavaScript, HTML, CSS, Linux.",
      "My hobbies are badminton and drawing."
    ]
  },
  projects: [
    { title: "Logic Gates", description: "We built AND, OR and NOT gates on a breadboard.", role: "Ada University · Project 1", image: "", imageAlt: "", screenshotNote: "[Image placeholder]" },
    { title: "Hour of AI", description: "We visited Children's Home No. 1 and taught the kids about algorithms using Bug Arena. We explained Random, Square, and Back and Forth. I explained the Square algorithm.", role: "Ada University · Project 2", image: "", imageAlt: "", screenshotNote: "[Image placeholder]" },
    { title: "Robotics", description: "We were given a robot built from LEGO and programmed it to drive along a Complex Path and a Square Path.", role: "Ada University · Project 3", image: "", imageAlt: "", screenshotNote: "[Image placeholder]" },
    { title: "Game Hackathon", description: "I gave the presentation and worked on the front end. TODO: date, team size, what we built.", role: "Holberton School", image: "", imageAlt: "", screenshotNote: "[Image placeholder]" },
    { title: "Career AI", description: "Our team built a program that analyzes CVs. I worked as the front-end developer and built the front end. TODO: date, team size, technologies.", role: "Hackathon", image: "", imageAlt: "", screenshotNote: "[Image placeholder]" },
    { title: "GoGarabakh", description: "A platform that brings together services in Karabakh. I worked on the front end. TODO: project link, technologies, team size.", role: "Final project · Holberton School", image: "", imageAlt: "", screenshotNote: "[Image placeholder]", link: "" },
    { title: "Urban Planning Ideathon", description: "Our team of 5 took part. Our project was called “Növbədə sən”. The idea: a paper with a QR code is posted at stops, and people scan it to take a place in the queue. TODO: organizer, date, English name, my role.", role: "Ideathon", image: "", imageAlt: "", screenshotNote: "[Team photo placeholder]" }
  ],
  projectsPage: {
    kicker: "Coursework",
    title: "Projects I’m learning through.",
    intro: "Projects from my IT studies at Ada University and Holberton School.",
    courseProject: "COURSE PROJECT",
    projectOne: "PROJECT 1",
    projectTwo: "PROJECT 2",
    projectThree: "PROJECT 3",
    upNext: "UP NEXT"
  },
  gameObjects: [
    {
      id: "education", icon: "📚", label: "Open the books", title: "A lesson in learning",
      body: "I study IT at Ada University. I studied Computer Science at Holberton School on a 100% scholarship and graduated with 94%. [Diploma image placeholder]",
      image: "", alt: "", x: 0.37, y: 0.59, walkX: 0.25, walkY: 0.89
    },
    {
      id: "skills", icon: "✎", label: "Read the blackboard", title: "Tools in my kit",
      body: "C, Python, JavaScript, HTML, CSS, Linux.",
      image: "", alt: "", x: 0.84, y: 0.56, walkX: 0.77, walkY: 0.79
    },
    {
      id: "projects", icon: "🏆", label: "Inspect the trophy shelf", title: "Projects and hackathons",
      body: "Logic Gates, Hour of AI, Robotics, Game Hackathon, Career AI, GoGarabakh, and Urban Planning Ideathon.",
      image: "", alt: "", x: 0.68, y: 0.65, walkX: 0.73, walkY: 0.91
    },
    {
      id: "outside-code", icon: "✧", label: "Browse the sketchbook", title: "Away from the screen",
      body: "My hobbies are badminton and drawing.",
      image: "", alt: "", x: 0.48, y: 0.7, walkX: 0.45, walkY: 0.92
    }
  ],
  worlds: {
    homeDoor: "ENTER THE CASTLE WORLD",
    homeTitle: "The little door to adventure",
    homeIntro: "Step through the glowing doorway and discover the Castle World.",
    castleTitle: "Castle World",
    castleKicker: "A new world opens",
    castleHeading: "Welcome to the<br><span>Castle World.</span>",
    castleIntro: "Explore the two castles, then follow the path to the mine where my skills and hobbies are waiting to be uncovered."
  },
  libraries: {
    school: {
      title: "School Library",
      subtitle: "HOLBERTON SCHOOL · NINE-MONTH CS PROGRAM",
      background: "picture/library.jpeg",
      intro: "My Holberton School projects.",
      items: [
        {
          id: "gogarabakh", icon: "📘", label: "GoGarabakh", title: "GoGarabakh · Hackathon",
          x: 0.38, y: 0.56, walkX: 0.23, walkY: 0.89,
          image: "", imageAlt: "",
          fields: [ { label: "Project", value: "A platform that brings together services in Karabakh." }, { label: "My role", value: "I worked on the front end." }, { label: "TODO", value: "Project link, technologies, team size." } ]
        },
        {
          id: "other-hackathons", icon: "🏆", label: "Career AI and Game Hackathon", title: "Career AI and Game Hackathon",
          x: 0.82, y: 0.55, walkX: 0.8, walkY: 0.88,
          image: "", imageAlt: "",
          fields: [ { label: "Career AI", value: "Our team built a program that analyzes CVs. I worked as the front-end developer and built the front end." }, { label: "TODO", value: "Date, team size, technologies." }, { label: "Game Hackathon", value: "I gave the presentation and worked on the front end." }, { label: "TODO", value: "Date, team size, what we built." } ]
        }
      ]
    },
    university: {
      title: "University Library",
      subtitle: "ADA UNIVERSITY · COURSE PROJECTS",
      background: "picture/projects.jpeg",
      intro: "Projects from my IT studies at Ada University.",
      items: [
        {
          id: "logic-gates", icon: "📗", label: "Project 1 · Logic Gates", title: "Project 1: Logic Gates",
          x: 0.22, y: 0.43, walkX: 0.18, walkY: 0.88,
          image: "", imageAlt: "",
          screenshotNote: "[Image placeholder]",
          fields: [
            { label: "Description", value: "We built AND, OR and NOT gates on a breadboard." },
            { label: "Image", value: "[Image placeholder]" }
          ]
        },
        {
          id: "hour-of-code", icon: "📙", label: "Project 2 · Hour of AI", title: "Project 2: Hour of AI",
          x: 0.78, y: 0.43, walkX: 0.82, walkY: 0.88,
          image: "", imageAlt: "",
          screenshotNote: "[Image placeholder]",
          fields: [
            { label: "Description", value: "We visited Children's Home No. 1 and taught the kids about algorithms using Bug Arena. We explained Random, Square, and Back and Forth. I explained the Square algorithm." },
            { label: "Image", value: "[Image placeholder]" }
          ]
        },
        {
          id: "robotics", icon: "🤖", label: "Project 3 · Robotics", title: "Project 3: Robotics",
          x: 0.53, y: 0.65, walkX: 0.54, walkY: 0.92,
          image: "", imageAlt: "",
          screenshotNote: "[Image placeholder]",
          fields: [
            { label: "Description", value: "We were given a robot built from LEGO and programmed it to drive along a Complex Path and a Square Path." },
            { label: "Image", value: "[Image placeholder]" }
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
    magicBag: {
      title: "Treasures",
      diamondLabel: "Battle diamonds",
      empty: "The mine is quiet. Dig at a buried sparkle to uncover your first treasure."
    },
    items: [
      { id: "skill-c", icon: "C", label: "C", title: "C", category: "Skill", description: "C", x: 0.1, y: 0.62, walkX: 0.1, walkY: 0.84 },
      { id: "skill-python", icon: "Py", label: "Python", title: "Python", category: "Skill", description: "Python", x: 0.28, y: 0.62, walkX: 0.28, walkY: 0.84 },
      { id: "skill-javascript", icon: "JS", label: "JavaScript", title: "JavaScript", category: "Skill", description: "JavaScript", x: 0.46, y: 0.62, walkX: 0.46, walkY: 0.84 },
      { id: "skill-html", icon: "5", label: "HTML", title: "HTML", category: "Skill", description: "HTML", x: 0.64, y: 0.62, walkX: 0.64, walkY: 0.84 },
      { id: "skill-css", icon: "3", label: "CSS", title: "CSS", category: "Skill", description: "CSS", x: 0.82, y: 0.62, walkX: 0.82, walkY: 0.84 },
      { id: "skill-linux", icon: "L", label: "Linux", title: "Linux", category: "Skill", description: "Linux", x: 0.1, y: 0.73, walkX: 0.1, walkY: 0.88 }
    ]
  },
  bossBattle: {
    timerSeconds: 99,
    ui: {
      intro: "A STARDUST DUEL", fight: "FIGHT!", you: "TURKAN · LIGHT FAIRY", queen: "THE ICE QUEEN",
      hp: "HP", round: "ROUND 01", fightLabel: "DUEL", choose: "Choose a light power.", powers: "LIGHT POWERS",
      basicAttack: "Basic Attack", free: "FREE", damage: "DAMAGE", attackTelegraph: "The Ice Queen sends an ice wave!",
      freezeTelegraph: "The Ice Queen casts a freezing burst!", enemyDamage: "The Ice Queen deals {damage} damage.",
      freezeDamage: "The freezing burst deals {damage} damage.",
      waiting: "Wait for the Ice Queen's turn · free", reviveKicker: "A memory from the Mine",
      resultKicker: "THE STARDUST DUEL", ko: "K.O.", win: "You win!", lose: "K.O.",
      winCopy: "You broke through the frost and protected your sparkle.", loseCopy: "Return to the Mine to uncover more skills and earn diamonds, or answer skill questions to restore HP.",
      retry: "Try again", return: "Return to Castle World", battleLabel: "Surprise boss battle against the Ice Queen",
      diamonds: "Battle diamonds", questionStatus: "Your mine memories may restore your light!", lowDiamonds: "No light powers available. Return to the Mine for diamonds.",
      victoryStatus: "The light wins!", defeatStatus: "The Ice Queen prevails.",
      wardReady: "Your ward is ready to soften the Ice Queen's next attack.",
      waitStatus: "You brace for the Ice Queen's next attack.", answerCorrect: "Correct! Your light returns: +{hp} HP.",
      answerWrong: "Not quite. No HP restored this time.", surpriseStatus: "Surprise! The Ice Queen challenges the light fairy.",
      victoryQuizKicker: "Final skill challenge", victoryQuizHint: "Answer one question correctly to claim victory.",
      victoryQuizTryAgain: "Not that one. Try the remaining skills.",
      cast: "The Ice Queen casts {attack}!", attackDamage: "{attack} deals {damage} damage.",
      wardDamage: "{attack} hits, but your ward absorbs {damage} damage.",
      powerDamage: "{power} deals {damage} damage.", powerUse: "{power}!", noTimer: "Time is up!"
    },
    title: "The Ice Queen's Challenge",
    playerHp: 100,
    queenHp: 100,
    diamondsPerTreasure: 2,
    reviveThreshold: 20,
    reviveAmount: 50,
    maxRevives: 2,
    learnedSkills: ["C", "Python", "JavaScript", "HTML", "CSS", "Linux"],
    notLearnedSkills: ["Java", "Ruby", "C++", "PHP"],
    attacks: [
      { id: "basic", name: "Basic Attack", cost: 0, damage: 8 },
      { id: "light-strike", name: "Light Strike", cost: 2, damage: 20 },
      { id: "sun-beam", name: "Sun Beam", cost: 4, damage: 35 }
    ],
    queenAttacks: [
      { name: "Frost Shards", damage: 38 },
      { name: "Glacier Wave", damage: 42 },
      { name: "Winter's Grasp", damage: 34 }
    ],
    questions: [
      { prompt: "Which of these did I NOT learn at Holberton?", answer: "Java" },
      { prompt: "Which skill is NOT in my learned list?", answer: "Ruby" },
      { prompt: "Which language did I NOT list among my skills?", answer: "C++" },
      { prompt: "Which one is not in my learned skills?", answer: "PHP" }
    ]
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

const projectsGrid = document.querySelector(".classic-project-grid");
if (projectsGrid && window.PORTFOLIO_DATA.projects) {
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  projectsGrid.innerHTML = window.PORTFOLIO_DATA.projects.map((project, index) => {
    const card = `<div class="project-placeholder">${escapeHtml(project.screenshotNote)}</div><div class="project-content"><div class="project-meta"><span>${index < 3 ? "ADA UNIVERSITY" : "PROJECT"}</span><span>${index < 3 ? `PROJECT ${index + 1}` : "PORTFOLIO"}</span></div><h2>${escapeHtml(project.title)}</h2><p>${escapeHtml(project.description)}</p><div class="project-footer"><span class="role-badge">${escapeHtml(project.role)}</span>${project.link ? `<span class="text-link">View project ↗</span>` : ""}</div></div>`;
    return project.link ? `<a class="project-card" href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer">${card}</a>` : `<article class="project-card">${card}</article>`;
  }).join("");
}

