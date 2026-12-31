import { removeImage } from "@/app/admin/actions";
import ConfirmButton from "@/components/admin/ConfirmButton";
import UploadForm from "@/components/admin/UploadForm";
import { listMedia } from "@/lib/cms/media";
import { requireUser } from "@/lib/portal/auth";

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function MediaPage() {
  await requireUser("manager", "editor");
  const media = await listMedia();
  return (
    <>
      <h1 className="display-h2 mb-2">Image library</h1>
      <p className="mb-6 max-w-[70ch] text-[14px] text-sage">JPG, PNG or WebP under 4 MB. Uploaded images can be chosen in any image field. Check you have the right to publish them.</p>
      <UploadForm />
      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {media.map((m) => (
          <li key={m.id} className="border border-line p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/media/${m.id}`} alt={m.name} loading="lazy" className="aspect-square w-full object-cover" />
            <p className="mt-2 truncate text-[12px]">{m.name}</p>
            <p className="text-[11px] text-sage">/media/{m.id}</p>
            <form action={removeImage} className="mt-2">
              <input type="hidden" name="id" value={m.id} />
              <ConfirmButton question="Delete this image? Pages still using it will show a gap.">Delete</ConfirmButton>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
