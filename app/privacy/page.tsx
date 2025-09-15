'use client';
import { motion } from 'framer-motion';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Privacy Policy</h1>
          <div className="glassmorphism-strong rounded-xl p-8 border-2 border-white/20 text-white/80 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>
              <p>We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support.</p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide and maintain our services</li>
                <li>Process transactions and calculations</li>
                <li>Send important notifications</li>
                <li>Improve our platform</li>
                <li>Ensure compliance and security</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Data Security</h2>
              <p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.</p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Data Retention</h2>
              <p>We retain your information for as long as necessary to provide our services and comply with legal obligations.</p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Your Rights</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access your personal data</li>
                <li>Correct inaccurate data</li>
                <li>Delete your data</li>
                <li>Port your data</li>
                <li>Object to processing</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
              <p>If you have questions about this Privacy Policy, please contact us at privacy@complianceflow.com</p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
