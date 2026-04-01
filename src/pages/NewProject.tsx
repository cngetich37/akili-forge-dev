import React, { useState } from 'react'
import { 
  Rocket, 
  Sparkles, 
  ArrowLeft, 
  Lightbulb, 
  Trash2,
  Zap
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { IdeaCard, GeneratedIdea } from '../components/new-project/IdeaCard'
import { ForgeParameters } from '../components/new-project/ForgeParameters'

const NewProject: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false)
  const [ideas, setIdeas] = useState<GeneratedIdea[]>([])
  const [formData, setFormData] = useState({
    topic: '',
    platform: 'Web',
    difficulty: 'Intermediate',
    target: 'Local Market'
  })

  const generateIdeas = () => {
    if (!formData.topic.trim()) {
      toast.error('Please enter a topic or niche first!')
      return
    }

    setIsGenerating(true)
    
    // Simulate AI generation
    setTimeout(() => {
      const newIdeas: GeneratedIdea[] = [
        {
          id: Math.random().toString(36).substr(2, 9),
          title: `Smart ${formData.topic} Hub`,
          description: `A decentralized platform for managing ${formData.topic} resources using real-time data and community governance.`,
          features: ['Real-time Dashboard', 'Community Voting', 'Automated Resource Allocation', 'Secure Wallet Integration'],
          techStack: ['React', 'Supabase', 'Tailwind CSS', 'Framer Motion'],
          difficulty: formData.difficulty as any,
          platform: formData.platform as any,
          prompt: `Act as a senior software architect. Design a ${formData.platform} application called "Smart ${formData.topic} Hub". The goal is to provide a ${formData.difficulty}-level project that focuses on ${formData.target}. Include a detailed technical architecture, database schema for Supabase, and a step-by-step implementation guide using React and Tailwind CSS.`
        },
        {
          id: Math.random().toString(36).substr(2, 9),
          title: `${formData.topic} AI Assistant`,
          description: `An intelligent agent designed to help users navigate the complexities of ${formData.topic} with personalized recommendations and predictive analytics.`,
          features: ['Natural Language Processing', 'Predictive Modeling', 'User Personalization', 'Offline Support'],
          techStack: ['Next.js', 'OpenAI API', 'PostgreSQL', 'TypeScript'],
          difficulty: formData.difficulty as any,
          platform: formData.platform as any,
          prompt: `Create a comprehensive project brief for an AI-powered assistant dedicated to ${formData.topic}. The project should be suitable for an ${formData.difficulty} developer targeting the ${formData.target}. Outline the key AI models to use, the data collection strategy, and a UI/UX design philosophy that emphasizes accessibility and speed.`
        }
      ]
      setIdeas(newIdeas)
      setIsGenerating(false)
      toast.success('New ideas forged successfully!')
    }, 1500)
  }

  const copyPrompt = (prompt: string) => {
    navigator.clipboard.writeText(prompt)
    toast.success('Prompt copied to clipboard!')
  }

  const clearIdeas = () => {
    setIdeas([])
    toast.info('Ideas cleared')
  }

  return (
    <div className="min-h-screen bg-[#0D1B2A] text-white">
      {/* Hero Section */}
      <div className="relative h-64 w-full overflow-hidden">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/idea-forge-header-e7577884-1775023368406.webp"
          alt="Idea Forge"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A] via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#BE0000]/20 border border-[#BE0000]/30 text-[#BE0000] text-xs font-bold uppercase tracking-widest mb-4"
            >
              <Sparkles className="w-3 h-3" />
              Powered by Akili AI
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">
              THE <span className="text-[#BE0000]">IDEA</span> FORGE
            </h1>
            <p className="text-gray-400 max-w-lg mx-auto text-sm md:text-base">
              Transform your interests into production-ready project concepts and expert prompts.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Input Panel */}
          <div className="lg:col-span-4 space-y-8">
            <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#BE0000] transition-colors mb-4 group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Dashboard
            </Link>

            <ForgeParameters 
              formData={formData}
              setFormData={setFormData}
              onGenerate={generateIdeas}
              isGenerating={isGenerating}
            />
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black flex items-center gap-3">
                <Lightbulb className="w-6 h-6 text-[#BE0000]" />
                Generated Concepts
                {ideas.length > 0 && <span className="ml-2 px-2 py-0.5 rounded-full bg-white/10 text-xs text-gray-400">{ideas.length}</span>}
              </h2>
              {ideas.length > 0 && (
                <button 
                  onClick={clearIdeas}
                  className="text-xs text-gray-500 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear Results
                </button>
              )}
            </div>

            <AnimatePresence mode="popLayout">
              {ideas.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center py-24 px-4 bg-white/2 border border-dashed border-white/10 rounded-[3rem] text-center"
                >
                  <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center mb-6">
                    <Rocket className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-300">No ideas forged yet</h3>
                  <p className="text-gray-500 max-w-xs text-sm">
                    Enter your interests on the left to start generating production-ready project concepts.
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-6">
                  {ideas.map((idea, idx) => (
                    <IdeaCard 
                      key={idea.id} 
                      idea={idea} 
                      index={idx} 
                      onCopy={() => copyPrompt(idea.prompt)} 
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewProject