import React, { useCallback, useState } from "react";
import { UploadCloud, File, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const FileUpload = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileChange = (file) => {
    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
    } else {
      alert("Please upload a valid PDF document.");
    }
  };

  return (
    <div className="w-full relative overflow-hidden">

      {/* 🔥 Animated Background Blobs */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ x: [0, 40, -40, 0], y: [0, -30, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-100px] left-[-100px] w-[350px] h-[350px] bg-blue-400/20 rounded-full blur-3xl"
        />

        <motion.div
          animate={{ x: [0, -60, 60, 0], y: [0, 50, -50, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-indigo-400/20 rounded-full blur-3xl"
        />

        <motion.div
          animate={{ x: [0, 25, -25, 0], y: [0, 25, -25, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/3 w-[280px] h-[280px] bg-purple-400/20 rounded-full blur-3xl"
        />
      </div>

      {/* Upload Container */}
      <motion.div
        whileHover={{ scale: selectedFile ? 1 : 1.01 }}
        whileTap={{ scale: selectedFile ? 1 : 0.99 }}
        animate={{
          boxShadow: isDragging
            ? "0 0 0 4px rgba(59,130,246,0.3)"
            : "0 15px 40px rgba(0,0,0,0.06)",
        }}
        className={`relative flex flex-col items-center justify-center w-full min-h-[320px] border-2 border-dashed rounded-3xl p-10 transition-all duration-500 backdrop-blur-xl ${
          isDragging
            ? "border-blue-500 bg-blue-50/80"
            : selectedFile
            ? "border-indigo-300 bg-indigo-50/60"
            : "border-slate-300 bg-white/80 hover:border-blue-400 hover:bg-slate-50"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <AnimatePresence mode="wait">
          {!selectedFile ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center text-center space-y-6 z-10"
            >
              {/* Floating Upload Icon */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="p-6 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full shadow-inner"
              >
                <UploadCloud className="w-14 h-14 text-blue-600" />
              </motion.div>

              <div>
                <p className="text-xl font-semibold text-slate-800">
                  <span className="text-blue-600">Click to upload</span> or drag and drop
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  PDF format, maximum 10MB
                </p>
              </div>

              <input
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept=".pdf,application/pdf"
                onChange={(e) => handleFileChange(e.target.files[0])}
              />
            </motion.div>
          ) : (
            <motion.div
              key="selected"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm z-10"
            >
              {/* File Card */}
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-lg border border-slate-200 p-6 flex items-center justify-between mb-8 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-blue-500 to-indigo-500 rounded-l-full"></div>

                <div className="flex items-center space-x-4">
                  <div className="bg-red-50 p-3 rounded-xl shadow-sm">
                    <File className="w-8 h-8 text-red-500" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedFile(null)}
                  className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full transition-all hover:scale-110"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>

              {/* Animated Button */}
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onUpload(selectedFile)}
                className="relative w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-4 px-8 rounded-xl shadow-xl hover:shadow-blue-500/30 transition-all overflow-hidden"
              >
                {/* Shine Animation */}
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />

                <span className="relative z-10">Analyze Document</span>
                <ArrowRight className="w-5 h-5 ml-2 relative z-10" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};