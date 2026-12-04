'use strict';

/*
 * The four site menus (Strapi → Menus), with the links the design uses today.
 * Item: [title, url, children?]. Seeded locally by `npm run seed:menus`; also the reference list for building them on Cloud.
 *
 * How the site reads them (trade-tools-website/lib/menu.ts):
 *  main-menu   Desktop header. Top items = header links. The item whose children have children is the mega menu
 *              (children = columns, grandchildren = column links; children without children = links along its bottom).
 *              The other item with children is a plain dropdown. Dropdown items don't need a URL.
 *  mobile-menu Phone menu, exactly as built: an item with children = an expandable section titled with its name (its own
 *              URL isn't used), an item without children = a plain link. Any number of sections, in admin order.
 *  footer-menu Footer link list (flat).
 *  legal-menu  Small legal links at the very bottom (flat).
 */

const locations = [
  ['Vernon', '/locations/vernon/'],
  ['Kamloops', '/locations/kamloops/'],
  ['Kelowna', '/locations/kelowna/'],
  ['Shuswap', '/locations/shuswap/'],
];

module.exports = [
  {
    title: 'Main menu',
    slug: 'main-menu',
    items: [
      ['Services', '', [
        ['Heating & Cooling', '/heating-cooling/', [
          ['Furnace installation', '/heating-cooling/furnace-installation/'],
          ['Furnace & heating repair', '/heating-cooling/furnace-repair/'],
          ['Heat pump installation', '/heating-cooling/heat-pump-installation/'],
          ['Heat pump repair', '/heating-cooling/heat-pump-repair/'],
          ['AC installation', '/heating-cooling/ac-installation/'],
          ['AC repair', '/heating-cooling/ac-repair/'],
          ['Ductless mini-splits', '/heating-cooling/ductless-mini-splits/'],
          ['Boilers', '/heating-cooling/boilers/'],
          ['Tune-ups & maintenance', '/heating-cooling/tune-ups-maintenance/'],
          ['Air duct cleaning', '/heating-cooling/air-duct-cleaning/'],
          ['Indoor air quality', '/heating-cooling/indoor-air-quality/'],
          ['Attic insulation', '/heating-cooling/attic-insulation/'],
        ]],
        ['Plumbing', '/plumbing/', [
          ['Plumbing repair', '/plumbing/plumbing-repair/'],
          ['Water heater installation', '/plumbing/water-heater-installation/'],
          ['Water heater repair', '/plumbing/water-heater-repair/'],
          ['Tankless water heaters', '/plumbing/tankless-water-heaters/'],
          ['Leak detection', '/plumbing/leak-detection/'],
          ['Repiping & Poly-B replacement', '/plumbing/repiping-poly-b-replacement/'],
          ['Water treatment', '/plumbing/water-treatment/'],
        ]],
        ['Drains & Sewers', '/drains-sewers/', [
          ['Drain clearing', '/drains-sewers/drain-clearing/'],
          ['Hydro jetting', '/drains-sewers/hydro-jetting/'],
          ['Camera inspection', '/drains-sewers/camera-inspection/'],
          ['Sewer line repair & replacement', '/drains-sewers/sewer-line-repair-replacement/'],
          ['Water line repair & replacement', '/drains-sewers/water-line-repair-replacement/'],
        ]],
        ['Electrical & Lighting', '/electrical-lighting/', [
          ['Electrical repair', '/electrical-lighting/electrical-repair/'],
          ['Panel upgrades & EV chargers', '/electrical-lighting/panel-upgrades-ev-chargers/'],
          ['Rewiring & renovations', '/electrical-lighting/rewiring-renovations/'],
          ['Generators', '/electrical-lighting/generators/'],
          ['Lighting installation', '/electrical-lighting/lighting-installation/'],
          ['Gemstone Lighting', '/gemstone-lighting/'],
        ]],
        ['Homeowner guides', '/guides/'],
        ['Online quotes & filters', '/shop/'],
      ]],
      ['Locations', '', locations],
      ['Offers', '/offers/'],
      ['Plans', '/service-partner-plan/'],
      ['About', '/about/'],
    ],
  },
  {
    title: 'Mobile menu',
    slug: 'mobile-menu',
    items: [
      ['Services', '', [
        ['Heating & Cooling', '/heating-cooling/'],
        ['Plumbing', '/plumbing/'],
        ['Drains & Sewers', '/drains-sewers/'],
        ['Electrical & Lighting', '/electrical-lighting/'],
        ['Gemstone Lighting', '/gemstone-lighting/'],
      ]],
      ['Locations', '', locations],
      ['Offers', '/offers/'],
      ['Service Partner Plan', '/service-partner-plan/'],
      ['Online quotes & filters', '/shop/'],
      ['Financing', '/financing/'],
      ['Reviews', '/reviews/'],
      ['Homeowner guides', '/guides/'],
      ['About', '/about/'],
      ['Careers', '/careers/'],
      ['Contact', '/contact/'],
    ],
  },
  {
    title: 'Footer menu',
    slug: 'footer-menu',
    items: [
      ['Heating & Cooling', '/heating-cooling/'],
      ['Plumbing', '/plumbing/'],
      ['Drains & Sewers', '/drains-sewers/'],
      ['Electrical', '/electrical-lighting/'],
      ['Service Partner Plan', '/service-partner-plan/'],
      ['Offers', '/offers/'],
      ['Online quotes & filters', '/shop/'],
      ['Financing', '/financing/'],
      ['About', '/about/'],
      ['Reviews', '/reviews/'],
      ['Homeowner guides', '/guides/'],
      ['Careers', '/careers/'],
      ['Contact', '/contact/'],
    ],
  },
  {
    title: 'Legal menu',
    slug: 'legal-menu',
    items: [
      ['Privacy policy', '/privacy-policy/'],
      ['Accessibility', '/accessibility/'],
      ['Warranty terms', '/warranty/'],
      ['Plan terms', '/service-partner-plan/terms/'],
      ['Cookie policy', '/cookie-policy/'],
    ],
  },
];
