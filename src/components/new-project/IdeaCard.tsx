import React from 'react'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  Target, 
  Trophy, 
  CheckCircle2, 
  Cpu, 
  ClipboardCopy 
} from 'lucide-react'

export interface GeneratedIdea {
  id: string
  title: string
  description: string
  features: string[]
  techStack: string[]
  prompt: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  platform: 'Web' | 'Mobile' | 'AI' | 'CLI'
}

interface IdeaCardProps {
  idea: GeneratedIdea
  index: number
  onCopy: () => void
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, index, onCopy }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group bg-white/5 border border-white/10 rounded-[2.5rem] p-8 hover:border-[#BE0000]/30 transition-all duration-300 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
        <Sparkles className="w-32 h-32" />
      </div>

      <div className="relative z-10">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
            <Target className="w-3 h-3" />
            {idea.platform}
          </span>
          <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
            <Trophy className="w-3 h-3" />
            {idea.difficulty}
          </span>
          <span className="ml-auto text-xs text-gray-600 font-mono">#{idea.id}</span>
        </div>

        <h3 className="text-2xl font-black mb-3 text-white group-hover:text-[#BE0000] transition-colors">
          {idea.title}
        </h3>
        
        <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-2xl">
          {idea.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-3 h-3 text-[#BE0000]" />
              Core Features
            </h4>
            <ul className="space-y-2">
              {idea.features.map((f, i) => (
                <li key={i} className="text-xs text-gray-300 flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-gray-600" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-3 flex items-center gap-2">
              <Cpu className="w-3 h-3 text-blue-500" />
              Suggested Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {idea.techStack.map((s, i) => (
                <span key={i} className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] text-gray-400">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5">
          <div className="bg-[#0D1B2A] rounded-2xl p-4 border border-white/5 group-hover:border-[#BE0000]/20 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Master Prompt</span>
              <button 
                onClick={onCopy}
                className="p-2 rounded-lg bg-white/5 hover:bg-[#BE0000] hover:text-white transition-all text-gray-400"
                title="Copy Prompt"
              >
                <ClipboardCopy className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-gray-500 font-mono line-clamp-2 italic">
              "{idea.prompt}"
            </p>
          </div>
          <p className="mt-4 text-[10px] text-gray-600 text-center italic">
            Copy this prompt and paste it into the Mshauri AI Assistant to begin development.
          </p>
        </div>
      </div>
    </motion.div>
  )
}