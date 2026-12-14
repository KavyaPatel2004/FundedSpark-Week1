import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, Shield, UserCheck } from 'lucide-react';
import { Alert, Button, FormCard, Input } from '../components/common';
import { useAuth } from '../hooks/useAuth';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [portal, setPortal] = useState('trader');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login({
        email: email.trim(),
        password,
        portal,
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please verify your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-8.5rem)] items-center justify-center px-4 py-12">
      <FormCard
        badge={portal === 'admin' ? 'Admin Security Hub' : 'Trader Portal'}
        title={portal === 'admin' ? 'Admin Sign In' : 'Welcome Back, Trader'}
        subtitle="Authenticate to access your FundedSpark security session."
        footer={
          <span>
            New to FundedSpark?{' '}
            <Link to="/register" className="font-semibold text-emerald-400 hover:text-emerald-300">
              Create a trader account
            </Link>
          </span>
        }
      >
        <div
          className="mb-5 grid grid-cols-2 gap-2 rounded-xl border border-slate-800 bg-slate-950/70 p-1"
          role="tablist"
          aria-label="Login portal type"
        >
          <button
            type="button"
            role="tab"
            aria-selected={portal === 'trader'}
            onClick={() => {
              setPortal('trader');
              setError('');
            }}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition ${
              portal === 'trader'
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" />
            Trader Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={portal === 'admin'}
            onClick={() => {
              setPortal('admin');
              setError('');
            }}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition ${
              portal === 'admin'
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Shield className="h-3.5 w-3.5" />
            Admin Login
          </button>
        </div>

        {error && <Alert variant="error" message={error} onClose={() => setError('')} className="mb-5" />}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            id="login-email"
            name="email"
            type="email"
            label="Email Address"
            placeholder="trader@fundedspark.com"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />

          <Input
            id="login-password"
            name="password"
            type="password"
            label="Password"
            placeholder="Enter your password"
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />

          <div className="flex items-center justify-end">
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-emerald-400 hover:text-emerald-300"
            >
              Forgot your password?
            </Link>
          </div>

          <Button type="submit" fullWidth loading={submitting} size="lg">
            {portal === 'admin' ? 'Sign In to Admin Hub' : 'Sign In to Trader Portal'}
          </Button>
        </form>
      </FormCard>
    </div>
  );
}
