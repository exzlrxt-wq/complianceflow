'use client';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="min-h-screen px-6 py-20">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4 headline-gradient">
            About ComplianceFlow
          </h1>
          <p className="text-base text-white/80 max-w-3xl mx-auto">
            We're revolutionizing compliance management with beautiful, intuitive tools 
            that make regulatory requirements effortless to navigate and maintain.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10">
            <h2 className="text-xl font-semibold mb-3 headline-gradient">Our Mission</h2>
            <p className="text-white/80 text-base leading-relaxed">
              To bring clarity, efficiency, and confidence to compliance management. We believe 
              that staying compliant shouldn't be a burden—it should be seamless, transparent, 
              and actually helpful for your business growth. Through intelligent automation and 
              beautiful design, we're making compliance a competitive advantage.
            </p>
          </div>
        </motion.section>

        {/* Values Grid */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold text-center mb-6 headline-gradient">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-xl mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-white mb-2 text-sm">Simplicity</h3>
              <p className="text-white/70 text-xs">
                Complex regulations made simple through intuitive design and clear workflows.
              </p>
            </motion.div>

            <motion.div
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-semibold text-white mb-2 text-sm">Security</h3>
              <p className="text-white/70 text-xs">
                Enterprise-grade security ensuring your sensitive compliance data is always protected.
              </p>
            </motion.div>

            <motion.div
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-xl mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="font-semibold text-white mb-2 text-sm">Innovation</h3>
              <p className="text-white/70 text-xs">
                Constantly evolving with the latest technology to stay ahead of compliance challenges.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-xl font-semibold text-center mb-6 headline-gradient">Built by Experts</h2>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10 text-center">
            <p className="text-white/80 text-base leading-relaxed mb-4">
              Our team combines deep expertise in regulatory compliance, financial technology, 
              and user experience design. We've worked with enterprises across industries to 
              understand the real challenges of compliance management.
            </p>
            <div className="grid md:grid-cols-3 gap-4 text-xs">
              <div>
                <div className="text-lg font-bold text-green-400 mb-1">10+</div>
                <div className="text-white/70">Years Experience</div>
              </div>
              <div>
                <div className="text-lg font-bold text-blue-400 mb-1">500+</div>
                <div className="text-white/70">Companies Helped</div>
              </div>
              <div>
                <div className="text-lg font-bold text-purple-400 mb-1">99.9%</div>
                <div className="text-white/70">Uptime Guarantee</div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md rounded-2xl p-8 border border-white/10">
            <h2 className="text-xl font-semibold mb-3 headline-gradient">Ready to Transform Your Compliance?</h2>
            <p className="text-white/80 mb-4">
              Join hundreds of companies already using ComplianceFlow to streamline their regulatory processes.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 text-sm">
                Start Free Trial
              </button>
              <button className="bg-white/10 backdrop-blur-md text-white px-6 py-2 rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300 text-sm">
                Schedule Demo
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
