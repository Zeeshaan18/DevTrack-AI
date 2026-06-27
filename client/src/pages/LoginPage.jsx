import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await login(data);
      navigate('/dashboard');
    } catch (err) {}
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-8 rounded-3xl border border-gray-800/80 shadow-2xl backdrop-blur-xl"
    >
      <div className="text-center mb-8">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-3xl font-black shadow-lg shadow-brand-500/30 text-white">
          ⚡
        </div>
        <h2 className="text-3xl font-black tracking-tight gradient-text">Welcome Back</h2>
        <p className="text-sm text-slate-400 mt-2">Access your DevTrack AI workspace</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Email Address</label>
          <div className="relative">
            <Mail className="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="email"
              placeholder="alex@devtrack.ai"
              {...register('email', { required: 'Email is required' })}
              className="w-full pl-11 pr-4 py-3 bg-slate-900/80 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500 transition-all text-sm"
            />
          </div>
          {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Password</label>
          <div className="relative">
            <Lock className="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="password"
              placeholder="••••••••"
              {...register('password', { required: 'Password is required' })}
              className="w-full pl-11 pr-4 py-3 bg-slate-900/80 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500 transition-all text-sm"
            />
          </div>
          {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 px-4 gradient-btn rounded-xl flex items-center justify-center gap-2 font-semibold text-sm shadow-lg shadow-brand-500/25 mt-2"
        >
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <>
              <LogIn className="w-4 h-4" /> Sign In to DevTrack
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center text-xs text-slate-400">
        Don't have an account yet?{' '}
        <Link to="/register" className="text-brand-400 hover:text-brand-300 font-semibold underline underline-offset-4">
          Create Account
        </Link>
      </div>
    </motion.div>
  );
};

export default LoginPage;
