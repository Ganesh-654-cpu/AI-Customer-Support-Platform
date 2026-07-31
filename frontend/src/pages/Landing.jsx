import { useNavigate } from 'react-router-dom';

function Landing() {
  const navigate = useNavigate();

  const features = [
    { icon: '🤖', title: 'AI Sentiment Analysis', desc: 'Every ticket is scanned the moment it lands — angry customers surface first, automatically.' },
    { icon: '🏷️', title: 'Smart Auto-Categorization', desc: 'Billing, technical, account, or general — tickets sort themselves without a dropdown.' },
    { icon: '💬', title: 'Real-Time Chat', desc: 'WebSocket-powered conversations between customers and agents, no refresh needed.' },
    { icon: '✨', title: 'AI Reply Suggestions', desc: 'Agents get context-aware reply drafts in one click, tuned to sentiment and category.' },
    { icon: '📊', title: 'Live Analytics', desc: 'Status, sentiment, priority, and category breakdowns — visualized, not buried in a table.' },
    { icon: '📧', title: 'Email Notifications', desc: 'Customers get instant confirmation the moment a ticket is created.' },
  ];

  return (
    <div className="min-h-screen bg-base font-body overflow-x-hidden">
      {/* Nav */}
      <nav className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-glow animate-pulseRing"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-glow"></span>
            </span>
            <span className="font-display text-lg font-semibold text-white">Support Console</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="text-slate-300 hover:text-white text-sm font-medium transition px-4 py-2"
            >
              Sign in
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="bg-cyan-glow hover:bg-cyan-400 text-base text-sm font-semibold px-4 py-2 rounded-lg transition"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-6 py-24 sm:py-32 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-glow/20 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-violet-glow/20 rounded-full blur-3xl animate-blob [animation-delay:3s]"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-glow/30 bg-cyan-glow/5 mb-8">
            <span className="text-cyan-glow text-xs font-medium tracking-wide uppercase">AI-Powered Support</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl font-semibold text-white leading-tight mb-6">
            Every ticket, <span className="text-cyan-glow">understood</span><br />
            before you open it.
          </h1>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Sentiment, category, and priority are detected the instant a ticket is filed.
            Your team stops triaging and starts resolving — with real-time chat and AI-assisted replies built in.
          </p>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => navigate('/signup')}
              className="bg-cyan-glow hover:bg-cyan-400 text-base font-semibold px-6 py-3 rounded-lg transition shadow-lg shadow-cyan-glow/20 hover:shadow-cyan-glow/40 hover:-translate-y-0.5"
            >
              Get Started Free
            </button>
            <button
              onClick={() => navigate('/login')}
              className="border border-white/10 text-white hover:border-white/20 font-medium px-6 py-3 rounded-lg transition"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl font-semibold text-white mb-3">
              Built for support teams who move fast
            </h2>
            <p className="text-slate-500">Every feature does one job, and does it in real time.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-panel border border-white/10 rounded-xl p-6 hover:border-cyan-glow/30 transition animate-fadeUp"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-white font-medium mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-20 border-t border-white/10 bg-panel/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-semibold text-white text-center mb-14">
            How it works
          </h2>

          <div className="space-y-8">
            {[
              { step: 'Customer files a ticket', desc: 'AI immediately analyzes the message for sentiment and assigns a category — no manual tagging.' },
              { step: 'Ticket lands on the right desk', desc: 'Agents see priority, sentiment, and category at a glance, sorted by what needs attention first.' },
              { step: 'Resolve it together', desc: 'Live chat connects customer and agent instantly, with AI reply suggestions speeding up every response.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className="shrink-0 w-9 h-9 rounded-full bg-cyan-glow/10 border border-cyan-glow/30 flex items-center justify-center text-cyan-glow font-display font-semibold text-sm">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">{item.step}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 border-t border-white/10">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl font-semibold text-white mb-4">
            Ready to see it in action?
          </h2>
          <p className="text-slate-500 mb-8">Create an account and file your first AI-triaged ticket in under a minute.</p>
          <button
            onClick={() => navigate('/signup')}
            className="bg-cyan-glow hover:bg-cyan-400 text-base font-semibold px-6 py-3 rounded-lg transition shadow-lg shadow-cyan-glow/20 hover:-translate-y-0.5"
          >
            Get Started Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center text-slate-600 text-sm">
          Built with Django, React, MongoDB &amp; AI — a full-stack support platform demo.
        </div>
      </footer>
    </div>
  );
}

export default Landing;