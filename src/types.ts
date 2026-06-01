export interface DocumentDraft {
  type: string;
  content: string;
}

export interface AgentStatus {
  id: string;
  name: string;
  role: string;
  weight: number;
  status: 'idle' | 'running' | 'completed' | 'failed';
  result?: string;
}

export interface CaseAnalysis {
  claims: string[];
  laws: string[];
  riskScore: number;
  category: string;
  lawyerSpecialist: string;
  analysis: string;
  winLossFeedback?: string;
  proposedLegalDocuments?: string[];
  documentDrafts?: DocumentDraft[];
  agentResults?: Record<string, string>;
}

export interface ContractDraft {
  title: string;
  meta: string;
  header: string;
  body: string;
  previewLimitPercent: number;
}

export interface LitigationAnalysis {
  summary: string;
  weaknesses: string[];
  counterStrategy: string;
  jurisprudenceQuote: string;
  draftAdvice: string;
}

export interface HotLead {
  id: string;
  chronology: string;
  riskScore: number;
  category: string;
  lawyerSpecialist: string;
  createdAt: string;
  clientEmail: string;
  clientPhone: string;
  clientName: string;
  isClaimed: boolean;
  claimedBy?: string;
  analysis?: CaseAnalysis;
}

export interface LawyerQuota {
  tier: "pro" | "elite";
  maxClaims: number;
  claimsDone: number;
  maxScans: number;
  scansDone: number;
}

export interface PksAnalysisResult {
  strengths: {
    clause: string;
    lawBasis: string;
    explanation: string;
    level: string;
  }[];
  weaknesses: {
    clause: string;
    lawBasis: string;
    warning: string;
    riskRating: string;
  }[];
  longTermPros: {
    benefit: string;
    impact: string;
  }[];
  longTermCons: {
    penaltyRisk: string;
    threat: string;
  }[];
  scores: {
    safety: number;
    fairness: number;
    riskLevel: string;
    summary: string;
  };
  suggestions: {
    originalClause: string;
    redraftedClause: string;
    rationale: string;
  }[];
  roadmap: {
    stage: string;
    timeframe: string;
    actionDetail: string;
  }[];
}

