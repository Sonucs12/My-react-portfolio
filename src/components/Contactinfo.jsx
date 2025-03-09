import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";

const SOCIAL_LINKS = [
  {
    Icon: FaWhatsapp,
    href: "https://wa.me/7520382724",
    bgColor: "#25D366",
    rotation: 0,
  },
  {
    Icon: AiOutlineMail,
    href: "mailto:your-email@gmail.com",
    bgColor: "#EA4335",
    rotation: 72,
  },
  {
    Icon: FaGithub,
    href: "https://github.com/Sonucs12",
    bgColor: "#333",
    rotation: 144,
  },
  {
    Icon: FaInstagram,
    href: "https://www.instagram.com/sonu_cs12?igsh=MWtpY3Z5YXA5OG9yeg==",
    bgColor: "#E1306C",
    rotation: 216,
  },
  {
    Icon: FaYoutube,
    href: "https://www.youtube.com/@Codingsuno-g4l",
    bgColor: "#FF0000",
    rotation: 288,
  },
];

const SocialIcon = ({ Icon, href, bgColor, rotation, isInView }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="absolute text-[20px] p-3 flex items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110"
    style={{ backgroundColor: bgColor }}
    initial={{
      rotate: 0,
      translateY: 0,  
    }}
    animate={{
      transform: isInView
        ? `rotate(${rotation}deg) translateY(-55px) rotate(-${rotation}deg)`
        : `rotate(0deg) translateY(0px) rotate(-${rotation}deg)`,
    }}
    transition={{ duration:0.5,ease: "easeOut" , delay: rotation * 0.001 }}
  >
    <Icon className="w-full h-full text-white" />
  </motion.a>
);

const ContactInfo = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { triggerOnce: false, margin: "-50px" });

  return (
    <div ref={ref} className="flex flex-col items-center gap-8 text-white mt-6">
      <div className="w-32 h-32 md:w-34 md:h-34 flex items-center justify-center">
        <a
          href="https://www.linkedin.com/in/sonu-kumar-15b6b3239/"
          target="_blank"
          rel="noopener noreferrer"
          className=" text-[20px] p-3 flex items-center justify-center bg-[#0077B5]  rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-20"
        >
          <FaLinkedin className="w-full h-full text-white" />
        </a>

        {SOCIAL_LINKS.map((link) => (
          <SocialIcon key={link.href} {...link} isInView={isInView} />
        ))}
      </div>
    </div>
  );
};

export default ContactInfo;
