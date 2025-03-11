import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { db } from "../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import { motion } from "framer-motion";

const ServiceSection = () => {
  const [feedbackList, setFeedbackList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const feedbackRef = useRef(null);

  useEffect(() => {
    const fetchFeedback = async () => {
      const querySnapshot = await getDocs(collection(db, "feedback"));
      setFeedbackList(querySnapshot.docs.map((doc) => doc.data()));
    };
    fetchFeedback();
  }, []);

  useEffect(() => {
    if (feedbackList.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % feedbackList.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [feedbackList.length]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-white p-4 md:p-8 transition-colors duration-300">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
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
        {[
          {
            title: "Web Development",
            desc: "Custom websites using React, Tailwind, and more.",
            icon: (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 text-blue-600 dark:text-blue-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            ),
          },
          {
            title: "UI/UX Design",
            desc: "Modern, responsive, and accessible UI designs.",
            icon: (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 text-blue-600 dark:text-blue-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                />
              </svg>
            ),
          },
          {
            title: "SEO Optimization",
            desc: "Improve your site's ranking with SEO best practices.",
            icon: (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 text-blue-600 dark:text-blue-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            ),
          },
        ].map((service, index) => (
          <motion.div
            key={index}
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="p-6 md:p-8 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 text-center transition-all duration-300"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
              {service.icon}
            </div>

            <h3 className="text-xl font-semibold mb-3">{service.title}</h3>

            <p className="text-gray-600 dark:text-gray-400 md:text-md text-sm">
              {service.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        viewport={{ once: true }}
        className="mt-16 md:mt-24"
      >
        <h3 className="text-2xl md:text-3xl font-semibold text-center mb-8">
          User Feedback
        </h3>

        {feedbackList.length > 0 ? (
          <div className="relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4">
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
                    viewport={{ once: true }}
                    className="min-w-full px-4"
                  >
                    <div className="p-6 md:p-8 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                          {fb.name ? fb.name.charAt(0).toUpperCase() : "U"}
                        </div>
                        <div className="ml-4">
                          <h4 className="text-lg font-semibold">{fb.name}</h4>
                          <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                              <span key={i}>{i < fb.rating ? "★" : "☆"}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 italic">
                        {fb.message}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {feedbackList.length > 1 && (
              <div className="flex justify-center mt-6 space-x-2">
                {feedbackList.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-3 w-3 rounded-full transition-colors ${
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
            viewport={{ once: true }}
            className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl shadow text-center max-w-md mx-auto"
          >
            <p className="text-gray-500 dark:text-gray-400">
              No feedback yet. Be the first to submit!
            </p>
          </motion.div>
        )}
      </motion.div>

      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        viewport={{ once: true }}
        className="text-center mt-12 md:mt-16"
      >
        <Link to="/feedback">
          <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 md:text-md text-sm">
            Give Feedback
          </button>
        </Link>
      </motion.div>
    </div>
  );
};

export default ServiceSection;
