# Treak Creations website

A small public website for Treak Creations, a sewing social enterprise in Treak village, near Siem Reap, Cambodia. It is part of Treak Community Centre. It replaces a Wix site at https://www.treakcreations.org.

Read before building:
- `brief/CONTENT.md`: every fact, price and link. The only source for the words.
- `brief/DESIGN.md`: colours, type, layout, photos.
- `brief/design/*.html`: the approved look. Open them in a browser. They are visual references with inline styles, so match the look but write clean code.
- `brief/LAUNCH.md`: only for launch day. Do not start it until the user says the owner has agreed.

## Who looks after it
The user speaks simple English and is not a full-time developer. Staff may edit prices on github.com. Explain steps in short, plain English, one at a time.

## Technical rules
- Plain HTML, CSS and a little JavaScript. No framework, no build step, no database.
- Website files live in `site/`. Deploy only that folder to GitHub Pages with a GitHub Actions workflow.
- Test address is `https://<account>.github.io/<repo>/`, a subfolder, so use RELATIVE links and image paths. A path starting with `/` will break.
- One shared `site/styles.css`. Same header and footer on every page.
- Must work at 360 px wide, at 1280 px, and with JavaScript turned off (except the phone menu button, which must still leave the links reachable).
- Photos: real files in `site/images/`, never linked from Wix. Aim for under 300 KB each, with width, height and alt text. Lazy-load below the first screen.
- Accessible: one h1 per page, visible keyboard focus, text contrast 4.5:1, buttons at least 44 px high.
- No tracking, cookies, forms or online payment. Booking is by WhatsApp, phone and email.
- Each page needs a title, meta description and social sharing image.

## Content rules
- Never invent prices, hours, names, numbers, quotes or reviews. If a fact is missing, leave it off the page and list it for the user.
- Simple, warm English. Short sentences.
- No photos that show children's faces.
- Never write how many children attend the school. The old number is out of date.

## Safety rules
- The repository is public. Never commit passwords, keys, private emails or notes about staff.
- While testing, every page has `<meta name="robots" content="noindex">`, so Google does not list the test site.
- Do not add a CNAME file or touch the domain before launch.
- Ask the user before creating the GitHub repository or changing any setting.
- Publishing ("show me first", agreed by the user): make the change, check it, show screenshots, and wait. Only when the user says "publish", push to `main`, then check that the "Publish website" run succeeded. Never force-push `main`.
