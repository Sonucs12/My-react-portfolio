import { useState, useEffect } from "react";
import { LuFileText } from "react-icons/lu";
const ResumeButton = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => setIsMobile(window.innerWidth <= 768);
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const handleDownload = () => {
    const resumeUrl = "/resume.pdf";

   
    if (isMobile) {
      const link = document.createElement("a");
      link.href = resumeUrl;
      link.download = "My_Resume.pdf"; 
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      window.open(resumeUrl, "_blank"); 
    }
  };

  return (
    <button
      className={`fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-600 to-indigo-700 text-white 
       hover:shadow-xl hover:scale-102 cursor-pointer transition-all duration-300 font-medium flex items-center justify-center
      ${
        isMobile
          ? "w-12 h-12 text-xl  rounded-full"
          : "px-5 py-3 rounded-full gap-2"
      }`}
      onClick={handleDownload}
    >
      {isMobile ? <LuFileText className="w-6 h-6" /> : <>View Resume<LuFileText className="w-6 h-6" /></>}
    </button>
  );
};

export default ResumeButton;
