import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Trophy, Medal, Award } from 'lucide-react';
import { publications, achievements } from '../data/resume';

const placeIcons = {
  1: Trophy,
  2: Medal,
  3: Award,
};

const placeColors = {
  1: 'from-amber-400 to-yellow-500',
  2: 'from-slate-300 to-slate-400',
  3: 'from-amber-600 to-orange-500',
};

export default function PublicationsSection() {
  return (
    <section id="publications" className="py-20 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-indigo-600 font-semibold text-sm tracking-wider uppercase mb-4 block">
            Research & Recognition
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Publications & Achievements
          </h2>
        </motion.div>

        {/* Publications Grid */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
              <FileText className="w-5 h-5 text-indigo-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Published Research</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {publications.map((pub, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-gradient-to-br from-slate-50 to-indigo-50/50 rounded-2xl p-6 h-full border border-slate-100 hover:border-indigo-200 hover:shadow-lg transition-all">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <FileText className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2 leading-tight">
                    {pub.title}
                  </h4>
                  <p className="text-slate-600 text-sm">
                    {pub.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Achievements</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = placeIcons[achievement.place] || Award;
              const color = placeColors[achievement.place] || 'from-amber-500 to-orange-500';
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all relative overflow-hidden">
                    <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${color} opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform`} />
                    
                    <div className="relative z-10">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 mb-1">
                        {achievement.title}
                      </h4>
                      <p className="text-slate-600 text-sm">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}