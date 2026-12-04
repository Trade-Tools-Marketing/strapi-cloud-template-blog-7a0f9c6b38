# Site menus: building them in Strapi → Menus

The site reads four menus by their **slug**. Build each one in **Strapi → Menus → Create new menu**, then add items in the tree editor. Drag an item onto another to nest it. Save the menu when done: menus have no Publish step, they go live on save.

If a menu doesn't exist (or is empty), that part of the site keeps its built-in links, so you can build them one at a time.

**How each menu is read**

| Slug | Shows in | Rules |
|---|---|---|
| `main-menu` | Desktop header | Top items = header links. The item whose sub-items have their own sub-items becomes the **mega menu**: its sub-items are the columns, their sub-items the column links, and its sub-items *without* children are the links along the bottom. The other item with sub-items is a plain **dropdown**. Dropdown items don't need a URL. |
| `mobile-menu` | Phone menu | Shown exactly as built, in order. An item with sub-items = an expandable section titled with its name (its own URL isn't used; add a "View all…" sub-item to link the hub page). An item without sub-items = a plain link. Any number of sections. |
| `footer-menu` | Footer links | Flat list. |
| `legal-menu` | Small links at the very bottom | Flat list. |

URLs below are today's; change any of them to the URL you want (e.g. the old-site URLs in URL-CHANGES.md). Start internal URLs with `/`. Leave **Target** empty, or choose `_blank` for an outside site.

## Main menu: slug `main-menu` (45 items)

| Item | URL |
|---|---|
| **Services** | *(none, opens a dropdown)* |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Heating & Cooling | `/heating-cooling/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Furnace installation | `/heating-cooling/furnace-installation/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Furnace & heating repair | `/heating-cooling/furnace-repair/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Heat pump installation | `/heating-cooling/heat-pump-installation/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Heat pump repair | `/heating-cooling/heat-pump-repair/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ AC installation | `/heating-cooling/ac-installation/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ AC repair | `/heating-cooling/ac-repair/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Ductless mini-splits | `/heating-cooling/ductless-mini-splits/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Boilers | `/heating-cooling/boilers/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Tune-ups & maintenance | `/heating-cooling/tune-ups-maintenance/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Air duct cleaning | `/heating-cooling/air-duct-cleaning/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Indoor air quality | `/heating-cooling/indoor-air-quality/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Attic insulation | `/heating-cooling/attic-insulation/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Plumbing | `/plumbing/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Plumbing repair | `/plumbing/plumbing-repair/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Water heater installation | `/plumbing/water-heater-installation/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Water heater repair | `/plumbing/water-heater-repair/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Tankless water heaters | `/plumbing/tankless-water-heaters/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Leak detection | `/plumbing/leak-detection/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Repiping & Poly-B replacement | `/plumbing/repiping-poly-b-replacement/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Water treatment | `/plumbing/water-treatment/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Drains & Sewers | `/drains-sewers/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Drain clearing | `/drains-sewers/drain-clearing/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Hydro jetting | `/drains-sewers/hydro-jetting/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Camera inspection | `/drains-sewers/camera-inspection/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Sewer line repair & replacement | `/drains-sewers/sewer-line-repair-replacement/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Water line repair & replacement | `/drains-sewers/water-line-repair-replacement/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Electrical & Lighting | `/electrical-lighting/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Electrical repair | `/electrical-lighting/electrical-repair/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Panel upgrades & EV chargers | `/electrical-lighting/panel-upgrades-ev-chargers/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Rewiring & renovations | `/electrical-lighting/rewiring-renovations/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Generators | `/electrical-lighting/generators/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Lighting installation | `/electrical-lighting/lighting-installation/` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ Gemstone Lighting | `/gemstone-lighting/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Homeowner guides | `/guides/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Online quotes & filters | `/shop/` |
| **Locations** | *(none, opens a dropdown)* |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Vernon | `/locations/vernon/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Kamloops | `/locations/kamloops/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Kelowna | `/locations/kelowna/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Shuswap | `/locations/shuswap/` |
| **Offers** | `/offers/` |
| **Plans** | `/service-partner-plan/` |
| **About** | `/about/` |

## Mobile menu: slug `mobile-menu` (20 items)

| Item | URL |
|---|---|
| **Services** | *(none, opens a dropdown)* |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Heating & Cooling | `/heating-cooling/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Plumbing | `/plumbing/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Drains & Sewers | `/drains-sewers/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Electrical & Lighting | `/electrical-lighting/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Gemstone Lighting | `/gemstone-lighting/` |
| **Locations** | *(none, opens a dropdown)* |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Vernon | `/locations/vernon/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Kamloops | `/locations/kamloops/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Kelowna | `/locations/kelowna/` |
| &nbsp;&nbsp;&nbsp;&nbsp;└ Shuswap | `/locations/shuswap/` |
| **Offers** | `/offers/` |
| **Service Partner Plan** | `/service-partner-plan/` |
| **Online quotes & filters** | `/shop/` |
| **Financing** | `/financing/` |
| **Reviews** | `/reviews/` |
| **Homeowner guides** | `/guides/` |
| **About** | `/about/` |
| **Careers** | `/careers/` |
| **Contact** | `/contact/` |

## Footer menu: slug `footer-menu` (13 items)

| Item | URL |
|---|---|
| **Heating & Cooling** | `/heating-cooling/` |
| **Plumbing** | `/plumbing/` |
| **Drains & Sewers** | `/drains-sewers/` |
| **Electrical** | `/electrical-lighting/` |
| **Service Partner Plan** | `/service-partner-plan/` |
| **Offers** | `/offers/` |
| **Online quotes & filters** | `/shop/` |
| **Financing** | `/financing/` |
| **About** | `/about/` |
| **Reviews** | `/reviews/` |
| **Homeowner guides** | `/guides/` |
| **Careers** | `/careers/` |
| **Contact** | `/contact/` |

## Legal menu: slug `legal-menu` (5 items)

| Item | URL |
|---|---|
| **Privacy policy** | `/privacy-policy/` |
| **Accessibility** | `/accessibility/` |
| **Warranty terms** | `/warranty/` |
| **Plan terms** | `/service-partner-plan/terms/` |
| **Cookie policy** | `/cookie-policy/` |

