import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUp } from "lucide-react";

import { deleteDoc, moveDoc } from "@/app/admin/actions";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { buttonVariants } from "@/components/ui/button";
import { collections } from "@/lib/cms/collections";
import { isCollection } from "@/lib/cms/defaults";
import { readCollection } from "@/lib/cms/store";
import { requireUser } from "@/lib/portal/auth";

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function CollectionPage({ params }: { params: Promise<{ collection: string }> }) {
  await requireUser("manager", "editor");
  const { collection } = await params;
  if (!isCollection(collection)) notFound();
  const info = collections[collection];
  const docs = await readCollection(collection);
  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display-h2">{info.label}</h1>
          <p className="mt-2 text-[14px] text-sage">{info.help}</p>
        </div>
        {info.editable && <Link href={`/admin/${collection}/_new`} className={buttonVariants({ size: "lg" })}>Add {info.one}</Link>}
      </div>
      {docs.length === 0 && <p className="text-sage">Nothing here yet.</p>}
      <ul className="divide-y divide-line border-y border-line">
        {docs.map((d, i) => (
          <li key={d.id} className="flex flex-wrap items-center gap-4 py-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {typeof d.image === "string" && d.image && <img src={d.image} alt="" loading="lazy" className="size-12 border border-line object-cover" />}
            <Link href={`/admin/${collection}/${encodeURIComponent(d.id)}`} className="min-w-0 flex-1 text-[16px] hover:text-forest">{info.name(d) || d.id}</Link>
            {info.path && <Link href={info.path(d.id)} target="_blank" className="text-[13px] text-sage underline underline-offset-4">View</Link>}
            {info.editable && (
              <div className="flex items-center gap-1">
                {([["-1", "Move up", ArrowUp, i === 0], ["1", "Move down", ArrowDown, i === docs.length - 1]] as const).map(([by, text, Icon, off]) => (
                  <form key={by} action={moveDoc}>
                    <input type="hidden" name="collection" value={collection} />
                    <input type="hidden" name="id" value={d.id} />
                    <input type="hidden" name="by" value={by} />
                    <button aria-label={text} disabled={off} className="inline-flex size-8 items-center justify-center border border-line disabled:opacity-30"><Icon className="size-3.5" /></button>
                  </form>
                ))}
                <form action={deleteDoc}>
                  <input type="hidden" name="collection" value={collection} />
                  <input type="hidden" name="id" value={d.id} />
                  <ConfirmButton question={`Delete "${info.name(d) || d.id}"? This cannot be undone.`}>Delete</ConfirmButton>
                </form>
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
