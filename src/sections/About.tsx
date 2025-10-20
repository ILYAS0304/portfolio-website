import { motion } from "framer-motion";

const About = () => (
  <section id="about" className="section-container grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="space-y-6"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-300">About</p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Strategic partner from concept to launch</h2>
      <p className="text-slate-300">
        I thrive where ambiguity meets momentum. From early discovery workshops to high-fidelity execution, I help teams
        untangle complex problems and translate them into thoughtful digital products. My sweet spot lives at the
        intersection of research, systems design, and production-ready code.
      </p>
      <p className="text-slate-300">
        Beyond the screen, you will find me sketching service blueprints, facilitating design sprints, and mentoring
        emerging designers and engineers. I believe the best work happens when craft, curiosity, and inclusive
        collaboration collide.
      </p>
    </motion.div>
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
      className="relative flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 text-sm text-slate-300"
    >
      <div>
        <p className="text-4xl font-semibold text-white">8+</p>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">Years of experience</p>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      <ul className="space-y-3">
        <li>• Led cross-functional teams of designers, engineers, and researchers</li>
        <li>• Delivered end-to-end SaaS, mobile, and platform experiences</li>
        <li>• Speaker & facilitator at Config, Design Matters, and Clarity</li>
      </ul>
    </motion.div>
  </section>
);

export default About;
