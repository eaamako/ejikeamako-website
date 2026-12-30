import Image from "next/image";
import Link from "next/link";
import { BatteryModel } from "@/components/battery-model";
import { DsoModel } from "@/components/dso-model";
import { PostCard } from "@/components/post-card";
import { ProjectRow } from "@/components/project-row";
import { PublicationItem } from "@/components/publication-item";
import { Rows } from "@/components/rows";
import { publications } from "@/lib/publications";
import { honors, posts, PROFILE_IMG, projects } from "@/lib/site-data";

// Most recent peer-reviewed work that readers can open, plus the dissertation.
const selected = publications
  .filter((p) => (p.doi && p.year >= 2025) || p.type === "dissertation")
  .sort((a, b) => b.year - a.year);

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div className="hero-photo">
          <Image src={PROFILE_IMG} alt="Ejikeme Amako" width={655} height={853} priority sizes="(max-width: 800px) 128px, 290px" />
        </div>
        <div>
          <h1>Ejikeme Amako</h1>
          <p className="hero-statement">
            I develop communication-aware control strategies for integrating distributed energy resources (DERs) into the power grid, validated through real-time simulation environments to advance grid modernization and smart grid technologies.
          </p>
          <p className="mt-4 max-w-[36rem]">
            I’m a Ph.D. researcher in electrical engineering at Tennessee Tech’s Smart Grid Lab, with industry experience in
            high-voltage utility operations and refinery power systems. I’m looking for a full-time role in power systems, R&amp;D,
            energy management, or utilities.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Request my CV
            </Link>
            <Link href="/research" className="btn">
              See my research
            </Link>
          </div>
        </div>
      </section>

      <BatteryModel />
      <DsoModel />

      <section className="wrap section">
        <div className="section-head">
          <h2 className="section-title">Research</h2>
          <Link href="/research" className="link">
            Methods, interests and tools
          </Link>
        </div>
        {projects.map((p) => (
          <ProjectRow key={p.id} project={p} />
        ))}
      </section>

      <section className="section section-line">
        <div className="wrap">
          <div className="section-head">
            <h2 className="section-title">Recent publications</h2>
            <Link href="/publications" className="link">
              All publications
            </Link>
          </div>
          <ul>
            {selected.map((p) => (
              <PublicationItem key={p.title} pub={p} />
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-line">
        <div className="wrap">
          <h2 className="section-title mb-8">Writing</h2>
          <div className="grid gap-10 md:grid-cols-2">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-line">
        <div className="wrap">
          <h2 className="section-title mb-8">Honors and awards</h2>
          <Rows items={honors} />
        </div>
      </section>
    </>
  );
}
