import bloodSample from "@/public/photos/screening-blood-sample.jpg";
import registration from "@/public/photos/screening-registration.jpg";
import records from "@/public/photos/screening-records.jpg";
import results from "@/public/photos/screening-results.jpg";
import xrayDetector from "@/public/photos/xray-detector.jpg";
import xrayColumn from "@/public/photos/xray-ceiling-column.jpg";
import xrayCarriage from "@/public/photos/xray-carriage.jpg";
import xrayRails from "@/public/photos/xray-rails.jpg";

export const photos = {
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
