// Build-time only: renders a route to static HTML for prerendering.
// See scripts/prerender.mjs. Not shipped to the browser.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";

export { getPageMeta, getPublicRoutes, clinicJsonLd, SITE_URL, SITE_NAME, OG_IMAGE } from "./seo.js";
export { legacyTreatmentRedirects } from "./treatmentRoutes.js";
export { legacyServiceRedirects } from "./serviceRoutes.js";
export { SERVICE_DATA } from "./pages/services/ServiceDetailPage.jsx";

export const render = (url) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
