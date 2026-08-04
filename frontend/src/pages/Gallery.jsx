import { Seo } from "../components/Seo";
import { PageHeader } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { IMAGES } from "../lib/site";

export default function Gallery() {
  const spans = ["sm:row-span-2", "", "", "sm:row-span-2", "", ""];
  return (
    <>
      <Seo title="Photo Gallery" path="/gallery" description="Moments from the Grimsby On The Lake Turkey Trot." />
      <PageHeader
        chapter="the memories"
        title="Faces, finish lines & fall colours."
        sub="A look back at the smiles, costumes and cheer that make the Turkey Trot our favourite morning of the year."
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-24 sm:pb-32">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 auto-rows-[220px]">
          {IMAGES.gallery.map((src, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08} className={spans[i % spans.length]}>
              <div className="group relative h-full w-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm">
                <img
                  src={src}
                  alt={`Turkey Trot moment ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  data-testid={`gallery-img-${i}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
