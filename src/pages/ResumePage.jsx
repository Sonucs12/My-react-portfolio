import { FaDownload } from "react-icons/fa";

const ResumePage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-6">
     
      <div className="w-full max-w-4xl h-[80vh] bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg">
        <iframe
          src="/resume.pdf#toolbar=0"
          className="w-full h-full"
          frameBorder="0"
        ></iframe>
      </div>

      <a
        href="/resume.pdf"
        download="My_Resume.pdf"
        className="mt-4 flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 px-4 rounded-md hover:from-green-600 hover:to-emerald-700 transition-all duration-300 font-medium shadow-md"
      >
        <FaDownload className="text-sm" /> Download Resume
      </a>
    </div>
  );
};

export default ResumePage;
