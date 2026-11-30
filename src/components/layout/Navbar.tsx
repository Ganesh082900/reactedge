"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Hamburger from "./Hamburger";
import MenuOverlay from "./MenuOverlay";

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [pastHero, setPastHero] = useState(false);
    const light = pathname.startsWith("/solutions/") && !open && !pastHero;

    // Solution pages open on a dark hero, so the header is light only until it scrolls away
    useEffect(() => {
        const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    const [overFooter, setOverFooter] = useState(false);

    // Hide the header while the footer (which has its own logo and links) is on screen
    useEffect(() => {
        const footer = document.getElementById("site-footer");
        if (!footer) return;
        const io = new IntersectionObserver(([e]) => setOverFooter(e.isIntersecting), { rootMargin: "0px 0px -85% 0px" });
        io.observe(footer);
        return () => io.disconnect();
    }, []);

    return (
        <>
            <header className={`fixed top-4 left-0 w-full z-50 bg-transparent transition-opacity duration-300 ${overFooter && !open ? "opacity-0 pointer-events-none" : ""}`}>
                <div className="mx-auto px-6 flex justify-between items-center h-[80px]">

                    {/* LOGO */}
                    <Link href="/" onClick={() => setOpen(false)} aria-label="ReActEdge home" className="font-bold text-xl tracking-tight">
                        <Image 
                             
                            src="/images/brand/logo-primary.svg" 
                            alt="ReActEdge Logo"
                            width={350}
                            height={40} className={light ? "brightness-0 invert" : ""}
                        />
                    </Link>

                    {/* MENU */}
                    <button
                        onClick={() => setOpen(!open)}
                        className={`flex items-center gap-6 uppercase text-xs tracking-[0.2em] ${light ? "text-white" : ""}`}
                    >
                        <Hamburger open={open} light={light} />
                        {open ? "Close" : "Menu"}
                    </button>

                </div>
            </header>

            <MenuOverlay open={open} setOpen={setOpen} />
        </>
    );
}