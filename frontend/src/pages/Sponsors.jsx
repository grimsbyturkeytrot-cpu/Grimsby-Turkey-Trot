import Marquee from "react-fast-marquee";
import { Star, ArrowUpRight } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader, Kicker, CTAButton } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { IMAGES } from "../lib/site";

const tierOrder = ["Presenting", "Gold", "Silver"];

export default function Sponsors() {
  const byTier = tierOrder
    .map((t) => ({ tier: t, items: IMAGES.sponsors.filter((s) => s.tier === t) }))
    .filter((g) => g.items.length);

  return (
    <>
      <Seo title="Sponsors" path="/sponsors" description="Meet the local businesses powering the Grimsby On The Lake Turkey Trot." />
      <PageHeader
        chapter="our partners"
        title="Powered by our community."
        sub="These generous local businesses help us keep entry fees low and donations high. Support the ones who support inclusion."
      />

      <section className="bg-cream-200 py-10 border-y border-ink/10">
        <Marquee speed={35} gradient={false} className="marquee-mask">
          {[...IMAGES.sponsors, ...IMAGES.sponsors].map((s, i) => (
            <img key={i} src={s.logo} alt={s.name} className="mx-12 h-16 w-auto object-contain" />
          ))}
        </Marquee>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        {byTier.map((g, gi) => (
          <div key={g.tier} className="mb-14">
            <div className="flex items-center gap-3">
              <Star size={18} className="text-ochre fill-ochre" />
              <h2 className="font-display text-3xl font-semibold">{g.tier} Sponsors</h2>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((s, i) => (
                <Reveal key={s.name} delay={i * 0.08}>
                  <div className="group rounded-3xl bg-white border border-black/5 p-10 shadow-warm hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
                    <img src={s.logo} alt={s.name} className="h-24 w-auto object-contain" />
                    <p className="mt-6 font-semibold">{s.name}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-24 sm:pb-32">
        <Reveal>
          <div className="rounded-3xl bg-forest text-cream px-8 py-14 sm:px-16 sm:py-20">
            <Kicker className="text-ochre">become a sponsor</Kicker>
            <h2 className="mt-2 font-display font-semibold tracking-tight text-4xl sm:text-5xl max-w-2xl">
              Put your brand behind a great cause.
            </h2>
            <p className="mt-4 max-w-xl text-cream/80 leading-relaxed">
              Sponsorship packages include shirt placement, banners at the finish line and social media
              shout-outs — plus the good feeling of funding inclusion in West Niagara.
            </p>
            <div className="mt-8">
              <CTAButton to="/contact">Request a sponsor kit <ArrowUpRight size={16} /></CTAButton>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
