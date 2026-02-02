"use client";

import { motion } from "framer-motion";

const posts = [
    { title: "The Weight of Concrete in a Paper World", date: "JAN 2024", time: "4 MIN" },
    { title: "Daylight Performance as a Primary Form", date: "DEC 2023", time: "6 MIN" },
    { title: "Urban Density and the Interior Porosity", date: "NOV 2023", time: "5 MIN" }
];

export function Insights() {
    return (
        <section className="py-40 px-6 md:px-12 lg:px-24 bg-white/5">
            <div className="max-w-4xl mx-auto space-y-32">
                <div className="text-center space-y-8">
                    <span className="caption">05 / The Discourse</span>
                    <h2 className="mb-0 italic leading-none">DRAFT NOTES.</h2>
                    <div className="hairline max-w-xs mx-auto opacity-30" />
                </div>

                <div className="space-y-12">
                    {posts.map((post, i) => (
                        <motion.div
                            key={post.title}
                            initial={{ opacity: 0, scale: 0.98 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="group cursor-pointer py-10 border-b border-border hover:bg-black/5 px-8 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
                        >
                            <div className="flex items-center gap-12">
                                <span className="caption text-[10px] opacity-30">0{i + 1}</span>
                                <h3 className="mb-0 group-hover:italic transition-all">{post.title}</h3>
                            </div>
                            <div className="flex gap-8 items-center opacity-40 group-hover:opacity-100 transition-opacity">
                                <span className="caption text-[10px]">{post.date}</span>
                                <div className="w-[1px] h-4 bg-border" />
                                <span className="caption text-[10px] italic">{post.time} READ</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="flex justify-center pt-12">
                    <button className="px-12 py-3 bg-foreground text-background text-[10px] tracking-[0.4em] uppercase font-black hover:scale-105 transition-transform active:scale-95 italic">
                        Access Full Archive
                    </button>
                </div>
            </div>
        </section>
    );
}
