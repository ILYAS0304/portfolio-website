import { motion } from "framer-motion";

const Contact = () => (
  <section id="contact" className="section-container">
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-primary-500/20 via-slate-900 to-slate-950 p-10 text-center"
    >
      <div className="absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary-400/30 blur-3xl" />
      <div className="relative space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-100">Collaborate</p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Let’s build what’s next</h2>
        <p className="mx-auto max-w-2xl text-slate-200">
          Ready to accelerate your roadmap? I take on a limited number of partnerships each quarter to ensure deep focus
          and impact. Share a little about your team and vision—I'll respond within two business days.
        </p>
        <a
          href="mailto:hello@alexjohnson.design"
          className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-1 hover:bg-slate-100"
        >
          hello@alexjohnson.design
        </a>
      </div>
    </motion.div>
  </section>
);

export default Contact;
