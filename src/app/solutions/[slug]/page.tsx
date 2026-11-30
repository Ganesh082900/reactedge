import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SOLUTIONS_SECTION } from "@/content/site";
import { SOLUTION_PAGES } from "@/content/solutions";
import { generateSEO } from "@/lib/seo";
import AnimatedHeading from "@/components/atoms/AnimatedHeading";
import Reveal from "@/components/atoms/Reveal";

const solutions = SOLUTIONS_SECTION.cards;
const mono = "font-mono text-[11px] uppercase tracking-wider";

export function generateStaticParams() {
    return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const solution = solutions.find((s) => s.slug === slug);
    return solution
        ? generateSEO({ title: solution.title, description: solution.detail, url: `/solutions/${slug}` })
        : {};
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const solution = solutions.find((s) => s.slug === slug);
    const page = SOLUTION_PAGES[slug];
    if (!solution || !page) notFound();

    return (
        <div className="bg-shift-white text-shift-dark">
            {/* HERO */}
            <section className="relative min-h-screen bg-shift-blue text-shift-white px-6 md:px-8 pt-40 pb-28 flex flex-col justify-between">
                <Reveal from="right" delay={0.5} className="md:absolute md:top-36 md:right-8 w-full md:w-[360px] bg-shift-orange text-shift-dark p-8 space-y-6">
                    <h2 className="text-2xl leading-tight font-medium tracking-tight">{page.headline}</h2>
                    <p className={`${mono} leading-relaxed`}>{page.intro}</p>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/contact" className={`${mono} rounded-full bg-shift-dark text-shift-white px-5 py-3`}>
                            {page.primaryCta}
                        </Link>
                        <Link href="/platform" className={`${mono} rounded-full border border-shift-dark px-5 py-3`}>
                            Explore the platform
                        </Link>
                    </div>
                </Reveal>
                <AnimatedHeading as="h1" mode="lines" delay={0.2} text={slug === "incident-readiness" ? ["Incident", "Readiness."] : slug === "ot-assessment" ? ["OT", "Assessment."] : page.title} className="text-[clamp(56px,11vw,190px)] font-medium leading-[1] tracking-[-0.04em] mt-auto" />
            </section>

            {/* FACT STRIP */}
            <section className="grid grid-cols-1 md:grid-cols-[2fr_1fr] min-h-[60vh]">
                <div className="bg-shift-ice p-8 md:p-12 flex items-end">
                    <dl className="grid sm:grid-cols-3 gap-8 w-full">
                        {page.facts.map((f, i) => (
                            <Reveal key={f.label} from="up" delay={i * 0.12}>
                                <dt className={`${mono} opacity-60 mb-2`}>{f.label}</dt>
                                <dd className="text-xl leading-snug text-shift-dark">{f.value}</dd>
                            </Reveal>
                        ))}
                    </dl>
                </div>
                <div className="bg-shift-gray text-shift-white p-8 md:p-12">
                    <p className={`${mono} mb-6`}>The problem</p>
                    <AnimatedHeading as="p" text={page.problemTitle} className="text-3xl leading-tight tracking-tight font-medium" />
                </div>
            </section>

            {/* PROBLEMS */}
            <section className="px-6 md:px-8 py-24 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-shift-dark/15">
                {page.problems.map((p, i) => (
                    <Reveal key={p.title} from="up" delay={i * 0.12} className="bg-shift-white p-8 min-h-[260px] flex flex-col justify-between">
                        <h3 className="text-2xl leading-tight text-shift-dark tracking-tight">{p.title}</h3>
                        <p className={`${mono} leading-relaxed`}>{p.text}</p>
                    </Reveal>
                ))}
            </section>

            {/* CAPABILITIES */}
            <section className="px-6 md:px-8 py-24">
                <AnimatedHeading text="Capabilities." mode="words" className="text-[clamp(40px,7vw,110px)] font-medium tracking-[-0.04em] leading-none mb-16 text-shift-dark" />
                <ul className="border-t border-shift-dark/20">
                    {page.capabilities.map((c, i) => (
                        <Reveal as="li" key={c.title} from="left" className="grid md:grid-cols-[80px_1fr_1.2fr] gap-4 md:gap-8 py-8 border-b border-shift-dark/20">
                            <span className={mono}>{String(i + 1).padStart(2, "0")}</span>
                            <h3 className="text-2xl md:text-3xl leading-tight text-shift-dark tracking-tight">{c.title}</h3>
                            <p className={`${mono} leading-relaxed`}>{c.text}</p>
                        </Reveal>
                    ))}
                </ul>
            </section>

            {/* HOW IT RUNS */}
            <section className="px-6 md:px-8 pb-24">
                <AnimatedHeading text="How an engagement runs." mode="words" className="text-[clamp(32px,5vw,80px)] font-medium tracking-[-0.04em] leading-none mb-12 text-shift-dark" />
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-shift-dark/15">
                    {page.steps.map((s, i) => (
                        <Reveal key={s.title} from="scale" delay={i * 0.1} className="bg-shift-ice p-6 min-h-[240px] flex flex-col justify-between">
                            <span className={mono}>{String(i + 1).padStart(2, "0")} /{String(page.steps.length).padStart(2, "0")}</span>
                            <div>
                                <h3 className="text-2xl text-shift-dark mb-3">{s.title}</h3>
                                <p className={`${mono} leading-relaxed`}>{s.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
                <div className="mt-12 flex flex-wrap items-center gap-3">
                    <span className={`${mono} mr-2`}>Mapped to</span>
                    {page.mappedTo.map((m) => (
                        <span key={m} className={`${mono} border border-shift-dark/40 rounded-full px-4 py-2`}>{m}</span>
                    ))}
                </div>
            </section>

            {/* RESOURCES */}
            <section className="px-6 md:px-8 pb-24">
                <AnimatedHeading text="Resources." mode="words" className="text-[clamp(32px,5vw,80px)] font-medium tracking-[-0.04em] leading-none mb-12 text-shift-dark" />
                <div className="grid md:grid-cols-3 gap-6">
                    {page.resources.map((r, i) => (
                        <Reveal key={r.title} from="up" delay={i * 0.15}>
                        <Link href="/insights" className="h-full group bg-shift-blue text-shift-white p-8 min-h-[280px] flex flex-col justify-between hover:bg-shift-orange transition-colors">
                            <span className={mono}>{r.tag}</span>
                            <div>
                                <h3 className="text-2xl leading-tight tracking-tight mb-4">{r.title}</h3>
                                <span className={mono}>Read more &rarr;</span>
                            </div>
                        </Link>
                        </Reveal>
                    ))}
                </div>
            </section>

        </div>
    );
}
