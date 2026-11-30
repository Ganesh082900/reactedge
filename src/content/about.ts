export type Item = { title: string; text: string };
export type Quote = { text: string; name: string; role: string };

export const VALUES: Item[] = [
    { title: "Process-first mindset.", text: "We start from what the plant does, not from what the scanner reports." },
    { title: "Operator respect.", text: "The people who run the plant know it best. We work with them, not around them." },
    { title: "Evidence over noise.", text: "Every finding is tied to a consequence on the process, so teams fix what matters first." },
];

export const COMPANY_PAGE = {
    hero: {
        title: "Company.",
        subtitle: ["Consequence intelligence", "for industrial operators."],
        cardTitle: "Founded by an OT engineer.",
        cardText: "Working for the people who run the plant. ReActEdge LLC is part of RAE Corp, headquartered in the UAE.",
    },
    statement:
        "ReActEdge was founded by Aravind, an OT and ICS engineer, to answer one question for the operators of power, water and energy systems: if this event is real, what happens to the plant?",
    numbersTitle: "By the Numbers.",
    numbers: [
        { value: "[Year]", label: "Year founded." },
        { value: "3", label: "Sectors served: power, water and energy." },
        { value: "GCC+", label: "Working across the GCC, Central Asia and Europe." },
    ],
    tech: {
        eyebrow: "Technology",
        title: "The tech.",
        text: "Industrial control systems were built to run, not to be observed. ReActEdge turns that untouched operational technology into consequence-ranked findings that operators and boards can act on.",
        cta: "Explore the platform.",
        imageSmall: "/images/platform/bus-interface-card.png",
        imageTall: "/images/insights/gallery-02.png",
    },
    quotes: [
        { text: "Auditors ask for records. A \"yes\" on a questionnaire with no record behind it is not evidence.", name: "Aravind", role: "Founder" },
        { text: "If this event is real, what happens to the plant? Every engagement starts with that question.", name: "ReActEdge", role: "Assessment team" },
        { text: "We rank findings by what they would break, so engineers and the board read the same risk.", name: "ReActEdge", role: "Platform team" },
    ] as Quote[],
    sectors: [
        {
            tab: "Power",
            title: "Power",
            text: "Substations, generation and distribution control systems where a single outage reaches the whole grid. We map every protection relay and remote path, then rank them by what they would switch off.",
            image: "/images/insights/gallery-04.png",
        },
        {
            tab: "Water",
            title: "Water",
            text: "Treatment and distribution plants whose controllers were commissioned long before remote access existed. We find the paths nobody recorded and close them without stopping the process.",
            image: "/images/platform/manifold-4.png",
        },
        {
            tab: "Energy",
            title: "Energy",
            text: "Oil, gas and process facilities where a failed control loop has physical consequences. We tie each finding to the process it affects and plan the fix around your maintenance calendar.",
            image: "/images/platform/manifold-10.png",
        },
    ],
    teamTitle: ["Meet the", "Leadership Team."],
    team: [{ name: "Aravind", role: "Founder" }],
    valuesTitle: "Values",
    values: VALUES,
};

export const CAREERS_PAGE = {
    hero: {
        title: "Careers.",
        cardTitle: "Keeping critical systems running.",
        cardText: "We are a small team working on the systems that keep the lights on and the water clean.",
    },
    statement: "Join us in protecting the plants communities depend on.",
    valuesTitle: "Values",
    values: VALUES,
    quotes: [
        { text: "You spend time on real plants, talk to the operators who run them, and see your findings change how a site is protected.", name: "[Name]", role: "[Team]" },
        { text: "Every finding we write has to make sense to an engineer at three in the morning. That keeps the work honest.", name: "[Name]", role: "[Team]" },
        { text: "Small team, real equipment, hard problems. Nobody hands you a ticket; you own the outcome.", name: "[Name]", role: "[Team]" },
    ] as Quote[],
    culture: {
        eyebrow: "RE Culture",
        title: "Culture at ReActEdge.",
        text: "We are a group of doers from OT, security and engineering backgrounds. We value low-ego, high-ownership people who like solving hard problems on real equipment.",
        cta: "See open roles.",
        imageSmall: "/images/insights/gallery-08.png",
        imageTall: "/images/insights/gallery-03.png",
    },
    benefits: {
        eyebrow: ["Benefits", "at ReActEdge"],
        title: ["Built for people", "who work in the field."],
        items: [
            { title: "Health Coverage", text: "[Medical cover details to be confirmed.]" },
            { title: "Time Off", text: "[Leave policy to be confirmed.]" },
            { title: "Learning", text: "[Training and certification budget to be confirmed.]" },
            { title: "Field Work", text: "Time on real plants with the operators who run them." },
            { title: "Flexibility", text: "[Remote and travel policy to be confirmed.]" },
        ] as Item[],
    },
    teamsTitle: "RE Teams",
    teams: [
        { title: "Assessment Engineering", text: "Field work on plants: asset discovery, network review and consequence-based risk assessment." },
        { title: "Platform Engineering", text: "Builds SENTINEL and the Consequence Ledger that turn findings into decisions." },
        { title: "Resilience & Readiness", text: "Incident plans, exercises and restore testing with operators and their vendors." },
        { title: "Compliance & Advisory", text: "Maps evidence to the standards operators are audited against." },
    ] as Item[],
    rolesTitle: "Open Roles",
    roles: [] as { title: string; location: string; href: string }[],
    rolesEmpty: "No listed openings right now. If your work fits one of the teams above, send us a note.",
};
