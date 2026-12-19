# MS Ventures - Vehicle Export Website

A static website for **MS Ventures** (Dubai vehicle export). It is plain HTML, CSS and JavaScript:
no build step, no admin panel, no CMS, no login, no external services.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home page: hero, quick search, 8 category cards, featured stock, export process, services, why MS Ventures, contact |
| `inventory.html` | Full catalog with category pills, search, make / steering / fuel / transmission / year filters and sorting. Accepts `?cat=pickup`, `?q=hilux`, `?brand=Toyota` |
| `vehicle.html?id=MSV-PU-001` | Vehicle detail page: image, specs, description, highlights, export & shipping info, related vehicles |
| `js/config.js` | **Contact details and WhatsApp number** (edit here) |
| `data/inventory.json` | **All categories and vehicles** (edit here) |
| `assets/img/vehicles/` | Local SVG illustration for each vehicle (one file per stock ID) |
| `assets/img/category-*.svg` | Local SVG illustration for each category card |

## 1. Change contact details and WhatsApp number

Open `js/config.js` in any text editor and change the values:

```js
whatsapp: "971500000000",            // digits only, country code first, no + or spaces
whatsappDisplay: "+971 50 000 0000", // how the number is shown
phone: "+971 4 000 0000",
email: "info@msventures-example.com",
address: "Business Bay, Dubai, United Arab Emirates (Placeholder Address)",
hours: "Monday - Saturday, 9:00 AM - 6:00 PM (GST)",
generalMessage: "...",               // default WhatsApp message
quoteMessage: "...",                 // message for "Get a Quote" buttons
showPlaceholderNotice: true          // set to false once real details are added
```

Save the file and upload it again. Every page updates automatically.

All enquiry buttons (hero "Get a Quote", header, contact section, sidebar, vehicle cards,
vehicle detail page and the floating WhatsApp button) open WhatsApp with a pre-filled message.
When the button is on a vehicle card or detail page, the message includes the vehicle
(make/model), year, stock ID, category and steering.

## 2. Add, change or remove vehicles

Open `data/inventory.json`.

- To **add** a vehicle: copy an existing block between `{ ... }` inside `"vehicles"`, paste it,
  and give it a new unique `"id"` / `"stockId"`. Keep the commas between blocks.
- To **remove** a vehicle: delete its whole `{ ... }` block (and the comma next to it).
- `"category"` must be one of: `sedan`, `suv`, `pickup`, `van`, `taxi`, `modified`, `emergency`, `parts`.
- `"featured": true` shows the vehicle in "Popular export units" on the home page.
- `"price"` can be text such as `"USD 32,000"` or `"POA"`.
- `"image"` is a relative path to a picture, e.g. `"assets/img/vehicles/msv-pu-001.svg"`.
  You can replace any SVG with a real photo: save the photo (JPG/PNG/WebP) in `assets/img/vehicles/`
  and put its path in `"image"`. If the image file is missing, a generated illustration is shown instead.
- `"art"` chooses that fallback illustration: `sedan`, `suv`, `pickup`, `van`, `bus`, `taxi`,
  `offroad`, `armoured`, `ambulance`, `fire`, `parts`.

Tip: after editing, check the file at https://jsonlint.com if the inventory stops loading.

The sample vehicles are placeholder stock for layout purposes.

## 3. Preview locally

Opening the HTML files directly from a folder may block loading `data/inventory.json`.
Use a small local server instead, for example from this folder:

```
python3 -m http.server 8000
```

then open http://localhost:8000/.

## 4. Hosting

All links, scripts, styles, images and the JSON file use **relative paths**, so the site works:
- on GitHub Pages under a repository sub-path (e.g. `https://<user>.github.io/ms-ventures-export/`),
- on a custom domain,
- when uploaded to GoDaddy cPanel `public_html`.

### Upload to GoDaddy cPanel (public_html)
1. Log in to GoDaddy > My Products > Web Hosting > **cPanel Admin** (or Manage > cPanel).
2. Open **File Manager** and go to `public_html`.
3. If `public_html` contains an old default page (e.g. a placeholder `index.html`), remove or rename it.
4. Upload a ZIP of this folder's **contents** (the files `index.html`, `inventory.html`, `vehicle.html`,
   the folders `js`, `data`, `assets`, and `.nojekyll`), then right-click the ZIP and choose **Extract**.
5. Make sure `index.html` sits directly inside `public_html`, not inside a sub-folder.
6. Visit your domain.

### Connect a GoDaddy domain to GitHub Pages
1. In the GitHub repository: **Settings > Pages > Custom domain**, enter your domain (e.g. `www.example.com`) and save.
   GitHub adds a `CNAME` file to the repository.
2. In GoDaddy: **My Products > Domains > DNS**:
   - For `www`: add a **CNAME** record, Name `www`, Value `<github-user-or-org>.github.io`.
   - For the root domain (`example.com`): add **A** records for `@` pointing to
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
3. Wait for DNS to update (minutes to a few hours), then in **Settings > Pages** tick **Enforce HTTPS**.

## Credits
- Illustrations are original vector graphics generated for this site; no third-party photos are used.
- Font: Inter (SIL Open Font License, embedded in `assets/css/style.css`; licence text in `assets/fonts/OFL.txt`).
- Brand names of vehicle manufacturers are trademarks of their respective owners and are used only to describe vehicles.
