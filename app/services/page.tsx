'use client';
import { motion } from 'framer-motion';

const services = [
  {
    title: "GST Compliance Automation",
    description: "Automated GST calculations, filing, and reconciliation with real-time validation",
    features: ["Real-time GST calculations", "Automated filing", "GSTIN validation", "Reconciliation reports"],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    title: "Vendor Risk Management",
    description: "Comprehensive vendor assessment and risk scoring with automated monitoring",
    features: ["Risk scoring algorithms", "Vendor verification", "Compliance tracking", "Alert systems"],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  },
  {
    title: "Audit Trail Management",
    description: "Complete audit trails with automated documentation and compliance reporting",
    features: ["Automated documentation", "Compliance reports", "Audit preparation", "Historical tracking"],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  },
  {
    title: "Workflow Automation",
    description: "Custom workflow automation for complex compliance processes and approvals",
    features: ["Custom workflows", "Approval chains", "Integration APIs", "Process optimization"],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    )
  },
  {
    title: "Analytics & Insights",
    description: "Advanced analytics and AI-powered insights for proactive compliance management",
    features: ["Real-time dashboards", "Predictive analytics", "Custom reports", "AI recommendations"],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  },
  {
    title: "API Integration Hub",
    description: "Seamless integration with existing systems and third-party compliance tools",
    features: ["REST APIs", "Webhook support", "Custom integrations", "Data synchronization"],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  }
];

export default function ServicesPage() {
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
            Our Services
          </h1>
          <p className="text-base text-white/80 max-w-3xl mx-auto">
            Comprehensive compliance solutions designed to automate, streamline, and secure 
            your regulatory processes with enterprise-grade reliability.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid lg:grid-cols-2 gap-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10 group"
              whileHover={{ y: -5, scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring", 
                stiffness: 300, 
                damping: 25 
              }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                  <p className="text-white/80 text-xs leading-relaxed">{service.description}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs">
                    <div className="w-1.5 h-1.5 bg-gradient-to-r from-green-400 to-blue-400 rounded-full"></div>
                    <span className="text-white/70">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Process Section */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold text-center mb-8 headline-gradient">How We Work</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Assessment", desc: "Analyze your current compliance needs" },
              { step: "02", title: "Design", desc: "Create custom workflows and processes" },
              { step: "03", title: "Implementation", desc: "Deploy and integrate with your systems" },
              { step: "04", title: "Optimization", desc: "Monitor, improve, and scale continuously" }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-xl flex items-center justify-center text-white font-bold text-sm mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                  {item.step}
                </div>
                <h3 className="font-semibold text-white mb-2 text-sm">{item.title}</h3>
                <p className="text-white/70 text-xs">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Features Highlight */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md rounded-2xl p-8 border border-white/10">
            <h2 className="text-xl font-semibold text-center mb-6 headline-gradient">Why Choose ComplianceFlow</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400 mb-2">99.9%</div>
                <div className="text-white font-medium mb-1 text-sm">Uptime</div>
                <div className="text-white/70 text-xs">Enterprise-grade reliability</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400 mb-2">24/7</div>
                <div className="text-white font-medium mb-1 text-sm">Support</div>
                <div className="text-white/70 text-xs">Round-the-clock assistance</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400 mb-2">SOC 2</div>
                <div className="text-white font-medium mb-1 text-sm">Compliant</div>
                <div className="text-white/70 text-xs">Bank-level security</div>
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
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10">
            <h2 className="text-xl font-semibold mb-3 headline-gradient">Ready to Get Started?</h2>
            <p className="text-white/80 mb-4 max-w-2xl mx-auto">
              Let's discuss how ComplianceFlow can transform your compliance processes. 
              Schedule a personalized demo or start with our free trial.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 text-sm">
                Schedule Demo
              </button>
              <button className="bg-white/10 backdrop-blur-md text-white px-6 py-2 rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300 text-sm">
                Start Free Trial
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
