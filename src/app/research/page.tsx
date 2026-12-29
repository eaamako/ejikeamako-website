import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { ProjectRow } from "@/components/project-row";
import { Rows } from "@/components/rows";
import { TableOfContents } from "@/components/toc";
import { projects } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Research",
  description: "Power–communication co-simulation, multi-community battery scheduling, smart inverter testing, and deep learning for fault detection.",
};

const toc = [
  { id: "projects", label: "Projects" },
  { id: "approach", label: "Approach" },
  { id: "research-interests", label: "Research interests" },
  { id: "software--tools", label: "Software and tools" },
];

const interests = [
  {
    group: "Power systems and energy",
    items: [
      { title: "Renewable energy integration", detail: "Solar PV, battery energy storage systems (BESS), and wind energy integration into smart grids" },
      { title: "PV hosting capacity analysis", detail: "Distribution network hosting capacity studies" },
      { title: "Peak shaving strategies", detail: "Demand response, BESS scheduling, and load management" },
      { title: "Power system operation and planning", detail: "Economic load dispatch and optimal power flow" },
      { title: "Power electronics converters and inverters", detail: "Dual active bridge converters for EV charging" },
      { title: "Energy management systems (EMS)", detail: "Optimal dispatch strategies for community microgrids" },
    ],
  },
  {
    group: "Control and simulation",
    items: [
      { title: "Controller hardware-in-the-loop (CHIL)", detail: "Real-time hardware-in-the-loop testing using Typhoon HIL" },
      { title: "Smart inverter control", detail: "Voltage and frequency regulation, grid-forming and grid-following inverters" },
      { title: "DER studies", detail: "Quasi-static and dynamic studies of DERs in active distribution networks" },
      { title: "AI and machine learning in power systems", detail: "Data-driven forecasting and optimization for smart grid applications" },
    ],
  },
  {
    group: "Co-simulation",
    items: [
      { title: "Multi-domain power–communication co-simulation", detail: "DSO-centric co-simulation integrating OpenDSS-PM QSTS power flow, OMNeT++/INET communication, and Typhoon HIL inverter models for IEEE 1547-2018 and communication-aware DER scheduling" },
      { title: "Cyber-physical validation and real-time CHIL", detail: "Cross-platform workflows combining OpenDSS, Typhoon HIL, and Python/MATLAB optimization for BESS scheduling, EV hosting capacity validation, and inverter control testing" },
    ],
  },
];

const tools = [
  { title: "Simulation and modeling", detail: "OpenDSS, PSCAD, ETAP, PowerWorld, PLECS, Ansys Electromagnetics, GridLAB-D, HELICS" },
  { title: "HIL and real-time simulation", detail: "Typhoon HIL, RTDS; transferable simulation workflows, test design and validation" },
  { title: "Inverter and DER controls", detail: "Grid-following and grid-forming control, Volt-VAR/Volt-Watt/droop control, IEEE 1547, PV/BESS/EV integration" },
  { title: "Programming and optimization", detail: "Python (NumPy, Pandas, Matplotlib, CVXPY, Pyomo, PyTorch), MATLAB, C++, OMNeT++" },
  { title: "Communication protocols and SCADA", detail: "IEC 61850, Modbus/TCP, DNP3; SCADA monitoring and control (HV substations)" },
  { title: "Power studies and standards", detail: "Hosting capacity, load flow, short-circuit, protection coordination, transient stability, power quality; IEEE 1547, NEC, AutoCAD, EMS/DERMS/ADMS" },
];

export default function ResearchPage() {
  return (
    <PageShell
      title="Research"
      lead="I develop models, control strategies, and co-simulation frameworks for active distribution networks with high levels of renewable energy and distributed storage."
      toc={<TableOfContents items={toc} />}
    >
      <section id="projects">
        <h2 className="section-title mb-6">Projects</h2>
        {projects.map((p) => (
          <ProjectRow key={p.id} project={p} full />
        ))}
      </section>

      <section id="approach" className="mt-16">
        <h2 className="section-title mb-6">Approach</h2>
        <div className="mm-prose">
          <p>
            My research lies at the intersection of power systems, control, distributed energy resources (DERs), and intelligent
            algorithms for modern cyber-physical grids. I work at the{" "}
            <a href="https://www.tntech.edu/cesr/" target="_blank" rel="noopener noreferrer">
              Smart Grid Lab
            </a>{" "}
            within the Center for Energy Systems Research (CESR) at Tennessee Technological University.
          </p>
          <p>
            I build co-simulation platforms that combine the <strong>OpenDSS quasi-static time-series simulator</strong> for
            distribution system modeling with the <strong>OMNeT++/INET communication network emulator</strong> for packet-level
            analysis. I also work extensively with <strong>Typhoon HIL</strong> for real-time controller hardware-in-the-loop
            (CHIL) testing and advanced inverter control aligned with IEEE 1547-2018.
          </p>
          <p>
            Experiments run on <strong>HILLTOP</strong> (Hardware-in-the-Loop Laboratory Testbed and Open Platform), using
            Typhoon HIL 606 devices along with DSS. The testbed allows realistic evaluation of power electronic converters, DER
            systems, and protocols such as DNP3, Modbus TCP/IP, and IEC 61850, so grid control strategies can be validated end to
            end.
          </p>
        </div>
      </section>

      <section id="research-interests" className="mt-16">
        <h2 className="section-title">Research interests</h2>
        {interests.map((g) => (
          <div key={g.group} className="mt-8">
            <h3 className="mb-4 text-xl">{g.group}</h3>
            <Rows items={g.items} />
          </div>
        ))}
      </section>

      <section id="software--tools" className="mt-16">
        <h2 className="section-title mb-6">Software and tools</h2>
        <Rows items={tools} />
      </section>
    </PageShell>
  );
}
