import { Download, CheckCircle2, ChevronLeft, Plus } from 'lucide-react';
import { ProposalData } from '../types';

interface Props {
  data: ProposalData;
  onDone: () => void;
}

const ASSETS = {
  LOGO: '/logo.jpg',
};

const ProposalPreview: React.FC<Props> = ({ data, onDone }) => {
  // Top-level safety check
  if (!data || !data.content) {
    return null;
  }

  const { content } = data;

  const downloadPDF = () => {
    const orgName = data.organization || "Client";
    const dateStr = new Date(data.createdAt).toISOString().split('T')[0];
    const fileName = `WeXR_Proposal_${orgName.replace(/\s+/g, '_')}_${dateStr}`;

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${fileName}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Syne:wght@800&display=swap');
          
          :root {
            --dark-bg: #03050e;
            --accent: #00e5ff;
            --section-title: #009eb5;
            --body-text: #374a60;
            --phase-bg: #f6faff;
            --phase-border: #00bcd4;
            --table-header: #eef5ff;
          }
          
          * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          body { 
            margin: 0; 
            padding: 0; 
            font-family: 'DM Sans', sans-serif; 
            color: var(--body-text);
            line-height: 1.6;
            background: #fff;
          }
          
          header {
            background: var(--dark-bg);
            color: white;
            padding: 60px 80px;
            position: relative;
          }
          
          .header-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 60px; }
          .branding { font-family: 'Syne', sans-serif; font-size: 24px; font-weight: 800; }
          .branding .white { color: white; }
          .branding .cyan { color: var(--accent); }
          
          .badge { 
            padding: 6px 18px; 
            border: 1px solid var(--accent);
            color: var(--accent);
            font-size: 10px;
            text-transform: uppercase;
            font-weight: 700;
            letter-spacing: 2px;
            border-radius: 50px;
          }
          
          .proposal-title { 
            font-family: 'Syne', sans-serif; 
            font-size: 42px; 
            margin: 0 0 10px 0; 
            line-height: 1.1; 
            color: white;
            font-weight: 800;
          }
          .recipient-subtitle { 
            font-size: 18px; 
            font-weight: 300; 
            margin: 0 0 50px 0; 
            color: #a0aec0; 
          }
          
          .meta-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 30px;}
          .meta-col label { display: block; font-size: 9px; font-weight: 700; text-transform: uppercase; color: var(--accent); margin-bottom: 5px; opacity: 0.9; }
          .meta-col span { display: block; font-size: 13px; font-weight: 500; color: white; }

          .recognition-bar {
            background: #f0fbff;
            padding: 20px 80px;
            font-size: 13px;
            font-weight: 600;
            color: #436aa4;
            border: 1px solid var(--accent);
            border-left: none;
            border-right: none;
            display: flex;
            align-items: center;
          }
          .recognition-bar strong { color: var(--section-title); margin-right: 15px; text-transform: uppercase; font-size: 11px; }

          main { padding: 60px 80px; }
          
          section { margin-bottom: 50px; page-break-inside: avoid; }
          .section-label { 
            display: flex; 
            align-items: center; 
            font-family: 'Syne', sans-serif;
            font-size: 14px; 
            font-weight: 800; 
            text-transform: uppercase; 
            color: var(--section-title); 
            margin-bottom: 25px;
            letter-spacing: 0.14em;
          }
          .section-label::after { content: ""; flex: 1; height: 1px; background: #eee; margin-left: 20px; }
          
          p { margin: 0 0 20px 0; font-weight: 400; font-size: 15px; text-align: justify; }
          
          ul { padding: 0; list-style: none; margin: 0; }
          li { 
            list-style: none; 
            padding-left: 25px; 
            position: relative; 
            margin-bottom: 12px; 
            font-size: 15px; 
          }
          li::before { 
            content: "→"; 
            position: absolute; 
            left: 0; 
            color: var(--section-title); 
            font-weight: 700; 
          }

          .roadmap { display: grid; grid-template-columns: 1fr; gap: 15px; }
          .phase-card { 
            background: var(--phase-bg); 
            border-left: 3px solid var(--phase-border); 
            padding: 25px; 
            border-radius: 0 8px 8px 0;
            page-break-inside: avoid;
          }
          .phase-card .phase-name { font-size: 11px; font-weight: 800; text-transform: uppercase; color: var(--section-title); margin-bottom: 5px; }
          .phase-card .phase-title { font-size: 18px; font-weight: 700; color: var(--dark-bg); margin-bottom: 8px; }
          .phase-card .phase-desc { font-size: 14px; margin: 0; color: var(--body-text); }

          table { 
            width: 100%; 
            table-layout: fixed; 
            border-collapse: collapse; 
            margin-top: 10px; 
          }
          th { 
            background: var(--table-header); 
            text-align: left; 
            padding: 15px; 
            font-size: 12px; 
            text-transform: uppercase; 
            font-weight: 700; 
            border-bottom: 2px solid #dde7f5; 
          }
          td { 
            padding: 18px 15px; 
            border-bottom: 1px solid #edf2f9; 
            font-size: 14px; 
            word-wrap: break-word; 
            overflow-wrap: break-word;
            vertical-align: top;
          }
          
          .col-service { width: 35%; }
          .col-desc { width: 50%; }
          .col-invest { width: 15%; }
          
          .investment-cell { 
            font-style: italic; 
            color: #94a3b8; 
            font-size: 13px;
          }

          footer {
            background: #f4f8fc;
            padding: 40px 80px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 11px;
            color: #64748b;
            border-top: 1px solid #e2e8f0;
          }
          .footer-left { font-weight: 700; }
          .footer-left span { color: var(--phase-border); }
          .footer-right { text-align: right; line-height: 1.8; }

          @media print {
            header { padding: 40px 60px; }
            main { padding: 40px 60px; }
            footer { padding: 30px 60px; }
            @page { margin: 0; }
          }
        </style>
      </head>
      <body>
        <header>
          <div class="header-top">
            <div class="branding"><span class="white">WeXR</span> <span class="cyan">Immersive</span></div>
            <div class="badge">Project Proposal</div>
          </div>
          <h1 class="proposal-title">${content.proposalTitle}</h1>
          <p class="recipient-subtitle">Prepared exclusively for ${data.organization}</p>
          
          <div class="meta-row">
            <div class="meta-col">
              <label>Client Name</label>
              <span>${data.clientName}</span>
            </div>
            <div class="meta-col">
              <label>Organization</label>
              <span>${data.organization}</span>
            </div>
            <div class="meta-col">
              <label>Service</label>
              <span>${data.service}</span>
            </div>
            <div class="meta-col">
              <label>Date</label>
              <span>${new Date(data.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </header>

        <div class="recognition-bar">
          <strong>Recognized by:</strong> Startup India &middot; MEITY Startup Hub &middot; StartinUP
        </div>

        <main>
          <section>
            <div class="section-label">1. Executive Summary</div>
            <p>${content.executiveSummary.replace(/\n/g, '</p><p>')}</p>
          </section>

          <section>
            <div class="section-label">2. Problem Statement</div>
            <p>${content.problemStatement.replace(/\n/g, '</p><p>')}</p>
          </section>

          <section>
            <div class="section-label">3. Proposed Solution</div>
            <p>${content.proposedSolution.replace(/\n/g, '</p><p>')}</p>
          </section>

          <section>
            <div class="section-label">4. Key Deliverables</div>
            <ul>
              ${(content.keyDeliverables || []).map(d => `<li>${d}</li>`).join('')}
            </ul>
          </section>

          <section>
            <div class="section-label">5. Why Choose WeXR</div>
            <ul>
              ${(content.whyWeXR || []).map(r => `<li>${r}</li>`).join('')}
            </ul>
          </section>

          <section>
            <div class="section-label">6. Implementation Plan</div>
            <div class="roadmap">
              ${(content.implementationPhases || []).map(p => `
                <div class="phase-card">
                  <div class="phase-name">${p.phase}</div>
                  <div class="phase-title">${p.title}</div>
                  <p class="phase-desc">${p.description}</p>
                </div>
              `).join('')}
            </div>
          </section>

          <section>
            <div class="section-label">7. Pricing Overview</div>
            <table>
              <thead>
                <tr>
                  <th class="col-service">Service / Component</th>
                  <th class="col-desc">Description</th>
                  <th class="col-invest">Investment</th>
                </tr>
              </thead>
              <tbody>
                ${(content.pricingItems || []).map(item => `
                  <tr>
                    <td><strong>${item.item}</strong></td>
                    <td>${item.description}</td>
                    <td class="investment-cell">To be discussed</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </section>

          <section>
            <div class="section-label">8. Next Steps</div>
            <ul>
              ${(content.nextSteps || []).map(s => `<li>${s}</li>`).join('')}
            </ul>
          </section>

          <section>
            <div class="section-label">9. Closing Statement</div>
            <p>${content.closingStatement.replace(/\n/g, '</p><p>')}</p>
          </section>
        </main>

        <footer>
          <div class="footer-left">
            WeXR <span>Immersive</span> Pvt. Ltd.<br>
            Official Immersive Technology Partner
          </div>
          <div class="footer-right">
            immersive@wexr.in &middot; wexrcore@gmail.com<br>
            Meerut, Uttar Pradesh &middot; wexrimmersive.com
          </div>
        </footer>

        <script>
          window.onload = () => {
            setTimeout(() => {
              window.print();
            }, 800);
          };
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
  };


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
        >
          <Download size={18} />
          <span className="hidden sm:inline">Download Document</span>
          <span className="sm:hidden">Download</span>
        </button>
      </div>

      {/* SCROLLABLE DOCUMENT PREVIEW */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden pb-12 custom-scrollbar pr-2">
        <div 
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
               <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-black mb-4 uppercase">
                 Project Proposal
               </h1>
               <h2 className="text-lg sm:text-xl font-medium text-indigo-600 mb-10 sm:mb-16 italic">
                 {content.proposalTitle}
               </h2>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left border-t border-b border-slate-100 py-8 sm:py-10">
                  <div>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[8px] sm:text-[10px] mb-2 sm:mb-3">Prepared For</p>
                    <p className="font-extrabold text-lg sm:text-xl text-slate-900">{data.clientName}</p>
                    <p className="text-slate-500 font-semibold text-sm sm:text-base">{data.organization}</p>
                    <p className="text-slate-400 text-xs mt-1">{data.industry} • {data.clientType}</p>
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
                 <div className="text-slate-700 leading-relaxed font-normal text-sm sm:text-base whitespace-pre-wrap">
                   {content.executiveSummary}
                 </div>
              </section>

              <section>
                 <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 sm:mb-6 border-b border-slate-100 pb-2">
                   Problem Statement
                 </h3>
                 <div className="text-slate-700 leading-relaxed text-sm sm:text-base whitespace-pre-wrap">
                   {content.problemStatement}
                 </div>
              </section>

              <section>
                 <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 sm:mb-6 border-b border-slate-100 pb-2">
                   Proposed Solution
                 </h3>
                 <div className="text-slate-700 leading-relaxed text-sm sm:text-base whitespace-pre-wrap">
                   {content.proposedSolution}
                 </div>
              </section>

              <section>
                 <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 mb-6 sm:mb-8 border-b border-slate-100 pb-2">
                   Key Deliverables
                 </h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(content.keyDeliverables || []).map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                        <CheckCircle2 size={16} className="text-indigo-600 flex-shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-slate-700">{item}</span>
                      </div>
                    ))}
                 </div>
              </section>

              <section>
                 <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 mb-6 sm:mb-8 border-b border-slate-100 pb-2">
                   Implementation Roadmap
                 </h3>
                 <div className="space-y-6">
                    {(content.implementationPhases || []).map((phase, i) => (
                      <div key={i} className="border-l-2 border-indigo-100 pl-6 relative">
                        <div className="absolute -left-[5px] top-0 w-2 h-2 bg-indigo-600 rounded-full"></div>
                        <p className="text-[10px] font-bold text-indigo-600 uppercase mb-1">{phase.phase}</p>
                        <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-2">{phase.title}</h4>
                        <p className="text-xs sm:text-sm text-slate-600">{phase.description}</p>
                      </div>
                    ))}
                 </div>
              </section>

              <section>
                 <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 mb-6 sm:mb-8 border-b border-slate-100 pb-2">
                   Pricing & Investment
                 </h3>
                 <div className="border border-slate-100 rounded-xl overflow-hidden">
                   <table className="w-full text-left border-collapse">
                     <thead>
                       <tr className="bg-slate-50">
                         <th className="p-4 text-xs font-bold text-slate-900 uppercase">Item</th>
                         <th className="p-4 text-xs font-bold text-slate-900 uppercase">Scope of Work</th>
                       </tr>
                     </thead>
                     <tbody>
                       {(content.pricingItems || []).map((item, i) => (
                         <tr key={i} className="border-t border-slate-100">
                           <td className="p-4 text-xs sm:text-sm font-bold text-slate-900">{item.item}</td>
                           <td className="p-4 text-xs sm:text-sm text-slate-600">{item.description}</td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
              </section>

              <section>
                 <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 mb-6 sm:mb-8 border-b border-slate-100 pb-2">
                   Why WeXR?
                 </h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(content.whyWeXR || []).map((reason, i) => (
                      <div key={i} className="flex gap-3">
                        <Plus size={14} className="text-indigo-400 mt-1 flex-shrink-0" />
                        <p className="text-xs sm:text-sm text-slate-700">{reason}</p>
                      </div>
                    ))}
                 </div>
              </section>

              <section>
                 <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 sm:mb-6 border-b border-slate-100 pb-2">
                   Next Steps
                 </h3>
                 <ul className="space-y-3">
                    {(content.nextSteps || []).map((step, i) => (
                      <li key={i} className="flex gap-3 text-xs sm:text-sm text-slate-700">
                        <span className="font-bold text-indigo-600">{i + 1}.</span>
                        {step}
                      </li>
                    ))}
                 </ul>
              </section>

              <section>
                 <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 sm:mb-6 border-b border-slate-100 pb-2">
                   Closing Statement
                 </h3>
                 <p className="text-slate-700 italic text-sm sm:text-base font-medium">
                   {content.closingStatement}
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
