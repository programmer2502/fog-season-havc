import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { useData } from '../../context/DataContext';

const Projects = () => {
    const { data } = useData();
    const { projects } = data;
    const [filter, setFilter] = useState('All');

    const categories = ['All', ...new Set(projects ? projects.map(p => p.category) : [])];

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(p => p.category === filter);

    return (
        <section id="projects" className="py-24 bg-dark relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                {/* Filter */}
                <div className="flex justify-center space-x-2 md:space-x-4 mb-12 flex-wrap gap-y-4">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border border-transparent ${filter === cat
                                    ? 'bg-primary text-black shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                                    : 'glass text-gray-400 hover:text-white hover:border-white/20'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode='popLayout'>
                        {filteredProjects && filteredProjects.map((project) => (
                            <motion.div
                                layout
                                key={project.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3 }}
                                className="glass rounded-xl overflow-hidden group hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-white/5"
                            >
                                <div className="relative overflow-hidden h-56">
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-60 z-10" />
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />

                                    {/* Overlay Buttons */}
                                    <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4 bg-black/40 backdrop-blur-sm">
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-3 bg-dark/80 text-white rounded-full hover:bg-primary hover:text-black transition-all transform hover:scale-110"
                                            title="View Code"
                                        >
                                            <Github size={22} />
                                        </a>
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-3 bg-dark/80 text-white rounded-full hover:bg-primary hover:text-black transition-all transform hover:scale-110"
                                            title="Live Demo"
                                        >
                                            <ExternalLink size={22} />
                                        </a>
                                    </div>

                                    <div className="absolute top-4 right-4 z-20">
                                        <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-semibold text-white border border-white/10">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                                    <p className="text-gray-400 text-sm mb-4 line-clamp-3 leading-relaxed">{project.description}</p>
                                    <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="text-xs px-2 py-1 bg-white/5 rounded text-gray-300">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
