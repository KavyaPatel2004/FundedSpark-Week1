import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Globe, Lock, Mail, User } from 'lucide-react';
import { Alert, Button, FormCard, Input } from '../components/common';
import { useAuth } from '../hooks/useAuth';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    country: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Full name is required (min 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters long.';
    }
    if (!formData.country.trim() || formData.country.trim().length < 2) {
      errors.country = 'Country is required.';
    }
    return errors;
  };

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    if (error) setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setError('Please fix the highlighted fields before continuing.');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        country: formData.country.trim(),
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-8.5rem)] items-center justify-center px-4 py-12">
      <FormCard
        badge="Trader Onboarding"
        title="Create Your Account"
        subtitle="Join FundedSpark and get instant access to your secure trader profile."
        footer={
          <span>
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-emerald-400 hover:text-emerald-300">
              Sign in here
            </Link>
          </span>
        }
      >
        {error && <Alert variant="error" message={error} onClose={() => setError('')} className="mb-5" />}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            id="register-name"
            name="name"
            type="text"
            label="Full Name"
            placeholder="Alex Morgan"
            icon={User}
            value={formData.name}
            onChange={handleChange('name')}
            error={fieldErrors.name}
            required
            autoComplete="name"
          />

          <Input
            id="register-email"
            name="email"
            type="email"
            label="Email Address"
            placeholder="alex@example.com"
            icon={Mail}
            value={formData.email}
            onChange={handleChange('email')}
            error={fieldErrors.email}
            required
            autoComplete="email"
          />

          <Input
            id="register-password"
            name="password"
            type="password"
            label="Password"
            placeholder="Minimum 8 characters"
            hint="Must be at least 8 characters."
            icon={Lock}
            value={formData.password}
            onChange={handleChange('password')}
            error={fieldErrors.password}
            required
            autoComplete="new-password"
          />

          <Input
            id="register-country"
            name="country"
            type="text"
            label="Country"
            placeholder="United Kingdom"
            icon={Globe}
            value={formData.country}
            onChange={handleChange('country')}
            error={fieldErrors.country}
            required
            autoComplete="country-name"
          />

          <Button type="submit" fullWidth loading={submitting} size="lg">
            Create Trader Account
          </Button>
        </form>
      </FormCard>
    </div>
  );
}
