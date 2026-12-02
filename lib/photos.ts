import bloodSample from "@/public/photos/screening-blood-sample.jpg";
import registration from "@/public/photos/screening-registration.jpg";
import records from "@/public/photos/screening-records.jpg";
import results from "@/public/photos/screening-results.jpg";
import earlierA from "@/public/photos/screening-2019-a.jpg";
import earlierB from "@/public/photos/screening-2019-b.jpg";
import xrayDetector from "@/public/photos/xray-detector.jpg";
import xrayColumn from "@/public/photos/xray-ceiling-column.jpg";
import xrayCarriage from "@/public/photos/xray-carriage.jpg";
import xrayRails from "@/public/photos/xray-rails.jpg";
import stethoscope from "@/public/photos/stock-stethoscope.jpg";
import ctInstalled from "@/public/photos/ct-installed.jpg";
import ctTechnician from "@/public/photos/ct-technician-gantry.jpg";
import ctAnchoring from "@/public/photos/ct-anchoring.jpg";
import ctRoom from "@/public/photos/ct-room-prepared.jpg";
import ctDelivery from "@/public/photos/ct-delivery.jpg";
import ctLift from "@/public/photos/ct-lift.jpg";
import ctPositioned from "@/public/photos/ct-positioned.jpg";
import ctLaser from "@/public/photos/ct-laser-alignment.jpg";
import ctSystemTest from "@/public/photos/ct-system-test.jpg";
import ctBore from "@/public/photos/ct-bore.jpg";

/**
 * The stethoscope is a stock image from Unsplash (free licence), not Bristeg's own work, and is
 * shown without a caption. Every other photo here is Bristeg's own.
 */
export const photos = {
  stethoscope: {
    src: stethoscope,
    alt: "A stethoscope lying on a bed sheet, in black and white",
  },
  ctInstalled: {
    src: ctInstalled,
    alt: "A Fujifilm SCENARIA View CT scanner installed in a clean white room, with its patient table and contrast injector in place",
    caption: "The CT scanner installed, with its patient table and injector in place.",
  },
  ctTechnician: {
    src: ctTechnician,
    alt: "A technician in a white polo shirt and cap works at the side of a CT scanner gantry that still carries its transit padding",
    caption: "Unpacking and checking the gantry.",
  },
  ctAnchoring: {
    src: ctAnchoring,
    alt: "A technician in a high-visibility vest crouches at the base of the CT gantry, working on its floor mounting",
    caption: "Levelling and anchoring the gantry to the floor.",
  },
  ctRoom: {
    src: ctRoom,
    alt: "An empty scanner room seen through the control room window, with a prepared floor and an electrical cabinet on the far wall",
    caption: "The scanner room before delivery, with floor and power in place.",
  },
  ctDelivery: {
    src: ctDelivery,
    alt: "A crane truck beside a wrapped CT gantry standing on a pallet outside the building",
    caption: "The gantry arrives by crane truck.",
  },
  ctLift: {
    src: ctLift,
    alt: "A team steadies the CT gantry as a crane lowers it between two buildings",
    caption: "Lowering the gantry at the entrance.",
  },
  ctPositioned: {
    src: ctPositioned,
    alt: "The CT gantry and patient table standing in position in the scanner room, still on their orange transport fittings",
    caption: "Gantry and patient table moved into position.",
  },
  ctLaser: {
    src: ctLaser,
    alt: "Red laser lines crossing an alignment tool mounted inside the open CT gantry",
    caption: "Laser alignment inside the gantry.",
  },
  ctSystemTest: {
    src: ctSystemTest,
    alt: "A service console screen showing the scanner's data path test with pass results",
    caption: "System tests on the service console.",
  },
  ctBore: {
    src: ctBore,
    alt: "Close view through the bore of the CT scanner",
    caption: "Through the bore of the scanner.",
  },
  bloodSample: {
    src: bloodSample,
    alt: "A Bristeg Medicals team member in a white tunic and gloves prepares a blood sample from a seated woman at an outdoor screening table",
    caption: "Taking a blood sample at a community screening.",
  },
  registration: {
    src: registration,
    alt: "A team member writes in a register on a wooden table while participants wait beside her outdoors",
    caption: "Every participant is registered before testing.",
  },
  records: {
    src: records,
    alt: "Team members record details at wooden tables under trees while a participant looks on",
    caption: "Records are kept at the table, test by test.",
  },
  results: {
    src: results,
    alt: "A participant in an apron holds her result slip and gestures towards the test kits on the screening table",
    caption: "Results in hand, with the team there to explain them.",
  },
  earlierA: {
    src: earlierA,
    alt: "Two team members in white coats run tests at a table in a sunlit courtyard",
    caption: "An earlier screening exercise.",
  },
  earlierB: {
    src: earlierB,
    alt: "A team member in a lab coat takes a finger-prick sample from a participant",
    caption: "Finger-prick testing on site.",
  },
  xrayDetector: {
    src: xrayDetector,
    alt: "An X-ray table frame laid open on the floor with its detector tray exposed during assembly",
    caption: "Table frame and detector tray during assembly.",
  },
  xrayColumn: {
    src: xrayColumn,
    alt: "A technician wires the carriage of a ceiling-suspended X-ray column",
    caption: "Wiring the ceiling-suspended tube column.",
  },
  xrayCarriage: {
    src: xrayCarriage,
    alt: "Close view of the X-ray carriage mechanism mounted on its ceiling rail",
    caption: "The carriage seated on its rail.",
  },
  xrayRails: {
    src: xrayRails,
    alt: "Ceiling rails for an X-ray system being fixed in place by a technician on a ladder",
    caption: "Ceiling rails fixed and levelled.",
  },
} as const;

export type PhotoKey = keyof typeof photos;

import productHematology from "@/public/photos/product-hematology.jpg";
import productChemistry from "@/public/photos/product-chemistry.jpg";
import productMicroscope from "@/public/photos/product-microscope.jpg";
import productKits from "@/public/photos/product-kits.jpg";
import productReceptacles from "@/public/photos/product-receptacles.jpg";
import productReagents from "@/public/photos/product-reagents.jpg";
import productCalibrators from "@/public/photos/product-calibrators.jpg";
import productControls from "@/public/photos/product-controls.jpg";
import productDisposables from "@/public/photos/product-disposables.jpg";
import productHormonal from "@/public/photos/product-hormonal.jpg";
import productCentrifuge from "@/public/photos/product-centrifuge.jpg";
import productElectrophoresis from "@/public/photos/product-electrophoresis.jpg";
import productGlucometer from "@/public/photos/product-glucometer.jpg";

/**
 * Product tile photos for the home and Products pages. All are stock images from Unsplash
 * (free licence): representative of the product line, not the exact models Bristeg stocks.
 */
export const productPhotos = {
  hematology: { src: productHematology, alt: "A laboratory analyzer with a touchscreen showing a table of results" },
  chemistry: { src: productChemistry, alt: "An automated laboratory analyzer with a clear hood over its sampling arm" },
  microscope: { src: productMicroscope, alt: "A binocular laboratory microscope on a bench" },
  kits: { src: productKits, alt: "A rapid test cassette beside its box on a wooden table" },
  receptacles: { src: productReceptacles, alt: "A rack of blood collection tubes with blue, green, red and purple caps" },
  reagents: { src: productReagents, alt: "Laboratory shelves lined with reagent bottles" },
  calibrators: { src: productCalibrators, alt: "Rows of small capped vials standing in black racks" },
  controls: { src: productControls, alt: "Capped sample tubes standing in a green rack" },
  disposables: { src: productDisposables, alt: "Sterile single-use items sealed in pouches on a tray" },
  hormonal: { src: productHormonal, alt: "A multichannel pipette filling the wells of a test plate" },
  centrifuge: { src: productCentrifuge, alt: "An open centrifuge rotor holding sample tubes" },
  electrophoresis: { src: productElectrophoresis, alt: "A scientist examines an electrophoresis gel on a glowing blue light box" },
  glucometer: { src: productGlucometer, alt: "A blood glucose meter with a lancing device, test strips and a strip vial" },
} as const;

export type ProductPhotoKey = keyof typeof productPhotos;
