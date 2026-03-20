import React, { useState } from 'react';
import { Send, ArrowRight, User, Building, Layers, Target, Clock, CheckCircle2, Loader2 } from 'lucide-react';
import { ProposalData, WEXR_SERVICES } from '../types';
import { generateProposalContent } from '../utils/proposalGenerator';

interface Props {
  onGenerate: (data: ProposalData) => void;
}

const ProposalForm: React.FC<Props> = ({ onGenerate }) => {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    clientName: '',
    organization: '',
    clientType: 'Corporate',
    service: WEXR_SERVICES[0],
    goals: '',
    timeline: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    
    // Simulate processing time for better UX
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const proposal: ProposalData = {
      id: Math.random().toString(36).substr(2, 9),
      clientName: formData.clientName,
      organization: formData.organization,
      clientType: formData.clientType as any,
      service: formData.service,
      goals: formData.goals,
      timeline: formData.timeline,
      createdAt: new Date().toISOString(),
      content: generateProposalContent(formData as any),
    };
    onGenerate(proposal);
    setIsGenerating(false);
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <div className="animate-up">
      {/* Progress Bar */}
      <div className="flex gap-4 mb-14 px-4 overflow-hidden">
        {[1, 2, 3].map(i => (
          <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-700 ${step >= i ? 'bg-secondary' : 'bg-slate-100'}`}></div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="px-4">
        {step === 1 && (
          <div className="form-section">
            <h3 className="text-3xl font-heading mb-10 flex items-center gap-4 text-slate-900 uppercase">
              <span className="text-primary/10 text-6xl absolute -left-4 -top-8 font-black select-none pointer-events-none">01</span>
              Client Profile
            </h3>
            <div className="form-input-group">
              <label className="label-premium">Recipient Contact</label>
              <div className="relative">
                <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  className="input-vibe pl-16" 
                  required 
                  placeholder="e.g. John Doe / Lead Director"
                  value={formData.clientName}
                  onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                />
              </div>
            </div>
            <div className="form-input-group">
              <label className="label-premium">Organization / Institute</label>
              <div className="relative">
                <Building className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  className="input-vibe pl-16" 
                  required 
                  placeholder="e.g. Google / IIT Meerut"
                  value={formData.organization}
                  onChange={(e) => setFormData({...formData, organization: e.target.value})}
                />
              </div>
            </div>
            <div className="flex justify-end pt-10">
              <button type="button" className="btn-pill btn-primary" onClick={nextStep} disabled={!formData.clientName || !formData.organization}>
                Next Step <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="form-section">
            <h3 className="text-3xl font-heading mb-10 flex items-center gap-4 text-slate-900 uppercase">
              <span className="text-secondary/10 text-6xl absolute -left-4 -top-8 font-black select-none pointer-events-none">02</span>
              Industry Focus
            </h3>
            <div className="form-input-group">
              <label className="label-premium">Target Segment</label>
              <select 
                className="input-vibe"
                value={formData.clientType}
                onChange={(e) => setFormData({...formData, clientType: e.target.value})}
              >
                <option>College</option>
                <option>Corporate</option>
                <option>Government</option>
                <option>Startup</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-input-group">
              <label className="label-premium">Core WeXR Service</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WEXR_SERVICES.map(s => (
                  <button 
                    key={s}
                    type="button"
                    className={`p-5 rounded-3xl border-2 transition-all text-xs font-black uppercase tracking-widest flex items-center gap-4 ${formData.service === s ? 'bg-secondary/5 border-secondary text-secondary shadow-lg shadow-secondary/5' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'}`}
                    onClick={() => setFormData({...formData, service: s})}
                  >
                    <Layers size={16} /> {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-between pt-10">
              <button type="button" className="btn-pill btn-secondary" onClick={prevStep}>Previous</button>
              <button type="button" className="btn-pill btn-primary" onClick={nextStep}>
                Continue <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="form-section">
            <h3 className="text-3xl font-heading mb-10 flex items-center gap-4 text-slate-900 uppercase">
              <span className="text-accent/10 text-6xl absolute -left-4 -top-8 font-black select-none pointer-events-none">03</span>
              Project Scope
            </h3>
            <div className="form-input-group">
              <label className="label-premium">Primary Objectives</label>
              <div className="relative">
                <Target className="absolute left-6 top-6 text-slate-400" size={18} />
                <textarea 
                  className="input-vibe pl-16 min-h-[160px]" 
                  required 
                  placeholder="What is the key transformation we are delivering?"
                  value={formData.goals}
                  onChange={(e) => setFormData({...formData, goals: e.target.value})}
                ></textarea>
              </div>
            </div>
            <div className="form-input-group">
              <label className="label-premium">Delivery Timeline</label>
              <div className="relative">
                <Clock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  className="input-vibe pl-16" 
                  required 
                  placeholder="e.g. 12 Weeks / Quarter 3 Onboarding"
                  value={formData.timeline}
                  onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                />
              </div>
            </div>
            <div className="flex justify-between pt-8">
              <button type="button" className="btn-pill btn-secondary" onClick={prevStep}>Review</button>
              <button type="submit" className="btn-pill btn-primary" disabled={!formData.goals || !formData.timeline || isGenerating}>
                {isGenerating ? (
                  <>
                    <Loader2 size={18} className="animate-spin mr-2" /> Generating...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} /> Generate Package
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default ProposalForm;
