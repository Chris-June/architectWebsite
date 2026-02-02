"use client";

import { motion } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const links = ["Work", "Studio", "Process", "Insights", "Contact"];

export function Navigation() {
    const scrollProgress = useScrollProgress();
    const sectionIndex = Math.min(Math.floor(scrollProgress * 7), 6);

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-10"
        >
            <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-8 h-8 border border-foreground flex items-center justify-center font-black italic text-xs group-hover:bg-foreground group-hover:text-background transition-all">
                    A
                </div>
                <span className="text-xs font-black uppercase tracking-[0.4em] italic leading-none">Axis</span>
            </div>

            <div className="hidden md:flex items-center gap-12 bg-white/5 backdrop-blur-xl px-10 py-5 border border-white/10">
                {links.map((link, i) => {
                    const isActive = sectionIndex === i || (link === "Work" && sectionIndex === 1) || (link === "Studio" && sectionIndex === 2);
                    return (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="relative flex flex-col items-center group overflow-hidden"
                        >
                            <span className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-all duration-500 ${isActive ? 'text-primary translate-y-[-2px] italic' : 'text-muted-foreground'}`}>
                                {link}
                            </span>
                            {isActive && (
                                <motion.div
                                    layoutId="nav-rule"
                                    className="absolute bottom-0 w-full h-[1px] bg-primary"
                                />
                            )}
                        </a>
                    );
                })}
            </div>

            <button className="px-6 py-2 border border-foreground/10 text-[9px] tracking-[0.2em] font-bold uppercase hover:bg-foreground hover:text-background transition-all">
                Project Index [012]
            </button>
        </motion.nav>
    );
}
