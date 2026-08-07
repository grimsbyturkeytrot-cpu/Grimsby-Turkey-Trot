import { Link } from "react-router-dom";
import { Trophy, ArrowUpRight } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { EVENT, LINKS } from "../lib/site";

export default function Results() {
  return (
    <>
      <Seo title="Race Results" path="/results" description="Official chip-timed results from the Grimsby On The Lake Turkey Trot will be posted here after race day." />
      <PageHeader
        chapter="the finish line"
        title="Official race results."
        sub={`Results haven't been posted yet — the ${EVENT.shortName} takes place ${EVENT.dateLabel}. Check back here shortly after the race for official chip-timed times.`}
      />

      <section className="mx-auto max-w-3xl px-5 sm:px-8 pb-24 sm:pb-32">
        <Reveal>
          <div className="rounded-3xl bg-white border border-black/5 shadow-warm p-12 sm:p-16 text-center" data-testid="results-empty">
            <div className="mx-auto grid place-items-center h-16 w-16 rounded-2xl bg-terracotta/10 text-terracotta">
              <Trophy size={30} />
            </div>
            <h2 className="mt-6 font-display text-3xl sm:text-4xl font-semibold">Results coming soon</h2>
            <p className="mt-3 text-ink-soft leading-relaxed max-w-md mx-auto">
              Every finisher's official time will be published on this page within 24 hours of the {EVENT.dateLabel} race. Lace up and register to see your name here!
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <a href={LINKS.register} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-terracotta text-white text-sm font-semibold hover:bg-sienna transition-all duration-200 hover:scale-105 shadow-warm" data-testid="results-register">
                Register now <ArrowUpRight size={16} />
              </a>
              <Link to="/schedule" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-ink/20 text-sm font-semibold hover:border-terracotta hover:text-terracotta transition-colors duration-200">
                Race day schedule
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
