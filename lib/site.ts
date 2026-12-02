export const site = {
  name: "Bristeg Medicals",
  legalName: "Bristeg Medicals Ltd",
  location: "Accra, Ghana",
  ceo: "Stephen Ofori",
  employees: 15,
  phones: [
    { display: "+233 59 737 3973", tel: "+233597373973" },
    { display: "+233 20 254 3874", tel: "+233202543874" },
  ],
  // Number used for the WhatsApp buttons and the enquiry form.
  whatsapp: "233202543874",
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type ServiceKey = "supply" | "installation" | "screening" | "courier" | "it";

export const services: {
  key: ServiceKey;
  name: string;
  hook: string;
  department: string;
  short: string;
  body: string;
  includes: string[];
}[] = [
  {
    key: "supply",
    name: "Sales & supply",
    hook: "Never run out mid-shift.",
    department: "Sales and Supply Department",
    short: "Medical instruments, laboratory equipment and disposables, sourced and delivered to your facility.",
    body: "From a box of syringes to a full chemistry line, we supply the instruments and consumables a facility goes through every day, and the equipment it relies on for years.",
    includes: [
      "Reagents, calibrators and control materials",
      "Test kits and specimen receptacles",
      "Surgical and non-surgical disposables",
      "Chemistry, hematology and hormonal analyzers",
      "Any other medical equipment, on request",
    ],
  },
  {
    key: "installation",
    name: "Installation & repair",
    hook: "We don't leave until it works.",
    department: "Installation and Repair Department",
    short: "Equipment installed, calibrated and kept working, together with our technical partners.",
    body: "Our service team works with facilities to develop routine maintenance plans for all of their devices, and performs the recommended calibration procedures with efficiency and care.",
    includes: [
      "On-site installation, including CT scanners and rail-mounted X-ray systems",
      "Routine maintenance plans for every device",
      "Recommended calibration procedures",
      "Fault finding and repair",
    ],
  },
  {
    key: "screening",
    name: "Medical screening",
    hook: "We bring the lab to your people.",
    department: "Medical Screening Department",
    short: "A mini laboratory that comes to you, for communities, workplaces and organisations.",
    body: "We set up a mini laboratory where people already are. Our team registers each participant, collects samples and runs the tests on site.",
    includes: [
      "Mini laboratory set up at your location",
      "Registration and records for every participant",
      "Sample collection by our screening team",
      "Results handed over on the day where the test allows",
    ],
  },
  {
    key: "courier",
    name: "Medical courier",
    hook: "Carried by people who know what's in the box.",
    department: "Medical Courier Service",
    short: "Supplies, specimens and paperwork moved between facilities, laboratories and suppliers.",
    body: "Healthcare does not wait for a delivery slot. Our courier service carries medical supplies and specimens between the places that need them.",
    includes: [
      "Delivery of equipment, instruments and consumables",
      "Movement of specimens between facilities and laboratories",
      "Handled by a team that works in healthcare every day",
    ],
  },
  {
    key: "it",
    name: "IT & computer systems",
    hook: "Software built around how your ward works.",
    department: "IT and Computer System Department",
    short: "Software development and computer systems for hospitals, clinics and laboratories.",
    body: "Modern equipment is only as useful as the systems around it. We build software and set up the computer systems that healthcare teams work on.",
    includes: [
      "Software development for healthcare teams",
      "Computer systems supply and setup",
      "Support for the systems we install",
    ],
  },
];

export type ProductKey =
  | "reagents"
  | "calibrators"
  | "controls"
  | "kits"
  | "receptacles"
  | "disposables"
  | "chemistry"
  | "hematology"
  | "hormonal"
  | "centrifuge"
  | "microscope"
  | "electrophoresis"
  | "glucometer";

export const consumables: { key: ProductKey; name: string; note: string }[] = [
  { key: "reagents", name: "Reagents", note: "For chemistry, hematology and immunoassay analyzers." },
  { key: "calibrators", name: "Calibrators", note: "To keep analyzer readings true to reference values." },
  { key: "controls", name: "Control materials", note: "For daily quality control runs in the laboratory." },
  { key: "kits", name: "Test kits", note: "Rapid test kits, including HCV and H. pylori." },
  { key: "receptacles", name: "Specimen receptacles", note: "Blood collection tubes and sample containers." },
  { key: "disposables", name: "Surgical & non-surgical disposables", note: "Syringes, gloves and everyday single-use items." },
];

export const equipment: { key: ProductKey; name: string; note: string }[] = [
  { key: "chemistry", name: "Chemistry analyzers", note: "Bench-top and floor-standing clinical chemistry systems." },
  { key: "hematology", name: "Hematology analyzers", note: "Including 5-part differential analyzers." },
  { key: "hormonal", name: "Hormonal analyzers", note: "Immunoassay systems for hormone testing." },
  { key: "centrifuge", name: "Centrifuges", note: "For sample preparation at the bench." },
  { key: "microscope", name: "Microscopes", note: "Binocular laboratory microscopes." },
  { key: "electrophoresis", name: "Electrophoresis systems", note: "Tanks and power supplies." },
  { key: "glucometer", name: "Glucometers", note: "Meters and test strips for blood glucose." },
];

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
