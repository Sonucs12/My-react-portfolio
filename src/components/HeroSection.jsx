import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import SocialsIcons from "./SocialsIcons";
import { Link } from "react-scroll";
import { MdRocketLaunch } from "react-icons/md";
function HeroSection() {
  const heroicons = [
    { icon: <FaGithub />, href: "https://github.com/Sonucs12" },
    {
      icon: <FaLinkedin />,
      href: "https://www.linkedin.com/in/sonu-kumar-15b6b3239/",
    },
    {
      icon: <FaWhatsapp />,
      href: "https://api.whatsapp.com/send?phone=7520382724",
    },
  ];

  return (
    <section id="home" className="relative overflow-hidden">
      <div
        className="bg-gradient-to-r from-green-100 via-yellow-100 to-blue-900 dark:bg-gradient-to-r dark:from-gray-900 dark:via-black 
         dark:to-blue-900 flex h-full w-full items-center pl-5 md:pr-0 pr-5"
      >
        <motion.div
          className="z-10 flex-1 space-y-6 md:space-y-8"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut",delay:0.4, }}
          viewport={{ once: false, amount: 0.2 }}
        > <div className="flex w-[16rem] items-center justify-center backdrop-blur-md bg-blue-700/10 border border-white/20 dark:text-gray-300 text-gray-800 px-4 py-2 rounded-full shadow-lg space-x-2">
        <MdRocketLaunch className="dark:text-green-400 text-green-600  text-lg" />
        <span className="text-sm md:text-md font-medium">A Frontend Web Developer</span>
      </div>
          <h1 className="text-4xl font-bold leading-tight text-gray-900 dark:text-white md:text-5xl lg:text-6xl">
            Hi, I'm
            <span className="ml-3 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Sonu
            </span>
          </h1>

          <p className="max-w-xl md:text-lg text-sm text-gray-600 dark:text-gray-300">
            Frontend Developer specializing in building modern web experiences
            with React, JavaScript, and Tailwind CSS
          </p>

          <SocialsIcons icons={heroicons} />

          <div className="flex space-x-4">
            <Link
              to="projects"
              smooth={true}
              duration={500}
              className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 px-6 md:py-3 py-2 font-semibold text-white transition-transform hover:scale-105 hover:shadow-lg dark:from-blue-600 dark:to-purple-600 cursor-pointer"
            >
              View Projects
            </Link>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              className="flex aling-center justify-center rounded-lg border-2 border-blue-500 px-6 md:py-3 py-2 font-semibold text-blue-500 transition-all duration-300 hover:bg-blue-500 hover:text-white dark:border-blue-400 dark:text-blue-300 dark:hover:bg-blue-400 cursor-pointer"
            >
              Contact Me
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="mt-30 relative hidden h-full w-1/2 overflow-hidden rounded-tl-[200px] md:block bg-amber-500 dark:bg-gray-900 border-t-3 border-l-3 dark:border-indigo-700 border-white/70"
          initial={{ scale: 0.9, y: 50, opacity: 0 }}
          whileInView={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut",delay:0.4 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <img
            src="/blur_edges (2).png"
            alt="Hero"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
