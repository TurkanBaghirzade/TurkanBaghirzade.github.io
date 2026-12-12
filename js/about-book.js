// Classic portfolio page interactions.
(() => {
  const book = document.querySelector("[data-journey-book]");
  const data = window.PORTFOLIO_DATA;

  if (!book) throw new Error("The My Journey project book is missing.");
  if (!data) throw new Error("Portfolio data is required to build the My Journey project book.");

  if (!data.about || !data.about.volunteer || !Array.isArray(data.projects) || !Array.isArray(data.about.experience)) {
    throw new Error("My Journey project and experience data is incomplete.");
  }

  const projects = data.projects;
  const volunteer = data.about.volunteer;
  const tabHost = book.querySelector("[data-book-tabs]");
  const bookPage = book.querySelector("[data-book-page]");
  const entryHost = book.querySelector("[data-book-entry]");
  const categoryLabel = book.querySelector("[data-book-category]");
  const pageCount = book.querySelector("[data-book-count]");
  const previousButton = book.querySelector("[data-book-previous]");
  const nextButton = book.querySelector("[data-book-next]");

  if (projects.length !== 6 || !tabHost || !bookPage || !entryHost || !categoryLabel || !pageCount || !previousButton || !nextButton) {
    throw new Error("My Journey project book data or page elements are incomplete.");
  }

  const entries = projects.map((project, index) => ({
    id: `project-${index + 1}`,
    group: project.group === "university" ? "University Projects" : "Holberton and Events",
    tabLabel: project.title,
    title: project.title,
    description: project.description,
    role: project.role,
    image: project.image,
    imageAlt: project.imageAlt,
    imageCaption: project.imageCaption,
    imageFit: project.imageFit,
    link: project.link,
    linkLabel: project.linkLabel,
    video: project.video,
    tags: project.tags,
    symbol: project.boxIcon
  }));
  entries.push({
      id: "karting-volunteer",
      group: "Events",
      tabLabel: "Volunteer · Karting Event",
      title: volunteer.title,
      description: volunteer.text,
      role: volunteer.role,
      image: volunteer.image,
      imageAlt: volunteer.imageAlt,
      imageCaption: volunteer.imageCaption,
      symbol: "✦",
      tags: ["Event support", "Volunteering", "Alheraz Group"]
    });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const tabButtons = [];
  let currentIndex = -1;
  let flipTimer = 0;
  let swipeStart = null;

  function makeElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function buildTabs() {
    const groups = new Map();
    entries.forEach((entry, index) => {
      if (!groups.has(entry.group)) groups.set(entry.group, []);
      groups.get(entry.group).push({ entry, index });
    });

    groups.forEach((items, groupName) => {
      const group = makeElement("section", "journey-book-tab-group");
      const heading = makeElement("h3", "journey-book-group-title", groupName);
      const list = makeElement("div", "journey-book-tab-list");
      list.setAttribute("role", "tablist");
      list.setAttribute("aria-label", groupName);

      items.forEach(({ entry, index }) => {
        const button = makeElement("button", "journey-book-tab");
        button.type = "button";
        button.id = `journey-book-tab-${entry.id}`;
        button.setAttribute("role", "tab");
        button.setAttribute("aria-controls", "journey-book-page");
        button.setAttribute("aria-selected", "false");
        button.tabIndex = -1;
        button.dataset.entryIndex = String(index);

        const number = makeElement("span", "journey-book-tab-number", String(index + 1).padStart(2, "0"));
        const label = makeElement("span", "journey-book-tab-label", entry.tabLabel);
        button.append(number, label);
        button.addEventListener("click", () => showEntry(index, false));
        list.append(button);
        tabButtons.push(button);
      });

      group.append(heading, list);
      tabHost.append(group);
    });
  }

  function buildArtwork(entry) {
    const figure = makeElement("figure", "journey-book-art");

    if (entry.image) {
      const image = makeElement("img", "journey-book-photo");
      image.src = entry.image;
      image.alt = entry.imageAlt || "";
      image.loading = "lazy";
      image.decoding = "async";
      if (entry.imageFit === "contain") figure.classList.add("is-contained");
      figure.append(image);
      figure.append(makeElement("figcaption", "journey-book-art-caption", entry.imageCaption || "Project photo"));
    } else {
      const illustration = makeElement("div", "journey-book-illustration");
      illustration.setAttribute("role", "img");
      illustration.setAttribute("aria-label", `Original decorative illustration for ${entry.title}; no project photo was provided.`);
      illustration.append(
        makeElement("span", "journey-book-illustration-orbit", "✧"),
        makeElement("span", "journey-book-illustration-symbol", entry.symbol || "✦"),
        makeElement("span", "journey-book-illustration-star", "✦")
      );
      figure.append(illustration);
      figure.append(makeElement("figcaption", "journey-book-art-caption", "Original illustration · no project photo provided"));
    }

    return figure;
  }

  function buildEntry(entry) {
    const content = makeElement("div", "journey-book-copy");
    content.append(
      makeElement("p", "journey-book-entry-kicker", entry.role || entry.group),
      makeElement("h3", "journey-book-entry-title", entry.title),
      makeElement("p", "journey-book-entry-description", entry.description)
    );

    const tags = makeElement("ul", "journey-book-tags");
    tags.setAttribute("aria-label", "Technology and project tags");
    entry.tags.forEach((tag) => tags.append(makeElement("li", "", tag)));
    content.append(tags);

    if (entry.link) {
      const link = makeElement("a", "journey-book-link", entry.linkLabel || "Open project");
      link.href = entry.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.append(makeElement("span", "", "↗"));
      content.append(link);
    }
    if (entry.video) {
      const video = makeElement("a", "journey-book-link", data.projectsPage.videoLabel);
      video.href = entry.video;
      video.target = "_blank";
      video.rel = "noopener noreferrer";
      video.append(makeElement("span", "", "↗"));
      content.append(video);
    }

    return [buildArtwork(entry), content];
  }

  function showEntry(index, focusTab, animate = true) {
    if (!Number.isInteger(index) || index < 0 || index >= entries.length) return;

    const previousIndex = currentIndex;
    const entry = entries[index];
    currentIndex = index;
    tabButtons.forEach((button, buttonIndex) => {
      const selected = buttonIndex === index;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });

    const selectedTab = tabButtons[index];
    bookPage.setAttribute("aria-labelledby", selectedTab.id);
    categoryLabel.textContent = entry.group;
    pageCount.textContent = `PAGE ${index + 1} OF ${entries.length}`;
    entryHost.replaceChildren(...buildEntry(entry));
    previousButton.disabled = index === 0;
    nextButton.disabled = index === entries.length - 1;
    if (focusTab) selectedTab.focus();

    bookPage.classList.remove("is-flipping-forward", "is-flipping-backward");
    window.clearTimeout(flipTimer);
    if (animate && previousIndex !== -1 && previousIndex !== index && !reduceMotion.matches) {
      void bookPage.offsetWidth;
      bookPage.classList.add(index > previousIndex ? "is-flipping-forward" : "is-flipping-backward");
      flipTimer = window.setTimeout(() => {
        bookPage.classList.remove("is-flipping-forward", "is-flipping-backward");
      }, 720);
    }
  }

  buildTabs();
  showEntry(0, false, false);

  previousButton.addEventListener("click", () => showEntry(currentIndex - 1, false));
  nextButton.addEventListener("click", () => showEntry(currentIndex + 1, false));

  book.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const nextIndex = currentIndex + (event.key === "ArrowRight" ? 1 : -1);
    const shouldFocusTab = event.target instanceof Element && event.target.getAttribute("role") === "tab";
    showEntry(nextIndex, shouldFocusTab);
  });

  bookPage.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || event.target.closest("a, button")) return;
    swipeStart = { x: event.clientX, y: event.clientY };
  });

  bookPage.addEventListener("pointerup", (event) => {
    if (!swipeStart) return;
    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.25) return;
    showEntry(currentIndex + (deltaX < 0 ? 1 : -1), false);
  });

  bookPage.addEventListener("pointercancel", () => { swipeStart = null; });
})();
