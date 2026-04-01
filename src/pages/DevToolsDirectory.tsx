import React, { useState } from 'react'
import { Box, Code, Cpu, Database, Plus, Search, Layers, Globe, Smartphone, ShieldCheck } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'

interface Tool {
  id: number
  name: string
  desc: string
  icon: any
  category: string
  priceModel: 'Free' | 'Paid' | 'Freemium'
}

const DevToolsDirectory: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const tools: Tool[] = [
    { id: 1, name: 'Schema Forge', icon: Database, desc: 'Visual database design for African startups with edge-readiness.', category: 'Backend', priceModel: 'Free' },
    { id: 2, name: 'Akili SDK', icon: Code, desc: 'The official toolkit for integrating with our regional AI platform.', category: 'Frontend', priceModel: 'Free' },
    { id: 3, name: 'Cloud Native', icon: Cpu, desc: 'Optimized deployment scripts for local African cloud infrastructure.', category: 'DevOps', priceModel: 'Paid' },
    { id: 4, name: 'Asset Box', icon: Box, desc: 'Standardized UI components and design tokens for African interfaces.', category: 'Frontend', priceModel: 'Free' },
    { id: 5, name: 'M-PESA Auth', icon: ShieldCheck, desc: 'Secure payment authentication middleware for M-PESA G2 integration.', category: 'Backend', priceModel: 'Paid' },
    { id: 6, name: 'Pawa Mobile', icon: Smartphone, desc: 'Cross-platform mobile framework optimized for low-bandwidth areas.', category: 'Mobile', priceModel: 'Freemium' },
    { id: 7, name: 'Safari SEO', icon: Globe, desc: 'Local SEO optimization tool for East African search patterns.', category: 'Frontend', priceModel: 'Freemium' },
    { id: 8, name: 'Edge Guardian', icon: Layers, desc: 'Security layer for edge functions deployed in regional nodes.', category: 'DevOps', priceModel: 'Paid' },
  ]

  const categories = ['All', 'Frontend', 'Backend', 'DevOps', 'Mobile']

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.desc.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory
    return matchesSearch && matchesCategory
  })

  const handleSubmitTool = () => {
    toast.info('Only Pro users can submit tools directly. Join the waitlist!')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black mb-3 tracking-tight">Dev Tools Directory</h1>
          <p className="text-gray-400 text-lg max-w-2xl">Essential resources curated for the modern African developer to build faster and scale further.</p>
        </div>
        <button 
          onClick={handleSubmitTool}
          className="bg-[#BE0000] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#a00000] transition-all flex items-center gap-2 shadow-lg shadow-[#BE0000]/20"
        >
          <Plus className="w-5 h-5" />
          Submit Tool
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search tools..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-[#BE0000] transition-all text-lg"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-2xl text-sm font-bold whitespace-nowrap transition-all border ${
                activeCategory === cat 
                  ? 'bg-white text-black border-white' 
                  : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredTools.map((tool, i) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              key={tool.id} 
              className="group p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 hover:border-[#BE0000]/30 transition-all cursor-pointer relative flex flex-col h-full"
            >
              <div className="w-14 h-14 bg-[#BE0000]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <tool.icon className="w-7 h-7 text-[#BE0000]" />
              </div>
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-black text-xl">{tool.name}</h3>
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded ${tool.priceModel === 'Free' ? 'bg-green-500/10 text-green-500' : 'bg-blue-500/10 text-blue-500'}`}>
                  {tool.priceModel}
                </span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed mb-8 flex-grow">{tool.desc}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{tool.category}</span>
                <button className="text-[#BE0000] text-sm font-bold hover:underline">Try Now</button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredTools.length === 0 && (
        <div className="text-center py-32 bg-white/5 rounded-3xl border border-dashed border-white/10">
          <Code className="w-12 h-12 text-gray-700 mx-auto mb-4" />
          <h3 className="text-xl font-bold">No tools found</h3>
          <p className="text-gray-500">Try adjusting your search or category filters.</p>
        </div>
      )}
    </div>
  )
}

export default DevToolsDirectory