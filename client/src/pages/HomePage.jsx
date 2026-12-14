import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Globe,
  KeyRound,
  ShieldCheck,
  TrendingUp,
  UserPlus,
} from 'lucide-react';
import { authApi } from '../api/authApi';
import { Alert, Button, Modal } from '../components/common';
import { useAuth } from '../hooks/useAuth';

export function HomePage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [health, setHealth] = useState({ status: 'checking', timestamp: null });
  const [securityModalOpen, setSecurityModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    authApi
      .getHealth()
      .then((data) => {
        if (active) {
          setHealth({ status: data.status || 'ok', timestamp: data.timestamp });
        }
      })
      .catch(() => {
        if (active) {
          setHealth({ status: 'offline', timestamp: null });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <Activity className="h-3.5 w-3.5" />
            <span>
              API Health:{' '}
              {health.status === 'ok'
                ? 'Operational (200 OK)'
                : health.status === 'checking'
                ? 'Checking...'
                : 'Unavailable'}
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Capitalize Your Edge with{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              FundedSpark
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Access institutional-grade proprietary trading evaluations, transparent risk analytics,
            and our unified Trader &amp; Admin Security Hub.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {isAuthenticated ? (
              <Button size="lg" icon={ShieldCheck} onClick={() => navigate('/dashboard')}>
                Open Security Hub
              </Button>
            ) : (
              <>
                <Button size="lg" icon={UserPlus} onClick={() => navigate('/register')}>
                  Register as Trader
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  icon={KeyRound}
                  onClick={() => navigate('/login')}
                >
                  Trader / Admin Login
                </Button>
              </>
            )}
            <Button variant="ghost" size="lg" onClick={() => setSecurityModalOpen(true)}>
              Security Architecture <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {health.status === 'offline' && (
            <Alert
              variant="warning"
              title="Backend API offline"
              message="Start the Express server on the configured API port to enable live registration and authentication."
            />
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="mb-3 inline-flex rounded-xl bg-emerald-500/15 p-2.5 text-emerald-400">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h2 className="text-base font-semibold text-white">Funded Evaluations</h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Streamlined onboarding for global traders ready to prove disciplined risk management.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="mb-3 inline-flex rounded-xl bg-cyan-500/15 p-2.5 text-cyan-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="text-base font-semibold text-white">Security Hub</h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Bcrypt (10 salt rounds) password hashing paired with signed 24-hour JWT session tokens.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:col-span-2">
            <div className="mb-3 inline-flex rounded-xl bg-indigo-500/15 p-2.5 text-indigo-400">
              <Globe className="h-5 w-5" />
            </div>
            <h2 className="text-base font-semibold text-white">Global Trader &amp; Admin Access</h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Role-aware authentication supporting both Trader accounts and Admin oversight portals
              over Helmet-hardened Express APIs.
            </p>
          </div>
        </div>
      </div>

      <Modal
        isOpen={securityModalOpen}
        onClose={() => setSecurityModalOpen(false)}
        title="FundedSpark Security Architecture"
        footer={
          <Button variant="secondary" onClick={() => setSecurityModalOpen(false)}>
            Close
          </Button>
        }
      >
        <ul className="space-y-2.5 text-slate-300">
          <li>• Express API protected with Helmet HTTP security headers and CORS policy.</li>
          <li>• Passwords salted and hashed with Bcrypt using 10 salt rounds prior to storage.</li>
          <li>• Stateless JWT authentication tokens issued with a 24-hour expiration window.</li>
          <li>• Input validation enforced across both React client views and Express controllers.</li>
        </ul>
      </Modal>
    </div>
  );
}
