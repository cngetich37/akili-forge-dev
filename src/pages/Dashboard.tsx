import React from 'react'
import { LayoutDashboard, Activity, Terminal, Briefcase, Zap, Star, TrendingUp, Lightbulb, ExternalLink, Calendar, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Active Projects', value: '12', icon: Terminal, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Job Applications', value: '5', icon: Briefcase, color: 'text-[#BE0000]', bg: 'bg-[#BE0000]/10' },
    { label: 'API Usage', value: '85%', icon: Activity, color: 'text-green-500', bg: 'bg-green-500/10' },
  ]

  const activity = [
    { id: 1, action: 'Applied to Senior React Dev at TechNova', time: '2 hours ago', type: 'job' },
    { id: 2, action: 'Explored Akili Writer AI', time: '5 hours ago', type: 'app' },
    { id: 3, action: 'Updated Github profile link', time: 'Yesterday', type: 'profile' },
    { id: 4, action: 'Subscribed to Pro Plan', time: '2 days ago', type: 'billing' },
  ]

  const featuredApps = [
    { name: 'Sura Gen', icon: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/ai-app-icon-2-4cce3273-1775021817088.webp', category: 'Creative' },
    { name: 'Code Mtaani', icon: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/dev-tool-icon-1-0e088050-1775021816147.webp', category: 'Developer' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Karibu tena, Dev!</h1>
          <p className="text-gray-400">Here's what's happening in your digital forge today.</p>
        </div>
        <div className="flex gap-3">
          <Link 
            to="/schedule"
            className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/10 transition-colors flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Schedule
          </Link>
          <Link 
            to="/new-project"
            className="bg-[#BE0000] text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-[#a00000] transition-colors flex items-center gap-2 shadow-lg shadow-[#BE0000]/20"
          >
            <Zap className="w-4 h-4" />
            New Project
          </Link>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-white/20 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 bg-white/5 px-2 py-1 rounded">Live</span>
            </div>
            <div className="text-4xl font-black mb-1">{stat.value}</div>
            <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
            <div className="mt-4 flex items-center gap-1 text-[10px] text-green-500 font-bold uppercase">
              <TrendingUp className="w-3 h-3" />
              +12% this week
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-gradient-to-br from-[#BE0000]/20 to-[#0D1B2A] border border-[#BE0000]/20 rounded-3xl p-8 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-[#BE0000] font-bold text-xs uppercase tracking-[0.2em] mb-4">
                <Lightbulb className="w-4 h-4" />
                Daily Dev Tip
              </div>
              <h2 className="text-2xl font-bold mb-4">Optimize your React 19 apps with Server Actions.</h2>
              <p className="text-gray-300 leading-relaxed mb-6 max-w-lg">
                Leverage the new 'useActionState' hook for cleaner form handling and optimistic UI updates without extra libraries.
              </p>
              <button className="bg-white text-black px-5 py-2 rounded-xl text-sm font-bold hover:bg-gray-200 transition-colors">
                Read Article
              </button>
            </div>
            <div className="absolute -right-10 -bottom-10 opacity-10">
              <Terminal className="w-64 h-64" />
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#BE0000]" />
                Recent Activity
              </h3>
              <button className="text-xs text-gray-400 hover:text-white">View All</button>
            </div>
            <div className="space-y-4">
              {activity.map((item) => (
                <div key={item.id} className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors group">
                  <div className={`w-2 h-2 rounded-full mt-2 ${item.type === 'job' ? 'bg-blue-500' : 'bg-[#BE0000]'}`} />
                  <div className="flex-grow">
                    <p className="text-sm font-medium group-hover:text-white transition-colors">{item.action}</p>
                    <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tight">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            <div className="p-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-500">
                <Star className="w-4 h-4 fill-amber-500" />
                Build of the Week
              </div>
            </div>
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/788a9fea-6cdd-49fa-a3f0-0e4c9016f8ff/build-of-the-week-fc8348ac-1775021817704.webp" 
              alt="Build of the Week"
              className="w-full h-40 object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="p-6">
              <h4 className="font-bold text-lg mb-2">Nairobi Dash AI</h4>
              <p className="text-xs text-gray-400 mb-4">A real-time traffic prediction model using satellite data from Kenya's capital.</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-500 uppercase">By @ken_dev</span>
                <button className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-4 text-gray-500">Quick Links</h3>
            <div className="grid grid-cols-2 gap-3">
              <Link to="/jobs" className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-[#BE0000]/10 hover:border-[#BE0000]/30 transition-all">
                <Briefcase className="w-5 h-5 text-[#BE0000]" />
                <span className="text-xs font-bold">Jobs</span>
              </Link>
              <Link to="/app-library" className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-[#BE0000]/10 hover:border-[#BE0000]/30 transition-all">
                <LayoutDashboard className="w-5 h-5 text-[#BE0000]" />
                <span className="text-xs font-bold">Apps</span>
              </Link>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
             <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-4 text-gray-500">Featured Apps</h3>
             <div className="space-y-4">
                {featuredApps.map((app, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <img src={app.icon} className="w-10 h-10 rounded-lg object-cover" alt="" />
                    <div>
                      <div className="text-sm font-bold">{app.name}</div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-tight">{app.category}</div>
                    </div>
                    <button className="ml-auto p-2 bg-white/5 rounded-full hover:bg-white/10">
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard