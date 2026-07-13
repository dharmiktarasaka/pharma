export const machinesData = [
  {
    id: "tablet-compression",
    name: "Tablet Compression Machine",
    category: "Solid Dosage",
    image: "/assets/images/tablet_compression.png",
    description: "High-speed, double-sided rotary tablet press designed for maximum output and precision weight control. Built in compliance with strict cGMP standards for pharmaceutical solid dosage manufacturing.",
    applications: [
      "Standard Pharmaceutical Tablets",
      "Effervescent Tablets",
      "Double-layer Tablets",
      "Nutraceutical Supplements"
    ],
    features: [
      "Automated Weight and Thickness Control System",
      "Advanced Touchscreen PLC Interface",
      "Double-sided Compression Force Monitoring",
      "Quick Changeover Turret Design"
    ],
    specifications: {
      "Production Capacity": "Up to 450,000 tablets/hour",
      "Maximum Tablet Diameter": "25 mm",
      "Maximum Compression Force": "100 kN",
      "Punch / Die Station Count": "45 Stations (D/B Tooling)",
      "Compliance": "cGMP, CE, FDA Ready"
    }
  },
  {
    id: "capsule-filling",
    name: "Capsule Filling Machine",
    category: "Solid Dosage",
    image: "/assets/images/tablet_compression.png", // Reuse high-tech press image
    description: "Fully automatic capsule filling machine utilizing tamping pin technology for high accuracy dosing of powder, pellets, or micro-tablets into hard gelatin capsules.",
    applications: [
      "Powder-filled Capsules",
      "Pellet/Granule-filled Capsules",
      "Combination Dosing (Powder + Pellets)",
      "Clinical Trial Dosage Preps"
    ],
    features: [
      "Precision Tamping Pin Dosing System (±1.5% accuracy)",
      "Automatic Capsule Separation and Alignment",
      "Empty Capsule and Faulty Capsule Rejection",
      "Fully Enclosed Dust-free Operation Chamber"
    ],
    specifications: {
      "Production Capacity": "Up to 120,000 capsules/hour",
      "Capsule Sizes Supported": "000, 00, 0, 1, 2, 3, 4, 5",
      "Dosing System": "Tamping Pin / Dosator",
      "Filling Accuracy": "≥ 98.5%",
      "Power Supply": "415V, 3 Phase, 50Hz"
    }
  },
  {
    id: "blister-packing",
    name: "Blister Packing Machine",
    category: "Packaging",
    image: "/assets/images/packaging_machine.png",
    description: "Continuous rotary-seal blister pack machine supporting Alu-Alu and Alu-PVC thermoforming. Delivers high-speed airtight packaging for maximum shelf-life and drug integrity.",
    applications: [
      "Alu-Alu Blister Packs",
      "Alu-PVC Blister Packs",
      "Capsule & Tablet Unit Doses",
      "Surgical Instrument Trays"
    ],
    features: [
      "Servo-driven Indexing and Feeding Mechanism",
      "Camera-based Missing Product Detection System",
      "Pneumatically Operated Forming Stations",
      "Integrated Batch Code Printing and Embossing"
    ],
    specifications: {
      "Production Capacity": "Up to 300 blisters/minute",
      "Max Forming Depth": "12 mm (PVC) / 10 mm (Alu)",
      "Forming Materials": "PVC, PVDC, ALU, Cold-form Foil",
      "Max Foil Width": "260 mm",
      "Air Consumption": "350 L/minute"
    }
  },
  {
    id: "bottle-filling",
    name: "Bottle Filling Machine",
    category: "Liquid & Injectables",
    image: "/assets/images/liquid_filling.png",
    description: "Linear and rotary bottle filling lines featuring high-precision piston dosing, diving nozzles for anti-foam filling, and integrated capping for liquid oral medicines.",
    applications: [
      "Oral Liquid Syrups",
      "Suspensions and Drops",
      "Sanitizers & Topical Solutions",
      "Nutraceutical Liquids"
    ],
    features: [
      "No Bottle - No Fill Sensor Safety System",
      "Diving Filling Nozzles (Prevents liquid splash/foam)",
      "Variable Speed Conveyor with Bottle Starwheel",
      "Stainless Steel 316L Contact Parts"
    ],
    specifications: {
      "Production Capacity": "80 to 120 bottles/minute",
      "Filling Range": "10 ml to 500 ml",
      "Filling Accuracy": "±0.5% of volume",
      "Nozzle Count": "8 Filling Heads",
      "PLC Control": "Siemens / Allen Bradley"
    }
  },
  {
    id: "liquid-filling",
    name: "Liquid Filling Machine (Injectables)",
    category: "Liquid & Injectables",
    image: "/assets/images/liquid_filling.png",
    description: "High-precision sterile vial filling and stoppering machine engineered specifically for sterile aseptic injectables, vaccines, and high-value biotech therapeutics.",
    applications: [
      "Vial Sterile Injectables",
      "Vaccines and Biologics",
      "Ophthalmic Sterile Drops",
      "Ampoule Dosing & Sealing"
    ],
    features: [
      "Laminar Air Flow (LAF) Compatible Hood Interface",
      "Peristaltic Pump Dosing for zero cross-contamination",
      "Nitrogen Flushing before, during, and after filling",
      "Servo-controlled Stoppering and Capping Stations"
    ],
    specifications: {
      "Production Capacity": "Up to 240 vials/minute",
      "Filling Range": "0.5 ml to 100 ml",
      "Filling Dosing Pump": "Peristaltic / Rotary Piston Pump",
      "Rejection System": "Automatic check-weigher feedback",
      "Gas Purging": "Nitrogen / Inert Gas Chamber"
    }
  },
  {
    id: "tube-filling",
    name: "Tube Filling Machine",
    category: "Packaging",
    image: "/assets/images/liquid_filling.png",
    description: "Automatic ointment tube filling and sealing machine suitable for aluminum, plastic, and laminated tubes. Incorporates hot-jaw or hot-air sealing and code embossing.",
    applications: [
      "Ointments and Creams",
      "Dental Pastes",
      "Gel Medications",
      "Cosmetic Emulsions"
    ],
    features: [
      "Automatic Tube Feeding and Orientation (Photo-sensor)",
      "Hot Air Heating & Sealing for plastic/laminated tubes",
      "Ointment Feeding Piston with blow-off cut-off",
      "Clean, GMP-compliant design with simple washdown"
    ],
    specifications: {
      "Production Capacity": "Up to 80 tubes/minute",
      "Tube Diameter Range": "13.5 mm to 50 mm",
      "Filling Range": "5 g to 250 g",
      "Filling Precision": "±1.0% target weight",
      "Sealing Method": "Hot-Air / Metal Folding (Alu)"
    }
  },
  {
    id: "cartoning-machine",
    name: "Cartoning Machine",
    category: "Packaging",
    image: "/assets/images/packaging_machine.png",
    description: "Automatic horizontal cartoner for inserting blister packs, tubes, bottles, or vials into paperboard cartons, including leaflet folding and tuck-in or hot-melt closure.",
    applications: [
      "Blister-to-Carton Packaging",
      "Tube-to-Carton Packaging",
      "Vial/Bottle In-feeding",
      "Sachet & Pouch Multi-packs"
    ],
    features: [
      "Integrated Leaflet (Prospectus) Folder & Inserter",
      "Rotary Carton Pickup and Pre-break Opener",
      "No Product - No Carton / No Leaflet Rejection",
      "Security Check: Missing leaflet/product detector"
    ],
    specifications: {
      "Production Capacity": "Up to 120 cartons/minute",
      "Carton Dimensions (Min)": "50 x 20 x 15 mm",
      "Carton Dimensions (Max)": "200 x 90 x 80 mm",
      "Leaflet Paper Weight": "60 to 80 gsm",
      "Closure Type": "Tuck-in / Hot-melt Adhesive"
    }
  },
  {
    id: "labeling-machine",
    name: "Labeling Machine",
    category: "Packaging",
    image: "/assets/images/packaging_machine.png",
    description: "High-speed vertical rotary self-adhesive wrap-around labeling machine for ampoules, vials, bottles, and other cylindrical pharmaceutical containers.",
    applications: [
      "Ampoule & Vial Labeling",
      "Syringe Pre-filled Labeling",
      "Wrap-around Round Bottle Labels",
      "Tamper Evident Seal Labeling"
    ],
    features: [
      "Advanced Servo-driven Label Applicator Dispenser",
      "Optical OCR/OCV Verification (Barcode & Batch Code)",
      "Automatic Speed Synchronization with upstream line",
      "Missing Label or Defect Rejection Station"
    ],
    specifications: {
      "Production Capacity": "Up to 400 containers/minute",
      "Label Dispensing Speed": "Up to 50 meters/minute",
      "Container Diameter": "15 mm to 90 mm",
      "Label Width Range": "10 mm to 120 mm",
      "Dating / Batch Printing": "Laser / Hot-foil / Inkjet Integration"
    }
  },
  {
    id: "inspection-machine",
    name: "Inspection Machine",
    category: "Quality Control",
    image: "/assets/images/hero_pharma_line.png",
    description: "State-of-the-art automatic visual inspection machine designed to inspect liquid injection vials and ampoules for particles, glass defects, and fill levels.",
    applications: [
      "Liquid Vaccine Vials",
      "Freeze-dried Lyophilized Cakes",
      "Ampoule Sterile Liquids",
      "Pre-filled Syringes (PFS)"
    ],
    features: [
      "High-speed Multi-camera High-Definition Vision System",
      "Dual LED Transillumination for Particle Tracking",
      "Cosmetic Cap and Glass Wall Defect Analysis",
      "Fail-safe Double Rejection Sorting Bin"
    ],
    specifications: {
      "Inspection Capacity": "Up to 15,000 vials/hour",
      "Camera Resolutions": "5 Megapixels (High-speed CMOS)",
      "Defect Detection Size": "≥ 50 microns (Particles)",
      "Applicable Containers": "1 ml to 100 ml Vials & Ampoules",
      "Software Interface": "21 CFR Part 11 Compliant"
    }
  }
];
