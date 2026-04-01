import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react'
import { toast } from 'sonner'

export const Hero: React.FC = () => {
  const handleNotify = () => {
    toast.success('Welcome to Akili Forge! Exploring the future...')
  }

  return (
    <div className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/hero-background-32069277-1775020676493.webp")' }}
      >
        <div className="absolute inset-0 bg-[#0D1B2A]/90 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0D1B2A]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#BE0000] text-sm font-medium mb-8"
          >
            <Sparkles className="w-4 h-4" />
            <span>Redefining African Innovation</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight"
          >
            Forging the <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#BE0000]">Future</span> <br /> 
            of Tech in Africa
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Connect with AI-driven mentorship, discover global tech opportunities, and build scalable solutions with Akili Forge. Your gateway to the global digital economy starts here.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button 
              onClick={handleNotify}
              className="w-full sm:w-auto px-8 py-4 bg-[#BE0000] text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#a00000] transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-[#BE0000]/20"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white border border-white/10 rounded-xl font-bold hover:bg-white/10 transition-all">
              Learn More
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8 items-center justify-center opacity-60"
          >
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#BE0000]" />
              <span className="text-sm font-medium">Secure Payments</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Zap className="w-6 h-6 text-[#BE0000]" />
              <span className="text-sm font-medium">AI Powered</span>
            </div>
            <div className="hidden md:flex flex-col items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#BE0000]" />
              <span className="text-sm font-medium">Global Scale</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}