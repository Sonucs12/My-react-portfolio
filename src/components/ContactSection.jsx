import ContactForm from "./ContactForm";
import ContactInfo from "./Contactinfo";
import SectionHeader from "./SeactionHeader";
import { IoMdMail } from "react-icons/io";
import { FaMapMarkerAlt } from "react-icons/fa";
import MotionWrapper from "./MotionWrapper";
function ContactSection({ heading }) {
  return (
    <section
      id="contact"
      className="md:rounded-t-[40px] rounded-t-[20px] py-8 md:pb-0 md:pr-8 transition-all duration-500 bg-purple-600 dark:bg-black"
    >
      <div className="md:pl-8 pl-3">
        <SectionHeader heading={heading} className="text-white" />
      </div>
      <div className="mt-10 flex justify-center flex-col md:flex-row gap-y-10">
        <div className="h-[500px] flex items-center rounded-tr-[200px] bg-black md:w-[60%] w-[100%] overflow-hidden py-5 md:pl-8 md:pr-30 pr-10 pl-4  border-t-3 border-r-3 dark:border-indigo-700 border-white/70">
          <ContactForm />
        </div>
        <div className="md:w-[40%] flex items-center justify-center flex-col gap-5">
          <MotionWrapper>
            <p className="text-white/80 md:text-1xl text-md font-semibold text-center">
              Let's Connect On Social Media
            </p>
          </MotionWrapper>
          <MotionWrapper>
            <ContactInfo></ContactInfo>
          </MotionWrapper>

          <div className="space-y-2 mt-8">
            <MotionWrapper>
              <div className="flex items-center space-x-3">
                <IoMdMail className="text-white/80  dark:text-purple-600 w-6 h-6" />
                <p className="text-white text-sm md:text-md">
                  onlysonuk2@gmail.com
                </p>
              </div>
            </MotionWrapper>
            <MotionWrapper>
              <div className="flex items-center space-x-3">
                <FaMapMarkerAlt className="text-white/80 dark:text-purple-600 w-6 h-6" />
                <p className="text-white text-sm md:text-md">Bihar, India</p>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
