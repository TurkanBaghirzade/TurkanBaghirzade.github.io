# My portfolio

**Live site:** https://TurkanBaghirzade.github.io

I study IT at ADA University and completed Computer Science at Holberton School. This is my portfolio for SITE 1101, built in two versions: a normal website you can scroll through, and a small fairy-academy game where you explore my projects, skills and experience.

## Why I built it this way

A plain list of projects felt too flat for me. So the site opens with a choice: read it like a normal portfolio, or play through it. Everything in the game (projects, skills, hackathons) is the same content as the classic pages, so nothing is hidden behind the game. You can skip it any time with **Skip game** or **Classic view**.

## What is on the site

**Classic version**
- **Home** (`index.html`): introduction and a first-visit choice between the site and the game.
- **My journey** (`about.html`): education, skills, hobbies and experience.
- **Projects** (`projects.html`): my university projects (Logic Gates, Hour of Code / Bug Arena, Robotics), plus CareerAI, Encore (a 24-hour gameathon), GoGarabakh and the "Növbədə sən" urban planning ideathon, with photos and links.
- Navigation bar and footer with a link to my GitHub.

**Game version** (`game.html`)
- Walk the fairy with arrow keys, WASD, or by clicking the ground.
- Enter the starlight gate and explore the library and the castle world.
- Dig through the **Skills Mine** to uncover my skills (C, Python, JavaScript, HTML, CSS, Linux, computer hardware, operating systems).
- Run the **obstacle run** (a Flappy-style game with purple crystal pillars). Passing it earns diamonds and unlocks project cards.
- Solve small puzzles based on Logic Gates, Robotics and Bug Arena.
- Spend diamonds in the **Ice Queen fight**, then unlock my CV.
- A magic map book, quests and badges keep track of progress.
- Progress and the sound setting are saved in the browser with `localStorage`. The site has no server and does not collect any data.

## Project structure

```text
.
├── index.html
├── game.html
├── about.html
├── projects.html
├── styles.css
├── script.js
├── game.js
├── js/
│   ├── battle.js
│   ├── data.js
│   └── obstacle-run.js
├── picture/
│   ├── Turkan-portrait.jpg
│   ├── background.jpeg
│   ├── contact.jpeg
│   ├── home.jpeg
│   ├── library.jpeg
│   ├── personality.jpeg
│   ├── projects.jpeg
│   ├── skills.jpeg
│   └── projects_pictures/
├── assets/
│   ├── fairy-avatar.svg
│   └── turkan-fairy.png
├── .gitignore
└── README.md
```

Content (project descriptions, skills, quests) is kept in `js/data.js`, so I can edit text without touching the game code.

## Run it locally

No build step and no packages are needed. Open the folder in VS Code and run it with the Live Server extension, or open `index.html` in a browser.

## Built with

HTML, CSS and vanilla JavaScript, hosted on GitHub Pages.
