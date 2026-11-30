export interface SolutionPageContent {
    index: string;
    title: string;
    headline: string;
    intro: string;
    primaryCta: string;
    facts: { label: string; value: string }[];
    problemTitle: string;
    problems: { title: string; text: string }[];
    capabilities: { title: string; text: string }[];
    steps: { title: string; text: string }[];
    mappedTo: string[];
    resources: { tag: string; title: string }[];
}

export const SOLUTION_PAGES: Record<string, SolutionPageContent> = {
    "ot-assessment": {
        index: "01 /04",
        title: "OT Assessment.",
        headline: "Know what is on your control network and what it could break.",
        intro: "We map every controller, HMI and network path, then rank the weaknesses by what they would do to the process. Capture is passive, so nothing in production changes.",
        primaryCta: "Book an assessment",
        facts: [
            { label: "Engagement", value: "CORE Assessment" },
            { label: "Typical length", value: "[X] weeks per site" },
            { label: "Production impact", value: "None. Read-only capture" },
        ],
        problemTitle: "Most operators cannot list what is on their OT network.",
        problems: [
            { title: "Assets nobody recorded", text: "Controllers, HMIs and engineering laptops added over twenty years rarely match the drawings." },
            { title: "Short paths from IT", text: "A phished office laptop can often reach a PLC because nothing sits between the two networks." },
            { title: "Vendor access left open", text: "Remote connections set up for commissioning are often still live years later." },
            { title: "Risk scored by CVSS alone", text: "A critical CVE on an isolated historian gets more attention than a medium one on a safety system." },
        ],
        capabilities: [
            { title: "OT asset inventory", text: "Passive discovery of controllers, HMIs, servers and network paths, with an owner and criticality for each asset." },
            { title: "Risk and consequence assessment", text: "Each threat scenario ranked by what it would cause on the process, recorded in the Consequence Ledger." },
            { title: "Vulnerability assessment", text: "Firmware, configuration and patch gaps matched to the assets you actually run." },
            { title: "Architecture review", text: "Your network design checked against IEC 62443 zones and conduits." },
            { title: "Remote access review", text: "Every vendor and staff route into OT, with a list of what to close first." },
            { title: "Safe penetration testing", text: "Agreed, controlled tests of entry points, run in a test window or against a replica of the plant." },
        ],
        steps: [
            { title: "Scope", text: "Agree sites, systems, safety rules and who signs off." },
            { title: "Capture", text: "Passive sensor on a SPAN port or tap for the agreed period." },
            { title: "Analyse", text: "Build the baseline, map assets to process, model consequences." },
            { title: "Review", text: "Walk the findings through with operators and engineers." },
            { title: "Report", text: "Hand over the inventory, Ledger and remediation roadmap." },
        ],
        mappedTo: ["IEC 62443-3-2", "NIST SP 800-82", "MITRE ATT&CK for ICS", "NCA OTCC"],
        resources: [
            { tag: "GUIDE", title: "IEC 62443 zones and conduits, from drawing to firewall rule" },
            { tag: "PERSPECTIVE", title: "The vendor connection nobody closed" },
            { tag: "PERSPECTIVE", title: "What to report to the board instead of alert counts" },
        ],
    },
    "resilience-engineering": {
        index: "02 /04",
        title: "Resilience Engineering.",
        headline: "Keep an IT compromise from becoming an OT outage.",
        intro: "We design segmentation, hardening and remote access around how your plant actually runs, and plan every change against your maintenance calendar.",
        primaryCta: "Talk to an engineer",
        facts: [
            { label: "Starts from", value: "Assessment findings" },
            { label: "Changes made", value: "Inside your outage windows" },
            { label: "Reference standard", value: "IEC 62443-3-3" },
        ],
        problemTitle: "Security added after commissioning costs more and breaks more.",
        problems: [
            { title: "Segmentation projects stall", text: "Firewall work stops when nobody can confirm which flows the process needs." },
            { title: "Hardening breaks things", text: "Disabling a service on a running HMI without testing it first can stop a line." },
            { title: "New plants repeat old gaps", text: "Capital projects hand over systems that already fail the owner's own security standard." },
            { title: "No one owns OT security", text: "IT writes the policy, operations runs the plant, and the gap between them stays open." },
        ],
        capabilities: [
            { title: "Network segmentation", text: "Zones and conduits designed from observed traffic, then rolled out one conduit at a time." },
            { title: "Asset hardening", text: "Services, accounts and ports reduced on a reference system first, then in production." },
            { title: "Secure remote access", text: "One controlled, recorded route for vendors in place of scattered VPNs and remote desktop tools." },
            { title: "Capital project assurance", text: "Security requirements written into EPC contracts and checked at factory and site acceptance tests." },
            { title: "OT security programme", text: "Roles, policies and a three-year roadmap your board can approve and fund." },
            { title: "Reference architecture", text: "Target designs for new and upgraded sites, mapped to IEC 62443 security levels." },
        ],
        steps: [
            { title: "Baseline", text: "Start from assessment findings or observed traffic." },
            { title: "Design", text: "Target zones, conduits, access routes and rule sets." },
            { title: "Test", text: "Prove changes on a reference system or in a test window." },
            { title: "Roll out", text: "One conduit at a time, inside planned maintenance." },
            { title: "Verify", text: "Check live traffic against the design after each change." },
        ],
        mappedTo: ["IEC 62443-3-3", "IEC 62443-2-4", "NIST SP 800-82", "NIST SP 800-160 Vol. 2"],
        resources: [
            { tag: "GUIDE", title: "IEC 62443 zones and conduits, from drawing to firewall rule" },
            { tag: "PERSPECTIVE", title: "The vendor connection nobody closed" },
            { tag: "RESEARCH", title: "Post-quantum readiness for assets that run until 2045" },
        ],
    },
    "incident-readiness": {
        index: "03 /04",
        title: "Incident Readiness.",
        headline: "Rehearse the incident before it happens.",
        intro: "We write OT incident plans with your operators, test them in exercises and prove you can restore a controller from backup. Each person knows their part, and the plan still works when the network is down.",
        primaryCta: "Plan an exercise",
        facts: [
            { label: "Exercises", value: "Tabletop and technical" },
            { label: "Who takes part", value: "Operations, IT, leadership" },
            { label: "You keep", value: "Tested playbooks" },
        ],
        problemTitle: "Most incident plans were written for IT.",
        problems: [
            { title: "The wrong first move", text: "Isolating a network the way IT would can trip a process that was running safely." },
            { title: "No offline copy", text: "A plan stored on the network that was just encrypted cannot be opened." },
            { title: "Backups never restored", text: "PLC logic and HMI projects are often backed up and never test-restored." },
            { title: "Leaders decide without the picture", text: "Executives are asked to shut a plant down with no clear view of what that costs." },
        ],
        capabilities: [
            { title: "OT incident response plan", text: "Playbooks for the scenarios that matter to your process, with decision rights written down." },
            { title: "Tabletop exercises", text: "Scenario sessions for operators, engineers and executives, scored against your own plan." },
            { title: "Recovery planning", text: "Backup, restore and manual-operation procedures, tested on real equipment." },
            { title: "Threat-informed scenarios", text: "Exercises built from MITRE ATT&CK for ICS techniques seen against your sector." },
            { title: "Incident support", text: "Senior OT help on call during an incident, working with your team and your forensic provider." },
            { title: "Exposure monitoring", text: "Regular checks for leaked credentials and internet-exposed OT services linked to your sites." },
        ],
        steps: [
            { title: "Scenarios", text: "Pick three to five that matter most to your process." },
            { title: "Plan", text: "Write or update the playbooks and decision rights." },
            { title: "Exercise", text: "Run a tabletop, then a technical drill." },
            { title: "Restore", text: "Prove a real restore of logic and HMI projects." },
            { title: "Improve", text: "Feed lessons into the plan and the Ledger." },
        ],
        mappedTo: ["NIST SP 800-61", "NIST SP 800-82", "MITRE ATT&CK for ICS", "NCA OTCC"],
        resources: [
            { tag: "GUIDE", title: "Running an OT tabletop exercise your control room takes seriously" },
            { tag: "GUIDE", title: "NCA OTCC-1:2022 for utility operators: what auditors ask to see" },
            { tag: "PERSPECTIVE", title: "What to report to the board instead of alert counts" },
        ],
    },
    compliance: {
        index: "04 /04",
        title: "Compliance.",
        headline: "Show your regulator evidence taken from the network itself.",
        intro: "We assess your OT controls against NCA OTCC, UAE IAS, IEC 62443 or NIS2, map them into one control set, and build the evidence from what is actually running.",
        primaryCta: "Start a gap assessment",
        facts: [
            { label: "Frameworks", value: "NCA OTCC, UAE IAS, IEC 62443, NIS2" },
            { label: "You keep", value: "Gap report and evidence pack" },
            { label: "Delivery", value: "Principal-led" },
        ],
        problemTitle: "Audits ask for proof that questionnaires cannot give.",
        problems: [
            { title: "Self-assessed answers", text: "Questionnaire answers often differ from what is running on the network." },
            { title: "Several regulators at once", text: "Group companies report to more than one authority, each with its own control set." },
            { title: "Evidence goes stale", text: "A gap report done once a year is out of date by the next audit." },
            { title: "Findings without owners", text: "Gaps close slowly when nobody in operations is named against them." },
        ],
        capabilities: [
            { title: "Gap assessment", text: "Your OT controls measured against the framework your regulator uses." },
            { title: "Control mapping", text: "One control set mapped across NCA OTCC, UAE IAS, IEC 62443 and ISO/IEC 27001, so evidence is collected once." },
            { title: "Evidence packs", text: "Evidence tied to observed assets and traffic, organised the way auditors ask for it." },
            { title: "Policies and procedures", text: "OT security policies written for the plant and reviewed with operations." },
            { title: "NIS2 readiness", text: "Scoping and gap work for operators in the EU, delivered by our Estonia team." },
            { title: "Remediation tracking", text: "Each finding gets an owner and a due date, tracked in the Consequence Ledger." },
        ],
        steps: [
            { title: "Scope", text: "Frameworks, entities and sites in scope." },
            { title: "Assess", text: "Gap analysis against each control." },
            { title: "Map", text: "One control set across frameworks." },
            { title: "Remediate", text: "Owners and dates for every gap." },
            { title: "Evidence", text: "An audit-ready pack, refreshed before each review." },
        ],
        mappedTo: ["NCA OTCC-1:2022", "NCA ECC", "UAE IAS", "IEC 62443-2-1", "ISO/IEC 27001", "NIS2"],
        resources: [
            { tag: "GUIDE", title: "NCA OTCC-1:2022 for utility operators: what auditors ask to see" },
            { tag: "GUIDE", title: "IEC 62443 zones and conduits, from drawing to firewall rule" },
            { tag: "NEWS", title: "Introducing CIPHER" },
        ],
    },
};
