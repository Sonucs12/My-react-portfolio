import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function SkillCircle({ name, icon, percentage, color }) {
  const controls = useAnimation();
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.3 });

  const [radius, setRadius] = useState(40);
  const strokeWidth = 6;

  useEffect(() => {
    const updateSize = () => setRadius(window.innerWidth > 768 ? 50 : 40);
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const circumference = 2 * Math.PI * radius;
  const offset = ((100 - percentage) / 100) * circumference;

  useEffect(() => {
    if (inView) {
      controls.start({ strokeDashoffset: offset });
    } else {
      controls.set({ strokeDashoffset: circumference });
    }
  }, [inView, offset, controls]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative w-24 h-24 md:w-32 md:h-32">
        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke="gray"
            className="stroke-[6px] md:stroke-[10px]"
            strokeWidth={strokeWidth}
            fill="none"
            opacity="0.3"
          />
          <motion.circle
            cx="50%"
            cy="50%"
            r={radius}
            className="stroke-[6px] md:stroke-[10px]"
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            animate={controls}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-3xl md:text-6xl">
          {icon}
        </div>
      </div>
      <h3 className="text-sm mt-2 text-gray-800 dark:text-white">{name}</h3>
      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
        {percentage}%
      </p>
    </div>
  );
}
