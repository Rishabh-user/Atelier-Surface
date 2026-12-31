/** Uncached reads and writes of content documents. Server code only. */
import { defaults, type Collection, type Doc } from "@/lib/cms/defaults";
import { withDefaults } from "@/lib/cms/merge";
import { all, databaseAvailable, run, transaction } from "@/lib/db";

export async function readCollection(collection: Collection): Promise<Doc[]> {
  const base = defaults[collection] as Doc[];
  if (!databaseAvailable) return base;
  const stored = await all<{ id: string; data: string }>("select id, data from content where collection = ? order by position, id", collection);
  if (!stored.length) return base;
  const byId = new Map(base.map((d) => [d.id, d]));
  const docs = stored.map((r) => ({ ...withDefaults(byId.get(r.id) ?? ({} as Doc), JSON.parse(r.data)), id: r.id }));
  // Pages and settings are fixed slots: a slot added to the code appears even when others are stored.
  if (collection === "pages" || collection === "settings") {
    const have = new Set(docs.map((d) => d.id));
    docs.push(...base.filter((d) => !have.has(d.id)));
  }
  return docs;
}

/** Copies the built-in content of any still-empty collection into the database. */
export async function seed(collection: Collection) {
  const base = defaults[collection] as Doc[];
  const count = (await all<{ id: string }>("select id from content where collection = ?", collection)).length;
  const fixed = collection === "pages" || collection === "settings" || collection === "banners";
  if (count && !fixed) return;
  await transaction(async ({ run }) => {
    for (const [i, d] of base.entries())
      await run("insert or ignore into content (collection, id, position, data) values (?, ?, ?, ?)", collection, d.id, i, JSON.stringify(d));
  });
}

export async function writeDoc(collection: Collection, doc: Doc, by: string) {
  await seed(collection);
  await run(
    `insert into content (collection, id, position, data, updated_by) values (?, ?, (select coalesce(max(position), -1) + 1 from content where collection = ?), ?, ?)
     on conflict (collection, id) do update set data = excluded.data, updated_at = datetime('now'), updated_by = excluded.updated_by`,
    collection, doc.id, collection, JSON.stringify(doc), by,
  );
}

export async function removeDoc(collection: Collection, id: string) {
  await seed(collection);
  await run("delete from content where collection = ? and id = ?", collection, id);
}

export async function reorder(collection: Collection, id: string, by: -1 | 1) {
  await seed(collection);
  const ids = (await all<{ id: string }>("select id from content where collection = ? order by position, id", collection)).map((r) => r.id);
  const i = ids.indexOf(id);
  if (i < 0 || i + by < 0 || i + by >= ids.length) return;
  [ids[i], ids[i + by]] = [ids[i + by], ids[i]];
  await transaction(async ({ run }) => {
    for (const [position, x] of ids.entries()) await run("update content set position = ? where collection = ? and id = ?", position, collection, x);
  });
}
