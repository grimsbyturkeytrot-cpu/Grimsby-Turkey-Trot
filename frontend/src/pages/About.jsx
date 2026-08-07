import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader, Kicker, CTAButton } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { EVENT, LINKS, IMAGES } from "../lib/site";

const CHAPTERS = [
  {
    n: "01",
    title: "It started with a neighbourhood jog.",
    body: "A handful of friends wanted to shake off the Thanksgiving feast and do a little good. One lap of Casablanca Beach later, the On The Lake Turkey Trot was born — equal parts fun run and community potluck.",
  },
  {
    n: "02",
    title: "The lake is our course, and our character.",
    body: "Our flat, chip-timed 5 km hugs the Lake Ontario shoreline in Grimsby. It is fast enough for PBs and gentle enough for strollers, wagons and first-timers alike.",
  },
  {
    n: "03",
    title: "Every stride supports inclusion.",
    body: `100% of net proceeds go to ${EVENT.charity}, funding inclusive programs and employment support for people of all abilities across our region.`,
  },
  {
    n: "04",
    title: "Fuel up at the finish.",
    body: "Cross the line to post-race snacks for a well-earned energy boost, cheer on every finisher, and soak up the community spirit on the shore. Bring the whole flock!",
  },
];

export default function About() {
  return (
    <>
      <Seo title="About the Race" path="/about" description={`The story of the ${EVENT.name} and how it supports ${EVENT.charity}.`} />
      <PageHeader
        chapter="about the race"
        title="A little run with a lot of heart."
        sub="It's our very first year! The inaugural Grimsby On The Lake Turkey Trot brings families, runners and neighbours together for one unforgettable autumn morning."
        image={IMAGES.course}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-8">
        {CHAPTERS.map((c, i) => (
          <Reveal key={c.n}>
            <div className="grid gap-6 md:grid-cols-12 py-12 border-t border-ink/10 items-start">
              <div className="md:col-span-3">
                <span className="font-accent text-6xl text-terracotta">{c.n}</span>
              </div>
              <div className="md:col-span-9 max-w-2xl">
                <h2 className="font-display font-semibold tracking-tight text-3xl sm:text-4xl">{c.title}</h2>
                <p className="mt-4 text-base sm:text-lg text-ink-soft leading-relaxed">{c.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-24 sm:pb-32">
        <Reveal>
          <div className="rounded-3xl bg-terracotta text-white px-8 py-14 sm:px-16 sm:py-20 text-center sm:text-left">
            <Kicker className="text-ochre">ready to trot?</Kicker>
            <h2 className="mt-2 font-display font-semibold tracking-tight text-4xl sm:text-5xl max-w-2xl">
              Claim your spot for {EVENT.dateLabel}.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3 justify-center sm:justify-start">
              <CTAButton href={LINKS.register} variant="forest">Register Now <ArrowUpRight size={16} /></CTAButton>
              <Link to="/schedule" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/40 text-sm font-semibold hover:bg-white/10 transition-colors duration-200">
                See race day schedule
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
