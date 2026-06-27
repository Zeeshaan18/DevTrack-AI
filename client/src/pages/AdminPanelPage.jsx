import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Users, FolderCode, FileText, BrainCircuit, Trash2, CheckCircle } from 'lucide-react';
import { getUsersApi, deleteUserApi, getSystemStatsApi } from '../services/adminService';
import toast from 'react-hot-toast';

const AdminPanelPage = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [uData, sData] = await Promise.all([getUsersApi(), getSystemStatsApi()]);
      setUsers(uData);
      setStats(sData);
    } catch (err) {
      toast.error('Failed to load admin telemetry');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteUser = async (id) => {
    if (window.confirm('Delete user account permanently?')) {
      try {
        await deleteUserApi(id);
        toast.success('User account removed');
        fetchData();
      } catch (err) {
        toast.error('Failed to remove user');
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight dark:text-white text-slate-900 flex items-center gap-3">
          <ShieldAlert className="w-8 h-8 text-amber-500" /> System Admin Control Panel
        </h1>
        <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">Platform telemetry metrics, database statistics, and user account governance.</p>
      </div>

      {/* Metric Stat Cards */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="glass-card p-5 rounded-2xl border">
            <span className="text-xs text-slate-400 font-semibold uppercase">Registered Users</span>
            <h3 className="text-2xl font-black text-white mt-1">{stats.totalUsers}</h3>
          </div>
          <div className="glass-card p-5 rounded-2xl border">
            <span className="text-xs text-slate-400 font-semibold uppercase">Total Projects</span>
            <h3 className="text-2xl font-black text-white mt-1">{stats.totalProjects}</h3>
          </div>
          <div className="glass-card p-5 rounded-2xl border">
            <span className="text-xs text-slate-400 font-semibold uppercase">Resumes Parsed</span>
            <h3 className="text-2xl font-black text-white mt-1">{stats.totalResumes}</h3>
          </div>
          <div className="glass-card p-5 rounded-2xl border">
            <span className="text-xs text-slate-400 font-semibold uppercase">Mock Assessments</span>
            <h3 className="text-2xl font-black text-white mt-1">{stats.totalInterviews}</h3>
          </div>
        </div>
      )}

      {/* Users Governance Table */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Users className="w-5 h-5 text-brand-500" /> User Accounts Management
        </h2>

        {loading ? (
          <div className="h-48 animate-pulse bg-slate-800 rounded-2xl"></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-900/80 text-slate-400 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 rounded-l-xl">User Name</th>
                  <th className="px-4 py-3">Email Address</th>
                  <th className="px-4 py-3">Role Privilege</th>
                  <th className="px-4 py-3">Joined Date</th>
                  <th className="px-4 py-3 text-right rounded-r-xl">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-slate-900/40">
                    <td className="px-4 py-3.5 font-bold text-white">{u.name}</td>
                    <td className="px-4 py-3.5 text-slate-400">{u.email}</td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold capitalize ${u.role === 'admin' ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-300'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3.5 text-right">
                      <button onClick={() => handleDeleteUser(u._id)} className="p-2 text-red-400 hover:bg-red-950/40 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanelPage;
