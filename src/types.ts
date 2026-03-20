export interface ProposalData {
  id: string;
  clientName: string;
  organization: string;
  clientType: 'College' | 'Corporate' | 'Government' | 'Startup' | 'Other';
  service: string;
  goals: string;
  timeline: string;
  createdAt: string;
  content?: ProposalContent;
}

export interface ProposalContent {
  executiveSummary: string;
  problemStatement: string;
  proposedSolution: string;
  keyDeliverables: string[];
  whyWeXR: string;
  implementationPlan: { phase: string; details: string }[];
  nextSteps: string;
  closingStatement: string;
}

export const WEXR_SERVICES = [
  'AR/VR Development',
  'Immersive Training',
  'Mixed Reality',
  'AI-driven Experiences',
  'Education Workshops',
  'Custom Simulations'
];
