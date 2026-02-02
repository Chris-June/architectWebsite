"use client";

import { motion } from "framer-motion";

export function Testimonials() {
    return (
        <section className="py-40 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto architectural-grid">
                <div className="col-span-12 lg:col-span-6 space-y-24">
                    <div className="space-y-4">
                        <span className="caption">06 / The Consensus</span>
                        <h2>CREDIBILITY <br /> WALL.</h2>
                    </div>

                    <div className="space-y-20">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <p className="text-2xl md:text-3xl font-serif leading-tight italic max-w-md">
                                "The Axis team understands that architecture is a long-term conversation with the physical site. Their precision is unmatched."
                            </p>
                            <div className="caption text-[10px]">Head of Design, Ojai Estates</div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-6"
                        >
                            <p className="text-2xl md:text-3xl font-serif leading-tight italic max-w-md">
                                "A studio that prioritizes the qualitative over the decorative. Their structural transparency became our primary marketing asset."
                            </p>
                            <div className="caption text-[10px]">Director, Berlin Cultural Trust</div>
                        </motion.div>
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-6 border-l border-border pl-12 lg:pl-24 pt-20 lg:pt-0">
                    <div className="grid grid-cols-2 gap-y-16 gap-x-8">
                        {[
                            { name: "Global Tech HQ", loc: "San Francisco" },
                            { name: "Museum of Light", loc: "Tokyo" },
                            { name: "Alpine Retreat", loc: "Zermatt" },
                            { name: "Vertical Forest", loc: "Milan" },
                            { name: "Pritzker Archive", loc: "Chicago" },
                            { name: "Desert Pavilion", loc: "Dubai" }
                        ].map((client, i) => (
                            <motion.div
                                key={client.name}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: i * 0.05 }}
                                className="space-y-2"
                            >
                                <span className="caption text-[10px] text-foreground font-black tracking-[0.3em] block italic">{client.name}</span>
                                <span className="caption text-[9px] opacity-40">{client.loc}</span>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-32 p-12 bg-secondary/20 border border-border/10 italic text-sm font-light leading-relaxed">
                        Currently engaging in select commissions for 2026/27. Studio availability is prioritized for institutional and high-density residential ventures.
                    </div>
                </div>
            </div>
        </section>
    );
}
