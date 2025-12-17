import { useState, useEffect } from 'react';
import { Info } from 'lucide-react';

interface DidYouKnowProps {
  facts: string[];
}

export const DidYouKnow = ({ facts }: DidYouKnowProps) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % facts.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [facts.length]);

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-4 rounded-lg shadow-sm">
      <div className="flex items-start gap-3">
        <Info className="text-blue-600 mt-1 flex-shrink-0" size={20} />
        <div>
          <h4 className="font-bold text-blue-900 mb-2">💡 Tahukah Kamu?</h4>
          <p className="text-sm text-gray-700">{facts[current]}</p>
        </div>
      </div>
    </div>
  );
};
