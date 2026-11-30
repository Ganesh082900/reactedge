"use client";

import Link from "next/link";
import { SITE } from "@/content/site";
import { NAV_ITEMS } from "@/lib/navigation";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://reactedge.com";
const PROMPT = encodeURIComponent(
    `Summarize what ${SITE.name} does, its platform and solutions, based on ${SITE_URL}`
);

const AI_LINKS = [
    { name: "Claude", href: `https://claude.ai/new?q=${PROMPT}`, icon: "/icons/ai-claude.svg" },
    { name: "ChatGPT", href: `https://chatgpt.com/?q=${PROMPT}`, icon: "/icons/ai-openai.svg" },
    { name: "Perplexity", href: `https://www.perplexity.ai/search?q=${PROMPT}`, icon: "/icons/ai-perplexity.svg" },
    { name: "Google", href: `https://www.google.com/search?udm=50&q=${PROMPT}`, icon: "/icons/ai-google.svg" },
];

const SOCIALS = [
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/company/reactedge",
        path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.05c.53-1 1.83-2 3.77-2 4.03 0 4.78 2.65 4.78 6.1V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V21h-4V9.75Z",
    },
    {
        name: "X",
        href: "https://twitter.com/reactedge",
        path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z",
    },
];

const LOGO_PATH = "M471.88,601.96l-74.25-74.25v85.18h-35.82v-146.34h124.26c15.23,0,27.58,12.35,27.58,27.58v30.97h-35.69v-22.73h-55l64.5,64.5c6.72,6.72,15.84,10.5,25.35,10.5h.59v35.82h-14.37c-10.18,0-19.95-4.04-27.15-11.24Z";

const navLink = "text-2xl leading-tight hover:text-white transition-colors";

function Group({ title, items }: { title: string; items?: { title: string; href: string }[] }) {
    return (
        <div>
            <h3 className="text-2xl leading-tight">
                {title}
                {items && <sup className="text-[10px] ml-0.5">{items.length}</sup>}
            </h3>
            <ul>
                {items?.map((c) => (
                    <li key={c.href} className="flex items-start gap-3">
                        <span className="font-mono text-xs mt-2 opacity-80" aria-hidden="true">&#8627;</span>
                        <Link href={c.href} className={navLink}>{c.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Footer() {
    const mono = "font-mono text-[10px] uppercase tracking-wider";
    const find = (t: string) => NAV_ITEMS.find((i) => i.title === t);
    const platform = find("Platform");
    const solutions = find("Solutions");
    const about = find("About");
    const extras = ["Insights", "Contact"].map(find).filter(Boolean) as NonNullable<ReturnType<typeof find>>[];
    const legal = find("Legal")?.children ?? [];

    return (
        <footer id="site-footer" className="bg-shift-blue text-shift-white">
            <div className="px-4 md:px-8 pt-3 pb-8 flex items-start justify-between gap-6">
              
            </div>

            <div className="mx-4 md:mx-8 rounded-md bg-shift-dark text-shift-orange p-6 md:p-10 lg:px-10 flex flex-col">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
                    <Link href="/" aria-label={SITE.name} className="block w-8 h-8">
                        <svg viewBox="360 460 160 160" fill="currentColor" className="w-8 h-8" aria-hidden="true">
                            <path d={LOGO_PATH} />
                        </svg>
                    </Link>
                    {platform && (
                        <Link href={platform.href ?? "/"} className={navLink}>{platform.title}</Link>
                    )}
                    {solutions && <Group title={solutions.title} items={solutions.children} />}
                    {about && (
                        <div>
                            <Group title={about.title} items={about.children} />
                            {extras.map((e) => (
                                <Link key={e.title} href={e.href ?? "/"} className={`${navLink} block`}>{e.title}</Link>
                            ))}
                        </div>
                    )}
                </div>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
                    <div className="space-y-5">
                        <div>
                            <p className={`${mono} mb-2`}>Get AI Summaries</p>
                            <div className="flex items-center gap-3">
                                {AI_LINKS.map((a) => (
                                    <a
                                        key={a.name}
                                        href={a.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Summarize ${SITE.name} with ${a.name}`}
                                        title={a.name}
                                        className="flex h-8 w-8 items-center justify-center rounded-md bg-white/15 hover:bg-white/30 transition-colors"
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={a.icon} alt="" className="h-4 w-4" />
                                    </a>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            {SOCIALS.map((s) => (
                                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="hover:text-white transition-colors">
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d={s.path} /></svg>
                                </a>
                            ))}
                        </div>
                    </div>
                    <div />
                    <p className={`${mono} max-w-[14rem]`}>{SITE.footerTagline}</p>
                    <div className={`${mono} space-y-1`}>
                        <p>{SITE.contact.phone}</p>
                        <a href={`mailto:${SITE.contact.email}`} className="block hover:text-white">{SITE.contact.email}</a>
                        {SITE.contact.address.map((line) => (
                            <p key={line}>{line}</p>
                        ))}
                        <p>{SITE.contact.regions}</p>
                    </div>
                </div>

                <div
                    aria-hidden="true"
                    className="select-none mt-10 text-center font-bold leading-[0.85] tracking-tighter whitespace-nowrap text-[clamp(3rem,17vw,16rem)]"
                >
                    {SITE.name}
                </div>
            </div>

            <div className={`${mono} px-4 md:px-8 py-3 grid grid-cols-2 lg:grid-cols-4 gap-2`}>
                <p>&copy; {SITE.year} {SITE.legalName}</p>
                {legal.map((l) => (
                    <Link key={l.href} href={l.href} className="hover:underline">{l.title}</Link>
                ))}
            </div>
        </footer>
    );
}