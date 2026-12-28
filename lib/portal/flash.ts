import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/** Sends a one-off message to the next page. A cookie, so a crafted link cannot put words on screen. */
export async function done(path: string, message: string, error = false): Promise<never> {
  (await cookies()).set("as_flash", JSON.stringify({ message, error }), { httpOnly: true, sameSite: "lax", path: "/portal", maxAge: 5 });
  redirect(path);
}

export async function readFlash(): Promise<{ message: string; error: boolean } | null> {
  try {
    return JSON.parse((await cookies()).get("as_flash")?.value ?? "null");
  } catch {
    return null;
  }
}
