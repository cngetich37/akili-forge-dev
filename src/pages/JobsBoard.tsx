import React from 'react'
import { Briefcase, MapPin, DollarSign, Clock, Search, Filter, Rocket, Bookmark, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

const JobsBoard: React.FC = () => {
  const jobs = [
    { id: 1, title: 'Senior Frontend Engineer', company: 'TechNova Kenya', location: 'Nairobi (Remote)', salary: '$4,000 - $6,000', type: 'Full-time', logo: 'TK', trending: true },
    { id: 2, title: 'Fullstack Developer', company: 'Lagos Systems', location: 'Lagos', salary: '$3,500 - $5,000', type: 'Contract', logo: 'LS', trending: false },
    { id: 3, title: 'AI Research Scientist', company: 'Akili Forge', location: 'Remote', salary: '$8,000 - $12,000', type: 'Full-time', logo: 'AF', trending: true },
    { id: 4, title: 'Mobile Developer (Flutter)', company: 'Zanzibar Tech', location: 'Zanzibar', salary: '$2,500 - $4,000', type: 'Full-time', logo: 'ZT', trending: false },
    { id: 5, title: 'DevOps Lead', company: 'Safaricom PLC', location: 'Nairobi', salary: 'Competitive', type: 'Permanent', logo: 'SC', trending: true },
    { id: 6, title: 'UI/UX Designer', company: 'Design Mind', location: 'Remote', salary: '$2,000 - $3,500', type: 'Part-time', logo: 'DM', trending: false },
  ]

  const handleApply = (jobTitle: string) => {
    toast.success(`Application submitted for ${jobTitle}!`, {
      description: 'The recruiter will be in touch shortly.'
    })
  }

  const handlePostJob = () => {
    toast.error('Only PRO users can post jobs.', {
      description: 'Upgrade your plan to start recruiting African talent.'
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 text-[#BE0000] font-bold text-xs uppercase tracking-[0.2em] mb-3">
            <Rocket className="w-4 h-4" />
            Hiring Now
          </div>
          <h1 className="text-4xl font-black mb-2">African Dev Jobs</h1>
          <p className="text-gray-400 text-lg">Your next global opportunity starts in Africa.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handlePostJob}
            className="bg-[#BE0000] text-white px-8 py-3 rounded-2xl font-black hover:bg-[#a00000] transition-all shadow-xl shadow-[#BE0000]/20"
          >
            Post a Job
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-1 space-y-8">
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <h3 className="font-bold mb-6 flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#BE0000]" />
              Filters
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-3">Job Type</label>
                <div className="space-y-2">
                  {['Full-time', 'Contract', 'Remote', 'Part-time'].map(type => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 text-[#BE0000] focus:ring-offset-0 focus:ring-[#BE0000]" />
                      <span className="text-sm text-gray-400 group-hover:text-white transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-3">Location</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#BE0000]">
                  <option>All Locations</option>
                  <option>Kenya</option>
                  <option>Nigeria</option>
                  <option>Remote</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-[#BE0000]/5 border border-[#BE0000]/10 p-6 rounded-3xl">
            <h3 className="font-bold text-[#BE0000] mb-2">Job Alerts</h3>
            <p className="text-xs text-gray-400 mb-4">Get notified about new jobs matching your profile.</p>
            <button className="w-full bg-white text-black py-2 rounded-xl text-xs font-bold hover:bg-gray-100 transition-colors">Enable Alerts</button>
          </div>
        </aside>

        {/* Main Job List */}
        <div className="lg:col-span-3 space-y-4">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search for companies, roles, or skills..." 
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-[#BE0000] transition-all"
            />
          </div>

          {jobs.map((job, i) => (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              key={job.id} 
              className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-white/[0.08] hover:border-white/20 transition-all group"
            >
              <div className="flex gap-5">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center font-black text-[#BE0000] text-xl group-hover:scale-110 transition-transform duration-500">
                  {job.logo}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-xl">{job.title}</h3>
                    {job.trending && <span className="bg-[#BE0000]/20 text-[#BE0000] text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-tight">Hot</span>}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <span className="font-semibold">{job.company}</span>
                    <span className="text-gray-600">\u2022</span>
                    <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500" /> Verified</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm text-gray-400 min-w-max">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Location</span>
                  <div className="flex items-center gap-1 text-white font-medium"><MapPin className="w-3 h-3 text-[#BE0000]" /> {job.location}</div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Salary Range</span>
                  <div className="flex items-center gap-1 text-white font-medium"><DollarSign className="w-3 h-3 text-green-500" /> {job.salary}</div>
                </div>
                <div className="hidden md:flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Work Type</span>
                  <div className="flex items-center gap-1 text-white font-medium"><Clock className="w-3 h-3 text-blue-500" /> {job.type}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="p-3 border border-white/10 rounded-xl hover:bg-white/10 transition-colors text-gray-400">
                  <Bookmark className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleApply(job.title)}
                  className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors whitespace-nowrap"
                >
                  Apply Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default JobsBoard