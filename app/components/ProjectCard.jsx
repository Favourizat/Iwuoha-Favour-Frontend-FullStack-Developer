"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, FolderGit2, Image as ImageIcon } from "lucide-react";
import { SiGithub } from "react-icons/si";
import Image from "next/image";

export default function ProjectCard({ project, index }) {
    const [imgError, setImgError] = useState(false);

    const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim() !== "");
    const hasGithubUrl = Boolean(project.githubUrl && project.githubUrl.trim() !== "");

    return (
        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="group flex flex-col rounded-2xl bg-zinc-900/70 border border-zinc-800/90 overflow-hidden hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-300"
        >
            {/* Project Screenshot */}
            <div className="relative aspect-video w-full overflow-hidden bg-zinc-950 border-b border-zinc-800/80">
                {!imgError && project.image ? (
                    <Image
                        src={project.image}
                        alt={`${project.name} screenshot`}
                        fill
                        onError={() => setImgError(true)}
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900">
                        <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 mb-2">
                            <ImageIcon className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-semibold text-zinc-300">{project.name}</p>
                        <p className="text-xs font-mono text-zinc-500 mt-1">
                            Screenshot placeholder ({project.image})
                        </p>
                    </div>
                )}
            </div>

            {/* Card Body */}
            <div className="flex flex-col flex-grow p-6">
                <div className="mb-3">
                    <p className="text-xs font-mono text-emerald-400 mb-1">{project.category}</p>
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                        {project.name}
                    </h3>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed flex-grow">
                    {project.description}
                </p>

                {/* Technologies Used */}
                <div className="mt-5 pt-4 border-t border-zinc-800/70">
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <span
                                key={tech}
                                className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-950 text-zinc-300 border border-zinc-800"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Action Links */}
                <div className="mt-6 flex items-center gap-3">
                    {hasLiveUrl ? (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-colors"
                        >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                        </a>
                    ) : (
                        <span
                            title="Add liveUrl in data/projects.js to enable"
                            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-zinc-800/70 text-zinc-400 border border-zinc-700/70 cursor-not-allowed"
                        >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo (URL Pending)
                        </span>
                    )}

                    {hasGithubUrl ? (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-zinc-950 text-zinc-200 border border-zinc-800 hover:border-zinc-700 hover:text-white transition-colors"
                        >
                            <SiGithub className="w-4 h-4" />
                            View Code
                        </a>
                    ) : (
                        <span
                            title="Add githubUrl in data/projects.js to enable"
                            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-zinc-950/60 text-zinc-500 border border-zinc-800/80 cursor-not-allowed"
                        >
                            <FolderGit2 className="w-4 h-4" />
                            View Code (URL Pending)
                        </span>
                    )}
                </div>
            </div>
        </motion.article>
    );
}