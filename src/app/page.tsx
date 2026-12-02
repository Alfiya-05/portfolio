'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box,
  Cpu,
  Gamepad2,
  Layers,
  Mail,
  Github as GithubIcon,
  Linkedin,
  ExternalLink,
  ChevronRight,
  Code2,
  Zap,
  Layout,
  Music,
  Target,
  X,
  Download,
  Orbit
} from 'lucide-react';

// --- Components ---

const GlassCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl ${className}`}>
    {children}
  </div>
);

const GlowButton = ({ 
  children, 
  className = "", 
  primary = true, 
  onClick 
}: { 
  children: React.ReactNode, 
  className?: string,  
  primary?: boolean, 
  onClick?: () => void 
}) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`px-8 py-3 rounded-full font-bold transition-all duration-300 relative group flex items-center gap-2 overflow-hidden ${primary
        ? "bg-[#00E5FF] text-[#050816] shadow-[0_0_20px_rgba(0,229,255,0.4)]"
        : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
      } ${className}`}
  >
    {primary && (
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
    )}
    {children}
  </motion.button>
);

const VideoModal = ({ 
  isOpen, 
  onClose,
  videoSrc 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  videoSrc: string 
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!isOpen && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 backdrop-blur-2xl bg-black/80"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-6xl aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-[#00E5FF] transition-colors text-white group"
            >
              <X className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>
            <video
              ref={videoRef}
              src={videoSrc}
              className="w-full h-full object-contain"
              autoPlay
              controls
              playsInline
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface Project {
  title: string;
  description: string;
  tags: string[];
  features: string[];
  gradient: string;
  icon: React.ReactNode;
  videoPath?: string;
  demoUrl?: string;
}

const SkillBadge = ({ name, icon: Icon }: { name: string, icon: React.ComponentType<{ className?: string }> }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -5, borderColor: '#00E5FF' }}
    className="flex flex-col items-center justify-center p-4 rounded-xl bg-white/5 border border-white/10 transition-colors w-28 h-28 lg:w-32 lg:h-32 group"
  >
    <Icon className="w-8 h-8 mb-2 text-white/50 group-hover:text-[#00E5FF] transition-colors" />
    <span className="text-xs font-medium text-white/70 group-hover:text-white transition-colors text-center">{name}</span>
  </motion.div>
);

const ProjectCard = ({ project, onPlayVideo }: { project: Project, onPlayVideo: (src: string) => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group relative"
  >
    <div className="absolute -inset-1 bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
    <GlassCard className="overflow-hidden h-full flex flex-col relative">
      <div className="h-48 overflow-hidden relative">
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40 group-hover:scale-110 transition-transform duration-500`} />
        <div className="absolute inset-0 flex items-center justify-center">
          {project.icon}
        </div>
      </div>
      <div className="p-6 flex-grow">
        <div className="flex flex-wrap gap-2 mb-3">
          {project.tags.map((tag: string) => (
            <span key={tag} className="text-[10px] px-2 py-1 rounded bg-[#00E5FF]/10 text-[#00E5FF] font-mono border border-[#00E5FF]/20 uppercase tracking-widest">{tag}</span>
          ))}
        </div>
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00E5FF] transition-colors">{project.title}</h3>
        <p className="text-white/60 text-sm mb-4 leading-relaxed">{project.description}</p>
        <ul className="space-y-2 mb-6">
          {project.features.map((feature: string) => (
            <li key={feature} className="flex items-center gap-2 text-xs text-white/40">
              <ChevronRight className="w-3 h-3 text-[#00E5FF]" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <div className="p-6 pt-0 flex gap-3">
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 block"
          >
            <GlowButton
              primary
              className="w-full text-xs py-2 justify-center"
            >
              Live Demo <ExternalLink className="w-3 h-3 ml-1" />
            </GlowButton>
          </a>
        ) : (
          <div className="flex-1">
            <GlowButton 
              primary 
              className="w-full text-xs py-2 justify-center"
              onClick={() => project.videoPath && onPlayVideo(project.videoPath)}
            >
              Live Demo <ExternalLink className="w-3 h-3 ml-1" />
            </GlowButton>
          </div>
        )}
        <a 
          href="https://github.com/Alfiya-05" 
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white/5 border border-white/10 p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <GithubIcon className="w-5 h-5 text-white/50" />
        </a>
      </div>
    </GlassCard>
  </motion.div>
);

// --- Main Page ---

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const PROJECTS = [
    {
      title: "Gesture Shooter AR",
      description: "An augmented reality shooting game controlled entirely using hand gestures detected via computer vision.",
      tags: ["Unity", "MediaPipe", "AR"],
      features: ["Gesture Recognition", "Hand Tracking", "Dynamic HUD", "Unity XR"],
      gradient: "from-cyan-500 to-blue-600",
      icon: <Target className="w-16 h-16 text-white" />,
      videoPath: "/videos/gesture-shooter.mp4"
    },
    {
      title: "Horror Spatial Experience",
      description: "Immersive VR horror experience leveraging 3D spatial audio for realistic environmental cues and survival mechanics.",
      tags: ["OpenXR", "C#", "Audio"],
      features: ["3D Spatial Audio", "Physics Interaction", "Horror Atmosphere", "OpenXR Integration"],
      gradient: "from-purple-600 to-red-800",
      icon: <Music className="w-16 h-16 text-white" />,
      videoPath: "/videos/horror-spatial-audio.mp4"
    },
    {
      title: "Unity Shooting Range",
      description: "High-fidelity FPS simulator focusing on realistic physics, weapon handling, and advanced hit detection.",
      tags: ["Unity", "C#", "System"],
      features: ["Weapon System", "Target Practice", "Physics Engines", "Hit Particles"],
      gradient: "from-emerald-500 to-teal-700",
      icon: <Gamepad2 className="w-16 h-16 text-white" />,
      videoPath: "/videos/shooting-range.mp4"
    },
    {
      title: "Lenovo Future Expo – Interactive WebXR Experience",
      description: "Interactive 3D technology exhibition experience using WebXR, allowing users to explore a virtual Lenovo-inspired exhibition hall through desktop browsers and VR headsets.",
      tags: ["Three.js", "WebXR", "JavaScript", "Vite"],
      features: ["Six Interactive Tech Zones", "Meta Quest 3S VR Support", "Holographic Palm Menu", "Desktop & Teleport Controls"],
      gradient: "from-indigo-500 to-cyan-600",
      icon: <Orbit className="w-16 h-16 text-white" />,
      demoUrl: "https://lenovo-future-expo.vercel.app/"
    }
  ];

  return (
    <div className="bg-[#050816] text-white min-h-screen selection:bg-[#00E5FF]/30 overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#00E5FF]/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#8B5CF6]/5 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay" />
      </div>

      <main className="relative z-10">
        <VideoModal 
          isOpen={!!selectedVideo} 
          onClose={() => setSelectedVideo(null)} 
          videoSrc={selectedVideo || ""} 
        />

        {/* Navigation */}
        <nav className="fixed top-0 w-full z-50 px-6 py-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3 rounded-full backdrop-blur-md border border-white/10 bg-white/5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-black tracking-tighter flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-gradient-to-tr from-[#00E5FF] to-[#8B5CF6] rounded-lg flex items-center justify-center italic text-black">XR</div>
              ALFIYA
            </motion.div>
            <div className="hidden md:flex gap-8 text-sm font-medium text-white/70">
              {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#00E5FF] transition-colors">{item}</a>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <a href="#contact">
                <GlowButton primary className="text-sm px-6 py-2">Get in Touch</GlowButton>
              </a>
            </motion.div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home" className="min-h-screen flex flex-col justify-center items-center px-6 pt-20 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* This would be place for Three.js Canvas */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/10 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
          </div>

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-block"
            >
              <span className="px-4 py-1.5 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/5 text-[#00E5FF] text-xs font-bold uppercase tracking-[0.2em]">
                Available for New Challenges
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter"
            >
              BUILDING <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] via-white to-[#8B5CF6] animate-gradient-x">IMMERSIVE</span> <br />
              XR EXPERIENCES
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Passionate AR/VR Developer specializing in Unity, Spatial Audio,
              and Computer Vision to bridge the gap between digital and physical worlds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a href="#projects">
                <GlowButton primary className="w-full sm:w-auto">View Projects <ChevronRight className="w-4 h-4" /></GlowButton>
              </a>
              <a 
                href="/resume/Alfiya_Kazi_Resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                download="Alfiya_Kazi_Resume.pdf"
              >
                <GlowButton primary={false} className="w-full sm:w-auto">
                  Download Resume <Download className="w-4 h-4 ml-1" />
                </GlowButton>
              </a>
            </motion.div>
          </div>

          {/* Mouse Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
          >
            <div className="w-1 h-8 rounded-full bg-gradient-to-b from-[#00E5FF] to-transparent" />
            <span className="text-[10px] uppercase tracking-widest font-medium">Scroll</span>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative aspect-square"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-[#00E5FF]/20 to-[#8B5CF6]/20 rounded-3xl blur-2xl" />
                <GlassCard className="w-full h-full flex items-center justify-center overflow-hidden">
                  <div className="grid grid-cols-2 gap-4 p-8">
                    {[Box, Cpu, Layout, Gamepad2].map((Icon, i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -10, 0] }}
                        transition={{ delay: i * 0.2, repeat: Infinity, duration: 3 }}
                        className="w-16 h-16 md:w-24 md:h-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center"
                      >
                        <Icon className="w-8 h-8 md:w-12 md:h-12 text-[#00E5FF]" />
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-sm font-bold text-[#00E5FF] uppercase tracking-[0.3em] mb-4">The Architect</h2>
                <h3 className="text-4xl md:text-5xl font-black mb-8">PIONEERING THE <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">SPATIAL FRONTIER.</span></h3>
                <p className="text-white/60 mb-6 leading-relaxed">
                  I am an AR/VR (XR) Developer with a deep-seated passion for creating high-impact immersive experiences.
                  My goal is to push the boundaries of human-computer interaction using Unity3D and emerging AI technologies.
                </p>
                <p className="text-white/60 mb-8 leading-relaxed">
                  From gesture-controlled AR games to spatially aware audio experiences, I focus on building intuitive,
                  performant, and visually stunning applications that feel like a glimpse into the future.
                </p>
                <div className="flex gap-8">
                  <div>
                    <h4 className="text-2xl font-black text-white">4+</h4>
                    <p className="text-xs text-white/40 uppercase tracking-widest">Major Projects</p>
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-white">99%</h4>
                    <p className="text-xs text-white/40 uppercase tracking-widest">Build Quality</p>
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-white">100%</h4>
                    <p className="text-xs text-white/40 uppercase tracking-widest">Passion</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6 relative bg-white/[0.02]">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-sm font-bold text-[#8B5CF6] uppercase tracking-[0.3em] mb-4">Inventory</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-16">TECH STACK <span className="text-white/20">&</span> ARSENAL</h3>

            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 justify-items-center">
              <SkillBadge name="Unity" icon={Gamepad2} />
              <SkillBadge name="C#" icon={Code2} />
              <SkillBadge name="OpenXR" icon={Box} />
              <SkillBadge name="AR Foundation" icon={Layers} />
              <SkillBadge name="MediaPipe" icon={Cpu} />
              <SkillBadge name="Python" icon={Code2} />
              <SkillBadge name="Spatial Audio" icon={Music} />
              <SkillBadge name="Git" icon={GithubIcon} />
              <SkillBadge name="Blender" icon={Box} />
              <SkillBadge name="React" icon={Code2} />
              <SkillBadge name="Node.js" icon={Cpu} />
              <SkillBadge name="Azure AI" icon={Zap} />
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-sm font-bold text-[#00E5FF] uppercase tracking-[0.3em] mb-4">Operations</h2>
                <h3 className="text-4xl md:text-5xl font-black">FEATURED MISSIONS</h3>
              </div>
              <a 
                href="https://github.com/Alfiya-05" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 group text-sm font-bold text-white/50 hover:text-white transition-colors"
              >
                View Archive <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project, idx) => (
                <ProjectCard 
                  key={idx} 
                  project={project} 
                  onPlayVideo={(src) => setSelectedVideo(src)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <GlassCard className="p-8 md:p-16 relative overflow-hidden text-center">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent" />
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#00E5FF]/20 blur-[60px] rounded-full" />

              <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">READY TO <br /> <span className="text-[#00E5FF]">COLLABORATE?</span></h2>
              <p className="text-white/60 mb-12 text-lg max-w-xl mx-auto">
                Currently exploring new opportunities in the XR space. Whether you have a specific project or just want to connect, {"I'd"} love to hear from you.
              </p>

              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <a href="mailto:alfiyakazi972@gmail.com" className="w-full md:w-auto">
                  <GlowButton primary className="w-full justify-center">
                    Send Signal <Mail className="w-4 h-4 ml-2" />
                  </GlowButton>
                </a>
                <div className="flex gap-4">
                  <a 
                    href="https://www.linkedin.com/in/alfiya-kazi-244852344" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#00E5FF]/10 hover:border-[#00E5FF]/50 transition-all text-white/50 hover:text-[#00E5FF]"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://github.com/Alfiya-05" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#00E5FF]/10 hover:border-[#00E5FF]/50 transition-all text-white/50 hover:text-[#00E5FF]"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-white/5 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-xs font-mono text-white/20 uppercase tracking-[0.3em]">
              © 2026 ALFIYA // AR/VR ARCHITECT
            </div>
            <div className="flex gap-8 text-[10px] font-bold text-white/40 uppercase tracking-widest">
              <a href="https://github.com/Alfiya-05" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
              <a href="https://www.linkedin.com/in/alfiya-kazi-244852344" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="mailto:alfiyakazi972@gmail.com" className="hover:text-white transition-colors">Status: Operational</a>
            </div>
          </div>
        </footer>
      </main>

      <style jsx global>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 5s ease infinite;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}
