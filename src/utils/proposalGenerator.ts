import { ProposalData, ProposalContent } from '../types';

/**
 * Service Profiles: Specific deliverables and summaries for each WeXR service.
 */
const SERVICE_PROFILES: Record<string, { summary: string, solution: string, deliverables: string[] }> = {
  'AR/VR Development': {
    summary: "A high-end spatial computing solution engineered to provide maximum immersion and interaction.",
    solution: "We will deploy a full-scale AR/VR ecosystem utilizing Unity/Unreal Engine, ensuring seamless performance across headset and mobile platforms.",
    deliverables: ["Custom Spatial UI/UX", "High-fidelity 3D Asset Library", "Headset-ready APK/Build", "Cross-Platform Sync Engine"]
  },
  'Immersive Training': {
    summary: "A strategic educational tool designed to digitize high-stakes industrial or medical training workflows.",
    solution: "Our 'Safe-Fail' methodology allows users to practice dangerous procedures in a zero-risk virtual environment, backed by AI performance tracking.",
    deliverables: ["Interactive Scenario Builder", "User Progress Analytics", "Multi-user Training Lobby", "Performance Certification API"]
  },
  'Mixed Reality': {
    summary: "Bridging the gap between the physical and digital world with high-performance MR/Pass-through technology.",
    solution: "Using the latest Meta Quest 3/Vision Pro capabilities, we will overlay precise digital twins on the user's real-world environment.",
    deliverables: ["Spatial Mapping Logic", "Digital Twin Assets", "Gesture-based Interaction", "Occlusion Optimized Shaders"]
  },
  'AI-driven Experiences': {
    summary: "Infusing immersive environments with the power of LLMs and Generative AI for dynamic, responsive worlds.",
    solution: "We will integrate NPC voice-interactions and procedural content generation that adapts in real-time to the user's intent.",
    deliverables: ["Vocal NPC Integration", "Dynamic Prompt-to-Action Engine", "Context-Aware UI", "Neural Asset Generation"]
  },
  'Education Workshops': {
    summary: "Empowering the next generation of engineers and creators with deep-dive immersive technology curricula.",
    solution: "A hand-on workshop series that takes students from zero to hero in 3D development, with industry-certified outcomes.",
    deliverables: ["Curriculum Assets", "Guided 3D Project Templates", "Hackathon Platform Kit", "Student Performance Insights"]
  },
  'Custom Simulations': {
    summary: "Precision-engineered virtual environments for high-stakes testing, logistics, or engineering validation.",
    solution: "A physics-accurate simulation engine designed to handle massive datasets and visualize outcomes with 99.9% fidelity.",
    deliverables: ["Physics-Accurate Engine", "Large Dataset Visualization", "Edge-case Scenario Tester", "High-res Frame Capture API"]
  }
};

/**
 * Client-Type Tones: Adjusting the narrative based on the organization's goals.
 */
const TONE_PROFILES: Record<string, { valueAdd: string, focus: string }> = {
  'College': { valueAdd: "Academic Excellence and Future-Ready Skillsets", focus: "empowering students through innovation" },
  'Corporate': { valueAdd: "Operational Efficiency and Brand Differentiation", focus: "minimizing overhead and maximizing ROI" },
  'Government': { valueAdd: "Scalable Public Service and Technological Sovereignty", focus: "mission-critical reliability and security" },
  'Startup': { valueAdd: "Market Disruption and Rapid Prototyping", focus: "speed-to-market and lean innovation" },
  'Other': { valueAdd: "Bespoke Transformation", focus: "solving unique challenges with immersive tech" }
};

export const generateProposalContent = (data: Partial<ProposalData>): ProposalContent => {
  const { organization, service, goals, timeline, clientType } = data;
  
  const serviceProfile = SERVICE_PROFILES[service || ''] || SERVICE_PROFILES['AR/VR Development'];
  const toneProfile = TONE_PROFILES[clientType || 'Other'];
  
  const finalGoals = goals || "achieve a new level of immersive digital interaction";

  return {
    proposalTitle: `Strategic ${service} Infrastructure for ${organization}`,

    executiveSummary: `This proposal outlines a strategic partnership between WeXR Immersive Technology Pvt. Ltd. and ${organization} to deploy an elite ${service} solution. We recognize that ${organization} is prioritizing ${toneProfile.valueAdd}, and this engagement is engineered to deliver exactly that. Our approach seamlessly merges spatial computing with ${toneProfile.focus}.`,
    
    problemStatement: `${organization} is currently constrained by the need to ${finalGoals}. Traditional methods lack the depth required for modern standards. This project will solve the 'Engagement Gap' through sophisticated ${service} workflows, optimized for a target window of ${timeline || 'the upcoming quarter'}.`,
    
    proposedSolution: `${serviceProfile.solution} By choosing WeXR, ${organization} gains access to proprietary spatial shaders and AI logic that ensures this ${service} project isn't just a prototype, but a resilient, enterprise-ready standard.`,
    
    keyDeliverables: [
      ...serviceProfile.deliverables,
      "Full WeXR Documentation Package",
      "Core Deployment & Deployment Support"
    ],
    
    whyWeXR: [
      "WeXR is a vision-first tech partner from India's AR/VR frontier.",
      "We combine scientific precision (AI) with aesthetic excellence.",
      "Recognized by Startup India and MEITY Startup Hub for innovation.",
      "Dedicated post-deployment support and technical guidance."
    ],
    
    implementationPhases: [
      { phase: "Phase 1", title: "Strategic Discovery", description: "On-site/Remote workshop to define the atomic units of success." },
      { phase: "Phase 2", title: "Rapid Prototyping", description: "Iterative build cycle focusing on core mechanics and visual style." },
      { phase: "Phase 3", title: "Optimization & Quality Assurance", description: "Rigorous stress-testing across all target hardware devices." }
    ],

    pricingItems: [
      { item: `${service} Core Module`, description: `Complete development of the primary ${service} capabilities.` },
      { item: "Custom Asset Library", description: "High-fidelity 3D assets tailored to organization's brand." },
      { item: "Platform Integration", description: "Seamless deployment across target devices and systems." },
      { item: "Post-Deployment Support", description: "3 months of prioritized technical maintenance." }
    ],
    
    nextSteps: [
      `Schedule a technical deep-dive with the ${organization} lead team.`,
      "Review and finalize the detailed project roadmap.",
      "Initiate the Phase 1 Discovery workshop."
    ],
    
    closingStatement: `At WeXR, we don't just build software; we build the future. We look forward to realizing the future of ${organization} together.`
  };
};
