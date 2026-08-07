import { useState } from "react";
import Marquee from "react-fast-marquee";
import { toast } from "sonner";
import { Star, ArrowUpRight, Mail, Loader2, CheckCircle2 } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader, Kicker } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { api } from "../lib/api";
import { IMAGES, OWNER_EMAIL } from "../lib/site";

const tierOrder = ["Presenting", "Gold", "Silver"];
const field = "w-full rounded-xl border border-cream/20 bg-white/10 px-4 py-3 text-cream placeholder:text-cream/50 outline-none focus:border-ochre focus:ring-2 focus:ring-ochre/30 transition-colors duration-200";

export default function Sponsors() {
  const byTier = tierOrder
    .map((t) => ({ tier: t, items: IMAGES.sponsors.filter((s) => s.tier === t) }))
    .filter((g) => g.items.length);

  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/contact", {
        name: form.name,
        email: form.email,
        subject: `Sponsorship Inquiry — ${form.company || form.name}`,
        message: `Company/Organization: ${form.company}\n\n${form.message}`,
      });
      toast.success("Thanks! Your sponsorship inquiry has been sent.");
      setDone(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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

      <section id="become-a-sponsor" className="mx-auto max-w-7xl px-5 sm:px-8 pb-24 sm:pb-32">
        <Reveal>
          <div className="rounded-3xl bg-forest text-cream px-8 py-14 sm:px-16 sm:py-20 grid gap-12 lg:grid-cols-2 items-start">
            <div>
              <Kicker className="text-ochre">become a sponsor</Kicker>
              <h2 className="mt-2 font-display font-semibold tracking-tight text-4xl sm:text-5xl max-w-lg">
                Put your brand behind a great cause.
              </h2>
              <p className="mt-4 max-w-md text-cream/80 leading-relaxed">
                Sponsorship packages include shirt placement, banners at the finish line and social media
                shout-outs — plus the good feeling of funding inclusion in West Niagara. Send us a note and
                we'll get right back to you.
              </p>
              <a
                href={`mailto:${OWNER_EMAIL}`}
                className="mt-6 inline-flex items-center gap-2 text-ochre font-semibold hover:text-cream transition-colors duration-200"
                data-testid="sponsor-email-link"
              >
                <Mail size={18} /> {OWNER_EMAIL}
              </a>
            </div>

            {done ? (
              <div className="rounded-3xl bg-white/10 border border-cream/20 p-10 text-center" data-testid="sponsor-success">
                <CheckCircle2 size={44} className="mx-auto text-ochre" />
                <h3 className="mt-4 font-display text-2xl font-semibold">Inquiry sent!</h3>
                <p className="mt-2 text-cream/80">Thank you for your interest in sponsoring — we'll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4" data-testid="sponsor-form">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder="Your name" value={form.name} onChange={set("name")} className={field} data-testid="sponsor-name" />
                  <input required type="email" placeholder="Email" value={form.email} onChange={set("email")} className={field} data-testid="sponsor-email" />
                </div>
                <input placeholder="Company / Organization" value={form.company} onChange={set("company")} className={field} data-testid="sponsor-company" />
                <textarea required placeholder="Tell us how you'd like to get involved…" rows={5} value={form.message} onChange={set("message")} className={field} data-testid="sponsor-message" />
                <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-terracotta text-white font-semibold hover:bg-sienna transition-colors duration-200 disabled:opacity-60" data-testid="sponsor-submit">
                  {loading ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <>Send sponsorship inquiry <ArrowUpRight size={16} /></>}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </>
  );
}
