import React from 'react'
import { Hero } from '../components/Hero'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Briefcase, Code, Rocket } from 'lucide-react'

const LandingPage: React.FC = () => {
  const features = [
    {
      title: "App Library",
      description: "Access a curated collection of APIs and tools tailored for African markets.",
      link: "/app-library",
      icon: Rocket,
      color: "bg-blue-500"
    },
    {
      title: "Dev Directory",
      description: "Discover tools and resources to speed up your development workflow.",
      link: "/dev-tools",
      icon: Code,
      color: "bg-purple-500"
    },
    {
      title: "Jobs Board",
      description: "Find remote and local opportunities from top-tier tech companies.",
      link: "/jobs",
      icon: Briefcase,
      color: "bg-green-500"
    }
  ]

  return (
    <div className="flex flex-col gap-20 bg-[#0D1B2A] text-white">
      <Hero />
      
      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Empowering African Developers</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Akili Forge is the premier platform for tech talent across the continent, 
            providing the tools and opportunities needed to succeed in the global digital economy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Link 
              key={feature.title}
              to={feature.link}
              className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-[#BE0000]/50 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <feature.icon size={80} />
              </div>
              <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-6`}>
                <feature.icon className="text-white w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-[#BE0000] transition-colors">{feature.title}</h3>
              <p className="text-gray-400 mb-6 line-clamp-2">
                {feature.description}
              </p>
              <div className="flex items-center text-sm font-semibold text-[#BE0000]">
                Explore <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#BE0000] to-[#800000] p-8 md:p-16 text-center">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10"><Sparkles size={40} /></div>
            <div className="absolute bottom-10 right-10"><Sparkles size={60} /></div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Ready to scale your career?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
            Join thousands of African developers already building the future with Akili Forge.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/pricing"
              className="w-full sm:w-auto px-8 py-4 bg-white text-[#BE0000] rounded-xl font-bold hover:bg-gray-100 transition-all shadow-xl"
            >
              Nenda Pro na M-PESA
            </Link>
            <Link 
              to="/dashboard"
              className="w-full sm:w-auto px-8 py-4 bg-[#0D1B2A] text-white rounded-xl font-bold hover:bg-black transition-all"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage