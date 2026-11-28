import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guests } from "@/data/mock";
import { StatusBadge } from "@/components/StatusBadge";
import { SectionCard } from "@/components/SectionCard";

export function generateStaticParams() {
  return guests.map((g) => ({ id: g.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const guest = guests.find((g) => g.id === id);
  return {
    title: guest ? `${guest.name} — Guest Book` : "Guest Not Found",
    description: "Wedding guest profile, table assignment and RSVP status.",
  };
}

export default async function GuestDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const index = guests.findIndex((x) => x.id === id);
  const guest = index >= 0 ? guests[index] : undefined;

  if (!guest) {
    notFound();
  }

  const prevGuest = index > 0 ? guests[index - 1] : null;
  const nextGuest = index < guests.length - 1 ? guests[index + 1] : null;

  return (
    <main className="page-shell">
      <div className="eyebrow">
        <Link href="/guests" className="hover:text-[#d47e6c]">
          THE GUEST BOOK
        </Link>{" "}
        / PROFILE
      </div>
      <h1 className="display my-5 text-5xl sm:text-6xl">{guest.name}</h1>

      <div className="max-w-xl">
        <SectionCard title="A place at our table" eyebrow="GUEST DETAILS">
          <div className="space-y-4 font-sans text-sm text-[#355c61]">
            <div className="flex items-center justify-between border-b border-[#eee8df] pb-3">
              <span className="muted text-xs uppercase tracking-wider">Email</span>
              <span className="font-medium text-[#173943]">{guest.email}</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#eee8df] pb-3">
              <span className="muted text-xs uppercase tracking-wider">Side</span>
              <span className="font-medium text-[#173943]">{guest.side}</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#eee8df] pb-3">
              <span className="muted text-xs uppercase tracking-wider">RSVP Status</span>
              <StatusBadge label={guest.status} />
            </div>
            <div className="flex items-center justify-between border-b border-[#eee8df] pb-3">
              <span className="muted text-xs uppercase tracking-wider">Table Assignment</span>
              <span className="font-medium text-[#173943]">{guest.table}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="btn-gold" href="/guests">
              Back to guests
            </Link>
            <Link className="btn-outline" href="/rsvp">
              Update via RSVP
            </Link>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#eee8df] pt-4 font-sans text-xs text-[#355c61]">
            {prevGuest ? (
              <Link
                href={`/guests/${prevGuest.id}`}
                className="underline decoration-[#65aaa0] underline-offset-4 hover:text-[#d47e6c]"
              >
                ← {prevGuest.name}
              </Link>
            ) : (
              <span className="muted">First guest</span>
            )}
            {nextGuest ? (
              <Link
                href={`/guests/${nextGuest.id}`}
                className="underline decoration-[#65aaa0] underline-offset-4 hover:text-[#d47e6c]"
              >
                {nextGuest.name} →
              </Link>
            ) : (
              <span className="muted">Last guest</span>
            )}
          </div>
        </SectionCard>
      </div>
    </main>
  );
}
