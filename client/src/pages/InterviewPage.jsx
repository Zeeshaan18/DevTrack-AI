import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Play, CheckCircle2, Award, Sparkles, Send, Clock, AlertCircle } from 'lucide-react';
import { getInterviewsApi, createInterviewApi, submitAnswerApi } from '../services/interviewService';
import toast from 'react-hot-toast';

const InterviewPage = () => {
  const [interviews, setInterviews] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userAnswerInput, setUserAnswerInput] = useState('');
  const [submittingAnswer, setSubmittingAnswer] = useState(false);
  const [evalResult, setEvalResult] = useState(null);
  const [loading, setLoading] = useState(true);

  const [roleCategory, setRoleCategory] = useState('Fullstack Engineer');
  const [difficulty, setDifficulty] = useState('Intermediate');

  const fetchInterviews = async () => {
    try {
      const data = await getInterviewsApi();
      setInterviews(data);
    } catch (err) {
      toast.error('Failed to load interview history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  const handleStartNewSession = async () => {
    try {
      const session = await createInterviewApi({ roleCategory, difficulty });
      setActiveSession(session);
      setCurrentQIndex(0);
      setUserAnswerInput('');
      setEvalResult(null);
      toast.success('Generated custom mock interview questions!');
    } catch (err) {
      toast.error('Failed to create mock interview');
    }
  };

  const handleSubmitAnswer = async () => {
    if (!userAnswerInput.trim()) {
      toast.error('Please type an answer before submitting');
      return;
    }
    setSubmittingAnswer(true);
    try {
      const currentQ = activeSession.questions[currentQIndex];
      const res = await submitAnswerApi(activeSession._id, {
        questionId: currentQ.questionId || currentQ._id,
        userAnswer: userAnswerInput,
      });

      setEvalResult(res.question);
      // update local active session
      const updatedQuestions = [...activeSession.questions];
      updatedQuestions[currentQIndex] = res.question;
      setActiveSession({
        ...activeSession,
        questions: updatedQuestions,
        overallScore: res.overallScore,
        status: res.status,
      });

      toast.success(`Answer Evaluated! Score: ${res.question.score}/100`);
      fetchInterviews();
    } catch (err) {
      toast.error('Answer submission error');
    } finally {
      setSubmittingAnswer(false);
    }
  };

  const currentQ = activeSession?.questions[currentQIndex];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight dark:text-white text-slate-900">AI Technical Interview Simulator</h1>
        <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
          Simulate real-time technical assessments with instant AI evaluation and score breakdowns.
        </p>
      </div>

      {!activeSession ? (
        /* Setup New Session Card */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 glass-card p-6 sm:p-8 rounded-3xl border space-y-6">
            <h3 className="text-lg font-bold dark:text-white text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-500" /> Start New Assessment
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Target Developer Role</label>
              <select
                value={roleCategory}
                onChange={(e) => setRoleCategory(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none text-sm"
              >
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Fullstack Engineer">Fullstack Engineer</option>
                <option value="DevOps Engineer">DevOps Engineer</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Difficulty Level</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900 border border-gray-800 rounded-xl text-white focus:outline-none text-sm"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <button
              onClick={handleStartNewSession}
              className="w-full py-3.5 px-4 gradient-btn rounded-xl flex items-center justify-center gap-2 font-bold text-sm shadow-lg shadow-brand-500/25"
            >
              <Play className="w-4 h-4 fill-current" /> Launch Interview Engine
            </button>
          </div>

          {/* History log */}
          <div className="lg:col-span-2 glass-card p-6 sm:p-8 rounded-3xl border">
            <h3 className="text-lg font-bold dark:text-white text-slate-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-500" /> Interview Session History
            </h3>
            {loading ? (
              <div className="h-40 animate-pulse bg-slate-800 rounded-2xl"></div>
            ) : (
              <div className="space-y-3">
                {interviews.map((int) => (
                  <div key={int._id} className="p-4 rounded-2xl bg-slate-900/60 border border-gray-800 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm">{int.roleCategory}</h4>
                      <p className="text-xs text-slate-400">{int.difficulty} • {new Date(int.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${int.overallScore >= 80 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                        {int.overallScore}% Avg Score
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Active Interview Simulator Interface */
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-6 sm:p-8 rounded-3xl border space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-800">
            <div>
              <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">{activeSession.roleCategory} • {activeSession.difficulty}</span>
              <h2 className="text-xl font-bold text-white mt-1">Question {currentQIndex + 1} of {activeSession.questions.length}</h2>
            </div>
            <button onClick={() => setActiveSession(null)} className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-700">
              Exit Session
            </button>
          </div>

          {/* Question Display Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/60 to-purple-950/60 border border-indigo-500/30 text-white">
            <p className="text-lg font-semibold leading-relaxed">{currentQ?.questionText}</p>
          </div>

          {/* Answer Input or Evaluated View */}
          {!evalResult ? (
            <div className="space-y-4">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">Your Technical Answer</label>
              <textarea
                rows={5}
                placeholder="Explain key concepts, architecture details, and practical examples..."
                value={userAnswerInput}
                onChange={(e) => setUserAnswerInput(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900 border border-gray-800 rounded-2xl text-white focus:outline-none focus:border-brand-500 text-sm leading-relaxed"
              />
              <div className="flex justify-end">
                <button
                  onClick={handleSubmitAnswer}
                  disabled={submittingAnswer}
                  className="gradient-btn px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg"
                >
                  {submittingAnswer ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <><Send className="w-4 h-4" /> Submit Answer for AI Evaluation</>}
                </button>
              </div>
            </div>
          ) : (
            /* AI Evaluation Feedback Card */
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-gray-800 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" /> DevTrack AI Evaluation Score
                </h4>
                <span className="text-xl font-black text-emerald-400">{evalResult.score}/100</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-gray-800">{evalResult.feedback}</p>
              
              <div className="flex justify-end pt-2">
                {currentQIndex < activeSession.questions.length - 1 ? (
                  <button
                    onClick={() => {
                      setCurrentQIndex(currentQIndex + 1);
                      setUserAnswerInput('');
                      setEvalResult(null);
                    }}
                    className="gradient-btn px-6 py-2.5 rounded-xl font-bold text-sm"
                  >
                    Next Question →
                  </button>
                ) : (
                  <button onClick={() => setActiveSession(null)} className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm">
                    Finish Session & Save History
                  </button>
                )}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default InterviewPage;
