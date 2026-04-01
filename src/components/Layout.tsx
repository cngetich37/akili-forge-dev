import React from 'react'
import { Menu, X, Rocket, User, LayoutDashboard, Briefcase, Box, Code, CreditCard, Calendar, Zap } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

interface LayoutProps {
  children: React.ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: '/', icon: Rocket },
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Schedule', href: '/schedule', icon: Calendar },
    { name: 'App Library', href: '/app-library', icon: Box },
    { name: 'Dev Tools', href: '/dev-tools', icon: Code },
    { name: 'Jobs', href: '/jobs', icon: Briefcase },
  ]

  const userAvatar = 'https://media.licdn.com/dms/image/v2/D4D03AQEq4QjmEBMfkg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1732633581561?e=1776902400&v=beta&t=xal5qpCyyF1XDgAndCL49dfNH38SNzNkk5J6MeqwKSQ'

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#0D1B2A] text-white">
      <nav className="fixed w-full z-50 bg-[#0D1B2A]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-[#BE0000] rounded-lg flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">AKILI<span className="text-[#BE0000]">FORGE</span></span>
            </Link>
            
            <div className="hidden lg:block">
              <div className="ml-10 flex items-baseline space-x-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive(item.href)
                        ? 'text-white bg-white/10'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <Link
                to="/new-project"
                className="bg-[#BE0000] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#a00000] transition-colors shadow-lg shadow-[#BE0000]/20 flex items-center gap-2"
              >
                <Zap className="w-4 h-4" />
                New Project
              </Link>
              <Link
                to="/profile"
                className="transition-colors rounded-full hover:bg-white/5 overflow-hidden border border-white/10 ml-2"
              >
                <img 
                  src={userAvatar} 
                  alt="Profile" 
                  className="w-8 h-8 object-cover"
                />
              </Link>
            </div>

            <div className="lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-[#0D1B2A] border-b border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-base font-medium ${
                    isActive(item.href)
                      ? 'text-white bg-white/10'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Link>
              ))}
              <Link
                to="/new-project"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
              >
                <Zap className="w-5 h-5" />
                New Project
              </Link>
              <Link
                to="/profile"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
              >
                <div className="w-5 h-5 rounded-full overflow-hidden border border-white/10">
                   <img src={userAvatar} alt="" className="w-full h-full object-cover" />
                </div>
                Profile
              </Link>
              <div className="px-3 py-2">
                <Link
                  to="/pricing"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center bg-[#BE0000] text-white px-3 py-2 rounded-md text-base font-medium shadow-lg shadow-[#BE0000]/20"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow pt-16">
        {children}
      </main>

      <footer className="bg-[#0D1B2A] border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-[#BE0000] rounded flex items-center justify-center">
                  <Rocket className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold uppercase tracking-tight">AKILI<span className="text-[#BE0000]">FORGE</span></span>
              </div>
              <p className="text-gray-400 max-w-xs text-sm">
                Empowering the next generation of African innovators with cutting-edge AI and global job opportunities.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Product</h3>
              <ul className="space-y-2">
                <li><Link to="/dashboard" className="text-gray-400 hover:text-white text-sm transition-colors">Dashboard</Link></li>
                <li><Link to="/new-project" className="text-gray-400 hover:text-white text-sm transition-colors">New Project</Link></li>
                <li><Link to="/schedule" className="text-gray-400 hover:text-white text-sm transition-colors">Schedule</Link></li>
                <li><Link to="/jobs" className="text-gray-400 hover:text-white text-sm transition-colors">Job Board</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h3>
              <ul className="space-y-2">
                <li><Link to="/pricing" className="text-gray-400 hover:text-white text-sm transition-colors">Pricing</Link></li>
                <li><Link to="/privacy-policy" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms-of-service" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Akili Forge. Built with passion in Kenya.
          </div>
        </div>
      </footer>
    </div>
  )
}