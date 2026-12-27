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

          {productId === "access" ? (
            <>
              <section className="product-page-block">
                <h2 className="product-page-h2">Access control and workforce management for business sites</h2>
                <p>
                  Access control and time-attendance systems help organisations manage entry to
                  workplaces, record attendance and apply different permissions across departments
                  or facilities. RAB INDIA supports requirements for offices, factories, campuses,
                  hotels and other commercial environments, with product selection based on the
                  site's entry points, workforce, visitor flow and operating procedures.
                </p>
                <p>
                  A practical design considers who needs access, which doors or gates need control,
                  how visitors are handled, what records administrators need and how the system
                  should behave during power or network interruptions. The devices, software and
                  access rules should be selected as one coordinated system.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Biometric attendance and access control</h2>
                <h3 className="product-feature-title">Time and attendance machines</h3>
                <p>
                  Fingerprint, face-recognition and card-based terminals can record employee
                  attendance at designated locations. Device selection should consider workforce
                  size, shift patterns, operating conditions, connectivity and the attendance
                  reports required by HR and administration teams.
                </p>
                <h3 className="product-feature-title">Door access control</h3>
                <p>
                  Access readers can use cards, PINs or biometric credentials to manage entry to
                  selected rooms and restricted areas. Controllers, readers, door hardware and
                  software are planned according to the number of doors, user groups, access
                  schedules and required event records.
                </p>
                <h3 className="product-feature-title">Turnstiles and boom barriers</h3>
                <p>
                  Tripod turnstiles and other pedestrian gates can help regulate staff or visitor
                  movement at controlled entrances. Boom barriers manage vehicle entry and exit
                  at parking areas, campuses and industrial gates. They may be paired with
                  authorised credentials or guard-operated procedures where the project requires.
                </p>
                <h3 className="product-feature-title">Security screening and patrol systems</h3>
                <p>
                  Walk-through and handheld metal detectors and baggage scanners support screening
                  procedures at selected entrances. Guard patrol systems use checkpoints and
                  patrol records to help supervisors review whether assigned rounds have been
                  completed. Equipment and operating procedures should be selected for the
                  expected visitor or staff flow.
                </p>
                <h3 className="product-feature-title">Hotel locks and related access products</h3>
                <p>
                  Electronic hotel locks can support controlled guest-room access and front-desk
                  workflows. RFID readers and tags, safe locks and sliding gate motors address
                  other access-related requirements and should be specified according to the
                  intended application and compatible system components.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Brands and product selection</h2>
                <p>
                  RAB INDIA works with brands including eSSL, Realtime, Mantra, Secureye, Hikvision
                  and ZKTeco across relevant biometric, attendance and access-control categories.
                  The available make and model depend on the product type, project specification
                  and current availability. Device compatibility, software requirements and
                  integration needs should be checked before finalising the selection.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Planning and implementation</h2>
                <p>
                  A project may include a review of entry points, user and visitor categories,
                  device selection, controller and cabling requirements, installation,
                  configuration, testing, administrator orientation and handover. Integration
                  with CCTV, attendance software or other systems can be considered where
                  supported by the selected products and agreed project scope.
                </p>
                <p>
                  To help scope a requirement, share the number of employees and shifts, number
                  of doors or gates, expected visitor and vehicle movement, preferred credential
                  type, existing devices and any reporting or integration needs. This helps
                  establish a practical equipment list and deployment plan.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Frequently asked questions about access control</h2>
                <h3 className="product-feature-title">What is the difference between attendance and access control?</h3>
                <p>
                  Attendance systems record employee clock-in and clock-out activity. Access
                  control systems determine whether a person is permitted to enter a particular
                  door or area. Some platforms support both functions, depending on the devices
                  and software selected.
                </p>
                <h3 className="product-feature-title">Can biometric access control be used for multiple doors?</h3>
                <p>
                  Yes. Multi-door systems can be designed with suitable controllers, readers and
                  management software. The architecture depends on door count, site layout,
                  connectivity and the required access rules.
                </p>
                <h3 className="product-feature-title">Can boom barriers and turnstiles be connected to access credentials?</h3>
                <p>
                  They can be integrated with compatible access systems where supported by the
                  equipment and project design. The entry workflow, safety provisions and manual
                  override process should also be considered.
                </p>
                <h3 className="product-feature-title">Can an access control system work with CCTV?</h3>
                <p>
                  Some systems can be integrated so that access events can be associated with
                  relevant camera views. Compatibility between the selected access platform,
                  recorder and software should be confirmed during planning.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Discuss your access control requirement</h2>
                <p>
                  Contact RAB INDIA to discuss biometric attendance, door access, turnstiles,
                  boom barriers, security screening or hotel locks. Our team can review your
                  site requirements and help identify suitable products and implementation scope.
                </p>
              </section>
            </>
          ) : null}

          {productId === "weighing" ? (
            <>
              <section className="product-page-block">
                <h2 className="product-page-h2">Industrial weighing systems for production and dispatch</h2>
                <p>
                  Accurate weighing supports material receipt, production, packing, quality
                  checks, inventory and dispatch. RAB INDIA supplies industrial and commercial
                  weighing equipment for factories, warehouses, laboratories and other business
                  operations. The suitable scale depends on the material being weighed, load range,
                  required readability, operating environment and how the weight data will be used.
                </p>
                <p>
                  Before selecting a scale, it is important to understand the minimum and maximum
                  loads, weighing frequency, platform or pan size, accuracy requirements, available
                  space and whether the equipment needs to connect with a printer, computer or
                  production system. Matching the equipment to the task helps make weighing
                  practical and repeatable.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Types of weighing scales</h2>
                <h3 className="product-feature-title">Industrial platform and tabletop scales</h3>
                <p>
                  Platform scales are used for cartons, raw materials, components and other
                  heavier loads, while tabletop scales suit smaller items and workbench
                  applications. Capacity, platform dimensions, construction and readability
                  should be selected for the actual load and working conditions.
                </p>
                <h3 className="product-feature-title">Analytical weighing balances</h3>
                <p>
                  Analytical balances are intended for applications that require fine readability
                  and controlled weighing practices, such as laboratory and quality-control work.
                  The installation surface, environment, calibration requirements and operating
                  procedure all influence weighing performance.
                </p>
                <h3 className="product-feature-title">Scales with printer and label output</h3>
                <p>
                  Printer-enabled weighing systems can produce weight slips or labels for
                  identification, packing and record keeping. Printer type, label format,
                  connectivity and software compatibility should be confirmed against the
                  customer's workflow.
                </p>
                <h3 className="product-feature-title">Batch and piece-counting scales</h3>
                <p>
                  Batch weighing can support controlled quantity or weight-based processes where
                  the selected model provides the required functions. Piece-counting scales use
                  a known sample weight to estimate the quantity of similar parts; accurate
                  results depend on consistent sample selection and the scale's specified
                  counting resolution.
                </p>
                <h3 className="product-feature-title">Micro and precision weighing scales</h3>
                <p>
                  Higher-resolution weighing equipment is used where small mass differences matter.
                  These instruments need suitable environmental conditions, careful handling and
                  appropriate calibration and verification practices.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Weighing scale brands</h2>
                <p>
                  RAB INDIA works with weighing equipment brands including Eagle, Essae, Leo, CAS
                  and Phoenix. Product availability and suitable models vary by category and
                  specification. Capacity, readability, platform size, display, power arrangement,
                  connectivity and service requirements should be reviewed before finalising a
                  model.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Selection, installation and service support</h2>
                <p>
                  The project scope may include understanding the weighing application, selecting
                  a suitable model, installation or commissioning, user guidance and service
                  support. Where required, printer or data connectivity can be reviewed as part
                  of the system specification. Calibration and verification arrangements should
                  be agreed according to the instrument, application and applicable requirements.
                </p>
                <p>
                  To help identify suitable equipment, share the material being weighed, minimum
                  and maximum load, required readability, platform or pan dimensions, daily usage,
                  operating environment and any printer, batch, counting or software interface
                  requirement. This information helps narrow the options and prepare an
                  appropriate quotation.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Frequently asked questions about weighing scales</h2>
                <h3 className="product-feature-title">How do I choose the capacity of an industrial weighing scale?</h3>
                <p>
                  Choose a capacity that safely covers the heaviest expected load while retaining
                  the readability needed for the task. Platform size, load distribution and the
                  operating environment should also be considered.
                </p>
                <h3 className="product-feature-title">What is the difference between capacity and readability?</h3>
                <p>
                  Capacity is the maximum load the instrument is designed to weigh. Readability
                  is the smallest displayed increment. The required values depend on the
                  application and should be checked in the manufacturer's specifications.
                </p>
                <h3 className="product-feature-title">Can a weighing scale print weight slips or labels?</h3>
                <p>
                  Some models support compatible printers or integrated printing. Confirm the
                  required slip or label format, interface and software compatibility when
                  selecting the equipment.
                </p>
                <h3 className="product-feature-title">Do weighing scales require calibration?</h3>
                <p>
                  Weighing instruments should be checked and maintained in line with the
                  manufacturer's guidance, the application and applicable legal or quality
                  requirements. The appropriate calibration or verification process depends
                  on the instrument and its use.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Discuss your weighing requirement</h2>
                <p>
                  Contact RAB INDIA with your load range, application and accuracy requirements.
                  Our team can help review suitable industrial, analytical, printing, batch and
                  counting scale options for your operation.
                </p>
              </section>
            </>
          ) : null}

          {productId === "telecom" ? (
            <>
              <section className="product-page-block">
                <h2 className="product-page-h2">Business telephone and communication systems</h2>
                <p>
                  Business communication systems help teams manage incoming and outgoing calls,
                  connect departments through extensions and direct callers to the right person.
                  RAB INDIA supplies telecom and intercom equipment for offices, factories,
                  institutions, hotels and multi-site organisations. The appropriate system
                  depends on the number of users, call traffic, locations, existing telephone
                  lines, network readiness and the features required by the organisation.
                </p>
                <p>
                  A well-planned telephone system should account for current extension needs as
                  well as future additions. Reception and operator requirements, department
                  calling, external line capacity, remote users and integration with existing
                  infrastructure should be considered before selecting a PBX platform.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Types of PBX and office communication systems</h2>
                <h3 className="product-feature-title">EPABX and digital PBX</h3>
                <p>
                  EPABX and digital PBX systems manage internal extensions and shared external
                  telephone lines. They can suit offices and facilities that need desk-phone
                  communication, call transfers and centralised call handling. Capacity,
                  extension types, line interfaces and required features should be checked
                  against the existing telecom setup.
                </p>
                <h3 className="product-feature-title">IP-PBX systems</h3>
                <p>
                  An IP-PBX uses an IP network to manage telephone extensions and calls. Depending
                  on the platform, it can support IP phones, softphones, remote extensions and
                  links between locations. Network quality, power backup, bandwidth, security
                  and compatibility with service-provider connections should be reviewed during
                  planning.
                </p>
                <h3 className="product-feature-title">IP phones and digital telephones</h3>
                <p>
                  Desk phones provide users with access to the features supported by the selected
                  PBX. IP phones connect over a data network, while digital phones are designed
                  for compatible digital PBX extensions. Phone selection should consider user
                  roles, display and key requirements, headset support, PoE or power needs and
                  platform compatibility.
                </p>
                <h3 className="product-feature-title">Intercom and internal communication</h3>
                <p>
                  Intercom systems support communication between reception, security desks,
                  departments and operational areas. The solution may use compatible telephone
                  extensions or dedicated intercom equipment depending on the site layout,
                  call points and communication workflow.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Telecom brands and platform selection</h2>
                <p>
                  RAB INDIA works with telecom brands including Matrix, Telesoft and Grandstream.
                  The suitable platform and device range depend on extension capacity, call
                  requirements, available interfaces, network infrastructure and compatibility
                  with the customer's existing equipment. Specific features and capacities should
                  be confirmed against the selected model and manufacturer documentation.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Planning, installation and support</h2>
                <p>
                  A telecom project may include reviewing user and extension requirements,
                  selecting the PBX and phones, checking telephone lines and network readiness,
                  planning cabling, installation, configuration, call testing, user orientation
                  and handover. Expansion or replacement projects can also begin with an
                  assessment of existing equipment and wiring.
                </p>
                <p>
                  To help scope your requirement, share the number of users and extensions,
                  number of offices or locations, expected external call traffic, existing
                  telephone lines, preferred phone types, network availability and any
                  requirements for reception, call routing or remote extensions. This helps
                  establish a suitable system configuration and quotation.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Frequently asked questions about PBX systems</h2>
                <h3 className="product-feature-title">What is the difference between EPABX and IP-PBX?</h3>
                <p>
                  Traditional EPABX and digital PBX platforms manage extensions using their
                  supported telephone interfaces. An IP-PBX uses IP networking for compatible
                  extensions and call handling. The right choice depends on the site's
                  infrastructure, capacity and communication requirements.
                </p>
                <h3 className="product-feature-title">Can an IP-PBX connect multiple offices?</h3>
                <p>
                  Some IP-PBX platforms can connect extensions across locations using suitable
                  network links or supported service configurations. Network security, call
                  quality and compatibility need to be assessed for each deployment.
                </p>
                <h3 className="product-feature-title">Can existing analogue phones or lines be retained?</h3>
                <p>
                  This depends on the selected PBX and the interfaces it supports. Existing
                  lines and phones should be checked for compatibility before planning a
                  migration or expansion.
                </p>
                <h3 className="product-feature-title">How many extensions do we need?</h3>
                <p>
                  Extension capacity should cover current users and foreseeable growth, along
                  with reception, shared phones and operational areas. External call capacity
                  is a separate requirement and should be planned from expected call traffic.
                </p>
              </section>

              <section className="product-page-block">
                <h2 className="product-page-h2">Discuss your telecom requirement</h2>
                <p>
                  Contact RAB INDIA to discuss EPABX, digital PBX, IP-PBX, IP phones or intercom
                  requirements. Share your user count and existing setup so that the system can
                  be assessed against your communication needs.
                </p>
              </section>
            </>
          ) : null}

          {productId === "conference" ? (
            <>
              <section className="product-page-block">
                <h2 className="product-page-h2">Audio visual collaboration for meeting and training spaces</h2>
                <p>Conference-room technology should make it easy for people in the room and remote participants to see, hear and contribute. RAB INDIA supports AV requirements for huddle rooms, meeting rooms, boardrooms, training rooms, lecture spaces and auditoriums. The right combination of camera, display, microphone, loudspeaker and control equipment depends on room dimensions, seating layout, lighting, acoustics and the way the space is used.</p>
                <p>A coordinated design considers camera sightlines, display viewing distance, microphone coverage, loudspeaker placement, power, structured cabling and network readiness together. This helps avoid disconnected equipment and makes everyday meetings easier for presenters and participants.</p>
              </section>
              <section className="product-page-block">
                <h2 className="product-page-h2">Conference room products and equipment</h2>
                <h3 className="product-feature-title">PTZ and all-in-one conference cameras</h3>
                <p>Conference cameras provide video for hybrid meetings, presentations and distance collaboration. PTZ cameras allow pan, tilt and zoom control to frame participants across a room, while all-in-one video bars combine a camera, microphones and speakers in a compact unit for suitable smaller spaces. Selection should consider room size, seating distance, field of view, resolution, speaker tracking features and compatibility with the meeting platform and connected display.</p>
                <h3 className="product-feature-title">Interactive panels and displays</h3>
                <p>Interactive flat panels support touch-based presentation, annotation, whiteboarding and collaborative review. Screen size, resolution, touch capability, anti-glare performance, connectivity and mounting arrangement should be selected for the room and expected number of participants. Wall-mounted and mobile-trolley installations have different requirements for structure, power and data access.</p>
                <h3 className="product-feature-title">Digital podiums</h3>
                <p>Digital podiums bring presentation controls and AV connections together at the speaker position. Depending on the configuration, a podium may include a display, gooseneck microphone, confidence monitor, connectivity panel and controls for the room's presentation equipment. Fixed and mobile podiums should be planned around stage layout, presenter movement, cable routing and the equipment that needs to connect.</p>
                <h3 className="product-feature-title">Conference room audio systems</h3>
                <p>Clear speech is essential for both in-room and remote participants. Audio systems may use table microphones, ceiling microphones, speakerphones, loudspeakers, amplifiers and digital signal processing (DSP), depending on room size and meeting format. Microphone pickup, acoustic conditions, loudspeaker coverage, echo cancellation and feedback control should be considered as part of the overall room design.</p>
              </section>
              <section className="product-page-block">
                <h2 className="product-page-h2">Conference room solution brands</h2>
                <p>RAB INDIA works with conference and collaboration brands including Logitech, People Link and Polycom. The appropriate product and configuration depend on room size, platform compatibility, connectivity, required features, project specification and product availability. Specific model capabilities should be confirmed against the manufacturer's current documentation.</p>
              </section>
              <section className="product-page-block">
                <h2 className="product-page-h2">Design, installation and commissioning</h2>
                <p>A conference-room project may include a site review, room and seating assessment, equipment selection, display and camera positioning, microphone and loudspeaker planning, cable containment, mounting, configuration, integration, testing, commissioning and user orientation. Where required, the AV system can be coordinated with the room's network, power and furniture layouts.</p>
                <p>To help scope a requirement, share the room dimensions, seating capacity, floor plan or photographs, preferred meeting platform, display size expectations, presentation needs and whether the room is used for hybrid meetings, training or lectures. Existing equipment and any requirement for multiple rooms should also be identified before finalising the equipment list.</p>
              </section>
              <section className="product-page-block">
                <h2 className="product-page-h2">Frequently asked questions about conference room solutions</h2>
                <h3 className="product-feature-title">What equipment is required for a hybrid meeting room?</h3>
                <p>A typical room may need a camera, display, microphones, loudspeakers and a compatible meeting computer or appliance. The exact setup depends on room size, seating arrangement, meeting platform and the way participants share content.</p>
                <h3 className="product-feature-title">What is the difference between a PTZ camera and a video bar?</h3>
                <p>A PTZ camera can be remotely panned, tilted and zoomed to frame different parts of a room. A video bar generally combines a fixed or digitally controlled camera with microphones and speakers in one device. The choice depends on room size, seating and required camera coverage.</p>
                <h3 className="product-feature-title">How do I choose the right interactive panel size?</h3>
                <p>Panel size should be based on the farthest viewing distance, room layout, content type and number of participants. A room assessment helps determine whether one display is sufficient and where it should be mounted.</p>
                <h3 className="product-feature-title">Can existing conference room equipment be upgraded?</h3>
                <p>Existing displays, cameras, microphones, speakers and cabling can be assessed for reuse. Compatibility, condition, performance and integration requirements should be checked before deciding which components to retain or replace.</p>
              </section>
              <section className="product-page-block">
                <h2 className="product-page-h2">Discuss your conference room requirement</h2>
                <p>Contact RAB INDIA to discuss PTZ conference cameras, interactive panels, digital podiums and conference room audio. Share your room layout and collaboration needs so the equipment and implementation scope can be planned around the way your team meets.</p>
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
