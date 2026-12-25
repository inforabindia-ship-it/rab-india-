import { useEffect, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import SeoHead from "./seo/SeoHead";
import JsonLd from "./seo/JsonLd";
import SiteHeader from "./components/SiteHeader";
import Breadcrumbs from "./components/Breadcrumbs";
import { productDetails } from "./productDetails";
import { SITE_ORIGIN } from "./seo/site";
import { breadcrumbListNode, webPageNode, coreEntityGraph } from "./seo/schemaBuilders";

export default function ProductDetail() {
  const { productId } = useParams();
  const detail = productId ? productDetails[productId] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  const metaDescription = useMemo(() => {
    if (!detail?.intro) return "";
    const t = detail.intro.trim();
    return t.length > 158 ? `${t.slice(0, 157)}…` : t;
  }, [detail]);

  if (!detail) {
    return <Navigate to="/" replace />;
  }

  const pathname = `/product/${productId}`;
  const pageUrl = `${SITE_ORIGIN}${pathname}`;
  const metaTitle = `${detail.title} — Solutions | RAB INDIA`;

  const graph = [
    ...coreEntityGraph(),
    webPageNode({
      pathname,
      name: metaTitle,
      description: metaDescription
    }),
    breadcrumbListNode([
      { name: "Home", url: `${SITE_ORIGIN}/` },
      { name: detail.title, url: pageUrl }
    ])
  ];

  return (
    <div className="site-root">
      <SeoHead title={metaTitle} description={metaDescription} pathname={pathname} rawTitle />
      <JsonLd id={`rab-jsonld-product-${productId}`} data={{ "@context": "https://schema.org", "@graph": graph }} />
      <Helmet>
        <link rel="preload" as="image" href={detail.image} fetchPriority="high" />
      </Helmet>
      <SiteHeader />

      <main className="section product-page">
        <div className="container product-page-inner">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: detail.title, to: pathname }
            ]}
          />
          <Link className="product-page-back" to="/">
            ← Back to home
          </Link>

          <h1 className="product-page-title">{detail.title}</h1>
          <p className="product-page-lead">{detail.intro}</p>

          <div className="product-page-hero-media">
            <img
              src={detail.image}
              alt={detail.imageAlt || `${detail.title} — RAB INDIA industrial solution`}
              width={960}
              height={540}
              decoding="async"
              fetchPriority="high"
            />
          </div>

          <section className="product-page-block">
            <h2 className="product-page-h2">Key points</h2>
            <ul className="product-page-list">
              {detail.specs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>

          {detail.featureItems?.length ? (
            <section className="product-page-block">
              <h2 className="product-page-h2">Product Items</h2>
              <div className="product-feature-list">
                {detail.featureItems.map((item) => (
                  <article className="product-feature-row" key={item.label}>
                    <div className="product-feature-copy">
                      <h3 className="product-feature-title">{item.label}</h3>
                      <p className="product-feature-text">{item.text}</p>
                    </div>
                    <div className="product-feature-media">
                      <img
                        src={item.image}
                        alt={item.alt || `${item.label} — ${detail.title}`}
                        width={640}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {detail.sections.map((section) => (
            <section className="product-page-block" key={section.heading}>
              <h2 className="product-page-h2">{section.heading}</h2>
              <ul className="product-page-list">
                {section.items.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
          ))}

          {productId === "cctv" ? (
            <>
              <section className="product-page-block">
                <h2 className="product-page-h2">CCTV systems for business and industrial sites</h2>
                <p>
                  A reliable CCTV system starts with the site, not simply the camera count. RAB INDIA
                  helps businesses plan surveillance for entrances, loading bays, production floors,
                  warehouses, offices, parking areas and perimeter boundaries. Camera positions,
                  lighting conditions, viewing requirements, network capacity and recording needs
                  should be considered together before equipment is selected.
                </p>
                <p>
                  The right design can make day-to-day monitoring easier and provide recorded footage
                  for reviewing incidents. Requirements differ between a small office, a retail
                  premises and a multi-building industrial facility, so the system should be sized
                  around the areas to be monitored and the way the site operates.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Choose the right CCTV camera</h2>
                <ul className="product-page-list">
                  <li><strong>Dome cameras:</strong> commonly used for indoor spaces such as offices, corridors and reception areas.</li>
                  <li><strong>Bullet cameras:</strong> suited to many outdoor viewpoints, boundary lines and building approaches.</li>
                  <li><strong>PTZ cameras:</strong> allow an operator to pan, tilt and zoom to inspect a wider area or a particular point of interest.</li>
                  <li><strong>IP cameras:</strong> transmit video over a network and can be planned as part of a network video recording system.</li>
                  <li><strong>HD analogue cameras:</strong> can be used with compatible DVR-based systems where that architecture fits the site.</li>
                </ul>
                <p>
                  Camera selection should account for the required field of view, mounting height,
                  available light, weather exposure and the level of detail needed at the scene.
                  A site survey helps avoid blind spots and unsuitable camera placement.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Recording, storage and specialist analytics</h2>
                <p>
                  Network video recorders (NVRs) are used with compatible IP cameras, while digital
                  video recorders (DVRs) are used with compatible analogue or HD-over-coax cameras.
                  Recording capacity depends on the number of cameras, resolution, frame rate,
                  recording schedule and required retention period. Storage should be calculated
                  for the actual project rather than selected by guesswork.
                </p>
                <p>
                  Where the application calls for it, CCTV projects can also include automatic
                  number plate recognition (ANPR) at vehicle entry or exit points and people-counting
                  cameras for measuring footfall. These are application-specific features and need
                  suitable camera placement, lighting and configuration.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Brands and project support</h2>
                <p>
                  RAB INDIA supplies CCTV products from brands including Hikvision, CP Plus,
                  Honeywell and Panasonic, subject to project requirements and product availability.
                  The scope can include camera and recorder selection, cabling and network planning,
                  installation, commissioning, user handover and service support.
                </p>
                <p>
                  For an appropriate system recommendation, share the site layout, areas to be
                  covered, indoor and outdoor locations, approximate camera quantity, existing
                  equipment (if any) and the recording retention you require. This information helps
                  establish a practical bill of quantities and system design.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Frequently asked questions about CCTV</h2>
                <h3 className="product-feature-title">What is the difference between an NVR and a DVR?</h3>
                <p>
                  An NVR records video from compatible IP cameras over a network. A DVR records
                  video from compatible analogue or HD-over-coax cameras. The camera type and
                  existing cabling help determine which recorder is suitable.
                </p>
                <h3 className="product-feature-title">How many days of CCTV recording can be stored?</h3>
                <p>
                  Retention depends on storage capacity, camera count, resolution, frame rate,
                  compression and whether recording is continuous or event-based. Storage should
                  be calculated against the required retention period.
                </p>
                <h3 className="product-feature-title">Can CCTV be used at factory gates and warehouses?</h3>
                <p>
                  Yes. Camera positions can be planned for gates, loading and unloading areas,
                  warehouse aisles, perimeter boundaries and other operational viewpoints, subject
                  to site conditions and the required coverage.
                </p>
                <h3 className="product-feature-title">Does RAB INDIA provide CCTV installation and service?</h3>
                <p>
                  RAB INDIA provides CCTV supply, installation and service support. The proposed
                  scope is confirmed after understanding the site, equipment and support
                  requirements.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Explore CCTV services</h2>
                <p>
                  For installation and project support details, visit our{" "}
                  <Link to="/services/cctv-solutions">CCTV solutions and services</Link> page.
                  You can also <Link to={{ pathname: "/", hash: "contact" }}>contact RAB INDIA</Link>{" "}
                  to discuss a new system, expansion or service requirement.
                </p>
              </section>
            </>
          ) : null}

          {productId === "networking" ? (
            <>
              <section className="product-page-block">
                <h2 className="product-page-h2">Network infrastructure for offices and industrial sites</h2>
                <p>
                  A dependable business network connects people, computers, servers, cameras and
                  other devices across an office, campus or industrial facility. RAB INDIA supports
                  network infrastructure planning for workplaces, server rooms, production areas
                  and multi-building sites, with attention to connectivity, security, cable
                  organisation and future expansion.
                </p>
                <p>
                  The design should begin with the number and type of users and devices, the
                  applications they rely on, site distances, available pathways and expected
                  growth. A structured plan helps avoid congestion, unorganised cabling and
                  difficult maintenance as the network expands.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Core networking products and components</h2>
                <h3 className="product-feature-title">Structured cabling</h3>
                <p>
                  Structured cabling provides an organised physical foundation for data and voice
                  connectivity. Cable routes, patch panels, outlets, racks and labelling should be
                  planned together so that moves, additions and fault-finding are easier to manage.
                  Product selection depends on distance, bandwidth needs and the site environment.
                </p>
                <h3 className="product-feature-title">Managed switches</h3>
                <p>
                  Managed switches connect wired devices and provide network controls such as VLAN
                  segmentation, traffic prioritisation and monitoring, depending on the model.
                  Port count, uplink capacity, PoE requirements and management features should be
                  matched to the connected devices and network design.
                </p>
                <h3 className="product-feature-title">Firewall</h3>
                <p>
                  A firewall helps control traffic between networks according to configured
                  security policies. The appropriate appliance and subscription features depend
                  on internet bandwidth, users, applications, remote access needs and the security
                  controls required by the organisation.
                </p>
                <h3 className="product-feature-title">Wireless solutions</h3>
                <p>
                  Business Wi-Fi planning considers coverage, user density, interference, roaming
                  and the applications used in each area. Access point placement and capacity
                  should be based on the building layout and expected concurrent users rather than
                  coverage estimates alone.
                </p>
                <h3 className="product-feature-title">IT racks and enclosures</h3>
                <p>
                  Racks organise switches, patch panels, servers and related equipment. Rack
                  selection should consider equipment depth, usable capacity, ventilation,
                  cable entry, power distribution and access for maintenance.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Networking brands</h2>
                <p>
                  Depending on the product category and project specification, RAB INDIA works
                  with networking brands including D-Link, Molex, CommScope, Norden, Fortinet,
                  Cisco, Check Point, Sophos, SonicWall, HPE Aruba, Netgear, Grandstream and
                  MikroTik. The final make and model are selected against technical requirements,
                  compatibility and availability.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Networking design, supply and support</h2>
                <p>
                  A project may include requirement assessment, network layout and product
                  selection, structured cabling, rack and switch installation, wireless
                  deployment, firewall configuration, testing, documentation and handover.
                  The exact scope is confirmed after reviewing the site and the customer's
                  operational and security requirements.
                </p>
                <p>
                  To help us understand your requirement, share the site or floor layout, number
                  of users, approximate device count, internet bandwidth, wireless coverage
                  areas, existing equipment and any planned expansion. This helps establish a
                  suitable bill of quantities and implementation approach.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Frequently asked networking questions</h2>
                <h3 className="product-feature-title">What is the difference between a managed and unmanaged switch?</h3>
                <p>
                  An unmanaged switch provides basic device connectivity with little configuration.
                  A managed switch offers additional controls and visibility, such as VLANs,
                  monitoring and traffic management, depending on the model.
                </p>
                <h3 className="product-feature-title">Do I need a firewall for my office network?</h3>
                <p>
                  A firewall is commonly used to control traffic between a business network and
                  external networks. The right solution depends on the organisation's users,
                  applications, connectivity and security policy.
                </p>
                <h3 className="product-feature-title">How many Wi-Fi access points does a building need?</h3>
                <p>
                  The number depends on floor area, walls and construction, interference, user
                  density and the applications in use. A coverage and capacity assessment is
                  more reliable than choosing access points from area alone.
                </p>
                <h3 className="product-feature-title">Can existing network infrastructure be upgraded?</h3>
                <p>
                  Often, existing cabling and equipment can be assessed for reuse. Compatibility,
                  condition, available capacity and the required performance should be checked
                  before deciding what to retain or replace.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Discuss your networking requirement</h2>
                <p>
                  Contact RAB INDIA to discuss structured cabling, managed switches, firewall,
                  wireless networking or IT rack requirements. Our team can review the project
                  scope and help plan an appropriate solution.
                </p>
              </section>
            </>
          ) : null}

          <div className="product-page-actions">
            <Link to={{ pathname: "/", hash: "contact" }} className="button button-primary">
              Request a quote
            </Link>
            <Link to="/" className="button button-secondary">
              All solutions
            </Link>
          </div>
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
