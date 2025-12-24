//src/components/Skills.jsx
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React', level: 90, color: 'from-blue-500 to-cyan-500' },
        { name: 'JavaScript', level: 92, color: 'from-yellow-400 to-amber-500' },
        { name: 'Tailwind CSS', level: 95, color: 'from-cyan-500 to-blue-500' },
        { name: 'HTML/CSS', level: 95, color: 'from-orange-500 to-red-500' }
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', level: 85, color: 'from-green-500 to-emerald-500' },
        { name: 'Python', level: 88, color: 'from-yellow-500 to-orange-500' },
        { name: 'Express.js', level: 82, color: 'from-gray-500 to-slate-600' },
        { name: 'REST APIs', level: 87, color: 'from-blue-600 to-indigo-500' }
      ]
    },
    {
      title: 'Database & Tools',
      skills: [
        { name: 'MongoDB', level: 80, color: 'from-green-600 to-teal-500' },
        { name: 'MySQL', level: 85, color: 'from-blue-600 to-cyan-500' },
        { name: 'Git & GitHub', level: 90, color: 'from-gray-700 to-gray-900' },
        { name: 'Docker', level: 75, color: 'from-blue-500 to-blue-700' }
      ]
    },
    {
      title: 'Additional Skills',
      skills: [
        { name: 'Three.js', level: 75, color: 'from-purple-500 to-pink-500' },
        { name: 'Data Structures', level: 88, color: 'from-red-500 to-orange-500' },
        { name: 'Algorithms', level: 85, color: 'from-indigo-500 to-purple-500' },
        { name: 'Problem Solving', level: 90, color: 'from-pink-500 to-rose-500' }
      ]
    }
  ];

  return (
    <section id="skills" ref={ref} className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-purple-400">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-pink-600 mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="bg-slate-800/50 rounded-2xl p-6 border border-purple-500/30 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold mb-6 text-purple-400">
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-gray-200">
                        {skill.name}
                      </span>
                      <span className="text-purple-400 font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-3 bg-slate-900 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{
                          duration: 1,
                          delay: categoryIndex * 0.1 + skillIndex * 0.1 + 0.3,
                          ease: 'easeOut'
                        }}
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative overflow-hidden`}
                      >
                        <motion.div
                          animate={{
                            x: ['0%', '100%']
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'linear'
                          }}
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl px-8 py-6 backdrop-blur-sm">
            <p className="text-gray-300 text-lg mb-2">
              🚀 Always learning and exploring new technologies
            </p>
            <p className="text-gray-400">
              Currently exploring: Next.js, TypeScript, GraphQL
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}