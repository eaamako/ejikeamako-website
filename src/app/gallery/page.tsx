import type { Metadata } from "next";
import { ImageGrid, type GalleryImage } from "@/components/image-grid";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from conferences, the Smart Grid Lab, the Tennessee Tech campus, and life outside the lab.",
};

const g = (file: string, alt: string, width: number, height: number): GalleryImage => ({
  src: `/images/gallery/${file}`,
  alt,
  width,
  height,
});

const sections = [
  {
    id: "conferences--academic-events",
    title: "Conferences",
    images: [
      g("NAPS1b.jpg", "NAPS IEEE Conference 2025", 2000, 1500),
      g("NAPS1c.jpg", "IEEE TPEC Conference 2025", 2000, 1125),
      g("Tpec 2026b.jpg", "IEEE TPEC Conference 2026", 978, 620),
    ],
  },
  {
    id: "research-lab",
    title: "Smart Grid Lab",
    images: [
      g("research-lab-1.jpg", "Protective relay control setup", 800, 735),
      g("research-lab-2.jpg", "Smart Grid Lab setup", 888, 552),
      g("research-lab-3.jpg", "Real-time Typhoon HIL setup for CHIL testing", 1008, 1512),
      g("research-lab-4.jpg", "Real-time Typhoon HIL setup for PHIL testing", 755, 574),
    ],
  },
  {
    id: "campus--life",
    title: "Campus",
    images: [
      g("Campus1a.jpg", "Campus building, Tennessee Tech", 1500, 2000),
      g("Campus1b.jpg", "Sculpture by the water, Tennessee Tech campus", 1500, 2000),
      g("Campus1c.jpg", "Graduates in caps and gowns, Tennessee Tech", 1500, 2000),
    ],
  },
  {
    id: "hobbies--volunteering",
    title: "Beyond the lab",
    text: "Outside research I enjoy photography, exploring new running trails, volunteering at local STEM outreach events, and mentoring younger students.",
    images: [
      g("NAPS1.jpg", "View over a river valley", 1500, 2000),
      g("DRa.jpg", "Floral clock in a garden", 1500, 2000),
      g("DRb.jpg", "Walking a street lined with cafés", 2000, 1500),
      g("Hobbies1a.jpg", "At the foot of a rock-face waterfall", 1500, 2000),
    ],
  },
];

export default function GalleryPage() {
  return (
    <PageShell title="Gallery" lead="Moments from conferences, the lab, campus, and everywhere in between.">
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="mb-16">
          <h2 className="section-title mb-6">{s.title}</h2>
          {s.text && <p className="mb-6 max-w-[66ch]">{s.text}</p>}
          <ImageGrid images={s.images} />
        </section>
      ))}
    </PageShell>
  );
}
