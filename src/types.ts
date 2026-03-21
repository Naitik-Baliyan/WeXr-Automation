export interface ProposalData {
  id: string;
  clientName: string;
  organization: string;
  clientType: 'College' | 'Corporate' | 'Government' | 'Startup' | 'Other';
  service: string;
  goals: string;
  timeline: string;
  industry: string;
  audience: string;
  notes: string;
  createdAt: string;
  content?: ProposalContent;
}

export interface ProposalContent {
  proposalTitle: string;
  executiveSummary: string;
  problemStatement: string;
  proposedSolution: string;
  keyDeliverables: string[];
  whyWeXR: string[];
  implementationPhases: { phase: string; title: string; description: string }[];
  pricingItems: { item: string; description: string }[];
  nextSteps: string[];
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
