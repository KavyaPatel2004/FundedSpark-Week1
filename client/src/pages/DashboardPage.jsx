import { useState } from 'react';
import { Globe, KeyRound, Mail, ShieldCheck, User } from 'lucide-react';
import { Alert, Button, Modal } from '../components/common';
import { useAuth } from '../hooks/useAuth';

export function DashboardPage() {
  const { user, token, logout } = useAuth();
  const [tokenModalOpen, setTokenModalOpen] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Authenticated Session Active
          </span>
          <h1 className="mt-2 text-3xl font-bold text-white">Security Hub</h1>
          <p className="mt-1 text-sm text-slate-400">
            Welcome, {user?.name}. Your JWT session is verified and stored in localStorage.
          </p>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" icon={KeyRound} onClick={() => setTokenModalOpen(true)}>
            Inspect Session Token
          </Button>
          <Button variant="secondary" onClick={logout}>
            Sign Out
          </Button>
        </div>
      </div>

      <Alert
        variant="success"
        title="Authentication Verified"
        message={`Signed in as ${user?.role?.toUpperCase()} (${user?.email}).`}
        className="mb-6"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
            <User className="h-4 w-4 text-emerald-400" />
            Full Name
          </div>
          <p className="mt-2 text-base font-semibold text-white">{user?.name}</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
            <Mail className="h-4 w-4 text-emerald-400" />
            Email
          </div>
          <p className="mt-2 truncate text-base font-semibold text-white">{user?.email}</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
            <Globe className="h-4 w-4 text-emerald-400" />
            Country
          </div>
          <p className="mt-2 text-base font-semibold text-white">{user?.country}</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            Role
          </div>
          <p className="mt-2 text-base font-semibold capitalize text-emerald-400">{user?.role}</p>
        </div>
      </div>

      <Modal
        isOpen={tokenModalOpen}
        onClose={() => setTokenModalOpen(false)}
        title="Active JWT Session Details"
        footer={
          <Button variant="secondary" onClick={() => setTokenModalOpen(false)}>
            Close
          </Button>
        }
      >
        <p className="mb-2 text-xs text-slate-400">
          Stored in <code>localStorage.token</code> (24h expiry):
        </p>
        <div className="break-all rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-emerald-300">
          {token}
        </div>
      </Modal>
    </div>
  );
}
