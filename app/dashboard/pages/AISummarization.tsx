"use client"
import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { aiSummarize } from '@/lib/api'
import { FeatureGate } from '@/components/FeatureGate'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { Brain, Upload, FileText, Copy, Download, History, Trash2, Search, Calendar, Eye, Filter } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export default function AISummarization() {
  const [files, setFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string>('')
  const [dragActive, setDragActive] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [summaryHistory] = useState([
    { id: 1, title: 'Q4 Compliance Report Analysis', files: ['compliance_report_q4.pdf', 'vendor_list.xlsx'], summary: 'Comprehensive analysis of Q4 compliance metrics shows 94% adherence rate across all vendors...', timestamp: '2024-01-15 14:30:25', wordCount: 1250, status: 'Completed' },
    { id: 2, title: 'Invoice Validation Batch 001', files: ['invoices_batch_001.pdf'], summary: 'Analysis of 45 invoices revealed 3 critical compliance issues...', timestamp: '2024-01-14 16:45:12', wordCount: 892, status: 'Completed' },
  ])

  const handleFiles = (newFiles: FileList | null) => {
    if (newFiles) {
      const validFiles = Array.from(newFiles).filter(file => file.type.includes('text') || file.type.includes('pdf') || file.type.includes('document'))
      setFiles(prev => [...prev, ...validFiles])
    }
  }
  const removeFile = (index: number) => { setFiles(prev => prev.filter((_, i) => i !== index)) }
  const handleDrag = (e: React.DragEvent) => { e.preventDefault(); e.stopPropagation(); if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true); else if (e.type === 'dragleave') setDragActive(false) }
  const handleDrop = (e: React.DragEvent) => { e.preventDefault(); e.stopPropagation(); setDragActive(false); if (e.dataTransfer.files) { handleFiles(e.dataTransfer.files) } }

  async function onSummarize() {
    setLoading(true)
    try {
      const out = await aiSummarize(files)
      setResult(out.summary)
    } catch (e) {
      console.error('Summarization failed:', e)
      setResult('Failed to generate summary. Please try again.')
    } finally { setLoading(false) }
  }

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delayChildren: 0.1, staggerChildren: 0.1 } } }
  const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 12 } } }

  return (
    <FeatureGate feature="aiSummarization">
      <motion.div className="space-y-8" initial="hidden" animate="visible" variants={containerVariants}>
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">AI Summary</h1>
          <p className="text-gray-600 dark:text-gray-400">Upload documents and get intelligent AI-powered summaries with compliance insights.</p>
        </motion.div>

        <motion.div className="card p-8 relative overflow-hidden" variants={itemVariants}>
          <div className="relative z-10">
            <h2 className="text-xl font-semibold mb-6">Document Upload</h2>
            <motion.div className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-neutral-300 hover:border-blue-400 hover:bg-neutral-50'}`} onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}>
              <input ref={fileInputRef} type="file" multiple onChange={e => handleFiles(e.target.files)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept=".txt,.pdf,.doc,.docx" />
              <div className="space-y-2">
                <div className="mx-auto w-16 h-16 rounded-2xl flex items-center justify-center">📄</div>
                <div>
                  <p className="text-lg font-medium">{dragActive ? 'Drop files here' : 'Drag & drop files here'}</p>
                  <p className="text-sm text-gray-500">or browse files</p>
                </div>
              </div>
            </motion.div>
          </div>
          <AnimatePresence>
            {files.length > 0 && (
              <motion.div className="mt-6 space-y-3" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                <h3 className="font-medium">Selected Files</h3>
                <div className="space-y-2">
                  {files.map((file, index) => (
                    <motion.div key={`${file.name}-${index}`} className="flex items-center justify-between p-3 bg-neutral-50 rounded-xl border" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} layout>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">📄</div>
                        <div><div className="font-medium text-sm">{file.name}</div><div className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</div></div>
                      </div>
                      <motion.button onClick={() => removeFile(index)} className="w-6 h-6 rounded-full bg-red-100 text-red-600 hover:bg-red-200">×</motion.button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <motion.div className="mt-6 flex gap-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Button onClick={onSummarize} disabled={loading || files.length === 0}>
              {loading ? (<div className="flex items-center gap-2"><LoadingSpinner size="sm" />Analyzing...</div>) : ('Generate Summary')}
            </Button>
            <Button variant="outline" onClick={() => { setFiles([]); setResult('') }}>Clear All</Button>
          </motion.div>
        </motion.div>

        <AnimatePresence>
          {result && (
            <motion.div className="card p-8" initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.95 }}>
              <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center text-white">🤖</div><h3 className="text-xl font-semibold">AI Summary</h3></div>
              <div className="p-6 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl border border-violet-200"><pre className="whitespace-pre-wrap text-sm leading-relaxed">{result}</pre></div>
              <div className="mt-6 flex gap-3"><Button variant="outline" onClick={() => navigator.clipboard.writeText(result)}><Copy className="h-4 w-4 mr-2" />Copy</Button><Button variant="outline" onClick={() => { const blob = new Blob([result], { type: 'text/plain' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'compliance-summary.txt'; a.click(); }}><Download className="h-4 w-4 mr-2" />Download</Button></div>
            </motion.div>
          )}
        </AnimatePresence>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between"><CardTitle className="flex items-center gap-2"><History className="h-5 w-5" />Summary History</CardTitle><div className="flex items-center gap-2"><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" /><Input placeholder="Search summaries..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 w-64" /></div><Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Export All</Button></div></div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {summaryHistory.filter(item => item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.summary.toLowerCase().includes(searchTerm.toLowerCase())).map((item, index) => (
                <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1"><h3 className="font-semibold text-gray-900 dark:text-white">{item.title}</h3><Badge variant="success" className="text-xs">{item.status}</Badge></div>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-2"><div className="flex items-center gap-1"><Calendar className="h-3 w-3" />{item.timestamp}</div><div className="flex items-center gap-1"><FileText className="h-3 w-3" />{item.files.length} file{item.files.length > 1 ? 's' : ''}</div><div>{item.wordCount} words</div></div>
                      <div className="flex items-center gap-1 mb-2">{item.files.map((fileName, idx) => (<Badge key={idx} variant="outline" className="text-xs">{fileName}</Badge>))}</div>
                    </div>
                    <div className="flex items-center gap-2"><Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button><Button variant="ghost" size="sm"><Copy className="h-4 w-4" /></Button><Button variant="ghost" size="sm"><Download className="h-4 w-4" /></Button><Button variant="ghost" size="sm"><Trash2 className="h-4 w-4" /></Button></div>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{item.summary}</div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </FeatureGate>
  )
}


