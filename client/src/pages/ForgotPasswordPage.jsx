import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { authApi } from '../api/authApi';
import { Alert, Button, FormCard, Input } from '../components/common';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await authApi.forgotPassword({ email: email.trim() });
      setSuccess(
        data.message ||
          'If an account exists for that email address, password reset instructions have been sent.'
      );
      setEmail('');
    } catch (err) {
      setError(err.message || 'Unable to process password reset request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-8.5rem)] items-center justify-center px-4 py-12">
      <FormCard
        badge="Account Recovery"
        title="Reset Your Password"
        subtitle="Enter your registered email address and we will issue recovery instructions."
        footer={
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 font-medium text-emerald-400 hover:text-emerald-300"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Sign In
          </Link>
        }
      >
        {error && <Alert variant="error" message={error} onClose={() => setError('')} className="mb-5" />}
        {success && (
          <Alert variant="success" title="Request Received" message={success} className="mb-5" />
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            id="forgot-email"
            name="email"
            type="email"
            label="Registered Email"
            placeholder="trader@fundedspark.com"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />

          <Button type="submit" fullWidth loading={submitting} size="lg">
            Send Reset Instructions
          </Button>
        </form>
      </FormCard>
    </div>
  );
}
