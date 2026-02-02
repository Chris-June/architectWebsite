"use client";

import { motion } from "framer-motion";

const steps = [
    { name: "Site Cartography", desc: "Mapping the latent potential of the topography and environmental data." },
    { name: "Massing Studies", desc: "Iterative exploration of volume, light orientation, and site constraints." },
    { name: "Detail Refinement", desc: "Translating abstract geometry into technical specifications and material truth." },
    { name: "Built Reality", desc: "Precision-led oversight through construction to ensure the original intent holds." }
];

export function Process() {
    return (
        <section className="py-40 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto architectural-grid">
                <div className="col-span-12 lg:col-span-4 sticky top-40 h-fit space-y-8">
                    <span className="caption">04 / The System</span>
                    <h2>SECTION <br /> CUTS.</h2>
                    <p className="text-muted-foreground font-light text-sm italic">
                        The process of distillation. We move through layers of complexity to reach the core intent.
                    </p>
                    <button className="pt-8 text-[10px] tracking-[0.3em] font-bold border-b border-primary/20 pb-2 hover:border-primary transition-all">
                        DOWNLOAD CAPABILITY STATEMENT
                    </button>
                </div>

                <div className="col-span-12 lg:col-span-8 relative">
                    <div className="absolute left-0 top-0 w-[1px] h-full bg-border/20 ml-2" />

                    <div className="space-y-32 pl-12 lg:pl-24">
                        {steps.map((step, i) => (
                            <motion.div
                                key={step.name}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ margin: "-20%" }}
                                className="relative group"
                            >
                                <div className="absolute -left-12 lg:-left-24 top-0 w-8 h-8 flex items-center justify-center">
                                    <div className="w-2 h-2 bg-border group-hover:bg-primary rounded-full transition-colors" />
                                </div>
                                <div className="space-y-6">
                                    <span className="caption text-[10px] opacity-40">Step 0{i + 1}</span>
                                    <h3 className="text-3xl font-serif italic mb-0">{step.name}</h3>
                                    <p className="max-w-md text-muted-foreground leading-loose">{step.desc}</p>
                                    <div className="h-[1px] w-full bg-border/10 group-hover:bg-primary/20 transition-all origin-left duration-700" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
