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

const REGIONS = [
  {
      id: "chandigarh",
      name: "Chandigarh / Tricity",
      places: [
        { name: "Chandigarh", areas: ["Industrial Area Phase 1", "Industrial Area Phase 2", "Industrial Area Phase 3"] }
      ]
    },
  {
      id: "haryana",
      name: "Haryana",
      places: [
        { name: "Ambala" },
        { name: "Bahadurgarh", areas: ["Sectors 16, 17 and 4B"] },
        { name: "Barhi", areas: ["Phases 1–3"] },
        { name: "Barwala", areas: ["Phases 1–2"] },
        { name: "Dharuera" },
        { name: "Faridabad", areas: ["Sector 31", "Sector 59"] },
        { name: "Gurugram", areas: ["Udyog Vihar — Phases 1–6"] },
        { name: "Hisar" },
        { name: "Jind" },
        { name: "Kalka" },
        { name: "Karnal", areas: ["Sector 3", "Sector 3A", "Sector 3 Extension", "Sector 37"] },
        { name: "Kundli", areas: ["Phases 1–5", "EPIP", "Sector 56", "Sector 57"] },
        { name: "Kutana" },
        { name: "Manakpur", areas: ["Phases 1–2"] },
        { name: "Manesar" },
        { name: "Murthal" },
        { name: "Narnaul" },
        { name: "Panchkula", areas: ["Industrial Area Phase 1", "Industrial Area Phase 2"] },
        { name: "Panipat" },
        { name: "Rai", areas: ["Phases 1–2"] },
        { name: "Rohtak" },
        { name: "Saha", areas: ["Growth Centre Saha"] },
        { name: "Samalkha" },
        { name: "Sirsa", areas: ["IIDC Sirsa"] },
        { name: "Sonepat" },
        { name: "Tohana" },
        { name: "Yamunanagar", areas: ["Phases 1–2"] }
      ]
    },
  {
      id: "himachal-pradesh",
      name: "Himachal Pradesh",
      places: [
        { name: "Baddi" },
        { name: "Barotiwala" },
        { name: "Basal" },
        { name: "Chail" },
        { name: "Chambaghar" },
        { name: "Darlaghat" },
        { name: "Gagret" },
        { name: "Jibhi" },
        { name: "Kala Amb" },
        { name: "Kasauli" },
        { name: "Kufri" },
        { name: "Kullu" },
        { name: "Manali" },
        { name: "Mandi" },
        { name: "Nalagarh" },
        { name: "Narkanda" },
        { name: "Pandoga" },
        { name: "Parwanoo" },
        { name: "Ponta Sahib" },
        { name: "Sansarpur Terrace" },
        { name: "Shimla" },
        { name: "Solan" },
        { name: "Tahliwal" },
        { name: "Una" }
      ]
    },
  {
      id: "jammu-kashmir",
      name: "Jammu & Kashmir",
      places: [
        { name: "Anantnag" },
        { name: "Bandipora" },
        { name: "Baramulla" },
        { name: "Bari Brahmana" },
        { name: "Ganderbal" },
        { name: "Gangyal" },
        { name: "Jammu" },
        { name: "Kathua" },
        { name: "Srinagar" },
        { name: "Udhampur" }
      ]
    },
  {
      id: "punjab",
      name: "Punjab",
      places: [
        { name: "Amritsar", areas: ["Focal Point Old", "Focal Point Extension", "Focal Point New", "Chheharta", "Model Industrial Park (Vallah Road)"] },
        { name: "Barnala" },
        { name: "Bathinda" },
        { name: "Dera Bassi" },
        { name: "Faridkot" },
        { name: "Fazilka" },
        { name: "Gurdaspur" },
        { name: "Hoshiarpur" },
        { name: "Jalandhar", areas: ["Industrial Focal Point", "Leather Complex", "Industrial Area", "Sports & Surgical Goods Complex", "Industrial Estate"] },
        { name: "Ludhiana", areas: ["Industrial Area A", "Industrial Area B", "Industrial Estate", "Industrial Focal Point — Phases I–VIII"] },
        { name: "Mandi Gobindgarh" },
        { name: "Mansa" },
        { name: "Mohali", areas: ["Phase 7", "Phase 8", "Phase 8A", "Phase 8B", "Phase 9", "Sector 66", "Sector 67", "Sector 82", "Sector 83", "JLPL Industrial Area", "Sector 101", "IT City corridor"] },
        { name: "New Chandigarh" },
        { name: "Pathankot" },
        { name: "Patiala" },
        { name: "Roper" },
        { name: "Sangrur" },
        { name: "Zirakpur" }
      ]
    },
  {
      id: "uttarakhand",
      name: "Uttarakhand",
      places: [
        { name: "Almora" },
        { name: "Bageshwar" },
        { name: "Bhimtal" },
        { name: "Chamoli" },
        { name: "Dehradun", areas: ["IP Park"] },
        { name: "Haridwar" },
        { name: "Kashipur" },
        { name: "Kotdwar" },
        { name: "Nainital" },
        { name: "Pantnagar" },
        { name: "Rudrapryag" },
        { name: "Rudrapur" },
        { name: "Selaqui" },
        { name: "Sitarganj", areas: ["ESIPL", "IIE Sitarganj Phase 2"] },
        { name: "Uttaarkashi" }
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
                    return (
                      <article className="locations-directory-card" key={place.name}>
                        <div className="locations-directory-title">
                          <h3>{place.name}</h3>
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
