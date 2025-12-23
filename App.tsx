
import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  MessageSquare, 
  Database, 
  ArrowRight, 
  Check, 
  Code, 
  Zap, 
  BarChart3, 
  Menu, 
  X,
  BrainCircuit,
  ShieldCheck,
  Settings,
  Activity
} from 'lucide-react';
import FadeInSection from './components/FadeInSection';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Handle scroll for navbar transparency
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle mouse movement for hero interaction
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-fuchsia-500 selection:text-white overflow-x-hidden">
      {/* Background Ambient Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-violet-900/20 rounded-full blur-[128px] animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[-5%] w-[30vw] h-[30vw] bg-fuchsia-900/20 rounded-full blur-[128px]"></div>
      </div>

      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-br from-violet-500 to-fuchsia-500">R</span>
            </div>
            <span className="text-xl font-bold tracking-tight">RockWell <span className="text-zinc-400 font-light">Intelligence</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-zinc-400">
            <a href="#vision" className="hover:text-white transition-colors">Vision</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#enterprise" className="hover:text-white transition-colors">Enterprise</a>
            <button className="px-5 py-2 rounded-full bg-white text-black hover:bg-zinc-200 transition-colors font-semibold">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-zinc-950 border-b border-white/10 py-6 px-6 flex flex-col space-y-4 md:hidden">
            <a href="#vision" className="text-zinc-300 hover:text-white" onClick={() => setIsMenuOpen(false)}>Vision</a>
            <a href="#services" className="text-zinc-300 hover:text-white" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="#pricing" className="text-zinc-300 hover:text-white" onClick={() => setIsMenuOpen(false)}>Pricing</a>
            <button className="w-full py-3 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold">
              Get Started
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 z-10 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${50 + mousePos.x * 20}% ${50 + mousePos.y * 20}%, rgba(139, 92, 246, 0.15), transparent 50%)`
          }}
        />
        
        <div className="text-center max-w-6xl mx-auto space-y-6 relative">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-4 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse"></span>
            <span className="text-xs font-medium tracking-wide text-zinc-300 uppercase">Where Intelligence Meets Optimization</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-zinc-500 leading-[1.1]">
            The AI Shift Has Already Started. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-white">
              Automation Starts the Shift, <br className="hidden md:block"/> Transformation Completes It.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            From basic SMS sequences to full-scale AI transformation. We rebuild your business infrastructure for the intelligence age.
          </p>
          
          <div className="flex flex-col items-center gap-5 pt-2">
            {/* Mega CTA */}
            <div className="flex flex-col items-center gap-3 w-full">
              <button className="w-full sm:w-auto px-12 py-6 rounded-full bg-black text-white text-xl md:text-2xl font-bold border border-white shadow-[0_0_50px_rgba(255,255,255,0.5)] hover:shadow-[0_0_100px_rgba(255,255,255,0.8)] transition-all duration-300 transform hover:scale-[1.02] relative z-20">
                Schedule a Free AI Strategy Call
              </button>
              <div className="text-[10px] md:text-xs text-white font-medium tracking-wide text-center flex flex-wrap justify-center gap-x-3 gap-y-1">
                <span>• No Obligation</span>
                <span>• 30 Minutes</span>
                <span>• Identify Automation Gaps & Opportunities</span>
                <span>• Clear Transformation Roadmap</span>
              </div>
            </div>

            {/* Secondary Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="group relative px-8 py-4 rounded-full bg-white text-black font-bold text-lg overflow-hidden transition-all hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-200 to-fuchsia-200 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center">
                  Explore Tiers <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button className="px-8 py-4 rounded-full border border-zinc-700 hover:border-zinc-500 hover:bg-white/5 text-white font-medium transition-all">
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Vision Section */}
      <section id="vision" className="py-32 px-6 border-t border-white/5 bg-zinc-950 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <FadeInSection>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
              We don't just automate tasks. <br />
              <span className="text-zinc-500">We re-engineer workflows.</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-12">
              RockWell Intelligence Systems bridges the gap between simple tools and complex enterprise orchestration. Whether you need a starter voice bot or a complete codebase overhaul, our tiered approach ensures you scale effectively.
            </p>
          </FadeInSection>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {[
              { icon: MessageSquare, title: "Enterprise Orchestration", desc: "Premium AI transformation sequences and high-level automation." },
              { icon: Database, title: "Scalable Database", desc: "Self-upkeeping system that gets better with every input." },
              { icon: BrainCircuit, title: "Cognitive AI Voice Agent", desc: "Intelligent voice models that learn and adapt to your business." },
            ].map((item, i) => (
              <FadeInSection key={i} delay={i * 100}>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-violet-500/30 transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center mb-4 group-hover:bg-violet-500/20 transition-colors">
                    <item.icon className="w-6 h-6 text-white group-hover:text-violet-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-zinc-500 text-sm">{item.desc}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6 relative z-10 bg-black">
        <div className="max-w-7xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-20">
              <span className="text-fuchsia-500 font-semibold tracking-wider uppercase text-sm">Deployment Packages</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-6">Choose your velocity.</h2>
              <p className="text-zinc-400 max-w-xl mx-auto">
                From essential automation to full-service "Done For You" implementation.
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {/* Starter */}
            <FadeInSection delay={0} className="h-full">
              <div className="h-full p-8 rounded-3xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-all flex flex-col">
                <div className="mb-6">
                  <h3 className="text-xl font-medium text-zinc-300">Starter</h3>
                  <div className="flex items-baseline mt-4">
                    <span className="text-4xl font-bold text-white">$1,000+</span>
                    <span className="ml-2 text-zinc-500 text-sm font-medium uppercase tracking-wide">One-Time</span>
                  </div>
                  <p className="text-sm text-zinc-500 mt-2">Instant lead contact & basic booking.</p>
                  <div className="inline-block px-3 py-1 mt-3 bg-zinc-800 rounded-full text-[10px] text-zinc-400 uppercase tracking-wider">
                    24-48 Hour Delivery
                  </div>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    'AI Voice Agent Setup (Vapi)',
                    '2-Touch SMS Follow-Up',
                    'Lead Routing (LeadBase → Sheets)',
                    'Calendly & Calendar Sync',
                    'Quality Assurance Testing'
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-zinc-300">
                      <Check className="w-5 h-5 text-zinc-500 mr-3 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-4 rounded-xl border border-white/20 hover:bg-white hover:text-black transition-all font-semibold">
                  Select Starter
                </button>
              </div>
            </FadeInSection>

            {/* Pro */}
            <FadeInSection delay={150} className="h-full">
              <div className="h-full p-8 rounded-3xl border border-violet-500/30 bg-gradient-to-b from-violet-900/10 to-black hover:border-violet-500/50 transition-all flex flex-col relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500"></div>
                <div className="mb-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-medium text-white">Pro</h3>
                    <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-bold uppercase">Popular</span>
                  </div>
                  <div className="flex items-baseline mt-4">
                    <span className="text-4xl font-bold text-white">$2,500+</span>
                    <span className="ml-2 text-zinc-500 text-sm font-medium uppercase tracking-wide">One-Time</span>
                  </div>
                  <p className="text-sm text-zinc-400 mt-2">Recover missed leads & nurture prospects.</p>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    'Everything in Starter',
                    'Advanced Logic Sequences (3 Types)',
                    'Missed Call Text-Back',
                    'Ringless Voicemail Drops',
                    'Custom Agent Personality',
                    'Weekly Reporting Snapshot'
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-white">
                      <Check className="w-5 h-5 text-violet-400 mr-3 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-4 rounded-xl bg-white text-black hover:scale-[1.02] transition-all font-bold shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                  Select Pro
                </button>
              </div>
            </FadeInSection>

            {/* DFY */}
            <FadeInSection delay={300} className="h-full">
              <div className="h-full p-8 rounded-3xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-all flex flex-col">
                <div className="mb-6">
                  <h3 className="text-xl font-medium text-zinc-300">Done For You</h3>
                  <div className="flex items-baseline mt-4">
                    <span className="text-4xl font-bold text-white">$5,000+</span>
                    <span className="ml-2 text-zinc-500 text-sm font-medium uppercase tracking-wide">One-Time</span>
                  </div>
                  <p className="text-sm text-zinc-500 mt-2">Full growth system & lead wiring.</p>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    'Everything in Pro',
                    'Custom Landing Page & Funnel',
                    'Ads & Lead Source Wiring',
                    'A/B Split Messaging Variants',
                    '14-Day Performance Tuning',
                    'Full System Diagram & Handoff'
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-zinc-300">
                      <Check className="w-5 h-5 text-zinc-500 mr-3 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-4 rounded-xl border border-white/20 hover:bg-white hover:text-black transition-all font-semibold">
                  Contact Sales
                </button>
              </div>
            </FadeInSection>
          </div>

          {/* Monthly Management Card */}
          <FadeInSection delay={400}>
            <div className="max-w-6xl mx-auto rounded-3xl border border-white/10 bg-zinc-900/30 p-8 md:p-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-900/10 rounded-full blur-[80px] group-hover:bg-fuchsia-900/20 transition-all"></div>
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between relative z-10 gap-8">
                <div className="flex-1">
                   <div className="flex items-center space-x-3 mb-4">
                     <div className="p-2 rounded-lg bg-zinc-800">
                        <Activity className="w-5 h-5 text-fuchsia-400" />
                     </div>
                     <span className="text-fuchsia-400 font-semibold tracking-wider uppercase text-xs">Optional Add-On</span>
                   </div>
                   <h3 className="text-3xl font-bold mb-3">Monthly Management</h3>
                   <p className="text-zinc-400 max-w-xl">
                     Ensure your automation ecosystem evolves with your business. We handle the tuning so you can focus on the leads.
                   </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-8 w-full md:w-auto">
                   <div className="space-y-3">
                      <div className="flex items-center text-sm text-zinc-300">
                        <Settings className="w-4 h-4 text-zinc-500 mr-3" />
                        Ongoing Script Tuning
                      </div>
                      <div className="flex items-center text-sm text-zinc-300">
                        <BarChart3 className="w-4 h-4 text-zinc-500 mr-3" />
                        Monthly Performance Reporting
                      </div>
                   </div>
                   <div className="space-y-3">
                      <div className="flex items-center text-sm text-zinc-300">
                        <BrainCircuit className="w-4 h-4 text-zinc-500 mr-3" />
                        Follow-Up Logic Optimization
                      </div>
                      <div className="flex items-center text-sm text-zinc-300">
                        <ShieldCheck className="w-4 h-4 text-zinc-500 mr-3" />
                        System Health Checks
                      </div>
                   </div>
                </div>

                <div className="flex flex-col items-end min-w-[140px]">
                   <span className="text-3xl font-bold text-white">$250+</span>
                   <span className="text-zinc-500 text-sm">/month</span>
                   <button className="mt-4 text-sm font-semibold text-white border-b border-white/30 hover:border-white pb-1 transition-all">
                     Add to Package
                   </button>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Enterprise Transformation Section */}
      <section id="enterprise" className="py-32 px-6 bg-zinc-950 relative overflow-hidden">
        <div className="absolute top-1/2 right-[-20%] w-[600px] h-[600px] bg-gradient-to-b from-fuchsia-900/20 to-purple-900/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto">
          <FadeInSection>
            <div className="mb-20">
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Beyond Automation.<br/>This is Transformation.</h2>
              <p className="text-xl text-zinc-400 max-w-2xl">
                For clients ready to scale, we transition from tools to infrastructure. 
                We remodel the orchestration of your business.
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <FadeInSection delay={100} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              <div className="border border-white/10 bg-black/50 p-10 rounded-3xl h-full backdrop-blur-sm hover:border-fuchsia-500/30 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center mb-8 border border-white/5">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Effective & Efficient Training</h3>
                <p className="text-zinc-400 leading-relaxed mb-6">
                  Technology is only as good as the team wielding it. We provide enterprise-grade training modules to ensure your staff leverages AI assistants and automation sequences effectively, reducing friction and adoption time.
                </p>
                <div className="flex items-center text-sm font-semibold text-fuchsia-400 uppercase tracking-wide group-hover:text-fuchsia-300 transition-colors">
                  <span>Upskill your workforce</span> <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={200} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-pink-600 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              <div className="border border-white/10 bg-black/50 p-10 rounded-3xl h-full backdrop-blur-sm hover:border-violet-500/30 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center mb-8 border border-white/5">
                  <Code className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Scalable Codebase & Consulting</h3>
                <p className="text-zinc-400 leading-relaxed mb-6">
                  We don't just use no-code tools. We build custom, scalable codebases and provide strategic consulting to optimize your entire software stack. We ensure your data flow is secure, fast, and ready for the next decade of AI advancement.
                </p>
                <div className="flex items-center text-sm font-semibold text-violet-400 uppercase tracking-wide group-hover:text-violet-300 transition-colors">
                  <span>Future-proof architecture</span> <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={300} className="relative group lg:col-span-2">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              <div className="border border-white/10 bg-black/50 p-10 rounded-3xl h-full backdrop-blur-sm hover:border-purple-500/30 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center mb-8 border border-white/5 shadow-inner">
                  <Cpu className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Software & AI Development</h3>
                <p className="text-zinc-400 leading-relaxed mb-6">
                  From bespoke web applications to complex machine learning integrations, we engineer the software that powers your new automated reality. We build the custom tools your enterprise needs to operate at scale.
                </p>
                <div className="flex items-center text-sm font-semibold text-purple-400 uppercase tracking-wide group-hover:text-purple-300 transition-colors">
                  <span>Full-Stack Engineering</span> <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 bg-black relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-20">
              <span className="text-fuchsia-500 font-semibold tracking-wider uppercase text-sm">Client Success</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-white">
                Trusted by Industry Leaders.
              </h2>
              <p className="text-zinc-400 max-w-xl mx-auto">
                See how we've helped forward-thinking companies rewrite their operational DNA.
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "RockWell didn't just add a chatbot; they completely restructured our lead intake. Our booking rate tripled in the first 14 days. It feels like we hired a team of 10 overnight.",
                author: "Julia Vance",
                role: "Director of Operations",
                company: "Summit Peak Properties"
              },
              {
                quote: "The transition from manual follow-ups to RockWell's cognitive voice agent was seamless. It handles complexity that other tools simply couldn't touch. Truly enterprise-grade.",
                author: "Robert Sterling",
                role: "Owner",
                company: "IronClad Contracting"
              },
              {
                quote: "We were drowning in data entry. The Scalable Database system they built doesn't just store info; it actually cleans and organizes itself. It's the most high-leverage investment we've made.",
                author: "Amara Singh",
                role: "Founder",
                company: "Nexus Logistics"
              }
            ].map((testimonial, i) => (
              <FadeInSection key={i} delay={i * 150} className="h-full">
                <div className="h-full p-8 rounded-3xl border border-white/10 bg-zinc-900/20 hover:bg-zinc-900/40 transition-all duration-300 relative group">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="mb-6">
                    <div className="w-10 h-10 rounded-full bg-violet-500/10 flex items-center justify-center mb-4">
                      <MessageSquare className="w-5 h-5 text-violet-400 fill-violet-400/20" />
                    </div>
                    <p className="text-zinc-300 leading-relaxed text-lg">"{testimonial.quote}"</p>
                  </div>
                  <div className="flex items-center mt-auto pt-6 border-t border-white/5">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-white font-bold text-sm mr-3">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm">{testimonial.author}</h4>
                      <p className="text-zinc-500 text-xs">{testimonial.role}, {testimonial.company}</p>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 border-t border-white/10 bg-black text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-white">
            Ready to Scale?
          </h2>
          <p className="text-zinc-400 text-lg mb-10">
            Join the forward-thinking companies remodeling their business with RockWell Intelligence Systems.
          </p>
          <button className="px-10 py-5 bg-white text-black text-xl font-bold rounded-full hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_80px_rgba(139,92,246,0.8)]">
            Book Strategic Call
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-zinc-600">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-zinc-800 rounded flex items-center justify-center text-white text-xs">R</div>
              <span>© 2024 RockWell Intelligence Systems. All rights reserved.</span>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
