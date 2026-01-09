import type { Candidate } from '../models/Candidate';
import type { RecruitmentStage } from '../models/RecruitmentStage';
import { CVUpload } from '../components/CVUpload';
import { STAGE_STYLES } from '../styles/stages';
import { tableInput } from '../styles/forms';

interface Props {
    candidates: Candidate[];
    onCandidateChange: (candidate: Candidate) => void;
}

const STAGES: RecruitmentStage[] = [
    'Applied',
    'Screening',
    'Set up Interview',
    'Interview',
    'After Interview',
    'Task',
    'Offer',
    'Hired',
    'Rejected',
];

const isInterviewHourInvalid = (c: Candidate) =>
    c.stage === 'Interview' && !c.interviewHour;

export const ScheduleView = ({ candidates, onCandidateChange }: Props) => {
    const updateField = <K extends keyof Candidate>(
        candidate: Candidate,
        field: K,
        value: Candidate[K]
    ) => {
        onCandidateChange({ ...candidate, [field]: value });
    };

    return (
        <table border={1} cellPadding={8} className="w-full table-auto text-left border-collapse bg-white rounded-xl shadow-sm overflow-hidden">
            <thead className="bg-gray-100 text-xs uppercase tracking-wide text-gray-600">
                <tr>
                    <th className="px-3 py-2">Name</th>
                    <th className="px-3 py-2">Email</th>
                    <th className="px-3 py-2">Stage</th>
                    <th className="px-3 py-2">Next step</th>
                    <th className="px-3 py-2">Date</th>
                    <th className="px-3 py-2">CV</th>
                </tr>
            </thead>
            <tbody>
                {candidates.map(c => (
                    <tr key={c.id} className="hover:bg-gray-50 transition">
                        <td className="px-3 py-2">{c.fullName}</td>
                        <td className="px-3 py-2">{c.email}</td>

                        <td className="px-3 py-2">
                            <select
                                value={c.stage}
                                onChange={e =>
                                    updateField(c, 'stage', e.target.value as RecruitmentStage)
                                }
                                className={`
                                    ${STAGE_STYLES[c.stage]}
                                    px-3 py-2 rounded-lg text-sm border border-transparent
                                    focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none`}
                            >
                                {STAGES.map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </td>

                        <td className="px-3 py-2">
                            <input
                                value={c.nextStep ?? ''}
                                onChange={e => updateField(c, 'nextStep', e.target.value)}
                            />
                        </td>

                        <td className="px-3 py-2">
                            <input
                                type="date"
                                className={tableInput}
                                value={c.nextStepDate ?? ''}
                                onChange={e =>
                                    updateField(c, 'nextStepDate', e.target.value)
                                }
                            />

                            {c.stage === 'Interview' && (
                                <input
                                    type="time"
                                    value={c.interviewHour ?? ''}
                                    onChange={e =>
                                        updateField(c, 'interviewHour', e.target.value)
                                    }
                                    className={`
                                        ${tableInput}
                                        ${isInterviewHourInvalid(c)
                                            ? 'bg-red-100 border-red-500 ring-2 ring-red-200 ml-2'
                                            : ''}
                                    `}
                                />
                            )}
                        </td>

                        <td className="px-3 py-2">
                            <CVUpload
                                url={c.cvUrl}
                                onChange={url => updateField(c, 'cvUrl', url)}
                            />
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};