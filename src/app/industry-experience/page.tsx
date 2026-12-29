import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Rows } from "@/components/rows";
import { honors } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Experience",
  description: "Industry, research, and teaching experience in power systems, with education, certifications, and awards.",
};

const roles = [
  {
    title: "Industry",
    text: "Professional experience in high-voltage utility operations, substation maintenance, and refinery power systems. I worked across 33 kV–330 kV transmission environments and petrochemical power plants, covering grid reliability, SCADA/DCS monitoring, protection coordination, and safe operating practice.",
    skills: "ETAP, AutoCAD, HV substation operations, SCADA and DCS monitoring, protection relay coordination, PMU and circuit breakers, fault analysis and root-cause investigation, transformer and switchgear operations",
    images: [
      { src: "/images/industry-experience.jpg", alt: "Power system control room displays" },
      { src: "/images/industry-experience-1.jpg", alt: "Operator screens in a grid control center" },
      { src: "/images/industry-experience-2.jpg", alt: "Substation equipment beside a solar array" },
    ],
  },
  {
    title: "Research",
    text: "Graduate research on multi-domain co-simulation, hardware-in-the-loop testing, smart inverter control, and communication-aware DER scheduling. My work integrates OpenDSS-PM, Typhoon HIL EMT models, OMNeT++ packet-level networks, and Python/MATLAB optimization to advance IEEE 1547-compliant inverter functions.",
    skills: "PSCAD, Typhoon HIL, OpenDSS-PM, OMNeT++/INET, Python, MATLAB, MILP optimization, smart inverter control, DER planning and scheduling, co-simulation frameworks",
    images: [
      { src: "/images/research-experience-1.jpg", alt: "Smart Grid Lab floor with test equipment" },
      { src: "/images/research-experience.jpg", alt: "Real-time simulation racks in the Smart Grid Lab" },
      { src: "/images/research-experience-2.jpg", alt: "Protective relay control rack connected to a laptop" },
    ],
  },
  {
    title: "Teaching",
    text: "University-level teaching in Electrical and Electronic Engineering, covering Power System Analysis and Protection, Electronic Circuit Design, and Control Systems. I emphasize practical understanding and connecting theory to real power and control applications.",
    skills: "Power system analysis, protection coordination, electronic circuit design, control systems, technical instruction, student mentorship",
    images: [{ src: "/images/teaching-experience.jpg", alt: "Lecture in progress in a full university lecture hall" }],
  },
];

const education = [
  { title: "Ph.D. in Electrical Engineering (in progress)", detail: "Tennessee Technological University, Cookeville, Tennessee, USA. CGPA 3.88/4.00" },
  { title: "M.Sc. in Electrical Engineering", detail: "Michael Okpara University of Agriculture, Umudike, Nigeria" },
  { title: "B.Sc. in Electrical and Electronic Engineering", detail: "Ahmadu Bello University, Zaria, Nigeria" },
];

const credentials = [
  { title: "Typhoon HIL", detail: "Certification in real-time simulation and CHIL testing" },
  { title: "IEEE and IEEE Power & Energy Society", detail: "Member. Senior Member elevation in progress" },
  { title: "Engineer-in-Training (EIT)", detail: "Tennessee Board of Licensure, in progress" },
];

export default function ExperiencePage() {
  return (
    <PageShell
      title="Experience"
      lead="I’ve worked in high-voltage utility operations and planning, academic research labs, and university classrooms."
    >
      {roles.map((r) => (
        <section key={r.title} className="role">
          <div>
            <h2 className="section-title">{r.title}</h2>
            <p className="mt-4">{r.text}</p>
            <p className="muted mt-4">{r.skills}</p>
          </div>
          <div className="role-photos">
            {r.images.map((img) => (
              <Image key={img.src} {...img} alt={img.alt} width={1000} height={750} sizes="(max-width: 900px) 92vw, 560px" />
            ))}
          </div>
        </section>
      ))}

      <section id="education--awards" className="mt-8">
        <h2 className="section-title mb-6">Education</h2>
        <Rows items={education} />
      </section>
      <section className="mt-16">
        <h2 className="section-title mb-6">Certifications and memberships</h2>
        <Rows items={credentials} />
      </section>
      <section className="mt-16">
        <h2 className="section-title mb-6">Honors and awards</h2>
        <Rows items={honors} />
      </section>
      <p className="mt-14">
        <Link href="/contact" className="btn btn-primary">
          Request my CV
        </Link>
      </p>
    </PageShell>
  );
}
