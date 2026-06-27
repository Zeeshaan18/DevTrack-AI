import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Github, ExternalLink, Trash2, Edit, X, Image as ImageIcon, Sparkles } from 'lucide-react';
import { getProjectsApi, createProjectApi, updateProjectApi, deleteProjectApi } from '../services/projectService';
import toast from 'react-hot-toast';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    githubLink: '',
    liveDemo: '',
    screenshotUrl: '',
  });

  const fetchProjects = async (query = '') => {
    try {
      const data = await getProjectsApi(query);
      setProjects(data);
    } catch (err) {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchProjects(searchQuery), 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleOpenModal = (project = null) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        title: project.title,
        description: project.description,
        technologies: project.technologies ? project.technologies.join(', ') : '',
        githubLink: project.githubLink || '',
        liveDemo: project.liveDemo || '',
        screenshotUrl: project.screenshot?.url || '',
      });
    } else {
      setEditingProject(null);
      setFormData({
        title: '',
        description: '',
        technologies: 'React 19, Node.js, Express, MongoDB, Tailwind CSS',
        githubLink: 'https://github.com',
        liveDemo: 'https://example.com',
        screenshotUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      });
    }
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProject) {
        await updateProjectApi(editingProject._id, formData);
        toast.success('Project updated successfully!');
      } else {
        await createProjectApi(formData);
        toast.success('Project created successfully!');
      }
      setModalOpen(false);
      fetchProjects(searchQuery);
    } catch (err) {
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await deleteProjectApi(id);
        toast.success('Project removed');
        fetchProjects(searchQuery);
      } catch (err) {
        toast.error('Delete failed');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-white text-slate-900">Developer Projects Showcase</h1>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">Manage and showcase your engineering software builds.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="gradient-btn px-5 py-3 rounded-2xl flex items-center justify-center gap-2 text-sm font-bold shadow-lg shadow-brand-500/25"
        >
          <Plus className="w-5 h-5" /> Add New Project
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-4 top-3.5 text-slate-400" />
        <input
          type="text"
          placeholder="Search projects by title, stack keywords, or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/80 dark:bg-gray-900/80 border border-slate-200 dark:border-gray-800 focus:outline-none focus:border-brand-500 text-sm shadow-sm"
        />
      </div>

      {/* Grid of Projects */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map((n) => (
            <div key={n} className="h-64 glass-card rounded-3xl animate-pulse"></div>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-16 glass-card rounded-3xl">
          <p className="text-slate-400 text-sm">No projects found. Create your first project showcase!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj) => (
            <motion.div
              key={proj._id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-3xl overflow-hidden border flex flex-col justify-between group"
            >
              <div>
                {/* Project Image banner */}
                <div className="h-48 w-full overflow-hidden relative bg-gray-900">
                  <img
                    src={proj.screenshot?.url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {proj.featured && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-brand-600/90 text-white text-xs font-bold shadow-md backdrop-blur-md flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Featured Build
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold dark:text-white text-slate-900">{proj.title}</h3>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenModal(proj)}
                        className="p-2 text-slate-400 hover:text-brand-400 rounded-lg hover:bg-slate-800/40"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(proj._id)}
                        className="p-2 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800/40"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">{proj.description}</p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.technologies?.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-semibold border border-brand-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Links Footer */}
              <div className="px-6 py-4 border-t border-slate-200/60 dark:border-gray-800/60 flex items-center justify-between bg-slate-50/50 dark:bg-gray-900/50">
                <div className="flex items-center gap-4 text-xs font-medium">
                  {proj.githubLink && (
                    <a
                      href={proj.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" /> Code
                    </a>
                  )}
                  {proj.liveDemo && (
                    <a
                      href={proj.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-brand-400 hover:text-brand-300 font-semibold"
                    >
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card w-full max-w-lg p-6 sm:p-8 rounded-3xl border shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-2xl font-bold dark:text-white text-slate-900 mb-6">
                {editingProject ? 'Edit Project' : 'Add New Project'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Project Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Description</label>
                  <textarea
                    rows={3}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Technologies (Comma separated)</label>
                  <input
                    type="text"
                    required
                    value={formData.technologies}
                    onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">GitHub Link</label>
                    <input
                      type="url"
                      value={formData.githubLink}
                      onChange={(e) => setFormData({ ...formData, githubLink: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Live Demo URL</label>
                    <input
                      type="url"
                      value={formData.liveDemo}
                      onChange={(e) => setFormData({ ...formData, liveDemo: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Screenshot Image URL</label>
                  <input
                    type="url"
                    value={formData.screenshotUrl}
                    onChange={(e) => setFormData({ ...formData, screenshotUrl: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="gradient-btn px-6 py-2.5 rounded-xl font-semibold">
                    Save Project
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectsPage;
