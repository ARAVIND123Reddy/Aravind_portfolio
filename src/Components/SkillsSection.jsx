import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, BarChart3, Brain, Users, Zap } from 'lucide-react';
import { skillCategories, certifications } from '../data/resume';

const iconMap = {
  'Programming': Code,
  'Data & Analytics': BarChart3,
  'Machine Learning': Brain,
  'Technologies': Database,
  'Soft Skills': Users,
  'Analytical': Zap,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100/50 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-indigo-600 font-semibold text-sm tracking-wider uppercase mb-4 block">
            Technical Expertise
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Skills & Technologies
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit built through projects, internships, and certifications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.title] || Code;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className={`${category.bgColor} rounded-2xl p-6 h-full hover:shadow-lg transition-all duration-300 border border-transparent hover:border-white`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{category.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full text-sm font-medium text-slate-700 shadow-sm hover:shadow-md transition-shadow"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-white rounded-2xl p-6 md:p-8 shadow-sm"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-4 text-center">Certifications</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert) => (
              <div 
                key={cert.abbr}
                className={`flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-${cert.color}-50 to-${cert.color}-100 rounded-full border border-${cert.color}-100`}
              >
                <div className={`w-8 h-8 rounded-full bg-${cert.color}-500 flex items-center justify-center text-white text-xs font-bold`}>
                  {cert.abbr}
                </div>
                <span className="text-sm font-medium text-slate-700">{cert.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}