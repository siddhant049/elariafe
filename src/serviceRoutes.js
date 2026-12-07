// SEO-friendly URLs for service pages: /service/<id> → /service/<id>-in-gurugram.
// The id is the key in SERVICE_DATA and must not change. Old /service/<id>
// URLs are redirected (vercel.json, firebase.json and in the app itself).
export const SERVICE_URL_SUFFIX = "-in-gurugram";

/** Public URL for a service id, e.g. servicePath("acne-peels"). */
export const servicePath = (id) => `/service/${id}${SERVICE_URL_SUFFIX}`;

/**
 * Resolves the :serviceSlug URL param against the known service ids.
 * Returns { id, legacy } — legacy=true means an old-style or mis-cased URL
 * that should redirect to servicePath(id).
 */
export const resolveServiceParam = (param = "", serviceIds) => {
  const has = (id) => serviceIds.includes(id);
  const value = param.toLowerCase();
  if (value.endsWith(SERVICE_URL_SUFFIX)) {
    const id = value.slice(0, -SERVICE_URL_SUFFIX.length);
    if (has(id)) return { id, legacy: value !== param };
  }
  if (has(value)) return { id: value, legacy: true };
  return { id: null, legacy: false };
};

/** Old → new URL pairs for the hosting redirects. */
export const legacyServiceRedirects = (serviceIds) =>
  serviceIds.map((id) => [`/service/${id}`, servicePath(id)]);
