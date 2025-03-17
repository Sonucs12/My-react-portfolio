import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";
import { FaStar, FaRegStar, FaCommentDots, FaUser } from "react-icons/fa";
import MotionWrapper from "../assets/MotionWrapper";
import { motion } from "framer-motion";
const FeedbackPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    message: "",
    rating: 0,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ratingMessage, setRatingMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.rating === 0) {
      setErrorMessage("Please provide a rating before submitting.");
      return;
    }
    setErrorMessage("");
    setIsSubmitting(true);
    await addDoc(collection(db, "feedback"), formData);
    setIsSubmitting(false);
    setFormData({ name: "", message: "", rating: 0 });
    setRatingMessage("Thank you for your feedback!");
    setTimeout(() => navigate("/#service"), 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white md:px-8 py-8 px-4 relative">
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-r from-blue-500 to-purple-600 rounded-b-full"></div>
      <div className="max-w-lg w-full bg-gray-800 md:px-8 py-8 px-4 rounded-lg shadow-xl relative z-10">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: -20 }}
          transition={{ duration: 1 }}
          viewport={{ once: false, duration: 0.2 }}
          className="text-center mb-6"
        >
          <FaCommentDots className="text-blue-400 text-4xl mx-auto" />
          <h2 className="md:text-3xl text-2xl font-bold mt-2">
            We Value Your Feedback
          </h2>
          <p className="text-gray-400 text-sm">
            Let us know how we can improve!
          </p>
        </motion.div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <MotionWrapper delay={0.3} className="relative flex items-center">
            <FaUser className="absolute left-3 text-gray-400" />
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 pl-10 bg-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </MotionWrapper>
          <MotionWrapper delay={0.6}>
            <textarea
              placeholder="Your Feedback"
              className="w-full p-3 bg-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none h-24"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              required
            ></textarea>
          </MotionWrapper>
          <MotionWrapper delay={0.9} className="flex flex-col items-center">
            <div className="flex justify-center gap-2 mb-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    setFormData({ ...formData, rating: num });
                    setRatingMessage(
                      `You rated ${num} star${num > 1 ? "s" : ""}!`
                    );
                    setErrorMessage("");
                  }}
                  className={`text-2xl focus:outline-none hover:scale-110 transition-transform ${
                    num <= formData.rating ? "text-yellow-400" : "text-gray-500"
                  }`}
                >
                  {num <= formData.rating ? <FaStar /> : <FaRegStar />}
                </button>
              ))}
            </div>
            <div className="h-[25px]">
              {ratingMessage && (
                <p className="text-green-400 text-xs">{ratingMessage}</p>
              )}
              {errorMessage && (
                <p className="text-red-400 text-xs">{errorMessage}</p>
              )}
            </div>
          </MotionWrapper>
          <MotionWrapper delay={1}>
            <button
              className="w-full bg-blue-500 p-3 rounded-lg text-white hover:bg-blue-600 transition font-semibold shadow-lg"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Feedback"}
            </button>
          </MotionWrapper>
        </form>
      </div>
    </div>
  );
};

export default FeedbackPage;
