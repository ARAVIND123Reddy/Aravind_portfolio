import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Cpu, Leaf } from 'lucide-react';
import { projects } from '../data/resume';

const iconMap = {
  'Big Mart Sales Prediction': TrendingUp,
  'Text to Image Generator': Cpu,
  'Agriculture Yield Prediction': Leaf,
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-indigo-600 font-semibold text-sm tracking-wider uppercase mb-4 block">
            Featured Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Projects & Innovations
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Real-world applications of data science and machine learning that solve meaningful problems
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = iconMap[project.title] || TrendingUp;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group"
              >
                <div className="bg-slate-50 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                  <div className={`bg-gradient-to-br ${project.color} p-6 relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-medium text-white/80 bg-white/20 px-3 py-1 rounded-full">
                          {project.category}
                        </span>
                        <span className="text-xs text-white/70">{project.date}</span>
                      </div>
                      <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white">{project.title}</h3>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-slate-600 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mb-6 flex-1">
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Key Achievements</p>
                      <ul className="space-y-2">
                        {project.impact.map((point, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-white rounded-lg text-xs font-medium text-slate-600 border border-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}