import React, { useRef, useState } from 'react';
import { Download, Loader2, CheckCircle2, ChevronLeft, Plus } from 'lucide-react';
import { ProposalData } from '../types';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface Props {
  data: ProposalData;
  onDone: () => void;
}

const ASSETS = {
  LOGO: '/logo.jpg',
};

const ProposalPreview: React.FC<Props> = ({ data, onDone }) => {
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
      alert('PDF generation failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const { content } = data;
  if (!content) return null;

  return (
    <div className="animate-up flex flex-col w-full h-full relative">
      {/* PERSISTENT ACTION BAR - ALWAYS VISIBLE */}
      <div className="sticky top-0 z-[100] bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 flex justify-between items-center gap-4 mb-4 -mx-10 px-10 shadow-sm">
        <button className="btn-secondary" style={{ width: 'auto', padding: '0.6rem 1rem' }} onClick={onDone}>
          <ChevronLeft size={18} /> Back
        </button>
        
        <button 
          className="btn-primary" 
          style={{ 
            width: 'auto', 
            padding: '0.7rem 1.5rem', 
            fontSize: '0.9rem',
            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
            boxShadow: '0 4px 14px 0 rgba(99, 102, 241, 0.39)'
          }}
          onClick={downloadPDF}
          disabled={isExporting}
        >
          {isExporting ? <Loader2 className="animate-spin" size={18} /> : <Download size={18} />}
          <span className="hidden sm:inline">{isExporting ? 'Preparing PDF...' : 'Download Document'}</span>
          <span className="sm:hidden">{isExporting ? 'Wait...' : 'Download'}</span>
        </button>
      </div>

      {/* SCROLLABLE DOCUMENT PREVIEW */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden pb-12 custom-scrollbar pr-2">
        <div 
          ref={proposalRef}
          className="bg-white mx-auto relative cursor-default shadow-xl border border-slate-100 origin-top"
          style={{ 
            width: '100%',
            maxWidth: '210mm', 
            minHeight: '297mm',
            padding: 'clamp(20px, 5vw, 30mm) clamp(15px, 4vw, 25mm)',
            color: '#1a1a1a',
            fontFamily: "'Inter', sans-serif",
            lineHeight: '1.6',
            boxSizing: 'border-box'
          }}
        >
          <div className="relative z-10 w-full text-left">
            {/* Header Section (Centered Alignment for Title/Logo) */}
            <div className="mb-12 sm:mb-20 text-center">
               <img 
                 src={ASSETS.LOGO} 
                 alt="Company Logo" 
                 style={{ height: '32px', width: 'auto', margin: '0 auto 40px auto' }} 
               />
               <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-black mb-10 sm:mb-16 uppercase">
                 Project Proposal
               </h1>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left border-t border-b border-slate-100 py-8 sm:py-10">
                  <div>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[8px] sm:text-[10px] mb-2 sm:mb-3">Prepared For</p>
                    <p className="font-extrabold text-lg sm:text-xl text-slate-900">{data.clientName}</p>
                    <p className="text-slate-500 font-semibold text-sm sm:text-base">{data.organization}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[8px] sm:text-[10px] mb-2 sm:mb-3">Prepared By</p>
                    <p className="font-bold text-sm sm:text-base text-slate-900">WeXR Immersive Technology</p>
                    <p className="text-slate-500 font-medium mt-1 text-xs sm:text-sm">{new Date(data.createdAt).toLocaleDateString()}</p>
                  </div>
               </div>
            </div>

            {/* Body Sections */}
            <div className="space-y-10 sm:space-y-16">
              <section>
                 <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 sm:mb-6 border-b border-slate-100 pb-2">
                   Executive Summary
                 </h3>
                 <p className="text-slate-700 leading-relaxed font-normal text-sm sm:text-base">
                   {content.executiveSummary}
                 </p>
              </section>

              <section>
                 <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 sm:mb-6 border-b border-slate-100 pb-2">
                   Solution Overview
                 </h3>
                 <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                   {content.proposedSolution}
                 </p>
              </section>

              <section>
                 <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 mb-6 sm:mb-8 border-b border-slate-100 pb-2">
                   Scope & Deliverables
                 </h3>
                 <div className="grid grid-cols-1 gap-3 sm:gap-4">
                    {content.keyDeliverables.map((item, i) => (
                      <div key={i} className="flex items-start gap-3 py-1">
                        <div className="w-1.5 h-1.5 bg-slate-900 rounded-full flex-shrink-0 mt-2"></div>
                        <span className="text-xs sm:text-sm font-medium text-slate-700">{item}</span>
                      </div>
                    ))}
                 </div>
              </section>

              <section>
                 <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 sm:mb-6 border-b border-slate-100 pb-2">
                   Timeline
                 </h3>
                 <p className="text-slate-700 font-bold text-base sm:text-lg">
                   {data.timeline}
                 </p>
              </section>
            </div>

            {/* Simple Footer */}
            <div className="mt-20 sm:mt-40 pt-10 border-t border-slate-100 flex justify-between items-center text-[8px] sm:text-[10px] font-medium text-slate-400">
               <p>© 2026 WeXR Immersive Technology Pvt. Ltd.</p>
               <p className="uppercase tracking-[0.2em]">Confidential</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProposalPreview;
