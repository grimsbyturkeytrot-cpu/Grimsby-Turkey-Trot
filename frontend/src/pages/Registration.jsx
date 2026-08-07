import { Check, ArrowUpRight, Shirt, Timer, Baby } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader, CTAButton, Kicker } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { EVENT, LINKS } from "../lib/site";

const TIERS = [
  { name: "Kids 1 km Dash", price: "$15", icon: Baby, perks: ["Ages 4–12", "Finisher medal", "Race day fun"] },
  { name: "5 km Run / Walk", price: "$40", icon: Timer, perks: ["Chip timing", "Event t-shirt", "Post-race snacks"], featured: true },
  { name: "Family Pack", price: "$95", icon: Shirt, perks: ["Up to 4 entries", "Mixed distances", "Best value"] },
];

export default function Registration() {
  return (
    <>
      <Seo title="Registration" path="/registration" description="Register for the Grimsby On The Lake Turkey Trot 5 km Run/Walk or Kids 1 km Dash." />
      <PageHeader
        chapter="join the flock"
        title="Register for the trot."
        sub={`Secure your spot for ${EVENT.dateLabel}. Registration is quick, and every entry directly supports ${EVENT.charity}.`}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16 grid gap-6 md:grid-cols-3">
        {TIERS.map((t, i) => {
          const Icon = t.icon;
          return (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className={`h-full rounded-3xl p-8 sm:p-10 border transition-all duration-300 hover:-translate-y-1 ${t.featured ? "bg-terracotta text-white border-terracotta shadow-warm-lg" : "bg-white text-ink border-black/5 shadow-warm"}`}>
                <Icon size={28} className={t.featured ? "text-ochre" : "text-terracotta"} />
                <h3 className="mt-5 font-display text-2xl font-semibold">{t.name}</h3>
                <p className="mt-2 font-display text-5xl font-semibold">{t.price}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <Check size={16} className={t.featured ? "text-ochre" : "text-forest"} /> {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <CTAButton href={LINKS.register} variant={t.featured ? "forest" : "primary"}>
                    Register <ArrowUpRight size={16} />
                  </CTAButton>
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>

      <section className="mx-auto max-w-3xl px-5 sm:px-8 pb-24 sm:pb-32 text-center">
        <Reveal>
          <Kicker>secure checkout</Kicker>
          <p className="mt-3 text-ink-soft leading-relaxed">
            Registration is handled by our official race partner. Click any button above to complete
            your entry, choose your shirt size and pay securely. Prices shown are illustrative — final
            pricing appears at checkout.
          </p>
        </Reveal>
      </section>
    </>
  );
}
