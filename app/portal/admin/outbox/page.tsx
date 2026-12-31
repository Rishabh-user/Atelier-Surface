import { Shell, Unavailable } from "@/app/portal/ui";
import { portalEnabled, requireUser } from "@/lib/portal/auth";
import { all } from "@/lib/portal/db";

// Signed-in screen: always rendered on request.
export const instant = false;

export default async function OutboxPage() {
  if (!portalEnabled) return <Unavailable />;
  const user = await requireUser("manager");
  const mail = await all<{ id: number; recipient: string; subject: string; body: string; sent: number; at: string }>("select * from outbox order by id desc limit 50");
  return (
    <Shell title="Messages" user={user}>
      <p className="mb-8 max-w-[75ch] text-sage">Until an email service is connected, messages wait here for you to pass on. Password links are private: give each only to its owner.</p>
      <ul className="max-w-[860px] divide-y divide-line border-y border-line">
        {mail.map((m) => (
          <li key={m.id} className="py-4">
            <p className="text-ink">{m.subject}</p>
            <p className="text-[13px] text-sage">To {m.recipient} · {m.at} UTC · {m.sent ? "sent" : "not sent"}</p>
            <p className="mt-2 whitespace-pre-wrap break-all text-[14px]">{m.body}</p>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
