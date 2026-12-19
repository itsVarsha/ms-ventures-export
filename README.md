# MS Ventures - Dubai Car Market Website

A static website for **MS Ventures**, a Dubai car market. It is plain HTML, CSS and JavaScript:
no build step, no admin panel, no CMS, no login, no external services.

Live site: https://itsvarsha.github.io/ms-ventures-export/

## Pages and files

| File | Purpose |
| --- | --- |
| `index.html` | Home page: hero, quick search, brand marquee, 8 category cards, featured stock, how buying works, why MS Ventures, contact |
| `inventory.html` | Full catalog with category pills, search, brand / steering / fuel / transmission / year filters and sorting. Accepts `?cat=pickup`, `?q=hilux`, `?brand=Toyota` |
| `vehicle.html?id=MSV-PU-001` | Vehicle detail page: photo, specs, status, description, highlights, buying and shipping info, related vehicles |
| `js/config.js` | **Contact details and WhatsApp number** (edit here) |
| `data/inventory.json` | **All categories and vehicles** (edit here) |
| `assets/vehicles/` | Real photo for each listing (one JPG per stock ID) |
| `assets/img/logo-white.svg` | MS Ventures logo used in the deep-blue header and footer |
| `assets/img/logo.svg` | MS Ventures logo for white or pale-blue backgrounds |
| `assets/img/favicon.svg` | Browser tab icon |

The top navigation shows only **Home** and **Inventory**, plus the WhatsApp button.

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
When the button is on a vehicle card or detail page, the message includes the vehicle title,
model year, stock ID, category and steering.

## 2. Add, change or remove vehicles

Open `data/inventory.json`.

- To **add** a vehicle: copy an existing block between `{ ... }` inside `"vehicles"`, paste it,
  and give it a new unique `"id"` / `"stockId"`. Keep the commas between blocks.
- To **remove** a vehicle: delete its whole `{ ... }` block (and the comma next to it).
- `"category"` must be one of: `sedan`, `suv`, `pickup`, `van`, `taxi`, `modified`, `emergency`, `parts`.
- `"status"` is shown on cards and detail pages, e.g. `"Available"` or `"On Request"`.
- `"featured": true` shows the vehicle in "Hot picks from the yard" on the home page.
- `"price"` can be text such as `"USD 32,000"` or `"POA"`.
- `"image"` is a relative path to a photo, e.g. `"./assets/vehicles/msv-pu-001.jpg"`.
  Save new photos (JPG or WebP, about 1200 px wide, 4:3 crop) in `assets/vehicles/` and put the path in `"image"`.
- Each category in `"categories"` also has an `"image"` used on the home page category card.

Tip: after editing, check the file at https://jsonlint.com if the inventory stops loading.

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
3. Wait for DNS to update (minutes to a few hours), then in **Settings > Pages** enable **Enforce HTTPS**.

## Design and animation

- Palette follows the MS Ventures brand kit: deep header blue `#082B5C`, primary blue `#0B4DA2`, action blue `#1565D8`,
  white and off-white `#F4F8FD` surfaces, yellow accent `#FFC72C`.
- Home page animations: hero text and photo fade/slide in on load, sections reveal on scroll (IntersectionObserver),
  vehicle and category cards lift with a gentle image zoom on hover, and the brand strip scrolls continuously and pauses on hover.
- Visitors who prefer reduced motion (`prefers-reduced-motion: reduce`) see no animation, and all content stays visible.
  Without JavaScript, nothing is hidden.

## Photo credits

All vehicle and category photos are real photographs from Wikimedia Commons, stored locally in `assets/vehicles/`
(cropped to 4:3 and resized). Photos are illustrative and may show a different colour or trim from the listing.
Photos under CC BY and CC BY-SA licences are used with attribution below; cropped and resized versions of CC BY-SA photos
remain under the same licence.

| Site file | Listing | Source on Wikimedia Commons | Author | Licence |
| --- | --- | --- | --- | --- |
| assets/vehicles/msv-sd-001.jpg | Toyota Corolla XLI 2.0P AT | [Toyota Corolla sedan E210 hydrid.jpg](https://commons.wikimedia.org/wiki/File:Toyota_Corolla_sedan_E210_hydrid.jpg) | Mateusmatsuda | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| assets/vehicles/msv-sd-002.jpg | Toyota Corolla 2.0P AT FWD | [TOYOTA COROLLA SEDAN (E210) China.jpg](https://commons.wikimedia.org/wiki/File:TOYOTA_COROLLA_SEDAN_(E210)_China.jpg) | Dinkun Chen | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-sd-003.jpg | Suzuki Dzire GLX 1.2P MT | [Suzuki Dzire II 1.2 GLX Hybrid Magma Gray Metallic 01.jpg](https://commons.wikimedia.org/wiki/File:Suzuki_Dzire_II_1.2_GLX_Hybrid_Magma_Gray_Metallic_01.jpg) | Ethan Llamas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-sd-004.jpg | Toyota Camry LE 2.5 HEV AT | [2021 Toyota Camry GR Sport white front.jpg](https://commons.wikimedia.org/wiki/File:2021_Toyota_Camry_GR_Sport_white_front.jpg) | Throwawayacc222 | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| assets/vehicles/msv-suv-001.jpg | Toyota Land Cruiser LC300 VXR 3.3D AT | [Toyota Land Cruiser 300 3.3 ZX Precious White Pearl.jpg](https://commons.wikimedia.org/wiki/File:Toyota_Land_Cruiser_300_3.3_ZX_Precious_White_Pearl.jpg) | Ethan Llamas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-002.jpg | Toyota Land Cruiser 300 VXR 3.5P AT | [2021 Toyota Land Cruieser 300 ZX.jpg](https://commons.wikimedia.org/wiki/File:2021_Toyota_Land_Cruieser_300_ZX.jpg) | TTTNIS | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| assets/vehicles/msv-suv-003.jpg | Toyota Prado 250 GXR 2.8D AT | [2025 Toyota Land Cruiser Prado 250 2.4 Turbo in White Pearl Mica, front left.jpg](https://commons.wikimedia.org/wiki/File:2025_Toyota_Land_Cruiser_Prado_250_2.4_Turbo_in_White_Pearl_Mica,_front_left.jpg) | Ethan Llamas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-004.jpg | Toyota Land Cruiser 76 Wagon GXL 2.8D AT | [Toyota VDJ76 Facelift 2024 V8 diesel.jpg](https://commons.wikimedia.org/wiki/File:Toyota_VDJ76_Facelift_2024_V8_diesel.jpg) | 4x4pro | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-005.jpg | Toyota Land Cruiser 78 Hardtop 4.2D MT | [Toyota Land Cruiser GRJ 78.jpg](https://commons.wikimedia.org/wiki/File:Toyota_Land_Cruiser_GRJ_78.jpg) | 4x4pro | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-006.jpg | Toyota Land Cruiser 76 4.0P AT | [2023 Toyota Land Cruiser 70 front left.jpg](https://commons.wikimedia.org/wiki/File:2023_Toyota_Land_Cruiser_70_front_left.jpg) | TTTNIS | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| assets/vehicles/msv-suv-007.jpg | Toyota FJ Cruiser 2.7P AT | [2013 Toyota FJ Cruiser Urban Package in Magma, front left, 2025-05-18.jpg](https://commons.wikimedia.org/wiki/File:2013_Toyota_FJ_Cruiser_Urban_Package_in_Magma,_front_left,_2025-05-18.jpg) | Elise240SX | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-008.jpg | Toyota Fortuner 2.4D AT | [Toyota Fortuner 4x2 V 2024.jpg](https://commons.wikimedia.org/wiki/File:Toyota_Fortuner_4x2_V_2024.jpg) | Captainmorlypogi1959 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-009.jpg | Toyota Highlander 2.5 PH AT | [2022 Toyota Highlander LE in Wind Chill Pearl, front right, 2025-11-21.jpg](https://commons.wikimedia.org/wiki/File:2022_Toyota_Highlander_LE_in_Wind_Chill_Pearl,_front_right,_2025-11-21.jpg) | Elise240SX | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-010.jpg | Mercedes-AMG G 63 4.0P AT AWD | [Mercedes-AMG G 63 (2024–) DSC 0681.jpg](https://commons.wikimedia.org/wiki/File:Mercedes-AMG_G_63_(2024%E2%80%93)_DSC_0681.jpg) | Alexander-93 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-011.jpg | Nissan Patrol Y63 Ti-L Reserve 3.5P AT 4WD | [Nissan Patrol Y63 3.5 V6T LE Everest White 01.jpg](https://commons.wikimedia.org/wiki/File:Nissan_Patrol_Y63_3.5_V6T_LE_Everest_White_01.jpg) | Ethan Llamas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-012.jpg | Nissan Patrol Platinum LE 3.5P AT 4WD | [Nissan Patrol 4x4 LE Titanium 2025 (1).jpg](https://commons.wikimedia.org/wiki/File:Nissan_Patrol_4x4_LE_Titanium_2025_(1).jpg) | Captainmorlypogi1959 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-013.jpg | Lexus LX600 3.5P AT AWD | [2023 Lexus LX 600, front 6.13.24.jpg](https://commons.wikimedia.org/wiki/File:2023_Lexus_LX_600,_front_6.13.24.jpg) | Kevauto | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-014.jpg | Lexus GX550 Executive 3.4P AT | [LEXUS GX 550h (J250) China.jpg](https://commons.wikimedia.org/wiki/File:LEXUS_GX_550h_(J250)_China.jpg) | Dinkun Chen | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-015.jpg | GMC Yukon Denali 6.2P AT 4WD | [21 GMC Yukon SLT.jpg](https://commons.wikimedia.org/wiki/File:21_GMC_Yukon_SLT.jpg) | HJUdall | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| assets/vehicles/msv-suv-016.jpg | BYD Sealion 7 Flagship AT | [BYD Sealion 7 Performance AWD Shark Grey.jpg](https://commons.wikimedia.org/wiki/File:BYD_Sealion_7_Performance_AWD_Shark_Grey.jpg) | Ethan Llamas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-suv-017.jpg | Suzuki Jimny GLX 5-Door 1.5P AT 4WD | [2025 Suzuki Jimny Nomade FC.jpg](https://commons.wikimedia.org/wiki/File:2025_Suzuki_Jimny_Nomade_FC.jpg) | TTTNIS | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| assets/vehicles/msv-suv-018.jpg | Toyota Corolla Cross 1.8 PH AT | [2022 Toyota Corolla Cross 1.8AT High white front view in Brunei.jpg](https://commons.wikimedia.org/wiki/File:2022_Toyota_Corolla_Cross_1.8AT_High_white_front_view_in_Brunei.jpg) | AIMHO'S REBELLION 8490s | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-pu-001.jpg | Toyota Hilux DC Overland 2.8D AT | [2025 Toyota Hilux Travo Overland Double-Cab 2.8 Plus 4TREX.jpg](https://commons.wikimedia.org/wiki/File:2025_Toyota_Hilux_Travo_Overland_Double-Cab_2.8_Plus_4TREX.jpg) | Chanokchon | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-pu-002.jpg | Toyota Hilux DC DLX-G 2.8D AT | [Toyota Hilux 4x2 V Conquest 2027 (1).jpg](https://commons.wikimedia.org/wiki/File:Toyota_Hilux_4x2_V_Conquest_2027_(1).jpg) | Captainmorlypogi1959 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-pu-003.jpg | Toyota Hilux DC VX 2.8D AT 4x4 | [2026 Toyota Hilux 2.8G Double Cab 4x4 in Super White II 01.jpg](https://commons.wikimedia.org/wiki/File:2026_Toyota_Hilux_2.8G_Double_Cab_4x4_in_Super_White_II_01.jpg) | Haysnawri10 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-pu-004.jpg | Toyota Land Cruiser 79 Double Cab 2.8D MT | [Toyota Land Cruiser 79 Double cabine facelift 2024 version Afrique.jpg](https://commons.wikimedia.org/wiki/File:Toyota_Land_Cruiser_79_Double_cabine_facelift_2024_version_Afrique.jpg) | 4x4pro | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-pu-005.jpg | Toyota LC79 SC 4.2D MT | [Toyota Land Cruiser 79 Simple cabine GRJ facelift 2024 version Afrique.jpg](https://commons.wikimedia.org/wiki/File:Toyota_Land_Cruiser_79_Simple_cabine_GRJ_facelift_2024_version_Afrique.jpg) | 4x4pro | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-pu-006.jpg | Nissan Navara DC PRO4X 2.5D AT | [Nissan Navara Pro-4X 2022 (1).jpg](https://commons.wikimedia.org/wiki/File:Nissan_Navara_Pro-4X_2022_(1).jpg) | Ethan Llamas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-pu-007.jpg | Mitsubishi L200 DC 2.4D AT 4x4 | [Mitsubishi Triton 2.4 Athlete 4WD White Diamond - front.jpg](https://commons.wikimedia.org/wiki/File:Mitsubishi_Triton_2.4_Athlete_4WD_White_Diamond_-_front.jpg) | Ethan Llamas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-pu-008.jpg | Ford Ranger Raptor 3.0P AT 4x4 | [PIMS 2024 - Ford Ranger 3.0 EcoBoost Raptor 4x4 V6.jpg](https://commons.wikimedia.org/wiki/File:PIMS_2024_-_Ford_Ranger_3.0_EcoBoost_Raptor_4x4_V6.jpg) | Ethan Llamas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-vn-001.jpg | Toyota Hiace High Roof 13 Seater 2.8D MT | [2019 Toyota HiAce (front).jpg](https://commons.wikimedia.org/wiki/File:2019_Toyota_HiAce_(front).jpg) | User3204 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-vn-002.jpg | Toyota Hiace HR 3.5P AT RWD 13 Seater | [2021 Toyota HiAce.jpg](https://commons.wikimedia.org/wiki/File:2021_Toyota_HiAce.jpg) | User3204 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| assets/vehicles/msv-vn-003.jpg | Toyota Hiace Van 3.5P MT | [2020 Toyota HiAce (front).jpg](https://commons.wikimedia.org/wiki/File:2020_Toyota_HiAce_(front).jpg) | User3204 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| assets/vehicles/msv-vn-004.jpg | Toyota Coaster 30 Seater 4.2D MT | [2024 Toyota Coaster V6, Motul Trans Sport Show 2024, 05-25-2024.jpg](https://commons.wikimedia.org/wiki/File:2024_Toyota_Coaster_V6,_Motul_Trans_Sport_Show_2024,_05-25-2024.jpg) | Ethan Llamas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-vn-005.jpg | Toyota Granvia 3.5P AT | [Toyota Granvia H300 Black Diplomatic (1).jpg](https://commons.wikimedia.org/wiki/File:Toyota_Granvia_H300_Black_Diplomatic_(1).jpg) | Damian B Oh | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-tx-001.jpg | Toyota Hiace HR Prison Van Converted 2.5D MT | [AU-Q-Police-vehicle Toyota-Hiace-2023 20260210.jpg](https://commons.wikimedia.org/wiki/File:AU-Q-Police-vehicle_Toyota-Hiace-2023_20260210.jpg) | Q8682 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| assets/vehicles/msv-md-001.jpg | Toyota Hilux DC GR Sport Custom Interior 2.8D AT 4x4 | [Toyota Hilux GUN226 2.8 Conquest 4x4 GR Parts PIMS 2026 01.jpg](https://commons.wikimedia.org/wiki/File:Toyota_Hilux_GUN226_2.8_Conquest_4x4_GR_Parts_PIMS_2026_01.jpg) | Ethan Llamas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-md-002.jpg | Toyota Hilux DC Travo Body Kit 2.7P AT 4x4 | [Toyota HiLux Invincible (AN220-AN230) IMG 8921.jpg](https://commons.wikimedia.org/wiki/File:Toyota_HiLux_Invincible_(AN220-AN230)_IMG_8921.jpg) | Alexander Migl | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-md-003.jpg | Toyota LC300 Xtreme Edition 3.5P AT | [Toyota Land Cruiser 300 4x4 ZX 2025 (1).jpg](https://commons.wikimedia.org/wiki/File:Toyota_Land_Cruiser_300_4x4_ZX_2025_(1).jpg) | Captainmorlypogi1959 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-md-004.jpg | Toyota Fortuner Custom Interior 2.7P AT 4x4 | [Toyota Fortuner 4x2 Legender 2024 (3).jpg](https://commons.wikimedia.org/wiki/File:Toyota_Fortuner_4x2_Legender_2024_(3).jpg) | Captainmorlypogi1959 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-em-001.jpg | Toyota Hiace HR Ambulance 2.5D MT | [Toyota Hiace Commuter Ambulance 2023 (1).jpg](https://commons.wikimedia.org/wiki/File:Toyota_Hiace_Commuter_Ambulance_2023_(1).jpg) | Captainmorlypogi1959 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-em-002.jpg | Toyota LC78 Ambulance 4.2D MT | [Toyota Land Cruiser HZJ78 FL3 4.2 Troop Carrier Manila DRRMO Ambulance.jpg](https://commons.wikimedia.org/wiki/File:Toyota_Land_Cruiser_HZJ78_FL3_4.2_Troop_Carrier_Manila_DRRMO_Ambulance.jpg) | Ethan Llamas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-em-003.jpg | Fire Fighting Truck | [１消防車.jpg](https://commons.wikimedia.org/wiki/File:%EF%BC%91%E6%B6%88%E9%98%B2%E8%BB%8A.jpg) | Yogou0088 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-pt-001.jpg | Service & Replacement Tyres | [Assorted stacked automotive tires.jpg](https://commons.wikimedia.org/wiki/File:Assorted_stacked_automotive_tires.jpg) | HopsonRoad (Stephen Flanders) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-pt-002.jpg | All-Terrain Tyre Set for 4x4 & Pickups | [AT-Profil bei Offroadreifen.jpg](https://commons.wikimedia.org/wiki/File:AT-Profil_bei_Offroadreifen.jpg) | Lothar Gerlach | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| assets/vehicles/msv-pt-003.jpg | Brake Disc & Service Parts | [Ventilated 2-Piece Floating Disc Curved Drilled & Slotted Brake Rotor.jpg](https://commons.wikimedia.org/wiki/File:Ventilated_2-Piece_Floating_Disc_Curved_Drilled_%26_Slotted_Brake_Rotor.jpg) | Atharv Chandel | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |

- Logo and favicon: MS Ventures brand kit.
- Brand names of vehicle manufacturers are trademarks of their respective owners and are used only to describe vehicles.
