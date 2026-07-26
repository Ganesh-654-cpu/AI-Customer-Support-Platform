import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { listTickets, createTicket, updateTicket } from '../services/ticketService';
import Badge from '../components/Badge';
import ThemeToggle from '../components/ThemeToggle';
import { useToast } from '../components/ToastContext';

function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    category: '',
    sentiment: '',
  });

  const username = localStorage.getItem('username');
  const role = localStorage.getItem('role');
  const navigate = useNavigate();

  const fetchTickets = async (currentFilters = filters) => {
    try {
      const res = await listTickets(currentFilters);
      setTickets(res.data);
    } catch (err) {
      setError('Failed to load tickets. Please login again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets(filters);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ search: '', status: '', priority: '', category: '', sentiment: '' });
  };

  const exportToCSV = () => {
    if (tickets.length === 0) {
      showToast('No tickets to export', 'error');
      return;
    }

    const headers = ['Title', 'Description', 'Status', 'Priority', 'Category', 'Sentiment', 'Customer Email', 'Created At'];
    const rows = tickets.map((t) => [
      t.title,
      t.description.replace(/,/g, ';'),
      t.status,
      t.priority,
      t.category,
      t.sentiment || 'N/A',
      t.customer_email,
      new Date(t.created_at).toLocaleString(),
    ]);

    const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `tickets_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('CSV exported successfully!', 'success');
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const handleStatusChange = async (ticketId, newStatus) => {
    try {
      await updateTicket(ticketId, { status: newStatus });
      fetchTickets();
      showToast('Ticket status updated!', 'success');
    } catch (err) {
      showToast('Failed to update ticket', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-base font-body">
      {/* Navbar */}
      <nav className="border-b border-white/10 bg-panel/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-glow animate-pulseRing"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-glow"></span>
            </span>
            <h1 className="font-display text-xl font-semibold text-white">
              Support Console
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button
              onClick={() => navigate('/analytics')}
              className="text-slate-400 hover:text-cyan-glow text-sm font-medium transition px-3 py-1.5 rounded-lg hover:bg-cyan-glow/10"
            >
              📊 Analytics
            </button>
            <div
              onClick={() => navigate('/profile')}
              className="text-right hidden sm:block cursor-pointer hover:opacity-80 transition"
            >
              <p className="text-white text-sm font-medium">{username}</p>
              <p className="text-slate-500 text-xs capitalize">{role}</p>
            </div>
            <button
              onClick={handleLogout}
              className="text-slate-400 hover:text-rose-400 text-sm font-medium transition px-3 py-1.5 rounded-lg hover:bg-rose-500/10"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">
              {role === 'customer' ? 'Your Tickets' : 'All Tickets'}
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              {tickets.length} ticket{tickets.length !== 1 ? 's' : ''} total
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={exportToCSV}
              disabled={tickets.length === 0}
              className="border border-white/10 text-slate-300 hover:text-white hover:border-white/20 font-medium px-4 py-2.5 rounded-lg transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              📥 Export CSV
            </button>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-cyan-glow hover:bg-cyan-400 text-base font-semibold px-5 py-2.5 rounded-lg transition shadow-lg shadow-cyan-glow/20 hover:-translate-y-0.5"
            >
              {showForm ? 'Cancel' : '+ New Ticket'}
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-panel border border-white/10 rounded-xl p-4 mb-6">
          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              placeholder="Search by title..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="flex-1 min-w-[180px] px-3 py-2 rounded-lg bg-base border border-white/10 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-glow"
            />

            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="px-3 py-2 rounded-lg bg-base border border-white/10 text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-glow"
            >
              <option value="">All Status</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>

            <select
              value={filters.priority}
              onChange={(e) => handleFilterChange('priority', e.target.value)}
              className="px-3 py-2 rounded-lg bg-base border border-white/10 text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-glow"
            >
              <option value="">All Priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>

            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="px-3 py-2 rounded-lg bg-base border border-white/10 text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-glow"
            >
              <option value="">All Category</option>
              <option value="billing">Billing</option>
              <option value="technical">Technical</option>
              <option value="general">General</option>
              <option value="account">Account</option>
            </select>

            <select
              value={filters.sentiment}
              onChange={(e) => handleFilterChange('sentiment', e.target.value)}
              className="px-3 py-2 rounded-lg bg-base border border-white/10 text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-glow"
            >
              <option value="">All Sentiment</option>
              <option value="positive">Positive</option>
              <option value="neutral">Neutral</option>
              <option value="negative">Negative</option>
            </select>

            {(filters.search || filters.status || filters.priority || filters.category || filters.sentiment) && (
              <button
                onClick={clearFilters}
                className="px-3 py-2 rounded-lg text-rose-400 text-sm hover:bg-rose-500/10 transition"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Create Ticket Form */}
        {showForm && (
          <CreateTicketForm
            onCreated={() => {
              setShowForm(false);
              fetchTickets();
            }}
          />
        )}

        {/* Tickets List */}
        {loading ? (
          <p className="text-slate-500 text-center py-12">Loading tickets...</p>
        ) : error ? (
          <p className="text-rose-400 text-center py-12">{error}</p>
        ) : tickets.length === 0 ? (
          <div className="text-center py-16 bg-panel rounded-xl border border-white/10">
            <p className="text-slate-400">No tickets yet.</p>
            <p className="text-slate-600 text-sm mt-1">Create your first ticket to get started.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                role={role}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TicketCard({ ticket, role, onStatusChange }) {
  const navigate = useNavigate();

  return (
    <div className="bg-panel border border-white/10 rounded-xl p-5 hover:border-white/20 transition animate-fadeUp">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-medium mb-1">{ticket.title}</h3>
          <p className="text-slate-500 text-sm line-clamp-2">{ticket.description}</p>
          <p className="text-slate-600 text-xs mt-2">
            {ticket.customer_email} &middot; {new Date(ticket.created_at).toLocaleString()}
          </p>
          <button
            onClick={() => navigate(`/chat/${ticket.id}`)}
            className="mt-3 text-cyan-glow text-sm font-medium hover:underline"
          >
            💬 Open Chat
          </button>
        </div>

        <div className="flex flex-col items-end gap-2 shrink-0">
          <div className="flex gap-1.5 flex-wrap justify-end">
            <Badge type="status" value={ticket.status} />
            <Badge type="priority" value={ticket.priority} />
            <Badge type="category" value={ticket.category} />
            {ticket.sentiment && <Badge type="sentiment" value={ticket.sentiment} />}
          </div>

          {role !== 'customer' && (
            <select
              value={ticket.status}
              onChange={(e) => onStatusChange(ticket.id, e.target.value)}
              className="text-xs bg-base border border-white/10 text-slate-300 rounded-lg px-2 py-1 mt-1 focus:outline-none focus:ring-1 focus:ring-cyan-glow"
            >
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          )}
        </div>
      </div>
    </div>
  );
}

function CreateTicketForm({ onCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await createTicket({ title, description, priority });
      setTitle('');
      setDescription('');
      setPriority('medium');
      onCreated();
      showToast('Ticket created successfully!', 'success');
    } catch (err) {
      setError('Failed to create ticket. Please try again.');
      showToast('Failed to create ticket', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-panel border border-white/10 rounded-xl p-6 mb-6 animate-fadeUp"
    >
      <h3 className="text-white font-medium mb-4">Create a new ticket</h3>

      {error && (
        <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 px-4 py-2.5 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-slate-300 text-sm font-medium mb-1.5">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Brief summary of the issue"
            className="w-full px-4 py-2.5 rounded-lg bg-base border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-glow transition"
            required
          />
        </div>

        <div>
          <label className="block text-slate-300 text-sm font-medium mb-1.5">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the issue in detail — AI will detect sentiment and category automatically"
            rows={3}
            className="w-full px-4 py-2.5 rounded-lg bg-base border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-glow transition resize-none"
            required
          />
        </div>

        <div>
          <label className="block text-slate-300 text-sm font-medium mb-1.5">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-base border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-cyan-glow transition"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="bg-cyan-glow hover:bg-cyan-400 text-base font-semibold px-5 py-2.5 rounded-lg transition disabled:opacity-50"
        >
          {submitting ? 'Creating...' : 'Create Ticket'}
        </button>
      </div>
    </form>
  );
}

export default Dashboard;