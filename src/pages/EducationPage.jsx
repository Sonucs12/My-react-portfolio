import { motion } from "framer-motion";
import PageHeading from "../components/PageHeading";
import { FaCalendarAlt } from "react-icons/fa";

function EducationPage() {
  const PageTitle = {
    heading: "Education.",
    number: "04",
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
    <FaCalendarAlt className="mr-2 text-purple-600" />
  );
  
  return (
    <div className="bg-gray-100 dark:bg-black transition-all duration-300 p-6 pb-10 min-h-screen">
      <PageHeading PageTitle={PageTitle} />
  
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        className="max-w-3xl mx-auto mt-10"
      >
        <motion.div variants={containerVariants} className="mt-6 space-y-8">
          <motion.div variants={fadeInVariant} className="fade-in-up">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
              Government Polytechnic Darbhanga
            </h3>
            <div className="flex items-center text-sm md:text-base text-gray-600 dark:text-gray-400">
              <CalendarIcon /> 2021 – 2024
            </div>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed mt-2">
              Completed my Diploma in Computer Science and Engineering with 9.08 CGPA, 
              and received annual awards for outstanding academic achievement.
            </p>
          </motion.div>
  
          <motion.div variants={fadeInVariant} className="fade-in-up">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
              RDS College, Muzaffarpur
            </h3>
            <div className="flex items-center text-sm md:text-base text-gray-600 dark:text-gray-400">
              <CalendarIcon /> 2019 – 2021
            </div>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed mt-2">
              Completed Higher Secondary (12th) education in Science with Mathematics, 
              laying foundation for technical education.
            </p>
          </motion.div>
        </motion.div>
  
        <motion.p
          variants={fadeInVariant}
          className="mt-8 text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed"
        >
          My academic background in computer science provided strong foundation in 
          algorithms, data structures, and software engineering principles.
        </motion.p>
      </motion.div>
    </div>
  );
  
}

export default EducationPage;