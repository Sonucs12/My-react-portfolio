import { motion } from "framer-motion";
import PageHeading from "../components/PageHeading";
import { FaCalendarAlt } from "react-icons/fa";
function ExperiencePage() {
  const PageTitle = {
    heading: "Experience.",
    number: "02",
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

  const CalendarIcon = () => <FaCalendarAlt className="text-purple-600 mr-2" />;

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
          With <strong>3 years</strong> of hands-on development experience
          through self-projects and virtual internships, I've honed my skills in
          modern web technologies. My journey includes <strong>5 years</strong>{" "}
          working with HTML/CSS, <strong>2 years</strong> with JavaScript, and{" "}
          <strong>6 months</strong> mastering React & Tailwind CSS through
          practical implementations.
        </motion.p>

        <motion.div variants={containerVariants} className="mt-6 space-y-6">
          <motion.div variants={fadeInVariant} className="fade-in-up">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
              Frontend Developer (Self-Taught)
            </h3>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 italic flex items-center">
              <CalendarIcon /> 2021 - Present
            </p>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              Developed <strong>15+ production-level projects</strong> including
              interactive calculators, task management systems, and responsive
              landing pages. Implemented <strong>complex UI animations</strong>{" "}
              and <strong>cross-browser compatible layouts</strong> using modern
              CSS techniques.
            </p>
          </motion.div>

          <motion.div variants={fadeInVariant} className="fade-in-up">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
              Grappltech Virtual Internship
            </h3>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 italic flex items-center">
              <CalendarIcon /> July 2024 (1 Month Intensive Program)
            </p>
            <ul className="list-disc text-blue-500 text-sm md:text-base">
              <li className="ml-4 text-gray-700 dark:text-gray-300">
                Led development of a <strong>marketing landing page</strong>{" "}
                with <strong>60% performance improvement</strong> using
                optimized assets.
              </li>
              <li className="ml-4 text-gray-700 dark:text-gray-300">
                Implemented <strong>responsive design patterns</strong>{" "}
                supporting 25+ device breakpoints.
              </li>
              <li className="ml-4 text-gray-700 dark:text-gray-300">
                Integrated <strong>analytics tracking</strong> and{" "}
                <strong>SEO optimization</strong> best practices.
              </li>
            </ul>
          </motion.div>

          <motion.div variants={fadeInVariant} className="fade-in-up">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
              OctaNet Services Virtual Training
            </h3>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 italic flex items-center">
              <CalendarIcon /> August 2024 (Project-Based Learning)
            </p>
            <ul className="list-disc text-blue-500 text-sm md:text-base">
              <li className="ml-4 text-gray-700 dark:text-gray-300">
                Built a <strong>full-stack service booking system</strong> with
                React frontend and Firebase backend.
              </li>
              <li className="ml-4 text-gray-700 dark:text-gray-300">
                Developed <strong>CRUD operations</strong> for task management
                application.
              </li>
              <li className="ml-4 text-gray-700 dark:text-gray-300">
                Implemented <strong>user authentication flow</strong> and{" "}
                <strong>form validation systems</strong>.
              </li>
            </ul>
          </motion.div>

          <motion.div variants={fadeInVariant} className="fade-in-up">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
              Core Technology Expertise
            </h3>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 italic flex items-center">
              <CalendarIcon /> Continuous Development Since 2021
            </p>
            <ul className="list-disc text-blue-500 text-sm md:text-base">
              <li className="ml-4 text-gray-700 dark:text-gray-300">
                <strong>HTML5/CSS3</strong>: Semantic markup, CSS Grid/Flexbox,
                responsive design principles.
              </li>
              <li className="ml-4 text-gray-700 dark:text-gray-300">
                <strong>JavaScript (ES6+)</strong>: Async programming, DOM
                manipulation, API integrations.
              </li>
              <li className="ml-4 text-gray-700 dark:text-gray-300">
                <strong>React Ecosystem</strong>: Component architecture, hooks,
                state management patterns.
              </li>
              <li className="ml-4 text-gray-700 dark:text-gray-300">
                <strong>UI/UX Fundamentals</strong>: Prototyping, accessibility
                standards, performance optimization.
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default ExperiencePage;
