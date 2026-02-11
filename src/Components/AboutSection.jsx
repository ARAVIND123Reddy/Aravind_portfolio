import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, FileText, Briefcase } from 'lucide-react';
import { personalInfo, stats } from '../data/resume';

const iconMap = {
  'Publications': FileText,
  'Major Awards': Award,
  'Projects': Briefcase,
  'CGPA': GraduationCap,
};

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Visual Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-indigo-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
                  <div className="absolute bottom-0 left-0 w-60 h-60 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
                </div>
                
                <div className="relative z-10">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl md:text-5xl font-bold mb-6">
                    AK
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">{personalInfo.fullName}</h3>
                  <p className="text-indigo-100 mb-4">B.Tech Computer Science</p>
                  <p className="text-sm text-indigo-200">
                    Kalasalingam Academy of Research and Education
                  </p>
                </div>
              </div>

              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute -bottom-4 -right-4 bg-amber-400 text-amber-900 px-4 py-2 rounded-full font-semibold text-sm shadow-lg"
              >
                🎓 Class of 2025
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-indigo-600 font-semibold text-sm tracking-wider uppercase mb-4 block">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Passionate about building{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                intelligent solutions
              </span>
            </h2>
            
            <div className="space-y-4 text-slate-600 text-lg leading-relaxed mb-8">
              <p>
              I am a passionate Data Analyst with strong skills in Python, SQL, Power BI, and Excel. 
              I enjoy transforming raw data into meaningful insights and creating dashboards that help 
              businesses make smart decisions.
              </p>
              <p>
              I have worked on real-world data analytics projects such as Zomato Data Analysis, Big Mart Sales 
              Prediction, and Crop Yield Prediction. Through these projects, I gained hands-on experience in 
              data cleaning, visualization, and machine learning.
              </p>
              <p>
              As a Computer Science graduate certified in Oracle Cloud Infrastructure and Data Analytics, 
    I         am eager to start my career as a Data Analyst and contribute to data-driven decision-making 
              in a growing organization.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => {
                const Icon = iconMap[stat.label] || FileText;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-slate-50 rounded-2xl p-4 text-center hover:bg-indigo-50 transition-colors group"
                  >
                    <Icon className="w-5 h-5 mx-auto mb-2 text-indigo-600 group-hover:scale-110 transition-transform" />
                    <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                    <div className="text-xs text-slate-500">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}