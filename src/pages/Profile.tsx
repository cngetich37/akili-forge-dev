import React, { useState } from 'react'
import { User, Settings, Shield, Bell, CreditCard, Github, Globe, MapPin, Mail, ExternalLink, Rocket, LogOut, Camera, Linkedin } from 'lucide-react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'

const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('General')

  const user = {
    name: 'Collins Ngetich',
    email: 'collins@akiliforge.dev',
    role: 'Senior Software Engineer',
    bio: 'Building the future of African tech with React, Go, and AI. Passionate about community mentorship.',
    github: 'github.com/collins_dev',
    linkedin: 'linkedin.com/in/cngetich',
    location: 'Nairobi, Kenya',
    plan: 'Professional',
    avatar: 'https://media.licdn.com/dms/image/v2/D4D03AQEq4QjmEBMfkg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1732633581561?e=1776902400&v=beta&t=xal5qpCyyF1XDgAndCL49dfNH38SNzNkk5J6MeqwKSQ'
  }

  const handleSave = () => {
    toast.success('Profile updated successfully!')
  }

  const tabs = [
    { label: 'General', icon: User },
    { label: 'Security', icon: Shield },
    { label: 'Notifications', icon: Bell },
    { label: 'Billing', icon: CreditCard },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-10">
        <h1 className="text-3xl font-black mb-2">Account Settings</h1>
        <p className="text-gray-400">Manage your profile and application preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-1">
          <div className="space-y-1">
            {tabs.map((tab) => (
              <button 
                key={tab.label}
                onClick={() => setActiveTab(tab.label)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                  activeTab === tab.label 
                    ? 'bg-[#BE0000] text-white shadow-lg shadow-[#BE0000]/20' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
          
          <div className="mt-10 pt-10 border-t border-white/5">
            <button className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-500/10 w-full rounded-2xl transition-colors">
              <LogOut className="w-4 h-4" />
              Log Out
            </button>
          </div>
        </aside>

        {/* Profile Content Area */}
        <div className="lg:col-span-3 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden"
          >
            {/* Header / Cover Area */}
            <div className="h-32 bg-gradient-to-r from-[#BE0000] to-[#0D1B2A]" />
            <div className="px-8 pb-8">
              <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-12 mb-8">
                <div className="relative">
                  <img 
                    src={user.avatar} 
                    alt="Collins Ngetich Profile Picture" 
                    className="w-32 h-32 rounded-[2rem] object-cover border-4 border-[#0D1B2A] shadow-xl"
                  />
                  <button className="absolute bottom-2 right-2 p-2 bg-[#BE0000] rounded-xl hover:scale-110 transition-transform">
                    <Camera className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="flex-grow mb-2">
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-black">{user.name}</h2>
                    <span className="bg-[#BE0000] text-white text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">
                      {user.plan}
                    </span>
                  </div>
                  <p className="text-gray-400">{user.role}</p>
                </div>
                <div className="flex gap-2 mb-2">
                  <a href={`https://${user.linkedin}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <button className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
                    <Github className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
                    <Globe className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                    <input 
                      type="text" 
                      defaultValue={user.name} 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-[#BE0000]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
                    <input 
                      type="email" 
                      defaultValue={user.email} 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-[#BE0000]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input 
                        type="text" 
                        defaultValue={user.location} 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-5 py-3 focus:outline-none focus:ring-2 focus:ring-[#BE0000]"
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Bio</label>
                    <textarea 
                      rows={5} 
                      defaultValue={user.bio} 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-[#BE0000] resize-none"
                    />
                  </div>
                  <div className="flex items-center gap-4 pt-2">
                    <button 
                      onClick={handleSave}
                      className="bg-[#BE0000] text-white px-8 py-3 rounded-2xl font-black hover:bg-[#a00000] transition-all"
                    >
                      Save Changes
                    </button>
                    <button className="text-gray-400 font-bold hover:text-white transition-colors">Cancel</button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Secondary Settings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#BE0000]" />
                Notifications
              </h3>
              <div className="space-y-4">
                {[ 
                  { label: 'New Job Alerts', desc: 'When jobs match your skills' },
                  { label: 'Weekly Reports', desc: 'AI app usage & dev activity' },
                  { label: 'Direct Messages', desc: 'From recruiters & collaborators' }
                ].map((item, i) => (
                  <label key={i} className="flex items-center justify-between cursor-pointer group">
                    <div>
                      <p className="text-sm font-bold">{item.label}</p>
                      <p className="text-[10px] text-gray-500">{item.desc}</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded-lg border-white/10 bg-white/5 text-[#BE0000] focus:ring-0" />
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#BE0000]" />
                Account Security
              </h3>
              <div className="space-y-4">
                <button className="w-full text-left p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold">Change Password</p>
                    <p className="text-[10px] text-gray-500">Update your account password</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-500" />
                </button>
                <button className="w-full text-left p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold">Two-Factor Auth</p>
                    <p className="text-[10px] text-gray-500">Enable 2FA for extra security</p>
                  </div>
                  <div className="bg-green-500/10 text-green-500 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest">Enabled</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile