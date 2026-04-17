/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Layout, 
  Filter, 
  ShoppingBag, 
  Briefcase, 
  Cpu, 
  MessageCircle, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  ChevronRight,
  Menu,
  X,
  Linkedin,
  Facebook,
  Twitter,
  Github,
  Award,
  Zap,
  Globe,
  PieChart,
  Target,
  Mail,
  Shield,
  Layers,
  History,
  TrendingUp,
  Infinity,
  Database,
  Users2,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  STATS, 
  SERVICES, 
  CATEGORIES, 
  TEMPLATES, 
  TESTIMONIALS, 
  PRICING_PLANS, 
  EXPERIENCE_TIMELINE,
  GROWTH_FEATURES,
  PARTNER_LOGOS,
  METHODOLOGY
} from './constants';

const ICON_MAP: Record<string, any> = {
  Layout,
  Filter,
  ShoppingBag,
  Briefcase,
  Cpu,
  MessageCircle,
  Target,
  Mail,
  Shield,
  Layers,
  History,
  TrendingUp,
  Infinity,
  Database,
  Users2,
  Lock,
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [monthlyTraffic, setMonthlyTraffic] = useState(5000);
  const [conversionRate, setConversionRate] = useState(2);
  const [avgOrderValue, setAvgOrderValue] = useState(250);
  const [formName, setFormName] = useState('');
  const [formDetails, setFormDetails] = useState('');
  const [formEmail, setFormEmail] = useState('');

  const projectedRevenue = (monthlyTraffic * (conversionRate / 100) * avgOrderValue).toLocaleString();
  const optimizedRevenue = (monthlyTraffic * ( (conversionRate * 1.5) / 100) * (avgOrderValue * 1.2)).toLocaleString();
  const yearlyLift = ((monthlyTraffic * ( (conversionRate * 0.5) / 100) * (avgOrderValue * 1.2)) * 12).toLocaleString();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredTemplates = selectedCategory === 'All' 
    ? TEMPLATES 
    : TEMPLATES.filter(t => t.category === selectedCategory);

  const whatsappLink = "https://wa.me/8801610957108?text=Hello%20Alimul%20Web%20Solution!%20I'm%20interested%20in%20your%20premium%20services.%20Here%20are%20my%20details%3A%0A%0AName%3A%20%0AWebsite%20link%3A%20%0AEmail%3A%20%0A%0APlease%20get%20back%20to%20me.";

  const getDynamicWhatsAppLink = () => {
    if (!formName && !formDetails && !formEmail) return whatsappLink;
    const message = `Hello Alimul Web Solution! I'm interested in your premium services. Here are my details:\n\nName: ${formName}\nWebsite/Idea: ${formDetails}\nEmail: ${formEmail}\n\nPlease get back to me.`;
    return `https://wa.me/8801610957108?text=${encodeURIComponent(message)}`;
  };

  const getPlanWhatsAppLink = (planName: string, price: string) => {
    const message = `Hello Alimul Web Solution! I've selected the ${planName} plan (${price}). I'm ready to take my business to the next level. Please guide me on the next steps.`;
    return `https://wa.me/8801610957108?text=${encodeURIComponent(message)}`;
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen selection:bg-agency-purple/30">
      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[80%] h-[40%] bg-radial from-agency-purple/15 to-transparent blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-[80%] h-[40%] bg-radial from-agency-blue/10 to-transparent blur-[80px]" />
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-agency-blue to-agency-purple flex items-center justify-center font-bold text-white text-xl">
              A
            </div>
            <span className="text-xl font-display font-bold text-white tracking-tight">Alimul Web Solution</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-10">
            {['Services', 'Methodology', 'Templates', 'Pricing'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-[10px] uppercase font-bold tracking-[3px] text-white/40 hover:text-white transition-all cursor-pointer"
              >
                {item}
              </button>
            ))}
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 rounded-2xl bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-neon"
            >
              Enterprise Portal
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 glass pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {['Services', 'Templates', 'Pricing', 'About'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-2xl font-bold text-white text-left"
                >
                  {item}
                </button>
              ))}
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-agency-blue to-agency-purple text-white font-bold text-center"
              >
                Get Free Strategy Call
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto px-6">
        {/* Main Layout Grid (Hero + Featured Templates) */}
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 pt-32 pb-20 md:pt-48 md:pb-32 items-center">
          {/* Hero Section */}
          <div className="flex flex-col items-start text-left lg:pr-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass mb-10 border-agency-purple/20"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-agency-purple animate-ping shadow-[0_0_12px_rgba(139,92,246,0.6)]" />
              <span className="text-[10px] font-bold tracking-[3px] uppercase text-agency-purple/80">Premium Enterprise Solutions</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-6xl md:text-[5.5rem] font-display font-extrabold text-white leading-[0.95] mb-10 tracking-[-4px] text-gradient"
            >
              Blueprints for <br /> 
              Exponential <br />
              Digital Scale
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-md text-xl text-agency-blue/50 mb-12 font-medium leading-relaxed"
            >
              We engineer industrial-grade sales architectures and SaaS systems designed for massive lead generation and global business growth.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
            >
              <a 
                href={whatsappLink}
                className="px-10 py-5 rounded-2xl bg-agency-purple text-white font-bold text-sm hover:scale-[1.02] transition-all flex items-center justify-center gap-3 shadow-[0_12px_32px_rgba(139,92,246,0.4)] relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
                <span className="relative z-10 font-bold uppercase tracking-widest text-[10px]">Initiate Strategy Call</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </a>
              <button 
                onClick={() => scrollToSection('templates')}
                className="px-10 py-5 rounded-2xl glass text-white font-bold text-sm hover:bg-white/10 transition-all border border-white/10"
              >
                Explore Portfolio
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-16 flex flex-wrap gap-8 opacity-50 grayscale hover:grayscale-0 transition-all text-xs font-bold uppercase tracking-widest text-white"
            >
              <div className="flex items-center gap-2"><Award size={16}/> Industrial Delivery</div>
              <div className="flex items-center gap-2"><Zap size={16}/> ROI Forecasting</div>
            </motion.div>
          </div>

          {/* Featured Templates (The split part from the theme) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="template-section glass rounded-[32px] p-6 lg:p-8 relative hidden lg:block"
          >
            <div className="filter-bar flex gap-4 mb-8 border-b border-white/5 pb-4 overflow-x-auto no-scrollbar">
              {CATEGORIES.slice(0, 5).map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                    selectedCategory === cat 
                      ? 'bg-agency-blue text-white' 
                      : 'bg-white/5 text-gray-500 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              {TEMPLATES.slice(0, 4).map(template => (
                  <a 
                    key={template.id}
                    href={template.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-card rounded-2xl p-3 group cursor-pointer block"
                  >
                    <div className="aspect-video rounded-lg bg-white/5 mb-3 overflow-hidden border border-white/5 relative">
                      <img 
                    src={template.image} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  />
                      <div className="absolute top-2 left-2 text-[8px] font-black uppercase text-agency-blue bg-black/50 px-1.5 py-0.5 rounded-sm">{template.category}</div>
                    </div>
                    <h4 className="text-xs font-bold text-white truncate">{template.title}</h4>
                  </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Partnership Bar */}
        <div className="py-20 border-y border-white/5 bg-white/[0.01]">
          <div className="flex flex-col items-center gap-12">
            <span className="text-[10px] font-bold uppercase tracking-[4px] text-white/20">Integrated with Industry Standards</span>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 invert hover:opacity-100 transition-all">
              {PARTNER_LOGOS.map(partner => (
                <img 
                  key={partner.name} 
                  src={partner.logo} 
                  alt={partner.name} 
                  className="h-6 md:h-10 w-auto" 
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Services Section */}
        <section id="services" className="py-32">
          <div className="flex flex-col items-center mb-20 text-center">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">High-Performance Solutions</h2>
            <div className="w-20 h-1 bg-agency-purple rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
              {SERVICES.map((service, idx) => {
                const Icon = ICON_MAP[service.icon];
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-card p-8 rounded-3xl group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      {Icon && <Icon className="text-agency-blue" size={32} />}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                    <p className="text-gray-400 mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    <a 
                      href={whatsappLink}
                      className="inline-flex items-center gap-2 text-white font-bold group-hover:text-agency-purple transition-colors"
                    >
                      Get This Solution <ChevronRight size={18} />
                    </a>
                  </motion.div>
                );
              })}
            </div>
        </section>

        {/* Strategic Roadmap */}
        <section id="methodology" className="py-32 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 rail-text opacity-10">THE ROADMAP</div>
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
            <div className="md:w-1/3">
              <span className="text-[10px] font-bold uppercase tracking-[4px] text-agency-purple mb-6 block">Our Methodology</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">Refined Strategic Engineering</h2>
              <p className="text-agency-blue/60 text-lg leading-relaxed">Most agencies guess. We engineer. Every pixel and line of code is measured against your bottom line metrics.</p>
            </div>
            <div className="md:w-2/3 grid gap-6">
              {METHODOLOGY.map((m, idx) => (
                <motion.div
                  key={m.step}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="glass-card p-10 rounded-[32px] flex items-start gap-8 relative overflow-hidden group"
                >
                  <div className="text-5xl font-display font-black text-white/5 group-hover:text-agency-purple/20 transition-colors">{m.step}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">{m.title}</h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">{m.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Template Showcase (Full Grid) */}
        <section id="templates" className="py-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">Template Gallery</h2>
              <p className="text-agency-blue/60 max-w-md text-lg">Our blueprints for success. Proven layouts across multiple industries.</p>
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 md:pb-0">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                    selectedCategory === cat 
                      ? 'bg-agency-blue text-white' 
                      : 'bg-white/5 text-gray-500 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

            <motion.div 
              layout
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredTemplates.map(template => (
                  <motion.div
                    key={template.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="glass-card rounded-3xl overflow-hidden group"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img 
                        src={template.image} 
                        alt={template.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full glass text-[10px] font-bold uppercase tracking-widest text-white">
                          {template.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2">{template.title}</h3>
                      <p className="text-sm text-gray-400 mb-6">{template.description}</p>
                      <a 
                        href={template.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full inline-flex items-center justify-center py-3 rounded-xl glass text-white font-bold hover:bg-white hover:text-black transition-all"
                      >
                        Live Preview
                      </a>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
        </section>

        {/* ROI Forecasting Section */}
        <section className="py-32">
          <div className="glass-card rounded-[48px] p-10 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-radial from-agency-purple/10 to-transparent blur-[80px]" />
            <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-5xl font-display font-extrabold text-white mb-8 tracking-tight uppercase">Predict Your <br/><span className="text-agency-purple">Growth</span></h2>
                <div className="space-y-12">
                  <div className="space-y-6">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-agency-blue/40 font-mono">
                      <span>Monthly Traffic</span>
                      <span className="text-white">{monthlyTraffic.toLocaleString()}</span>
                    </div>
                    <input 
                      type="range" min="1000" max="100000" step="1000" 
                      value={monthlyTraffic} 
                      onChange={(e) => setMonthlyTraffic(Number(e.target.value))}
                      className="w-full h-1.5 bg-white/5 rounded-full appearance-none accent-agency-purple overflow-hidden"
                    />
                  </div>
                  <div className="space-y-6">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-agency-blue/40 font-mono">
                      <span>Current CVR %</span>
                      <span className="text-white">{conversionRate}%</span>
                    </div>
                    <input 
                      type="range" min="0.1" max="10" step="0.1" 
                      value={conversionRate} 
                      onChange={(e) => setConversionRate(Number(e.target.value))}
                      className="w-full h-1.5 bg-white/5 rounded-full appearance-none accent-agency-blue overflow-hidden"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-6">
                <div className="glass p-10 rounded-[32px] border-white/5">
                  <div className="text-[10px] font-bold text-white/30 uppercase tracking-[4px] mb-4">Current Monthly Baseline</div>
                  <div className="text-5xl font-display font-medium text-white tracking-tight">${projectedRevenue}</div>
                </div>
                <div className="bg-gradient-to-br from-agency-purple/20 to-agency-blue/20 p-10 rounded-[32px] border border-agency-purple/30 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-10"><History size={64} /></div>
                  <div className="text-[10px] font-bold text-agency-purple uppercase tracking-[4px] mb-4">With Alimul Optimization</div>
                  <div className="text-7xl font-display font-bold text-white tracking-tighter mb-4">${optimizedRevenue}</div>
                  <div className="text-lg font-bold text-agency-green bg-agency-green/10 px-4 py-2 rounded-full inline-block">Estimated ROI Lift: ${yearlyLift}/yr</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enterprise Resilience Section */}
        <section className="py-32">
          <div className="flex flex-col items-center text-center mb-24">
            <span className="text-[10px] font-bold uppercase tracking-[5px] text-agency-blue mb-6">Infrastructure</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">Enterprise Architecture</h2>
            <p className="text-agency-blue/60 max-w-2xl text-lg">We build for scale using the same tech stacks that power high-frequency trading and global SaaS platforms.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: Shield, title: 'Zero-Trust Security', desc: 'Encrypted at rest, in transit, with automated WAF/DDoS shielding.' },
              { icon: Database, title: 'Distributed Systems', desc: 'Edge-cached processing with <50ms global latency.' },
              { icon: Infinity, title: 'High Availability', desc: 'Multi-cloud redundancy with 99.99% operational uptime SLA.' },
              { icon: Lock, title: 'Data Sovereignty', desc: 'GDPR/HIPAA compliant storage in 24 global edge locations.' },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                className="glass p-10 rounded-[32px] border-white/5 hover:border-agency-purple/50 transition-colors"
                whileHover={{ y: -10 }}
              >
                <div className="w-12 h-12 rounded-2xl bg-agency-purple/10 flex items-center justify-center mb-8">
                  <feature.icon size={24} className="text-agency-purple" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 leading-tight">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Growth Features */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
            <div className="flex-1">
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">Engineered for <span className="text-agency-blue">Exponential Growth</span></h2>
              <div className="grid gap-6">
                {GROWTH_FEATURES.map((feature, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-4 py-4 border-b border-white/5"
                  >
                    <div className="w-8 h-8 rounded-full bg-agency-purple/20 flex items-center justify-center">
                      <CheckCircle2 size={20} className="text-agency-purple" />
                    </div>
                    <span className="text-lg font-medium text-gray-200">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="relative aspect-square glass rounded-[40px] flex items-center justify-center p-12">
                <div className="absolute inset-0 bg-gradient-to-tr from-agency-blue/20 to-agency-purple/20 rounded-[40px]" />
                <PieChart size={120} className="text-white relative z-10" />
                <div className="absolute top-10 right-10 p-6 glass rounded-2xl animate-bounce">
                  <div className="text-2xl font-bold">+2x</div>
                  <div className="text-[10px] uppercase font-bold text-gray-400">Leads Generated</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-32 px-6 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Client Stories</h2>
              <p className="text-gray-400">Join 120+ happy business owners worldwide.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, idx) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-8 rounded-3xl"
                >
                  <div className="flex gap-1 mb-6 text-yellow-500">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-lg text-gray-300 mb-8 italic">"{t.content}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/10">
                      {t.image ? (
                        <img src={t.image} alt={t.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-agency-blue to-agency-purple" />
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-white">{t.name}</div>
                      <div className="text-xs text-agency-blue font-medium uppercase tracking-wider">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About / Founder */}
        <section id="about" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="glass-card rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center gap-16">
              <div className="w-64 md:w-80 h-64 md:h-80 relative flex-shrink-0">
                <div className="absolute inset-0 bg-agency-purple/30 rounded-full blur-[80px]" />
                <img 
                  src="https://images.pexels.com/photos/8360207/pexels-photo-8360207.jpeg" 
                  alt="Md Alimul Islam Sabuj"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover rounded-full relative z-10 border-4 border-white/10 shadow-[0_0_40px_rgba(139,92,246,0.3)]"
                />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-agency-purple mb-4 block">Founder & Specialist</span>
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Md Alimul Islam Sabuj</h2>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                  Digital Marketing Specialist with 3+ years of experience helping businesses scale through Google Ads, PPC, SEO, and strategic Lead Generation. Expertise in Website Development, Customer Support, and Email Marketing systems.
                </p>
                <div className="flex flex-wrap gap-4 mb-12">
                  <span className="px-4 py-2 rounded-full glass text-sm font-semibold text-white">Google Ads Expert</span>
                  <span className="px-4 py-2 rounded-full glass text-sm font-semibold text-white">Facebook Ads Pro</span>
                  <span className="px-4 py-2 rounded-full glass text-sm font-semibold text-white">Full-Stack Marketer</span>
                  <span className="px-4 py-2 rounded-full glass text-sm font-semibold text-white">Website Developer</span>
                  <span className="px-4 py-2 rounded-full glass text-sm font-semibold text-white">Email Strategist</span>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 border-t border-white/5 pt-12">
                  <div>
                    <div className="text-2xl font-bold text-white">3+ Years</div>
                    <div className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Experience</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">Global</div>
                    <div className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Client Base</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">SEM/PPC</div>
                    <div className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Main Focus</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">ROI+</div>
                    <div className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Strategy</div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <a href="https://www.linkedin.com/in/alimul-islam1/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Linkedin size={20} />
                  </a>
                  <a href="https://www.facebook.com/mdalimul.islamsabuj/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Facebook size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Investment Plans</h2>
              <p className="text-gray-400">Transparent pricing for every stage of your business.</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {PRICING_PLANS.map((plan, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative p-10 rounded-[40px] flex flex-col ${
                    plan.highlighted 
                      ? 'bg-gradient-to-b from-agency-blue/10 to-agency-purple/10 border-2 border-agency-purple shadow-neon' 
                      : 'glass border border-white/10'
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-agency-purple text-white text-xs font-bold uppercase tracking-widest">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="text-5xl font-display font-bold text-white mb-8">
                    {plan.price}
                  </div>
                  <div className="space-y-4 mb-12 flex-grow">
                    {plan.features.map(feat => (
                      <div key={feat} className="flex items-center gap-3 text-gray-300">
                        <CheckCircle2 size={18} className="text-agency-blue" />
                        <span className="text-sm">{feat}</span>
                      </div>
                    ))}
                  </div>
                  <a 
                    href={getPlanWhatsAppLink(plan.name, plan.price)}
                    target="_blank"
                    rel="noreferrer"
                    className={`w-full py-4 rounded-xl font-bold text-center transition-all ${
                      plan.highlighted 
                        ? 'bg-white text-black hover:scale-105 shadow-[0_20px_40px_rgba(255,255,255,0.1)]' 
                        : 'glass text-white hover:bg-white/10'
                    }`}
                  >
                    {plan.cta}
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center mb-20">
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Experience</h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-agency-blue to-agency-purple rounded-full" />
            </div>

            <div className="max-w-3xl mx-auto space-y-8 relative before:absolute before:inset-y-0 before:left-8 before:w-px before:bg-white/10">
              {EXPERIENCE_TIMELINE.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="pl-20 relative group"
                >
                  <div className="absolute left-[30px] top-2 w-4 h-4 rounded-full bg-agency-blue ring-8 ring-agency-blue/10 group-hover:bg-agency-purple transition-colors" />
                  <div className="glass-card p-8 rounded-3xl">
                    <span className="text-xs font-bold text-agency-purple tracking-widest uppercase mb-2 block">{exp.period}</span>
                    <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                    <div className="text-agency-blue font-medium mb-4">{exp.company}</div>
                    <p className="text-gray-400 leading-relaxed">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="glass-card rounded-[40px] overflow-hidden flex flex-col md:flex-row">
              <div className="flex-1 p-8 md:p-16 bg-gradient-to-br from-agency-blue to-agency-purple">
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">Ready to grow? <br /> Let's talk business.</h2>
                <p className="text-white/80 text-lg mb-12">
                  Drop us a message or jump straight to WhatsApp for an instant consultation.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-white font-medium">
                    <div className="p-3 bg-white/20 rounded-xl"><MessageCircle size={24} /></div>
                    <span>WhatsApp Consultation Available</span>
                  </div>
                  <div className="flex items-center gap-4 text-white font-medium">
                    <div className="p-3 bg-white/20 rounded-xl"><Zap size={24} /></div>
                    <span>24h Response Time Guaranteed</span>
                  </div>
                </div>
              </div>
              <div className="flex-[1.2] p-8 md:p-16">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">FullName</label>
                    <input 
                      type="text" 
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:border-agency-purple outline-none transition-colors" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:border-agency-purple outline-none transition-colors" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Business Link / Idea</label>
                    <textarea 
                      rows={4} 
                      value={formDetails}
                      onChange={(e) => setFormDetails(e.target.value)}
                      placeholder="Briefly describe your project or share a link"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:border-agency-purple outline-none transition-colors" 
                    />
                  </div>
                  <a 
                    href={getDynamicWhatsAppLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-5 rounded-xl bg-white text-black font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
                  >
                    Send to WhatsApp <ArrowRight size={20} />
                  </a>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-32 px-6 border-t border-white/5 relative overflow-hidden bg-white/[0.01]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-agency-purple/20 to-transparent" />
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
            <div className="space-y-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-agency-blue to-agency-purple flex items-center justify-center font-bold text-white text-lg shadow-neon">A</div>
                <span className="text-xl font-display font-bold text-white">Alimul Web Solution</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed pr-8">
                The world's leading strategic architecture agency for businesses ready to dominate their digital landscape through high-fidelity systems and ROI-focused engineering.
              </p>
              <div className="flex gap-4">
                {[Linkedin, Twitter, Github].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-white hover:text-black transition-all group">
                    <Icon size={18} className="group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-[3px] text-[10px]">Expertise</h4>
              <ul className="space-y-4">
                {['High-Speed E-commerce', 'Strategic Funnel Design', 'Custom SaaS Ecosystems', 'Medical/Clinic Portals', 'Automated Marketing Systems'].map(item => (
                  <li key={item}><a href="#" className="text-gray-500 hover:text-agency-purple transition-colors text-sm font-medium">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-[3px] text-[10px]">Company</h4>
              <ul className="space-y-4">
                {['Our Methodology', 'Template Library', 'Success Stories', 'Global Network', 'Corporate Support'].map(item => (
                  <li key={item}><a href="#" className="text-gray-500 hover:text-agency-purple transition-colors text-sm font-medium">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-[3px] text-[10px]">Global Contact</h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg glass flex items-center justify-center flex-shrink-0"><Mail size={14} className="text-agency-blue" /></div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-white/30 tracking-widest mb-1">Direct Email</div>
                    <a href="mailto:dealswithalimul@gmail.com" className="text-sm font-medium text-white hover:text-agency-purple transition-colors">dealswithalimul@gmail.com</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg glass flex items-center justify-center flex-shrink-0"><MessageCircle size={14} className="text-agency-purple" /></div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-white/30 tracking-widest mb-1">WhatsApp Live</div>
                    <div className="text-sm font-medium text-white">Direct Consultation</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-gray-600 text-xs font-medium">© 2024 Alimul Web Solution. Engineered for Global Excellence.</p>
            <div className="flex gap-10">
              {['Privacy Policy', 'Service Agreement', 'Cookie Architecture'].map(item => (
                <a key={item} href="#" className="text-gray-600 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-wider">{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-agency-green text-white flex items-center justify-center shadow-[0_8px_24px_rgba(34,197,94,0.4)] hover:scale-110 transition-transform z-50 animate-bounce"
      >
        <MessageCircle size={32} fill="currentColor" />
      </a>
    </div>
  );
}
