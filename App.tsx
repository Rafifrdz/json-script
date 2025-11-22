import React, { useState } from 'react';
import { SceneData, INITIAL_SCENE_DATA } from './types';
import { InputGroup } from './components/InputGroup';
import { MagicFill } from './components/MagicFill';
import { Copy, Check, Terminal, Clapperboard, User, MessageSquare, Video, Camera, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [data, setData] = useState<SceneData>(INITIAL_SCENE_DATA);
  const [copied, setCopied] = useState(false);

  const updateField = (path: string, value: string) => {
    setData((prev) => {
      // Deep clone to safely mutate
      const newData = JSON.parse(JSON.stringify(prev));
      const keys = path.split('.');
      let current = newData;
      
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      
      return newData;
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-slate-200 p-4 md:p-8 font-sans selection:bg-indigo-500/30">
      <header className="max-w-6xl mx-auto mb-8 flex items-center gap-3 border-b border-slate-800 pb-6">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Clapperboard className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">SceneDirector AI</h1>
          <p className="text-slate-400 text-sm">JSON Prompt Builder for Video Generation</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Form Editor */}
        <div className="space-y-6">
          
          <MagicFill onDataGenerated={setData} />

          <div className="bg-surface rounded-xl border border-slate-800 p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-yellow-500" /> 
              Scene Details
            </h2>
            <InputGroup 
              label="Description" 
              value={data.prompt.description} 
              onChange={(v) => updateField('prompt.description', v)}
              placeholder="Describe the main action and setting..."
              multiline
            />
          </div>

          <div className="bg-surface rounded-xl border border-slate-800 p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <User size={18} className="text-blue-400" />
              Character
            </h2>
            <div className="grid grid-cols-1 gap-4">
              <InputGroup 
                label="Name / Role" 
                value={data.prompt.character.name} 
                onChange={(v) => updateField('prompt.character.name', v)}
                placeholder="e.g. Cyberpunk Samurai"
              />
              <InputGroup 
                label="Appearance" 
                value={data.prompt.character.appearance} 
                onChange={(v) => updateField('prompt.character.appearance', v)}
                placeholder="e.g. Neon glowing armor, determined expression"
              />
            </div>
          </div>

          <div className="bg-surface rounded-xl border border-slate-800 p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <MessageSquare size={18} className="text-green-400" />
              Dialog
            </h2>
            <div className="grid grid-cols-1 gap-4">
               <InputGroup 
                label="Tone" 
                value={data.prompt.dialog.tone} 
                onChange={(v) => updateField('prompt.dialog.tone', v)}
                placeholder="e.g. Whisper, Aggressive, Calm"
              />
              <InputGroup 
                label="Spoken Text" 
                value={data.prompt.dialog.text} 
                onChange={(v) => updateField('prompt.dialog.text', v)}
                placeholder="What does the character say?"
                multiline
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface rounded-xl border border-slate-800 p-6 shadow-xl">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Video size={18} className="text-purple-400" />
                Style
              </h2>
              <div className="space-y-4">
                <InputGroup 
                  label="Camera / Lens" 
                  value={data.prompt.style.camera} 
                  onChange={(v) => updateField('prompt.style.camera', v)}
                />
                <InputGroup 
                  label="Lighting" 
                  value={data.prompt.style.lighting} 
                  onChange={(v) => updateField('prompt.style.lighting', v)}
                />
                <InputGroup 
                  label="Color Grade" 
                  value={data.prompt.style.color_grade} 
                  onChange={(v) => updateField('prompt.style.color_grade', v)}
                />
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-slate-800 p-6 shadow-xl h-fit">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Camera size={18} className="text-red-400" />
                Motion
              </h2>
              <InputGroup 
                label="Camera Movement" 
                value={data.prompt.motion.camera_movement} 
                onChange={(v) => updateField('prompt.motion.camera_movement', v)}
              />
            </div>
          </div>

        </div>

        {/* Right Column: JSON Preview */}
        <div className="lg:sticky lg:top-8 h-fit space-y-4">
          <div className="flex items-center justify-between mb-2">
             <div className="flex items-center gap-2 text-slate-400">
                <Terminal size={18} />
                <span className="font-mono text-sm font-semibold">JSON Output</span>
             </div>
             <button 
               onClick={handleCopy}
               className="flex items-center gap-2 text-xs font-medium bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 px-3 py-1.5 rounded-full transition-colors border border-indigo-500/20"
             >
               {copied ? <Check size={14} /> : <Copy size={14} />}
               {copied ? "Copied!" : "Copy JSON"}
             </button>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-[#0d1117] rounded-xl border border-slate-800 p-6 font-mono text-sm overflow-x-auto">
              <pre className="text-emerald-400 leading-relaxed">
                {/* Custom Syntax Highlighting Logic */}
                {JSON.stringify(data, null, 2).split('\n').map((line, i) => {
                  // Very basic syntax highlighting for demo
                  const isKey = line.includes('":');
                  if (isKey) {
                    const [key, val] = line.split('":');
                    return (
                      <div key={i}>
                        <span className="text-sky-300">{key}"</span>: 
                        <span className="text-amber-200">{val}</span>
                      </div>
                    );
                  }
                  return <div key={i} className="text-slate-300">{line}</div>;
                })}
              </pre>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 text-xs text-slate-500 border border-slate-800/50">
            <p>
              This JSON structure is optimized for AI video generation tools. 
              The values are dynamically updated as you type. Use the 
              <strong> Magic Auto-Fill</strong> to generate scene ideas instantly.
            </p>
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;