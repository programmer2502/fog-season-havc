import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { useData } from '../../context/DataContext';

const Experience = () => {
    const { data } = useData();
    const { experience } = data;

    return (
        <section id="experience" className="py-24 bg-black relative">
            {/* Background Decoration */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Journey</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="relative border-l border-white/10 ml-4 md:ml-0 space-y-12 pb-12">
                    {experience && experience.map((job, index) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative md:pl-12 pl-8"
                        >
                            {/* Dot */}
                            <div className="absolute -left-[5px] top-6 w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>

                            <div className="glass p-8 rounded-2xl relative hover:border-primary/30 transition-all duration-300 hover:transform hover:-translate-y-1 group">
                                <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{job.role}</h3>
                                        <div className="text-secondary font-medium text-lg">{job.company}</div>
                                    </div>
                                    <div className="flex items-center text-gray-400 text-sm bg-white/5 px-3 py-1 rounded-full whitespace-nowrap">
                                        <Calendar size={14} className="mr-2" />
                                        {job.period}
                                    </div>
                                </div>
                                <p className="text-gray-400 leading-relaxed">
                                    {job.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
