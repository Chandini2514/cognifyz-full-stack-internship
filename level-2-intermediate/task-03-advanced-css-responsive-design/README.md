# StudentHub – Student Registration Portal (Task 3)

A multi-section, fully responsive web portal built for **Task 3: Advanced CSS Styling and Responsive Design** of the **Cognifyz Technologies Full Stack Development Internship**.

---

## Task Title & Objective

- **Internship:** Cognifyz Technologies – Full Stack Development
- **Level:** Level 2 – Intermediate
- **Task:** Task 3 – Advanced CSS Styling and Responsive Design
- **Project Name:** StudentHub – Student Registration Portal
- **Repository:** [Chandini2514/cognifyz-full-stack-internship](https://github.com/Chandini2514/cognifyz-full-stack-internship)

### Objective

Transform the StudentHub application into a professional, multi-section, responsive web portal combining **Bootstrap 5** grid/components with **advanced CSS3** styling, transitions, animations, and responsive breakpoints while preserving Task 2's client-side validation, independent Express server-side validation, and temporary in-memory storage.

---

## Technologies Used

- **HTML5** – Semantic multi-section structure (`nav`, `header`, `main`, `section`, `article`, `footer`)
- **Bootstrap 5 (5.3.3 via CDN)** – Responsive grid, navbar, cards, form controls, alerts, and responsive tables
- **CSS3** – Custom stylesheet architecture (`public/css/style.css` and `public/css/responsive.css`)
- **JavaScript (ES6+)** – Portal UI interactions (`public/js/main.js`) and form validation (`public/js/validation.js`)
- **Node.js & Express.js** – HTTP routing, static asset serving, and server-side validation
- **EJS** – Server-side HTML rendering with automatic escaping (`<%= %>`)
- **npm** – Package and script management

---

## Project Folder Structure

```text
task-03-advanced-css-responsive-design/
├── public/
│   ├── css/
│   │   ├── style.css
│   │   └── responsive.css
│   └── js/
│       ├── main.js
│       └── validation.js
├── views/
│   ├── index.ejs
│   └── success.ejs
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

---

## Features Implemented

- **Responsive Sticky Navbar:** Brand mark, section links (`Home`, `About`, `Courses`, `Features`, `Register`), live session registration badge, and collapsible mobile menu.
- **Hero Section:** Gradient backdrop, animated background shapes, portal summary snapshot card, and call-to-action buttons.
- **About Section:** Platform overview paired with a 3-card student benefits grid.
- **Courses Section:** 6 dynamic course cards rendered from `COURSES_CATALOG` in `server.js` with category badges, duration, level, and interactive **Select Course** buttons that pre-select the chosen course in the registration form.
- **Features Section:** 4 responsive highlight cards with crisp inline SVG icons.
- **Registration & Temporary Storage Section:** Preserved Task 2 registration workflow (`POST /register`), real-time client-side JavaScript validation, independent Express server-side validation, and live temporary session storage table.
- **Confirmation Page (`views/success.ejs`):** Displays escaped student registration details and all session records stored in memory.
- **Footer & Back-to-Top Button:** Navigation links, contact details, GitHub repository link, and smooth-scroll floating back-to-top button.

---

## CSS Techniques Demonstrated

- **CSS Custom Properties (`:root` variables):** Consistent brand colors, radii, shadows, and transition curves.
- **CSS Flexbox & CSS Grid:** Navigation alignment, hero metric tiles (`hero-metrics-grid`), benefit cards (`about-benefits-grid`), and radio option grids (`radio-grid`).
- **Gradients, Shadows & Border Radius:** Multi-stop hero/button gradients, layered card elevation shadows, and rounded containers/pills.
- **Transitions & Hover States:** Smooth card elevation, button hover lift, and interactive input focus rings.
- **Keyframe Animations:** `@keyframes fadeSlideUp`, `@keyframes floatSlow`, and `@keyframes pulseDot`, paired with `@media (prefers-reduced-motion: reduce)` for accessibility.
- **Responsive Typography:** Fluid `clamp()` headings paired with dedicated breakpoint adjustments.
- **Horizontal Overflow Prevention:** Uses `overflow-x: clip` on `html, body` to prevent horizontal scrollbars while keeping `sticky-top` navigation functional.

---

## Bootstrap Components Used

- `navbar`, `navbar-expand-lg`, `navbar-toggler`, and `collapse navbar-collapse`
- `container`, `row`, `col-*`, `g-*` responsive grid utilities
- `card`, `h-100`, `card-body`
- `form-control`, `form-select`, `form-check-input`, `form-label`
- `alert`, `badge`, `btn`
- `table`, `table-hover`, `table-responsive`

---

## Responsive Breakpoints

Configured in `public/css/responsive.css` alongside Bootstrap 5 grid utilities:

- **Mobile (`320px – 576px`):** Single-column stacked hero CTAs and gender radio grid, compact card padding, centered hero alignment, full-width responsive action buttons.
- **Tablet (`577px – 991px`):** 2-column course cards, 3-column about benefits strip, balanced section spacing.
- **Desktop (`992px and above`):** Expanded horizontal navbar, 2-column hero layout, 3-column course grid, 4-column feature cards.

---

## Installation Instructions

1. Navigate to the Task 3 folder:
   ```powershell
   cd level-2-intermediate\task-03-advanced-css-responsive-design
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```

---

## How to Run the Application

Start the server:

```powershell
npm start
```

Open in your browser:

- **Local URL:** `http://localhost:3000`

---

## Testing Checklist

- [ ] `node --check server.js`, `public/js/main.js`, and `public/js/validation.js` pass without syntax errors.
- [ ] `npm install` and `npm start` launch cleanly on `http://localhost:3000`.
- [ ] Bootstrap 5 CSS/JS load from CDN without console or network errors.
- [ ] All portal sections (Navbar, Hero, About, Courses, Features, Registration, Footer) display properly.
- [ ] Clicking **Select Course** pre-selects that course in the form and scrolls smoothly to `#register`.
- [ ] Client-side JS validation blocks invalid submissions and shows real-time feedback.
- [ ] Direct invalid `POST /register` requests are rejected (`400`) by server-side validation.
- [ ] Valid registrations return `201`, display `success.ejs`, and update temporary session storage.
- [ ] Layout renders cleanly at Mobile (`320px–576px`), Tablet (`577px–991px`), and Desktop (`992px+`) without horizontal overflow.

---

## Screenshots

> Add screenshots after testing locally across viewports:

- **Desktop Multi-Section Portal:** `<!-- Add screenshot path or link here -->`
- **Courses & Features Responsive Grid:** `<!-- Add screenshot path or link here -->`
- **Mobile Navigation & Registration Form:** `<!-- Add screenshot path or link here -->`
- **Registration Confirmation Page:** `<!-- Add screenshot path or link here -->`

---

## Limitations

- **Temporary In-Memory Storage:** Registrations live only in server memory (`registeredStudents`) and reset when the Node.js process stops or restarts (database persistence begins in Level 3).
- **Bootstrap via CDN:** Styling relies on Bootstrap 5 CDN access when online (core typography and form styles degrade gracefully via local `style.css` if offline).
