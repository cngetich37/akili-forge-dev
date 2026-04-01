import React from 'react'
import { FileText } from 'lucide-react'

const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0D1B2A] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-[#BE0000] rounded-xl flex items-center justify-center shadow-lg shadow-[#BE0000]/20">
            <FileText className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Terms of Service</h1>
        </div>

        <div className="prose prose-invert max-w-none space-y-8 text-gray-300">
          <section className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm transition-all hover:border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-[#BE0000]">1.</span> Acceptance of Terms
            </h2>
            <p className="leading-relaxed">
              By accessing or using Akili Forge, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm transition-all hover:border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-[#BE0000]">2.</span> Use License
            </h2>
            <p className="leading-relaxed">
              Permission is granted to temporarily download one copy of the materials (information or software) on Akili Forge's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm transition-all hover:border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-[#BE0000]">3.</span> Disclaimer
            </h2>
            <p className="leading-relaxed">
              The materials on Akili Forge's website are provided on an 'as is' basis. Akili Forge makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm transition-all hover:border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-[#BE0000]">4.</span> Limitations
            </h2>
            <p className="leading-relaxed">
              In no event shall Akili Forge or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Akili Forge's website.
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm transition-all hover:border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-[#BE0000]">5.</span> Governing Law
            </h2>
            <p className="leading-relaxed">
              These terms and conditions are governed by and construed in accordance with the laws of Kenya and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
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

export default TermsOfService