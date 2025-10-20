import { experiences } from "../data/content";
import { motion } from "framer-motion";

const Experience = () => (
  <section id="experience" className="section-container space-y-10">
    <div className="flex flex-col gap-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-300">Experience</p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Building beloved products with ambitious teams</h2>
      <p className="mx-auto max-w-3xl text-slate-300">
        I love partnering with product, engineering, and research to craft experiences that deliver measurable business
        impact and genuine customer joy.
      </p>
    </div>
    <div className="grid gap-6">
      {experiences.map((experience, index) => (
        <motion.article
          key={experience.company}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: index * 0.05, duration: 0.5, ease: "easeOut" }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-slate-950/30"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h3 className="text-xl font-semibold text-white">{experience.role}</h3>
              <p className="text-slate-400">{experience.company}</p>
            </div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{experience.period}</p>
          </div>
          <ul className="mt-6 space-y-3 text-sm text-slate-300">
            {experience.contributions.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary-400" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.article>
      ))}
    </div>
  </section>
);

export default Experience;
