//portfolio/src/components/Projects.jsx
import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, ExternalLink, Code, Star } from 'lucide-react';

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce application with payment integration, admin dashboard, real-time inventory management, and user authentication. Built with modern tech stack for optimal performance.',
      longDescription: 'Features include product catalog, shopping cart, order management, payment processing with Stripe, admin panel with analytics, and responsive design.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Express'],
      image: '🛒',
      gradient: 'from-blue-500 to-cyan-500',
      github: 'https://github.com/yourusername/ecommerce',
      live: 'https://your-ecommerce.com',
      stars: 45,
      featured: true
    },
    {
      title: 'AI Chatbot Assistant',
      description: 'Intelligent chatbot using Natural Language Processing and machine learning to provide customer support and automated responses with context awareness.',
      longDescription: 'Implements sentiment analysis, intent recognition, and multi-turn conversations with learning capabilities.',
      tech: ['Python', 'TensorFlow', 'Flask', 'React', 'NLP'],
      image: '🤖',
      gradient: 'from-purple-500 to-pink-500',
      github: 'https://github.com/yourusername/ai-chatbot',
      live: 'https://your-chatbot.com',
      stars: 67,
      featured: true
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management with real-time data visualization, engagement tracking, and performance metrics across multiple platforms.',
      longDescription: 'Integrates with major social platforms, provides insights with interactive charts, and helps optimize content strategy.',
      tech: ['React', 'D3.js', 'Express', 'PostgreSQL', 'Redis'],
      image: '📊',
      gradient: 'from-green-500 to-emerald-500',
      github: 'https://github.com/yourusername/dashboard',
      live: 'https://your-dashboard.com',
      stars: 34,
      featured: true
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with drag-and-drop interface, real-time updates, team collaboration features, and project tracking.',
      longDescription: 'Kanban-style boards, time tracking, notifications, file attachments, and team chat integration.',
      tech: ['React', 'Firebase', 'Tailwind', 'Zustand', 'DnD Kit'],
      image: '✅',
      gradient: 'from-orange-500 to-red-500',
      github: 'https://github.com/yourusername/taskapp',
      live: 'https://your-taskapp.com',
      stars: 28,
      featured: false
    },
    {
      title: 'Weather Forecast App',
      description: 'Real-time weather application with 7-day forecasts, location-based predictions, interactive maps, and severe weather alerts.',
      longDescription: 'Uses multiple weather APIs, provides hourly updates, and includes beautiful data visualizations.',
      tech: ['React', 'OpenWeather API', 'Leaflet', 'Chart.js'],
      image: '🌤️',
      gradient: 'from-sky-500 to-blue-500',
      github: 'https://github.com/yourusername/weather',
      live: 'https://your-weather.com',
      stars: 19,
      featured: false
    },
    {
      title: 'Portfolio Website Generator',
      description: 'No-code portfolio website builder with customizable themes, drag-and-drop editor, and instant deployment capabilities.',
      longDescription: 'Includes pre-built templates, SEO optimization, analytics integration, and custom domain support.',
      tech: ['Next.js', 'TypeScript', 'Prisma', 'Vercel', 'Tailwind'],
      image: '🎨',
      gradient: 'from-pink-500 to-rose-500',
      github: 'https://github.com/yourusername/portfolio-gen',
      live: 'https://your-portfolio-gen.com',
      stars: 52,
      featured: false
    }
  ];

  return (
    <section id="projects" ref={ref} className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-purple-400">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-pink-600 mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A collection of my recent work showcasing various technologies and problem-solving approaches
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onHoverStart={() => setHoveredIndex(i)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative"
            >
              <motion.div
                whileHover={{ y: -10 }}
                className="h-full bg-slate-800/50 rounded-2xl overflow-hidden border border-purple-500/30 backdrop-blur-sm"
              >
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 right-4 z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 + 0.3 }}
                      className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
                    >
                      <Star size={12} fill="white" />
                      Featured
                    </motion.div>
                  </div>
                )}

                {/* Project Image/Icon */}
                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center text-8xl relative overflow-hidden`}>
                  <motion.div
                    animate={{
                      scale: hoveredIndex === i ? 1.2 : 1,
                      rotate: hoveredIndex === i ? 5 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {project.image}
                  </motion.div>
                  
                  {/* Overlay on hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredIndex === i ? 1 : 0 }}
                    className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4"
                  >
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
                    >
                      <Github size={24} />
                    </motion.a>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
                    >
                      <ExternalLink size={24} />
                    </motion.a>
                  </motion.div>
                </div>

                {/* Project Details */}
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-2xl font-bold group-hover:text-purple-400 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-1 text-yellow-500 text-sm">
                      <Star size={16} fill="currentColor" />
                      <span>{project.stars}</span>
                    </div>
                  </div>

                  <p className="text-gray-400 line-clamp-3">
                    {hoveredIndex === i ? project.longDescription : project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4 pt-4 border-t border-purple-500/30">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, x: 5 }}
                      className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors"
                    >
                      <Github size={20} />
                      <span className="text-sm">View Code</span>
                    </motion.a>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, x: 5 }}
                      className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors"
                    >
                      <ExternalLink size={20} />
                      <span className="text-sm">Live Demo</span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full font-semibold"
          >
            <Code size={20} />
            View More Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}