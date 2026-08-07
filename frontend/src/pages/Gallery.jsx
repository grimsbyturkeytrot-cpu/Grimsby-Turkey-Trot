import { Link } from "react-router-dom";
import { Camera, ArrowUpRight } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { EVENT, LINKS } from "../lib/site";

export default function Gallery() {
  return (
    <>
      <Seo title="Photo Gallery" path="/gallery" description="Photos from the Grimsby On The Lake Turkey Trot will be shared here after the event." />
      <PageHeader
        chapter="the memories"
        title="Photo gallery."
        sub={`The ${EVENT.shortName} hasn't happened yet — our gallery will fill up with smiles, costumes and finish-line moments after ${EVENT.dateLabel}.`}
      />

      <section className="mx-auto max-w-3xl px-5 sm:px-8 pb-24 sm:pb-32">
        <Reveal>
          <div className="rounded-3xl bg-white border border-black/5 shadow-warm p-12 sm:p-16 text-center" data-testid="gallery-empty">
            <div className="mx-auto grid place-items-center h-16 w-16 rounded-2xl bg-terracotta/10 text-terracotta">
              <Camera size={30} />
            </div>
            <h2 className="mt-6 font-display text-3xl sm:text-4xl font-semibold">Photos coming soon</h2>
            <p className="mt-3 text-ink-soft leading-relaxed max-w-md mx-auto">
              Once we've trotted along the shoreline on {EVENT.dateLabel}, we'll share all the highlights right here. Come be part of the photos!
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <a href={LINKS.register} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-terracotta text-white text-sm font-semibold hover:bg-sienna transition-all duration-200 hover:scale-105 shadow-warm" data-testid="gallery-register">
                Register now <ArrowUpRight size={16} />
              </a>
              <Link to="/volunteer" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-ink/20 text-sm font-semibold hover:border-terracotta hover:text-terracotta transition-colors duration-200">
                Volunteer with us
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
