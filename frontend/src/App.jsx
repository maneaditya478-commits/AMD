import { useState } from 'react';
import { UploadCloud, FileText, AlertTriangle, ShieldCheck, Languages } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { FileUpload } from './components/FileUpload';
import { Dashboard } from './components/Dashboard';

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [lang, setLang] = useState('en');

  const handleUpload = async (selectedFile) => {
    setFile(selectedFile);
    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('document', selectedFile);

    try {
      const response = await axios.post('http://localhost:5000/api/simplify', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to analyze the document. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 flex flex-col transition-all duration-500">
      
      {/* Header */}
      <motion.header 
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white/80 backdrop-blur-lg shadow-md sticky top-0 z-10 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          
          <div className="flex items-center space-x-3 group cursor-pointer">
            <motion.div 
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="bg-blue-600 p-2 rounded-xl shadow-lg transition-all"
            >
              <ShieldCheck className="h-6 w-6 text-white" />
            </motion.div>
            <h1 className="text-xl font-bold text-slate-800 group-hover:text-blue-700 transition-colors">
              Legal & Gov Form Simplifier
            </h1>
          </div>

          {/* Language Toggle */}
          {result && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center space-x-2 bg-slate-100 p-1 rounded-xl shadow-inner"
            >
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-300 ${
                  lang === 'en'
                    ? 'bg-white shadow text-blue-700 scale-105'
                    : 'text-slate-500 hover:text-slate-700 hover:scale-105'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLang('hi')}
                className={`flex items-center px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-300 ${
                  lang === 'hi'
                    ? 'bg-white shadow text-blue-700 scale-105'
                    : 'text-slate-500 hover:text-slate-700 hover:scale-105'
                }`}
              >
                <Languages className="w-4 h-4 mr-1.5" />
                हिंदी
              </button>
            </motion.div>
          )}
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <AnimatePresence mode="wait">

          {!result && !loading && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-3xl mx-auto mt-12"
            >
              <div className="text-center mb-10">
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl mb-4 bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">
                  Understand what you sign.
                </h2>
                <p className="text-lg text-slate-600">
                  Upload any legal agreement, contract, or government form. We'll simplify the legal jargon into plain language and highlight hidden risks instantly.
                </p>
              </div>

              <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
                <FileUpload onUpload={handleUpload} />
              </motion.div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start space-x-3 text-red-800 shadow-md"
                >
                  <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm">Error parsing document</h4>
                    <p className="text-sm mt-1">{error}</p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center min-h-[50vh]"
            >
              <div className="relative w-20 h-20 mb-6">
                <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                <FileText className="absolute inset-0 m-auto text-blue-600 h-8 w-8 animate-pulse" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800">Analyzing Document</h3>
              <p className="text-slate-500 mt-2">Extracting text, finding clauses, and identifying risks...</p>
            </motion.div>
          )}

          {result && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Dashboard result={result} lang={lang} file={file} onReset={handleReset} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white/70 backdrop-blur-md border-t border-slate-200 py-6 mt-12 shadow-inner"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-slate-500 font-medium tracking-wide">
            DISCLAIMER: This tool does not provide legal advice. Always consult with a qualified professional before making legal decisions. Documents are deleted immediately after processing.
          </p>
        </div>
      </motion.footer>

    </div>
  );
}

export default App;