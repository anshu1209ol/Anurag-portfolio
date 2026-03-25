/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import "@google/model-viewer";
import React from 'react';
import profileImg from './profile.jpeg';

import {
  Github,
  Linkedin,
  Mail,
  Monitor,
  Smartphone,
  Server,
  ChevronRight,
  Phone,
  Trophy,
  Award
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 40, scale: 0.95 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.8, type: "spring", bounce: 0.5 }
};

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#030712] text-slate-300 font-sans selection:bg-[#8B5CF6] selection:text-white">
      <div className="fixed inset-0 bg-grid pointer-events-none" />

      {/* Header */}
      <header className="fixed top-0 w-full z-50 px-6 py-8">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-bold text-white tracking-tight"
          >
            Anurag Gurjar
          </motion.h1>
          <nav className="hidden lg:flex gap-6 xl:gap-8 text-sm font-medium text-slate-400">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#achievements" className="hover:text-white transition-colors">Achievements</a>
            <a href="#contact" className="hover:text-white transition-colors font-bold text-[#8B5CF6]">Let's Talk</a>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-32">
        {/* Hero Section */}
        <section id="home" className="min-h-[80vh] flex flex-col md:flex-row items-center justify-between gap-12 mb-24">
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-2">Hello <span className="text-[#8B5CF6]">.</span></h2>
              <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                <div className="w-12 h-[2px] bg-[#8B5CF6]" />
                <p className="text-xl md:text-2xl text-slate-400 font-display">I'm Anurag</p>
              </div>
              <h3 className="text-5xl md:text-7xl font-display font-extrabold text-white mb-10 leading-tight">
                Software <br /> Developer
              </h3>

              <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-10">
                <button className="px-8 py-3 bg-[#8B5CF6] text-white font-bold rounded-sm hover:bg-[#7C3AED] transition-all hover:scale-105 active:scale-95 shadow-lg shadow-[#8B5CF6]/20">
                  Got a project?
                </button>
                <button
                  onClick={() => window.open('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '_blank')}
                  className="px-8 py-3 border border-slate-700 text-white font-bold rounded-sm hover:bg-white/5 transition-all hover:scale-105 active:scale-95"
                >
                  My resume
                </button>
              </div>

              <div className="flex justify-center md:justify-start gap-6">
                {[
                  { icon: Github, href: "https://github.com/anuraggurjar", label: "GitHub" },
                  { icon: Linkedin, href: "https://linkedin.com/in/anuraggurjar", label: "LinkedIn" },
                  { icon: Mail, href: "mailto:anurag62gurjar@gmail.com", label: "Email" },
                  { icon: Phone, href: "tel:+910000000000", label: "Phone" }
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="group relative p-3 bg-slate-800/50 rounded-full text-slate-400 hover:text-[#8B5CF6] hover:bg-[#8B5CF6]/10 transition-all"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-slate-800 px-2 py-1 rounded">
                      {social.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="flex-1 relative flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative w-72 h-72 md:w-96 md:h-96 group"
            >
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 text-[#8B5CF6] text-4xl font-light opacity-50 group-hover:-translate-x-2 group-hover:-translate-y-2 transition-transform duration-500">{"<"}</div>
              <div className="absolute -bottom-4 -right-4 text-[#8B5CF6] text-4xl font-light opacity-50 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500">{">"}</div>

              {/* Glowing Background Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8B5CF6] to-purple-500 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700 animate-pulse" />

              {/* Circular Frames */}
              <div className="absolute inset-0 rounded-full border-2 border-[#8B5CF6]/30 animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-purple-500/20 animate-[spin_15s_linear_infinite_reverse]" />

              <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-[#0B1120] shadow-2xl shadow-[#8B5CF6]/20 bg-slate-900 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
                <img
                  src={profileImg}
                  alt="Anurag Gurjar"
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="mb-48">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-[2px] bg-[#8B5CF6]" />
            <h3 className="text-4xl font-display font-bold text-white">Skills & Technologies</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                category: "Frontend",
                skills: [
                  { name: "React", level: "Advanced" },
                  { name: "Tailwind CSS", level: "Advanced" },
                  { name: "TypeScript", level: "Intermediate" },
                  { name: "HTML/CSS", level: "Advanced" }
                ]
              },
              {
                category: "Backend",
                skills: [
                  { name: "Java", level: "Advanced" },
                  { name: "Node.js", level: "Intermediate" },
                  { name: "Python", level: "Intermediate" },
                  { name: "C++", level: "Intermediate" }
                ]
              },
              {
                category: "Databases",
                skills: [
                  { name: "SQL", level: "Advanced" },
                  { name: "MongoDB", level: "Intermediate" },
                  { name: "Firebase", level: "Intermediate" },
                  { name: "PostgreSQL", level: "Intermediate" }
                ]
              },
              {
                category: "Tools & Others",
                skills: [
                  { name: "Git & GitHub", level: "Advanced" },
                  { name: "Big Data", level: "Beginner" },
                  { name: "Docker", level: "Beginner" },
                  { name: "Postman", level: "Intermediate" }
                ]
              }
            ].map((section, sectionIdx) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: sectionIdx * 0.1 }}
                className="p-8 rounded-3xl bg-slate-800/20 border border-slate-700/50 hover:border-[#8B5CF6]/30 transition-colors group"
              >
                <h4 className="text-2xl font-display font-bold text-white mb-8 flex items-center gap-4">
                  <span className="w-8 h-[2px] bg-[#8B5CF6] group-hover:w-16 transition-all duration-500" />
                  {section.category}
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {section.skills.map((skill, skillIdx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: sectionIdx * 0.1 + skillIdx * 0.1 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="p-4 bg-slate-900/50 rounded-xl border border-slate-700/50 hover:border-[#8B5CF6]/50 transition-all cursor-pointer relative overflow-hidden group/skill"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/10 to-transparent opacity-0 group-hover/skill:opacity-100 transition-opacity" />
                      <p className="text-white font-bold mb-1 relative z-10 group-hover/skill:text-[#8B5CF6] transition-colors">{skill.name}</p>
                      <p className="text-[10px] uppercase tracking-widest text-[#8B5CF6] font-bold relative z-10">{skill.level}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="mb-48">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-800 p-2 transform transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-[#8B5CF6]/20">
                <img
                  src={profileImg}
                  alt="Anurag Gurjar"
                  className="w-full h-full object-cover object-top rounded-xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#8B5CF6] rounded-full blur-3xl -z-10 opacity-20 animate-pulse" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-purple-500 rounded-full blur-3xl -z-10 opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            <div>
              <h3 className="text-5xl font-display font-bold text-white mb-8">About me</h3>
              <p className="text-slate-400 leading-relaxed mb-12 text-lg">
                Hi, I’m Anurag. I’m a passionate developer who loves turning ideas into real-world applications.
                I enjoy working with technologies like Java, web development tools, and problem-solving techniques.
                I am always curious to learn new things and improve my coding skills.
                My goal is to build efficient and impactful software solutions.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-3xl font-display font-bold text-white mb-1">8.99 <span className="text-[#8B5CF6]">+</span></p>
                  <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">CGPA</p>
                </div>
                <div>
                  <p className="text-3xl font-display font-bold text-white mb-1">95 <span className="text-[#8B5CF6]">%</span></p>
                  <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Consistency</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section - New */}
        <section id="services" className="mb-48">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-[2px] bg-[#8B5CF6]" />
            <h3 className="text-4xl font-display font-bold text-white">What I Do</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Monitor,
                title: "Website Development",
                desc: "Creating responsive, high-performance websites using modern frameworks and best practices."
              },
              {
                icon: Smartphone,
                title: "App Development",
                desc: "Building intuitive and powerful mobile applications for both iOS and Android platforms."
              },
              {
                icon: Server,
                title: "Big Data & Hosting",
                desc: "Managing large datasets and ensuring reliable hosting solutions for complex applications."
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                initial="initial"
                whileInView="whileInView"
                className="p-10 bg-slate-800/30 border border-slate-700/50 rounded-2xl hover:border-[#8B5CF6]/30 transition-all group"
              >
                <div className="w-14 h-14 bg-slate-800/50 rounded-xl flex items-center justify-center mb-8 group-hover:bg-[#8B5CF6]/10 transition-colors">
                  <service.icon className="text-[#8B5CF6]" size={28} />
                </div>
                <h4 className="text-2xl font-display font-bold text-white mb-4">{service.title}</h4>
                <p className="text-slate-400 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education Section - New */}
        <section id="education" className="mb-48">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-[2px] bg-[#8B5CF6]" />
            <h3 className="text-4xl font-display font-bold text-white">Education</h3>
          </div>

          <div className="space-y-12">
            {[
              {
                degree: "Bachelor of Technology in Computer Science",
                school: "Amity University Madhya Pradesh",
                period: "2024 - 2028",
                description: "Focused on core computer science subjects including Data Structures, Algorithms, Operating Systems, and Database Management Systems."
              },
              {
                degree: "Higher Secondary Education",
                school: "7I world school gwalior",
                period: "2019 - 2021",
                description: "Specialized in Physics, Chemistry, and Mathematics with a focus on problem-solving and analytical thinking."
              }
            ].map((edu, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                initial="initial"
                whileInView="whileInView"
                className="relative pl-8 border-l border-slate-800 group"
              >
                <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-[#8B5CF6] group-hover:scale-150 transition-transform" />
                <div className="space-y-2">
                  <span className="text-[#8B5CF6] text-sm font-bold tracking-widest uppercase">{edu.period}</span>
                  <h4 className="text-2xl font-display font-bold text-white">{edu.degree}</h4>
                  <p className="text-slate-300 font-medium">{edu.school}</p>
                  <p className="text-slate-500 leading-relaxed max-w-2xl">{edu.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Certificates Section */}
        <section id="certificates" className="mb-48">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-[2px] bg-[#8B5CF6]" />
            <h3 className="text-4xl font-display font-bold text-white">Certificates</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Achievement Certificate",
                file: "/certificates/Certificate_Anurag_Gurjar.pdf",
                type: "pdf"
              },
              {
                title: "Event Participation",
                file: "/certificates/WhatsApp%20Image%202026-03-25%20at%209.14.31%20PM.jpeg",
                type: "image"
              },
              {
                title: "Course Completion",
                file: "/certificates/_completion_certificate.pdf",
                type: "pdf"
              },
              {
                title: "Excellence Award",
                file: "/certificates/certificate.pdf",
                type: "pdf"
              }
            ].map((cert, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                className="group relative flex flex-col p-6 bg-slate-800/30 border border-slate-700/50 rounded-2xl hover:border-[#8B5CF6]/50 transition-all h-full"
              >
                <div className="flex-1 flex flex-col items-center justify-center mb-6 min-h-[240px] bg-slate-900/50 rounded-xl overflow-hidden relative">
                  {cert.type === "image" ? (
                    <img src={cert.file} alt={cert.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                  ) : (
                    <div className="p-8 flex flex-col items-center text-slate-600 group-hover:text-[#8B5CF6] transition-colors">
                      <Award size={64} className="mb-4" />
                      <span className="text-sm font-bold tracking-widest uppercase">PDF Document</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-[#030712]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <a href={cert.file} target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-[#8B5CF6] text-white font-bold rounded hover:bg-[#7C3AED] transition-all scale-90 group-hover:scale-100 shadow-lg shadow-[#8B5CF6]/20">
                      View Certificate
                    </a>
                  </div>
                </div>
                <h4 className="text-xl font-display font-bold text-white text-center pb-2 group-hover:text-[#8B5CF6] transition-colors">{cert.title}</h4>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mb-48">
          <div className="text-center mb-24">
            <h3 className="text-5xl font-display font-bold text-white mb-4">Projects</h3>
            <div className="w-[2px] h-12 bg-[#8B5CF6] mx-auto" />
          </div>

          <div className="space-y-32">
            {/* Project 1 */}
            <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" className="flex flex-col md:flex-row items-center gap-16">
              <div className="flex-1 space-y-6">
                <h4 className="text-3xl font-display font-bold text-white">Battleship Game</h4>
                <div className="flex flex-wrap gap-2">
                  {["C++", "Data Structures", "Logic"].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-800/50 text-slate-400 text-xs font-bold rounded-full">{tag}</span>
                  ))}
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Used components of C++ to implement basic data structures through the game of Battleship.
                  Used a terminal to display ships and tracked where ships are hit or missed.
                </p>
                <div className="flex gap-6">
                  <button className="px-6 py-2 bg-[#8B5CF6] text-white font-bold text-sm rounded-sm hover:bg-[#7C3AED] transition-colors">View Github</button>
                  <button className="flex items-center gap-2 text-white font-bold text-sm hover:text-[#8B5CF6] transition-colors">
                    View project <ChevronRight size={16} />
                  </button>
                </div>
              </div>
              <div className="flex-1 w-full aspect-video bg-slate-800/50 rounded-lg overflow-hidden border border-slate-700/50 p-4 group">
                <div className="w-full h-full bg-[#030712] rounded border border-slate-700/30 p-4 font-mono text-xs text-green-500/80 group-hover:border-[#8B5CF6]/30 transition-colors">
                  <p>Hit!</p>
                  <p>Enter a location to strike i.e., 'A2' from A-J and 0-9</p>
                  <p className="text-slate-500">Miss!</p>
                  <p>Enter a location to strike i.e., 'F1' from A-J and 0-9</p>
                  <p>Hit!</p>
                  <p>You sunk a Cruiser. There are 4 ships left!</p>
                </div>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" className="flex flex-col md:flex-row-reverse items-center gap-16">
              <div className="flex-1 space-y-6">
                <h4 className="text-3xl font-display font-bold text-white">Movie Titles API</h4>
                <div className="flex flex-wrap gap-2">
                  {["Python", "API", "MongoDB"].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-800/50 text-slate-400 text-xs font-bold rounded-full">{tag}</span>
                  ))}
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Uses a public movie API to build a collection movie list that sorts from A to Z or vice versa.
                  It also counts how many movies in each container and adds user's favorite movies into another container.
                </p>
                <div className="flex gap-6">
                  <button className="px-6 py-2 bg-[#8B5CF6] text-white font-bold text-sm rounded-sm hover:bg-[#7C3AED] transition-colors">View Github</button>
                  <button className="flex items-center gap-2 text-white font-bold text-sm hover:text-[#8B5CF6] transition-colors">
                    View project <ChevronRight size={16} />
                  </button>
                </div>
              </div>
              <div className="flex-1 w-full aspect-video bg-slate-800/50 rounded-lg overflow-hidden border border-slate-700/50 group">
                <img src="https://picsum.photos/seed/movies/800/450" alt="Movie Project" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Achievements Section - New */}
        <section id="achievements" className="mb-48">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-[2px] bg-[#8B5CF6]" />
            <h3 className="text-4xl font-display font-bold text-white">Achievements</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Trophy,
                title: "National Science Day Award Winner & Volunteer",
                date: "2024",
                desc: "Recognized as a winner and active volunteer for the National Science Day event."
              },
              {
                icon: Award,
                title: "Best Developer Award",
                date: "2023",
                desc: "Recognized as the best developer of the year within the university coding club for consistent contributions."
              },
              {
                icon: Award,
                title: "Open Source Contributor",
                date: "2023 - Present",
                desc: "Successfully merged multiple pull requests in popular open-source repositories."
              },
              {
                icon: Trophy,
                title: "Coding Competition Finalist",
                date: "2022",
                desc: "Reached the final round of the regional competitive programming championship."
              }
            ].map((achievement, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                className="p-8 bg-slate-800/30 border border-slate-700/50 rounded-2xl hover:border-[#8B5CF6]/30 transition-all group flex gap-6"
              >
                <div className="w-14 h-14 shrink-0 bg-slate-800/50 rounded-xl flex items-center justify-center group-hover:bg-[#8B5CF6]/10 transition-colors">
                  <achievement.icon className="text-[#8B5CF6]" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-display font-bold text-white mb-2">{achievement.title}</h4>
                  <p className="text-[#8B5CF6] text-xs font-bold uppercase tracking-widest mb-3">{achievement.date}</p>
                  <p className="text-slate-400 leading-relaxed text-sm">{achievement.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>


        {/* Blog Section - New */}
        <section id="blog" className="mb-48">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-[2px] bg-[#8B5CF6]" />
            <h3 className="text-4xl font-display font-bold text-white">Latest Writing</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                title: "Mastering C++ Data Structures",
                date: "March 15, 2026",
                excerpt: "A deep dive into the most important data structures every C++ developer should know.",
                image: "https://picsum.photos/seed/cpp/800/450"
              },
              {
                title: "Building Scalable APIs with Python",
                date: "February 28, 2026",
                excerpt: "Learn how to build robust and scalable APIs using Python and modern frameworks.",
                image: "https://picsum.photos/seed/python/800/450"
              }
            ].map((post, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                initial="initial"
                whileInView="whileInView"
                className="group cursor-pointer"
              >
                <div className="aspect-video rounded-xl overflow-hidden mb-6">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <p className="text-[#8B5CF6] text-xs font-bold uppercase tracking-widest mb-2">{post.date}</p>
                <h4 className="text-2xl font-display font-bold text-white group-hover:text-[#8B5CF6] transition-colors mb-4">{post.title}</h4>
                <p className="text-slate-400 leading-relaxed">{post.excerpt}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section / Personal Info */}
        <section id="contact" className="mb-48">
          <div className="flex flex-col md:flex-row gap-20">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-[2px] bg-[#8B5CF6]" />
                <p className="text-xl text-slate-400 font-display">Let's Connect</p>
              </div>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-8 leading-tight">
                Personal Information <br /> <span className="text-slate-400 text-2xl font-normal mt-4 block">Here to help recruiters contact me easily.</span>
              </h3>

              <div className="space-y-6">
                <a href="mailto:anurag62gurjar@gmail.com" className="flex items-center gap-6 p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50 hover:border-[#8B5CF6]/50 transition-all group">
                  <div className="w-12 h-12 bg-slate-800/50 rounded-full flex items-center justify-center group-hover:bg-[#8B5CF6]/20 transition-colors">
                    <Mail className="text-[#8B5CF6]" size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Email</p>
                    <p className="text-white font-medium text-lg group-hover:text-[#8B5CF6] transition-colors">anurag62gurjar@gmail.com</p>
                  </div>
                </a>

                <a href="tel:+910000000000" className="flex items-center gap-6 p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50 hover:border-[#8B5CF6]/50 transition-all group">
                  <div className="w-12 h-12 bg-slate-800/50 rounded-full flex items-center justify-center group-hover:bg-[#8B5CF6]/20 transition-colors">
                    <Phone className="text-[#8B5CF6]" size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Phone</p>
                    <p className="text-white font-medium text-lg group-hover:text-[#8B5CF6] transition-colors">+91 00000 00000</p>
                  </div>
                </a>

                <div className="grid grid-cols-2 gap-6">
                  <a href="https://linkedin.com/in/anuraggurjar" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50 hover:border-[#8B5CF6]/50 transition-all group">
                    <Linkedin className="text-slate-400 group-hover:text-[#8B5CF6]" size={24} />
                    <span className="text-white font-medium group-hover:text-[#8B5CF6] transition-colors">LinkedIn</span>
                  </a>
                  <a href="https://github.com/anuraggurjar" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50 hover:border-[#8B5CF6]/50 transition-all group">
                    <Github className="text-slate-400 group-hover:text-[#8B5CF6]" size={24} />
                    <span className="text-white font-medium group-hover:text-[#8B5CF6] transition-colors">GitHub</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex-1 bg-slate-800/20 p-8 rounded-3xl border border-slate-700/50 space-y-8 flex flex-col justify-center">
              <h4 className="text-2xl font-display font-bold text-white mb-4">Send a Message</h4>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-slate-500">Name</label>
                <input type="text" placeholder="Your Name" className="w-full bg-slate-900/50 border border-slate-800 rounded-lg px-4 py-3 focus:border-[#8B5CF6] outline-none transition-colors text-white placeholder:text-slate-600" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-slate-500">Email</label>
                <input type="email" placeholder="your@email.com" className="w-full bg-slate-900/50 border border-slate-800 rounded-lg px-4 py-3 focus:border-[#8B5CF6] outline-none transition-colors text-white placeholder:text-slate-600" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-slate-500">Message</label>
                <textarea rows={4} placeholder="Tell me about your project..." className="w-full bg-slate-900/50 border border-slate-800 rounded-lg px-4 py-3 focus:border-[#8B5CF6] outline-none transition-colors text-white resize-none placeholder:text-slate-600" />
              </div>
              <button className="w-full py-4 bg-[#8B5CF6] text-white font-bold rounded-lg hover:bg-[#7C3AED] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#8B5CF6]/20 mt-4">
                Send Message
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-6 py-24 border-t border-slate-800/50 text-center space-y-8">
        <h4 className="text-xl font-display font-bold text-white">Anurag Gurjar</h4>
        <p className="text-xs uppercase tracking-[0.3em] font-bold text-slate-500">
          Designed with love, all right reserved for Anurag Gurjar.
        </p>
        <div className="flex justify-center gap-8">
          <a href="mailto:anurag62gurjar@gmail.com" className="text-slate-500 hover:text-white transition-colors">
            <Mail size={20} />
          </a>
          <a href="https://github.com" className="text-slate-500 hover:text-white transition-colors">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com" className="text-slate-500 hover:text-white transition-colors">
            <Linkedin size={20} />
          </a>
        </div>
      </footer>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 p-4 bg-[#8B5CF6] text-white rounded-full shadow-lg shadow-[#8B5CF6]/20 z-50 hover:scale-110 transition-transform"
      >
        <ChevronRight className="-rotate-90" size={24} />
      </motion.button>
    </div>
  );
}

