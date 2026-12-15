"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function HeroSection() {
  const words = ["Frontend Developer", "UI Designer", "React & Next.js Coder"];
  const [currentWord, setCurrentWord] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const speed = 120;

  useEffect(() => {
    const word = words[wordIndex];
    const timeout = setTimeout(() => {
      const updatedText = isDeleting
        ? word.substring(0, currentWord.length - 1)
        : word.substring(0, currentWord.length + 1);

      setCurrentWord(updatedText);

      if (!isDeleting && updatedText === word) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && updatedText === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [currentWord, isDeleting, wordIndex]);

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white text-center px-6 pt-20 relative overflow-hidden"
    >
      <div className="absolute w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none -top-20 -left-20"></div>
      <div className="absolute w-[400px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none bottom-10 -right-20"></div>

      <div className="max-w-3xl z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gray-900 border border-gray-800 text-gray-300 text-xs sm:text-sm mb-6"
        >
          <span>👋 Welcome to my digital space</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-6xl font-bold tracking-tight mb-4"
        >
          Hi, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">{portfolioData.name}</span>
        </motion.h1>

        <motion.h2
          className="text-xl sm:text-2xl font-medium h-12 text-gray-400 mb-6 flex items-center justify-center gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span>{currentWord}</span>
          <span className="text-blue-400 animate-pulse">|</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-400 max-w-xl mx-auto text-base sm:text-lg mb-10 leading-relaxed"
        >
          {portfolioData.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all shadow-lg shadow-blue-500/25 group"
          >
            Explore Projects
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white border border-gray-800 font-medium transition-all"
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-5 mt-12 text-gray-400"
        >
          <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 hover:text-blue-400 hover:border-gray-700 transition">
            <Github size={20} />
          </a>
          <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 hover:text-blue-400 hover:border-gray-700 transition">
            <Linkedin size={20} />
          </a>
          <a href={`mailto:${portfolioData.email}`} className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 hover:text-blue-400 hover:border-gray-700 transition">
            <Mail size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}