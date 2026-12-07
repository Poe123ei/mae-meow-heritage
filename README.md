# Our Place, Our Heritage: Mae Meow Thai Noodle Shop

**Student:** Poe Ei Ei Khaing (202300205)
**Course:** IT363 Final Project
**Community partner:** Mae Meow Thai Noodle Shop (แมวเหมียว เตี๋ยวต้มตุ๋น), Muak Lek, Saraburi, Thailand
**Live repository:** https://github.com/Poe123ei/mae-meow-heritage

---

## For users

### What this website is
This website shares the food heritage of Mae Meow Thai Noodle Shop, a small family noodle shop in Muak Lek, Saraburi. It shows the shop's dishes, ingredients, cooking steps and the owner's knowledge, which come from interviews with the owner and her sister.

### Who it is for
- Customers who want to know the menu, prices and opening hours
- Local people who want to learn about the shop
- Anyone interested in Thai noodle culture

### The six pages
| Page | What you find |
|---|---|
| Home (`index.html`) | Introduction, shop photo, three popular dishes |
| About Us (`about.html`) | About the shop and the main ideas of the project |
| Our Menu (`menu.html`) | How to order, menu filter, full price list from the shop's chalkboard |
| Ingredients (`ingredients.html`) | Six groups of ingredients and what each one adds |
| Our Knowledge (`knowledge.html`) | The knowledge holders, how a bowl is made, interview answers |
| Contact (`contact.html`) | Address, opening hours, phone, Facebook, map |

### How to use it
- On a phone, tap **☰** to open the menu.
- On the Menu page, click **All**, **Noodles** or **Dessert** to filter the dishes.
- On the Knowledge page, click a question to see the answer.
- You can use the keyboard: press **Tab** to move between links and buttons.

---

## For developers

### How to run it
No installation is needed. Open `index.html` in a web browser.
An internet connection is needed, because Tailwind CSS loads from a CDN.

### Built with
- HTML
- Tailwind CSS (CDN), with custom colours in `tailwind.config` on each page:
  `green` #263A2D, `cream` #F5EFE3, `wood` #A87545, `beige` #D6B98C, `dark` #35372F
- JavaScript (`src/script.js`)

### Where things are
| Path | What it is |
|---|---|
| `index.html`, `about.html`, `menu.html`, `ingredients.html`, `knowledge.html`, `contact.html` | The six pages |
| `src/script.js` | JavaScript: mobile menu toggle and menu category filter |
| `*.jpg`, `*.webp` | Photos used on the pages |
| `docs/` | Project documentation (see below) |

### JavaScript features (`src/script.js`)
1. **Mobile menu:** the ☰ button toggles the Tailwind `hidden` class on `#mobileMenu`, updates `aria-expanded` and changes the icon to ✕. The menu also closes when a link is clicked.
2. **Menu filter:** buttons with class `filter-btn` and a `data-filter` value show or hide cards with class `menu-item` by their `data-category`. Cards with `data-hide-in-all` only appear in their own category.

### How to add a new menu category
1. Add a button: `<button class="filter-btn ..." data-filter="extras" aria-pressed="false">Extras</button>`
2. Give the cards `data-category="extras"`.
No JavaScript change is needed.

### Documentation (`docs/`)
- `decision-log.md`: design decisions and rejected options
- `cultural-documentation.md`: sources, permissions and credits
- `smaart-results.md`: results against my SMAART mission
- `accessibility-ethics.md`: accessibility and ethics statement
- `ai-ledger.md`: AI Use Ledger
- `service-log.md`: service hours
- `weekly-log.md`: weekly log
- `partner-feedback-form.md`: feedback form for the shop owner
- `public-record.md`: public blog post
- `exchange.md`: two sources from outside the Global North
- `decide-reflection.md`: one-page reflection
- `cp4.md`: CP4 answer

---

## My SMAART mission
- **Specific:** Build a responsive six-page website for Mae Meow Thai Noodle Shop to introduce and preserve its food knowledge through interviews, photographs and verified information from the community knowledge holder.
- **Measurable:**
  - 1 responsive website
  - 6 main pages
  - At least 2 interviews with community members
  - At least 5 dated photographs
  - 1 community-systems map
  - At least 1 knowledge-holder review before publication
- **Achievable:** I use HTML, Tailwind CSS and JavaScript. I collect information through interviews, photographs and observation.
- **Accountable:**

| Task | Owner | Date |
|---|---|---|
| Community partner contact | Poe Ei Ei Khaing | 4 November 2026 |
| First interview | Poe Ei Ei Khaing | 4 November 2026 |
| Second interview | Poe Ei Ei Khaing | 4 November 2026 |
| Cultural documentation | Poe Ei Ei Khaing | 4 November 2026 |
| Photograph collection | Poe Ei Ei Khaing | 8 November 2026 |
| Community-systems map | Poe Ei Ei Khaing | 25 November 2026 |
| Content review | Poe Ei Ei Khaing | 26 November 2026 |
| Website development | Poe Ei Ei Khaing | 27 November 2026 |
| Final testing and submission | Poe Ei Ei Khaing | 30 November 2026 |

- **Relevant:** Traditional food knowledge is an important part of local culture. This website helps keep and share the knowledge behind Mae Meow.
- **Time-bound:** I complete the research, documentation, website, testing and presentation by the IT363 course milestones.

Results against this mission are in `docs/smaart-results.md`.

---

## Rules for this repository
- Commit small and often, on different days, with clear messages.
- Everything for CP1 to CP4, the Package and the Defense is in this one repository.
- Do not delete history. The commit history is part of the grade.
