import Link from "next/link";


export default function Page() {
    return (
        <section className="min-h-screen bg-[#EDEDED] text-[#0A0F1C]">
            <div className="max-w-3xl mx-auto px-6 pt-40 pb-24">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight">License Agreement</h1>
                <p className="mt-6 text-sm opacity-60">Effective Date: October 30, 2026</p>
                <p className="mt-8 text-lg leading-relaxed opacity-70">{intro}</p>

                {sections.map((section) => (
                    <div key={section.title} className="mt-12">
                        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{section.title}</h2>
                        {section.paragraphs?.map((text) => (
                            <p key={text} className="mt-4 text-lg leading-relaxed opacity-70">
                                {text}
                            </p>
                        ))}
                        {section.list && (
                            <ul className="mt-4 list-disc pl-6 space-y-2 text-lg leading-relaxed opacity-70">
                                {section.list.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        )}
                        {section.after && <p className="mt-4 text-lg leading-relaxed opacity-70">{section.after}</p>}
                    </div>
                ))}

                <p className="mt-12 text-lg leading-relaxed opacity-70">
                    See also our{" "}
                    <Link href="/terms-of-use" className="underline">
                        Terms of Use
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy-policy" className="underline">
                        Privacy Policy
                    </Link>
                    .
                </p>
            </div>
        </section>
    );
}
