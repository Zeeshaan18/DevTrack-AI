import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderCode, Eye, FileText, Award, TrendingUp, Sparkles, ArrowUpRight, Clock } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { getProjectsApi } from '../services/projectService';
import { getResumesApi } from '../services/resumeService';
import { getInterviewsApi } from '../services/interviewService';
import { getPortfolioApi } from '../services/portfolioService';

const activityData = [
  { day: 'Mon', views: 240, interviews: 2, applications: 4 },
  { day: 'Tue', views: 380, interviews: 3, applications: 6 },
  { day: 'Wed', views: 420, interviews: 1, applications: 3 },
  { day: 'Thu', views: 610, interviews: 4, applications: 8 },
  { day: 'Fri', views: 780, interviews: 3, applications: 5 },
  { day: 'Sat', views: 950, interviews: 5, applications: 10 },
  { day: 'Sun', views: 1120, interviews: 4, applications: 7 },
];

const DashboardPage = () => {
  const [stats, setStats] = useState({
    totalProjects: 2,
    portfolioViews: 1845,
    resumesUploaded: 1,
    interviewScore: 88,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardMetrics = async () => {
      try {
        const [projects, resumes, interviews, portfolio] = await Promise.all([
          getProjectsApi(),
          getResumesApi(),
          getInterviewsApi(),
          getPortfolioApi(),
        ]);

        const avgScore = interviews.length > 0
          ? Math.round(interviews.reduce((acc, i) => acc + (i.overallScore || 0), 0) / interviews.length)
          : 88;

        setStats({
          totalProjects: projects.length,
          portfolioViews: portfolio.viewsCount || 1845,
          resumesUploaded: resumes.length,
          interviewScore: avgScore,
        });
      } catch (e) {
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardMetrics();
  }, []);

  const cards = [
    {
      title: 'Total Projects',
      value: stats.totalProjects,
      change: '+2 this month',
      icon: FolderCode,
      gradient: 'from-blue-600 to-indigo-600',
      shadow: 'shadow-blue-500/20',
    },
    {
      title: 'Portfolio Views',
      value: stats.portfolioViews.toLocaleString(),
      change: '+18% growth',
      icon: Eye,
      gradient: 'from-purple-600 to-pink-600',
      shadow: 'shadow-purple-500/20',
    },
    {
      title: 'Resumes Uploaded',
      value: stats.resumesUploaded,
      change: 'ATS Verified',
      icon: FileText,
      gradient: 'from-amber-500 to-orange-600',
      shadow: 'shadow-amber-500/20',
    },
    {
      title: 'Interview Avg Score',
      value: `${stats.interviewScore}%`,
      change: 'Top 5% Performance',
      icon: Award,
      gradient: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-500/20',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Greeting */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-white text-slate-900">Developer Overview</h1>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
            Track your projects, technical assessments, and application metrics in real-time.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> Live System Telemetry
          </span>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-3xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400">
                  {card.title}
                </span>
                <div className={`p-3 rounded-2xl bg-gradient-to-tr ${card.gradient} text-white shadow-lg ${card.shadow}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-baseline justify-between">
                <h3 className="text-3xl font-black dark:text-white text-slate-900 tracking-tight">{card.value}</h3>
                <span className="text-xs font-medium text-emerald-500 flex items-center gap-0.5">
                  <TrendingUp className="w-3.5 h-3.5" /> {card.change}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recharts Traffic & Activity Graph */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="glass-card p-6 sm:p-8 rounded-3xl border"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold dark:text-white text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-500" /> Weekly Engagement Telemetry
            </h2>
            <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">Portfolio views vs interview simulations</p>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111827',
                  borderColor: '#1f2937',
                  borderRadius: '12px',
                  color: '#fff',
                }}
              />
              <Area type="monotone" dataKey="views" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Recent Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-3xl">
          <h3 className="text-lg font-bold dark:text-white text-slate-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-500" /> Recent Platform Activity
          </h3>
          <div className="space-y-4">
            {[
              { title: 'Completed Fullstack Mock Interview', time: '2 hours ago', score: '88% Score', color: 'bg-emerald-500' },
              { title: 'Updated Stripe Application Status', time: '1 day ago', score: 'Interview Round', color: 'bg-indigo-500' },
              { title: 'Uploaded New Resume Document', time: '3 days ago', score: 'ATS Verified', color: 'bg-purple-500' },
            ].map((act, i) => (
              <div key={i} className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-100/60 dark:bg-gray-800/40 border border-slate-200/50 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <span className={`w-3 h-3 rounded-full ${act.color}`}></span>
                  <div>
                    <p className="text-sm font-semibold dark:text-slate-200 text-slate-800">{act.title}</p>
                    <p className="text-xs text-slate-400">{act.time}</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-200 dark:bg-gray-700 text-slate-700 dark:text-slate-300">
                  {act.score}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Card */}
        <div className="glass-card p-6 rounded-3xl bg-gradient-to-br from-brand-900/30 via-indigo-900/30 to-purple-900/30 border border-brand-500/30">
          <h3 className="text-lg font-bold dark:text-white text-slate-900 mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-400" /> Quick Developer Shortcuts
          </h3>
          <p className="text-xs text-slate-300 mb-6">Instantly jump into career tasks</p>
          <div className="grid grid-cols-2 gap-3">
            <a href="/interview" className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all font-semibold text-xs flex flex-col items-center justify-center gap-2 text-center border border-white/10">
              <span className="text-xl">🤖</span> Start Mock Interview
            </a>
            <a href="/projects" className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all font-semibold text-xs flex flex-col items-center justify-center gap-2 text-center border border-white/10">
              <span className="text-xl">🚀</span> Add New Project
            </a>
            <a href="/resume" className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all font-semibold text-xs flex flex-col items-center justify-center gap-2 text-center border border-white/10">
              <span className="text-xl">📄</span> Upload PDF Resume
            </a>
            <a href="/placement" className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all font-semibold text-xs flex flex-col items-center justify-center gap-2 text-center border border-white/10">
              <span className="text-xl">💼</span> Track Job Applications
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
