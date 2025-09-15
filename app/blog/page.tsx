'use client';
import { motion } from 'framer-motion';

const blogPosts = [
  {
    title: "The Future of GST Compliance: Automation and AI",
    excerpt: "Explore how artificial intelligence and automation are transforming GST compliance management for businesses of all sizes.",
    date: "March 15, 2024",
    readTime: "5 min read",
    category: "Technology",
    image: "🤖"
  },
  {
    title: "10 Common GST Compliance Mistakes and How to Avoid Them",
    excerpt: "Learn about the most frequent compliance errors businesses make and practical strategies to prevent them.",
    date: "March 10, 2024",
    readTime: "7 min read",
    category: "Best Practices",
    image: "⚠️"
  },
  {
    title: "Vendor Risk Assessment: A Complete Guide",
    excerpt: "Comprehensive guide to evaluating and managing vendor risks in your compliance framework.",
    date: "March 5, 2024",
    readTime: "6 min read",
    category: "Risk Management",
    image: "🔍"
  },
  {
    title: "Building Audit-Ready Documentation",
    excerpt: "Essential strategies for maintaining comprehensive audit trails that satisfy regulatory requirements.",
    date: "February 28, 2024",
    readTime: "4 min read",
    category: "Audit",
    image: "📋"
  },
  {
    title: "API Integration Best Practices for Compliance Systems",
    excerpt: "Technical guide to integrating compliance tools with existing business systems for maximum efficiency.",
    date: "February 22, 2024",
    readTime: "8 min read",
    category: "Integration",
    image: "🔌"
  },
  {
    title: "Understanding GSTIN Validation and Verification",
    excerpt: "Deep dive into GSTIN validation processes and how automated verification can streamline compliance.",
    date: "February 15, 2024",
    readTime: "5 min read",
    category: "Compliance",
    image: "✅"
  }
];

const categories = ["All", "Technology", "Best Practices", "Risk Management", "Audit", "Integration", "Compliance"];

export default function BlogPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            ComplianceFlow Blog
          </h1>
          <p className="text-lg text-white/80 max-w-3xl mx-auto">
            Insights, best practices, and expert guidance on compliance management, 
            automation, and regulatory technology.
          </p>
        </motion.div>

        {/* Categories Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category, index) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                index === 0
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Featured Post */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md rounded-2xl p-8 border border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-3 py-1 rounded-full text-sm font-medium">
                Featured
              </span>
              <span className="text-white/60 text-sm">{blogPosts[0].category}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {blogPosts[0].title}
            </h2>
            <p className="text-white/80 text-lg mb-6 leading-relaxed">
              {blogPosts[0].excerpt}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-white/60">
                <span>{blogPosts[0].date}</span>
                <span>•</span>
                <span>{blogPosts[0].readTime}</span>
              </div>
              <button className="bg-white/10 backdrop-blur-md text-white px-6 py-2 rounded-full font-medium border border-white/20 hover:bg-white/20 transition-all duration-300">
                Read More
              </button>
            </div>
          </div>
        </motion.div>

        {/* Blog Posts Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
        >
          {blogPosts.slice(1).map((post, index) => (
            <motion.article
              key={post.title}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 group cursor-pointer"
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
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {post.image}
              </div>
              
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-white/10 text-white/80 px-2 py-1 rounded text-xs font-medium">
                  {post.category}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors">
                {post.title}
              </h3>
              
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                {post.excerpt}
              </p>
              
              <div className="flex items-center justify-between text-xs text-white/60">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Newsletter Signup */}
        <motion.section
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-semibold text-white mb-4">Stay Updated</h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Get the latest compliance insights, industry updates, and product news 
              delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 whitespace-nowrap">
                Subscribe
              </button>
            </div>
            <p className="text-white/60 text-xs mt-3">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
