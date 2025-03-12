import { Link } from "react-router-dom";

const ResumePopup = () => {
  return (
    <Link to="/resumepage">
      <button className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 font-medium flex items-center gap-2">
        <span>View Resume</span>
        <span className="text-lg">📄</span>
      </button>{" "}
    </Link>
  );
};

export default ResumePopup;
