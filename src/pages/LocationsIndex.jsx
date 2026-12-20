import { Link } from "react-router-dom";
import SeoHead from "../seo/SeoHead";
import JsonLd from "../seo/JsonLd";
import SiteHeader from "../components/SiteHeader";
import Breadcrumbs from "../components/Breadcrumbs";
import { SITE_ORIGIN } from "../seo/site";
import { breadcrumbListNode, webPageNode, coreEntityGraph } from "../seo/schemaBuilders";
import { LOCATIONS } from "../data/localPages";
import { LOCAL_SEO_LANDINGS } from "../data/localSeoLandings";
import { CCTV_LOCAL_LANDINGS } from "../data/cctvLocalLandings";

const title = "Service Areas Across North India | RAB INDIA";
const description =
  "Explore RAB INDIA service areas across Punjab, Chandigarh Tricity, Himachal Pradesh, Uttarakhand, and Jammu & Kashmir. Find local information for CCTV, access control, weighing, intercom, and security system projects.";

export default function LocationsIndex() {
  const pathname = "/locations";
  const graph = [
    ...coreEntityGraph(),
    webPageNode({ pathname, name: title, description }),
    breadcrumbListNode([
      { name: "Home", url: `${SITE_ORIGIN}/` },
      { name: "Service areas", url: `${SITE_ORIGIN}/locations` }
    ])
  ];

  return (
    <div className="site-root">
      <SeoHead title={title} description={description} pathname={pathname} rawTitle />
      <JsonLd id="rab-jsonld-locations-index" data={{ "@context": "https://schema.org", "@graph": graph }} />
      <SiteHeader />
      <main className="seo-page-main">
        <div className="container seo-page-inner">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Service areas", to: "/locations" }]} />
          <header className="locations-hub-hero">
            <p className="seo-hero-eyebrow">RAB INDIA · SERVICE NETWORK</p>
            <h1>Security &amp; IT solutions across our service regions</h1>
            <p className="seo-hero-lead">
              Explore the cities and industrial corridors where RAB INDIA assesses and delivers CCTV,
              access control, biometric attendance, weighing, intercom, and related infrastructure projects.
              Choose your area to see local service information and relevant solutions.
            </p>
            <div className="locations-hub-highlights" aria-label="Service regions">
              <span>Punjab &amp; Chandigarh Tricity</span>
              <span>Himachal Pradesh</span>
              <span>Uttarakhand</span>
              <span>Jammu &amp; Kashmir</span>
            </div>
          </header>

          <section className="locations-hub-intro" aria-label="How to use the service area directory">
            <div>
              <h2>Find your nearest service area</h2>
              <p>Choose a region, then open a city page for local project context, supported systems, and enquiry details.</p>
            </div>
            <a className="button button-primary" href="tel:+917814421210">Discuss your project</a>
          </section>

          <div className="locations-hub-regions">
            {[
              {
                id: "punjab-tricity",
                name: "Punjab & Chandigarh Tricity",
                note: "Commercial campuses, IT parks, manufacturing and logistics corridors.",
                cities: ["chandigarh", "new-chandigarh", "mohali", "panchkula", "derabassi"]
              },
              {
                id: "himachal",
                name: "Himachal Pradesh",
                note: "Industrial estates, factories, hospitality properties and distributed sites.",
                cities: ["baddi", "nalagarh", "barotiwala", "shimla", "kasauli", "kala-amb", "paonta-sahib"]
              },
              {
                id: "uttarakhand",
                name: "Uttarakhand",
                note: "Industrial and institutional projects assessed according to scope and site requirements.",
                cities: ["haridwar"]
              },
              {
                id: "jammu-kashmir",
                name: "Jammu & Kashmir",
                note: "Enterprise, institutional and multi-site requirements across the region.",
                cities: ["jammu", "jammu-kashmir"]
              }
            ].map((region) => {
              const regionLocations = region.cities
                .map((slug) => LOCATIONS.find((loc) => loc.slug === slug))
                .filter(Boolean);
              return (
                <section className="locations-region" id={region.id} key={region.id}>
                  <div className="locations-region-heading">
                    <div>
                      <p className="locations-region-kicker">SERVICE REGION</p>
                      <h2>{region.name}</h2>
                      <p>{region.note}</p>
                    </div>
                    <span className="locations-region-count">{regionLocations.length} {regionLocations.length === 1 ? "area" : "areas"}</span>
                  </div>
                  <div className="locations-city-grid">
                    {regionLocations.map((loc) => {
                      const related = [
                        ...LOCAL_SEO_LANDINGS.filter((item) => item.locationSlug === loc.slug),
                        ...CCTV_LOCAL_LANDINGS.filter((item) => item.locationSlug === loc.slug)
                      ];
                      const uniqueRelated = related.filter((item, index, all) =>
                        all.findIndex((candidate) => candidate.route === item.route) === index
                      );
                      return (
                        <article className="locations-city-card" key={loc.slug}>
                          <div className="locations-city-card-top">
                            <span className="locations-city-mark" aria-hidden="true">{loc.cityLabel.slice(0, 1)}</span>
                            <span className="locations-city-label">SERVICE AREA</span>
                          </div>
                          <h3>{loc.cityLabel}</h3>
                          <p>{loc.intro}</p>
                          <Link className="locations-city-main-link" to={`/locations/${loc.slug}`}>
                            Explore {loc.cityLabel} <span aria-hidden="true">→</span>
                          </Link>
                          {uniqueRelated.length > 0 && (
                            <div className="locations-city-related">
                              <span>Related solutions</span>
                              {uniqueRelated.map((item) => (
                                <Link key={item.route} to={`/${item.route}`}>
                                  {item.navLabel || item.breadcrumbLabel}
                                </Link>
                              ))}
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          <section className="locations-hub-contact">
            <div>
              <p className="locations-region-kicker">HAVE A PROJECT OUTSIDE THESE CITIES?</p>
              <h2>Let's assess your site requirements.</h2>
              <p>Share your city, facility type, and the systems you need. Our team can review the project scope and confirm whether we can support it.</p>
            </div>
            <div className="locations-hub-contact-actions">
              <a className="button button-primary" href="tel:+917814421210">Call +91 7814421210</a>
              <a className="button button-secondary" href="mailto:info@rabindia.co.in">Email RAB INDIA</a>
            </div>
          </section>
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} RAB India. Built for secure, modern industrial operations.
        </div>
      </footer>
    </div>
  );
}
