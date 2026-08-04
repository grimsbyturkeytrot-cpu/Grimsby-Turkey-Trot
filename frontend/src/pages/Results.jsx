import { useState } from "react";
import { Medal } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { RESULTS } from "../lib/site";

export default function Results() {
  const cats = ["All", ...Array.from(new Set(RESULTS.map((r) => r.cat)))];
  const [cat, setCat] = useState("All");
  const rows = cat === "All" ? RESULTS : RESULTS.filter((r) => r.cat === cat);

  return (
    <>
      <Seo title="Race Results" path="/results" description="Official chip-timed results from the Grimsby On The Lake Turkey Trot." />
      <PageHeader
        chapter="the finish line"
        title="Official race results."
        sub="Chip-timed results from the most recent Turkey Trot. Congratulations to every single finisher — you make this event fly."
      />

      <section className="mx-auto max-w-5xl px-5 sm:px-8 pb-24 sm:pb-32">
        <div className="flex flex-wrap gap-2 mb-6">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                cat === c ? "bg-terracotta text-white" : "bg-white border border-black/5 text-ink-soft hover:text-terracotta"
              }`}
              data-testid={`results-filter-${c.replace(/\s+/g, "-").toLowerCase()}`}
            >
              {c}
            </button>
          ))}
        </div>

        <Reveal>
          <div className="overflow-hidden rounded-3xl bg-white border border-black/5 shadow-warm">
            <table className="w-full text-left" data-testid="results-table">
              <thead>
                <tr className="bg-cream-200 text-xs uppercase tracking-widest text-ink-soft">
                  <th className="py-4 px-5">#</th>
                  <th className="py-4 px-5">Name</th>
                  <th className="py-4 px-5 hidden sm:table-cell">Category</th>
                  <th className="py-4 px-5">Time</th>
                  <th className="py-4 px-5 hidden sm:table-cell">Pace</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-t border-ink/5 hover:bg-cream-100 transition-colors duration-150">
                    <td className="py-4 px-5">
                      {r.place <= 3 ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-terracotta">
                          <Medal size={15} /> {r.place}
                        </span>
                      ) : (
                        <span className="text-ink-soft">{r.place}</span>
                      )}
                    </td>
                    <td className="py-4 px-5 font-medium">{r.name}</td>
                    <td className="py-4 px-5 hidden sm:table-cell text-ink-soft">{r.cat}</td>
                    <td className="py-4 px-5 font-display text-lg font-semibold">{r.time}</td>
                    <td className="py-4 px-5 hidden sm:table-cell text-ink-soft">{r.pace}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <p className="mt-4 text-xs text-ink-soft">Sample results shown. Full official results are posted here within 24 hours of race day.</p>
      </section>
    </>
  );
}
