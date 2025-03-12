import { useState, useEffect, useRef, useCallback, memo } from "react";
import { Link } from "react-router-dom";
import { db } from "../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import { motion } from "framer-motion";
import { FaCode, FaPaintBrush, FaSearch } from "react-icons/fa";
import { Star } from "lucide-react";

const SERVICES = [
  {
    title: "Web Development",
    desc: "Custom websites using React, Tailwind, and more.",
    icon: <FaCode className="h-10 w-10 text-blue-600 dark:text-blue-300" />,
  },
  {
    title: "UI/UX Design",
    desc: "Modern, responsive, and accessible UI designs.",
    icon: (
      <FaPaintBrush className="h-10 w-10 text-blue-600 dark:text-blue-300" />
    ),
  },
  {
    title: "SEO Optimization",
    desc: "Improve your site's ranking with SEO best practices.",
    icon: <FaSearch className="h-10 w-10 text-blue-600 dark:text-blue-300" />,
  },
];

const ServiceCard = memo(({ service, index }) => (
  <motion.div
    key={index}
    whileInView={{ opacity: 1, scale: 1 }}
    initial={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: false, amount: 0.2 }}
    className="p-6 md:p-8 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-600 text-center transition-all duration-300 relative hover:rotate-6 hover:scale-104"
  >
    <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
      {service.icon}
    </div>

    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>

    <p className="text-gray-600 dark:text-gray-400 md:text-md text-sm">
      {service.desc}
    </p>
  </motion.div>
));


const FeedbackCard = memo(({ feedback }) => (
  <div className="p-6 md:p-8 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
    <div className="flex items-center mb-4">
      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
        {feedback.name ? feedback.name.charAt(0).toUpperCase() : "U"}
      </div>
      <div className="ml-4">
        <h4 className="text-lg font-semibold">{feedback.name}</h4>
        <div className="flex text-green-500 gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={15}
              className={
                i < feedback.rating
                  ? "fill-green-500 text-green-500"
                  : "text-green-500"
              }
            />
          ))}
        </div>
      </div>
    </div>
    <p className="text-gray-600 dark:text-gray-400 italic text-sm">
      {feedback.message}
    </p>
  </div>
));

const ServiceSection = () => {
  const [feedbackList, setFeedbackList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const feedbackRef = useRef(null);

 
  const fetchFeedback = useCallback(async () => {
    const querySnapshot = await getDocs(collection(db, "feedback"));
    setFeedbackList(querySnapshot.docs.map((doc) => doc.data()));
  }, []);


  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);


  useEffect(() => {
    if (feedbackList.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % feedbackList.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [feedbackList.length]);

 
  const handleDotClick = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  return (
    <div
      id="service"
      className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white p-4 md:p-8 transition-colors duration-300 mb-8"
    >
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -20 }}
        transition={{ duration: 1 }}
        viewport={{ once: false, duration: 0.2 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold">Our Services</h2>
        <p className="md:text-lg text-sm mt-2 text-gray-600 dark:text-gray-300">
          We build amazing front-end projects using modern technologies.
        </p>
      </motion.div>

      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6, staggerChildren: 0.1 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
      >
        {SERVICES.map((service, index) => (
          <ServiceCard key={index} service={service} index={index} />
        ))}
      </motion.div>

      <motion.div
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        viewport={{ once: false, amount: 0.2 }}
        className="mt-16 md:mt-24"
      >
        <h3 className="text-2xl md:text-3xl font-semibold text-center mb-8">
          Visitors Feedback
        </h3>

        {feedbackList.length > 0 ? (
          <div className="relative overflow-hidden">
            <div className="max-w-4xl mx-auto">
              <motion.div
                ref={feedbackRef}
                animate={{ x: `-${currentIndex * 100}%` }}
                transition={{ ease: "easeInOut", duration: 0.5 }}
                className="flex"
              >
                {feedbackList.map((fb, index) => (
                  <motion.div
                    key={index}
                    whileInView={{ opacity: 1, scale: 1 }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="min-w-full px-4"
                  >
                    <FeedbackCard feedback={fb} />
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {feedbackList.length > 1 && (
              <div className="flex justify-center mt-6 space-x-2">
                {feedbackList.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleDotClick(index)}
                    className={`md:h-2 md:w-2 h-1 w-1 rounded-full transition-colors ${
                      currentIndex === index
                        ? "bg-blue-500 dark:bg-blue-400"
                        : "bg-gray-300 dark:bg-gray-600"
                    }`}
                    aria-label={`View feedback ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <motion.div
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false, amount: 0.2 }}
            className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl shadow text-center max-w-md mx-auto"
          >
            <p className="text-gray-500 dark:text-gray-400">
              No feedback yet. Be the first to submit!
            </p>
          </motion.div>
        )}
      </motion.div>

      <div className="text-center mt-12 md:mt-16 ">
        <Link to="/feedback">
          <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 md:text-md text-sm cursor-pointer">
            Add your feedback
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ServiceSection;
