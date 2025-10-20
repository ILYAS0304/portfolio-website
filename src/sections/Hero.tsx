import { ArrowUpRightIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="section-container flex flex-col items-center justify-center gap-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-slate-300"
      >
        <SparklesIcon className="h-4 w-4 text-primary-300" />
        Currently partnering with climate tech teams
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
      >
        I design and build products that feel inevitable.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
        className="max-w-2xl text-lg text-slate-300"
      >
        Alex Johnson is a hybrid product designer and frontend engineer helping mission-driven teams move from concept to
        launch with velocity. Together we can prototype faster, validate smarter, and ship delightful experiences.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
        className="flex flex-col gap-4 sm:flex-row"
      >
        <a
          href="#projects"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-8 py-3 text-sm font-semibold text-white shadow-glow-primary transition hover:-translate-y-1 hover:bg-primary-400"
        >
          Explore my work
          <ArrowUpRightIcon className="h-4 w-4" />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:border-white/40"
        >
          Book a strategy call
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
