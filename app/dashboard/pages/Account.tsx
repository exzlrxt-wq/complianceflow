"use client"
import { motion } from 'framer-motion'
import { useState } from 'react'
import { FeatureGate } from '@/components/FeatureGate'

export default function Account() {
  const [user, setUser] = useState({ firstName: 'John', lastName: 'Doe', email: 'john.doe@company.com', company: 'Acme Corporation', role: 'Admin' })
  const [isEditing, setIsEditing] = useState(false)
  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delayChildren: 0.1, staggerChildren: 0.1 } } }
  const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 12 } } }
  return (
    <div className="py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div className="flex items-center justify-between mb-8" initial="hidden" animate="visible" variants={containerVariants}>
          <motion.div variants={itemVariants}>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Account Settings</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your account information and preferences</p>
          </motion.div>
          <motion.button variants={itemVariants} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setIsEditing(!isEditing)} className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </motion.button>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div initial="hidden" animate="visible" variants={containerVariants}>
            <motion.div className="card p-6" variants={itemVariants}>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Profile Information</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">First Name</label>
                    <input type="text" value={user.firstName} onChange={(e)=>setUser({...user, firstName:e.target.value})} disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/5 text-gray-900 dark:text-white disabled:opacity-50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Last Name</label>
                    <input type="text" value={user.lastName} onChange={(e)=>setUser({...user, lastName:e.target.value})} disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/5 text-gray-900 dark:text-white disabled:opacity-50" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Email Address</label>
                  <input type="email" value={user.email} onChange={(e)=>setUser({...user, email:e.target.value})} disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/5 text-gray-900 dark:text-white disabled:opacity-50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Company</label>
                  <input type="text" value={user.company} onChange={(e)=>setUser({...user, company:e.target.value})} disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/5 text-gray-900 dark:text-white disabled:opacity-50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Role</label>
                  <input type="text" value={user.role} disabled className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/5 text-gray-900 dark:text-white opacity-50" />
                </div>
              </div>
            </motion.div>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={containerVariants}>
            <motion.div className="card p-6" variants={itemVariants}>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Security</h2>
              <div className="space-y-4">
                <button className="w-full text-left p-4 border rounded-xl hover:bg-white/5 transition-colors">
                  <div className="font-medium">Change Password</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Update your account password</div>
                </button>
                <FeatureGate feature="advancedSecurity">
                  <button className="w-full text-left p-4 border rounded-xl hover:bg-white/5 transition-colors">
                    <div className="font-medium">Two-Factor Authentication</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Add an extra layer of security</div>
                  </button>
                </FeatureGate>
                <button className="w-full text-left p-4 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-colors">
                  <div className="font-medium">Delete Account</div>
                  <div className="text-sm text-red-500">Permanently delete your account</div>
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}


