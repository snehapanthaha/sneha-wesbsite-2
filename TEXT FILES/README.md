# Introduction
Hi! I'm Sneha Pant, A CS student at University of Delhi. 
This is my personal CV website, build to showcase my work, education, and skills. This is a private website used for sending it to employers only.

# Technology used
- VS code
- HTML
- CSS
- Javascript
- Figma
- Live server
- GIT

# Features
- easy navigation
- automatiuc image slide
- Responsive website 
- Multiple pages

# Animated CV Portfolio Template

A responsive, four-view portfolio built with plain **HTML, CSS, and JavaScript**. It runs with **VS Code Live Server** or **GitHub Pages** No framework, backend, or installation required. Photos, work entries, education, skills, and contact details are editable placeholders.

**Timing note:** “Every 5 seconds” is how often the carousel advances. “700 ms” is how long the transition itself takes.

## 01 · Home

- **Photo carousel:** Three images rotate automatically **every 5 seconds**. Each change uses a **700 ms crossfade** rather than a horizontal slide. The photo frame also fades in over **700 ms** when Home appears.
- **Carousel controls:** The dots jump directly to a photo. The active dot stretches into a pill over **250 ms**. Visitors can pause rotation manually; it also pauses while the carousel is hovered or has keyboard focus.
- **Signature reveal:** The oversized outlined name is revealed from left to right over **1.3 seconds**, giving it a draw-on effect.
- **Buttons:** “View work” opens the Work view, and “Download CV” downloads a PDF once configured. The pill buttons lift **3 px** on hover over **200 ms**. Missing photos keep their labelled placeholders.

## 02 · Work & Internships

- **Six cards, three at a time:** The carousel alternates between two groups **every 4 seconds**. Each group change uses a **420 ms crossfade** with a slight upward entrance. On narrow screens, the three cards stack vertically.
- **Manual browsing:** Dots and previous/next arrows switch groups. Rotation pauses on hover, during keyboard interaction, and while a detail dialog is open.
- **Hover and pop-out:** Cards lift **5 px** over **220 ms**, with a red border and shadow. Clicking a card opens a larger detail dialog that fades and scales into place over **220 ms**.
- **Animated name:** The top-left name glows and pulses on a continuous **3-second loop** while Work is open. The Work pause control also stops this animation.

## 03 · Education & Skills

- **University and School:** The qualification cards lift **5 px** over **220 ms** on hover. Clicking one opens its details in the same **220 ms** pop-out dialog used on Work.
- **Hard Skills and Soft Skills:** Clicking either heading opens an overview of that group. Individual skill chips can be toggled independently; a selected chip turns red and grows to **106%** of its original size over **200 ms**. Clicking it again clears the highlight.
- **Layout:** The education cards and skill panels are staggered across two columns on desktop and stack on smaller screens. The published template uses hover, selection, and pop-outs here; it does **not** run floating cards, count-ups, or a skill marquee.

## 04 · Say Hello

- **Typing effect:** The outlined heading shows “Say” immediately, then types **“hello!”** one character at a time. The first letter appears after **210 ms**, and each subsequent character appears **125 ms** later. The full greeting is visible after about **835 ms**. It plays on a direct visit to `#hello` and replays whenever the visitor returns to the view.
- **Stable layout:** The full heading’s space is reserved during typing, so the buttons and contact strip don’t jump.
- **Contact actions:** The email and phone links open the visitor’s mail or dialler app once configured. LinkedIn and GitHub open the configured profiles, and “See my work” returns to Work. Unconfigured links display setup instructions instead of sending visitors to a dead link.

## Shared experience

- **Navigation:** The top-left name returns to Home. “Let’s Talk” opens Say Hello. Home, Work, Education, and Say Hello each have a shareable hash URL, and browser Back and Forward work between views.
- **Keyboard and reduced motion:** Controls have visible focus indicators, dialogs close with **Escape** and return focus to the opening control, and carousels support arrow keys when focused. With reduced motion enabled, automatic rotation and visual transitions are disabled, and the greeting appears in full.
- **Customisation:** Edit the intro in `index.html`, colours and motion styles in `CSS/style.css`, and photos, work entries, skills, contact details, and carousel timings in `JS/script.js`. Add your own assets to `images/`.

