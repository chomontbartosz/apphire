import { useState } from 'react';
import type { RecruitmentProcess } from '../models/RecruitmentProcess';

type Props = {
    process: RecruitmentProcess;
    onSave: (process: RecruitmentProcess) => void;
};

export function EditProcessForm({ process, onSave }: Props) {
    const [name, setName] = useState(process.name);
    const [mustHave, setMustHave] = useState(
        process.mustHaveSkills.join(', ')
    );
    const [niceToHave, setNiceToHave] = useState(
        process.niceToHaveSkills.join(', ')
    );

    const submit = () => {
        onSave({
            ...process,
            name,
            mustHaveSkills: mustHave.split(',').map(s => s.trim()).filter(Boolean),
            niceToHaveSkills: niceToHave.split(',').map(s => s.trim()).filter(Boolean),
        });
    };

    return (
        <div style={{ marginBottom: 16, maxWidth: '400px' }}>
            <h3 className="text-xl font-semibold tracking-tight pt-8 pb-4">You are editing this recruitment process</h3>

            <input
                className="w-full px-3 py-2 rounded-lg border mb-2 border-gray-300
text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Full name"
                value={name}
                onChange={e => setName(e.target.value)}
            />

            <input
                className="w-full px-3 py-2 rounded-lg border mb-2 border-gray-300
text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Full name"
                value={mustHave}
                onChange={e => setMustHave(e.target.value)}
            />

            <input
                className="w-full px-3 py-2 rounded-lg border mb-2 border-gray-300
text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Full name"
                value={niceToHave}
                onChange={e => setNiceToHave(e.target.value)}
            />

            <button onClick={submit} className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700">Save changes</button>
        </div>
    );
}
