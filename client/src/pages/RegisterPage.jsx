import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await registerUser(data);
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
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-3xl font-black shadow-lg shadow-purple-500/30 text-white">
          ⚡
        </div>
        <h2 className="text-3xl font-black tracking-tight gradient-text">Join DevTrack AI</h2>
        <p className="text-sm text-slate-400 mt-2">Start managing your developer career OS</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Full Name</label>
          <div className="relative">
            <User className="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Alex Morgan"
              {...register('name', { required: 'Full Name is required' })}
              className="w-full pl-11 pr-4 py-3 bg-slate-900/80 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-all text-sm"
            />
          </div>
          {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Email Address</label>
          <div className="relative">
            <Mail className="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="email"
              placeholder="alex@devtrack.ai"
              {...register('email', { required: 'Email is required' })}
              className="w-full pl-11 pr-4 py-3 bg-slate-900/80 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-all text-sm"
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
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
              })}
              className="w-full pl-11 pr-4 py-3 bg-slate-900/80 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-all text-sm"
            />
          </div>
          {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl flex items-center justify-center gap-2 font-semibold text-sm shadow-lg shadow-purple-500/25 mt-2 active:scale-95 transition-all"
        >
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <>
              <UserPlus className="w-4 h-4" /> Create Free Account
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center text-xs text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="text-purple-400 hover:text-purple-300 font-semibold underline underline-offset-4">
          Sign In
        </Link>
      </div>
    </motion.div>
  );
};

export default RegisterPage;
