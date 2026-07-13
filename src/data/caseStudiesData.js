export const caseStudiesData = [
  {
    id: "vaccine-fill-optimization",
    title: "Aseptic Vial Filling Optimization for Global Vaccine Producer",
    client: "BioShield Therapeutics, Hyderabad",
    problem: "The client was experiencing 2.4% product rejection rate due to bubble formation and slight dosage inconsistency during high-speed sterile vial filling. This caused significant waste of high-value biologic material.",
    solution: "We deployed our Liquid Filling Machine (Injectables) equipped with custom servo-driven peristaltic pumps, integrated Nitrogen flushing, and dynamic diving nozzles that adjust fill rates based on real-time liquid level feedback.",
    result: "Reduced product rejection rate from 2.4% to under 0.15%. Improved overall line efficiency (OEE) by 18%, resulting in an estimated annual savings of $1.2M USD.",
    metrics: [
      { label: "Reject Rate", before: "2.40%", after: "0.15%", improvement: "-93%" },
      { label: "OEE Performance", before: "76%", after: "91%", improvement: "+20%" },
      { label: "Vial Output / Min", before: "180", after: "230", improvement: "+27%" }
    ],
    testimonial: {
      quote: "MediTech's customized peristaltic pump filling system resolved our particulate and bubble issues instantly. Their engineering support during the validation/qualification phase was exceptional.",
      author: "Dr. Aniruddh Sharma",
      role: "VP of Steriles Manufacturing, BioShield"
    }
  },
  {
    id: "tablet-yield-enhancement",
    title: "Double-Layer Tablet Yield Enhancement at Scale",
    client: "MedLife Generics, Mumbai",
    problem: "High dust levels, weight variation, and frequent tool sticking on a legacy compression machine led to high downtime and wasted active pharmaceutical ingredients (APIs).",
    solution: "Replaced legacy machinery with the MediTech Tablet Compression Machine featuring an automated weight-regulation system, continuous powder feeding, and punch-face lubrication.",
    result: "Maintained a high tablet weight precision of ±0.8%, virtually eliminated dust-leakage, and extended tooling lifetime by 40% with minimal operator intervention.",
    metrics: [
      { label: "Weight Variation", before: "±3.20%", after: "±0.80%", improvement: "-75%" },
      { label: "Tooling Lifetime", before: "12M tabs", after: "17M tabs", improvement: "+41%" },
      { label: "Downtime / Week", before: "14 hours", after: "2.5 hours", improvement: "-82%" }
    ],
    testimonial: {
      quote: "The closed-loop weight control system on MediTech's tablet press ensures consistent weight even at our maximum production speed of 400,000 tablets per hour. A massive leap in productivity.",
      author: "Rajesh K. Mehta",
      role: "Director of Solid Dosage Formulations"
    }
  },
  {
    id: "blister-line-integration",
    title: "High-Speed Blister Packaging Line Integration for Multi-National Corp",
    client: "Apex Health Care, Vadodara",
    problem: "The client needed to pack 500,000 blister cards daily but struggled with seal failures and manual cartoning delays that created a production bottle-neck.",
    solution: "Installed a synchronized line containing the MediTech Blister Packing Machine and horizontal Cartoning Machine with fully integrated automated leaflet folding and vision check systems.",
    result: "Achieved seamless continuous flow from blister forming to carton packing, reducing manual labor overhead by 65% and eliminating package seal issues entirely.",
    metrics: [
      { label: "Packing Output", before: "180 bpm", after: "290 bpm", improvement: "+61%" },
      { label: "Sealing Integrity", before: "99.10%", after: "99.98%", improvement: "+0.88%" },
      { label: "Operators Needed", before: "6 per shift", after: "2 per shift", improvement: "-66%" }
    ],
    testimonial: {
      quote: "The seamless integration between the blister and cartoning unit has eliminated our packaging bottlenecks. We can now run full shifts with just two operators managing the entire packaging line.",
      author: "Sunita Deshmukh",
      role: "Senior Operations Manager, Apex"
    }
  }
];
