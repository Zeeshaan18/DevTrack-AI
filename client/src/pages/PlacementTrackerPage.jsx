import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Plus, Calendar, MapPin, DollarSign, Edit, Trash2, X, CheckCircle } from 'lucide-react';
import { getPlacementsApi, createPlacementApi, updatePlacementApi, deletePlacementApi } from '../services/placementService';
import toast from 'react-hot-toast';

const PlacementTrackerPage = () => {
  const [placements, setPlacements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlacement, setEditingPlacement] = useState(null);

  const [formData, setFormData] = useState({
    company: '',
    position: '',
    status: 'Applied',
    location: 'Remote',
    salaryRange: '$130k - $160k',
    notes: '',
  });

  const fetchPlacements = async () => {
    try {
      const data = await getPlacementsApi();
      setPlacements(data);
    } catch (err) {
      toast.error('Failed to load job application records');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlacements();
  }, []);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingPlacement(item);
      setFormData({
        company: item.company,
        position: item.position,
        status: item.status,
        location: item.location || 'Remote',
        salaryRange: item.salaryRange || '$130k - $160k',
        notes: item.notes || '',
      });
    } else {
      setEditingPlacement(null);
      setFormData({
        company: '',
        position: 'Senior Full Stack Developer',
        status: 'Applied',
        location: 'Remote',
        salaryRange: '$140k - $170k',
        notes: 'Submitted application via portal.',
      });
    }
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPlacement) {
        await updatePlacementApi(editingPlacement._id, formData);
        toast.success('Application status updated!');
      } else {
        await createPlacementApi(formData);
        toast.success('Application added to tracker!');
      }
      setModalOpen(false);
      fetchPlacements();
    } catch (err) {
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Remove this application record?')) {
      try {
        await deletePlacementApi(id);
        toast.success('Record removed');
        fetchPlacements();
      } catch (err) {
        toast.error('Delete failed');
      }
    }
  };

  const statuses = ['Applied', 'Screening', 'Interview', 'Offer', 'Rejected'];

  const getStatusBadge = (st) => {
    switch (st) {
      case 'Offer': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'Interview': return 'bg-brand-500/20 text-brand-400 border-brand-500/30';
      case 'Screening': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Rejected': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-slate-700/40 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-white text-slate-900">Placement & Job Tracker</h1>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">Track job applications, interview schedules, and compensation offers.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="gradient-btn px-5 py-3 rounded-2xl flex items-center justify-center gap-2 text-sm font-bold shadow-lg"
        >
          <Plus className="w-5 h-5" /> Track New Application
        </button>
      </div>

      {/* Applications List */}
      {loading ? (
        <div className="h-64 glass-card rounded-3xl animate-pulse"></div>
      ) : placements.length === 0 ? (
        <div className="glass-card p-12 text-center rounded-3xl text-slate-400 text-sm">
          No job applications tracked yet. Click above to add your first job application!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {placements.map((item) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 rounded-3xl border flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">{item.company}</h3>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusBadge(item.status)}`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-sm font-semibold text-brand-400 mb-3">{item.position}</p>

                <div className="space-y-2 text-xs text-slate-400 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" /> {item.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-3.5 h-3.5 text-slate-500" /> {item.salaryRange}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" /> Applied on {new Date(item.appliedDate).toLocaleDateString()}
                  </div>
                </div>

                {item.notes && (
                  <p className="text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-gray-800 leading-relaxed mb-4">
                    {item.notes}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-800">
                <button onClick={() => handleOpenModal(item)} className="p-2 text-slate-400 hover:text-brand-400 rounded-lg hover:bg-slate-800">
                  <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(item._id)} className="p-2 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="glass-card w-full max-w-lg p-6 sm:p-8 rounded-3xl border shadow-2xl relative">
              <button onClick={() => setModalOpen(false)} className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-2xl font-bold text-white mb-6">{editingPlacement ? 'Edit Application' : 'Track Job Application'}</h2>

              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Company Name</label>
                  <input type="text" required value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Position Title</label>
                  <input type="text" required value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Status Stage</label>
                    <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none">
                      {statuses.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Location</label>
                    <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Salary Range</label>
                  <input type="text" value={formData.salaryRange} onChange={(e) => setFormData({ ...formData, salaryRange: e.target.value })} className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Notes / Reminders</label>
                  <textarea rows={3} value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none" />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-semibold">Cancel</button>
                  <button type="submit" className="gradient-btn px-6 py-2.5 rounded-xl font-semibold">Save Record</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PlacementTrackerPage;
