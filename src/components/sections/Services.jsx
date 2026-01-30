import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Smartphone, Globe, Cloud, Layout, Server, Database } from 'lucide-react';
import { useData } from '../../context/DataContext';

const Services = () => {
    const { data } = useData();
    const { services } = data;

    const getIcon = (iconName) => {
        const icons = { Code, Palette, Smartphone, Globe, Cloud, Layout, Server, Database };
        const Icon = icons[iconName] || Code;
        return <Icon size={32} />;
    };

    return (
        <section id="services" className="py-24 bg-black relative">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Expertise</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full"></div>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Comprehensive mechanical, electrical, and plumbing services for modern infrastructure.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services && services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-1 rounded-2xl bg-gradient-to-br from-white/10 to-transparent hover:from-primary/50 hover:to-secondary/50 transition-all duration-500 group"
                        >
                            <div className="bg-dark h-full rounded-xl p-8 relative overflow-hidden">
                                {/* Hover Effect Background */}
                                <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="w-14 h-14 bg-white/5 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    {getIcon(service.icon)}
                                </div>

                                <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
                                <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
