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
