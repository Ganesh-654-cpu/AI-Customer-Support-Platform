function Badge({ type, value }) {
  const styles = {
    sentiment: {
      positive: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      negative: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
      neutral: 'bg-slate-500/10 text-slate-400 border-slate-500/30',
    },
    priority: {
      low: 'bg-slate-500/10 text-slate-400 border-slate-500/30',
      medium: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
      high: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
      urgent: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    },
    status: {
      open: 'bg-cyan-500/10 text-cyan-glow border-cyan-500/30',
      in_progress: 'bg-violet-500/10 text-violet-glow border-violet-500/30',
      resolved: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      closed: 'bg-slate-500/10 text-slate-400 border-slate-500/30',
    },
    category: {
      billing: 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/30',
      technical: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
      general: 'bg-slate-500/10 text-slate-400 border-slate-500/30',
      account: 'bg-teal-500/10 text-teal-400 border-teal-500/30',
    },
  };

  const style = styles[type]?.[value] || 'bg-slate-500/10 text-slate-400 border-slate-500/30';

  return (
    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium border capitalize ${style}`}>
      {value?.replace('_', ' ') || 'unknown'}
    </span>
  );
}

export default Badge;