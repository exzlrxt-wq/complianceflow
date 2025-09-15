'use client';
import { motion } from 'framer-motion';

export default function TermsPage() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Terms of Service</h1>
          <div className="glassmorphism-strong rounded-xl p-8 border-2 border-white/20 text-white/80 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
              <p>By accessing and using ComplianceFlow, you accept and agree to be bound by the terms and provision of this agreement.</p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Service Description</h2>
              <p>ComplianceFlow provides automated GST compliance solutions, tax calculations, and analytics tools for businesses.</p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. User Responsibilities</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide accurate and complete information</li>
                <li>Maintain the confidentiality of your account</li>
                <li>Use the service in compliance with applicable laws</li>
                <li>Report any security vulnerabilities promptly</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Data Protection</h2>
              <p>We implement industry-standard security measures to protect your data. Your compliance data is encrypted and stored securely.</p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Limitation of Liability</h2>
              <p>ComplianceFlow shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use of our service.</p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Contact Information</h2>
              <p>For questions about these Terms of Service, please contact us at legal@complianceflow.com</p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
