"use client";

import { motion } from "framer-motion";

export function Contact() {
    return (
        <section id="contact" className="py-40 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto architectural-grid border-t border-border pt-40">
                <div className="col-span-12 lg:col-span-6 space-y-24">
                    <div className="space-y-8">
                        <span className="caption">07 / The Threshold</span>
                        <h2 className="text-6xl md:text-8xl italic uppercase leading-none mb-0">BEGIN THE <br /> <span className="not-italic">QUERY.</span></h2>
                        <p className="max-w-md text-muted-foreground leading-loose">
                            Whether you're establishing a new built environment or looking for a structural critique, our studio is available for global consultation.
                        </p>
                    </div>

                    <div className="space-y-12">
                        <div className="space-y-4">
                            <span className="caption text-[10px] opacity-40">Direct Communication</span>
                            <div className="hairline max-w-xs" />
                            <a href="mailto:studio@axis-arch.com" className="text-2xl font-serif italic hover:text-primary transition-colors">studio@axis-arch.com</a>
                        </div>

                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <span className="caption text-[10px] opacity-40">London Studio</span>
                                <p className="text-xs uppercase font-bold mt-2">12 Clerkenwell Green <br /> EC1R 0DP</p>
                            </div>
                            <div>
                                <span className="caption text-[10px] opacity-40">Berlin Office</span>
                                <p className="text-xs uppercase font-bold mt-2">Auguststraße 14 <br /> 10117 Berlin</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="bg-white/5 backdrop-blur-xl border border-border p-12 space-y-10"
                    >
                        <div className="space-y-2">
                            <label className="caption text-[9px]">Sender Identification</label>
                            <input type="text" placeholder="Your Name" className="w-full bg-transparent border-b border-border py-3 outline-none focus:border-primary transition-colors text-sm font-light" />
                        </div>
                        <div className="space-y-2">
                            <label className="caption text-[9px]">Project Coordinates</label>
                            <input type="text" placeholder="Location / Nature of Query" className="w-full bg-transparent border-b border-border py-3 outline-none focus:border-primary transition-colors text-sm font-light" />
                        </div>
                        <div className="space-y-2">
                            <label className="caption text-[9px]">The Intent</label>
                            <textarea rows={4} placeholder="Describe the spatial challenge" className="w-full bg-transparent border-b border-border py-3 outline-none focus:border-primary transition-colors text-sm font-light resize-none" />
                        </div>

                        <button className="w-full py-5 bg-foreground text-background text-[10px] tracking-[0.5em] uppercase font-black hover:bg-primary transition-colors italic">
                            Transmit Inquiry
                        </button>
                    </motion.div>
                </div>
            </div>

            <footer className="mt-40 border-t border-border pt-12 flex flex-col md:flex-row justify-between items-center gap-8 opacity-20">
                <span className="caption text-[9px] font-black italic">AXIS ARCHITECTURAL STUDIO © 2026 ARCHIVE</span>
                <div className="flex gap-12 caption text-[9px] font-black">
                    <span>STRUCTURE</span>
                    <span>CONTEXT</span>
                    <span>TRUST</span>
                </div>
            </footer>
        </section>
    );
}
