"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type Props = {
    children: ReactNode;
    as?: ElementType;
    from?: "up" | "left" | "right" | "scale";
    delay?: number;
    className?: string;
};

export default function Reveal({ children, as: Tag = "div", from = "up", delay = 0, className = "" }: Props) {
    const ref = useRef<HTMLElement>(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true);
                    io.disconnect();
                }
            },
            { threshold: 0.15 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            style={{ transitionDelay: `${delay}s` }}
            className={`rv rv-${from} ${shown ? "rv-in" : ""} ${className}`}
        >
            {children}
        </Tag>
    );
}