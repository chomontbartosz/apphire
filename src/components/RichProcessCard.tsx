import type { RecruitmentProcess } from '../models/RecruitmentProcess';
import { BADGE_STYLES, CARD_STYLES } from '../styles/shared';

interface Props {
    process: RecruitmentProcess;
    candidateCount: number;
    interviewsToday: number;
    decisionsReady: number;
    lastActivity: string;
    onClick: () => void;
}

export const RichProcessCard = ({
    process,
    candidateCount,
    interviewsToday,
    decisionsReady,
    lastActivity,
    onClick
}: Props) => {
    return (
        <button
            onClick={onClick}
            className={`${CARD_STYLES.base} text-left w-full transition-all duration-200 hover:border-indigo-300 hover:-translate-y-0.5`}
        >
            <div className={CARD_STYLES.header}>
                <div className="flex justify-between items-start mb-3">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-1">{process.name}</h3>
                        <p className="text-xs text-gray-500">Created: {new Date(process.createdAt || Date.now()).toLocaleDateString()}</p>
                    </div>

                    <div className="flex gap-2">
                        <span className={BADGE_STYLES.active}>
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            Active
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                        </svg>
                        <span className="font-medium">{candidateCount}</span>
                        <span className="text-gray-500">candidates</span>
                    </div>

                    <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <span className={`font-medium ${interviewsToday > 0 ? 'text-amber-600' : 'text-gray-600'}`}>
                            {interviewsToday}
                        </span>
                        <span className="text-gray-500">interviews today</span>
                    </div>

                    <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className={`font-medium ${decisionsReady > 0 ? 'text-green-600' : 'text-gray-600'}`}>
                            {decisionsReady}
                        </span>
                        <span className="text-gray-500">ready for decision</span>
                    </div>
                </div>
            </div>

            <div className={CARD_STYLES.body}>
                <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Required Skills</h4>
                    <div className="flex flex-wrap gap-2">
                        {process.mustHaveSkills.slice(0, 3).map((skill, idx) => (
                            <span key={idx} className="px-2 py-1 bg-indigo-50 text-indigo-700 border border-indigo-700 text-xs rounded">
                                {skill}
                            </span>
                        ))}
                        {process.mustHaveSkills.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                                +{process.mustHaveSkills.length - 3} more
                            </span>
                        )}
                    </div>
                </div>

                <div className="text-xs text-gray-500">
                    Last activity: <span className="text-gray-700 font-medium">{lastActivity}</span>
                </div>
            </div>
        </button>
    );
};