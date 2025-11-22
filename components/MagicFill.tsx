import React, { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';
import { generateSceneFromIdea } from '../services/gemini';
import { SceneData } from '../types';

interface MagicFillProps {
  onDataGenerated: (data: SceneData) => void;
}

export const MagicFill: React.FC<MagicFillProps> = ({ onDataGenerated }) => {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!idea.trim()) return;
    
    setLoading(true);
    try {
      const data = await generateSceneFromIdea(idea);
      onDataGenerated(data);
    } catch (e) {
      alert("Failed to generate scene. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-indigo-500/30 rounded-lg p-4 mb-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-500"></div>
      <div className="flex items-center gap-2 mb-3 text-indigo-400">
        <Wand2 size={18} />
        <h3 className="font-semibold text-sm uppercase tracking-wide">Magic Auto-Fill</h3>
      </div>
      <div className="flex gap-2">
        <input 
          type="text"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="e.g., A tired detective drinking coffee in a neon rainy alley..."
          className="flex-1 bg-slate-950 border border-slate-700 rounded-md px-3 py-2 text-sm text-white placeholder-gray-500 focus:ring-1 focus:ring-indigo-500 outline-none"
          onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
        />
        <button
          onClick={handleGenerate}
          disabled={loading || !idea.trim()}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2"
        >
          {loading ? <Loader2 className="animate-spin" size={16} /> : "Generate"}
        </button>
      </div>
      <p className="text-xs text-slate-500 mt-2">
        Powered by Gemini 2.5 Flash. Describes your idea and fills all fields automatically.
      </p>
    </div>
  );
};