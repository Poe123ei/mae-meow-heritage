# Decision Log


| # | Date | Decision | Rejected option(s) | Why |
|---|---|---|---|---|
| 1 | 29 Nov 2026 | Use **Tailwind CSS from the CDN** | Writing my own CSS file; using Bootstrap | Tailwind is required for the course. The CDN needs no installation, so the site opens by double-clicking `index.html`. |
| 2 | 29 Nov 2026| Take the **colours from the real shop** (green, cream, wood, beige) | Bright "food" colours like red and yellow | The shop has a wooden door, wooden furniture and green plants. I wanted the website to feel like the real place. |
| 3 | 29 Nov 2026| **Six pages** (Home, About, Menu, Ingredients, Knowledge, Contact) | One long single page | Separate pages make each topic easier to find, and the Knowledge page gets its own space. |
| 4 | 29 Nov 2026| **Type the chalkboard menu as an HTML table** | Only showing a photo of the chalkboard | A photo is hard to read on a phone and screen readers cannot read it. A table can be read, searched and translated. |
| 5 | 29 Nov 2026| Show dish names in **English and Thai** | English only | Local customers read Thai. Visitors read English. I marked Thai text with `lang="th"`. |
| 6 | 29 Nov 2026| **Menu filter with `data-filter` and `data-category`** | A search box | The menu is small, so three buttons are faster than typing. New categories need no JavaScript change. |
| 7 | 29 Nov 2026 | Hide "Beef Noodle Soup" under **All** (`data-hide-in-all`) | Showing every card under All | The All view shows one card for each soup type so it is short. Beef Noodle Soup still appears under Noodles. |
| 8 | 30 Nov 2026| **Q&A with HTML `<details>`** | A JavaScript accordion | `<details>` opens and closes without code and works with the keyboard and screen readers. |
| 9 | 30 Nov 2026| **Embedded Google Map** on the Contact page | A screenshot of a map | A real map lets visitors zoom and get directions. |
| 10 | 30 Nov 2026| **No contact form** | A form that sends messages | The site has no server to receive messages, and collecting personal data needs privacy care. Phone and Facebook are what the shop already uses. |
| 11 | 5 Dec 2026 | Add **`focus-visible` ring** to links and buttons | No focus styles | Keyboard users need to see where they are. Found missing during review. |
| 12 | 5 Dec 2026 | **Close the mobile menu when a link is clicked** | Leave it open | The menu closes right away when a link is tapped, so the user sees that something happened before the next page loads. |