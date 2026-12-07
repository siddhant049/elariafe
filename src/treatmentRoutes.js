// SEO-friendly URLs for treatment pages: /treatment/<id> → /treatment/<slug>.
// The id (left) is the key in TREATMENT_DATA and must not change.
// The slug (right) is the public URL. If you change a slug, add the old one to
// vercel.json "redirects" so Google and old links still land on the page.
export const TREATMENT_SLUGS = {
  hair: "hair-treatments-in-gurugram",
  "hair-thinning-hair-fall": "hair-thinning-hair-fall-treatment-in-gurugram",
  dandruff: "dandruff-treatment-in-gurugram",
  skin: "skin-treatments-in-gurugram",
  "acne-scars": "acne-scars-treatment-in-gurugram",
  "under-eye": "under-eye-treatment-in-gurugram",
  pigmentation: "pigmentation-treatment-in-gurugram",
  medifacial: "medifacial-in-gurugram",
  "anti-aging": "anti-aging-treatment-in-gurugram",
  "mole-surgery": "mole-surgery-in-gurugram",
  "stretch-marks-removal": "stretch-marks-removal-in-gurugram",
  "skin-infection-treatment": "skin-infection-treatment-in-gurugram",
  laser: "laser-treatments-in-gurugram",
  ayurveda: "ayurveda-treatments-in-gurugram",
  "body-contouring": "body-contouring-in-gurugram",
  "weight-loss-program": "weight-loss-program-in-gurugram",
  "body-shaping-and-targeted-weight-loss-program":
    "body-shaping-and-targeted-weight-loss-program-in-gurugram",
  "face-upliftment": "face-upliftment-in-gurugram",
};

// Old or mistyped ids that should still reach a page.
const LEGACY_IDS = { "under-eyes": "under-eye" };

const SLUG_TO_ID = Object.fromEntries(
  Object.entries(TREATMENT_SLUGS).map(([id, slug]) => [slug, id])
);

/** Public URL for a treatment id, e.g. treatmentPath("skin"). */
export const treatmentPath = (id) =>
  `/treatment/${TREATMENT_SLUGS[id] || id}`;

/**
 * Resolves the :treatmentSlug URL param.
 * Returns { id, legacy } — legacy=true means it was an old-style URL
 * (/treatment/skin) and the page should redirect to the new one.
 */
export const resolveTreatmentParam = (param = "") => {
  const value = param.toLowerCase();
  if (SLUG_TO_ID[value]) return { id: SLUG_TO_ID[value], legacy: value !== param };
  if (TREATMENT_SLUGS[value]) return { id: value, legacy: true };
  if (LEGACY_IDS[value]) return { id: LEGACY_IDS[value], legacy: true };
  return { id: null, legacy: false };
};

/** Old → new URL pairs, used to generate the hosting redirects. */
export const legacyTreatmentRedirects = () => [
  ...Object.keys(TREATMENT_SLUGS).map((id) => [`/treatment/${id}`, treatmentPath(id)]),
  ...Object.entries(LEGACY_IDS).map(([old, id]) => [`/treatment/${old}`, treatmentPath(id)]),
];
