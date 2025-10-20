import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { projects } from "../data/content";
import { motion } from "framer-motion";

const Projects = () => (
  <section id="projects" className="section-container space-y-10">
    <div className="flex flex-col gap-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-300">Projects</p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Selected collaborations & case studies</h2>
      <p className="mx-auto max-w-3xl text-slate-300">
        A sampling of recent products and systems that shipped with measurable outcomes, crafted in partnership with
        founders, product teams, and ambitious operators.
      </p>
    </div>
    <div className="grid gap-6">
      {projects.map((project, index) => (
        <motion.article
          key={project.name}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: index * 0.05, duration: 0.5, ease: "easeOut" }}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-8"
        >
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary-500/20 blur-3xl transition group-hover:scale-125" />
          <div className="relative flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-2xl font-semibold text-white">{project.name}</h3>
              <p className="text-sm uppercase tracking-[0.2em] text-primary-200">{project.stats}</p>
            </div>
            <p className="text-slate-300">{project.description}</p>
            <ul className="flex flex-wrap gap-2 text-xs font-medium text-slate-300">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  {tag}
                </li>
              ))}
            </ul>
            <a
              href={project.ctaHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary-200 transition hover:text-primary-100"
            >
              {project.ctaLabel}
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </motion.article>
      ))}
    </div>
  </section>
);

export default Projects;
