import React from 'react'
import { ShieldCheck } from 'lucide-react'

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0D1B2A] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-[#BE0000] rounded-xl flex items-center justify-center shadow-lg shadow-[#BE0000]/20">
            <ShieldCheck className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Privacy Policy</h1>
        </div>

        <div className="prose prose-invert max-w-none space-y-8 text-gray-300">
          <section className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm transition-all hover:border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-[#BE0000]">1.</span> Information Collection
            </h2>
            <p className="leading-relaxed">
              At Akili Forge, we are committed to protecting your privacy. We collect information that you provide directly to us when you create an account, use our services, or communicate with us. This may include your name, email address, LinkedIn profile information, and any other information you choose to provide.
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm transition-all hover:border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-[#BE0000]">2.</span> Use of Information
            </h2>
            <p className="leading-relaxed">
              We use the information we collect to provide, maintain, and improve our services, including personalization of your experience, processing your transactions, and providing support. We also use this information to communicate with you about products, services, and events offered by Akili Forge.
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm transition-all hover:border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-[#BE0000]">3.</span> Data Sharing
            </h2>
            <p className="leading-relaxed">
              We do not share your personal information with third parties except as described in this policy. We may share information with service providers who perform services on our behalf, or when required by law or to protect our rights.
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm transition-all hover:border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-[#BE0000]">4.</span> Security
            </h2>
            <p className="leading-relaxed">
              We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction. However, no internet transmission is ever completely secure or error-free.
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm transition-all hover:border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-[#BE0000]">5.</span> Contact Us
            </h2>
            <p className="leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at support@akiliforge.com.
            </p>
          </section>

          <div className="pt-8 text-sm text-gray-500 italic">
            Last updated: May 22, 2024
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy