// Central SEO data: page titles/descriptions, clinic details and structured data.
// Used by the build-time prerender (scripts/prerender.mjs) and by pages at runtime.
import { TREATMENT_DATA } from "./pages/treatments/TreatmentDetailPage";
import { SERVICE_DATA } from "./pages/services/ServiceDetailPage";
import { treatmentPath, resolveTreatmentParam } from "./treatmentRoutes";
import { servicePath, resolveServiceParam } from "./serviceRoutes";

const SERVICE_IDS = Object.keys(SERVICE_DATA);

export const SITE_URL = "https://www.elariaesthetique.in";
export const SITE_NAME = "Elaria Esthetique";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const CLINIC = {
  name: SITE_NAME,
  phone: "+91-9266511393",
  email: "elariaesthetique@gmail.com",
  street: "1st Floor, Malibu Shopping Arcade, Malibu Town, Sector 47",
  locality: "Gurugram",
  region: "Haryana",
  postalCode: "122002",
  country: "IN",
  latitude: 28.421925,
  longitude: 77.049876,
  opens: "10:30",
  closes: "20:00",
  sameAs: [
    "https://www.facebook.com/p/Elaria-Esthetique-61577797806477/",
    "https://www.instagram.com/elariaesthetique/",
  ],
};

const HOME_TITLE =
  "Elaria Esthetique — Skin & Hair Clinic in Gurugram | Feel Beautiful. Be Elaria";
const HOME_DESCRIPTION =
  "Doctor-led aesthetic skin and hair clinic in Sector 47, Gurugram. Book skin, hair, laser, body contouring and Ayurveda treatments at Elaria Esthetique.";

// Keep descriptions within ~160 chars so Google doesn't cut them mid-word.
const clip = (text, max = 160) => {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/[\s,.;:]+\S*$/, "")}…`;
};

const LOCATION_SUFFIX = " At Elaria Esthetique, Sector 47, Gurugram.";

/** Returns { title, description } for a public pathname, or null if unknown. */
export const getPageMeta = (pathname) => {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") {
    return { title: HOME_TITLE, description: HOME_DESCRIPTION };
  }

  const treatmentMatch = path.match(/^\/treatment\/([^/]+)$/);
  const treatmentId = treatmentMatch && resolveTreatmentParam(treatmentMatch[1]).id;
  if (treatmentId && TREATMENT_DATA[treatmentId]) {
    const t = TREATMENT_DATA[treatmentId];
    return {
      title: `${t.title} in Gurugram | ${SITE_NAME}`,
      description: clip(
        `${t.title} in Gurugram: ${t.description}`,
        160 - LOCATION_SUFFIX.length
      ) + LOCATION_SUFFIX,
    };
  }

  const serviceMatch = path.match(/^\/service\/([^/]+)$/);
  const serviceId = serviceMatch && resolveServiceParam(serviceMatch[1], SERVICE_IDS).id;
  if (serviceId && SERVICE_DATA[serviceId]) {
    const s = SERVICE_DATA[serviceId];
    return {
      title: `${s.name} in Gurugram | ${SITE_NAME}`,
      description: clip(
        `${s.name} in Gurugram: ${s.description}`,
        160 - LOCATION_SUFFIX.length
      ) + LOCATION_SUFFIX,
    };
  }

  if (path === "/ai-assessment") {
    return {
      title: `AI Skin & Hair Assessment | ${SITE_NAME}, Gurugram`,
      description:
        "Take Elaria Esthetique's quick AI assessment to discover the skin and hair treatments in Gurugram that suit your concerns and goals.",
    };
  }

  return null;
};

/** All public routes that should be prerendered and listed in the sitemap. */
export const getPublicRoutes = () => [
  "/",
  ...Object.keys(TREATMENT_DATA).map((id) => treatmentPath(id)),
  ...SERVICE_IDS.map((id) => servicePath(id)),
  "/ai-assessment",
];

/** schema.org structured data so Google understands this is a local clinic. */
export const clinicJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "BeautySalon"],
  "@id": `${SITE_URL}/#clinic`,
  name: CLINIC.name,
  url: SITE_URL,
  image: OG_IMAGE,
  logo: `${SITE_URL}/favicon.png`,
  telephone: CLINIC.phone,
  email: CLINIC.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: CLINIC.street,
    addressLocality: CLINIC.locality,
    addressRegion: CLINIC.region,
    postalCode: CLINIC.postalCode,
    addressCountry: CLINIC.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: CLINIC.latitude,
    longitude: CLINIC.longitude,
  },
  areaServed: { "@type": "City", name: "Gurugram" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: CLINIC.opens,
      closes: CLINIC.closes,
    },
  ],
  sameAs: CLINIC.sameAs,
});
