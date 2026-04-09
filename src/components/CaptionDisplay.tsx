import { useState } from 'react';
import { Copy, Check, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Caption } from '@/src/services/gemini';

interface CaptionDisplayProps {
  captions: Caption[];
  isLoading: boolean;
}

export default function CaptionDisplay({ captions, isLoading }: CaptionDisplayProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (isLoading) {
    return (
      <div className="space-y-4 w-full max-w-xl mx-auto mt-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 bg-gray-100 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (captions.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4 w-full max-w-xl mx-auto mt-8 pb-12"
    >
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-amber-500" />
        <h2 className="text-xl font-semibold text-gray-900">Suggested Captions</h2>
      </div>
      
      <div className="grid gap-4">
        {captions.map((caption, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-blue-100 transition-all"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-gray-100 text-gray-500 mb-2">
                  {caption.style}
                </span>
                <p className="text-gray-800 leading-relaxed">{caption.text}</p>
              </div>
              <button
                onClick={() => copyToClipboard(caption.text, index)}
                className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                title="Copy to clipboard"
              >
                {copiedIndex === index ? (
                  <Check className="w-5 h-5 text-green-500" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
