"use client";

import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative h-screen flex items-center px-6 md:px-12 lg:px-24">
            <div className="w-full architectural-grid pt-20">
                <div className="col-span-12 lg:col-span-6 flex flex-col justify-between h-full py-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="mb-4">AXIS <br /> STUDIO.</h1>
                        <p className="caption mb-8">Spatial Narrative & Built Environment</p>

                        <div className="space-y-4 max-w-xs">
                            <p className="text-sm font-medium">EST. 1998 • LONDON, UK</p>
                            <div className="hairline" />
                            <div className="flex gap-4">
                                <span className="caption text-[10px]">Residential</span>
                                <span className="caption text-[10px]">Institutional</span>
                                <span className="caption text-[10px]">Interior</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="col-span-12 lg:col-span-6 flex flex-col justify-end lg:items-end py-12 text-left lg:text-right">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                    >
                        <h2 className="text-4xl md:text-6xl mb-12 font-serif italic font-light leading-tight">
                            Designing the <br />
                            <span className="not-italic">silent dialogue</span> <br />
                            between structure <br />
                            and light.
                        </h2>

                        <button className="px-12 py-4 border border-foreground text-xs uppercase tracking-[0.3em] font-bold hover:bg-foreground hover:text-background transition-all">
                            View Work
                        </button>
                    </motion.div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
            >
                <span className="caption text-[10px]">Scroll to enter the vault</span>
                <div className="w-[1px] h-12 bg-border animate-pulse" />
            </motion.div>
        </section>
    );
}
