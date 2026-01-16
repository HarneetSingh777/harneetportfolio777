import { useEffect, useState } from 'react';

const KONAMI_CODE = [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a',
];

export const useKonamiCode = (onUnlock: () => void) => {
    const [input, setInput] = useState<string[]>([]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Append the new key to the input array
            const newInput = [...input, e.key];

            // Check if the current input matches the end of the Konami Code
            // We only need to check the last N keys, where N is the length of the code
            const relevantInput = newInput.slice(-KONAMI_CODE.length);

            // Check for a match
            if (relevantInput.join('') === KONAMI_CODE.join('')) {
                onUnlock();
                setInput([]); // Reset input after success if desired, or keep listening
            } else {
                setInput(relevantInput);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [input, onUnlock]);
};
