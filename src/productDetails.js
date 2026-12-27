/**
 * Short copy + visuals for full-page product routes.
 */

import cctvProduct from "./assets/cctv-product.png";
import cctvImage from "./assets/cctv.png";
import networkingImage from "./assets/networking.png";
import networkFirewall from "./assets/network-firewall.png";
import networkItRacks from "./assets/network-it-racks.png";
import networkManagedSwitching from "./assets/network-managed-switching.png";
import networkStructuredCabling from "./assets/network-structured-cabling.png";
import networkWireless from "./assets/network-wireless.png";
import telecomProduct from "./assets/telecom-product.png";
import accessProduct from "./assets/access-product.png";
import accessTimeAttendance from "./assets/access-time-attendance.png";
import accessSpecAccessControl from "./assets/access-spec-access-control.png";
import accessSpecBoomBarrier from "./assets/access-spec-boom-barrier.png";
import accessSpecTripodTurnstile from "./assets/access-spec-tripod-turnstile.png";
import accessSpecDfmd from "./assets/access-spec-dfmd.png";
import accessSpecBaggageScanner from "./assets/access-spec-baggage-scanner.png";
import accessSpecGuardPatrol from "./assets/access-spec-guard-patrol.png";
import accessSpecHotelLocks from "./assets/access-spec-hotel-locks.png";
import accessSpecApplication from "./assets/access-spec-application.png";
import conferenceProduct from "./assets/conference-product.png";
import conferenceSpecCameras from "./assets/conference-spec-cameras.png";
import conferenceSpecInteractivePanels from "./assets/conference-spec-interactive-panels.png";
import conferenceSpecDigitalPodium from "./assets/conference-spec-digital-podium.png";
import conferenceSpecAudio from "./assets/conference-spec-audio.png";
import weighingProduct from "./assets/weighing-product.png";
import weighingSpecAnalytical from "./assets/weighing-spec-analytical.png";
import weighingSpecPlatformTabletop from "./assets/weighing-spec-platform-tabletop.png";
import weighingSpecLabelPrinting from "./assets/weighing-spec-label-printing.png";
import weighingSpecPallet from "./assets/weighing-spec-pallet.png";
import weighingSpecPieceCounting from "./assets/weighing-spec-piece-counting.png";
import weighingSpecLoadCell from "./assets/weighing-spec-load-cell.png";
import doorProduct from "./assets/door-product.png";
import fireSafetyBanner from "./assets/fire-safety-banner.png";
import fireSpecAlarmPanel from "./assets/fire-spec-alarm-panel.png";
import fireSpecDetectors from "./assets/fire-spec-detectors.png";
import fireSpecMcp from "./assets/fire-spec-mcp.png";
import fireSpecHooters from "./assets/fire-spec-hooters.png";
import specAnpr from "./assets/spec-anpr.png";
import specDvr from "./assets/spec-dvr.png";
import specPeopleCounting from "./assets/spec-people-counting.png";
import specNvr from "./assets/spec-nvr.png";
import telecomDigitalPbx from "./assets/telecom-digital-pbx.png";
import telecomIpPbxSmall from "./assets/telecom-ip-pbx-small.png";
import telecomIpPbxLarge from "./assets/telecom-ip-pbx-large.png";
import telecomIpPhones from "./assets/telecom-ip-phones.png";

export const productDetails = {
  cctv: {
    title: "CCTV Surveillance",
    intro:
      "Complete CCTV solutions for offices, factories, warehouses, and gate areas with recording and smart analytics support.",
    image: cctvProduct,
    imageAlt: "CCTV surveillance overview",
    specs: ["IP / HD cameras", "NVR and DVR recording", "ANPR and people counting"],
    featureItems: [
      {
        label: "Camera Types",
        image: cctvImage,
        alt: "Different types of CCTV cameras",
        text:
          "We provide dome, bullet, PTZ, and network cameras for indoor and outdoor monitoring."
      },
      {
        label: "NVR",
        image: specNvr,
        alt: "Network video recorder with analytics",
        text:
          "NVR is used for IP camera recording, playback, live view, storage, and remote access."
      },
      {
        label: "DVR",
        image: specDvr,
        alt: "Digital video recorder system",
        text:
          "DVR is suitable for analog or hybrid CCTV setups and gives reliable recording with easy playback."
      },
      {
        label: "ANPR Cameras",
        image: specAnpr,
        alt: "Automatic number plate recognition at a gate",
        text:
          "ANPR cameras capture number plates at entry and exit points for vehicle tracking and gate logs."
      },
      {
        label: "People Counting",
        image: specPeopleCounting,
        alt: "People counting analytics at an entrance",
        imagePosition: "center 72%",
        text:
          "People counting tracks entry and exit movement, occupancy, and footfall trends for better planning."
      }
    ],
    sections: []
  },
  networking: {
    title: "Industrial Networking",
    intro:
      "Reliable network infrastructure for offices, server rooms, plant areas, and connected operations with clean design, security, and future-ready expansion.",
    image: networkingImage,
    imageAlt: "Industrial networking infrastructure",
    specs: [
      "Structured cabling for organized connectivity",
      "Managed switching for controlled traffic flow",
      "Firewall and wireless solutions for secure access",
      "IT racks and enclosures for neat infrastructure layout"
    ],
    featureItems: [
      {
        label: "Structured Cabling",
        image: networkStructuredCabling,
        alt: "Structured cabling and patch panel installation",
        text:
          "Structured cabling creates a clean and scalable backbone for data, voice, and device connectivity across offices and industrial sites."
      },
      {
        label: "Firewall",
        image: networkFirewall,
        alt: "Network firewall protection",
        text:
          "Firewall solutions help protect business networks with traffic control, policy enforcement, and safer access between internal and external systems."
      },
      {
        label: "Managed Switching",
        image: networkManagedSwitching,
        alt: "Managed network switch infrastructure",
        text:
          "Managed switches improve visibility, network control, and performance by supporting organized traffic handling for multiple users and devices."
      },
      {
        label: "IT Rack & Enclosures",
        image: networkItRacks,
        alt: "IT racks and server enclosures",
        text:
          "IT racks and enclosures keep patch panels, switches, and servers arranged properly for airflow, cable management, and easier maintenance."
      },
      {
        label: "Wireless Solution",
        image: networkWireless,
        alt: "Industrial wireless networking solution",
        text:
          "Wireless solutions extend secure connectivity to plant floors, campuses, and remote work areas where mobility and wide coverage are important."
      }
    ],
    sections: []
  },
  telecom: {
    title: "Telecom Solutions",
    intro:
      "Business communication systems for small offices to large enterprises, built to improve calling, internal coordination, and daily productivity.",
    image: telecomProduct,
    imageAlt: "Telecom solutions",
    specs: [
      "Digital PBX for small offices",
      "IP-PBX for small enterprises",
      "IP PBX for medium and large enterprises",
      "Digital and IP phones"
    ],
    featureItems: [
      {
        label: "Digital PBX for Small Offices",
        image: telecomDigitalPbx,
        alt: "Compact digital PBX for small offices",
        text:
          "A compact PBX for smaller setups such as offices, clinics, restaurants, and front desks, with practical call handling and day-to-day communication features."
      },
      {
        label: "IP-PBX for Small Enterprises",
        image: telecomIpPbxSmall,
        alt: "IP-PBX for small enterprises",
        text:
          "Built for growing businesses that need a smarter phone system, with flexible extensions, better control, and room to scale as operations expand."
      },
      {
        label: "IP PBX for Medium & Large Enterprises",
        image: telecomIpPbxLarge,
        alt: "IP PBX platform for medium and large enterprises",
        text:
          "A higher-capacity communication platform for unified calling across departments, branches, and enterprise users with centralized administration."
      },
      {
        label: "Digital & IP Phones",
        image: telecomIpPhones,
        alt: "Business digital and IP phones",
        text:
          "Desk phones for business communication with clear audio, user-friendly keys, and compatibility with modern PBX systems."
      }
    ],
    sections: []
  },
  access: {
    title: "Time Attendance & Access Control",
    intro:
      "Workforce attendance, door access, vehicle entry, baggage and personnel screening, patrol verification, and hotel locks — planned as one integrated stack for offices, plants, hotels, and campuses.",
    image: accessProduct,
    imageAlt: "Biometric and access control solutions",
    specs: [
      "Time & Attendance",
      "Access control",
      "Boom barrier",
      "Tripod turnstile",
      "DFMD & hand-held metal detector",
      "Baggage scanner",
      "Guard patrol system",
      "Hotel locks",
      "Application (for time attendance)"
    ],
    featureItems: [
      {
        label: "Time & Attendance",
        image: accessTimeAttendance,
        alt: "Centralised time and attendance system",
        text:
          "Capture clock-in and clock-out reliably across shifts and sites, with reporting for HR and operations. Suited to factories, branches, and multi-location rollouts."
      },
      {
        label: "Access control",
        image: accessSpecAccessControl,
        alt: "Card reader access control",
        text:
          "Control who enters sensitive zones using cards, PIN, or biometrics at the door. Event logs support audits and can complement CCTV where required."
      },
      {
        label: "Boom barrier",
        image: accessSpecBoomBarrier,
        alt: "Vehicle boom barrier at gate",
        text:
          "Automate vehicle entry and exit for parking areas, logistics gates, and plant perimeters with barriers that integrate with access rules and supervision."
      },
      {
        label: "Tripod turnstile",
        image: accessSpecTripodTurnstile,
        alt: "Tripod turnstile with face terminal",
        text:
          "Tripod turnstiles manage pedestrian flow at reception, canteen, and high-traffic passages, often paired with face or card verification for one-person-at-a-time entry."
      },
      {
        label: "DFMD & hand-held metal detector",
        image: accessSpecDfmd,
        alt: "Walk-through and hand-held metal detectors",
        text:
          "Door-frame metal detectors (DFMDs) provide a walk-through screening point at controlled entrances, while handheld metal detectors support secondary checks by trained security personnel. Selection should consider the expected visitor flow, available entrance width, sensitivity settings, alarm indication, site environment and the screening procedure adopted by the organisation. RAB INDIA can help plan the screening point, operator position, queue space and power provision around the entrance layout."
      },
      {
        label: "Baggage scanner",
        image: accessSpecBaggageScanner,
        alt: "X-ray baggage scanner for security screening",
        text:
          "X-ray baggage scanners support the inspection of bags, parcels and personal belongings at reception areas, office entrances, industrial gates and other controlled access points. The selection should match the size of items being screened, conveyor requirements, expected throughput, available installation space and operator workstation arrangement. RAB INDIA can coordinate the scanner position, approach and exit space, operator desk and power requirements with the overall security checkpoint layout."
      },
      {
        label: "Guard patrol system",
        image: accessSpecGuardPatrol,
        alt: "Guard patrol checkpoint system",
        text:
          "Patrol devices and checkpoints prove rounds were completed on time. Ideal for campuses, warehouses, and night security where route compliance matters."
      },
      {
        label: "Hotel locks",
        image: accessSpecHotelLocks,
        alt: "Electronic hotel door locks",
        text:
          "Guest-room locks with card or key override options improve convenience while keeping room access manageable for front desk and housekeeping workflows."
      },
      {
        label: "Application (for time attendance)",
        image: accessSpecApplication,
        alt: "Time attendance software application",
        text:
          "A central application ties devices together for shifts, leave, exports, and alerts — so administrators can manage attendance data without juggling disconnected tools."
      }
    ],
    sections: [
      {
        heading: "Security screening at entrances",
        items: [
          "A security screening checkpoint should be planned around the site's entry policy, visitor and staff volumes, available floor area and the sequence of checks required before entry is permitted.",
          "Walk-through metal detectors, handheld metal detectors and X-ray baggage scanners serve different screening roles. Their placement should allow clear movement, suitable operator visibility and space for any secondary inspection process defined by the site.",
          "The screening arrangement should consider queue formation, accessible circulation, emergency egress, nearby reception or access-control points and the separation of screened and unscreened movement.",
          "Equipment settings, alarm interpretation and secondary-check procedures should be established by the organisation and carried out by trained, authorised personnel."
        ]
      },
      {
        heading: "Walk-through and handheld metal detectors",
        items: [
          "Walk-through metal detectors are commonly positioned at controlled entrances where people pass through a defined screening point. The required passage width, expected throughput, installation environment and operating procedure should guide equipment selection.",
          "Handheld metal detectors can be used by trained personnel for secondary screening when required by the site's security procedure. They complement, rather than replace, the checkpoint's approved screening process.",
          "Before installation, review the entrance layout, available power, floor condition, nearby equipment and the space needed for operators and people waiting to be screened."
        ]
      },
      {
        heading: "X-ray baggage scanner planning",
        items: [
          "Baggage scanner selection should account for the dimensions and type of items expected, conveyor arrangement, tunnel opening, throughput needs and available installation space.",
          "The operator workstation should provide a practical view of the equipment and a suitable working position. Infeed and outfeed arrangements should allow bags to be handled without obstructing circulation or emergency routes.",
          "Site planning should include the scanner's power and environmental requirements, maintenance access, operator training and the organisation's procedures for responding to alarms or suspicious items."
        ]
      },
      {
        heading: "Frequently asked questions about security screening systems",
        items: [
          "What is the difference between a walk-through and a handheld metal detector? A walk-through detector provides a screening passage at an entrance, while a handheld detector is used by trained personnel for closer secondary checks under the site's procedure.",
          "Where are X-ray baggage scanners used? They are used at selected controlled entrances such as offices, industrial facilities, institutions and other premises where baggage or parcel screening is part of the security policy.",
          "How do I select a baggage scanner? Consider the size of items to be screened, expected throughput, conveyor and tunnel requirements, installation space, operator arrangement and the site's operating procedure.",
          "Can metal detectors and baggage scanners be integrated into one entrance checkpoint? Yes. Their layout can be coordinated as part of a single screening checkpoint, with circulation, operator positions and access-control sequence planned together.",
          "Does RAB INDIA support installation and commissioning? RAB INDIA can assist with equipment selection, supply, installation coordination, commissioning and user orientation, with the scope confirmed against the site and project requirements."
        ]
      }
    ]
  },
  conference: {
    title: "Conference Room Solution",
    intro:
      "Conference-room deployments span huddle spaces through large boardrooms: dependable video toward remote participants, touch-ready displays for workshops, lectern-grade presentation tools, and speech-intelligible audio that survives HVAC noise and long tables. RAB India aligns camera sightlines, display size, acoustics, and network headroom with how your teams meet, then delivers structured cabling, mounting, DSP tuning, commissioning, and handover so day-two operation stays straightforward.",
    image: conferenceProduct,
    imageAlt: "Conference Room audiovisual collaboration",
    specs: ["Conference Cameras", "Interactive panels", "Digital Podiums", "Audio Solutions"],
    featureItems: [
      {
        label: "Conference Cameras",
        image: conferenceSpecCameras,
        alt: "All-in-one conference camera and speaker bar",
        text:
          "Conference cameras keep hybrid meetings visible: HD or 4K sensors with automatic speaker tracking suit compact rooms, while PTZ heads cover long tables. All-in-one bars mount below the display to tidy cabling. RAB India sets field of view, mounting height, and streaming headroom for your layout and daily call pattern."
      },
      {
        label: "Interactive panels",
        image: conferenceSpecInteractivePanels,
        alt: "Interactive flat-panel display in collaborative session",
        text:
          "Interactive flat panels add touch annotation and digital whiteboarding for training or design reviews—size and anti-glare choices matter under bright lights. Fixed walls or mobile trolleys change how power and data reach the screen. RAB India coordinates structure, switching paths, and sightlines before install so presenters can work the full canvas comfortably."
      },
      {
        label: "Digital Podiums",
        image: conferenceSpecDigitalPodium,
        alt: "Digital podium for presentations and lectures",
        text:
          "Digital podiums combine gooseneck microphones, confidence monitors, and content control for lectures, town halls, and executive briefings. Mobile lecterns rotate between halls; fixed units anchor flagship auditoriums. RAB India plans stage power, audio tie-lines, and tidy cable dressing so each event run stays predictable."
      },
      {
        label: "Audio Solutions",
        image: conferenceSpecAudio,
        alt: "Conference Room with table speakerphones and display",
        text:
          "Room audio must capture quiet speakers yet reject fan and keyboard noise. Beamforming arrays or ceiling microphones focus on active talkers while DSP steadies levels and echo cancellation. Loudspeakers are placed so long tables hear speech evenly on calls. RAB India commissions levels, muting, and backup paths so hosts run sessions confidently."
      }
    ],
    sections: [
      {
        heading: "Delivery",
        items: [
          "Room survey: furniture, daylight, glass walls, and noise sources",
          "Cable containment, rack power, and network QoS guidance for real-time media",
          "Commissioning, acceptance tests, and user training for operators and hosts"
        ]
      }
    ]
  },
  weighing: {
    title: "Industrial Weighing Solutions",
    intro:
      "Industrial weighing spans high-sensitivity laboratory balances through floor platforms, label printers on the counter, pallet verification, piece-counting lines, and the load cells that quietly turn force into trustworthy electrical signals behind the display. RAB India helps you match readability, capacity, ingress protection, and connectivity to each workflow—then plans installation, calibration discipline, and handover so operators trust every reading from shift start to audit time.",
    image: weighingProduct,
    imageAlt: "Industrial and analytical weighing equipment",
    specs: [
      "Analytical Weighing Balances",
      "Platform & tabletop Commercial Weighing Scales",
      "Label Printing Scale",
      "Pallet Scale",
      "Piece Counting Scales",
      "Load Cell"
    ],
    featureItems: [
      {
        label: "Analytical Weighing Balances",
        image: weighingSpecAnalytical,
        alt: "Laboratory analytical balance with sample on weighing pan",
        text:
          "Analytical balances give repeatable readings for tiny samples: draft shields limit air currents, calibration fights drift, and fine readability supports QC and formulation. Keep units clear of vibration and drafts. RAB India matches capacity to your SOPs, trains tare modes, and schedules service for traceable audit data."
      },
      {
        label: "Platform & tabletop Commercial Weighing Scales",
        image: weighingSpecPlatformTabletop,
        alt: "Platform, tabletop, and floor commercial weighing scales",
        text:
          "Commercial tabletop and platform scales cover parcel counters, ingredient prep, and shop-floor checks with tare, hold, and accumulation. Stainless decks and sealed keyboards survive spills; pole or remote displays stay readable in busy aisles. Low profiles plus ramps welcome skidded loads. RAB India pairs capacity, power options, and cabling with your traffic, cleaning, and accuracy targets."
      },
      {
        label: "Label Printing Scale",
        image: weighingSpecLabelPrinting,
        alt: "Commercial scales with integrated label printers",
        text:
          "Label-printing scales combine weighing with ticket or barcode output for retail, deli, dispatch, and packing stations. PLU libraries and hot keys reduce mis-keying when queues spike; durable cutters and media paths must survive daily wear. RAB India configures label artwork, batch formats, and optional export so supervisors refresh price rolls and reprints stay tidy after peak shifts."
      },
      {
        label: "Pallet Scale",
        image: weighingSpecPallet,
        alt: "Pallet jack with integrated digital weighing display",
        text:
          "Pallet and low-profile floor scales capture full-skid weights for inbound checks, shipping manifests, and inventory audits without forklift guesswork. Pit frames, guides, and deck finishes follow wheel paths and impact levels. Clean junction routing limits moisture risk on summed channels. RAB India aligns ramps, leveling, and witnessed calibration with your throughput and safety rules."
      },
      {
        label: "Piece Counting Scales",
        image: weighingSpecPieceCounting,
        alt: "Digital piece counting scale with parts on platform",
        text:
          "Piece-counting scales turn batch weight into unit counts once a stored average piece mass is learned—speeding fasteners, kits, and packaged goods versus hand counting. Dual displays, alarms, and memory help operators hit pack targets with fewer miscounts. RAB India defines sampling discipline, tolerances, and simple data export so line and warehouse teams reconcile the same totals."
      },
      {
        label: "Load Cell",
        image: weighingSpecLoadCell,
        alt: "Assorted load cells for industrial weighing applications",
        text:
          "Load cells convert force into millivolt signals for indicators and PLCs. Typical forms include single-point, shear-beam, S-type, column or canister, ring-torsion wash-down, and miniature bending-beam types used on belts or skids. Mounting kits, overload stops, and earthing keep Wheatstone bridges reliable. RAB India checks orientation, summing, cable glands, and drift expectations before startup."
      }
    ],
    sections: [
      {
        heading: "Fit and integration",
        items: [
          "Harsh-environment practice: wash-down ratings, pit drainage, and cable armour where needed",
          "Indicators, printers, and fieldbus or serial links matched to your MES or ERP touchpoints (project-based)",
          "Unattended or traffic-heavy flows with guardrails, traffic lights, and remote display repeats where operators cannot see the head unit"
        ]
      }
    ]
  },
  door: {
    title: "Door Interlocking Systems",
    intro:
      "Door interlocking enforces safe traffic through airlocks, buffer corridors, and classified rooms so that only one approved door is released at a time—never an unsafe combination that would break a pressure cascade or let two opposing paths stand open together. Installations usually pair electromagnetic locks or electric strikes with dependable door-position feedback, timed unlock windows, and emergency or fire inputs that follow your site’s safety rules rather than a one-size-fits-all bypass. Visual and audible indicators help guards and staff see at a glance which door is waiting, which is released, and when a forced or prolonged-open condition needs attention. The same ideas apply wherever contamination control matters—pharmaceutical suites, laboratories, cleanrooms, and critical healthcare zones—because controlled sequencing cuts both security risk and the chance of airflow or particulate carry-over between sides of a barrier. Larger vestibules can be handled with multi-door controllers from a single panel: configurable interlock matrices, switch-based or switchless modes where appropriate, and room for access switches, status LEDs, buzzers, and BMS or AHU signalling so building systems stay aligned with who is allowed through, and when. Commissioning-friendly interfaces (such as USB for parameter setup, with Ethernet or serial links for supervision) keep changes traceable after handover. RAB India works with your layout, door types, and operating narrative to specify hardware, cable paths, test cases, and handover documentation so interlocks stay predictable under daily load and clear under stress.",
    image: doorProduct,
    imageAlt: "Door interlocking",
    specs: [
      "Two- to eight-door (or more) interlock groups from one logic panel",
      "Mag-locks, strikes, and sensors with door-position monitoring",
      "LED / buzzer status, emergency and fire inputs, BMS or AHU hooks",
      "Site-configurable matrices, timed release, and supervised override"
    ],
sections: [
      {
        heading: "How a door interlocking system works",
        items: [
          "An interlock controller checks the status of the doors in a defined group and releases the permitted door according to the approved sequence. The controller uses door-position contacts and the configured access or request inputs to prevent conflicting openings.",
          "A typical arrangement includes a logic controller, electromagnetic locks or electric strikes, door-position sensors, request-to-exit or access-control inputs, status LEDs, audible indicators and a suitable power supply. The exact combination depends on the door hardware and operating sequence.",
          "The interlock logic should be documented as a door-by-door matrix before installation. This defines which doors may release together, which must remain secured and how normal, fault and emergency states are indicated."
        ]
      },
      {
        heading: "Applications in cleanrooms and controlled environments",
        items: [
          "Pharmaceutical and biotechnology facilities use interlocked airlocks and change rooms to manage personnel and material movement between areas with different cleanliness classifications.",
          "Laboratories and healthcare facilities may use controlled vestibules to coordinate access between rooms, corridors and restricted zones.",
          "Industrial and process facilities can use interlocking where a defined sequence of doors is required for operational control, access management or environmental separation.",
          "Door sequencing alone does not establish room pressure or cleanliness performance. HVAC design, pressure monitoring, door sealing and the facility's operating procedures must be coordinated separately."
        ]
      },
      {
        heading: "Planning the right interlock configuration",
        items: [
          "Confirm the number of doors in each group, door swing, frame and leaf material, lock type, available power and cable routes before selecting controller capacity.",
          "Define normal entry and exit routes, authorised access methods, request-to-exit arrangements, door-open time limits and the response to a forced or held-open door.",
          "Identify required interfaces with access control, fire alarm, emergency release, building management system (BMS) or air-handling unit (AHU) controls. Interface behaviour must be agreed with the responsible fire and life-safety professionals.",
          "For multi-door airlocks, prepare and approve an interlock matrix that records each permitted and prohibited door combination, including how the system behaves during power loss and equipment faults."
        ]
      },
      {
        heading: "Installation, testing and handover",
        items: [
          "Project delivery can include site assessment, door and hardware review, controller and device selection, coordinated cabling, installation, configuration and commissioning.",
          "Testing should verify each approved door sequence, door-position feedback, access input, alarm indication, timed release and the agreed emergency and fire interface behaviour.",
          "Handover should include the approved interlock matrix, controller settings, test records, operating instructions and maintenance guidance so facility teams can understand normal operation and fault indications.",
          "Emergency egress and fire-alarm response must follow the approved life-safety design and applicable regulations. Interlocking must never obstruct a required escape route or rely on an unauthorised override."
        ]
      },
      {
        heading: "Frequently asked questions about door interlocking systems",
        items: [
          "What is a door interlocking system? It is a controlled arrangement in which a group of doors is sequenced so that a permitted door can be released while other doors in the defined group remain in the required state.",
          "Where are door interlocking systems used? Common applications include pharmaceutical cleanrooms, laboratories, healthcare areas, controlled production spaces and airlocks where access sequence or environmental separation is important.",
          "How many doors can be connected to one interlock controller? The supported number depends on the controller and project configuration. RAB INDIA can assess requirements for two-door, multi-door and larger interlock groups against the selected equipment.",
          "Can a door interlock connect with access control or a fire alarm? Interfaces can be included where required, but the sequence and emergency response must be designed and approved with the relevant access-control and fire-safety stakeholders.",
          "What information is needed for a quotation? Share the floor plan, number of doors, door types, room classifications or operating requirements, access method, existing fire and access-control interfaces, and any BMS or AHU coordination requirements."
        ]
      }
    ]
  },
  fire: {
    title: "Fire & Safety Monitoring",
    intro:
      "End-to-end fire detection and alarm design for plants, offices, and commercial buildings — from panels and field devices to clear evacuation signalling, aligned with your site layout and safety plan.",
    image: fireSafetyBanner,
    imageAlt: "Fire alarm and safety monitoring systems",
    specs: [
      "Conventional and addressable fire alarm control panels",
      "Smoke and heat detectors for early warning",
      "Manual call points (MCP) for human activation",
      "Hooters and sounders for audible evacuation alerts"
    ],
    featureItems: [
      {
        label: "Fire Alarm Control Panel (Conventional & Addressable)",
        image: fireSpecAlarmPanel,
        alt: "Fire alarm control panel",
        text:
          "The panel is the heart of the system: it receives signals from detectors and call points, shows zone status, and drives sounders. Conventional layouts suit simpler zoning; addressable systems pinpoint device location for faster response on larger sites."
      },
      {
        label: "Detectors",
        image: fireSpecDetectors,
        alt: "Fire detectors",
        text:
          "Detectors sense smoke or heat so the panel can raise an alarm early. The right mix and placement depends on ceiling height, airflow, and area use — from offices and corridors to plant and storage zones."
      },
      {
        label: "MCP",
        image: fireSpecMcp,
        alt: "Manual call point",
        text:
          "Manual call points let anyone raise a fire alarm by breaking the glass or operating the switch. They are installed along escape routes and near exits so the system can be triggered immediately when someone sees a risk."
      },
      {
        label: "Hooters",
        image: fireSpecHooters,
        alt: "Fire alarm hooters and sounders",
        text:
          "Hooters and sounders provide loud, clear audible warning across the building so people can evacuate in time. Levels and placement follow your floor plan, ambient noise, and statutory expectations for the facility type."
      }
    ],
    sections: [
      {
        heading: "Fire alarm system design and planning",
        items: [
          "Conventional panels are commonly considered for smaller sites with clearly defined zones; addressable panels can identify individual devices and support more detailed event information on larger or more complex premises.",
          "Detector selection and placement should account for the room use, ceiling height, airflow, environmental conditions and potential sources of unwanted alarms.",
          "Manual call points, sounders and visual indicators should be coordinated with escape routes, occupancy, ambient noise and the site's evacuation plan.",
          "System zoning, cable routes, standby power, interfaces and cause-and-effect requirements should be reviewed against the building layout and applicable fire-safety requirements."
        ]
      },
      {
        heading: "Fire alarm brands",
        items: [
          "RAB INDIA works with fire alarm brands including Honeywell, Notifier, Siemens, Bosch and Agni. The suitable make and model depend on the project specification, system architecture, compatibility, applicable approvals and product availability."
        ]
      },
      {
        heading: "Installation, testing and support",
        items: [
          "Project scope can include requirement review, device and panel selection, coordinated installation, configuration, testing, commissioning, documentation and user orientation.",
          "Device quantities and locations, panel capacity, cable type, backup arrangements and integration with other building systems should be confirmed through the project design and relevant site requirements.",
          "Testing, maintenance and periodic inspection should follow the manufacturer's instructions and applicable local fire and life-safety requirements."
        ]
      },
      {
        heading: "Frequently asked questions about fire alarm systems",
        items: [
          "What is the difference between conventional and addressable fire alarm systems? Conventional systems generally identify an alarm by zone, while addressable systems can identify the individual device reporting the event, subject to the panel and system design.",
          "Where should smoke and heat detectors be installed? Detector type and location depend on the room's use, ceiling height, airflow and environmental conditions; placement should be established by a competent design against applicable requirements.",
          "What is a manual call point? It is a manually operated device that allows a person to activate the fire alarm when a fire or immediate risk is observed.",
          "Does RAB INDIA supply and install fire alarm systems? RAB INDIA can support fire alarm equipment supply, installation and project coordination, with the exact scope confirmed against the site and project requirements."
        ]
      }
    ]
  }
};
