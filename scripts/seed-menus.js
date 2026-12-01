'use strict';

/*
 * Creates (or rebuilds) the four site menus from scripts/menus.js in the LOCAL database.
 *
 *   npm run seed:menus        (stop `strapi develop` first so SQLite isn't shared)
 *
 * Re-running replaces each menu's items. Menus on Strapi Cloud are managed in the admin (Strapi → Menus),
 * not by this script.
 */

const menus = require('./menus');

async function createItems(menuId, items, parentId) {
  for (const [order, [title, url, children]] of items.entries()) {
    const item = await strapi.documents('plugin::menus.menu-item').create({
      data: { title, url: url || null, target: '_self', order, root_menu: menuId, ...(parentId && { parent: parentId }) },
    });
    if (children) await createItems(menuId, children, item.documentId);
  }
}

const count = (items) => items.reduce((n, [, , c]) => n + 1 + (c ? count(c) : 0), 0);

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');
  const app = await createStrapi(await compileStrapi()).load();
  app.log.level = 'error';

  const menuDocs = strapi.documents('plugin::menus.menu');
  const itemDocs = strapi.documents('plugin::menus.menu-item');
  for (const { title, slug, items } of menus) {
    let menu = await menuDocs.findFirst({ filters: { slug } });
    if (menu) {
      const old = await itemDocs.findMany({ filters: { root_menu: { documentId: menu.documentId } }, limit: 1000 });
      for (const i of old) await itemDocs.delete({ documentId: i.documentId });
    } else {
      menu = await menuDocs.create({ data: { title, slug } });
    }
    await createItems(menu.documentId, items);
    console.log(`${slug}: ${count(items)} items`);
  }

  await app.destroy();
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
