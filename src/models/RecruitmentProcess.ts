export type RecruitmentProcess = {
    id: string;
    name: string;
    mustHaveSkills: string[];
    niceToHaveSkills: string[];
    createdAt?: number;
};