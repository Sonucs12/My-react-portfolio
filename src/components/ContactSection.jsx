import ContactForm from "./ContactForm";
import ContactInfo from "./Contactinfo";
import { IoMdMail } from "react-icons/io";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdOutlineMarkEmailRead } from "react-icons/md";
import Lottie from "lottie-react";
import contactAnimation from "../assets/animation/contact-animation.json";
import { motion } from "framer-motion";
import HeadingAnimation from "../assets/animation/headingAnimation";
function ContactSection({ heading }) {
  return (
    <section
      id="contact"
      className="md:rounded-t-[40px] rounded-t-[20px] py-12  pr-4 pl-4 md:pb-0 md:pr-8 transition-all duration-500 bg-black overflow-hidden"
    >
      <HeadingAnimation
        
        className=" will-change-transform md:pl-8 pl-3 text-center w-full flex items-center justify-center flex-col"
      >
        <p className="text-white/90 text-3xl  md:text-4xl mt-3   leading-relaxed">
          <strong className="text-yellow-300">
            Looking for a skilled web developer?
          </strong>{" "}
        </p>
        <p className="text-2xl text-blue-300">
          I’m open for freelance projects and Let’s create, something amazing
          together!
        </p>
      </HeadingAnimation>

      <div className="relative mt-12 flex flex-col md:flex-row items-center justify-center gap-y-10">
        <div className="flex justify-center w-full h-full md:w-1/2">
          <Lottie
            animationData={contactAnimation}
            loop={true}
            className="w-full h-full max-w-lg rounded-full overflow-hidden"
          />
        </div>

        <div className="relative flex flex-col items-center justify-center overflow-hidden py-10 md:pl-6 md:pr-6 px-6 z-20 bg-white/10 dark:bg-black/50 backdrop-blur-lg   p-6 rounded-[40px] before:absolute before:inset-0 before:-z-10 before:blur-3xl before:bg-blue-500/20 shadow-2xl shadow-blue-500/50">
          <h3 className="text-white text-2xl md:text-3xl font-bold mb-3 flex items-center">
            <MdOutlineMarkEmailRead className="text-yellow-400 w-7 h-7 md:w-8 md:h-8 mr-2" />
            Get in Touch
          </h3>

          <p className="text-white/80 text-sm md:text-md text-center mb-10">
            Have a project in mind? Fill out the form below, and I'll get back
            to you
            <span className="text-yellow-400 font-semibold">
              {" "}
              within 24 hours
            </span>
            !
          </p>

          <ContactForm />
        </div>
      </div>

      <div className="md:w-[100%] flex items-center justify-center flex-col gap-6 mt-12 pb-8">
        <HeadingAnimation
          className="text-white/90 text-lg md:text-xl font-semibold text-center"
        >
          <strong className="text-blue-300 md:text-4xl">
            Let’s Connect on Social Media!
          </strong>
        </HeadingAnimation>
        <ContactInfo />

     
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <IoMdMail className="text-white/80  dark:text-purple-600 w-6 h-6" />
            <p className="text-white text-sm md:text-md">
              onlysonuk2@gmail.com
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <FaMapMarkerAlt className="text-white/80 dark:text-purple-600 w-6 h-6" />
            <p className="text-white text-sm md:text-md">Bihar, India</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
