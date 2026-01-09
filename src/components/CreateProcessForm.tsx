import { useState } from 'react';
import type { RecruitmentProcess } from '../models/RecruitmentProcess';

type Props = {
    onCreate: (process: RecruitmentProcess) => void;
};

export function CreateProcessForm({ onCreate }: Props) {
    const [name, setName] = useState('');
    const [mustHave, setMustHave] = useState('');
    const [niceToHave, setNiceToHave] = useState('');

    const submit = () => {
        const process: RecruitmentProcess = {
            id: crypto.randomUUID(),
            name,
            mustHaveSkills: mustHave.split(',').map(s => s.trim()).filter(Boolean),
            niceToHaveSkills: niceToHave.split(',').map(s => s.trim()).filter(Boolean),
        };

        onCreate(process);
        setName('');
        setMustHave('');
        setNiceToHave('');
    };

    return (
        <div style={{ maxWidth: '600px' }}>
            <input
                className="w-full px-3 py-2 mb-2 rounded-lg border border-gray-300
text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Process name"
                value={name}
                onChange={e => setName(e.target.value)}
            />

            <input
                className="w-full px-3 py-2 mb-2 rounded-lg border border-gray-300
text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Must-have skills (comma separated)"
                value={mustHave}
                onChange={e => setMustHave(e.target.value)}
            />

            <input
                className="w-full px-3 py-2 mb-2 rounded-lg border border-gray-300
text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nice-to-have skills (comma separated)"
                value={niceToHave}
                onChange={e => setNiceToHave(e.target.value)}
            />

            <button className="px-4 py-2 bg-indigo-600 text-white rounded shadow hover:bg-indigo-700 transition"
                onClick={submit} disabled={!name}>
                Create new process
            </button>
        </div>
    );
}
