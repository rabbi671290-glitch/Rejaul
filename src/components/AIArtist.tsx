import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Palette, Loader2, Download, RefreshCw, Wand2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function AIArtist() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateImage = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [
            {
              text: `Anime style illustration of: ${prompt}. High quality, vibrant colors, detailed line art, professional anime aesthetic.`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
            imageSize: "1K"
          },
        },
      });

      let imageUrl = null;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      if (imageUrl) {
        setGeneratedImage(imageUrl);
      } else {
        throw new Error("No image data received");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to generate image. Please try a different prompt.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white/5 rounded-2xl border border-white/10 p-6 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-anime-primary/20 rounded-lg">
          <Palette className="w-6 h-6 text-anime-primary" />
        </div>
        <div>
          <h3 className="font-display font-bold text-xl">AI Anime Artist</h3>
          <p className="text-white/50 text-sm">Create your own anime characters & scenes</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your anime character... (e.g., A samurai girl with blue hair in a futuristic city)"
              className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-anime-primary/50 transition-all resize-none"
            />
            <div className="absolute bottom-3 right-3 text-[10px] text-white/30 uppercase tracking-widest font-mono">
              Powered by Gemini 3.1
            </div>
          </div>

          <button
            onClick={generateImage}
            disabled={isGenerating || !prompt.trim()}
            className="w-full py-4 bg-anime-primary hover:bg-anime-primary/80 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-display font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-anime-primary/20"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Magic...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                Generate Anime Art
              </>
            )}
          </button>

          {error && (
            <p className="text-red-400 text-xs text-center">{error}</p>
          )}

          <div className="p-4 bg-white/5 rounded-xl border border-white/5 relative overflow-hidden group">
            <div className="absolute inset-0 bg-anime-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white/40">Pro Tips</h4>
                <div className="px-2 py-0.5 bg-anime-primary/20 text-anime-primary text-[10px] font-bold rounded uppercase tracking-tighter">
                  Pro Feature
                </div>
              </div>
              <ul className="text-[11px] text-white/60 space-y-1 mb-4">
                <li>• Be specific about hair color and clothing</li>
                <li>• Mention the background (e.g., "cherry blossoms")</li>
                <li>• Add lighting details like "golden hour"</li>
              </ul>
              <button className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all">
                Unlock Unlimited Generations
              </button>
            </div>
          </div>
        </div>

        <div className="aspect-square bg-white/5 rounded-xl border border-white/10 overflow-hidden relative flex items-center justify-center group">
          <AnimatePresence mode="wait">
            {generatedImage ? (
              <motion.div
                key="image"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full h-full relative"
              >
                <img
                  src={generatedImage}
                  alt="Generated Anime Art"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <a
                    href={generatedImage}
                    download="anime-art.png"
                    className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md transition-all"
                    title="Download"
                  >
                    <Download className="w-6 h-6" />
                  </a>
                  <button
                    onClick={() => setGeneratedImage(null)}
                    className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md transition-all"
                    title="Reset"
                  >
                    <RefreshCw className="w-6 h-6" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center p-8"
              >
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                  <Palette className="w-8 h-8 text-white/20" />
                </div>
                <p className="text-white/30 text-sm font-display">Your masterpiece will appear here</p>
              </motion.div>
            )}
          </AnimatePresence>
          
          {isGenerating && (
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-10">
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-10 h-10 text-anime-primary animate-spin" />
                <p className="text-anime-primary font-display font-medium animate-pulse">Sketching...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
