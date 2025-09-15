'use client';
import { useCallback, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { postGstCalculation } from '@/lib/api';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Calculator, Download } from 'lucide-react';

type SupplyType = 'intra' | 'inter';

type CalcInputs = {
  invoiceAmount: number;
  gstRate: number;
  supplyType: SupplyType;
  discount: number;
};

type CalcResult = {
  gstAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  total: number;
};

const demoSets: Array<Partial<CalcInputs> & { label: string }> = [
  { label: 'Demo 1', invoiceAmount: 1000, gstRate: 18, supplyType: 'intra', discount: 0 },
  { label: 'Demo 2', invoiceAmount: 2500, gstRate: 5, supplyType: 'intra', discount: 100 },
  { label: 'Demo 3', invoiceAmount: 45000, gstRate: 12, supplyType: 'inter', discount: 0 },
  { label: 'Demo 4', invoiceAmount: 999.99, gstRate: 28, supplyType: 'inter', discount: 49.99 },
  { label: 'Demo 5 (Error)', invoiceAmount: -10, gstRate: 150, supplyType: 'intra', discount: 0 },
];

function validateInputs(values: CalcInputs): string | null {
  if (!(values.invoiceAmount > 0)) return 'Invoice amount must be greater than 0.';
  if (values.gstRate < 0 || values.gstRate > 100) return 'GST rate must be between 0 and 100.';
  if (values.discount < 0) return 'Discount cannot be negative.';
  if (values.discount >= values.invoiceAmount) return 'Discount must be less than invoice amount.';
  return null;
}

function computeLocally(values: CalcInputs): CalcResult {
  const taxable = values.invoiceAmount - values.discount;
  const gstAmount = Number(((taxable * values.gstRate) / 100).toFixed(2));
  const isIntra = values.supplyType === 'intra';
  const cgst = isIntra ? Number((gstAmount / 2).toFixed(2)) : 0;
  const sgst = isIntra ? Number((gstAmount / 2).toFixed(2)) : 0;
  const igst = isIntra ? 0 : gstAmount;
  const total = Number((taxable + gstAmount).toFixed(2));
  return { gstAmount, cgst, sgst, igst, total };
}

export default function CalculatorCard() {
  const [inputs, setInputs] = useState<CalcInputs>({ invoiceAmount: 0, gstRate: 18, supplyType: 'intra', discount: 0 });
  const [result, setResult] = useState<CalcResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const hiddenAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const onChange = (field: keyof CalcInputs) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = field === 'supplyType' ? (e.target as HTMLSelectElement).value : (e.target as HTMLInputElement).value;
    setInputs((prev) => ({
      ...prev,
      [field]: field === 'supplyType' ? (value as SupplyType) : Number(value),
    }));
  };

  const isValid = useMemo(() => !validateInputs(inputs), [inputs]);

  const handleCalculate = useCallback(async () => {
    const validation = validateInputs(inputs);
    if (validation) {
      setError(validation);
      setResult(null);
      return;
    }
    setError(null);
    setLoading(true);
    try {
      // Try API first; if dev middleware unavailable, fall back to local
      const api = await postGstCalculation(inputs).catch(() => null);
      if (api) {
        setResult(api);
      } else {
        setResult(computeLocally(inputs));
      }
    } finally {
      setLoading(false);
    }
  }, [inputs]);

  const loadDemo = (demo: (typeof demoSets)[number]) => {
    setInputs((prev) => ({
      invoiceAmount: Number(demo.invoiceAmount ?? prev.invoiceAmount),
      gstRate: Number(demo.gstRate ?? prev.gstRate),
      supplyType: (demo.supplyType ?? prev.supplyType) as SupplyType,
      discount: Number(demo.discount ?? prev.discount),
    }));
    setResult(null);
    setError(null);
  };

  const handleExportCsv = () => {
    if (!result) return;
    const rows = [
      ['invoiceAmount', 'gstRate', 'supplyType', 'discount', 'gstAmount', 'cgst', 'sgst', 'igst', 'total'],
      [inputs.invoiceAmount, inputs.gstRate, inputs.supplyType, inputs.discount, result.gstAmount, result.cgst, result.sgst, result.igst, result.total],
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = hiddenAnchorRef.current ?? document.createElement('a');
    a.href = url;
    a.download = 'gst_calculation.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      className="metallic-surface rounded-3xl shadow-metallic-lg p-10 space-y-8 border border-gray-800/20 hover:border-gray-700/30 transition-all duration-500 relative overflow-hidden hover:shadow-metallic-xl"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -5 }}
    >
      <div className="flex items-center justify-between mb-6">
        <motion.h3 
          className="text-3xl font-display font-bold text-metallic-100 flex items-center gap-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="p-3 rounded-2xl bg-gradient-to-r from-accent-500 to-cyber-500 shadow-glow">
            <Calculator className="w-7 h-7 text-white" />
          </div>
          GST Calculator
        </motion.h3>
        <div className="flex gap-2 text-xs">
          {demoSets.map((d, index) => (
            <motion.button 
              key={d.label} 
              onClick={() => loadDemo(d)} 
              className="px-4 py-2 rounded-xl border border-metallic-600/40 hover:bg-metallic-700/30 hover:border-metallic-500/60 transition-all duration-300 text-metallic-300 hover:text-metallic-100 font-medium"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {d.label}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <motion.div 
          className="space-y-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Label htmlFor="invoiceAmount" className="font-medium">Invoice Amount (₹)</Label>
          <Input 
            id="invoiceAmount"
            type="number" 
            step="0.01"
            value={inputs.invoiceAmount || ''} 
            onChange={onChange('invoiceAmount')} 
            placeholder="e.g. 10,000"
            className="h-12 text-lg font-medium focus:ring-green-500 focus:border-green-500"
          />
        </motion.div>

        <motion.div 
          className="space-y-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Label htmlFor="gstRate" className="font-medium">GST Rate (%)</Label>
          <Input 
            id="gstRate"
            type="number" 
            step="0.01"
            value={inputs.gstRate || ''} 
            onChange={onChange('gstRate')} 
            placeholder="e.g. 18"
            className="h-12 text-lg font-medium focus:ring-blue-500 focus:border-blue-500"
          />
        </motion.div>

        <motion.div 
          className="space-y-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Label htmlFor="supplyType" className="font-medium">Supply Type</Label>
          <Select 
            id="supplyType"
            value={inputs.supplyType} 
            onChange={onChange('supplyType')}
            className="h-12 text-lg focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="intra" className="bg-gray-900 text-white">Intra-state (CGST + SGST)</option>
            <option value="inter" className="bg-gray-900 text-white">Inter-state (IGST)</option>
          </Select>
        </motion.div>

        <motion.div 
          className="space-y-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Label htmlFor="discount" className="font-medium">Discount (₹)</Label>
          <Input 
            id="discount"
            type="number" 
            step="0.01"
            value={inputs.discount || ''} 
            onChange={onChange('discount')} 
            placeholder="e.g. 500"
            className="h-12 text-lg font-medium focus:ring-cyan-500 focus:border-cyan-500"
          />
        </motion.div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="flex flex-wrap gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Button 
          variant="gradient"
          size="lg"
          onClick={handleCalculate} 
          disabled={!isValid || loading}
          className="flex items-center gap-3 h-14 px-8 text-lg font-semibold"
        >
          <Calculator className="w-5 h-5" />
          {loading ? 'Calculating…' : 'Calculate GST'}
        </Button>
        
        <Button 
          variant="glassmorphism"
          size="lg"
          onClick={handleExportCsv} 
          disabled={!result}
          className="flex items-center gap-3 h-14 px-8 text-lg font-semibold"
        >
          <Download className="w-5 h-5" />
          Export CSV
        </Button>
        
        <a ref={hiddenAnchorRef} style={{ display: 'none' }} />
      </motion.div>

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.9 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-md"
          >
            <motion.h4 
              className="text-xl font-bold text-white mb-6 flex items-center gap-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Calculation Results
            </motion.h4>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: 'GST Amount', value: result.gstAmount, color: 'from-blue-400 to-cyan-400' },
                { label: 'CGST', value: result.cgst, color: 'from-green-400 to-emerald-400' },
                { label: 'SGST', value: result.sgst, color: 'from-purple-400 to-pink-400' },
                { label: 'IGST', value: result.igst, color: 'from-orange-400 to-red-400' },
              ].map((item, index) => (
                <motion.div 
                  key={item.label}
                  className="p-4 rounded-xl glassmorphism border border-white/10 hover:border-white/20 transition-all group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ y: -2, scale: 1.02 }}
                >
                  <div className="text-white/70 text-sm mb-1">{item.label}</div>
                  <div className={`font-bold text-lg bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                    ₹ {item.value.toFixed(2)}
                  </div>
                </motion.div>
              ))}
              
              <motion.div 
                className="col-span-2 sm:col-span-3 p-6 rounded-xl bg-gradient-to-r from-green-500/10 to-blue-500/10 border-2 border-green-400/30 hover:border-green-400/50 transition-all group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="text-green-200 text-sm mb-2 font-medium">Total Amount</div>
                <div className="font-bold text-3xl bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent flex items-center gap-2">
                  ₹ {result.total.toFixed(2)}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-6 h-6 border-2 border-green-400/30 border-t-green-400 rounded-full"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}


