import { useState } from 'react';

type Props = {
    value: number;
    onChange: (value: number) => void;
};

export function SkillRatingDots({ value, onChange }: Props) {
    const [hover, setHover] = useState<number | null>(null);
    const active = hover ?? value;

    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map(n => (
                <button
                    key={n}
                    type="button"
                    aria-label={`Rate ${n}`}
                    onMouseEnter={() => setHover(n)}
                    onMouseLeave={() => setHover(null)}
                    onClick={() => onChange(n)}
                    className={`
            w-3 h-3 rounded-full transition
            ${n <= active ? 'bg-indigo-600' : 'bg-gray-300'}
            focus:outline-none focus-visible:ring-2
            focus-visible:ring-indigo-500/50
          `}
                />
            ))}
        </div>
    );
}