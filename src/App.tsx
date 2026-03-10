import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Database,
  Terminal,
  Cpu,
  ChevronRight,
  Download,
  Menu,
  X,
  Send,
  CheckCircle2,
  Briefcase,
  GraduationCap,
  Layers,
  MessageCircle,
  ArrowRight,
  Globe,
  Server,
  Layout,
  Moon,
  Sun,
  Sparkles,
  Cloud,
  Monitor,
  Smartphone,
  Command
} from 'lucide-react';
import { cn } from './lib/utils';
import Footer from './footer';


// --- Decorative Components ---

const FloatingIcons = () => {
  const icons = [
    { Icon: Code2, color: "text-blue-500", size: 40, top: "10%", left: "5%", anim: "animate-float-a", delay: 0 },
    { Icon: Database, color: "text-indigo-500", size: 30, top: "20%", right: "8%", anim: "animate-float-b", delay: 2 },
    { Icon: Cpu, color: "text-purple-500", size: 35, bottom: "15%", left: "12%", anim: "animate-float-c", delay: 1 },
    { Icon: Globe, color: "text-blue-400", size: 28, bottom: "25%", right: "15%", anim: "animate-float-b", delay: 3 },
    { Icon: Server, color: "text-cyan-500", size: 32, top: "45%", left: "8%", anim: "animate-float-a", delay: 2.5 },
    { Icon: Terminal, color: "text-emerald-500", size: 38, top: "15%", left: "45%", anim: "animate-float-c", delay: 0.5 },
    { Icon: Sparkles, color: "text-amber-400", size: 24, top: "35%", right: "25%", anim: "animate-float-a", delay: 1.5 },
    { Icon: Cloud, color: "text-sky-400", size: 42, top: "65%", left: "20%", anim: "animate-float-b", delay: 1.8 },
    { Icon: Monitor, color: "text-indigo-400", size: 36, top: "75%", right: "10%", anim: "animate-float-c", delay: 0.8 },
    { Icon: Smartphone, color: "text-teal-400", size: 28, top: "85%", left: "5%", anim: "animate-float-a", delay: 2.2 },
    { Icon: Command, color: "text-pink-400", size: 30, top: "55%", right: "35%", anim: "animate-float-b", delay: 0.2 },
    { Icon: Layers, color: "text-orange-400", size: 34, top: "80%", left: "40%", anim: "animate-float-c", delay: 2.8 },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[5]">
      {icons.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: item.delay, ease: "easeOut" }}
          className={cn("absolute drop-shadow-xl", item.anim)}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            bottom: item.bottom,
          }}
        >
          <div className="relative opacity-15 dark:opacity-20">
            {/* Glow effect behind icon */}
            <div className={cn("absolute inset-0 blur-[16px] opacity-40 dark:opacity-50", item.color, "bg-current")} />
            {/* Icon itself */}
            <item.Icon size={item.size} className={cn("relative z-10", item.color)} />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const BackgroundDecor = ({ variant = "default" }: { variant?: "default" | "alt" }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      <div className={cn(
        "absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 dark:opacity-30 animate-blob",
        variant === "default" ? "bg-accent/30" : "bg-purple-500/20"
      )} />
      <div className={cn(
        "absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10 dark:opacity-20 animate-blob [animation-delay:2s]",
        variant === "default" ? "bg-purple-500/20" : "bg-accent/30"
      )} />
      <div className="absolute inset-0 dot-grid opacity-[0.03] dark:opacity-[0.05] [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]" />
    </div>
  );
};

// --- Components ---

const Navbar = ({
  isOpen,
  setIsOpen,
  navLinks,
  darkMode,
  toggleDark,
}: {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  navLinks: { name: string; href: string }[];
  darkMode: boolean;
  toggleDark: () => void;
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300 border-b",
      scrolled
        ? "bg-white/90 backdrop-blur-md border-border py-4"
        : "bg-white border-transparent py-6"
    )}>
      <div className="container-wide flex items-center justify-between md:grid md:grid-cols-3">

        {/* Left — Logo */}
        <a href="#" className="text-xl font-bold tracking-tight text-primary">
          ALEX <span className="text-accent">RIVERA</span>
        </a>

        {/* Center — Nav links (desktop only) */}
        <div className="hidden md:flex gap-8 items-center justify-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right — Dark mode toggle + mobile hamburger */}
        <div className="flex items-center gap-2 md:justify-end">
          <button
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            className="p-2.5 rounded-lg border border-border text-muted hover:text-primary hover:bg-surface transition-all"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="md:hidden text-primary p-2 rounded-lg hover:bg-surface transition-all"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
};


const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 bg-background transition-colors duration-300">
      <BackgroundDecor />
      <div className="container-wide grid lg:grid-cols-[1fr_340px] gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/5 border border-accent/10 text-accent text-xs font-bold uppercase tracking-wider mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Available for new opportunities
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-primary mb-8 leading-[1.1]">
            Engineering <span className="text-accent">Scalable</span> Digital Solutions.
          </h1>
          <p className="text-xl text-muted max-w-xl mb-12 leading-relaxed">
            I'm Alex Rivera, a Software Engineer dedicated to building robust, high-performance applications with a focus on clean architecture and user-centric design.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <a
              href="#projects"
              className="px-8 py-4 rounded-lg bg-primary text-white font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-md group"
            >
              View Projects
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#"
              className="px-8 py-4 rounded-lg border border-border text-primary font-bold flex items-center justify-center gap-2 hover:bg-surface transition-all"
            >
              <Download size={20} />
              Download CV
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="aspect-[3/4] max-w-[280px] mx-auto rounded-2xl overflow-hidden border border-border p-3 bg-surface shadow-lg">
            <img
              src="https://picsum.photos/seed/professional/800/1000"
              alt="Professional Portrait"
              className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Subtle accent elements */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl -z-10" />
          <div className="absolute top-1/2 -left-10 w-20 h-20 bg-primary/5 rounded-full blur-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  const stats = [
    { label: "GPA", value: "3.9/4.0" },
    { label: "Projects", value: "15+" },
    { label: "Internships", value: "2" },
    { label: "Commits", value: "1.2k+" }
  ];

  return (
    <section id="about" className="relative section-padding bg-surface border-y border-border transition-colors duration-300">
      <BackgroundDecor variant="alt" />
      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em] mb-4">About Me</h2>
            <h3 className="text-4xl font-extrabold text-primary mb-8 leading-tight">
              Bridging the gap between complex logic and intuitive design.
            </h3>
            <p className="text-lg text-muted mb-10 leading-relaxed">
              As a final-year Computer Science student, I've spent the last four years mastering the art of software development. My approach is rooted in engineering principles: efficiency, scalability, and maintainability.
            </p>
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold text-primary mb-1">{stat.value}</p>
                  <p className="text-sm font-medium text-muted uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {[
              {
                title: "Frontend Architecture",
                desc: "Specializing in React and Next.js to build modular, high-performance user interfaces.",
                icon: <Layout size={24} className="text-accent" />
              },
              {
                title: "Backend Systems",
                desc: "Designing robust server-side logic and database schemas using Node.js and PostgreSQL.",
                icon: <Server size={24} className="text-accent" />
              },
              {
                title: "Cloud Infrastructure",
                desc: "Deploying and managing applications using AWS, Docker, and CI/CD pipelines.",
                icon: <Globe size={24} className="text-accent" />
              },
              {
                title: "AI Integration",
                desc: "Exploring the intersection of software engineering and machine learning models.",
                icon: <Cpu size={24} className="text-accent" />
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-xl bg-white border border-border card-shadow"
              >
                <div className="mb-6">{feature.icon}</div>
                <h4 className="text-xl font-bold text-primary mb-4">{feature.title}</h4>
                <p className="text-muted leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: "React / Next.js", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Node.js / Express", level: 85 },
    { name: "PostgreSQL / MongoDB", level: 80 },
    { name: "AWS / Docker", level: 75 },
    { name: "Python / AI Models", level: 70 }
  ];

  return (
    <section id="skills" className="relative section-padding bg-background transition-colors duration-300 overflow-hidden">
      <div className="absolute top-1/2 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl -z-10 animate-blob" />
      <div className="container-wide relative z-10">
        <div className="max-w-3xl mb-20">
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em] mb-4">Technical Skills</h2>
          <h3 className="text-4xl font-extrabold text-primary mb-6">Expertise built through rigorous practice.</h3>
          <p className="text-lg text-muted">A comprehensive look at my technical proficiency across the full development stack.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
          {skills.map((skill, i) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-3">
                <span className="font-bold text-primary">{skill.name}</span>
                <span className="text-muted font-medium">{skill.level}%</span>
              </div>
              <div className="h-2 w-full bg-surface rounded-full overflow-hidden border border-border">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-accent"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Enterprise AI Dashboard",
      category: "Full Stack / AI",
      description: "A high-performance analytics platform for enterprise data visualization and predictive modeling.",
      image: "https://picsum.photos/seed/corp1/800/600",
      tags: ["React", "Node.js", "Python", "AWS"],
      vercelLink: "https://your-ai-dashboard.vercel.app"
    },
    {
      title: "SecureStream Infrastructure",
      category: "DevOps / Backend",
      description: "Architected a low-latency video streaming backend with automated scaling and security protocols.",
      image: "https://picsum.photos/seed/corp2/800/600",
      tags: ["Go", "Docker", "Redis", "Terraform"],
      vercelLink: "https://your-securestream.vercel.app"
    },
    {
      title: "Fintech Mobile Core",
      category: "Mobile / Frontend",
      description: "Developed the core transaction engine for a modern fintech application with real-time updates.",
      image: "https://picsum.photos/seed/corp3/800/600",
      tags: ["React Native", "TypeScript", "GraphQL"],
      vercelLink: "https://your-fintech-app.vercel.app"
    }
  ];

  return (
    <section id="projects" className="relative section-padding bg-surface border-y border-border transition-colors duration-300 overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] -z-10 animate-blob" />
      <div className="container-wide relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em] mb-4">Selected Work</h2>
            <h3 className="text-4xl font-extrabold text-primary mb-6">Delivering impact through code.</h3>
            <p className="text-lg text-muted">Case studies of projects where I've solved real-world problems with technical excellence.</p>
          </div>
          <a href="#" className="inline-flex items-center gap-2 font-bold text-primary hover:text-accent transition-colors border-b-2 border-primary hover:border-accent pb-1">
            View Archive <ArrowRight size={18} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white border border-border rounded-2xl overflow-hidden card-shadow-hover"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="px-6 py-3 bg-white text-primary font-bold rounded-lg shadow-xl translate-y-4 group-hover:translate-y-0 transition-transform">
                    View Case Study
                  </div>
                </div>
              </div>
              <div className="p-8">
                <p className="text-xs font-bold text-accent uppercase tracking-widest mb-3">{project.category}</p>
                <h4 className="text-2xl font-bold text-primary mb-4">{project.title}</h4>
                <p className="text-muted text-sm leading-relaxed mb-6">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-surface border border-border rounded text-[10px] font-bold text-muted uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.vercelLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-white text-sm font-bold hover:bg-accent transition-all shadow-sm"
                >
                  <ExternalLink size={15} />
                  View Live
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const experiences = [
    {
      period: "2024 - Present",
      role: "Software Engineering Fellow",
      org: "Tech Academy",
      desc: "Intensive program focusing on advanced algorithms, system design, and collaborative software development."
    },
    {
      period: "2023",
      role: "Backend Developer Intern",
      org: "Global Innovations Inc.",
      desc: "Optimized database queries reducing latency by 40%. Implemented automated testing for core API endpoints."
    },
    {
      period: "2022",
      role: "Full Stack Intern",
      org: "StartUp Hub",
      desc: "Built and deployed internal tools for data management using React and Firebase."
    }
  ];

  return (
    <section id="experience" className="relative section-padding bg-background transition-colors duration-300">
      <div className="container-wide relative z-10">
        <div className="max-w-3xl mb-20">
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em] mb-4">Experience</h2>
          <h3 className="text-4xl font-extrabold text-primary mb-6">Professional Growth & Milestones.</h3>
        </div>

        <div className="space-y-0">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group grid md:grid-cols-12 gap-8 py-12 border-b border-border last:border-0"
            >
              <div className="md:col-span-3">
                <span className="text-lg font-bold text-primary">{exp.period}</span>
              </div>
              <div className="md:col-span-9">
                <h4 className="text-2xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">{exp.role}</h4>
                <p className="text-lg font-semibold text-muted mb-6">{exp.org}</p>
                <p className="text-muted leading-relaxed max-w-2xl">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const whatsappNumber = "+918778264166";
    const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
    const text =
      `Dear Alex Rivera,

I hope this message finds you well. My name is ${formState.name}, and I am reaching out to discuss a potential collaboration.

📋 *INQUIRY DETAILS*
━━━━━━━━━━━━━━━━━━━━
👤 *Name:* ${formState.name}
📧 *Email:* ${formState.email}
📅 *Date:* ${today}

📝 *Message:*
${formState.message}

━━━━━━━━━━━━━━━━━━━━
I look forward to hearing from you at your earliest convenience.

Warm regards,
${formState.name}`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodedText}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormState({ name: '', email: '', message: '' });
      window.open(whatsappUrl, '_blank');
      setTimeout(() => setIsSent(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="relative section-padding bg-surface border-t border-border transition-colors duration-300 overflow-hidden">
      <BackgroundDecor />
      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em] mb-4">Contact</h2>
            <h3 className="text-4xl font-extrabold text-primary mb-8">Let's discuss your next project.</h3>
            <p className="text-lg text-muted mb-12 leading-relaxed">
              I'm currently available for full-time roles and freelance opportunities. Reach out via the form or through my professional channels.
            </p>

            <div className="space-y-8">
              <a href="mailto:hello@alexrivera.dev" className="flex items-center gap-6 group">
                <div className="p-4 rounded-xl bg-white border border-border text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted uppercase tracking-widest mb-1">Email</p>
                  <p className="text-lg font-bold text-primary">hello@alexrivera.dev</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-6 group">
                <div className="p-4 rounded-xl bg-white border border-border text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                  <Linkedin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted uppercase tracking-widest mb-1">LinkedIn</p>
                  <p className="text-lg font-bold text-primary">linkedin.com/in/alexrivera</p>
                </div>
              </a>
              <div className="flex items-center gap-6">
                <div className="p-4 rounded-xl bg-white border border-border text-emerald-600 shadow-sm">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted uppercase tracking-widest mb-1">WhatsApp</p>
                  <p className="text-lg font-bold text-primary">+1 234 567 890</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-12 rounded-2xl border border-border shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-primary uppercase tracking-widest">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-surface border border-border rounded-lg px-5 py-4 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-primary"
                    placeholder="name"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-primary uppercase tracking-widest">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-surface border border-border rounded-lg px-5 py-4 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-primary"
                    placeholder="email"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-primary uppercase tracking-widest">Message</label>
                <textarea
                  required
                  rows={6}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-surface border border-border rounded-lg px-5 py-4 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none text-primary"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 rounded-lg bg-primary text-white font-bold flex items-center justify-center gap-3 hover:bg-primary/90 transition-all shadow-lg disabled:opacity-50"
              >
                {isSubmitting ? "Processing..." : isSent ? "Inquiry Sent" : "Send Inquiry"}
                {!isSubmitting && !isSent && <Send size={20} />}
                {isSent && <CheckCircle2 size={20} />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};



// --- Main App ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const toggleDark = () => setDarkMode(prev => !prev);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <div className={cn("relative selection:bg-accent/20", darkMode && "dark")}>
      <FloatingIcons />
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} navLinks={navLinks} darkMode={darkMode} toggleDark={toggleDark} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />

      {/* Mobile Menu Portal-like implementation */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-[100] md:hidden">
            {/* Overlay for mobile menu */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
              onClick={() => setIsMenuOpen(false)}
            />

            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute inset-y-0 right-0 w-4/5 max-w-xs bg-white opacity-100 p-10 flex flex-col gap-10 shadow-2xl border-l border-border overflow-y-auto"
              style={{ backgroundColor: '#ffffff' }}
            >
              <div className="flex justify-between items-center shrink-0">
                <span className="text-lg font-bold tracking-tight text-primary">ALEX RIVERA</span>
                <button onClick={() => setIsMenuOpen(false)} className="text-primary p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col gap-8 py-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-xl font-bold text-muted hover:text-accent transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="mt-auto pt-10 shrink-0">
                <a
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full py-4 rounded-xl bg-primary text-white font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-primary/90 transition-all"
                >
                  Contact Me
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
