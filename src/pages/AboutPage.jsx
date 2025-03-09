import { motion } from "framer-motion";
import { FaYoutube } from "react-icons/fa";
import PageHeading from "../components/PageHeading";

function AboutPage() {
  const PageTitle = {
    heading: "About.",
    number: "01",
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

  return (
    <div className="bg-gray-100 dark:bg-black transition-all duration-300 p-6 pb-10">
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
          className="mt-4 md:text-base text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
        >
          Hi, I'm{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            Sonu Kumar
          </span>
          , a passionate{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            Frontend Developer
          </span>{" "}
          and{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            Content Creator
          </span>
          .
        </motion.p>

        <motion.p
          variants={fadeInVariant}
          className="mt-4 md:text-base text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
        >
          I love coding, experimenting with{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            CSS animations, JavaScript logic, and UI components
          </span>
          , and sharing my knowledge through my{" "}
          <a
            href="https://youtube.com/@codingsuno-g4l"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-blue-600 dark:text-blue-400 underline"
          >
            YouTube channel (@codingsuno-g4l)
          </a>
          .
        </motion.p>

        <motion.p
          variants={fadeInVariant}
          className="mt-4 md:text-base text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
        >
          Over the years, I have built multiple web projects that enhance user
          experience and make development easier. My goal is to create
          innovative solutions and share knowledge with the coding community.
        </motion.p>

        <motion.h2
          variants={fadeInVariant}
          className="mt-6 text-sm md:text-2xl font-bold text-gray-900 dark:text-white"
        >
          What I Do:
        </motion.h2>

        <motion.ul className="mt-2 md:text-base text-sm text-gray-700 dark:text-gray-300 leading-relaxed list-disc list-inside">
          {[
            "Frontend Development – React.js, Tailwind CSS, JavaScript, Bootstrap",
            "Web Projects – Code Typer, Portfolio, Resume Maker, UI Designs",
            "YouTube Tutorials – CSS Tricks, JavaScript Logic, Frontend Projects",
          ].map((item, index) => (
            <motion.li key={index} variants={fadeInVariant}>
              {item}
            </motion.li>
          ))}
        </motion.ul>

        <motion.p
          variants={fadeInVariant}
          className="mt-4 md:text-base text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
        >
          I also enjoy collaborating with fellow developers and exploring new
          frontend technologies to enhance my skills. Learning is a never-ending
          journey, and I love sharing my experiences with the community.
        </motion.p>

        <motion.p
          variants={fadeInVariant}
          className="mt-6 md:text-base text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
        >
          I'm always excited to learn and build{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            new projects
          </span>{" "}
          that push my skills further.
        </motion.p>

        <motion.div
          variants={fadeInVariant}
          className="mt-10 flex flex-col items-center"
        >
          <FaYoutube className="text-red-600 dark:text-red-500 text-6xl md:text-7xl animate-pulse" />
          <a
            href="https://youtube.com/@codingsuno-g4l?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-red-600 hover:bg-red-700 hover:scale-105 text-white font-bold py-2 md:py-3 px-4 md:px-6 text-sm md:text-lg rounded-full shadow-lg transition duration-300"
          >
            Subscribe Now
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default AboutPage;
