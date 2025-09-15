// Placeholder API layer. Replace fetches with real endpoints later.

export async function validateInvoice(payload: {
  invoiceNo: string
  gstin: string
  amount: number
  date: string
  taxPercent: number
  vendorScore: number
}) {
  await delay(400)
  const taxAmount = Number(((payload.amount * payload.taxPercent) / 100).toFixed(2))
  const gstinValid = /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}Z[A-Z\d]{1}$/i.test(payload.gstin)
  return {
    gstinValid,
    taxAmount,
    compliance: gstinValid && payload.vendorScore >= 50 ? 'Compliant' : 'Review',
  }
}

export async function checkGST(gstin: string) {
  await delay(300)
  const ok = /\w{5}/.test(gstin)
  return { status: ok ? 'Active' : 'Invalid' as 'Active' | 'Cancelled' | 'Invalid' }
}

export async function vendorRisk(input: { name: string; gstin: string; location: string }) {
  await delay(350)
  const score = Math.max(0, Math.min(100, Math.floor((hash(input.name + input.gstin) % 101))))
  let badge: 'Green' | 'Yellow' | 'Red' = 'Green'
  if (score < 35) badge = 'Red'
  else if (score < 70) badge = 'Yellow'
  return { score, badge }
}

export async function listAuditLogs(q: { search?: string; page?: number; pageSize?: number }) {
  await delay(250)
  const page = q.page ?? 1
  const pageSize = q.pageSize ?? 10
  const total = 123
  const start = (page - 1) * pageSize
  const items = Array.from({ length: pageSize }).map((_, i) => {
    const idx = start + i
    return {
      invoiceNo: `INV-${1000 + idx}`,
      gstin: `27ABCDE1234F1Z${idx % 9}`,
      date: new Date(Date.now() - idx * 86400000).toISOString().slice(0, 10),
      status: idx % 7 === 0 ? 'Fail' : 'Pass',
      taxAmount: (idx * 1.23).toFixed(2),
    }
  })
  return { items, total, page, pageSize }
}

export async function createWorkflow(template: string) {
  await delay(400)
  return { id: `wf_${Math.floor(Math.random() * 100000)}`, template }
}

export async function aiSummarize(files: File[]) {
  await delay(600)
  return {
    summary: `Analyzed ${files.length} file(s). Detected 2 medium-risk invoices and 1 high-risk vendor. Recommend enhanced validation and GSTIN re-checks.`,
  }
}

export async function postGstCalculation(payload: {
  invoiceAmount: number
  gstRate: number
  supplyType: 'intra' | 'inter'
  discount: number
}) {
  try {
    const res = await fetch('/api/gst/calc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) throw new Error('Request failed')
    const data = await res.json()
    return data as { gstAmount: number; cgst: number; sgst: number; igst: number; total: number }
  } catch (e) {
    return null
  }
}

function delay(ms: number) {
  return new Promise(res => setTimeout(res, ms))
}

function hash(str: string) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i)
  return Math.abs(h)
}


