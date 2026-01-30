export const initialData = {
    hero: {
        name: "FOG SEASON HVAC",
        title: "Heating | Ventilation | Air Conditioning",
        tagline: "Your Comfort, Our Priority - All Seasons Round",
        cta: [
            { label: "Our Projects", link: "#projects", primary: true },
            { label: "Contact Us", link: "#contact", primary: false }
        ],
        socials: [
            { platform: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" },
            { platform: "Twitter", url: "https://twitter.com", icon: "Twitter" },
            { platform: "Facebook", url: "https://facebook.com", icon: "Globe" } // Using Globe as generic web icon
        ]
    },
    about: {
        bio: "We are Fog season HVAC, a premier contracting company dedicated to delivering state-of-the-art Heating, Ventilation, and Air Conditioning solutions. With over a decade of excellence, we specialize in large-scale commercial, residential, and industrial projects, ensuring efficiency, comfort, and sustainability in every build.",
        skills: [
            { name: "HVAC Systems", level: 95 },
            { name: "Electrical Power", level: 90 },
            { name: "Plumbing & Drainage", level: 92 },
            { name: "Fire Protection", level: 98 }
        ],
        image: "https://images.unsplash.com/photo-1581094794329-cd282c0f4448?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", // Industrial/Engineering image
        experienceYears: 15,
        projectsCompleted: 200
    },
    services: [
        {
            id: 1,
            title: "HVAC Solutions",
            description: "Complete heating, ventilation, and air conditioning installation and maintenance for commercial towers.",
            icon: "Cloud" // Metaphor for air
        },
        {
            id: 2,
            title: "Electrical Works",
            description: "High and low voltage distribution, lighting control, and power management systems.",
            icon: "Server" // Metaphor for power/utility
        },
        {
            id: 3,
            title: "Plumbing & Sanitary",
            description: "Advanced water supply, drainage, and sanitary ware installation for large complexes.",
            icon: "Database" // Using Database as a generic 'reservoir/collection' icon since strict plumbing icon might be missing, or 'Layout'
        },
        {
            id: 4,
            title: "Fire Protection",
            description: "Design and installation of fire suppression, sprinklers, and alarm systems.",
            icon: "Smartphone" // Placeholder, maybe exchange icon in component mapping later
        },
        {
            id: 5,
            title: "Building Management",
            description: "Smart building automation and BMS integration for energy efficiency.",
            icon: "Code" // Code implies automation
        },
        {
            id: 6,
            title: "Facility Maintenance",
            description: "24/7 maintenance contracts to ensure your systems run smoothly year-round.",
            icon: "Layout"
        }
    ],
    projects: [
        {
            id: 1,
            title: "Skyline Tower",
            description: "Full MEP execution for a 50-story commercial skyscraper in downtown.",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            tags: ["HVAC", "Electrical", "BMS"],
            github: "#", // Could be project details link
            demo: "#",
            category: "Commercial"
        },
        {
            id: 2,
            title: "City General Hospital",
            description: "Specialized medical gas systems and clean room HVAC for a 500-bed hospital.",
            image: "https://images.unsplash.com/photo-1587351021759-3e566b9af923?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            tags: ["Medical Gas", "HVAC", "Safety"],
            github: "#",
            demo: "#",
            category: "Healthcare"
        },
        {
            id: 3,
            title: "Green Valley Resort",
            description: "Sustainable energy solutions and water recycling systems for an eco-resort.",
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            tags: ["Plumbing", "Solar", "Green"],
            github: "#",
            demo: "#",
            category: "Hospitality"
        }
    ],
    experience: [
        {
            id: 1,
            role: "Regional Expansion",
            company: "Growth Phase",
            period: "2023",
            description: "Opened new operational hubs in three major cities to serve a wider client base."
        },
        {
            id: 2,
            role: "ISO Certification",
            company: "Quality Assurance",
            period: "2020",
            description: "Achieved ISO 9001:2015 certification for Quality Management Systems."
        },
        {
            id: 3,
            role: "Company Founded",
            company: "Inception",
            period: "2010",
            description: "Established with a core team of top engineers to provide specialized MEP services."
        }
    ],
    contact: {
        email: "info@fogseasonhvac.com",
        phone: "+1 555 123 4567",
        location: "Business Bay, Metropolis",
        socials: [
            { platform: "LinkedIn", url: "https://linkedin.com" },
            { platform: "Twitter", url: "https://twitter.com" }
        ]
    }
};
