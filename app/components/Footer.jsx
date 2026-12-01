"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { socialLinks } from "@/app/data/projects";

export default function Footer() {

    const [year, setYear] = useState(null);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    const scrollToTop = (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="border-t border-zinc-900 bg-zinc-950 py-10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <a
                        href="#home"
                        onClick={scrollToTop}
                        className="text-lg font-extrabold tracking-tight text-white"
                    >
                        FAVOUR<span className="text-emerald-400">.</span>
                    </a>
                    <span className="text-zinc-700">|</span>
                    <p className="text-sm text-zinc-500">
                        &copy; {year ?? "2026"} Iwuoha Favour. All rights reserved.
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <a
                        href={socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="text-zinc-400 hover:text-white transition-colors"
                    >
                        <SiGithub className="w-5 h-5" />
                    </a>
                    <a
                        href={socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-zinc-400 hover:text-white transition-colors"
                    >
                        <FaLinkedinIn className="w-5 h-5" />
                    </a>
                    <a
                        href="#home"
                        onClick={scrollToTop}
                        aria-label="Back to top"
                        className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                    >
                        <ArrowUp className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </footer>
    );
}