# AI Use Ledger

**Tool:** Claude (Anthropic)

| Date | What I asked AI | What AI gave | What I did with it | Can I explain it alone? |
|---|---|---|---|---|
| 29–30 Nov 2026 | Help with HTML and Tailwind layout for my pages | Layout code for pages, cards and sections | Changed the content, colours and photos to fit Mae Meow | Yes: the Tailwind classes, breakpoints and hover states |
| 29 Nov 2026 | Help with JavaScript for the mobile menu and the menu filter | Code for `script.js` | Put it in `src/script.js` and connected it to my HTML | Yes, after studying it line by line (5 Dec) |
| 4 Dec 2026 | Explain my website for my presentation | Page-by-page explanation and a list of problems: missing focus states, TODO comments, wrong prices, typos | Used the list to fix my site | Yes |
| 5 Dec 2026 | Presentation script, simpler versions | Word-for-word script | Practised it and changed parts into my own words | Yes |
| 5 Dec 2026 | Help with CP4 | Draft answers for Tailwind, JavaScript and the AI note | Checked them against my code. Rewrote parts in my own words. | Yes |
| 5 Dec 2026 | Explain my `script.js` line by line | Simple explanation of each line | Studied it for the live check | Yes |
| 5 Dec 2026 | Practice changes for the live check | Example code to close the mobile menu when a link is clicked | Added it to `src/script.js` | Yes: it finds the links in `#mobileMenu` and adds `hidden` when one is clicked |
| 5 Dec 2026 | Git help | Commands to add photos, commit, push, find commit ID | Ran the commands myself | Yes |
| 6 Dec 2026 | Why focus states are needed; what `md:` and `lg:` mean | Explanations | Added `focus-visible` classes to my pages myself | Yes |
| 6 Dec 2026 | Live check preparation and video script | Study sheet and practice changes | Practised the changes myself | Yes |
| 7 Dec 2026 | Help with the final package | Draft README and docs files with blanks | Filled in my real information: dates from Git, permissions, photos, results | Yes |

## Lines I can explain without AI
- `src/script.js`:
  - Mobile menu: `getElementById`, `addEventListener`, `classList.toggle("hidden")`, `isExpanded`, the `? :` line
  - Menu filter: `querySelectorAll`, `dataset.filter`, `item.hidden = ...`, `classList.toggle("bg-green", isActive)`
- Tailwind:
  - Breakpoints: `hidden md:flex`, `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
  - States: `hover:`, `focus-visible:`
  - My custom colours

## What I am still learning
I am still learning JavaScript. I can explain my own `script.js`, but I need more practice to write new JavaScript features without help.