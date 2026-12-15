"use client";
import { motion } from "framer-motion";
import { Code2, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-gray-950 text-white px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            About <span className="text-blue-400">Me</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base">
            Get to know more about what drives me as a developer and the technical toolkit I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 bg-gray-900/50 p-8 rounded-2xl border border-gray-800/80"
          >
            <h3 className="text-2xl font-semibold text-gray-200">
              Building digital experiences with purpose & precision.
            </h3>
            <p className="text-gray-400 leading-relaxed">
              I specialize in crafting high-performance, accessible, and responsive web applications. My focus is on writing clean, maintainable code using modern frameworks like React and Next.js, styled seamlessly with Tailwind CSS.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Whether I'm building interactive dashboards, component libraries, or sleek user interfaces, I pay close attention to micro-interactions, layout responsiveness, and overall performance.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-4 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-blue-400" />
                <span>Responsive Design</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-blue-400" />
                <span>Clean Code Architecture</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-blue-400" />
                <span>UI/UX Focused</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-blue-400" />
                <span>Performance Optimized</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-gray-200 mb-6">
              My Core Toolkit
            </h3>
            
            <div className="grid grid-cols-1 gap-4">
              {portfolioData.skills.map((skill, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-between hover:border-blue-500/50 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                      <Code2 size={20} />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-200">{skill.name}</h4>
                      <span className="text-xs text-gray-400">{skill.category}</span>
                    </div>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-gray-800 text-gray-300 border border-gray-700">
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}