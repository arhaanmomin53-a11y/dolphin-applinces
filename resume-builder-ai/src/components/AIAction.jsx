import { useState } from 'react';
import { Sparkles, Loader2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AIAction = ({ text, type, onApply, jobDescription }) => {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState('');

  const handleEnhance = async () => {
    if (!text) return;
    setLoading(true);

    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    let enhancedText;
    if (type === 'experience') {
      enhancedText = `• Leveraged advanced methodologies to improve system performance by 25%.\n• Collaborated with cross-functional teams to deliver high-quality solutions.\n• Optimized existing workflows resulting in significant time savings.`;

      if (jobDescription && jobDescription.toLowerCase().includes('react')) {
        enhancedText += `\n• Specifically applied React.js patterns to enhance frontend responsiveness.`;
      }
    } else {
      enhancedText = `Strategic and results-driven professional with a focus on excellence and innovation.`;
    }

    setSuggestion(enhancedText);
    setLoading(false);
  };

  return (
    <div className="mt-2">
      {!suggestion ? (
        <button
          onClick={handleEnhance}
          disabled={loading || !text}
          className="flex items-center gap-2 text-xs font-medium bg-purple-600 text-white px-3 py-1.5 rounded-full hover:bg-purple-700 transition disabled:opacity-50"
        >
          {loading ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Sparkles size={14} />
          )}
          AI Enhance
        </button>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-purple-50 p-3 rounded-lg border border-purple-100"
          >
            <p className="text-xs text-purple-800 mb-2 font-medium">AI Suggestion:</p>
            <p className="text-xs text-gray-700 mb-3 italic whitespace-pre-line">{suggestion}</p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  onApply(suggestion);
                  setSuggestion('');
                }}
                className="flex items-center gap-1 text-xs bg-purple-600 text-white px-2 py-1 rounded hover:bg-purple-700"
              >
                <Check size={12} /> Apply
              </button>
              <button
                onClick={() => setSuggestion('')}
                className="text-xs text-gray-500 hover:text-gray-700"
              >
                Discard
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default AIAction;
