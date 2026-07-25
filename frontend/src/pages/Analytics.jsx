import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { getAnalytics } from '../services/analyticsService';

const STATUS_COLORS = { open: '#22D3EE', in_progress: '#818CF8', resolved: '#34D399', closed: '#64748B' };
const SENTIMENT_COLORS = { positive: '#34D399', neutral: '#64748B', negative: '#FB7185' };
const CATEGORY_COLORS = { billing: '#E879F9', technical: '#60A5FA', general: '#94A3B8', account: '#2DD4BF' };
const PRIORITY_COLORS = { low: '#64748B', medium: '#FBBF24', high: '#FB923C', urgent: '#FB7185' };

function toChartData(obj, colorMap) {
  return Object.entries(obj)
    .filter(([, value]) => value > 0)
    .map(([key, value]) => ({
      name: key.replace('_', ' '),
      value,
      color: colorMap[key],
    }));
}

function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getAnalytics()
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-base flex items-center justify-center">
        <p className="text-slate-500">Loading analytics...</p>
      </div>
    );
  }

  if (!data || data.total === 0) {
    return (
      <div className="min-h-screen bg-base flex flex-col items-center justify-center gap-4">
        <p className="text-slate-400">No ticket data yet.</p>
        <button onClick={() => navigate('/dashboard')} className="text-cyan-glow hover:underline">
          ← Back to Dashboard
        </button>
      </div>
    );
  }

  const statusData = toChartData(data.status_breakdown, STATUS_COLORS);
  const sentimentData = toChartData(data.sentiment_breakdown, SENTIMENT_COLORS);
  const categoryData = toChartData(data.category_breakdown, CATEGORY_COLORS);
  const priorityData = Object.entries(data.priority_breakdown).map(([key, value]) => ({
    name: key,
    count: value,
  }));

  return (
    <div className="min-h-screen bg-base font-body">
      {/* Navbar */}
      <nav className="border-b border-white/10 bg-panel/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/dashboard')} className="text-slate-400 hover:text-white transition">
              ← Back
            </button>
            <h1 className="font-display text-xl font-semibold text-white">Analytics</h1>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Tickets" value={data.total} color="text-cyan-glow" />
          <StatCard label="Open" value={data.status_breakdown.open} color="text-cyan-glow" />
          <StatCard label="Negative Sentiment" value={data.sentiment_breakdown.negative} color="text-rose-400" />
          <StatCard label="Urgent Priority" value={data.priority_breakdown.urgent} color="text-orange-400" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Status Pie Chart */}
          <ChartCard title="Tickets by Status">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3}>
                  {statusData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#131B2E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }} />
                <Legend wrapperStyle={{ fontSize: 12, color: '#94A3B8' }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Sentiment Pie Chart */}
          <ChartCard title="Sentiment Breakdown">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={sentimentData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3}>
                  {sentimentData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#131B2E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }} />
                <Legend wrapperStyle={{ fontSize: 12, color: '#94A3B8' }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Category Pie Chart */}
          <ChartCard title="Tickets by Category">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3}>
                  {categoryData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#131B2E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }} />
                <Legend wrapperStyle={{ fontSize: 12, color: '#94A3B8' }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Priority Bar Chart */}
          <ChartCard title="Tickets by Priority">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={priorityData}>
                <XAxis dataKey="name" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} allowDecimals={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ background: '#131B2E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {priorityData.map((entry, i) => (
                    <Cell key={i} fill={PRIORITY_COLORS[entry.name]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div className="bg-panel border border-white/10 rounded-xl p-5">
      <p className={`font-display text-3xl font-semibold ${color}`}>{value ?? 0}</p>
      <p className="text-slate-500 text-sm mt-1">{label}</p>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-panel border border-white/10 rounded-xl p-5">
      <h3 className="text-white font-medium mb-2">{title}</h3>
      {children}
    </div>
  );
}

export default Analytics;