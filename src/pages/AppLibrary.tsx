import React, { useState } from 'react'
import { Grid, Search, Filter, Rocket, Code, Database, Brain, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface AppItem {
  id: number
  title: string
  description: string
  category: string
  icon: string
  isPro: boolean
}

const AppLibrary: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const apps: AppItem[] = [
    { id: 1, title: 'Akili Writer', description: 'AI-powered writing assistant for African languages and context.', category: 'AI Writing', icon: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/ai-app-icon-1-636181d1-1775021822662.webp', isPro: false },
    { id: 2, title: 'Sura Gen', description: 'Photorealistic image generation optimized for African aesthetics.', category: 'Image Gen', icon: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/ai-app-icon-2-4cce3273-1775021817088.webp', isPro: false },
    { id: 3, title: 'Code Mtaani', description: 'Natural language to code generator for local developers.', category: 'Code Asst', icon: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/dev-tool-icon-1-0e088050-1775021816147.webp', isPro: true },
    { id: 4, title: 'Data Simba', description: 'Advanced data analysis for regional market insights.', category: 'Data Analysis', icon: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/dev-tool-icon-2-139d2d87-1775021817229.webp', isPro: true },
    { id: 5, title: 'Swahili Chat', description: 'Real-time translation and chat for Swahili-speaking markets.', category: 'AI Writing', icon: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/ai-app-icon-1-636181d1-1775021822662.webp', isPro: false },
    { id: 6, title: 'Market Pulse AI', description: 'Consumer behavior analysis specifically for East Africa.', category: 'Data Analysis', icon: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/ai-app-icon-2-4cce3273-1775021817088.webp', isPro: false },
    { id: 7, title: 'Legal Eagle KE', description: 'Kenyan legal document assistant and researcher.', category: 'AI Writing', icon: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/ai-app-icon-1-636181d1-1775021822662.webp', isPro: true },
    { id: 8, title: 'DevOps Genie', description: 'Automated server management for Kenyan start-ups.', category: 'Code Asst', icon: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/dev-tool-icon-1-0e088050-1775021816147.webp', isPro: true },
    { id: 9, title: 'Kujenga UI', description: 'Generate Tailwind components from voice commands.', category: 'Code Asst', icon: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/ai-app-icon-2-4cce3273-1775021817088.webp', isPro: false },
    { id: 10, title: 'Kilimo AI', description: 'Agricultural data insights and yield prediction models.', category: 'Data Analysis', icon: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/dev-tool-icon-2-139d2d87-1775021817229.webp', isPro: false },
  ]

  const categories = ['All', 'AI Writing', 'Image Gen', 'Code Asst', 'Data Analysis']

  const filteredApps = apps.filter(app => {
    const matchesSearch = app.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          app.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === 'All' || app.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight">AI App Library</h1>
          <p className="text-gray-400 text-lg">Discover tools tailored for the African tech ecosystem.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search AI apps..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-[#BE0000] transition-all"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat 
                    ? 'bg-[#BE0000] text-white' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredApps.map((app) => (
            <motion.div 
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={app.id} 
              className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#BE0000]/50 hover:bg-white/[0.07] transition-all duration-300"
            >
              <div className="h-48 bg-white/5 relative flex items-center justify-center overflow-hidden">
                <img 
                  src={app.icon} 
                  alt={app.title} 
                  className="w-24 h-24 object-cover rounded-xl group-hover:scale-110 transition-transform duration-500" 
                />
                {app.isPro && (
                  <span className="absolute top-4 right-4 bg-[#BE0000] text-[10px] font-black tracking-widest px-2 py-1 rounded text-white uppercase">
                    PRO
                  </span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A] to-transparent opacity-60" />
              </div>
              <div className="p-6">
                <div className="text-[#BE0000] text-xs font-bold uppercase tracking-wider mb-2">{app.category}</div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">{app.title}</h3>
                <p className="text-sm text-gray-400 mb-6 line-clamp-2 leading-relaxed">{app.description}</p>
                <button className="flex items-center gap-2 text-sm font-bold text-white group-hover:gap-3 transition-all">
                  Explore Tool <ArrowRight className="w-4 h-4 text-[#BE0000]" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredApps.length === 0 && (
        <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
          <p className="text-gray-400">No AI apps found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}

export default AppLibrary