import { useState } from 'react';
import type { Candidate } from '../models/Candidate';
import type { RecruitmentProcess } from '../models/RecruitmentProcess';

type Props = {
    process: RecruitmentProcess;
    onAdd: (candidate: Candidate) => void;
};

export function AddCandidateForm({ process, onAdd }: Props) {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');

    const submit = () => {
        const candidate: Candidate = {
            id: crypto.randomUUID(),
            processId: process.id,
            fullName,
            email,
            stage: 'Applied',
            ratings: {
                mustHave: process.mustHaveSkills.map(() => 3),
                niceToHave: process.niceToHaveSkills.map(() => 3),
            },
            manualOverride: null,
            extraPoints: '',
            extraConcerns: '',
            comments: '',
            nextStep: '',
            nextStepDate: '',
            cvUrl: '',
        };

        onAdd(candidate);
        setFullName('');
        setEmail('');
    };

    return (
        <div style={{ margin: '16px 0', maxWidth: '400px' }}>
            <h3 className="text-xl font-semibold tracking-tight pt-8 pb-4">You are adding a new candidate</h3>

            <input
                className="w-full px-3 py-2 rounded-lg border mb-2 border-gray-300
text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Full name"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
            />

            <input
                className="w-full px-3 py-2 rounded-lg border mb-2 border-gray-300
text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
            />

            <button className="px-4 py-2 bg-indigo-600 text-white rounded shadow hover:bg-indigo-700 transition" onClick={submit} disabled={!fullName}>
                Add to this process
            </button>
        </div>
    );
}
