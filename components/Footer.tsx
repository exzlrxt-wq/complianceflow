'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { name: 'Features', href: '/features' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'Demo', href: '/#demo' },
      { name: 'API', href: '/api-docs' },
    ],
    Company: [
      { name: 'About', href: '/about' },
      { name: 'Blog', href: '/blog' },
      { name: 'Careers', href: '/careers' },
      { name: 'Contact', href: '/contact' },
    ],
    Services: [
      { name: 'GST Compliance', href: '/services/gst' },
      { name: 'Tax Analytics', href: '/services/analytics' },
      { name: 'Audit Support', href: '/services/audit' },
      { name: 'Consulting', href: '/services/consulting' },
    ],
    Support: [
      { name: 'Help Center', href: '/help' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Documentation', href: '/docs' },
      { name: 'Status', href: '/status' },
    ],
    Legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookies' },
      { name: 'GDPR', href: '/gdpr' },
    ],
  };

  return (
    <footer className="relative metallic-surface border-t border-metallic-700/40 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand Section */}
          <motion.div 
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <div className="text-3xl font-display font-bold gradient-text-metallic mb-6">
                ComplianceFlow
              </div>
              <p className="text-metallic-300 text-base leading-relaxed max-w-sm font-medium">
                Streamline your compliance workflow with automated GST calculations, 
                real-time analytics, and audit-ready reports. Built for modern businesses.
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              <motion.a
                href="https://exzlr.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-metallic-400 hover:text-metallic-200 transition-colors group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-accent-500 to-cyber-500 flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <span className="text-white font-bold text-lg font-display">E</span>
                </div>
                <span className="text-base font-semibold">Powered by EXZLR</span>
              </motion.a>
            </div>

            {/* Social Links */}
            <div className="flex gap-5">
              {[
                { name: 'Twitter', icon: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
                { name: 'LinkedIn', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 2a2 2 0 100 4 2 2 0 000-4z' },
                { name: 'GitHub', icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22' },
              ].map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  className="w-12 h-12 rounded-xl chrome-surface border border-chrome-600/40 hover:border-chrome-500/60 flex items-center justify-center transition-all group hover:shadow-chrome"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ y: -3, scale: 1.05 }}
                >
                  <svg className="w-5 h-5 text-metallic-400 group-hover:text-metallic-200 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={social.icon} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div 
              key={category}
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * categoryIndex }}
            >
              <h3 className="font-display font-bold text-metallic-100 text-lg">{category}</h3>
              <ul className="space-y-4">
                {links.map((link, index) => (
                  <motion.li 
                    key={link.name}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 * categoryIndex + 0.05 * index }}
                  >
                    <Link
                      href={link.href}
                      className="text-metallic-400 hover:text-metallic-200 transition-colors text-base group flex items-center gap-2 font-medium hover:translate-x-1 duration-300"
                    >
                      {link.name}
                      <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div 
          className="border-t border-metallic-700/40 mt-16 pt-10 flex flex-col md:flex-row justify-between items-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="text-metallic-400 text-base font-medium">
            © {currentYear} ComplianceFlow. All rights reserved.
          </div>
          
          <div className="flex items-center gap-8 text-base">
            <Link href="/privacy" className="text-metallic-400 hover:text-metallic-200 transition-colors duration-300 font-medium">
              Privacy
            </Link>
            <Link href="/terms" className="text-metallic-400 hover:text-metallic-200 transition-colors duration-300 font-medium">
              Terms
            </Link>
            <Link href="/cookies" className="text-metallic-400 hover:text-metallic-200 transition-colors duration-300 font-medium">
              Cookies
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-accent-400 animate-pulse shadow-glow"></div>
              <span className="text-metallic-400 font-medium">All systems operational</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
    </footer>
  );
}