import Link from "next/link";
import { techTrek } from "@/data/techtrek";

export default function TechTrek26Page() {
  return (
    <div className="min-h-screen bg-[#060810] pt-28 pb-24 flex justify-center">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-10 w-full">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-12">
          <ol className="flex items-center gap-3" role="list">
            <li>
              <Link
                href="/events"
                className="font-mono text-[10px] tracking-[0.2em] text-[#6B7285] hover:text-white transition-colors uppercase"
              >
                Events
              </Link>
            </li>
            <li className="text-[#3D4358]" aria-hidden="true">›</li>
            <li>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#E84F0E] uppercase">
                TechTrek26
              </span>
            </li>
          </ol>
        </nav>

        {/* Page Heading */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2.5 bg-[#E84F0E]/10 border border-[#E84F0E]/30 rounded-full px-4 py-2 mb-6">
            <span className="h-2 w-2 rounded-full bg-[#E84F0E]" />
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#E84F0E] uppercase font-semibold">
              Status // Closed
            </span>
          </div>

          <h1
            className="font-display font-black text-white leading-[0.95] tracking-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            REGISTRATIONS ARE <span className="text-[#E84F0E]">CLOSED</span>
          </h1>

          <p className="text-[#9AA0B2] text-base leading-relaxed max-w-[56ch]">
            Thank you for the overwhelming response to TechTrek 2026. All seats for the two-day Robotics &amp; AI Workshop at NUST have been filled and registrations are now closed.
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          <div className="border border-[rgba(232,79,14,0.2)] bg-[#080c18] p-6">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#E84F0E] uppercase mb-3">
              Already Registered?
            </p>
            <p className="text-white font-semibold mb-2">
              Check Your Email &amp; WhatsApp
            </p>
            <p className="text-sm text-[#9AA0B2] leading-relaxed">
              Verified participants receive their confirmation email along with the official participants&apos; WhatsApp group invite for reporting times, gate entry guidelines, and schedules.
            </p>
          </div>

          <div className="border border-[rgba(232,79,14,0.2)] bg-[#080c18] p-6">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#E84F0E] uppercase mb-3">
              Event Venue &amp; Reporting
            </p>
            <p className="text-white font-semibold mb-2">
              {techTrek.venue}
            </p>
            <p className="text-sm text-[#9AA0B2] leading-relaxed">
              Please carry your original CNIC / B-Form (or school/college ID) for NUST campus entry on both workshop days.
            </p>
          </div>
        </div>

        {/* Support & Navigation */}
        <div className="border border-white/10 bg-[rgba(232,79,14,0.03)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#6B7285] uppercase mb-2">
              Need Assistance?
            </p>
            <p className="text-sm text-[#9AA0B2]">
              Reach out to the NRC Registrations Team at{" "}
              <a
                href={`mailto:${techTrek.contact.email}`}
                className="text-white underline hover:text-[#E84F0E] transition-colors"
              >
                {techTrek.contact.email}
              </a>{" "}
              or WhatsApp{" "}
              <span className="text-white font-mono">{techTrek.contact.phone}</span>.
            </p>
          </div>

          <Link
            href="/events"
            className="shrink-0 inline-flex items-center justify-center gap-2 font-display text-xs tracking-[0.2em] text-white bg-[#E84F0E] px-7 py-3.5 rounded-full hover:bg-[#FF6B2B] hover:shadow-[0_0_20px_rgba(232,79,14,0.4)] transition-all duration-300"
          >
            ← BACK TO EVENTS
          </Link>
        </div>

      </div>
    </div>
  );
}