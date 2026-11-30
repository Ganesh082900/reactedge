"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS, getNavCount } from "@/lib/navigation";
import Link from "next/link";

export default function MenuOverlay({
    open,
    setOpen,
}: {
    open: boolean;
    setOpen: (v: boolean) => void;
}) {
    const [expanded, setExpanded] = useState<string | null>(null);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
    }, [open, setOpen]);

    const handleClose = () => setOpen(false);
    const itemClass = "block text-5xl sm:text-6xl font-medium tracking-[-0.03em] leading-[0.95] hover:text-shift-blue transition-colors";

    return (
        <div
            className={`fixed inset-0 z-50 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        >
            <div className="absolute inset-0 bg-black/30 backdrop-blur-md" onClick={handleClose} />

            <div
                className={`absolute top-4 right-4 w-[calc(100%-2rem)] sm:w-[500px] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-md bg-shift-ice text-shift-dark px-8 pt-6 pb-10 shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
                ${open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"}`}
            >
                <div className="flex justify-end">
                    <button
                        onClick={handleClose}
                        className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider"
                    >
                        <span aria-hidden="true">&#10005;</span> Close
                    </button>
                </div>

                <nav className="mt-16">
                    {NAV_ITEMS.map((item) => (
                        <div key={item.title}>
                            {item.href && !item.children ? (
                                <Link href={item.href} onClick={handleClose} className={itemClass}>
                                    {item.title}
                                </Link>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => setExpanded(expanded === item.title ? null : item.title)}
                                    aria-expanded={expanded === item.title}
                                    className={`${itemClass} text-left`}
                                >
                                    {item.title}
                                    <sup className="ml-1 align-super text-base font-normal">{getNavCount(item)}</sup>
                                </button>
                            )}

                            {item.children && (
                                <div
                                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                        expanded === item.title ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                    }`}
                                >
                                    <ul className="overflow-hidden">
                                        <li className="h-2" aria-hidden="true" />
                                        {item.children.map((child, i) => (
                                            <li
                                                key={child.href}
                                                className="flex items-start gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                                                style={{
                                                    transform: expanded === item.title ? "translateY(0)" : "translateY(-8px)",
                                                    transitionDelay: expanded === item.title ? `${i * 60}ms` : "0ms",
                                                }}
                                            >
                                                <span className="mt-1 font-mono text-sm" aria-hidden="true">&#8627;</span>
                                                <Link
                                                    href={child.href}
                                                    onClick={handleClose}
                                                    tabIndex={expanded === item.title ? 0 : -1}
                                                    className="text-2xl tracking-[-0.02em] leading-snug hover:text-shift-orange transition-colors"
                                                >
                                                    {child.title}
                                                </Link>
                                            </li>
                                        ))}
                                        <li className="h-2" aria-hidden="true" />
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </nav>
            </div>
        </div>
    );
}
