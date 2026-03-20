import React, { useRef, useState } from 'react';
import { Download, Loader2, CheckCircle2, Shield, Gem, TrendingUp, Users, ArrowRight, CornerDownRight, Zap } from 'lucide-react';
import { ProposalData } from '../types';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// High-fidelity Assets - Explicitly mapped to your brand images
const ASSETS = {
  LANDSCAPE: '/vr-landscape.jpg',
  PERSON: '/vr-person.jpg',
  LOGO: '/logo.png'
};

interface Props {
  data: ProposalData;
}

const ProposalPreview: React.FC<Props> = ({ data }) => {
  const proposalRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const downloadPDF = async () => {
    if (!proposalRef.current) return;
    setIsExporting(true);

    try {
      window.scrollTo(0, 0);
      await new Promise(resolve => setTimeout(resolve, 800));

      const element = proposalRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
      });
      
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`WeXR_Proposal_${data.organization.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('PDF generation error:', error);
      alert('PDF generation failed. Using Browser Print (Ctrl+P) is recommended for high resolution.');
    } finally {
      setIsExporting(false);
    }
  };

  const content = data.content;
  if (!content) return null;

  return (
    <div className="flex flex-col gap-8 animate-fade-in w-full">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-100 shadow-sm print:hidden">
         <div className="hidden sm:block">
            <p className="text-sm font-black text-slate-900 uppercase tracking-tighter">Ready for Selection</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Package v4.0 • Verified Strategy</p>
         </div>
         <button 
          className="btn-pill btn-primary w-full sm:w-auto" 
          onClick={downloadPDF}
          disabled={isExporting}
        >
          {isExporting ? <Loader2 className="animate-spin" size={20} /> : <Download size={20} />} Download PDF
         </button>
      </div>

      <div className="bg-slate-200 overflow-x-auto p-4 md:p-12 rounded-[2.5rem] flex justify-center">
        <div 
          ref={proposalRef}
          className="bg-white text-slate-900 relative shadow-[0_50px_100px_rgba(0,0,0,0.2)] overflow-hidden" 
          style={{ width: '210mm', minHeight: '297mm' }}
        >
          {/* COVER PAGE */}
          <section className="h-[297mm] relative flex flex-col justify-between p-[40mm_30mm]">
             {/* Large Landscape Background */}
             <div className="absolute top-0 right-0 w-3/4 h-3/4 opacity-40">
                <img 
                  src={ASSETS.LANDSCAPE} 
                  className="w-full h-full object-cover rounded-bl-[10rem]" 
                  alt="Concept"
                  onError={(e) => (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=1000'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white"></div>
             </div>

             <div className="relative z-10">
                <div className="w-24 h-24 mb-16 bg-white p-4 rounded-3xl shadow-xl border border-slate-50">
                   <img src={ASSETS.LOGO} alt="WeXR" className="w-full h-full object-contain" />
                </div>
                <div className="mb-24">
                   <p className="text-xs font-black text-secondary uppercase tracking-[0.5em] mb-8">Executive Proposal</p>
                   <h1 className="text-[5.5rem] font-heading leading-[0.85] text-slate-900 tracking-tighter mb-8">
                     Defining <br/>
                     <span className="text-primary italic">Reality.</span>
                   </h1>
                   <div className="w-24 h-2 bg-slate-900 rounded-full"></div>
                </div>
             </div>

             <div className="relative z-10 grid grid-cols-2 gap-12 items-end">
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">PREPARED FOR</p>
                   <p className="text-4xl font-black text-slate-900 leading-tight mb-2">{data.clientName}</p>
                   <p className="text-lg font-bold text-slate-500">{data.organization}</p>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">SERVICE AREA</p>
                   <p className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{data.service}</p>
                   <p className="text-xs font-bold text-secondary mt-2 uppercase tracking-widest">{data.timeline} Timeline</p>
                </div>
             </div>

             {/* Footer Info */}
             <div className="relative z-10 pt-16 border-t border-slate-100 flex justify-between items-end">
                <div>
                   <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">© 2026 WeXR Immersive Technology</p>
                </div>
                <div className="text-right">
                   <p className="text-xs font-black text-slate-900 uppercase tracking-widest">Confidential Strategy Document</p>
                </div>
             </div>
          </section>

          {/* CONTENT PAGE */}
          <section className="min-h-[297mm] p-[40mm_30mm] bg-white border-t border-slate-50">
             <div className="flex items-start justify-between mb-32">
                <div className="max-w-md">
                   <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4">Strategy Phase 1</p>
                   <h2 className="text-5xl font-heading tracking-tighter text-slate-900 mb-8 uppercase">Project Vision</h2>
                   <p className="text-slate-600 text-lg font-medium leading-relaxed">{content.executiveSummary}</p>
                </div>
                <div className="w-48 h-48 rounded-full border-8 border-slate-50 overflow-hidden shadow-2xl transform rotate-3">
                   <img src={ASSETS.PERSON} className="w-full h-full object-cover" alt="Focus" />
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-32">
                <div className="bg-slate-50 p-12 rounded-[3.5rem] relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-10">
                      <Shield size={64} className="text-slate-900" />
                   </div>
                   <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">The Challenge</h3>
                   <p className="text-slate-700 text-lg font-bold leading-relaxed">{content.problemStatement}</p>
                </div>
                <div className="bg-primary/5 p-12 rounded-[3.5rem] relative overflow-hidden border border-primary/10">
                   <div className="absolute top-0 right-0 p-8 opacity-10">
                      <Zap size={64} className="text-primary" />
                   </div>
                   <h3 className="text-xs font-black text-primary uppercase tracking-widest mb-6">Execution Path</h3>
                   <p className="text-slate-700 text-lg font-bold leading-relaxed">{content.proposedSolution}</p>
                </div>
             </div>

             <div>
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mb-12 text-center">Engineered Deliverables</h3>
                <div className="grid grid-cols-2 gap-6">
                   {content.keyDeliverables.map((item, i) => (
                      <div key={i} className="flex items-center gap-6 p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:border-secondary transition-colors">
                         <CornerDownRight size={20} className="text-secondary" />
                         <span className="text-sm font-black uppercase tracking-tight text-slate-800">{item}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="mt-40 pt-20 border-t-2 border-slate-900 flex justify-between items-center bg-slate-50 p-16 rounded-[4rem]">
                <div>
                   <p className="text-5xl font-heading tracking-tight text-slate-900">TBSD</p>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2 font-black">Estimated Project Investment</p>
                </div>
                <div className="text-right">
                   <div className="w-20 h-20 bg-white rounded-2xl shadow-inner flex items-center justify-center p-4">
                      <img src={ASSETS.LOGO} alt="WeXR Seal" className="w-full h-full object-contain opacity-20" />
                   </div>
                   <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest mt-4">Selection Pending</p>
                </div>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProposalPreview;
