import React, { useState } from 'react';
import { Plus, List, ArrowRight, Shield, Zap, Layout, Home, History as HistoryIcon, FileText, CheckCircle2, ChevronRight } from 'lucide-react';
import ProposalForm from './components/ProposalForm';
import ProposalPreview from './components/ProposalPreview';
import History from './components/History';
import { ProposalData } from './types';
import { getProposals, saveProposal, deleteProposal } from './utils/storage';

// High-fidelity Assets - Explicitly mapped to your brand images
const ASSETS = {
  LOGO: '/logo.png',
  HERO: '/vr-person.jpg',
  FEATURE: '/vr-landscape.jpg'
};

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'generate' | 'preview' | 'history'>('home');
  const [currentProposal, setCurrentProposal] = useState<ProposalData | null>(null);

  const handleGenerate = (data: ProposalData) => {
    saveProposal(data);
    setCurrentProposal(data);
    setView('preview');
  };

  const handleViewDetails = (proposal: ProposalData) => {
    setCurrentProposal(proposal);
    setView('preview');
  };

  return (
    <div className="min-h-screen selection:bg-primary/20">
      {/* Background Decorations */}
      <div className="orb orb-primary"></div>
      <div className="orb orb-secondary"></div>

      {/* Modern Fixed Header */}
      <nav className="glass-header">
        <div className="container nav-content">
          <div className="flex items-center gap-6 cursor-pointer group" onClick={() => setView('home')}>
             <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center p-0 shadow-lg group-hover:rotate-6 transition-all duration-500 overflow-hidden border border-slate-100 p-2">
               {/* Using your provided logo */}
               <img 
                 src={ASSETS.LOGO} 
                 alt="WeXR" 
                 className="w-full h-full object-contain"
                 onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=W&background=fb7185&color=fff';
                 }}
               />
             </div>
             <div className="hidden sm:flex flex-col">
               <span className="font-heading text-2xl tracking-tighter uppercase text-slate-900 leading-none">WeXR <span className="text-primary italic">Immersive</span></span>
               <span className="text-[9px] uppercase font-black text-slate-400 tracking-[0.4em] mt-1.5 opacity-70">
                 Elite Proposal Generator
               </span>
             </div>
          </div>
          
          <div className="flex bg-slate-100/50 p-1.5 rounded-full border border-slate-200/50">
            {[
              { id: 'home', label: 'Overview' },
              { id: 'history', label: 'Archives' }
            ].map((tab) => (
              <button 
                key={tab.id}
                className={`nav-link ${view === tab.id || (tab.id === 'home' && (view === 'generate' || view === 'preview')) ? 'active' : ''}`}
                onClick={() => setView(tab.id as any)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main>
        {view === 'home' && (
          <div className="animate-up">
            {/* Hero Section - The First Impression */}
            <section className="relative pt-12 md:pt-24 pb-24 md:pb-40 overflow-hidden">
               <div className="container relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
                  <div className="hero-content">
                    <div className="badge-vibe">
                       <Zap size={14} fill="currentColor" className="mr-2" /> Next-Generation Strategy Engine
                    </div>
                    <h1 className="hero-title">
                      Impactful <br/>
                      <span className="text-gradient">Immersion.</span> <br/>
                      Defined.
                    </h1>
                    <p className="text-lg md:text-xl text-slate-500 max-w-lg mb-12 font-medium leading-relaxed">
                      WEXR experts use this proprietary engine to translate complex AR/VR visions 
                      into professional, high-stakes project proposals in seconds.
                    </p>
                    <div className="flex flex-wrap gap-5 btn-group">
                      <button className="btn-pill btn-primary" onClick={() => setView('generate')}>
                        Start Building <ChevronRight size={20} />
                      </button>
                      <button className="btn-pill btn-secondary" onClick={() => setView('history')}>
                        View History
                      </button>
                    </div>
                  </div>
                  
                  <div className="relative">
                     {/* Using your provided VR Person image */}
                     <div className="image-container-hero">
                        <img 
                          src={ASSETS.HERO} 
                          alt="VR Person" 
                          className="img-vibe"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&q=80&w=1000';
                          }}
                        />
                     </div>
                     <div className="absolute -bottom-10 -left-10 vibe-card !p-8 hidden md:block animate-bounce shadow-2xl">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                              <CheckCircle2 size={24} />
                           </div>
                           <div>
                              <p className="text-xs font-black uppercase text-slate-900">Output Optimized</p>
                              <p className="text-[10px] text-slate-400 font-bold">100% Success Rate</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </section>

            {/* Feature Bento Box - Refined Design */}
            <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black opacity-50"></div>
              <div className="container relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-20">
                   <h2 className="text-4xl md:text-5xl font-heading mb-6 tracking-tight">Built for Professionals.</h2>
                   <p className="text-slate-400 text-lg font-medium">Every detail engineered to help you close high-value AR/VR/AI contracts.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {[
                     { 
                       icon: <Shield size={32} className="text-secondary" />, 
                       title: "Corporate Ready", 
                       desc: "High-end document standards built into every generated output.",
                       accent: "border-secondary/20"
                     },
                     { 
                       icon: <Zap size={32} className="text-primary" />, 
                       title: "AI-Powered Core", 
                       desc: "Smart content generation tailored to specific AR/VR use cases.",
                       accent: "border-primary/20"
                     },
                     { 
                       icon: <Layout size={32} className="text-accent" />, 
                       title: "Branded Flow", 
                       desc: "Automatic WeXR branding across all multi-page PDF exports.",
                       accent: "border-accent/20"
                     }
                   ].map((feature, i) => (
                     <div key={i} className={`p-10 rounded-[3rem] bg-white/5 border ${feature.accent} backdrop-blur-3xl hover:bg-white/10 transition-colors group`}>
                        <div className="mb-8 group-hover:scale-110 transition-transform duration-500">
                           {feature.icon}
                        </div>
                        <h3 className="text-2xl font-heading mb-4 tracking-tighter uppercase">{feature.title}</h3>
                        <p className="text-slate-400 font-medium leading-relaxed">{feature.desc}</p>
                     </div>
                   ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Inner Content Sections */}
        <div className="container py-12 md:py-20">
          {view === 'generate' && (
            <div className="max-w-3xl mx-auto animate-up">
               <div className="flex items-center gap-6 mb-16">
                  <button className="w-14 h-14 rounded-full bg-white shadow-xl border border-slate-100 flex items-center justify-center hover:bg-slate-50 transition-all hover:-translate-x-1" onClick={() => setView('home')}>
                     <ArrowRight className="rotate-180 text-primary" size={24} />
                  </button>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-heading tracking-tight text-slate-900 uppercase">New Strategy</h2>
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Proposal Configuration</p>
                  </div>
               </div>
               <div className="vibe-card">
                  <ProposalForm onGenerate={handleGenerate} />
               </div>
            </div>
          )}

          {view === 'preview' && currentProposal && (
            <div className="animate-up w-full">
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
                  <button className="btn-pill btn-secondary self-start" onClick={() => setView('history')}>
                     <ArrowRight className="rotate-180" size={20} /> Back to Archives
                  </button>
                  <div className="inline-flex items-center gap-4 bg-secondary/10 text-secondary px-8 py-3 rounded-full text-[11px] font-black uppercase tracking-widest border border-secondary/20 shadow-lg backdrop-blur-sm">
                     <FileText size={16} /> Strategy Document Generated
                  </div>
               </div>
               <div className="vibe-card !p-0 overflow-hidden bg-slate-50 shadow-2xl">
                  <ProposalPreview data={currentProposal} />
               </div>
            </div>
          )}

          {view === 'history' && (
            <div className="animate-up">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-20">
                  <div>
                     <h2 className="text-5xl font-heading tracking-tighter mb-4 uppercase text-slate-900">Archives</h2>
                     <p className="text-slate-500 font-medium text-lg">Secure local repository of all WeXR immersions.</p>
                  </div>
                  <button className="btn-pill btn-primary" onClick={() => setView('generate')}>
                     <Plus size={20} /> Create New Draft
                  </button>
               </div>
               <History onView={handleViewDetails} onDelete={deleteProposal} />
            </div>
          )}
        </div>
      </main>

      <footer className="py-24 border-t border-slate-100 mt-20 bg-white">
         <div className="container text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-3xl mx-auto flex items-center justify-center mb-8 shadow-sm p-3">
               <img src={ASSETS.LOGO} alt="WeXR Logo" className="w-full h-full object-contain opacity-40" />
            </div>
            <p className="text-slate-900 font-black uppercase tracking-widest text-sm mb-4">WeXR Immersive Technology Pvt. Ltd.</p>
            <p className="text-slate-400 text-sm max-w-sm mx-auto font-medium leading-relaxed">
               Proprietary Core Engine v4.0 <br className="hidden md:block"/>
               High-Impact Strategy & Vision Generation.
            </p>
            <div className="mt-12 pt-12 border-t border-slate-50">
               <p className="text-slate-300 text-[10px] font-black uppercase tracking-[0.5em]">Internal Use Only</p>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default App;
