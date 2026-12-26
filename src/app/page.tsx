import { Navbar } from "@/components/Navbar";
import { ElevationMeter } from "@/components/ElevationMeter";
import { HeroSection } from "@/components/HeroSection";
import { KineticStatement } from "@/components/KineticStatement";
import { WordReveal } from "@/components/WordReveal";
import { RollingCounter } from "@/components/RollingCounter";
import { TechMarquee } from "@/components/TechMarquee";
import { WorkSection } from "@/components/WorkSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { LabsSection } from "@/components/LabsSection";
import { JourneySection } from "@/components/JourneySection";
import { EducationFaqSection } from "@/components/EducationFaqSection";
import { Footer } from "@/components/Footer";
import { CursorImageTrail } from "@/components/CursorImageTrail";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-[#F4F1EB] text-[#111013]">
      <Navbar />
      <ElevationMeter />

      {/* 01 / Approved Hero Interactive Trio */}
      <HeroSection />

      {/* 02 / Kinetic Diagonal Wipe Statement (jab.dev) */}
      <KineticStatement />

      {/* 03 / About Manifesto (with Ashish-style Cursor Image Trail!) + Stats + Stack Ticker */}
      <section
        id="about"
        className="draft-rails border-t border-[#111013]/12 bg-[#F4F1EB]"
      >
        <CursorImageTrail
          images={[...PROJECTS.map((p) => p.image), "/images/hero-studio.jpg"]}
          className="py-24 sm:py-32"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF4D1F]">
                  About Ankush
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#666057]">
                  Narula Inst. of Tech · CSE
                </p>
                <p className="mt-4 hidden font-mono text-[9px] uppercase tracking-[0.18em] text-[#9A9386] lg:block">
                  Move cursor around ✦
                </p>
              </div>

              <div className="lg:col-span-9">
                <div className="relative z-10 mix-blend-difference">
                  <WordReveal
                    text={PROFILE.manifesto}
                    italicWords={["responsive", "decentralized", "hardware", "shipping"]}
                    inheritColor
                    className="font-display text-3xl font-medium leading-[1.14] tracking-[-0.03em] text-[#F4F1EB] sm:text-5xl lg:text-[3.3rem]"
                  />
                </div>

                {/* Hairline Stats */}
                <div className="relative z-10 mt-16 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-[#111013]/12 pt-10 lg:grid-cols-4">
                  {PROFILE.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display text-4xl font-bold tracking-tight text-[#111013] sm:text-5xl">
                        <RollingCounter
                          value={stat.value}
                          suffix={stat.suffix}
                          decimals={stat.decimals ?? 0}
                        />
                      </p>
                      <p className="mt-2 text-xs font-semibold text-[#111013]">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#666057]">
                        {stat.sub}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-16">
              <TechMarquee />
            </div>
          </div>
        </CursorImageTrail>
      </section>

      {/* 04 / Selected Work (Stacked Scaling Deck + Ruled Index Scramble) */}
      <WorkSection />

      {/* 05 / Capabilities (Sliding Highlight Bar + Sticky Dock) */}
      <CapabilitiesSection />

      {/* 06 / Process Asymmetric 2x2 Bento */}
      <ProcessSection />

      {/* 07 / Journey & Achievements (Color-Morphing Blur Dissolve) */}
      <JourneySection />

      {/* 08 / Labs & Explorations */}
      <LabsSection />

      {/* 09 / Education Ledger & FAQ Accordion */}
      <EducationFaqSection />

      {/* 10 / Monolithic Footer w/ Variable-Weight Wave */}
      <Footer />
    </main>
  );
}
