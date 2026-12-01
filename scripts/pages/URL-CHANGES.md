# URL changes: matching the old foxandsons.ca structure

Agreed with the client on 2026-12-01. The new site keeps the old site's URLs wherever a page exists on both, so search rankings and bookmarks carry over. Old URLs without their own new page get a permanent (301) redirect to the closest new page.

**Every URL ends with `/`**, like the old site (e.g. `/about-us/`). In the Slug field you type it **without** slashes at the start or end: `about-us`, not `/about-us/`.

**How to edit on Strapi Cloud:** Content Manager → Page → open the page → change the field → **Save** → **Publish**. The live site only shows published content.

## 1. Page slugs to change on Strapi Cloud

| ☐ | Page | Slug now | Change slug to | Live URL after |
|---|---|---|---|---|
| ☐ | About | `about` | `about-us` | /about-us/ |
| ☐ | Careers | `careers` | `contact-us/careers` | /contact-us/careers/ |
| ☐ | Financing | `financing` | `about-us/financing-options-plans` | /about-us/financing-options-plans/ |
| ☐ | Reviews | `reviews` | `about-us/local-service-reviews` | /about-us/local-service-reviews/ |
| ☐ | Offers | `offers` | `all-offers` | /all-offers/ |
| ☐ | Fur Fur Furnace | `offers/fur-fur-furnace` | `fff` | /fff/ |
| ☐ | Service Partner Plan | `service-partner-plan` | `about-us/maintenance-plan` | /about-us/maintenance-plan/ |
| ☐ | Gemstone Lighting | `gemstone-lighting` | `architecturallighting` | /architecturallighting/ |
| ☐ | Plumbing hub | `plumbing` | `plumbing-services` | /plumbing-services/ |
| ☐ | Furnace installation | `heating-cooling/furnace-installation` | `hvac-services/furnace-installation` | /hvac-services/furnace-installation/ |
| ☐ | Furnace repair | `heating-cooling/furnace-repair` | `hvac-services/furnace-repair` | /hvac-services/furnace-repair/ |
| ☐ | Homeowner guides | `guides` | `blog` | /blog/ |
| ☐ | Poly-B guide | `guides/poly-b-piping` | `blog/poly-b-piping-in-your-home-what-are-the-dangers` | /blog/poly-b-piping-in-your-home-what-are-the-dangers/ |

**No change** (6 pages): Home (`home`, shown at /), Contact (`contact`), Shop (`shop`), Privacy policy (`privacy-policy`), Kamloops (`locations/kamloops`), Thank you (`thank-you`).

## 2. Combined pages: one new page replaces several old ones

These new pages aren't built yet, but the menus and service cards link to them. Each old URL in the right-hand column will redirect (301) to the new page.

| New page | New URL | Old URLs that redirect to it |
|---|---|---|
| Boilers | /hvac-services/boilers/ | /hvac-services/boiler-installation/, /hvac-services/boiler-repair/, /hvac-services/boiler-maintenance/ |
| Tune-ups & maintenance | /hvac-services/furnace-maintenance/ *(keeps the old URL)* | /hvac-services/heating-maintenance/, /hvac-services/heat-pump-maintenance/, /hvac-services/air-conditioning-maintenance/ |
| Indoor air quality | /hvac-services/indoor-air-quality/ | /hvac-services/humidifier-installation/, /hvac-services/dehumidifier-installation/ |
| Ductless mini-splits | /hvac-services/ductless-mini-splits/ | /hvac-services/mini-split-installation/, /hvac-services/mini-split-repair/ |
| Tankless water heaters | /plumbing-services/tankless-water-heaters/ | /plumbing-services/tankless-water-heater-installation/, -repair/, -maintenance/ |
| Water treatment | /plumbing-services/water-treatment/ | /plumbing-services/water-filtration-installation/, /plumbing-services/water-softener-installation/, /plumbing-services/water-softener-repair/ |
| Panel upgrades & EV chargers | /electrical-services/panel-upgrades-ev-chargers/ | /electrical-services/circuit-breaker-installation/, /electrical-services/electric-car-charging-installation/ |
| Rewiring & renovations | /electrical-services/rewiring-renovations/ | /electrical-services/electrical-installation/ |

**Renamed to the old URL** (one old page each, the new page takes the old address):

| New page | Uses old URL |
|---|---|
| Heating & Cooling hub | /hvac-services/ |
| Drains & Sewers hub | /drain-services/ |
| Electrical & Lighting hub | /electrical-services/ |
| AC installation / AC repair | /hvac-services/air-conditioning-installation/, /hvac-services/air-conditioning-repair/ |
| Attic insulation | /hvac-services/blown-in-insulation/ |
| Repiping & Poly-B replacement | /plumbing-services/repiping-installation/ |
| Drain clearing / Hydro jetting / Camera inspection | /drain-services/drain-clearing-service/, /drain-services/hydro-jetting-service/, /drain-services/camera-inspection-service/ |
| Sewer line / Water line repair & replacement | /drain-services/sewer-line-repair/, /drain-services/water-line-repair/ |
| Generators | /electrical-services/home-generator-installation/ |
| Guides (3 not yet built) | /blog/warning-signs-your-furnace-needs-replacing/, /blog/how-often-should-i-get-my-air-ducts-cleaned/, /blog/the-pros-and-cons-of-tankless-water-heaters/ |
| Yuck Unstuck offer | /unstuck/ |
| Warranty | /about-us/maintenance-plan/guarantees/ |
| Cookie policy | /cookie-policy-ca/ |

Other service pages keep their exact old URLs (e.g. /hvac-services/heat-pump-installation/, /plumbing-services/leak-detection/).

**Contact** is the one deliberate exception: it stays at **/contact/**. Only the exact address /contact-us/ redirects there; /contact-us/careers/ is its own page and is not redirected.

**New URLs with no old equivalent:** /locations/kamloops/ (and later /locations/vernon/, /kelowna/, /shuswap/), /thank-you/, /accessibility/, /about-us/maintenance-plan/terms/, /about-us/maintenance-plan/join/, /rebates/.

## 3. Still to confirm with the client

Redirects for old URLs with no matching new page. These are reasonable defaults; change any of them.

| Old URL(s) | Proposed redirect to |
|---|---|
| /hvac-services/financing/, /plumbing-services/financing/, /plumbing-services/financing/water-heaters/, /drain-services/financing/, /electrical-services/financing/ | /about-us/financing-options-plans/ |
| /job/plumber/, /job/hvac-service-technician/, /job/service-electrician/ | /contact-us/careers/ |
| /about-us/service-area/ | /contact/#locations |
| /all-offers/heating-specials/ (and plumbing, drain, electrical, cooling specials), /morerewards/ | /all-offers/ |
| Old one-off campaigns: /rcb/, /fit/, /fetch/, /phantoms/, /codered/, /twofur/, /freebruary/, /charityvan/, /owenscorning/, /referral/ | /all-offers/ |
| Blog posts with no new guide (incl. the recipes), and the 2 other tankless posts | /blog/ (tankless posts → the tankless guide) |
| /home/ | / |
| /about-us/videos/, /about-us/our-awards-recognition/ | /about-us/ |
| /contact-us/customer-service/, /contact-us/newsletter-sign-up/, /open-scheduler/ | /contact/ |
| Remaining old service URLs without a new page (e.g. /hvac-services/air-duct-repair/, /plumbing-services/sump-pump-repair/, /electrical-services/ceiling-fan-installation/) | their hub (/hvac-services/, /plumbing-services/, /drain-services/, /electrical-services/) until a page exists |

## 4. Links inside page content to change on Strapi Cloud (77)

Buttons, cards and text links inside the pages still point to the old new-site addresses. These are the links as originally seeded; **links you've added or changed on Cloud since then aren't in this list**, so check those pages for any other `/heating-cooling/`, `/plumbing/`, `/offers/`, `/reviews/`, `/service-partner-plan/`, `/about/`, `/financing/`, `/careers/`, `/guides/`, `/gemstone-lighting` or `/warranty/` links.

**Not on this list, because the code will handle them:** the header, mega menu, phone menu, footer and sticky bar. Those links come from the site code while Global is empty. *If someone has filled in Global → header or footer menus on Cloud, those links need the same changes.*

Most edits repeat: every **"Read all reviews"** link and every **Trust bar warranty link** changes the same way.

Pages not listed (Contact, Careers, Financing, Fur Fur Furnace, Shop, Privacy policy) have no links to change.

### Home (16)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 2. Trust bar | Warranty link | `/warranty/` | `/about-us/maintenance-plan/guarantees/` |
| ☐ | 3. Card grid "What’s going on at home?" | "Heating & Cooling" | `/heating-cooling/` | `/hvac-services/` |
| ☐ | 3. Card grid "What’s going on at home?" | "Plumbing" | `/plumbing/` | `/plumbing-services/` |
| ☐ | 3. Card grid "What’s going on at home?" | "Drains & Sewers" | `/drains-sewers/` | `/drain-services/` |
| ☐ | 3. Card grid "What’s going on at home?" | "Electrical & Lighting" | `/electrical-lighting/` | `/electrical-services/` |
| ☐ | 3. Card grid "What’s going on at home?" | "Gemstone Lighting" | `/gemstone-lighting/` | `/architecturallighting/` |
| ☐ | 5. Text image "Thinking about a new furnace or heat pum…" | "Furnaces" | `/heating-cooling/furnace-installation/` | `/hvac-services/furnace-installation/` |
| ☐ | 5. Text image "Thinking about a new furnace or heat pum…" | "Heat pumps" | `/heating-cooling/heat-pump-installation/` | `/hvac-services/heat-pump-installation/` |
| ☐ | 5. Text image "Thinking about a new furnace or heat pum…" | "Air conditioning" | `/heating-cooling/ac-installation/` | `/hvac-services/air-conditioning-installation/` |
| ☐ | 6. Reviews "The thing our customers say most: “They …" | "Read all reviews" | `/reviews/` | `/about-us/local-service-reviews/` |
| ☐ | 7. Text image "One less thing to remember about your ho…" | "See plans" | `/service-partner-plan/` | `/about-us/maintenance-plan/` |
| ☐ | 8. Text image "Started in a one-car garage in Vernon." | "Our story" | `/about/` | `/about-us/` |
| ☐ | 9. Offer grid "Right now at Fox" | "See all offers" | `/offers/` | `/all-offers/` |
| ☐ | 9. Offer grid "Right now at Fox" | "Fur Fur Furnace" | `/offers/fur-fur-furnace/` | `/fff/` |
| ☐ | 9. Offer grid "Right now at Fox" | "Yuck Unstuck" | `/offers/yuck-unstuck/` | `/unstuck/` |
| ☐ | 9. Offer grid "Right now at Fox" | "Gemstone Lighting" | `/gemstone-lighting/` | `/architecturallighting/` |

### About (1)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 8. Reviews "The thing our customers say most: “They …" | "Read all reviews" | `/reviews/` | `/about-us/local-service-reviews/` |

### Reviews (1)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 2. Reviews "Customer reviews" | "Read all reviews" | `/reviews/` | `/about-us/local-service-reviews/` |

### Offers (5)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 2. Offer grid "Current offers" | "Fur Fur Furnace" | `/offers/fur-fur-furnace/` | `/fff/` |
| ☐ | 2. Offer grid "Current offers" | "Yuck Unstuck" | `/offers/yuck-unstuck/` | `/unstuck/` |
| ☐ | 2. Offer grid "Current offers" | "Gemstone Lighting" | `/gemstone-lighting/#quote` | `/architecturallighting/#quote` |
| ☐ | 3. Offer grid "More ways to save" | "See financing" | `/financing/` | `/about-us/financing-options-plans/` |
| ☐ | 3. Offer grid "More ways to save" | "Join the plan" | `/service-partner-plan/#plans` | `/about-us/maintenance-plan/#plans` |

### Service Partner Plan (5)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 2. Trust bar | Warranty link | `/warranty/` | `/about-us/maintenance-plan/guarantees/` |
| ☐ | 5. Plan compare "Pick your plan" | "Basic" | `/service-partner-plan/join/?plan=basic` | `/about-us/maintenance-plan/join/?plan=basic` |
| ☐ | 5. Plan compare "Pick your plan" | "Plus" | `/service-partner-plan/join/?plan=plus` | `/about-us/maintenance-plan/join/?plan=plus` |
| ☐ | 5. Plan compare "Pick your plan" | "Pro" | `/service-partner-plan/join/?plan=pro` | `/about-us/maintenance-plan/join/?plan=pro` |
| ☐ | 7. Reviews "The thing our customers say most: “They …" | "Read all reviews" | `/reviews/` | `/about-us/local-service-reviews/` |

### Plumbing (15)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 2. Trust bar | Warranty link | `/warranty/` | `/about-us/maintenance-plan/guarantees/` |
| ☐ | 3. Card grid "What’s going on?" | "No hot water" | `/plumbing/water-heater-repair/` | `/plumbing-services/water-heater-repair/` |
| ☐ | 3. Card grid "What’s going on?" | "Leak or burst pipe" | `/plumbing/plumbing-repair/` | `/plumbing-services/plumbing-repair/` |
| ☐ | 3. Card grid "What’s going on?" | "Hidden leak or a high water bill" | `/plumbing/leak-detection/` | `/plumbing-services/leak-detection/` |
| ☐ | 3. Card grid "What’s going on?" | "Low water pressure" | `/plumbing/plumbing-repair/` | `/plumbing-services/plumbing-repair/` |
| ☐ | 3. Card grid "What’s going on?" | "Poly-B pipes" | `/plumbing/repiping-poly-b-replacement/` | `/plumbing-services/repiping-installation/` |
| ☐ | 3. Card grid "What’s going on?" | "Old or leaking water tank" | `/plumbing/water-heater-installation/` | `/plumbing-services/water-heater-installation/` |
| ☐ | 5. Card grid "Plumbing services" | "Plumbing repair" | `/plumbing/plumbing-repair/` | `/plumbing-services/plumbing-repair/` |
| ☐ | 5. Card grid "Plumbing services" | "Water heater installation" | `/plumbing/water-heater-installation/` | `/plumbing-services/water-heater-installation/` |
| ☐ | 5. Card grid "Plumbing services" | "Water heater repair" | `/plumbing/water-heater-repair/` | `/plumbing-services/water-heater-repair/` |
| ☐ | 5. Card grid "Plumbing services" | "Tankless water heaters" | `/plumbing/tankless-water-heaters/` | `/plumbing-services/tankless-water-heaters/` |
| ☐ | 5. Card grid "Plumbing services" | "Leak detection" | `/plumbing/leak-detection/` | `/plumbing-services/leak-detection/` |
| ☐ | 5. Card grid "Plumbing services" | "Repiping & Poly-B" | `/plumbing/repiping-poly-b-replacement/` | `/plumbing-services/repiping-installation/` |
| ☐ | 5. Card grid "Plumbing services" | "Water treatment" | `/plumbing/water-treatment/` | `/plumbing-services/water-treatment/` |
| ☐ | 6. Reviews "The thing our customers say most: “They …" | "Read all reviews" | `/reviews/` | `/about-us/local-service-reviews/` |

### Furnace installation (6)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 2. Trust bar | Warranty link | `/warranty/` | `/about-us/maintenance-plan/guarantees/` |
| ☐ | 3. Feature list "Signs your furnace is ready to retire" | "Read: Signs your furnace needs replacing" | `/guides/signs-your-furnace-needs-replacing/` | `/blog/warning-signs-your-furnace-needs-replacing/` |
| ☐ | 5. Reviews "The thing our customers say most: “They …" | "Read all reviews" | `/reviews/` | `/about-us/local-service-reviews/` |
| ☐ | 11. Card grid "Related services" | "Furnace repair" | `/heating-cooling/furnace-repair/` | `/hvac-services/furnace-repair/` |
| ☐ | 11. Card grid "Related services" | "Heat pump installation" | `/heating-cooling/heat-pump-installation/` | `/hvac-services/heat-pump-installation/` |
| ☐ | 11. Card grid "Related services" | "Service Partner Plan" | `/service-partner-plan/` | `/about-us/maintenance-plan/` |

### Furnace & heating repair (8)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 2. Trust bar | Warranty link | `/warranty/` | `/about-us/maintenance-plan/guarantees/` |
| ☐ | 6. Text image "Repair or replace? We’ll tell you honest…" | "Furnace installation" | `/heating-cooling/furnace-installation/` | `/hvac-services/furnace-installation/` |
| ☐ | 6. Text image "Repair or replace? We’ll tell you honest…" | "Signs your furnace needs replacing" | `/guides/signs-your-furnace-needs-replacing/` | `/blog/warning-signs-your-furnace-needs-replacing/` |
| ☐ | 7. Text image "Members save on repairs." | "See the plan" | `/service-partner-plan/` | `/about-us/maintenance-plan/` |
| ☐ | 9. Reviews "The thing our customers say most: “They …" | "Read all reviews" | `/reviews/` | `/about-us/local-service-reviews/` |
| ☐ | 11. Card grid "Related services" | "Furnace installation" | `/heating-cooling/furnace-installation/` | `/hvac-services/furnace-installation/` |
| ☐ | 11. Card grid "Related services" | "Tune-ups & maintenance" | `/heating-cooling/tune-ups-maintenance/` | `/hvac-services/furnace-maintenance/` |
| ☐ | 11. Card grid "Related services" | "Service Partner Plan" | `/service-partner-plan/` | `/about-us/maintenance-plan/` |

### Gemstone Lighting (3)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 2. Trust bar | Warranty link | `/warranty/` | `/about-us/maintenance-plan/guarantees/` |
| ☐ | 11. Reviews "The thing our customers say most: “They …" | "Read all reviews" | `/reviews/` | `/about-us/local-service-reviews/` |
| ☐ | 12. Faq "Gemstone Lighting questions" | Link in text: "See them on your house" | `/gemstone-lighting#gvz-open` | `/architecturallighting#gvz-open` |

### Kamloops (8)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 2. Trust bar | Warranty link | `/warranty/` | `/about-us/maintenance-plan/guarantees/` |
| ☐ | 3. Card grid "Services in Kamloops" | "Heating & Cooling" | `/heating-cooling/` | `/hvac-services/` |
| ☐ | 3. Card grid "Services in Kamloops" | "Plumbing" | `/plumbing/` | `/plumbing-services/` |
| ☐ | 3. Card grid "Services in Kamloops" | "Drains & Sewers" | `/drains-sewers/` | `/drain-services/` |
| ☐ | 3. Card grid "Services in Kamloops" | "Electrical & Lighting" | `/electrical-lighting/` | `/electrical-services/` |
| ☐ | 3. Card grid "Services in Kamloops" | "Gemstone Lighting" | `/gemstone-lighting/` | `/architecturallighting/` |
| ☐ | 7. Reviews "The thing our customers say most: “They …" | "Read all reviews" | `/reviews/` | `/about-us/local-service-reviews/` |
| ☐ | 9. Faq "Kamloops questions" | Link in text: "Water line repair" | `/drains-sewers/water-line-repair-replacement/` | `/drain-services/water-line-repair/` |

### Homeowner guides (4)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 2. Guide hub | "Signs your furnace needs replacing" | `/guides/signs-your-furnace-needs-replacing/` | `/blog/warning-signs-your-furnace-needs-replacing/` |
| ☐ | 2. Guide hub | "How often should you clean your air ducts?" | `/guides/air-duct-cleaning/` | `/blog/how-often-should-i-get-my-air-ducts-cleaned/` |
| ☐ | 2. Guide hub | "Tankless water heaters, the honest pros and cons" | `/guides/tankless-water-heaters/` | `/blog/the-pros-and-cons-of-tankless-water-heaters/` |
| ☐ | 2. Guide hub | "Poly-B piping, what BC homeowners should know" | `/guides/poly-b-piping/` | `/blog/poly-b-piping-in-your-home-what-are-the-dangers/` |

### Poly-B piping, what BC homeowners should know (2)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 1. Guide article "Poly-B piping, what BC homeowners should" | "Repiping & Poly-B replacement" | `/plumbing/repiping-poly-b-replacement/` | `/plumbing-services/repiping-installation/` |
| ☐ | 1. Guide article "Poly-B piping, what BC homeowners should" | "Leak detection" | `/plumbing/leak-detection/` | `/plumbing-services/leak-detection/` |

### Thank you (3)

| ☐ | Section | Link | Change from | To |
|---|---|---|---|---|
| ☐ | 1. Message "Thanks, we’ve got your request." | "Service Partner Plan" | `/service-partner-plan/` | `/about-us/maintenance-plan/` |
| ☐ | 1. Message "Thanks, we’ve got your request." | "Current offers" | `/offers/` | `/all-offers/` |
| ☐ | 1. Message "Thanks, we’ve got your request." | "Reviews" | `/reviews/` | `/about-us/local-service-reviews/` |
