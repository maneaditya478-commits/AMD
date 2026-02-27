import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldAlert,
  CheckCircle2,
  Info,
  FileText,
  RefreshCcw,
  Languages,
  AlertTriangle,
  Scale,
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const Dashboard = ({ result, lang, file, onReset }) => {
  const [activeTab, setActiveTab] = useState("summary");

  const {
    summary,
    important_clauses = [],
    risk_clauses = [],
    risk_score,
    checklist = [],
    translation_hindi,
  } = result;

  const scoreColor = {
    Low: "text-emerald-600 bg-emerald-50 border-emerald-200",
    Medium: "text-amber-600 bg-amber-50 border-amber-200",
    High: "text-red-600 bg-red-50 border-red-200",
  }[risk_score] || "text-slate-600 bg-slate-50 border-slate-200";

  const riskMeterPercent =
    { Low: 25, Medium: 60, High: 90 }[risk_score] || 10;

  const displaySummary =
    lang === "hi"
      ? translation_hindi ||
        "अनुवाद उपलब्ध नहीं है। (Translation not available)"
      : summary;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative w-full max-w-7xl mx-auto space-y-10"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-transparent to-indigo-50 opacity-70" />

      {/* ================= TOP SECTION ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Document Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className="col-span-1 md:col-span-2 bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-slate-200/60 p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Scale className="w-40 h-40" />
          </div>

          <div className="flex items-center space-x-2 text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">
            <FileText className="w-4 h-4" />
            <span>Analysis Complete</span>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 line-clamp-1">
            {file?.name || "Uploaded Document"}
          </h2>

          <div className="mt-8 flex space-x-10">
            <div>
              <p className="text-slate-500 text-sm font-medium">
                Important Clauses
              </p>
              <motion.p
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="text-3xl font-bold text-slate-800 mt-1"
              >
                {important_clauses.length}
              </motion.p>
            </div>

            <div>
              <p className="text-slate-500 text-sm font-medium">
                Risks Identified
              </p>
              <motion.p
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="text-3xl font-bold text-slate-800 mt-1"
              >
                {risk_clauses.length}
              </motion.p>
            </div>
          </div>

          <button
            onClick={onReset}
            className="mt-8 flex items-center space-x-2 text-sm font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl transition-all hover:scale-105"
          >
            <RefreshCcw className="w-4 h-4" />
            <span>Analyze Another</span>
          </button>
        </motion.div>

        {/* Risk Card */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className={cn(
            "rounded-3xl border p-8 flex flex-col justify-center items-center text-center relative overflow-hidden shadow-lg",
            scoreColor
          )}
        >
          <ShieldAlert className="w-6 h-6 absolute top-5 right-5" />

          <h3 className="text-sm font-bold tracking-widest uppercase mb-4 opacity-80">
            Risk Level
          </h3>

          <span className="text-5xl font-black tracking-tight mb-6">
            {risk_score || "Unknown"}
          </span>

          <div className="w-full bg-white/60 rounded-full h-3 mb-2 overflow-hidden border border-black/5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${riskMeterPercent}%` }}
              transition={{ duration: 1 }}
              className="h-full rounded-full bg-gradient-to-r from-blue-400 to-blue-600"
            />
          </div>

          <p className="text-xs font-medium opacity-80 flex justify-between w-full px-1 mt-1">
            <span>Safe</span>
            <span>Extreme</span>
          </p>
        </motion.div>
      </div>

      {/* ================= TABS ================= */}
      <div className="border-b border-slate-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: "summary", name: "Simple Summary" },
            { id: "clauses", name: "Key Clauses" },
            { id: "risks", name: "Risk Analysis" },
            { id: "checklist", name: "Signer Checklist" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                activeTab === tab.id
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-slate-500 hover:text-slate-700",
                "py-4 px-2 font-medium text-sm transition-all"
              )}
            >
              {tab.name}
              {tab.id === "risks" && risk_clauses.length > 0 && (
                <span className="ml-2 bg-red-100 text-red-600 py-0.5 px-2.5 rounded-full text-xs font-bold">
                  {risk_clauses.length}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* ================= TAB CONTENT ================= */}
      <div className="mt-8">
        <AnimatePresence mode="wait">

          {/* SUMMARY */}
          {activeTab === "summary" && (
            <motion.div
              key="summary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-slate-200"
            >
              <h3 className="text-xl font-bold mb-6">
                {lang === "hi" ? "सरल सारांश" : "Plain English Summary"}
              </h3>
              <p className="text-slate-700 text-lg leading-relaxed">
                {displaySummary}
              </p>
            </motion.div>
          )}

          {/* CLAUSES */}
          {activeTab === "clauses" && (
            <motion.div
              key="clauses"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-slate-200"
            >
              <h3 className="text-xl font-bold mb-6">
                Important Contract Clauses
              </h3>

              {important_clauses.length > 0 ? (
                <ul className="space-y-4">
                  {important_clauses.map((clause, idx) => (
                    <li key={idx} className="bg-slate-50 p-4 rounded-xl">
                      {clause}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No important clauses found.</p>
              )}
            </motion.div>
          )}

          {/* RISKS */}
          {activeTab === "risks" && (
            <motion.div
              key="risks"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {risk_clauses.length > 0 ? (
                risk_clauses.map((risk, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-3xl shadow-lg border border-red-100 overflow-hidden"
                  >
                    <div className="bg-red-50 px-6 py-4 border-b border-red-100">
                      <h4 className="font-semibold text-red-700 uppercase text-sm">
                        {risk.category || "Risk"}
                      </h4>
                    </div>

                    <div className="p-6 space-y-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-500 mb-2">
                          Original Clause Fragment
                        </p>
                        <p className="bg-slate-50 p-4 rounded-lg border-l-4 border-red-400 italic">
                          "{risk.clause}"
                        </p>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-500 mb-2">
                          Why it matters
                        </p>
                        <p className="text-slate-700">
                          {risk.reason}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p>No risk clauses identified.</p>
              )}
            </motion.div>
          )}

          {/* CHECKLIST */}
          {activeTab === "checklist" && (
            <motion.div
              key="checklist"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-slate-200"
            >
              <h3 className="text-xl font-bold mb-6">
                Before Signing Checklist
              </h3>

              {checklist.length > 0 ? (
                <div className="space-y-4">
                  {checklist.map((item, idx) => (
                    <label key={idx} className="flex items-start space-x-3">
                      <input type="checkbox" className="mt-1" />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <p>No checklist available.</p>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </motion.div>
  );
};