function AuthLayout({ children }) {
  return (
    <div className="min-h-screen w-full bg-base font-body flex overflow-hidden">
      {/* LEFT — Branding Panel (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center px-16 overflow-hidden">
        {/* Ambient animated blobs */}
        <div className="absolute top-0 -left-20 w-96 h-96 bg-cyan-glow/30 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-glow/20 rounded-full blur-3xl animate-blob [animation-delay:3s]"></div>

        <div className="relative z-10 max-w-md">
          {/* Live signal indicator */}
          <div className="flex items-center gap-2 mb-8">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-glow animate-pulseRing"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-glow"></span>
            </span>
            <span className="text-cyan-glow text-sm font-medium tracking-wide uppercase">
              Live AI Monitoring
            </span>
          </div>

          <h1 className="font-display text-5xl font-semibold text-white leading-tight mb-4">
            Every ticket,<br />
            <span className="text-cyan-glow">understood</span> before<br />
            you open it.
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            Sentiment and category are detected the moment a ticket lands —
            your team responds to what matters first.
          </p>

          {/* Stat row */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-white/10">
            <div>
              <p className="font-display text-2xl font-semibold text-white">AI</p>
              <p className="text-slate-500 text-sm">Auto-triage</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-white">24/7</p>
              <p className="text-slate-500 text-sm">Real-time</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-white">Secure</p>
              <p className="text-slate-500 text-sm">JWT Auth</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT — Form Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 relative">
        <div className="absolute inset-0 lg:hidden">
          <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-glow/20 rounded-full blur-3xl animate-blob"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-violet-glow/20 rounded-full blur-3xl animate-blob [animation-delay:2s]"></div>
        </div>

        <div className="relative z-10 w-full max-w-sm animate-fadeUp">
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;