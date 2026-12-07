# Accessibility and Ethics Statement

## Accessibility

**What I did:**
- **Responsive design:** every page works from a 360 px phone up to a desktop.
- **Alt text:** every photo has a description. Decorative copies use `alt=""` and `aria-hidden="true"`.
- **Keyboard use:** links and buttons can be reached with Tab and show a `focus-visible` ring.
- **Screen readers:**
  - The ☰ button has `aria-label` and `aria-expanded`.
  - Filter buttons use `aria-pressed`.
  - The current page link uses `aria-current="page"`.
  - Decorative icons use `aria-hidden="true"`.
- **Language:** Thai text is marked with `lang="th"` so screen readers pronounce it correctly.
- **Real text instead of pictures of text:** the chalkboard menu is typed as an HTML table with column headers.
- **Q&A:** uses HTML `<details>`, which works with the keyboard without extra code.

**Known problems (not fixed yet):**
- Some colour pairs have **low contrast** for small text:
  - Wood brown text on cream (about 3.5 : 1)
  - White text on the wood brown menu bar (about 4 : 1)
  - The WCAG target for normal text is 4.5 : 1. A darker brown would fix this.
- I have not tested with a real screen reader. [Delete this if I tested it.]
- The site needs internet to load Tailwind from the CDN.

## Ethics

- **Consent:**
  - Information, names and photos are used only with the owner's permission (see `cultural-documentation.md`).
  - Faces, voices or names are shared publicly only with a clear written yes.
- **Credit:** the knowledge belongs to the owner and her family. The website names them as the knowledge holders. It does not present the knowledge as mine.
- **Accuracy:** I tried to use the owner's own words. Information that is not a direct quote should be marked or checked with her.
- **No personal data collected:** the website has no forms, accounts or tracking.
- **No recipes shared:** the website explains the cooking steps in general but does not publish exact recipes, so the shop's business is protected. [Keep only if true.]
- **AI use:** recorded honestly in `ai-ledger.md`.
- **Ownership after the course:** [What happens to the website after the course? For example: "I will give the files to the owner" or "the owner can ask me to remove any content."]
