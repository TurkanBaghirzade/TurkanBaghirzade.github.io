# Turkan Baghirzade — Personal Portfolio

A personal portfolio for sharing my studies, interests, and project work. The site uses a 2D game-inspired starlight-fairy theme, the fairy character from my uploaded concept image, original CSS artwork, and my own photos.

## Pages and features

- **Home (`index.html`):** a normal, scrollable portfolio homepage with a first visit choice between the site and game, using the portfolio’s dark violet theme.
- **Game (`game.html`):** the full-screen fairy game entry. The Classic view link returns to the normal homepage.
- **My journey (`about.html`):** my portrait and fairy avatar, education, skills, hobbies, selected projects, and volunteer experience, arranged in a dark violet theme.
- **Projects (`projects.html`):** coursework and team projects, including Logic Gates, Hour of Code, Robotics, CareerAI, Encore, GoGarabakh, and AI4 Business Management. Uploaded project photos and available repository links are included in the same dark violet theme.
- **Exploration:** click or drag on the ground to walk, or use arrow keys/WASD. Open the glowing gate by clicking, pressing E nearby, or scrolling; explore the library, interact with its books, blackboard, trophy shelf, and sketchbook, then use its exit to return outside.
- **Game progression:** follow the pixie’s Mine, obstacle-run, and Ice Queen quests; collect stars and diamonds in five themed obstacle runs, solve Logic Gates, Robotics, and Bug Arena puzzles, earn badges, and unlock the CV after collecting every Mine skill and winning the battle. Soft synthesized ambience and effects can be muted.
- **Responsive layout:** navigation and content adapt to smaller screens, with reduced-motion support.

Skills, quests, achievements, obstacle-run rewards, visited worlds, and sound preference save in the visitor's browser using `localStorage`. The site does not use a server, collect form data, or display a public email address.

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
│       ├── project_1.jpg
│       ├── project_2.jpg
│       └── project_3.jpg
├── assets/
│   ├── fairy-avatar.svg
│   └── turkan-fairy.png
├── .gitignore
└── README.md
```

## Run locally

Open `index.html` in a browser. No build step or package installation is required. The first visit choice is remembered in local storage.

## Publish with GitHub Pages

1. Push this repository to the `main` branch of `TurkanBaghirzade/TurkanBaghirzade.github.io`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After GitHub Pages finishes deploying, visit <https://TurkanBaghirzade.github.io/>.

## Project notes

Project descriptions are based on my studies, project photos, and the details I provided. The optimized JPEG project images are used on the site; the original photo uploads are preserved locally and excluded from Git. The CV at `picture/cv/Turkan_cv.pdf` is included for the game’s unlock reward and will be publicly reachable on GitHub Pages when deployed. The game hides its link until the quests are complete, but this is a presentation gate only: anyone with the PDF URL can access it once deployed.

This repository contains the website source. The full AI conversation export required by the course is a separate submission item and should be exported from the AI chat interface.
