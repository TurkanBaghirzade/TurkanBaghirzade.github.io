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
    gameLink: "Begin the adventure"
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
    { title: "Logic Gates", description: "For Project 1, I built the OR gate and helped edit the project.", role: "ADA University · Project 1", image: "picture/projects_pictures/project_1.jpg", imageAlt: "Turkan and her teammates working together at a lab table for their Logic Gates project.", imageCaption: "Logic Gates · team project" },
    { title: "Hour of Code · Bug Arena", description: "For Project 2, we visited Children’s Home No. 1 and used Bug Arena to teach algorithms. I explained the Square algorithm; our lessons also included Random and Back and Forth.", role: "ADA University · Project 2", image: "picture/projects_pictures/project_2.jpg", imageAlt: "Turkan and her teammates presenting their Hour of Code lesson in front of an ADA University projection.", imageCaption: "Hour of Code · teaching algorithms", imageFit: "contain" },
    { title: "Robotics", description: "For Project 3, we programmed a LEGO robot to follow a Complex Path and a Square Path.", role: "ADA University · Project 3", image: "picture/projects_pictures/project_3.jpg", imageAlt: "A LEGO robotics project following a taped path across the floor.", imageCaption: "Robotics · LEGO path challenge" },
    { title: "CareerAI · CV Planning and Mock Interviews", description: "A platform focused on CV planning and mock-interview practice. I worked on the backend and frontend, building the interface with React and CSS.", role: "Frontend and backend developer · React, CSS", link: "https://github.com/EugeneKhalizade/CareerAI" },
    { title: "Encore · Gameathon", description: "A game-discovery web app from a 24-hour gameathon. It helps players rediscover games they own, track free games and discounts, and decide what to play next. I contributed to the web app and presented the idea.", role: "Presentation and coordination · 24-hour team project", link: "https://github.com/BL4Y3-exe/GameHaton" },
    { title: "GoGarabakh", description: "A Karabakh travel platform bringing together reservations, tours, an AI tour planner, and a KarabakhCoin concept. I worked on the frontend.", role: "Frontend developer · hackathon project" },
    { title: "“Növbədə sən” · Urban Planning Ideathon", description: "Our five-person team proposed QR-code queue tickets at bus stops. People could scan a posted code to take a place in line.", role: "Five-person ideathon team" },
    { title: "AI4 Business Management", description: "A hackathon project focused on helping businesses choose suitable hackathon ideas more easily.", role: "Hackathon project" }
  ],
  projectsPage: {
    kicker: "Coursework",
    title: "Projects I’ve learned by building.",
    intro: "Coursework, hackathons, and team ideas from my studies at ADA University and Holberton School.",
    courseProject: "COURSE PROJECT",
    projectOne: "PROJECT 1",
    projectTwo: "PROJECT 2",
    projectThree: "PROJECT 3",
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
    const image = project.image
      ? `<div class="project-image-wrap${project.imageFit === "contain" ? " is-portrait" : ""}"><img class="project-screenshot" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || "")}" loading="lazy" decoding="async"><p>${escapeHtml(project.imageCaption || "")}</p></div>`
      : "";
    const card = `${image}<div class="project-content"><div class="project-meta"><span>${index < 3 ? "ADA UNIVERSITY" : "PROJECT"}</span><span>${index < 3 ? `PROJECT ${index + 1}` : "PORTFOLIO"}</span></div><h2>${escapeHtml(project.title)}</h2><p>${escapeHtml(project.description)}</p><div class="project-footer"><span class="role-badge">${escapeHtml(project.role)}</span>${project.link ? `<span class="text-link">GitHub repository ↗</span>` : ""}</div></div>`;
    return project.link ? `<a class="project-card" href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer">${card}</a>` : `<article class="project-card">${card}</article>`;
  }).join("");
}

