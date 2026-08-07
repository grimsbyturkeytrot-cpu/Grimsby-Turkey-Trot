import { useState } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Mail, Loader2, CheckCircle2 } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader, Kicker } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { api } from "../lib/api";
import { OWNER_EMAIL } from "../lib/site";

const field = "w-full rounded-xl border border-cream/20 bg-white/10 px-4 py-3 text-cream placeholder:text-cream/50 outline-none focus:border-ochre focus:ring-2 focus:ring-ochre/30 transition-colors duration-200";

export default function Sponsors() {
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
      <Seo title="Sponsors" path="/sponsors" description="Become a sponsor of the Grimsby On The Lake Turkey Trot and support Inclusion West Niagara." />
      <PageHeader
        chapter="our partners"
        title="Sponsor the trot."
        sub="Local businesses are the wind at our backs. Partner with us to keep entry fees low, donations high, and inclusion front and centre."
      />

      <section id="become-a-sponsor" className="mx-auto max-w-7xl px-5 sm:px-8 py-8 pb-24 sm:pb-32">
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
                we'll get right back to you with our sponsor kit.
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
