import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { ArrowRight, Code2, Sparkles } from 'lucide-react';
import { Button, Card, Field } from '../components/ui';

export const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post('/auth/register', formData);

      alert(response.data.message);

      navigate('/login');
    } catch (error) {
      alert(error.response?.data?.message || 'Registration Failed');
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_440px] lg:items-center">
      <div className="hidden lg:block">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-violet-200">
          <Sparkles size={14} /> Make your work discoverable
        </div>
        <h1 className="mt-6 max-w-lg text-6xl font-black leading-[.95] tracking-tight text-white">
          Your work deserves a <span className="text-cyan-300">home.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-8 text-slate-400">
          Create a profile that is more than a résumé: a living space for projects, ideas, and
          people you build with.
        </p>
        <div className="mt-10 grid max-w-md grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
            <Code2 className="text-cyan-300" size={20} />
            <p className="mt-5 text-2xl font-black text-white">Ship</p>
            <p className="mt-1 text-sm text-slate-500">Showcase real work</p>
          </div>
          <div className="mt-8 rounded-2xl border border-white/8 bg-white/5 p-4">
            <Sparkles className="text-violet-300" size={20} />
            <p className="mt-5 text-2xl font-black text-white">Connect</p>
            <p className="mt-1 text-sm text-slate-500">Meet your people</p>
          </div>
        </div>
      </div>
      <Card className="p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-xs font-extrabold uppercase tracking-[.14em] text-cyan-300">
            Join DevConnect
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white">Create your space.</h1>
          <p className="mt-2 text-slate-500">
            Set up your account first. You can complete your profile after signing in.
          </p>
        </div>

        <form onSubmit={handleRegister} className="grid gap-4">
          <Field label="Username">
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </Field>

          <Field label="Email">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </Field>

          <Field label="Password">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </Field>

          <Button type="submit" size="lg" className="w-full">
            Register <ArrowRight size={17} />
          </Button>
        </form>

        <p className="mt-5 border-t border-white/8 pt-5 text-sm text-slate-500">
          Already have an account?{' '}
          <Link className="font-bold text-white" to="/login">
            Login
          </Link>
        </p>
      </Card>
    </div>
  );
};
