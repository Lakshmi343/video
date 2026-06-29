import React from 'react';
import { motion } from 'framer-motion';

const projectsData = [
  {
    "id": 1,
    "title": "JobKitty.in",
    "category": "Web Development",
    "description": "A job portal connecting candidates and employers, enabling job search, applications, and recruitment management in one platform."
  },
  {
    "id": 2,
    "title": "Intern Training Metering App",
    "category": "Application",
    "description": "An application to manage intern training activities, track progress, and improve communication between trainers and interns."
  },
  {
    "id": 3,
    "title": "MaterMoney Website",
    "category": "Web Development",
    "description": "A web platform with Python API integration for financial monitoring, where I contributed to the frontend development."
  },
  {
    "id": 4,
    "title": "Investment Hospital",
    "category": "Web Development",
    "description": "A medical crowdfunding platform that allows users to raise and donate funds for healthcare needs."
  },
  {
    "id": 5,
    "title": "Temple Seva Portal",
    "category": "Web Development",
    "description": "A digital platform for devotees to book temple services, offerings, and visit schedules online."
  },
  {
    "id": 6,
    "title": "Restaurant Management Software",
    "category": "Application",
    "description": "An application to streamline daily restaurant operations such as order management, billing, and inventory tracking."
  },
  {
    "id": 7,
    "title": "BookMyStills",
    "category": "Web Development",
    "description": "A photographer booking platform that connects users with professional photographers for events and shoots."
  },
  {
    "id": 8,
    "title": "Crime Reporting Portal",
    "category": "Application",
    "description": "An academic security project that enables users to report crimes online and track complaint status."
  },
  {
    "id": 9,
    "title": "Donation App",
    "category": "Web Development",
    "description": "A simple funding application designed to collect and manage donations for various causes."
  },
  {
    "id": 10,
    "title": "Freelance Marketplace",
    "category": "Web Development",
    "description": "A platform where clients and freelancers can connect, post projects, and collaborate on work."
  },
  {
    "id": 11,
    "title": "Rental Platform",
    "category": "Web Development",
    "description": "A full-stack web application for listing and booking rental properties or items."
  },
  {
    "id": 12,
    "title": "Task Manager",
    "category": "Application",
    "description": "A productivity tool to create, manage, and track daily tasks efficiently."
  },
  {
    "id": 13,
    "title": "E-Commerce Module",
    "category": "Web Development",
    "description": "A complete online shopping system with product listing, cart, and order management features."
  },
  {
    "id": 14,
    "title": "ICMS",
    "category": "Application",
    "description": "An integrated college management system to manage student records, academic activities, and administrative tasks."
  },
  {
    "id": 15,
    "title": "CAIMS",
    "category": "Application",
    "description": "A college asset and inventory management system to track resources and manage allocation efficiently."
  },
  {
    "id": 16,
    "title": "ServicesHub",
    "category": "Web Development",
    "description": "A platform to book daily wage workers based on location, making it easier to find local services."
  },
  {
    "id": 17,
    "title": "QuickFixSort",
    "category": "Web Development",
    "description": "An SOS alert and complaint registration system that works based on district-level emergency response."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
};

const Projects = () => {
  return (
    <section id="projects" className="bg-black py-24 px-6 md:px-12 w-full relative overflow-hidden font-sans border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-20 text-center md:text-left flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="inline-block text-xs font-bold text-neutral-400 uppercase tracking-widest px-4 py-2 bg-neutral-900/50 border border-neutral-800 rounded-full mb-6">
              Portfolio
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight">
              Featured Projects
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md text-sm leading-relaxed">
            A showcase of my recent work across web development and application building, solving real-world problems with modern technology.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group relative bg-white border border-neutral-200 shadow-sm rounded-3xl p-8 hover:border-cyan-500/40 hover:shadow-xl transition-all duration-500 flex flex-col h-full"
            >
              {/* Subtle background glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-blue-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:to-blue-500/10 rounded-3xl transition-all duration-500 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col flex-grow">
                <div className="mb-6 flex justify-between items-start">
                  <span className={`text-[10px] md:text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border ${
                    project.category === 'Web Development' 
                      ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' 
                      : 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                  }`}>
                    {project.category}
                  </span>
                  <span className="text-neutral-400 font-mono text-sm font-bold">
                    {project.id.toString().padStart(2, '0')}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-neutral-900 tracking-tight group-hover:text-cyan-600 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out w-full">
                  <div className="overflow-hidden">
                    <p className="text-neutral-600 text-sm leading-relaxed pt-4 pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Decorative View Project Link */}
                <div className="mt-auto overflow-hidden">
                  <div className="flex items-center gap-2 text-sm font-bold text-neutral-500 transition-all duration-500 cursor-pointer w-fit opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 group-hover:text-neutral-900">
                    <span>Explore</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
