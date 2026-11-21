import { motion } from "motion/react";
import { Link } from "react-router";

const BannerHero = () => {
  return (
    <div className="flex flex-col items-center lg:items-start text-center lg:text-left text-deep-charcoal font-sans">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl md:text-6xl xl:text-7xl font-bold mb-5 leading-tight uppercase"
      >
        Experience the <br /> Wild Side of Nature
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="text-lg text-deep-charcoal/85 mb-6 font-normal leading-relaxed max-w-xl"
      >
        Discover the breathtaking beauty of untouched landscapes and encounter
        wildlife in their natural habitat.
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <Link
          to="/safaris"
          className="group inline-flex items-center gap-1 text-xs font-medium text-deep-earth hover:text-primary transition-colors"
        >
          Explore more trips
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </motion.div>
    </div>
  );
};

export default BannerHero;
