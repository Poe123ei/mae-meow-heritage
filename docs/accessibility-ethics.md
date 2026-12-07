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
- I have not tested the website with a real screen reader.
- The site needs internet to load Tailwind from the CDN.

## Ethics

- **Consent:**
  - The owner gave verbal (spoken) permission on 4 Nov 2026 to use the interview information, her name and photos of the shop and food (see `cultural-documentation.md`).
  - I asked her to confirm this in writing.
- **Faces and voices:** the owner said no to showing faces or voices in public. The website, blog post and videos do not show anyone's face or voice.
- **Credit:** the knowledge belongs to the owner and her family. The website names them as the knowledge holders. It does not present the knowledge as mine.
- **Accuracy:**
  - I used the owner's own words where possible.
  - The black soup answer is paraphrased from her explanation and marked as not a direct quote.
  - The owner checked the website on 30 Nov 2026.
- **No personal data collected:** the website has no forms, accounts or tracking.
- **No recipes shared:** the website explains the cooking steps in general but does not publish exact recipes, so the shop's business is protected.
- **AI use:** recorded honestly in `ai-ledger.md`.
- **Ownership after the course:**
  - The knowledge and photos belong to the shop.
  - After the course, I will give the website files to the owner.
  - She can ask me to change or remove any content at any time.