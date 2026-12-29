export type PubType = "journal" | "conference" | "dissertation" | "poster";

export type Publication = {
  type: PubType;
  year: number;
  authors: string;
  title: string;
  venue: string;
  details?: string;
  doi?: string;
  url?: string;
  note?: string;
};

export const pubTypes: { id: PubType; label: string; anchor: string }[] = [
  { id: "journal", label: "Journal papers", anchor: "journal-papers" },
  { id: "conference", label: "Conference papers", anchor: "conference-papers" },
  { id: "dissertation", label: "Dissertation", anchor: "dissertation" },
  { id: "poster", label: "Posters", anchor: "poster-presentations" },
];

const TTU = "Amako, E. A., Arzani, A., & Mahajan, S. M.";

export const publications: Publication[] = [
  // Journal papers
  { type: "journal", year: 2026, authors: TTU, title: "Integrated Power–Communication Framework for BESS Scheduling in Multi-Community Active Distribution Networks", venue: "IEEE Transactions on Industry Applications", details: "pp. 1–11", doi: "10.1109/TIA.2026.3731545" },
  { type: "journal", year: 2026, authors: TTU, title: "DSO-Coordinated Adaptive Droop Scheduling for Smart Inverter Functions in Active Distribution Networks Using Real-Time Co-Simulation", venue: "IEEE Transactions on Smart Grid", note: "Submitted" },
  { type: "journal", year: 2025, authors: TTU, title: "Heuristic-Based Scheduling of BESS for Multi-Community Large-Scale Active Distribution Network", venue: "Electricity", details: "6(3), 36", doi: "10.3390/electricity6030036" },
  { type: "journal", year: 2022, authors: "Obi, P. I., Oputa, O., & Amako, E. A.", title: "Optimal Load Scheduling of Power Plants in a Grid Considering the Plant’s Capacity and Line Losses", venue: "Arid Zone Journal of Engineering, Technology and Environment", details: "18(4), 669–682" },
  { type: "journal", year: 2022, authors: "Obi, P. I., Amako, E. A., & Ezeonye, C. S.", title: "High Impedance Fault Arc Analysis on 11 kV Distribution Networks", venue: "Nigerian Journal of Technological Development", details: "Online ISSN: 2437-2110, 143–149" },
  { type: "journal", year: 2022, authors: "Chukwulobe, O. O., Obi, P. I., Amako, E. A., & Ezeonye, C. S.", title: "Improved Under-Voltage Load Shedding Scheme in Power System Network for South Eastern Nigeria", venue: "NIPES-Journal of Science and Technology Research", details: "4(1), 212–223" },
  { type: "journal", year: 2021, authors: "Obi, P. I., Ezeonye, C. S., & Amako, E. A.", title: "Applications of Various Types of Circuit Breakers in Electrical Power Systems: A Review", venue: "Arid Zone Journal of Engineering, Technology & Environment (AZOJETE)", details: "17(4), 481–494" },
  { type: "journal", year: 2021, authors: "Irokwe, N. V., & Amako, E. A.", title: "Electrical Load Flow Analysis for Improved Power Supply to Opolo Community in Bayelsa State Using ETAP", venue: "IOSR Journal of Economic Research (IOSR-JEF)", details: "4(2), 9–14" },
  { type: "journal", year: 2021, authors: "Obi, P. I., Amako, E. A., & Ezeonye, C. S.", title: "Effect of Circuit Breaker Arc on Faulted Inductive and Capacitive Circuit on Transmission Line", venue: "Nigerian Research Journal of Engineering and Environmental Sciences", details: "6(1), 176–187" },
  { type: "journal", year: 2021, authors: "Obi, P. I., Ezeonye, C. S., & Amako, E. A.", title: "Appropriate Energy Mix to Facilitate Rural Industrial Development and Economic Growth in Nigeria", venue: "Proceedings of International Conference on Research and Innovations in Engineering", details: "University of Uyo, Nigeria, 3(1), 13–28" },
  { type: "journal", year: 2021, authors: "Obi, P. I., Amako, E. A., & Ezeonye, C. S.", title: "Investigating the Characteristics of Corona Effect on AC Transmission Line with Variation of Line Parameters", venue: "Bayero University Journal of Engineering Technology (BJET)", details: "16(3), 1–8" },
  { type: "journal", year: 2021, authors: "Amako, E. A., Nwaizugbe, J. K. C., Onwuma, C., & Obiukwu, C. S.", title: "Load Demand Analysis for Improved Electrical Service Design", venue: "American Journal of Engineering Research (AJER)", details: "10(11), 139–150" },
  { type: "journal", year: 2021, authors: "Ugwoke, N. C., Obi, P. I., & Amako, E. A.", title: "Rotor Angle Analysis of Multi-Machine Transient for Better Performance", venue: "Umudike Journal of Engineering and Technology (UJET)", details: "7(1), 7–14" },
  { type: "journal", year: 2021, authors: "Obi, P. I., Amako, E. A., & Emeghara, M. C.", title: "Science, Technology and Innovation Engineering in Developing Economy – Comparative Study of the Effects of Science, Technology and Innovation Engineering in the MINT Countries as Case Study", venue: "International Journal of Innovative Engineering, Technology and Science", details: "4(1), 1–14" },
  { type: "journal", year: 2021, authors: "Obi, P. I., Amako, E. A., & Emeghara, M. C.", title: "Dynamic Modelling of Load Demand for Efficient Power Dispatch in Umuahia Metropolis", venue: "International Journal of Innovative Engineering, Technology and Science", details: "3(1), 1–13" },

  // Conference papers
  { type: "conference", year: 2026, authors: TTU, title: "Evaluating the OpenDSS Combined Volt-VAr Volt-Watt Smart Inverter Function", venue: "IEEE Texas Power and Energy Conference (TPEC)", details: "College Station, TX, USA, pp. 1–6", doi: "10.1109/TPEC67884.2026.11513038" },
  { type: "conference", year: 2025, authors: TTU, title: "BESS Scheduling for Two Communities of an Active Distribution Network", venue: "IEEE Texas Power and Energy Conference (TPEC)", details: "College Station, TX, USA, pp. 1–6", doi: "10.1109/TPEC63981.2025.10907021" },
  { type: "conference", year: 2024, authors: TTU, title: "Optimal Sizing of PV Systems in a Utility Distribution Feeder Using OpenDSS", venue: "56th North American Power Symposium (NAPS), IEEE", doi: "10.1109/NAPS61145.2024.10741784" },
  { type: "conference", year: 2023, authors: "Emeghara, C. M., Mahajan, S. M., Arzani, A., & Amako, E. A.", title: "Evaluating Grid Support Features of Voltage Source Inverter: An Analysis of Direct Power Control", venue: "North American Power Symposium (NAPS)", details: "Asheville, NC, USA, pp. 1–5", doi: "10.1109/NAPS58826.2023.10318633" },
  { type: "conference", year: 2022, authors: "Amako, E. A., & Onwuzuruike, J. A.", title: "Fault Analysis of South Eastern Nigerian Power System Network", venue: "IEEE Nigeria 4th International Conference on Disruptive Technologies for Sustainable Development (NIGERCON)", details: "Lagos, Nigeria, pp. 1–5", doi: "10.1109/NIGERCON54645.2022.9803099", note: "Best Paper Award" },
  { type: "conference", year: 2020, authors: "Amako, E. A., & Onah, A. J.", title: "Transient Stability Analysis for Enhanced Power System Protection", venue: "2nd NIEEE Nsukka Chapter Conference on Sustainable Infrastructure Development in Developing Nations", details: "pp. 171–178" },
  { type: "conference", year: 2019, authors: "Amako, E. A., Obi, P. I., & Onah, A. J.", title: "Generator Transient Stability Analysis for Improved Power System Protection", venue: "2nd International Engineering Conference (IECON)", details: "pp. 439–451" },

  // Dissertation
  { type: "dissertation", year: 2026, authors: "Amako, E. A.", title: "Communication-Aware Scheduling and Coordination of DERs in Active Distribution Networks", venue: "Tennessee Technological University", details: "ProQuest Dissertations & Theses, 33033537", url: "https://www.proquest.com/openview/ccaab5e0c71e7789112faf3b42e2bdd7/1?pq-origsite=gscholar&cbl=18750&diss=y" },

  // Posters
  { type: "poster", year: 2026, authors: TTU, title: "DSO-Coordinated Adaptive Droop Scheduling for Smart Inverter Functions in Active Distribution Networks Using Real-Time Co-Simulation", venue: "IEEE Transactions on Smart Grid", note: "Journal architecture submitted" },
  { type: "poster", year: 2025, authors: TTU, title: "BESS Scheduling for Two Communities of an Active Distribution Network", venue: "9th IEEE Texas Power and Energy Conference (TPEC)" },
  { type: "poster", year: 2025, authors: TTU, title: "Integrated Power–Communication Framework for BESS Scheduling", venue: "Tennessee Renewable Energy & Economic Development Council (TREEDC) Conference" },
  { type: "poster", year: 2024, authors: TTU, title: "Optimal Sizing of PV Plants in a Utility Distribution Feeder", venue: "Tennessee Renewable Energy & Economic Development Council (TREEDC) Conference" },
  { type: "poster", year: 2023, authors: "Amako, E. A., Emeghara, C., & Mahajan, S. M.", title: "BESS Microgrid Integration For Improved System Reliability: Sub-Transient Fault Control", venue: "Research and Creative Inquiry Day, Tennessee Tech University" },
  { type: "poster", year: 2023, authors: "Amako, E. A., & Talbert, D. A.", title: "A Deep Learning Approach for Invasive Faults Detection and Severity Prediction in Electric Vehicles", venue: "Research and Creative Inquiry Day, Tennessee Tech University" },
];

export const pubHref = (p: Publication) => (p.doi ? `https://doi.org/${p.doi}` : p.url);

export const citation = (p: Publication) =>
  `${p.authors} (${p.year}). ${p.title}. ${p.venue}${p.details ? `, ${p.details}` : ""}.${
    pubHref(p) ? ` ${pubHref(p)}` : ""
  }`;
