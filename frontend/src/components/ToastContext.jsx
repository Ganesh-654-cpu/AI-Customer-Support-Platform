import { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <Toast key={toast.id} message={toast.message} type={toast.type} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function Toast({ message, type }) {
  const styles = {
    success: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
    error: 'bg-rose-500/10 border-rose-500/30 text-rose-300',
    info: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-glow',
  };

  const icons = { success: '✓', error: '✕', info: 'ℹ' };

  return (
    <div className={`animate-fadeUp flex items-center gap-2 px-4 py-3 rounded-lg border backdrop-blur-sm shadow-lg min-w-[240px] ${styles[type]}`}>
      <span className="font-bold">{icons[type]}</span>
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
}

export function useToast() {
  return useContext(ToastContext);
}