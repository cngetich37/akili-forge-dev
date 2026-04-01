import React from 'react'
import { Check, Rocket, Zap, Users, Star, Smartphone, ShieldCheck, CreditCard } from 'lucide-react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'

const Pricing: React.FC = () => {
  const plans = [
    { 
      name: 'Innovator', 
      price: 'Free', 
      description: 'Perfect for exploring the ecosystem.',
      features: ['Basic AI App Library Access', 'Daily Dev Tips', 'Job Board View', 'Community Discord Access', 'Limited API Credits'],
      cta: 'Start Building',
      highlighted: false
    },
    { 
      name: 'Professional', 
      price: 'KSh 2,500', 
      description: 'For serious African builders.',
      features: ['Full AI App Library Access', '7-Day Free Trial included', 'Early Access to Dev Tools', 'Post 2 Jobs/Month', 'Priority AI Support', 'Unlimited Job Applications'],
      cta: 'Pay with M-PESA',
      highlighted: true,
      badge: 'Most Popular',
      trial: '7-Day Free Trial'
    },
    { 
      name: 'Team', 
      price: 'Custom', 
      description: 'Scale your engineering team.',
      features: ['Team Workspaces', 'Bulk Job Posting', 'Custom SDK Integration', 'API Dedicated Nodes', 'Technical Account Manager', 'SLA Guarantees'],
      cta: 'Contact Sales',
      highlighted: false
    },
  ]

  const handleMpesaPay = () => {
    toast.info('Initiating M-PESA STK Push...', {
      description: 'Check your phone to complete the payment for Akili Forge Pro.'
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 bg-[#BE0000]/10 text-[#BE0000] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6"
        >
          <Star className="w-4 h-4 fill-[#BE0000]" />
          Invest in your future
        </motion.div>
        <h1 className="text-5xl font-black mb-6 tracking-tight">Simple, Transparent Pricing</h1>
        <p className="text-gray-400 text-xl max-w-2xl mx-auto">Choose the plan that's right for your career growth. No hidden fees, cancel anytime.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className={`relative p-8 rounded-[2.5rem] flex flex-col ${plan.highlighted ? 'bg-[#BE0000] text-white shadow-2xl shadow-[#BE0000]/20 border-0 scale-105 z-10' : 'bg-white/5 border border-white/10 text-white'}`}
          >
            {plan.badge && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-[#BE0000] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                {plan.badge}
              </div>
            )}
            
            <div className="mb-8">
              <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
              <p className={`text-sm ${plan.highlighted ? 'text-white/80' : 'text-gray-400'}`}>{plan.description}</p>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black">{plan.price}</span>
                {plan.price !== 'Custom' && <span className="text-sm opacity-70">/month</span>}
              </div>
              {plan.trial && (
                <div className="mt-2 text-xs font-bold bg-white/20 inline-block px-3 py-1 rounded-full">
                  {plan.trial}
                </div>
              )}
            </div>

            <div className="space-y-5 mb-10 flex-grow">
              {plan.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className={`mt-1 p-0.5 rounded-full ${plan.highlighted ? 'bg-white text-[#BE0000]' : 'bg-[#BE0000] text-white'}`}>
                    <Check className="w-3 h-3" strokeWidth={4} />
                  </div>
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={plan.name === 'Professional' ? handleMpesaPay : undefined}
              className={`w-full py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2 ${plan.highlighted ? 'bg-white text-[#BE0000] hover:bg-gray-100' : 'bg-[#BE0000] text-white hover:bg-[#a00000]'}`}
            >
              {plan.name === 'Professional' && <Smartphone className="w-5 h-5" />}
              {plan.cta}
            </button>
          </motion.div>
        ))}
      </div>

      {/* Security Info */}
      <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-white/10 pt-16">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-[#BE0000]" />
          </div>
          <div>
            <h4 className="font-bold text-sm">Secure Payments</h4>
            <p className="text-xs text-gray-400">End-to-end encrypted MPESA & Card processing.</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
            <Zap className="w-6 h-6 text-[#BE0000]" />
          </div>
          <div>
            <h4 className="font-bold text-sm">Instant Activation</h4>
            <p className="text-xs text-gray-400">Access Pro features immediately after payment.</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
            <Users className="w-6 h-6 text-[#BE0000]" />
          </div>
          <div>
            <h4 className="font-bold text-sm">24/7 Local Support</h4>
            <p className="text-xs text-gray-400">Our team is based in Nairobi, ready to help.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pricing