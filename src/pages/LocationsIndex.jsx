import { Link } from "react-router-dom";
import SeoHead from "../seo/SeoHead";
import JsonLd from "../seo/JsonLd";
import SiteHeader from "../components/SiteHeader";
import Breadcrumbs from "../components/Breadcrumbs";
import { SITE_ORIGIN } from "../seo/site";
import { breadcrumbListNode, webPageNode, coreEntityGraph } from "../seo/schemaBuilders";
import { LOCATIONS } from "../data/localPages";

const title = "RAB INDIA Service Locations Across North India";
const description =
  "Explore RAB INDIA's listed service locations across Chandigarh, Punjab, Haryana, Himachal Pradesh, Jammu & Kashmir, and Uttarakhand. Contact us to confirm project requirements and site support.";

const PRIMARY = new Set([
  "Chandigarh", "Mohali", "Zirakpur", "Dera Bassi", "Ludhiana", "Jalandhar",
  "Patiala", "Amritsar", "Bathinda", "Hoshiarpur", "Mandi Gobindgarh"
]);

const REGIONS = [
  {
    id: "chandigarh",
    name: "Chandigarh / Tricity",
    places: [
      { name: "Chandigarh", areas: ["Industrial Area Phase 1", "Industrial Area Phase 2", "Industrial Area Phase 3"] }
    ]
  },
  {
    id: "punjab",
    name: "Punjab",
    places: [
      { name: "Mohali", areas: ["Phase 7", "Phase 8", "Phase 8A", "Phase 8B", "Phase 9", "Sector 66", "Sector 67", "Sector 82", "Sector 83", "JLPL Industrial Area", "Sector 101", "IT City corridor"] },
      { name: "New Chandigarh" },
      { name: "Zirakpur" },
      { name: "Dera Bassi" },
      { name: "Ludhiana", areas: ["Industrial Area A", "Industrial Area B", "Industrial Estate", "Industrial Focal Point — Phases I–VIII"] },
      { name: "Jalandhar", areas: ["Industrial Focal Point", "Leather Complex", "Industrial Area", "Sports & Surgical Goods Complex", "Industrial Estate"] },
      { name: "Patiala" },
      { name: "Amritsar", areas: ["Focal Point Old", "Focal Point Extension", "Focal Point New", "Chheharta", "Model Industrial Park (Vallah Road)"] },
      { name: "Bathinda" },
      { name: "Hoshiarpur" },
      { name: "Mandi Gobindgarh" },
      { name: "Barnala" },
      { name: "Faridkot" },
      { name: "Fazilka" },
      { name: "Gurdaspur" },
      { name: "Mansa" },
      { name: "Pathankot" },
      { name: "Ropar" },
      { name: "Sangrur" }
    ]
  },
  {
    id: "haryana",
    name: "Haryana",
    places: [
      { name: "Panchkula", areas: ["Industrial Area Phase 1", "Industrial Area Phase 2"] },
      { name: "Gurugram", areas: ["Udyog Vihar — Phases 1–6"] },
      { name: "Faridabad", areas: ["Sector 31", "Sector 59"] },
      { name: "Kundli", areas: ["Phases 1–5", "EPIP", "Sector 56", "Sector 57"] },
      { name: "Rai", areas: ["Phases 1–2"] },
      { name: "Barhi", areas: ["Phases 1–3"] },
      { name: "Bahadurgarh", areas: ["Sectors 16, 17 and 4B"] },
      { name: "Dharuhera" },
      { name: "Karnal", areas: ["Sector 3", "Sector 3A", "Sector 3 Extension", "Sector 37"] },
      { name: "Manakpur", areas: ["Phases 1–2"] },
      { name: "Yamunanagar", areas: ["Phases 1–2"] },
      { name: "Sonipat" },
      { name: "Panipat" },
      { name: "Narnaul" },
      { name: "Saha", areas: ["Growth Centre Saha"] },
      { name: "Sirsa", areas: ["IIDC Sirsa"] },
      { name: "Barwala", areas: ["Phases 1–2"] },
      { name: "Ambala" },
      { name: "Tohana" },
      { name: "Jind" },
      { name: "Samalkha" },
      { name: "Kalka" },
      { name: "Kutana" },
      { name: "Murthal" },
      { name: "Rohtak" },
      { name: "Hisar" },
      { name: "Manesar" }
    ]
  },
  {
    id: "himachal-pradesh",
    name: "Himachal Pradesh",
    places: [
      { name: "Baddi" },
      { name: "Barotiwala" },
      { name: "Nalagarh" },
      { name: "Parwanoo" },
      { name: "Chambaghar" },
      { name: "Kala Amb" },
      { name: "Paonta Sahib" },
      { name: "Tahliwal" },
      { name: "Gagret" },
      { name: "Basal" },
      { name: "Pandoga" },
      { name: "Sansarpur Terrace" },
      { name: "Darlaghat" },
      { name: "Manali" },
      { name: "Kullu" },
      { name: "Mandi" },
      { name: "Shimla" },
      { name: "Solan" },
      { name: "Una" },
      { name: "Chail" },
      { name: "Kasauli" },
      { name: "Jibhi" },
      { name: "Narkanda" },
      { name: "Kufri" }
    ]
  },
  {
    id: "jammu-kashmir",
    name: "Jammu & Kashmir",
    places: [
      { name: "Bari Brahmana" },
      { name: "Gangyal" },
      { name: "Srinagar" },
      { name: "Anantnag" },
      { name: "Bandipora" },
      { name: "Baramulla" },
      { name: "Ganderbal" },
      { name: "Jammu" },
      { name: "Kathua" },
      { name: "Udhampur" }
    ]
  },
  {
    id: "uttarakhand",
    name: "Uttarakhand",
    places: [
      { name: "Almora" },
      { name: "Bageshwar" },
      { name: "Chamoli" },
      { name: "Dehradun", areas: ["IP Park"] },
      { name: "Haridwar" },
      { name: "Nainital" },
      { name: "Rudraprayag" },
      { name: "Uttarkashi" },
      { name: "Pantnagar" },
      { name: "Rudrapur" },
      { name: "Selaqui" },
      { name: "Sitarganj", areas: ["ESIPL", "IIE Sitarganj Phase 2"] },
      { name: "Kashipur" },
      { name: "Bhimtal" },
      { name: "Kotdwar" }
    ]
  }
];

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
  const locationByName = new Map(LOCATIONS.map((loc) => [loc.cityLabel.toLowerCase(), loc]));

  return (
    <div className="site-root">
      <SeoHead title={title} description={description} pathname={pathname} rawTitle />
      <JsonLd id="rab-jsonld-locations-index" data={{ "@context": "https://schema.org", "@graph": graph }} />
      <SiteHeader />
      <main className="seo-page-main">
        <div className="container seo-page-inner seo-page-inner--wide">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Service areas", to: "/locations" }]} />
          <header className="locations-hub-hero">
            <p className="seo-hero-eyebrow">RAB INDIA · SERVICE LOCATIONS</p>
            <h1>Our service locations across North India</h1>
            <p className="seo-hero-lead">
              Browse the cities and industrial areas listed across our service network. Select a city
              with an available location page for more information, or contact our team to discuss
              requirements at your site.
            </p>
            <div className="locations-hub-highlights" aria-label="States and regions">
              {REGIONS.map((region) => <a key={region.id} href={`#${region.id}`}>{region.name}</a>)}
            </div>
          </header>

          <section className="locations-hub-intro" aria-label="Primary service locations">
            <div>
              <h2>Primary service locations</h2>
              <p>These are the primary cities confirmed for RAB INDIA's service coverage.</p>
            </div>
            <a className="button button-primary" href="tel:+917814421210">Discuss your project</a>
          </section>

          <section className="locations-primary-grid" aria-label="Primary locations">
            {Array.from(PRIMARY).map((name) => {
              const loc = locationByName.get(name.toLowerCase());
              return (
                <article className="locations-primary-card" key={name}>
                  <span className="locations-primary-tag">PRIMARY LOCATION</span>
                  <h3>{name}</h3>
                  {loc ? <Link to={`/locations/${loc.slug}`}>View location details <span aria-hidden="true">→</span></Link> : <span className="locations-no-page">Contact us for project details</span>}
                </article>
              );
            })}
          </section>

          <div className="locations-hub-regions">
            {REGIONS.map((region) => (
              <section className="locations-region locations-state-section" id={region.id} key={region.id}>
                <div className="locations-region-heading">
                  <div>
                    <p className="locations-region-kicker">SERVICE STATE / REGION</p>
                    <h2>{region.name}</h2>
                    <p>Listed cities and industrial areas</p>
                  </div>
                  <span className="locations-region-count">{region.places.length} {region.places.length === 1 ? "location" : "locations"}</span>
                </div>
                <div className="locations-directory-grid">
                  {region.places.map((place) => {
                    const loc = locationByName.get(place.name.toLowerCase());
                    const isPrimary = PRIMARY.has(place.name);
                    return (
                      <article className={`locations-directory-card${isPrimary ? " is-primary" : ""}`} key={place.name}>
                        <div className="locations-directory-title">
                          <h3>{place.name}</h3>
                          {isPrimary && <span>Primary</span>}
                        </div>
                        {place.areas?.length > 0 && (
                          <div className="locations-industrial-areas">
                            <span>Industrial areas / sectors</span>
                            <p>{place.areas.join(" · ")}</p>
                          </div>
                        )}
                        {loc && <Link className="locations-directory-link" to={`/locations/${loc.slug}`}>View city details <span aria-hidden="true">→</span></Link>}
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <section className="locations-hub-contact">
            <div>
              <p className="locations-region-kicker">PLAN A PROJECT WITH RAB INDIA</p>
              <h2>Need to discuss a site outside these listed areas?</h2>
              <p>Share your city, facility type, and system requirements. Our team can review the scope and confirm support availability.</p>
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
