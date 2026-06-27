import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Code, GraduationCap, Briefcase, Award, Share2, Save, Sparkles, Plus, Trash2 } from 'lucide-react';
import { getPortfolioApi, updatePortfolioApi } from '../services/portfolioService';
import toast from 'react-hot-toast';

const PortfolioPage = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [portfolio, setPortfolio] = useState({
    personalInfo: { headline: '', location: '', bio: '', phone: '', website: '' },
    skills: [],
    education: [],
    experience: [],
    certificates: [],
    socialLinks: { github: '', linkedin: '', twitter: '', portfolio: '' },
  });

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const data = await getPortfolioApi();
        setPortfolio(data);
      } catch (err) {
        toast.error('Failed to load portfolio details');
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updatePortfolioApi(portfolio);
      toast.success('Portfolio updated successfully!');
    } catch (err) {
      toast.error('Failed to save portfolio changes');
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'skills', label: 'Skills & Stack', icon: Code },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'social', label: 'Social Links', icon: Share2 },
  ];

  if (loading) {
    return <div className="h-96 glass-card rounded-3xl animate-pulse"></div>;
  }

  return (
    <div className="space-y-8">
      {/* Header & Save Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-white text-slate-900">Portfolio Profile Showcase</h1>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">Configure public portfolio details, experience, and verified credentials.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="gradient-btn px-6 py-3 rounded-2xl flex items-center justify-center gap-2 text-sm font-bold shadow-lg shadow-brand-500/25"
        >
          {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <><Save className="w-4 h-4" /> Save Portfolio</>}
        </button>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200/60 dark:border-gray-800/60">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border">
        {/* Personal Info Tab */}
        {activeTab === 'personal' && (
          <div className="space-y-4 max-w-2xl text-sm">
            <h3 className="text-lg font-bold dark:text-white text-slate-900 mb-4">Personal Details & Bio</h3>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Headline</label>
              <input
                type="text"
                value={portfolio.personalInfo?.headline || ''}
                onChange={(e) => setPortfolio({ ...portfolio, personalInfo: { ...portfolio.personalInfo, headline: e.target.value } })}
                className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Location</label>
                <input
                  type="text"
                  value={portfolio.personalInfo?.location || ''}
                  onChange={(e) => setPortfolio({ ...portfolio, personalInfo: { ...portfolio.personalInfo, location: e.target.value } })}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Phone</label>
                <input
                  type="text"
                  value={portfolio.personalInfo?.phone || ''}
                  onChange={(e) => setPortfolio({ ...portfolio, personalInfo: { ...portfolio.personalInfo, phone: e.target.value } })}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Bio Summary</label>
              <textarea
                rows={4}
                value={portfolio.personalInfo?.bio || ''}
                onChange={(e) => setPortfolio({ ...portfolio, personalInfo: { ...portfolio.personalInfo, bio: e.target.value } })}
                className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div className="space-y-6 text-sm">
            <h3 className="text-lg font-bold dark:text-white text-slate-900">Categorized Technical Stack</h3>
            {portfolio.skills?.map((skGroup, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-gray-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-brand-400">{skGroup.category}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skGroup.items?.map((item, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Experience Tab */}
        {activeTab === 'experience' && (
          <div className="space-y-6 text-sm">
            <h3 className="text-lg font-bold dark:text-white text-slate-900">Professional Experience</h3>
            {portfolio.experience?.map((exp, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/60 border border-gray-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-base">{exp.position}</h4>
                  <span className="text-xs text-brand-400 font-semibold px-2.5 py-1 rounded-md bg-brand-500/10 border border-brand-500/20">{exp.duration}</span>
                </div>
                <p className="text-xs text-slate-400 font-medium">{exp.company}</p>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">{exp.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Education Tab */}
        {activeTab === 'education' && (
          <div className="space-y-6 text-sm">
            <h3 className="text-lg font-bold dark:text-white text-slate-900">Education History</h3>
            {portfolio.education?.map((edu, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/60 border border-gray-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-base">{edu.degree}</h4>
                  <span className="text-xs text-slate-400">{edu.startYear} - {edu.endYear}</span>
                </div>
                <p className="text-xs text-slate-300">{edu.institution} • {edu.field}</p>
              </div>
            ))}
          </div>
        )}

        {/* Certificates Tab */}
        {activeTab === 'certificates' && (
          <div className="space-y-6 text-sm">
            <h3 className="text-lg font-bold dark:text-white text-slate-900">Verified Certifications</h3>
            {portfolio.certificates?.map((cert, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/60 border border-gray-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white">{cert.title}</h4>
                  <p className="text-xs text-slate-400">{cert.issuer} • {cert.year}</p>
                </div>
                {cert.link && <a href={cert.link} target="_blank" rel="noreferrer" className="text-xs font-bold text-brand-400 hover:underline">Verify</a>}
              </div>
            ))}
          </div>
        )}

        {/* Social Links Tab */}
        {activeTab === 'social' && (
          <div className="space-y-4 max-w-xl text-sm">
            <h3 className="text-lg font-bold dark:text-white text-slate-900 mb-4">Social & Developer Profiles</h3>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">GitHub URL</label>
              <input
                type="url"
                value={portfolio.socialLinks?.github || ''}
                onChange={(e) => setPortfolio({ ...portfolio, socialLinks: { ...portfolio.socialLinks, github: e.target.value } })}
                className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">LinkedIn URL</label>
              <input
                type="url"
                value={portfolio.socialLinks?.linkedin || ''}
                onChange={(e) => setPortfolio({ ...portfolio, socialLinks: { ...portfolio.socialLinks, linkedin: e.target.value } })}
                className="w-full px-4 py-2.5 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PortfolioPage;
