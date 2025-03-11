import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebaseConfig"; 
import { collection, addDoc } from "firebase/firestore";

const FeedbackPage = () => {
  const [formData, setFormData] = useState({ name: "", message: "", rating: "5" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "feedback"), formData);
    alert("Feedback submitted successfully!");
    navigate("/#service"); // Redirect to Service Section after submission
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-8">
      <div className="max-w-lg w-full bg-gray-800 p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center">Leave Your Feedback</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" className="w-full p-2 mb-4 bg-gray-700 rounded"
            value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
          <textarea placeholder="Your Feedback" className="w-full p-2 mb-4 bg-gray-700 rounded"
            value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required></textarea>
          <select className="w-full p-2 mb-4 bg-gray-700 rounded" value={formData.rating} 
            onChange={(e) => setFormData({ ...formData, rating: e.target.value })}>
            {[1, 2, 3, 4, 5].map(num => <option key={num} value={num}>{num} Stars</option>)}
          </select>
          <button className="w-full bg-blue-500 p-2 rounded-lg text-white hover:bg-blue-600 transition" type="submit">
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackPage;
