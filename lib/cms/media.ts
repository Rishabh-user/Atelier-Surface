/** Uploaded images, kept in the database so they work on hosts without a disk. */
import { randomBytes } from "node:crypto";

import { all, get, run } from "@/lib/db";

export const MAX_UPLOAD = 4 * 1024 * 1024;
const types: Record<string, number[]> = { "image/jpeg": [0xff, 0xd8, 0xff], "image/png": [0x89, 0x50, 0x4e, 0x47], "image/webp": [0x52, 0x49, 0x46, 0x46] };

export type Media = { id: string; name: string; size: number; created_at: string };

export async function saveImage(file: File): Promise<string> {
  if (!file.size) throw new Error("Choose an image first.");
  if (file.size > MAX_UPLOAD) throw new Error("Images must be under 4 MB.");
  const bytes = new Uint8Array(await file.arrayBuffer());
  // Trust the file's first bytes, not the type the browser claims.
  const type = Object.keys(types).find((t) => types[t].every((b, i) => bytes[i] === b));
  if (!type) throw new Error("Upload a JPG, PNG or WebP image.");
  const id = `${randomBytes(9).toString("base64url")}.${type.slice(6).replace("jpeg", "jpg")}`;
  await run("insert into media (id, name, type, size, bytes) values (?, ?, ?, ?, ?)", id, file.name.slice(0, 200), type, file.size, bytes);
  return `/media/${id}`;
}

export const listMedia = () => all<Media>("select id, name, size, created_at from media order by created_at desc, id limit 500");
export const readImage = (id: string) => get<{ type: string; bytes: ArrayBuffer }>("select type, bytes from media where id = ?", id);
export const deleteImage = (id: string) => run("delete from media where id = ?", id);
