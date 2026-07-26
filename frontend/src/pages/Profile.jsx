import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile, updateProfile } from '../services/profileService';

function Profile() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getProfile()
      .then((res) => {
        setUsername(res.data.username);
        setEmail(res.data.email);
        setRole(res.data.role);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);

    try {
      const payload = { username };
      if (newPassword) payload.password = newPassword;

      const res = await updateProfile(payload);
      localStorage.setItem('username', res.data.username);
      setMessage('Profile updated successfully!');
      setNewPassword('');
    } catch (err) {
      setError('Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base flex items-center justify-center">
        <p className="text-slate-500">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base font-body">
      <nav className="border-b border-white/10 bg-panel/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center gap-3">
          <button onClick={() => navigate('/dashboard')} className="text-slate-400 hover:text-white transition">
            ← Back
          </button>
          <h1 className="font-display text-xl font-semibold text-white">My Profile</h1>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="bg-panel border border-white/10 rounded-xl p-6">
          {message && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-4 py-2.5 rounded-lg mb-5 text-sm">
              {message}
            </div>
          )}
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 px-4 py-2.5 rounded-lg mb-5 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-1.5">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-base border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-cyan-glow transition"
                required
              />
            </div>

            <div>
              <label className="block text-slate-300 text-sm font-medium mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                disabled
                className="w-full px-4 py-2.5 rounded-lg bg-base border border-white/10 text-slate-500 cursor-not-allowed"
              />
              <p className="text-slate-600 text-xs mt-1">Email cannot be changed</p>
            </div>

            <div>
              <label className="block text-slate-300 text-sm font-medium mb-1.5">Role</label>
              <input
                type="text"
                value={role}
                disabled
                className="w-full px-4 py-2.5 rounded-lg bg-base border border-white/10 text-slate-500 cursor-not-allowed capitalize"
              />
            </div>

            <div>
              <label className="block text-slate-300 text-sm font-medium mb-1.5">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Leave blank to keep current password"
                className="w-full px-4 py-2.5 rounded-lg bg-base border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-glow transition"
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="bg-cyan-glow hover:bg-cyan-400 text-base font-semibold px-5 py-2.5 rounded-lg transition disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;