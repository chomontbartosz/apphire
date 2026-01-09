import type { RecruitmentStage } from './RecruitmentStage';

export interface Candidate {
  id: string;
  processId: string;
  createdAt?: number;

  fullName: string;
  email: string;

  stage: RecruitmentStage;
  nextStep?: string;
  nextStepDate?: string;
  interviewHour?: string;

  ratings: {
    mustHave: number[];
    niceToHave: number[];
  };

  manualOverride: number | null;

  extraPoints?: string;
  extraConcerns?: string;
  comments?: string;

  cvUrl?: string;
}