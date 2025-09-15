import { Bar, Pie, Line } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend, PointElement, LineElement, TimeScale } from 'chart.js';
ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend, PointElement, LineElement, TimeScale);

export default function InvoiceCharts({
  totals,
  taxTotals,
  statusCounts,
  dailyLabels,
  dailyTotals,
}: {
  totals: number[];
  taxTotals: number[];
  statusCounts: { compliant: number; nonCompliant: number };
  dailyLabels: string[];
  dailyTotals: number[];
}) {
  const amountBar = {
    labels: totals.map((_, i) => `#${i + 1}`),
    datasets: [
      {
        label: 'Amount',
        data: totals,
        backgroundColor: 'rgba(0,255,187,0.35)',
        borderColor: 'rgba(0,255,187,0.9)',
        borderWidth: 1,
      },
      {
        label: 'Tax',
        data: taxTotals,
        backgroundColor: 'rgba(155,92,255,0.35)',
        borderColor: 'rgba(155,92,255,0.9)',
        borderWidth: 1,
      },
    ],
  };

  const pieData = {
    labels: ['Compliant', 'Non-compliant'],
    datasets: [
      {
        data: [statusCounts.compliant, statusCounts.nonCompliant],
        backgroundColor: ['rgba(16,185,129,0.6)', 'rgba(244,63,94,0.6)'],
        borderWidth: 0,
      },
    ],
  };

  const lineData = {
    labels: dailyLabels,
    datasets: [
      {
        label: 'Daily Total',
        data: dailyTotals,
        borderColor: 'rgba(0,255,187,1)',
        backgroundColor: 'rgba(0,255,187,0.15)',
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const axisOptions = { responsive: true, plugins: { legend: { labels: { color: '#ddd' } } }, scales: { x: { ticks: { color: '#aaa' } }, y: { ticks: { color: '#aaa' } } } } as const;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="glass rounded-xl p-4">
        <Bar data={amountBar} options={axisOptions} />
      </div>
      <div className="glass rounded-xl p-4">
        <Pie data={pieData} />
      </div>
      <div className="glass rounded-xl p-4 md:col-span-2">
        <Line data={lineData} options={axisOptions} />
      </div>
    </div>
  );
}
