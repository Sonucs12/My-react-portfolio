import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoClose } from "react-icons/io5";
import { FaDownload } from "react-icons/fa";

const ResumePopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Button to Open Resume Popup */}
      <button
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 font-medium flex items-center gap-2"
        onClick={() => setIsOpen(true)}
      >
        <span>View Resume</span>
        <span className="text-lg">📄</span>
      </button>

      {/* Resume Popup with Custom PDF Viewer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 backdrop-blur-sm bg-gray-900/60 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              // Close when clicking outside the modal
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
          >
            <motion.div
              className="relative w-[90%] max-w-3xl bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 p-6 rounded-xl shadow-2xl"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
            >
              {/* Close Button */}
              <button
                className="absolute -top-3 -right-3 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-red-500 p-2 rounded-full shadow-md transition-colors duration-200 z-10"
                onClick={() => setIsOpen(false)}
                aria-label="Close"
              >
                <IoClose className="text-xl" />
              </button>

              {/* Custom PDF Viewer with No Toolbar */}
              <div className="w-full h-[70vh] rounded-lg overflow-hidden shadow-inner bg-white dark:bg-gray-700">
                <object
                  data="/resume.pdf#toolbar=0"
                  type="application/pdf"
                  className="w-full h-full"
                />
              </div>

              {/* Download Button - Smaller Size */}
              <a
                href="/resume.pdf"
                download="My_Resume.pdf"
                className="flex items-center justify-center gap-2 w-36 mx-auto mt-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 px-4 text-sm rounded-md hover:from-green-600 hover:to-emerald-700 transition-all duration-300 font-medium shadow-md"
              >
                <FaDownload className="text-xs" /> Download
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ResumePopup;
