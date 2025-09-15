'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

const faqData = [
  {
    category: "General",
    questions: [
      {
        q: "What is ComplianceFlow?",
        a: "ComplianceFlow is a comprehensive compliance management platform that automates GST calculations, vendor risk assessment, audit trails, and regulatory reporting. We help businesses stay compliant while reducing manual work and errors."
      },
      {
        q: "Who can benefit from using ComplianceFlow?",
        a: "Any business dealing with GST compliance, vendor management, or regulatory requirements. This includes e-commerce companies, manufacturers, service providers, and enterprises of all sizes."
      },
      {
        q: "How secure is my data with ComplianceFlow?",
        a: "We use enterprise-grade security with end-to-end encryption, SOC 2 compliance, and regular security audits. Your data is stored in secure, geographically distributed data centers with 99.9% uptime guarantee."
      }
    ]
  },
  {
    category: "Features",
    questions: [
      {
        q: "Can ComplianceFlow integrate with my existing systems?",
        a: "Yes! We offer robust API integration capabilities and support over 100+ popular business tools including ERP systems, accounting software, and e-commerce platforms. Our technical team can help with custom integrations."
      },
      {
        q: "Does ComplianceFlow support real-time GST calculations?",
        a: "Absolutely. Our GST calculator provides real-time calculations for CGST, SGST, and IGST based on supply type, with automatic validation and error detection to ensure accuracy."
      },
      {
        q: "What kind of reports can I generate?",
        a: "You can generate compliance reports, audit trails, vendor risk assessments, GST summaries, and custom analytics dashboards. All reports can be exported in multiple formats including PDF, Excel, and CSV."
      }
    ]
  },
  {
    category: "Pricing & Plans",
    questions: [
      {
        q: "Do you offer a free trial?",
        a: "Yes! We offer a 14-day free trial with full access to all features. No credit card required to start. You can explore all functionality and see how ComplianceFlow fits your needs."
      },
      {
        q: "What's included in the free trial?",
        a: "The free trial includes unlimited GST calculations, vendor risk assessments, basic reporting, API access, and email support. You'll have access to all core features during the trial period."
      },
      {
        q: "Can I change my plan later?",
        a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate the billing accordingly. Contact our support team for assistance with plan changes."
      }
    ]
  },
  {
    category: "Technical",
    questions: [
      {
        q: "What are the system requirements?",
        a: "ComplianceFlow is a cloud-based solution accessible through any modern web browser. No special software installation required. We recommend Chrome, Firefox, Safari, or Edge for the best experience."
      },
      {
        q: "Do you provide API documentation?",
        a: "Yes, we provide comprehensive API documentation with examples, SDKs for popular programming languages, and sandbox environment for testing. Our developer portal includes tutorials and integration guides."
      },
      {
        q: "How do you handle data backups?",
        a: "We perform automated daily backups with point-in-time recovery capabilities. Data is replicated across multiple geographic locations for redundancy. You can also export your data at any time."
      }
    ]
  },
  {
    category: "Support",
    questions: [
      {
        q: "What support options are available?",
        a: "We offer email support (24h response), live chat during business hours, comprehensive documentation, video tutorials, and phone support for enterprise customers. Priority support is available for higher-tier plans."
      },
      {
        q: "Do you provide training for new users?",
        a: "Yes! We offer onboarding sessions, video tutorials, documentation, and personalized training for teams. Enterprise customers get dedicated account managers and custom training programs."
      },
      {
        q: "How quickly do you respond to support requests?",
        a: "Email support: within 24 hours. Live chat: immediately during business hours (9 AM - 6 PM EST). Critical issues for enterprise customers are handled within 4 hours with priority support."
      }
    ]
  }
];

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<{[key: string]: boolean}>({});
  const [activeCategory, setActiveCategory] = useState("General");

  const toggleItem = (category: string, index: number) => {
    const key = `${category}-${index}`;
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const activeCategoryData = faqData.find(cat => cat.category === activeCategory);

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
            Frequently Asked Questions
          </h1>
          <p className="text-base text-white/80 max-w-3xl mx-auto">
            Find answers to common questions about ComplianceFlow features, pricing, 
            integrations, and support. Can't find what you're looking for? Contact us!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Category Sidebar */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 sticky top-24">
              <h3 className="font-semibold text-white mb-3 text-sm">Categories</h3>
              <div className="space-y-2">
                {faqData.map((category) => (
                  <button
                    key={category.category}
                    onClick={() => setActiveCategory(category.category)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-300 text-sm ${
                      activeCategory === category.category
                        ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white'
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {category.category}
                    <span className="float-right text-xs">
                      {category.questions.length}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* FAQ Content */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold mb-6 headline-gradient">
                {activeCategory} Questions
              </h2>
              
              {activeCategoryData?.questions.map((item, index) => {
                const key = `${activeCategory}-${index}`;
                const isOpen = openItems[key];
                
                return (
                  <motion.div
                    key={index}
                    className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <button
                      onClick={() => toggleItem(activeCategory, index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                    >
                      <span className="font-medium text-white pr-4">{item.q}</span>
                      <motion.svg
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="w-5 h-5 text-white/70 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </motion.svg>
                    </button>
                    
                    <motion.div
                      initial={false}
                      animate={{
                        height: isOpen ? "auto" : 0,
                        opacity: isOpen ? 1 : 0
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4">
                        <p className="text-white/80 leading-relaxed">{item.a}</p>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Contact Section */}
        <motion.section
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-semibold mb-4 headline-gradient">Still Have Questions?</h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Can't find the answer you're looking for? Our support team is here to help. 
              Get in touch and we'll respond as quickly as possible.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/contact"
                className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Contact Support
              </a>
              <button className="bg-white/10 backdrop-blur-md text-white px-8 py-3 rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300">
                Live Chat
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
