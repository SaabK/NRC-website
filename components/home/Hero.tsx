import { techTrek } from "@/data/techtrek";
import { Countdown } from "@/components/home/Countdown";
import { RobotStage } from "@/components/home/RobotStage";
import { Container } from "@/components/home/ui/Container";

function formatEventDate(startDate: string | null, endDate: string | null) {
  if (!startDate) return techTrek.dateAnnouncement;

  const formatter = new Intl.DateTimeFormat("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Karachi",
  });

  const start = formatter.format(new Date(startDate));
  return endDate ? `${start} – ${formatter.format(new Date(endDate))}` : start;
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-navy-950 lg:h-[100svh] lg:min-h-[660px]"
      aria-labelledby="hero-title"
    >
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-100" aria-hidden="true" />
      <Container className="relative !max-w-7xl grid grid-cols-1 items-center gap-12 px-5 pb-16 pt-28 sm:px-6 md:gap-14 md:pb-16 md:pt-32 lg:h-full lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-8 lg:pt-28">
        <div className="hero-copy relative z-10 flex min-w-0 flex-col gap-5 sm:gap-6 lg:gap-5">
          {/* Top Eyebrow + Closed Status Pill */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5">
              <span className="status-dot motion-reduce:animate-none" aria-hidden="true" />
              <p className="type-label text-orange-nrc">NRC · NUST Robotics Club</p>
            </div>
            <span className="rounded-full border border-orange-nrc/30 bg-orange-nrc/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-orange-nrc">
              Registrations Closed
            </span>
          </div>

          {/* Title & Tagline */}
          <div className="flex flex-col gap-3 sm:gap-3.5">
            <h1 id="hero-title" className="hero-title type-h1 text-steel-100">
              {techTrek.title}
            </h1>
            <p className="font-display text-lg font-medium leading-snug text-steel-100 lg:text-xl lg:leading-tight">
              {techTrek.tagline}
            </p>
          </div>

          {/* Intro */}
          <p className="hero-intro max-w-prose text-sm leading-7 text-steel-300 sm:text-base sm:leading-7 lg:leading-6">
            {techTrek.intro}
          </p>

          {/* Dates & Venue Bar */}
          <div className="flex flex-col gap-2.5 border-y border-white/10 py-3.5 text-sm text-steel-300 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-2">
            <p>
              <span className="type-label text-orange-nrc">Dates</span>
              <span className="ml-2.5 text-steel-100">
                {formatEventDate(techTrek.startDate, techTrek.endDate)}
              </span>
            </p>
            <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
            <p>
              <span className="type-label text-orange-nrc">Venue</span>
              <span className="ml-2.5 text-steel-100">{techTrek.venue}</span>
            </p>
          </div>

          {/* Event Starts In + Countdown */}
          <div className="flex flex-col gap-2.5 pt-1">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-nrc" aria-hidden="true" />
              <span className="type-label text-steel-300">Event starts in</span>
            </div>
            <Countdown startDate={techTrek.startDate} endDate={techTrek.endDate} />
          </div>

          {/* Actions (RegisterButton removed) */}
          <div className="flex flex-wrap items-center gap-5 pt-1">
            <a
              href="#modules"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-orange-nrc/40 bg-orange-nrc/10 px-5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-steel-100 transition-colors hover:border-orange-nrc hover:bg-orange-nrc hover:text-white"
            >
              <span>View modules</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href={techTrek.registrationUrl}
              className="text-link inline-flex h-11 items-center text-xs uppercase tracking-[0.14em] text-steel-300 transition-colors hover:text-steel-100"
            >
              Registration details
            </a>
          </div>
        </div>

        <div className="mt-4 flex min-w-0 items-center justify-center lg:mt-0 lg:h-full">
          <RobotStage />
        </div>
      </Container>
    </section>
  );
}