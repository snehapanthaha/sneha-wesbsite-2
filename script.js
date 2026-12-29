/*home page photos url*/
const photos = [
  { src: "./images/home-1.jpg", alt: "Portfolio photo 1" },
  { src: "./images/home-2.jpg", alt: "Portfolio photo 2" },
  { src: "./images/home-3.jpg", alt: "Portfolio photo 3" },
];
/* work page photos url */
const work = [
  { title: "Data Analyst Intern", date: "JUN – JUL 2026", organisation: "Child Rights and You (CRY)", summary: "Supported data collection for CRY’s Rapid Heat Assessment study on children. Organised and analysed survey data across demographic and socio-economic indicators using Excel PivotTables and formulas, and prepared tables, charts and content for a baseline report.", details: "", src: "./images/work-1.jpg", alt: "Work entry 1 image" },
  { title: "Community Engagement Intern", date: "MAR – JUL 2026", organisation: "PRABHAV TRUST", summary: "Engaged with students across government schools and worked on a mental health camp for them. Collaborated with partner NGOs and helped plan and run events, building hands-on skills in community outreach, coordination and event management.", details: "", src: "./images/work-2.jpg", alt: "Work entry 2 image" },
  { title: "Community service Intern", date: "JUN – NOV 2026", organisation: "BLIND RELIEF ASSOCIATION", summary: "Completed 50 hours of service at an organisation that educates and empowers people with visual impairment. Catalogued and arranged products for its website, managed data in Excel, designed presentations in Canva and photographed an event with a professional camera.", details: "", src: "./images/work-3.jpg", alt: "Work entry 3 image" },
  { title: "Emerging Leaders Fellowship", date: "JUNE 2026", organisation: "The Ananta Aspen", summary: "Joined a week-long residential fellowship in Coimbatore focused on values-based leadership. Discussed politics, philosophy, history and civics through thinkers such as Gandhi, Aristotle and Machiavelli, sharing my views and connecting with young leaders and professionals.", details: "", src: "./images/work-4.jpg", alt: "Work entry 4 image" },
  { title: "Forage ", date: "JULY 2025", organisation: "Deloitte Australia Technology Job Simulation", summary: "Completed a self-paced virtual simulation of technology consulting work, involving development and coding tasks. Wrote a proposal for a dashboard solution, gaining exposure to how client requirements shape a software project. ", details: "", src: "./images/work-5.jpg", alt: "Work entry 5 image" },
  { title: "Hackathon Participant", date: "FEBRUARY 2024", organisation: "IIT Delhi ", summary: "Built an e-commerce website for eco-friendly, biodegradable products using Python in VS Code. Turned a sustainability idea into a working web project that makes greener everyday choices easier to find and buy.", details: "", src: "./images/work-6.jpg", alt: "Work entry 6 image" },
];

const education = [
  { title: "University of Delhi", date: "2025-28", programme: "B.Sc. (Hons.) Computer Science", details: "AI and Web Development" },
  { title: "School of Specialised Excellence, Delhi", date: "2025", programme: "Senior secondary XII (STEM)", details:"(PCM+ ROBOTICS)" },
  { title: "School of Specialised Excellence, Delhi", date: "2023", programme: "Secondary X", details: "(Maths, Science, social studies, and english)" },
];
const skillGroups = {
  hard: { title: "Hard skills", items: ["HTML", "CSS", "JavaScript", "Git & GitHub", "Data analysis", "Excel", "Canva"], firstRow: 5 },
  soft: { title: "Soft skills", items: ["Communication", "Teamwork", "Creativity", "Problem-solving", "Time management"], firstRow: 3 },
};
const contact = {
  email: "snehapant828@gmail.com",      
  phone: "+91 9958382832",       
  location: "New Delhi, India",
  linkedin: "https://www.linkedin.com/in/pant-sneha826/",   
  github: "https://github.com/snehapantgit",     
  cv: "./images/cv.pdf",           
};

/* Shared helpers, including graceful handling of missing image files. */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let typingTimer;
const formatNumber = number => String(number).padStart(2, "0");

function element(tag, className = "", text = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = text;
  return node;
}

function addImage(slot, { src, alt }) {
  if (!src) return;
  const image = element("img", "media-image");
  image.alt = alt;
  image.hidden = true;
  image.addEventListener("load", () => {
    slot.classList.add("has-image");
    image.hidden = false;
  }, { once: true });
  image.addEventListener("error", () => {
    slot.classList.remove("has-image");
    image.remove();
  }, { once: true });
  slot.append(image);
  image.src = src;
}

/* Detail panels. Native dialog handles Escape and traps keyboard focus. */
const dialog = $("#details");
let dialogTrigger = null;
function showDetails({ title, meta = "", text, image }, trigger) {
  dialogTrigger = trigger;
  $("#detail-title").textContent = title;
  $("#detail-meta").textContent = meta;
  $("#detail-meta").hidden = !meta;
  $("#detail-description").textContent = text;
  const media = $("#detail-media");
  media.replaceChildren();
  if (image) {
    const tile = element("div", "detail-image");
    tile.append(element("span", "mono image-label", "[ IMAGE ]"));
    addImage(tile, image);
    media.append(tile);
  }
  if (!dialog.open) dialog.showModal();
  syncCarousels();
}
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener("close", () => {
  if (dialogTrigger?.isConnected && !dialogTrigger.closest("[hidden]")) dialogTrigger.focus({ preventScroll: true });
  dialogTrigger = null;
  syncCarousels();
});

/* Render the cards and skill chips from the editable content above. */
const photoSlides = $$(".photo-slide");
photos.forEach((photo, index) => addImage(photoSlides[index], photo));

const workDeck = $("#work-deck");
const workGroups = [];
for (let start = 0; start < work.length; start += 3) {
  const group = element("div", "work-group");
  group.classList.toggle("is-active", start === 0);
  group.inert = start !== 0;
  group.setAttribute("aria-hidden", String(start !== 0));
  work.slice(start, start + 3).forEach((item, column) => {
    const number = formatNumber(start + column + 1);
    const card = element("button", "work-card");
    card.type = "button";
    card.setAttribute("aria-label", `Open work entry ${number}: ${item.title}`);
    card.setAttribute("aria-haspopup", "dialog");
    const tile = element("span", "work-image");
    tile.append(element("span", "mono image-label", "[ IMAGE ]"), element("span", "mono work-number", number));
    addImage(tile, item);
    const copy = element("span", "work-copy");
    copy.append(
      element("span", "mono", item.date),
      element("span", "work-title", item.title),
      element("span", "mono work-org", item.organisation),
      element("span", "work-description", item.summary),
    );
    card.append(tile, copy);
    card.addEventListener("click", () => {
      showDetails({ title: item.title, meta: `${item.date} · ${item.organisation}`, text: item.details || item.summary, image: item }, card);
    });
    group.append(card);
  });
  workGroups.push(group);
  workDeck.append(group);
}

education.forEach(item => {
  const card = element("button", "panel qualification");
  card.type = "button";
  card.setAttribute("aria-haspopup", "dialog");
  card.append(
    element("span", "mono", item.date),
    element("span", "qualification-title", item.title),
    element("span", "qualification-program", item.programme),
  );
  card.addEventListener("click", () => showDetails({ title: item.title, meta: `${item.date} · ${item.programme}`, text: item.details }, card));
  $("#qualifications").append(card);
});
Object.entries(skillGroups).forEach(([key, group]) => {
  const list = $(`#${key}-skills`);
  const heading = $(`[data-skill-group="${key}"]`);
  heading.addEventListener("click", () => showDetails({ title: group.title, text: group.items.join(" · ") }, heading));
  group.items.forEach((label, index) => {
    if (index === group.firstRow) {
      const lineBreak = element("span", "chip-break");
      lineBreak.setAttribute("aria-hidden", "true");
      list.append(lineBreak);
    }
    const chip = element("button", "chip", label);
    chip.type = "button";
    chip.setAttribute("aria-pressed", "false");
    chip.addEventListener("click", () => chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true")));
    list.append(chip);
  });
});

/* Download and contact links activate as soon as their values are filled. */
$("#year").textContent = new Date().getFullYear();
if (contact.email) $("#email-label").textContent = contact.email;
if (contact.phone) $("#phone-label").textContent = contact.phone;
if (contact.location) $("#location-label").textContent = contact.location;
const setupNotes = {
  email: ["Email", "Add your email address to the contact settings in JS/script.js."],
  phone: ["Phone", "Add your phone number to the contact settings in JS/script.js."],
  linkedin: ["LinkedIn", "Add your LinkedIn profile URL to the contact settings in JS/script.js."],
  github: ["GitHub", "Add your GitHub profile URL to the contact settings in JS/script.js."],
  cv: ["Download CV", 'Add your PDF as image/cv.pdf, then set cv to "./image/cv.pdf" in JS/script.js.'],
};
$$("[data-contact]").forEach(link => {
  const key = link.dataset.contact;
  const value = contact[key].trim();
  if (value) {
  link.href = key === "email" ? `mailto:${value}` : key === "phone" ? `tel:${value.replace(/[^\d+]/g, "")}` : value;

  // Open social profile links in a new tab
  if (key === "linkedin" || key === "github") {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
}

   else {
    link.removeAttribute("download");
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      event.preventDefault();
      const [title, text] = setupNotes[key];
      showDetails({ title, text }, link);
    });
  }
});

/* Carousel timers run only while visible, and never while focused or hovered. */
function carousel(name, slides, interval, paint, announcement) {
  const root = $(`[data-carousel="${name}"]`);
  const dots = $$("[data-slide]", root);
  const pauseButton = $("[data-pause]", root);
  const live = $("[data-announcement]", root);
  let index = 0;
  let paused = false;
  let hovered = false;
  let timer;

  function go(next, manual = false) {
    index = (next + slides.length) % slides.length;
    paint(index);
    dots.forEach((dot, i) => dot.setAttribute("aria-pressed", String(i === index)));
    if (manual) live.textContent = announcement(index);
    sync();
  }

  function sync() {
    clearTimeout(timer);
    pauseButton.hidden = reducedMotion.matches;
    pauseButton.textContent = paused ? "Play" : "Pause";
    pauseButton.setAttribute("aria-label", `${paused ? "Play" : "Pause"} ${name === "home" ? "photo rotation" : "work animations"}`);
    if (name === "work") document.body.dataset.workPaused = String(paused);
    if (!paused && !hovered && !root.contains(document.activeElement) && !dialog.open && !document.hidden && !root.closest("[hidden]") && !reducedMotion.matches) {
      timer = setTimeout(() => go(index + 1), interval);
    }
  }

  dots.forEach(dot => dot.addEventListener("click", () => go(Number(dot.dataset.slide), true)));
  $$("[data-step]", root).forEach(button => button.addEventListener("click", () => go(index + Number(button.dataset.step), true)));
  pauseButton.addEventListener("click", () => { paused = !paused; sync(); });
  root.addEventListener("pointerenter", event => { if (event.pointerType === "mouse") { hovered = true; sync(); } });
  root.addEventListener("pointerleave", () => { hovered = false; sync(); });
  root.addEventListener("focusin", sync);
  root.addEventListener("focusout", () => queueMicrotask(sync));
  root.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const onDot = dots.includes(document.activeElement);
    if (document.activeElement.closest(".work-group")) $("[data-step='1']", root).focus();
    go(index + (event.key === "ArrowRight" ? 1 : -1), true);
    if (onDot) dots[index].focus();
  });
  return { sync, resetHover() { hovered = false; } };
}

const carousels = [
  carousel("home", photoSlides, 5000, active => {
    photoSlides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === active);
      slide.setAttribute("aria-hidden", String(i !== active));
    });
  }, active => `Photo ${active + 1} of ${photoSlides.length}`),
  carousel("work", workGroups, 4000, active => {
    workGroups.forEach((group, i) => {
      group.inert = i !== active;
      group.classList.toggle("is-active", i === active);
      group.setAttribute("aria-hidden", String(i !== active));
    });
    $("[data-step='-1']").classList.toggle("accented", active === 1);
    $("[data-step='1']").classList.toggle("accented", active === 0);
  }, active => `Showing work entries ${active * 3 + 1} to ${active * 3 + 3}`),
];
function syncCarousels() {
  carousels.forEach(item => item.sync());
  $(".rotation-note").hidden = reducedMotion.matches;
}
document.addEventListener("visibilitychange", syncCarousels);
reducedMotion.addEventListener("change", () => {
  syncCarousels();
  if (reducedMotion.matches) {
    clearTimeout(typingTimer);
    $("#typed-hello").textContent = "hello!";
  }
});

/* Hash navigation supports direct links, refresh, and browser back/forward. */
const views = ["home", "work", "education", "hello"];
const viewTitles = ["Home", "Work & internships", "Education & skills", "Say Hello"];
let activeView;

function typeHello() {
  const target = $("#typed-hello");
  const greeting = "hello!";
  target.textContent = reducedMotion.matches ? greeting : "";
  if (reducedMotion.matches) return;

  let length = 0;
  function typeNext() {
    target.textContent = greeting.slice(0, ++length);
    if (length < greeting.length) typingTimer = setTimeout(typeNext, 125);
  }

  typingTimer = setTimeout(typeNext, 210);
}

function handleNavigation() {
  const requested = location.hash.slice(1);
  const contactSection = $("#hello");

  // Show Contact only when its link is selected.
  if (requested === "hello") {
    contactSection.hidden = false;
    clearTimeout(typingTimer);
    typeHello();

    contactSection.scrollIntoView({ behavior: "smooth" });
    return;
  }

  // Keep Home, Work, and Education visible; hide Contact elsewhere.
  contactSection.hidden = true;

  const target = document.getElementById(requested || "home");
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

window.addEventListener("hashchange", handleNavigation);
handleNavigation();