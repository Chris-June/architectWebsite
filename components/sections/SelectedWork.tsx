"use client";

import { motion } from "framer-motion";

const projects = [
    { title: "The Obsidian Pavilion", location: "Ojai, CA", type: "Residential", year: "2023", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800" },
    { title: "Glass House V2", location: "Surrey, UK", type: "Institutional", year: "2022", img: "https://images.unsplash.com/photo-1600607687940-4e524cb35a36?q=80&w=800" },
    { title: "Mono Monolith", location: "Berlin, DE", type: "Commercial", year: "2021", img: "https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?q=80&w=800" },
    { title: "The Vertical Rift", location: "Tokyo, JP", type: "Interior", year: "2024", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800" }
];

export function SelectedWork() {
    return (
        <section className="py-32 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mb-32 flex justify-between items-end border-b border-border pb-12"
                >
                    <div>
                        <span className="caption mb-4 block underline underline-offset-8 decoration-primary/30">Select Archive</span>
                        <h2>GALLERY CORRIDOR.</h2>
                    </div>
                    <p className="caption text-[10px] hidden md:block">Hover to focus architectural massing</p>
                </motion.div>

                <div className="architectural-grid">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`col-span-12 md:col-span-6 group cursor-pointer ${i % 2 !== 0 ? 'md:mt-32' : ''}`}
                        >
                            <div className="aspect-[4/5] bg-muted/20 overflow-hidden relative mb-8 grayscale hover:grayscale-0 transition-all duration-700 border border-border/10">
                                <motion.img
                                    whileHover={{ scale: 1.05 }}
                                    src={project.img}
                                    alt={project.title}
                                    className="w-full h-full object-cover opacity-80"
                                />
                                <div className="absolute top-4 right-4 bg-background px-3 py-1 text-[9px] font-bold tracking-widest uppercase border border-border">
                                    {project.year}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center group-hover:translate-x-2 transition-transform duration-500">
                                    <h3 className="mb-0 group-hover:italic">{project.title}</h3>
                                    <span className="caption text-[10px]">{project.type}</span>
                                </div>
                                <div className="hairline group-hover:bg-primary transition-colors" />
                                <p className="caption text-[10px] leading-none">{project.location}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-40 flex justify-center">
                    <button className="caption hover:text-foreground transition-colors group flex items-center gap-4">
                        View All Commissions
                        <div className="w-12 h-[1px] bg-border group-hover:w-20 group-hover:bg-primary transition-all duration-500" />
                    </button>
                </div>
            </div>
        </section>
    );
}
