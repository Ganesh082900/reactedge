// Single source of truth for copy scraped from the ReActEdge Site artifact (https://claude.ai/artifact/1zxAGkjQpB4PVcPmwj9L75)

export type StatusLevel =
    | "REVIEW"
    | "BASELINED"
    | "NOMINAL"
    | "MONITORED"
    | "SCANNED";

export const STATUS_STYLES: Record<StatusLevel, string> = {
    REVIEW: "bg-orange-500",
    BASELINED: "bg-cyan-400",
    NOMINAL: "bg-emerald-400",
    MONITORED: "bg-yellow-300",
    SCANNED: "bg-sky-400",
};

export const COMPANY = {
    about:
        "Resilient action at the edge. Founded by an OT engineer. Working for the people who run the plant. ReActEdge was founded by Aravind, an OT and ICS engineer, to answer one question for the operators of power, water and energy systems: if this event is real, what happens to the plant? We assess, protect and prepare industrial control systems, and record every finding against the process it affects. ReActEdge LLC is part of RAE Corp, headquartered in the UAE.",
};

export const CAREERS = {
    statement: "Work on the systems that keep the lights on and the water clean.",
    description:
        "We are a small team. You will spend time on real plants, talk to the operators who run them, and see your findings change how a site is protected.",
};

export const CONTACT = {
    title: "Contact.",
    statement: "Assessments, SENTINEL demos, compliance work, partnerships or careers.",
    intro: "Start with your email and we will route you to the right person.",
};

export const SITE = {
    name: "ReActEdge",
    tagline: "Resilient action at the edge.",
    legalName: "ReActEdge LLC. A RAE Corp company.",
    year: 2026,
    contact: {
        phone: "[+971 phone]",
        email: "info@reactedge.com",
        address: ["[Registered address]", "SHAMS Free Zone, Sharjah, UAE"],
        regions: "Based in the UAE. Working across the GCC, Central Asia and Europe.",
    },
    footerTagline: "Privacy Policy · Terms of Use · License Agreement",
    cta: {
        pill: "Get in touch.",
        heading: "Ready to see what an incident would cost you?",
        text: "Start with your email and we will route you to the right person.",
    },
};

export const HERO = {
    eyebrow: "Consequence intelligence for every plant, every grid, every pipeline.",
    titleLines: ["Re/", "Silience."],
    sidebarStatement:
        "ReActEdge assesses and protects the control systems behind power, water and energy. We tie every finding to what it would do to the process, so your engineers and your board read the same risk.",
    ctaLabel: ["Explore", "the platform."],
    ticker: [
        {
            title: "CORE Assessment",
            description: "Fixed-scope OT assessments for utilities and industrial sites in the GCC.",
        },
        {
            title: "CIPHER",
            description:
                "Our open-source scanner for post-quantum readiness in long-lived OT assets.",
        },
        {
            title: "NIS2",
            description: "OT readiness support for EU operators, run from our Estonia team.",
        },
    ],
    systemStatus: [
        { label: "01. Substation RTU", level: "REVIEW" },
        { label: "02. PLC network", level: "BASELINED" },
        { label: "03. SCADA historian", level: "NOMINAL" },
        { label: "04. Safety instrumented system", level: "NOMINAL" },
        { label: "05. Remote pump station", level: "BASELINED" },
        { label: "06. Engineering workstation", level: "NOMINAL" },
        { label: "07. IT/OT DMZ", level: "MONITORED" },
        { label: "08. Vendor remote access", level: "MONITORED" },
        { label: "09. Grid telemetry", level: "NOMINAL" },
        { label: "10. Crypto posture", level: "SCANNED" },
    ] as { label: string; level: StatusLevel }[],
};

export const SOLUTIONS_SECTION = {
    heading: ["Operational resilience", "solutions."],
    cards: [
        {
            slug: "ot-assessment",
            short: "OT Assessment",
            title: "OT Assessment",
            desc: "Find out what is on your control network and which weaknesses could stop a process. Passive asset inventory, risk and consequence ranking, and architecture and remote access review.",
            detail:
                "Know what is on your control network and what it could break. We map every controller, HMI and network path, then rank the weaknesses by what they would do to the process. Capture is passive, so nothing in production changes.",
            image: "radial",
        },
        {
            slug: "resilience-engineering",
            short: "Resilience Engineering",
            title: "Resilience Engineering",
            desc: "Design security into the plant so an IT compromise does not become an OT outage. Zones and conduits segmentation, hardening and secure remote access, and capital project assurance.",
            detail:
                "Keep an IT compromise from becoming an OT outage. We design segmentation, hardening and remote access around how your plant actually runs, and plan every change against your maintenance calendar.",
            image: "sphere",
        },
        {
            slug: "incident-readiness",
            short: "Incident Readiness",
            title: "Incident Readiness",
            desc: "Plan and rehearse your response before you need it, with plans written for OT. OT incident response plans, tabletop exercises, and backup and restore testing.",
            detail:
                "Rehearse the incident before it happens. We write OT incident plans with your operators, test them in exercises and prove you can restore a controller from backup. Each person knows their part, and the plan still works when the network is down.",
            image: "dots",
        },
        {
            slug: "compliance",
            short: "Compliance",
            title: "Compliance",
            desc: "Give your regulator evidence taken from the network itself. NCA OTCC and UAE IAS gap work, IEC 62443 and NIS2 readiness, and audit-ready evidence packs.",
            detail:
                "Show your regulator evidence taken from the network itself. We assess your OT controls against NCA OTCC, UAE IAS, IEC 62443 or NIS2, map them into one control set, and build the evidence from what is actually running.",
            image: "atom",
        },
    ],
};

export const PLATFORM = {
    hero: {
        eyebrow: "RE/PLATFORM · SENTINEL",
        text: "Every",
        rotatingWords: ["Plant.", "Grid.", "Pipeline."],
        statement: "SENTINEL is the consequence layer that sits above OT detection.",
        description:
            "It watches the control network passively and learns what normal looks like. When something unusual happens, it tells you what it would do to the process: which breaker trips, which pump stops, and which regulation it touches.",
        intro: "Consequence intelligence for the control systems behind power, water and energy. Power & grid, water & wastewater, oil & gas, industrial.",
    },
    featuresHeading: "Key features of SENTINEL.",
    features: [
        {
            title: "Passive Capture",
            symbol: "P",
            cardTitle: "PASSIVE CAPTURE",
            items: ["Passive capture", "Industrial protocols"],
        },
        {
            title: "Behavioural Baseline",
            symbol: "B",
            cardTitle: "BEHAVIOURAL BASELINE",
            items: ["Behavioural baseline", "Consequence mapping"],
        },
        {
            title: "Reviewed Narration",
            symbol: "R",
            cardTitle: "REVIEWED NARRATION",
            items: ["Reviewed narration", "Evidence packs"],
        },
        {
            title: "In-region Deployment",
            symbol: "I",
            cardTitle: "IN-REGION DEPLOYMENT",
            items: ["In-region deployment"],
        },
    ],
    howItWorks: {
        heading: "How it works.",
        intro: "SENTINEL watches the control network passively, learns how each asset normally behaves, and turns every unusual event into a reviewed finding recorded in the Consequence Ledger.",
        steps: [
            {
                title: "Capture",
                description:
                    "A passive sensor reads a copy of network traffic from a SPAN port or network tap. It has no path to send anything to your controllers.",
            },
            {
                title: "Baseline",
                description:
                    "SENTINEL learns how each asset, protocol and operator normally behaves, so routine polling stops looking like an alert.",
            },
            {
                title: "Translate",
                description:
                    "The consequence engine links an unusual event to the process point it controls and estimates the physical, operational, financial and regulatory result.",
            },
            {
                title: "Review",
                description:
                    "An AI model drafts a plain-language summary. An analyst checks it before it reaches operations, executives or a regulator.",
            },
            {
                title: "Record",
                description:
                    "The finding becomes an entry in the Consequence Ledger, with an owner, a due date and the evidence attached.",
            },
        ],
    },
    products: [
        {
            name: "Conseq Intel",
            label: "Conseq Intel",
            image: "/images/platform/manifold-4.png",
            tagline: "Download the brief (PDF)",
            description:
                "The passive sensor. It sits on a SPAN port or tap at site level, decodes industrial protocols and feeds the baseline. Read-only: it cannot send traffic to the control network. Placed per site or per network segment. Runs on-premises, so raw traffic stays at the plant.",
        },
        {
            name: "Consequence Ledger",
            label: "Consequence Ledger",
            image: "/images/platform/manifold-10.png",
            tagline: "Download the brief (PDF)",
            description:
                "The record SENTINEL keeps. Each finding is an entry with its asset, the process it affects, the likely consequence, an owner and a due date. Ranked by consequence, with alert volume shown separately. Every entry links to its evidence. Exports for board packs and audits.",
        },
        {
            name: "CIPHER",
            label: "CIPHER",
            image: "/images/platform/bus-interface-card.png",
            tagline: "Download the brief (PDF)",
            description:
                "Our open-source scanner. It finds the cryptography your OT assets use and checks whether it will stay safe for the rest of each asset's working life. Flags RSA and ECC keys likely to need post-quantum replacement. Compares crypto shelf-life with asset retirement dates. Source code public for review.",
        },
    ],
    resources: [
        {
            title: "NCA OTCC-1:2022 for utility operators: what auditors ask to see",
            image: "/images/platform/as9100-certification.png",
            description: "GUIDE · Read more →",
        },
        {
            title: "What to report to the board instead of alert counts",
            video: "/images/platform/bic-announcement.mp4",
            description: "PERSPECTIVE · Read more →",
        },
        {
            title: "Post-quantum readiness for assets that run until 2045",
            image: "/images/platform/manifold-10-announcement.png",
            description: "RESEARCH · Read more →",
        },
    ],
};

export interface InsightBody {
    dateline: string;
    subtitle: string;
    paragraphs: string[];
    quotes: { text: string; author: string }[];
    about: string;
    related: { title: string; description: string }[];
}

export interface Insight {
    title: string;
    date: string;
    description: string;
    body: InsightBody;
}

const ARTICLE_BODY: InsightBody = {
    dateline: "By Aravind, Founder · 8 min read · Compliance · Saudi Arabia · Power and water",
    subtitle:
        "OTCC sits on top of the Essential Cybersecurity Controls. Here is how the two fit, and the evidence that usually goes missing.",
    paragraphs: [
        "Saudi Arabia's National Cybersecurity Authority published the Operational Technology Cybersecurity Controls, OTCC-1:2022, as an extension of its Essential Cybersecurity Controls. If your organisation runs industrial control systems, OTCC adds requirements on top of ECC, so ECC still applies.",
        "Where OTCC fits. NCA's methodology annex is explicit about the order: comply with ECC-1:2018 first, then with the additional OTCC controls. Many OTCC controls open with \"in addition to\" an ECC control, so an OT gap assessment that ignores your ECC position will miss half the picture.",
        "How the controls are organised. OTCC groups its controls into four main domains, including governance, defence and resilience, with 47 main controls and 122 subcontrols. Each control and subcontrol carries a level, so the requirements that apply to a site depend on how critical that facility is.",
        "Evidence that usually goes missing. An OT asset inventory that matches what is actually on the network, not the original design drawings. Network diagrams that show where IT ends, where OT begins and what crosses between them. Records of every vendor remote access session, with who approved it. A dated record of the last time PLC logic and HMI projects were restored from backup. Change records showing cybersecurity was considered before a control system change went live.",
        "A sensible order of work. Confirm your ECC position and which OTCC level applies to each site. Build the OT asset inventory from observed traffic. Give each OTCC control a named owner, including owners in operations. Close the gaps with the biggest operational consequence first. Collect evidence as you go, so the audit pack is ready before the audit. NCA also publishes an OTCC assessment and compliance tool on its website, which is a sensible starting point for a self-check.",
        "Sources. NCA, Operational Technology Cybersecurity Controls (OTCC-1:2022), nca.gov.sa/otcc_en.pdf. NCA, OTCC Methodology and Mapping Annex, nca.gov.sa. NCA, OTCC page and assessment tool, nca.gov.sa/en/regulatory-documents/controls-list/otcc/.",
    ],
    quotes: [
        {
            text: "Auditors ask for records. A \"yes\" on a questionnaire with no record behind it is not evidence.",
            author: "Aravind, Founder",
        },
        {
            text: "Need to know where your sites stand against OTCC? Talk to our compliance team.",
            author: "ReActEdge",
        },
    ],
    about: COMPANY.about,
    related: [
        { title: "What to report to the board instead of alert counts", description: "Why we rank OT findings by what they would break." },
        { title: "Post-quantum readiness for assets that run until 2045", description: "A PLC bought today may outlive the cryptography it ships with." },
        { title: "IEC 62443 zones and conduits, from drawing to firewall rule", description: "Turning a segmentation diagram into rules operations will accept." },
        { title: "Running an OT tabletop exercise your control room takes seriously", description: "Scenarios built from your own plant, with the people who would make the call." },
        { title: "The vendor connection nobody closed", description: "Remote access set up for commissioning is often still open years later." },
        { title: "Introducing CIPHER", description: "What our open-source scanner checks and how to read its results." },
    ],
};

export const INSIGHT: Insight = {
    title: "NCA OTCC-1:2022 for utility operators: what auditors ask to see",
    date: "GUIDE · [DATE]",
    description:
        "OTCC sits on top of the Essential Cybersecurity Controls. Here is how the two fit, and the evidence that usually goes missing.",
    body: ARTICLE_BODY,
};

export const INSIGHTS_PAGE = {
    bannerTitle: "RE/Insights",
    bannerImage: "/images/insights/insights-banner.png",
    articleImages: ["/images/insights/article-image-1.jpg", "/images/insights/article-image-2.png"],
    relatedImages: [
        "/images/insights/gallery-01.png",
        "/images/insights/gallery-02.png",
        "/images/insights/gallery-03.png",
        "/images/insights/gallery-04.png",
        "/images/insights/gallery-05.gif",
        "/images/insights/gallery-06.png",
        "/images/insights/gallery-07.png",
        "/images/insights/gallery-08.png",
    ],
    additionalReadingTitle: "Related insights.",
    additionalReading: [
        { theme: "theme-mint", quote: "IEC 62443 zones and conduits, from drawing to firewall rule", brand: "GUIDE", tag: "[DATE]", suffix: "" },
        { theme: "theme-white", quote: "The vendor connection nobody closed", brand: "PERSPECTIVE", tag: "[DATE]", suffix: "" },
        { theme: "theme-white", quote: "Running an OT tabletop exercise your control room takes seriously", brand: "GUIDE", tag: "[DATE]", suffix: "" },
        { theme: "theme-mint", quote: "Post-quantum readiness for assets that run until 2045", brand: "RESEARCH", tag: "[DATE]", suffix: "" },
        { theme: "theme-white-accent", quote: "Introducing CIPHER", brand: "NEWS", tag: "[DATE]", suffix: "" },
    ],
};
