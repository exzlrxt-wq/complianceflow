'use client';
import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import CalculatorCard from '@/components/CalculatorCard';
import ChartPanel from '@/components/ChartPanel';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Demo Section */}
      <section id="demo" className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 headline-gradient">
            Experience the Future of 
            <span> Tax Compliance</span>
          </h2>
          <p className="text-lg text-metallic-300 max-w-4xl mx-auto font-medium leading-relaxed">
            Watch our intelligent platform in action. From instant GST calculations to comprehensive 
            compliance reports, see how we're revolutionizing tax management for businesses of all sizes. 
            No downloads, no setup—just pure innovation at your fingertips.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
          <CalculatorCard />
          <ChartPanel />
        </div>
      </section>

      {/* About Section */}
      <motion.section
        id="about"
        className="max-w-7xl mx-auto px-6 py-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="text-center">
          <h3 className="text-3xl md:text-4xl font-display font-bold mb-6 headline-gradient">
            The Platform That Transforms Compliance
          </h3>
          
          <p className="text-metallic-300 text-lg leading-relaxed max-w-4xl mx-auto mb-12 font-medium">
            Built by tax professionals, for tax professionals. ComplianceFlow isn't just another 
            software—it's your intelligent compliance partner that learns, adapts, and grows with your business. 
            Experience the perfect blend of cutting-edge AI technology and human expertise, designed to eliminate 
            errors, save time, and give you complete confidence in every tax decision.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
                title: "AI-Powered Automation",
                description: "Advanced machine learning algorithms that automatically detect tax patterns, validate transactions, and ensure 99.9% accuracy in GST calculations. Reduce manual work by 90% while eliminating human errors.",
                color: "from-accent-500 to-cyber-500"
              },
              {
                icon: "M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z",
                title: "Real-Time Intelligence",
                description: "Dynamic dashboards with live insights, predictive analytics, and interactive visualizations that transform complex tax data into actionable business intelligence for strategic decision-making.",
                color: "from-cyber-500 to-accent-500"
              },
              {
                icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
                title: "Bank-Grade Security",
                description: "Military-level encryption, multi-factor authentication, and comprehensive audit trails ensure your sensitive financial data is protected with the highest security standards in the industry.",
                color: "from-accent-600 to-cyber-600"
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                className="metallic-surface rounded-3xl p-10 border border-gray-800/20 hover:border-gray-700/30 transition-all duration-500 group hover:shadow-metallic-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                whileHover={{ y: -12, scale: 1.03 }}
              >
                <div className={`w-20 h-20 bg-gradient-to-r ${feature.color} rounded-2xl mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-glow`}>
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                  </svg>
                </div>
                <h4 className="font-display font-bold text-metallic-100 mb-4 text-lg group-hover:text-glow transition-all duration-300">{feature.title}</h4>
                <p className="text-metallic-300 text-base leading-relaxed font-medium group-hover:text-metallic-200 transition-colors duration-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        className="max-w-7xl mx-auto px-6 py-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-display font-bold mb-6 headline-gradient">
            Trusted by 10,000+ Businesses
          </h3>
          <p className="text-lg text-metallic-300 max-w-3xl mx-auto font-medium leading-relaxed">
            From startups to enterprise giants, businesses across India rely on ComplianceFlow 
            to streamline their tax operations and stay audit-ready.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "10,000+", label: "Active Businesses", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
            { number: "₹2.5B+", label: "Tax Processed", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" },
            { number: "99.9%", label: "Accuracy Rate", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
            { number: "15hrs", label: "Saved Weekly", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="metallic-surface rounded-2xl p-8 border border-gray-800/20 hover:border-gray-700/30 transition-all duration-500 group-hover:shadow-metallic-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-cyber-500 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-glow">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-metallic-100 mb-2 group-hover:text-glow transition-all duration-300">
                  {stat.number}
                </div>
                <div className="text-metallic-300 font-medium group-hover:text-metallic-200 transition-colors duration-300 text-sm">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="max-w-7xl mx-auto px-6 py-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="metallic-surface rounded-3xl p-12 text-center border border-gray-800/20 hover:border-gray-700/30 transition-all duration-500 hover:shadow-metallic-xl">
          <h3 className="text-3xl md:text-4xl font-display font-bold mb-6 headline-gradient">
            Ready to Transform Your Tax Compliance?
          </h3>
          <p className="text-lg text-metallic-300 max-w-3xl mx-auto mb-8 font-medium leading-relaxed">
            Join thousands of businesses who've already revolutionized their tax operations. 
            Start your free trial today and experience the future of compliance management.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <motion.button
              className="bg-gradient-to-r from-accent-600 to-cyber-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-glow-lg transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 metallic-button text-base"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              Start Free Trial
            </motion.button>
            <motion.button
              className="chrome-surface text-metallic-100 px-8 py-3 rounded-xl font-semibold border border-chrome-600/40 hover:border-chrome-500/60 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 text-base"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Schedule Demo
            </motion.button>
          </div>
        </div>
      </motion.section>
    </>
  );
}