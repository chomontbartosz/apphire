import type { Candidate } from '../models/Candidate';
import type { RecruitmentProcess } from '../models/RecruitmentProcess';

const DEMO_CV_URL = '../../public/dummy.pdf';

export const demoProcesses: RecruitmentProcess[] = [
    {
        id: `demo-${crypto.randomUUID()}`,
        name: 'Senior Frontend Developer',
        mustHaveSkills: ['React', 'TypeScript', 'CSS/SCSS', 'State Management'],
        niceToHaveSkills: ['Next.js', 'Testing', 'GraphQL', 'Team Leadership'],
        createdAt: Date.now(),
    },
    {
        id: `demo-${crypto.randomUUID()}`,
        name: 'UX/UI Designer',
        mustHaveSkills: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
        niceToHaveSkills: ['Illustrator', 'After Effects', 'HTML/CSS basics', 'Design Systems'],
        createdAt: Date.now() - 86400000,
    },
    {
        id: `demo-${crypto.randomUUID()}`,
        name: 'Backend Engineer (Node.js)',
        mustHaveSkills: ['Node.js', 'REST APIs', 'Database Design', 'Authentication'],
        niceToHaveSkills: ['Docker', 'AWS', 'Microservices', 'Redis', 'WebSockets'],
        createdAt: Date.now() - 172800000,
    },
];

const generateDates = () => {
    const today = new Date();
    const dates = {
        overdue: new Date(today.getTime() - 2 * 86400000), 
        today1: new Date(today.getTime() + 2 * 3600000), 
        today2: new Date(today.getTime() + 5 * 3600000), 
        today3: new Date(today.getTime() + 8 * 3600000), 
        tomorrow: new Date(today.getTime() + 1 * 86400000), 
        dayAfterTomorrow: new Date(today.getTime() + 2 * 86400000), 
        in3Days: new Date(today.getTime() + 3 * 86400000), 
        in5Days: new Date(today.getTime() + 5 * 86400000), 
        in7Days: new Date(today.getTime() + 7 * 86400000), 
    };

    const formatDate = (date: Date) => date.toISOString().split('T')[0];

    return {
        overdue: formatDate(dates.overdue),
        today1: formatDate(today),
        today2: formatDate(today),
        today3: formatDate(today),
        tomorrow: formatDate(dates.tomorrow),
        dayAfterTomorrow: formatDate(dates.dayAfterTomorrow),
        in3Days: formatDate(dates.in3Days),
        in5Days: formatDate(dates.in5Days),
        in7Days: formatDate(dates.in7Days),
    };
};

export const generateDemoCandidates = (processId: string, processName: string): Candidate[] => {
    const dates = generateDates();

    const baseCandidates = [
        {
            id: crypto.randomUUID(),
            processId,
            fullName: 'Alex Johnson',
            email: 'alex.johnson@example.com',
            stage: 'Interview' as const,
            nextStep: 'Technical interview with team lead',
            nextStepDate: dates.today1,
            interviewHour: '14:30',
            ratings: {
                mustHave: [5, 4, 5, 4],
                niceToHave: [4, 3, 2, 3],
            },
            manualOverride: null,
            extraPoints: 'Great portfolio with real-world projects. Strong communication skills.',
            extraConcerns: 'Limited experience with Next.js 13+ features.',
            comments: 'Very enthusiastic. Asks good questions.',
            cvUrl: DEMO_CV_URL,
            createdAt: Date.now() - 86400000,
        },
        {
            id: crypto.randomUUID(),
            processId,
            fullName: 'Maria Rodriguez',
            email: 'maria.rodriguez@example.com',
            stage: 'Task' as const,
            nextStep: 'Review coding challenge',
            nextStepDate: dates.today2,
            ratings: {
                mustHave: [3, 5, 4, 4],
                niceToHave: [5, 5, 4, 4],
            },
            manualOverride: 88,
            extraPoints: 'Excellent testing skills. Experience with design systems.',
            extraConcerns: 'CSS skills need improvement.',
            comments: 'Task submission was exceptional.',
            cvUrl: DEMO_CV_URL,
            createdAt: Date.now() - 172800000,
        },
        {
            id: crypto.randomUUID(),
            processId,
            fullName: 'David Chen',
            email: 'david.chen@example.com',
            stage: 'Screening' as const,
            nextStep: 'Schedule HR screening call',
            nextStepDate: dates.tomorrow,
            ratings: {
                mustHave: [4, 4, 3, 5],
                niceToHave: [3, 4, 3, 2],
            },
            manualOverride: null,
            extraPoints: 'Leadership experience. Open source contributions.',
            extraConcerns: 'TypeScript knowledge intermediate.',
            comments: 'Referred by employee.',
            cvUrl: DEMO_CV_URL,
            createdAt: Date.now() - 259200000,
        },
        {
            id: crypto.randomUUID(),
            processId,
            fullName: 'Sophie Williams',
            email: 'sophie.w@example.com',
            stage: 'Offer' as const,
            nextStep: 'Send formal offer letter',
            nextStepDate: dates.today3,
            ratings: {
                mustHave: [5, 5, 4, 5],
                niceToHave: [4, 4, 5, 5],
            },
            manualOverride: 95,
            extraPoints: 'Perfect culture fit. All skills match requirements.',
            extraConcerns: 'None identified.',
            comments: 'Top candidate. Ready for offer.',
            cvUrl: DEMO_CV_URL,
            createdAt: Date.now() - 345600000,
        },
        {
            id: crypto.randomUUID(),
            processId,
            fullName: 'Michael Brown',
            email: 'michael.b@example.com',
            stage: 'After Interview' as const,
            nextStep: 'Collect feedback from interviewers',
            nextStepDate: dates.dayAfterTomorrow,
            ratings: {
                mustHave: [2, 3, 4, 2],
                niceToHave: [2, 3, 2, 3],
            },
            manualOverride: null,
            extraPoints: 'Good potential, willing to learn.',
            extraConcerns: 'Lacks commercial React experience.',
            comments: 'Consider for junior position instead?',
            cvUrl: DEMO_CV_URL,
            createdAt: Date.now() - 432000000,
        },
        {
            id: crypto.randomUUID(),
            processId,
            fullName: 'Emma Wilson',
            email: 'emma.wilson@example.com',
            stage: 'Applied' as const,
            nextStep: 'Initial CV screening',
            nextStepDate: dates.overdue,
            ratings: {
                mustHave: [4, 3, 3, 4],
                niceToHave: [3, 2, 3, 3],
            },
            manualOverride: null,
            extraPoints: 'Good educational background.',
            extraConcerns: 'No portfolio link provided.',
            comments: 'Apply standard screening questions.',
            cvUrl: DEMO_CV_URL,
            createdAt: Date.now() - 518400000,
        },
        {
            id: crypto.randomUUID(),
            processId,
            fullName: 'James Taylor',
            email: 'james.t@example.com',
            stage: 'Rejected' as const,
            nextStep: 'Send rejection email',
            nextStepDate: dates.in7Days,
            ratings: {
                mustHave: [1, 2, 2, 1],
                niceToHave: [1, 1, 2, 2],
            },
            manualOverride: 25,
            extraPoints: 'None.',
            extraConcerns: 'Skills don\'t match requirements.',
            comments: 'Not a fit for this role.',
            cvUrl: DEMO_CV_URL,
            createdAt: Date.now() - 604800000,
        },
    ];

    return baseCandidates.map(candidate => ({
        ...candidate,
        extraPoints: processName.includes('Frontend')
            ? candidate.extraPoints
            : processName.includes('Designer')
                ? 'Strong portfolio with case studies. Understanding of accessibility principles.'
                : 'Experience with microservices architecture. Good problem-solving skills.',
        extraConcerns: processName.includes('Frontend')
            ? candidate.extraConcerns
            : processName.includes('Designer')
                ? 'Limited experience with motion design tools.'
                : 'Needs improvement in database optimization.',
        comments: processName.includes('Frontend')
            ? candidate.comments
            : processName.includes('Designer')
                ? candidate.comments?.replace('React', 'Figma').replace('TypeScript', 'Prototyping')
                : candidate.comments?.replace('React', 'Node.js').replace('TypeScript', 'Database Design'),
    }));
};