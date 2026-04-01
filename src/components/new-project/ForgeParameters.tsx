import React from 'react'
import { Wand2, Monitor, Smartphone, Cpu, Zap } from 'lucide-react'

interface FormData {
  topic: string
  platform: string
  difficulty: string
  target: string
}

interface ForgeParametersProps {
  formData: FormData
  setFormData: (data: FormData) => void
  onGenerate: () => void
  isGenerating: boolean
}

export const ForgeParameters: React.FC<ForgeParametersProps> = ({ 
  formData, 
  setFormData, 
  onGenerate, 
  isGenerating 
}) => {
  return (
    <section className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm sticky top-24">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Wand2 className="w-5 h-5 text-[#BE0000]" />
        Forge Parameters
      </h2>
      
      <div className="space-y-6">
        {/* Topic Input */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-500">What are you interested in?</label>
          <textarea 
            value={formData.topic}
            onChange={(e) => setFormData({...formData, topic: e.target.value})}
            placeholder="e.g. Sustainable energy, Fintech for small businesses, Swahili education..."
            className="w-full bg-[#0D1B2A] border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-[#BE0000] transition-colors h-24 resize-none placeholder:text-gray-600 text-sm"
          />
        </div>

        {/* Platform Selection */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Platform</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'Web', icon: Monitor },
              { id: 'Mobile', icon: Smartphone },
              { id: 'AI', icon: Cpu },
              { id: 'CLI', icon: Zap }
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setFormData({...formData, platform: p.id})}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm transition-all ${
                  formData.platform === p.id 
                  ? 'border-[#BE0000] bg-[#BE0000]/10 text-white' 
                  : 'border-white/10 bg-white/5 text-gray-400 hover:border-white/30'
                }`}
              >
                <p.icon className="w-4 h-4" />
                {p.id}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty & Market */}
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Difficulty</label>
            <select 
              value={formData.difficulty}
              onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
              className="w-full bg-[#0D1B2A] border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-[#BE0000] text-sm appearance-none"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Target Audience</label>
            <select 
              value={formData.target}
              onChange={(e) => setFormData({...formData, target: e.target.value})}
              className="w-full bg-[#0D1B2A] border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-[#BE0000] text-sm appearance-none"
            >
              <option>Local Market</option>
              <option>Pan-African</option>
              <option>Global</option>
              <option>Enterprise</option>
            </select>
          </div>
        </div>

        <button 
          onClick={onGenerate}
          disabled={isGenerating}
          className="w-full py-4 bg-[#BE0000] text-white rounded-2xl font-bold text-base hover:bg-[#a00000] transition-all shadow-xl shadow-[#BE0000]/20 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {isGenerating ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Zap className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Ignite Creative Sparks
            </>
          )}
        </button>
      </div>
    </section>
  )
}