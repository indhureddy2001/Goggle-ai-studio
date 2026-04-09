import { useState } from 'react';
import { Camera, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ImageUpload from './components/ImageUpload';
import CaptionDisplay from './components/CaptionDisplay';
import { generateCaptions, Caption } from './services/gemini';

export default function App() {
  const [imageData, setImageData] = useState<{ base64: string; mimeType: string } | null>(null);
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = async (base64: string, mimeType: string) => {
    setImageData({ base64, mimeType });
    setError(null);
    setCaptions([]);
    
    setIsLoading(true);
    try {
      const results = await generateCaptions(base64, mimeType);
      setCaptions(results);
    } catch (err) {
      setError("Failed to generate captions. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setImageData(null);
    setCaptions([]);
    setError(null);
  };

  const handleRetry = () => {
    if (imageData) {
      handleImageSelect(imageData.base64, imageData.mimeType);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-gray-100">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">SnapCaption AI</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-sm font-medium text-gray-500">
            <span>Creative</span>
            <div className="w-1 h-1 rounded-full bg-gray-300" />
            <span>Funny</span>
            <div className="w-1 h-1 rounded-full bg-gray-300" />
            <span>Professional</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 mb-4"
          >
            Captions that <span className="text-blue-600">pop</span>.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Upload a photo and let our AI craft the perfect caption for your next post.
          </motion.p>
        </div>

        <ImageUpload 
          onImageSelect={handleImageSelect} 
          onClear={handleClear}
          disabled={isLoading}
        />

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-xl mx-auto mt-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center justify-between gap-3 text-red-700"
            >
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </div>
              <button 
                onClick={handleRetry}
                className="p-2 hover:bg-red-100 rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <CaptionDisplay captions={captions} isLoading={isLoading} />
      </main>

      {/* Footer */}
      <footer className="mt-auto py-12 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Powered by Gemini AI</span>
          </div>
          <p className="text-xs text-gray-400">© 2026 SnapCaption AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
