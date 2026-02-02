"use client";

import { motion } from "framer-motion";

const principles = [
    { title: "Structural Truth", desc: "Honoring the inherent properties of every material used." },
    { title: "Temporal Design", desc: "Creating spaces that evolve gracefully over decades, not seasons." },
    { title: "Contextual Rift", desc: "Finding the precise tension between landscape and envelope." }
];

export function Philosophy() {
    return (
        <section className="py-40 px-6 md:px-12 lg:px-24 bg-secondary/10">
            <div className="max-w-7xl mx-auto architectural-grid">
                <div className="col-span-12 lg:col-span-5 space-y-24">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="space-y-4"
                    >
                        <span className="caption text-primary">03 / The Charter</span>
                        <h2 className="mb-0">MATERIAL <br /> WALL.</h2>
                    </motion.div>

                    <div className="space-y-16">
                        {principles.map((p, i) => (
                            <motion.div
                                key={p.title}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.2 }}
                                className="group"
                            >
                                <div className="flex items-center gap-6 mb-4">
                                    <span className="text-[10px] font-bold opacity-30">0{i + 1}</span>
                                    <h3 className="mb-0 group-hover:font-medium transition-all group-hover:tracking-tighter">{p.title}</h3>
                                </div>
                                <div className="pl-10">
                                    <p className="text-sm text-muted-foreground max-w-xs">{p.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-7 flex flex-col justify-center space-y-20 border-l border-border pl-12 lg:pl-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        <p className="text-xl md:text-2xl leading-relaxed text-foreground font-light italic">
                            Architecture is the intersection of logic and poetry. We don't just build enclosures; we curate the environmental variables that define human perception.
                        </p>
                        <p className="text-muted-foreground max-w-lg leading-loose">
                            Our studio operates on the belief that a well-designed space can reduce cognitive load and enhance the qualitative aspects of daily life. We prioritize depth, texture, and technical transparency in every set of drawings.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="pt-12"
                    >
                        <div className="flex items-center gap-6 mb-4">
                            <div className="w-12 h-[1px] bg-primary" />
                            <span className="caption text-[10px] text-primary">Senior Associate</span>
                        </div>
                        <p className="text-xs uppercase tracking-[0.4em] font-black italic opacity-40">AXIS ARCHITECTURAL CONSENSUS</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
