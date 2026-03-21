import React, { useRef, useState } from 'react';
import { Download, Loader2, CheckCircle2 } from 'lucide-react';
import { ProposalData } from '../types';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface Props {
  data: ProposalData;
}

const ASSETS = {
  LOGO: '/logo.jpg',
};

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
      alert('PDF generation failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const { content } = data;
  if (!content) return null;

  return (
    <div className="animate-up w-full">
      {/* Export Action */}
      <div className="flex justify-end gap-4 mb-6 print:hidden">
        <button 
          className="btn-primary" 
          style={{ width: 'auto', padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}
          onClick={downloadPDF}
          disabled={isExporting}
        >
          {isExporting ? <Loader2 className="animate-spin" size={18} /> : <Download size={18} />}
          {isExporting ? 'Exporting...' : 'Download PDF'}
        </button>
      </div>

      {/* Document (A4) */}
      <div 
        ref={proposalRef}
        className="bg-white mx-auto relative cursor-default"
        style={{ 
          width: '210mm', 
          minHeight: '297mm',
          padding: '30mm 25mm',
          color: '#1a1a1a',
          fontFamily: "'Inter', sans-serif",
          lineHeight: '1.6'
        }}
      >
        {/* Professional Centered Watermark */}
        <div 
          className="absolute pointer-events-none opacity-[0.04] z-0"
          style={{ 
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) rotate(-30deg)',
            width: '80%', 
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <img 
            src={ASSETS.LOGO} 
            alt="" 
            style={{ width: '100%', height: 'auto', filter: 'grayscale(100%) brightness(1.2)' }} 
          />
        </div>

        <div className="relative z-10 w-full text-left">
          {/* Header Section (Centered Alignment for Title/Logo) */}
          <div className="mb-20 text-center">
             <img 
               src={ASSETS.LOGO} 
               alt="Company Logo" 
               style={{ height: '32px', width: 'auto', margin: '0 auto 48px auto' }} 
             />
             <h1 className="text-4xl font-bold tracking-tight text-black mb-16 uppercase">
               Project Proposal
             </h1>
             
             <div className="grid grid-cols-2 gap-12 text-left border-t border-b border-slate-100 py-10">
                <div>
                  <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-3">Prepared For</p>
                  <p className="font-extrabold text-xl text-slate-900">{data.clientName}</p>
                  <p className="text-slate-500 font-semibold">{data.organization}</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-3">Prepared By</p>
                  <p className="font-bold text-base text-slate-900">WeXR Immersive Technology</p>
                  <p className="text-slate-500 font-medium mt-1">{new Date(data.createdAt).toLocaleDateString()}</p>
                </div>
             </div>
          </div>

          {/* Body Sections */}
          <div className="space-y-16">
            <section>
               <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-6 border-b border-slate-100 pb-2">
                 Executive Summary
               </h3>
               <p className="text-slate-700 leading-relaxed font-normal">
                 {content.executiveSummary}
               </p>
            </section>

            <section>
               <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-6 border-b border-slate-100 pb-2">
                 Solution Overview
               </h3>
               <p className="text-slate-700 leading-relaxed">
                 {content.proposedSolution}
               </p>
            </section>

            <section>
               <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-8 border-b border-slate-100 pb-2">
                 Scope & Deliverables
               </h3>
               <div className="grid grid-cols-1 gap-4">
                  {content.keyDeliverables.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 py-1">
                      <div className="w-1.5 h-1.5 bg-slate-900 rounded-full flex-shrink-0"></div>
                      <span className="text-sm font-medium text-slate-700">{item}</span>
                    </div>
                  ))}
               </div>
            </section>

            <section>
               <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-6 border-b border-slate-100 pb-2">
                 Timeline
               </h3>
               <p className="text-slate-700 font-bold text-lg">
                 {data.timeline}
               </p>
            </section>
          </div>

          {/* Simple Footer */}
          <div className="mt-40 pt-10 border-t border-slate-100 flex justify-between items-center text-[10px] font-medium text-slate-400">
             <p>© 2026 WeXR Immersive Technology Pvt. Ltd.</p>
             <p className="uppercase tracking-[0.2em]">Confidential</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProposalPreview;
