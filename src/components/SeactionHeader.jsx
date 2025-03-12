function SectionHeader({ heading, className = "" }) {
  return (
    <div className="flex flex-col items-start space-y-1">
      <h1
        className={`md:text-5xl text-3xl font-extrabold relative z-10 m-0 dark:text-gray-100 ${className}`}
      >
        {heading.title}
      </h1>
      <span
        className={`block md:mt-1 md:w-18 w-14 md:h-2 h-1.5 rounded-2xl bg-purple-600 z-20 ${heading.barColor}`}
      ></span>
      <p
        className={`text-gray-500 dark:text-gray-400 text-xs mt-1 ${heading.subTitleColor}`}
      >
        {heading.subtitle}
      </p>
    </div>
  );
}

export default SectionHeader;
