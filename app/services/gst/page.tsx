'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calculator, Shield, TrendingUp, Clock, CheckCircle } from 'lucide-react';

export default function GSTServicesPage() {
  const features = [
    {
      icon: Calculator,
      title: 'Automated GST Calculations',
      description: 'Real-time GST calculations with support for all tax rates and scenarios',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'Compliance Monitoring',
      description: 'Continuous monitoring and alerts for compliance requirements',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: TrendingUp,
      title: 'Tax Analytics',
      description: 'Advanced analytics and insights for better tax planning',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Clock,
      title: 'Real-time Processing',
      description: 'Instant processing and validation of GST transactions',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const benefits = [
    'Reduce manual errors by 99%',
    'Save 10+ hours per week',
    'Ensure 100% compliance',
    'Real-time audit trails',
    'Automated reporting',
    'Expert support included'
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              GST Compliance
            </span>
            <br />
            <span className="text-white">Made Simple</span>
          </motion.h1>
          
          <motion.p
            className="text-xl text-white/80 max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Automate your GST workflows with intelligent calculations, real-time validation, 
            and comprehensive compliance management designed for modern businesses.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Link
              href="/signup"
              className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Start Free Trial
            </Link>
            <Link
              href="/#demo"
              className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              View Demo
            </Link>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="glassmorphism-strong rounded-xl p-8 border-2 border-white/20 hover:border-white/30 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-white/70 text-lg">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <motion.div
          className="glassmorphism-strong rounded-2xl p-8 md:p-12 border-2 border-white/20 mb-16"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Why Choose Our GST Solution?
              </h2>
              <p className="text-white/70 text-lg mb-8">
                Transform your compliance workflow with intelligent automation that saves time, 
                reduces errors, and ensures you never miss a deadline.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={benefit}
                    className="flex items-center gap-3 text-white"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                    <span className="text-lg">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <motion.div
                className="glassmorphism rounded-xl p-8 border border-white/20"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-400 mb-2">99.9%</div>
                  <div className="text-white/70 mb-6">Accuracy Rate</div>
                  
                  <div className="text-3xl font-bold text-blue-400 mb-2">10+</div>
                  <div className="text-white/70 mb-6">Hours Saved Weekly</div>
                  
                  <div className="text-3xl font-bold text-purple-400 mb-2">100%</div>
                  <div className="text-white/70">Compliance Guaranteed</div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Simplify Your GST Compliance?
          </h2>
          <p className="text-white/70 text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of businesses that trust ComplianceFlow for their GST needs
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <Calculator className="w-6 h-6" />
            Start Your Free Trial
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
