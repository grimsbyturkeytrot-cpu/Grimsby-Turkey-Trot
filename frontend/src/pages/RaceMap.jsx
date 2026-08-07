import { MapPin, Navigation, Car, Play } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader, CTAButton, Kicker } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { EVENT } from "../lib/site";

export default function RaceMap() {
  return (
    <>
      <Seo title="Race Map & Course" path="/race-map" description="Explore the 5 km course video and interactive map at Casablanca Beach, Grimsby, ON." />
      <PageHeader
        chapter="the course"
        title="Know every turn of the trot."
        sub="A flat, scenic loop along the Lake Ontario shoreline. Preview the course below and get directions to the start line."
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16 grid gap-10 lg:grid-cols-2 items-start">
        <Reveal>
          <div>
            <Kicker>course flythrough</Kicker>
            <h2 className="mt-2 font-display font-semibold text-3xl sm:text-4xl">Watch the 5 km loop</h2>
            <div className="mt-6 mx-auto max-w-[320px] relative rounded-3xl overflow-hidden shadow-warm-lg aspect-[1206/1778] border border-black/5 bg-ink">
              <video
                className="absolute inset-0 h-full w-full object-cover"
                controls
                playsInline
                preload="metadata"
                poster={`${process.env.PUBLIC_URL}/media/course-poster.jpg`}
                data-testid="course-video"
              >
                <source src={`${process.env.PUBLIC_URL}/media/course-preview.mp4`} type="video/mp4" />
              </video>
            </div>
            <p className="mt-3 text-xs text-ink-soft flex items-center gap-2">
              <Play size={13} /> Full course flythrough — tap play to preview the route.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <Kicker>interactive map</Kicker>
            <h2 className="mt-2 font-display font-semibold text-3xl sm:text-4xl">Find the start line</h2>
            <div className="mt-6 relative rounded-3xl overflow-hidden shadow-warm-lg aspect-video border border-black/5">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={EVENT.location.maps}
                title="Casablanca Beach map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="course-map"
              />
            </div>
            <div className="mt-5 rounded-2xl bg-white border border-black/5 p-6 shadow-warm">
              <p className="flex items-start gap-2 font-medium"><MapPin size={18} className="text-terracotta mt-0.5" /> {EVENT.location.name}</p>
              <p className="mt-1 text-sm text-ink-soft pl-6">{EVENT.location.address}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <CTAButton href={EVENT.location.directions}><Navigation size={15} /> Get directions</CTAButton>
                <span className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-cream-200 text-sm font-medium text-ink-soft">
                  <Car size={15} /> Free on-site parking
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
