import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileText, CheckCircle, Trash2, Eye, X, Sparkles, AlertCircle } from 'lucide-react';
import { getResumesApi, uploadResumeApi, deleteResumeApi } from '../services/resumeService';
import toast from 'react-hot-toast';

const ResumePage = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);

  const fetchResumes = async () => {
    try {
      const data = await getResumesApi();
      setResumes(data);
    } catch (err) {
      toast.error('Failed to load resume documents');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error('Please upload a valid PDF document');
      return;
    }

    const formData = new FormData();
    formData.append('resume', file);

    setUploading(true);
    try {
      await uploadResumeApi(formData);
      toast.success('Resume uploaded & analyzed by AI parser!');
      fetchResumes();
    } catch (err) {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this resume document?')) {
      try {
        await deleteResumeApi(id);
        toast.success('Resume deleted');
        fetchResumes();
      } catch (err) {
        toast.error('Delete failed');
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight dark:text-white text-slate-900">Resume & Skill Parser</h1>
        <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
          Upload your developer resume in PDF format for automated skill mapping and preview.
        </p>
      </div>

      {/* Drag & Drop Upload Zone */}
      <div className="glass-card p-8 sm:p-12 rounded-3xl border-2 border-dashed border-brand-500/40 text-center relative overflow-hidden group hover:border-brand-500 transition-colors">
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileUpload}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className="flex flex-col items-center justify-center gap-4 pointer-events-none">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-brand-500/30 group-hover:scale-110 transition-transform duration-300">
            <UploadCloud className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold dark:text-white text-slate-900">
              {uploading ? 'Analyzing PDF with DevTrack AI...' : 'Drop your PDF Resume here or browse'}
            </h3>
            <p className="text-xs text-slate-400 mt-1">Supports PDF files up to 10MB</p>
          </div>
          {uploading && (
            <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mt-2"></div>
          )}
        </div>
      </div>

      {/* Uploaded Resumes List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold dark:text-white text-slate-900 flex items-center gap-2">
          <FileText className="w-5 h-5 text-brand-500" /> Uploaded Developer Resumes
        </h2>

        {loading ? (
          <div className="h-32 glass-card rounded-3xl animate-pulse"></div>
        ) : resumes.length === 0 ? (
          <div className="glass-card p-8 rounded-3xl text-center text-slate-400 text-sm">
            No resume uploaded yet. Use the upload box above.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {resumes.map((res) => (
              <motion.div
                key={res._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 rounded-3xl border flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-red-500/10 text-red-500 border border-red-500/20">
                    <FileText className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold dark:text-white text-slate-900">{res.fileName}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Uploaded on {new Date(res.uploadedAt || Date.now()).toLocaleDateString()} •{' '}
                      {(res.fileSize / 1024).toFixed(0)} KB
                    </p>

                    {/* Extracted skills pills */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="text-xs font-bold text-brand-400 flex items-center gap-1 mr-1">
                        <Sparkles className="w-3 h-3" /> Extracted Skills:
                      </span>
                      {res.skillsExtracted?.map((skill, i) => (
                        <span key={i} className="px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 text-xs font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end md:self-center">
                  <button
                    onClick={() => setPreviewUrl(res.fileUrl)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-4 h-4" /> Preview
                  </button>
                  <button
                    onClick={() => handleDelete(res._id)}
                    className="p-2 rounded-xl text-red-400 hover:bg-red-950/50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* PDF Preview Modal */}
      <AnimatePresence>
        {previewUrl && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card w-full max-w-4xl h-[85vh] p-6 rounded-3xl border shadow-2xl flex flex-col relative"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-800">
                <h3 className="text-lg font-bold dark:text-white text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-brand-500" /> Resume Document Viewer
                </h3>
                <button
                  onClick={() => setPreviewUrl(null)}
                  className="p-2 rounded-xl text-slate-400 hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 mt-4 rounded-2xl overflow-hidden bg-slate-900">
                <iframe src={previewUrl} title="Resume Viewer" className="w-full h-full border-0"></iframe>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ResumePage;
