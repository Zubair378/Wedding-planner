import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { VendorCard } from "@/components/VendorCard";
import { vendors } from "@/data/mock";

export const metadata: Metadata = {
  title: "Wedding Vendors",
  description: "Browse the creative partners for your wedding celebration.",
};

export default function VendorsPage() {
  const bookedCount = vendors.filter((v) => v.status === "Booked").length;
  const shortlistedCount = vendors.filter((v) => v.status === "Shortlisted").length;
  const totalEstimate = vendors.reduce((sum, v) => sum + v.price, 0);

  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="THE CREATIVE TEAM"
        title="Meet the makers."
        description="A considered directory of the people and services behind the day."
        action={
          <Link className="btn-gold" href="/venues">
            Explore venues <ArrowUpRight size={15} />
          </Link>
        }
      />

      <div className="stat-grid mb-7">
        <StatCard
          label="Total vendors"
          value={String(vendors.length).padStart(2, "0")}
          note="Creative partners"
        />
        <StatCard
          label="Booked"
          value={String(bookedCount).padStart(2, "0")}
          note="Confirmed for the day"
        />
        <StatCard
          label="Shortlisted"
          value={String(shortlistedCount).padStart(2, "0")}
          note="Under final review"
        />
        <StatCard
          label="Estimated total"
          value={`PKR ${(totalEstimate / 100000).toFixed(2)}L`}
          note="Combined mock quotes"
        />
      </div>

      <div className="three-col">
        {vendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </main>
  );
}
