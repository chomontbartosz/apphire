import { useRef } from 'react';

interface Props {
    url?: string;
    onChange: (url: string) => void;
}

export const CVUpload = ({ url, onChange }: Props) => {
    const inputRef = useRef<HTMLInputElement | null>(null);

    const handle = (file: File) => {
        const reader = new FileReader();

        reader.onload = () => {
            if (typeof reader.result === 'string') {
                onChange(reader.result);
            }
        };

        const MAX_SIZE_MB = 3;

        if (file.size > MAX_SIZE_MB * 1024 * 1024) {
            alert('CV file is too large. Please upload a PDF under 3 MB.');
            if (inputRef.current) {
                inputRef.current.value = '';
            }
            return;
        }

        reader.readAsDataURL(file);
    };

    return (
        <div className="text-sm">
            <input
                ref={inputRef}
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={e =>
                    e.target.files && handle(e.target.files[0])
                }
            />

            {!url && (
                <button
                    type="button"
                    className="text-indigo-600 hover:underline"
                    onClick={() => inputRef.current?.click()}>
                    Upload CV
                </button>
            )}

            {url && (
                <div className="flex items-center gap-2">
                    <span className="text-green-600">✅</span>

                    <a
                        href={url}
                        target="_blank"
                        className="text-indigo-600 hover:underline">
                        Preview CV
                    </a>

                    <span className="text-gray-400">·</span>

                    <button
                        type="button"
                        className="text-gray-500 hover:text-indigo-600 hover:underline"
                        onClick={() => inputRef.current?.click()}>
                        Upload new file
                    </button>
                </div>
            )}
        </div>
    );
};
