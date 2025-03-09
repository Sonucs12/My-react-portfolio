import { motion } from "framer-motion";
import PageHeading from "../components/PageHeading";
 import { FaCalendarAlt } from "react-icons/fa";
function InternshipPage() {
  const PageTitle = {
    heading: "Internship.",
    number: "03",
  };

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const fadeInVariant = {
    hidden: { opacity: 0, x: -10, y: 50 },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: 1 } },
  };
 



  const CalendarIcon = () => (
    <FaCalendarAlt className="text-purple-600 mr-2" />
  );
  
  return (
    <div className="bg-gray-100 dark:bg-black transition-all duration-300 p-6">
      <PageHeading PageTitle={PageTitle} />
  
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        className="max-w-3xl mx-auto mt-10"
      >
        <motion.p
          variants={fadeInVariant}
          className="mt-4 text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed"
        >
          During my virtual internships, I gained hands-on experience in frontend
          development, working on real-world projects and enhancing my skills in
          modern web technologies, problem-solving, and collaborative development
          workflows.
        </motion.p>
  
        <motion.div variants={containerVariants} className="mt-6 space-y-6">
          <motion.div variants={fadeInVariant} className="fade-in-up">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
              Grappltech (Virtual Internship)
            </h3>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 italic flex items-center">
              <CalendarIcon />
              July 2024 - 1 Month Duration
            </p>
            <ul className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed list-disc space-y-2 ml-4">
              <li>Developed and optimized <strong>landing pages</strong> with responsive layouts</li>
              <li>Implemented <strong>CSS animations</strong> and <strong>interactive elements</strong></li>
              <li>Collaborated on <strong>UI/UX improvements</strong> for better user engagement</li>
            </ul>
          </motion.div>
  
          <motion.div variants={fadeInVariant} className="fade-in-up">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
              OctaNet Services (Project-Based)
            </h3>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 italic flex items-center">
              <CalendarIcon />
              August 2024 - 6 Weeks Intensive
            </p>
            <ul className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed list-disc space-y-2 ml-4">
              <li>Built <strong>service booking system</strong> with React.js</li>
              <li>Created <strong>to-do list application</strong> with CRUD operations</li>
              <li>Implemented <strong>user authentication</strong> flows and validation</li>
            </ul>
          </motion.div>
  
          <motion.div variants={fadeInVariant} className="fade-in-up">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
              Brainwave Matrix Solutions
            </h3>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 italic flex items-center">
              <CalendarIcon />
              October 2024 - Client Projects
            </p>
            <ul className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed list-disc space-y-2 ml-4">
              <li>Contributed to <strong>client website enhancements</strong></li>
              <li>Optimized existing <strong>web application performance</strong></li>
              <li>Developed <strong>reusable UI components</strong> for team use</li>
            </ul>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
  

}

export default InternshipPage;
